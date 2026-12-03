<?php

namespace App\Services;

use App\Models\InstrumentParameter;
use App\Models\ObservationValue;
use Illuminate\Support\Collection;

/**
 * Rumus dan aturan fisika pengamatan, dipakai saat simpan dan ubah observasi.
 *
 * Rumus "dihitung app" (catatan revisi 2.1, dicocokkan dengan Lampiran I Perka
 * BMKG No. 4/2016 dan angka layar nasional):
 *   Selisih Tinggi Air   = Tinggi Air Sebelum − Tinggi Air Dibaca   (15 − 31,5 = −16,5)
 *   Penguapan Open Pan   = Selisih + CH Diukur                      (−16,5 + 18 = 1,5)
 *   Penguapan Piche      = Pembacaan Sekarang − Pembacaan Sebelum   (31,5 − 24,2 = 7,3)
 *   Intensitas Gunn-Bellani = (Skala hari ini − Skala kemarin) × koefisien kalibrasi
 *
 * Nilai yang dihitung selalu dihitung ulang di server; kiriman form diabaikan.
 */
class ObservationRules
{
    /**
     * Nilai yang dipakai untuk satu parameter: nilai AWS untuk parameter khusus AWS,
     * selain itu nilai manual (alat yang sama dengan yang dibaca pengamat).
     */
    public static function nilaiTerpakai(InstrumentParameter $p, ?array $nilai): ?string
    {
        $v = $p->sumber === 'aws' ? ($nilai['aws'] ?? null) : ($nilai['manual'] ?? null);

        return ($v === null || $v === '') ? null : (string) $v;
    }

    /**
     * Isi awal field "Sebelum": bacaan terakhir dari field sumbernya di stasiun ini
     * (misal Counter Sebelum = Counter Dibaca pada pengamatan AGM 1-B sebelumnya).
     *
     * @return array<string, string> kode field "Sebelum" => nilai
     */
    public function nilaiSebelum(): array
    {
        $hasil = [];

        foreach (config('skp.aturan_fisika.sebelum') as $kodeSebelum => $kodeSumber) {
            $v = ObservationValue::query()
                ->join('observations', 'observations.id', '=', 'observation_values.observation_id')
                ->join('schedules', 'schedules.id', '=', 'observations.schedule_id')
                ->join('instrument_parameters', 'instrument_parameters.id', '=', 'observation_values.parameter_id')
                ->where('instrument_parameters.kode', $kodeSumber)
                ->where('observations.status_pengamatan', 'lengkap')
                ->whereNotNull('observation_values.nilai_manual')
                ->orderByDesc('observations.tanggal')
                ->orderByDesc('schedules.jam_wib')
                ->orderByDesc('observations.id')
                ->value('observation_values.nilai_manual');

            if ($v !== null) {
                $hasil[$kodeSebelum] = $v;
            }
        }

        return $hasil;
    }

    /**
     * Rumus psikrometrik (Tetens + Sprung) untuk menghitung Kelembapan Relatif (RH).
     *
     * @param  float|null  $tbk        Suhu Bola Kering (°C)
     * @param  float|null  $tbb        Suhu Bola Basah (°C)
     * @param  float       $konstanta  A×P: 0.8 untuk sangkar non-ventilasi (Stevenson),
     *                                 0.671 untuk Assman (ventilasi paksa ≥2.5 m/s, A=0.000662, P≈1013 hPa)
     *                                 Ref: WMO CIMO Guide (WMO-No. 8), Table 4.1; FAO Irrigation Paper No. 56
     */
    public static function hitungRh(?float $tbk, ?float $tbb, float $konstanta = 0.8): ?float
    {
        if ($tbk === null || $tbb === null) {
            return null;
        }
        if ($tbb > $tbk) {
            return null;
        }
        if ($tbk == $tbb) {
            return 100.0;
        }
        // Tekanan uap jenuh Tetens (hPa)
        $ewTbb = 6.1078 * (10 ** (7.5 * $tbb / (237.3 + $tbb)));
        $ewTbk = 6.1078 * (10 ** (7.5 * $tbk / (237.3 + $tbk)));

        // Persamaan psikrometri Sprung: e = ew(TBB) - A*P * (TBK - TBB)
        $e = $ewTbb - $konstanta * ($tbk - $tbb);
        $rh = ($e / $ewTbk) * 100;

        return (float) max(0, min(100, round($rh)));
    }

    /**
     * Rumus psikrometrik untuk Psikrometer Assman (ventilasi paksa).
     * Menggunakan konstanta A×P = 0.671 (A=0.000662, P≈1013 hPa).
     * Ref: WMO CIMO Guide (WMO-No. 8) Table 4.1; FAO No. 56 Annex 2.
     */
    public static function hitungRhAssman(?float $tbk, ?float $tbb): ?float
    {
        // Konstanta Assman (ventilasi paksa ≥2.5 m/s): A=0.000662, A×P ≈ 0.671
        return self::hitungRh($tbk, $tbb, 0.671);
    }

    /**
     * Hitung ulang field "dihitung app" dari nilai input.
     *
     * @param  array<int, array{manual?: mixed, aws?: mixed}>  $values  keyed by parameter id
     * @return array<int, array{manual?: mixed, aws?: mixed}>
     */
    public function hitungUlang(array $values, Collection $params): array
    {
        $byKode = $params->keyBy('kode');
        $angka = function (string $kode) use ($values, $byKode) {
            $p = $byKode->get($kode);
            $v = $p ? ($values[$p->id]['manual'] ?? null) : null;
            if (!is_numeric($v)) {
                return null;
            }
            $num = (float) $v;

            // Special value BMKG (9999 = tidak diukur, 8888 = trace) tidak ikut dihitung
            return in_array($num, [9999.0, 8888.0], true) ? null : $num;
        };
        $set = function (string $kode, ?float $hasil, int $decimals = 1) use (&$values, $byKode) {
            $p = $byKode->get($kode);
            if ($p) {
                $values[$p->id] = [
                    'manual' => $hasil === null ? null : self::format($hasil, $decimals),
                    'aws' => $values[$p->id]['aws'] ?? null,
                ];
            }
        };

        // 1. Psikrometer Sangkar 1,2 m: RH
        $rhSangkar = self::hitungRh($angka('suhu_bola_kering'), $angka('suhu_bola_basah'));
        $set('rh_sangkar', $rhSangkar, 0);

        // 2. Psikrometer Assman Bertingkat: RH per ketinggian
        // Assman adalah psikrometer berventilasi paksa (≥2.5 m/s), konstanta A×P = 0.671
        // (berbeda dari sangkar Stevenson non-ventilasi yang memakai 0.8).
        // Ref: WMO CIMO Guide (WMO-No. 8) Table 4.1
        foreach ([5, 10, 20, 50, 100, 150, 200] as $h) {
            $rhAssman = self::hitungRhAssman($angka("assman_tbk_{$h}cm"), $angka("assman_tbb_{$h}cm"));
            $set("assman_rh_{$h}cm", $rhAssman, 0);
        }

        // 3. OP Penguapan
        $sebelum = $angka('tinggi_air_sebelum');
        $dibaca = $angka('tinggi_air_dibaca');
        $selisih = ($sebelum !== null && $dibaca !== null) ? $sebelum - $dibaca : null;
        $set('selisih_tinggi_air', $selisih);

        $tMaks = $angka('suhu_air_maks');
        $tMin = $angka('suhu_air_min');
        $tRata = ($tMaks !== null && $tMin !== null) ? ($tMaks + $tMin) / 2 : null;
        $set('suhu_air_rata', $tRata);

        // Penguapan Open Pan = Selisih + CH Diukur.
        // Jika selisih negatif (air bertambah), ini karena hujan. Jika CH belum diisi,
        // jangan hitung sebagai nilai negatif yang memblokir form; tunggu CH diisi.
        $ch = $angka('ch_diukur_openpan');
        if ($selisih === null) {
            $set('penguapan_openpan', null);
        } elseif ($selisih < 0 && $ch === null) {
            $set('penguapan_openpan', null);
        } else {
            $set('penguapan_openpan', $selisih + ($ch ?? 0));
        }

        // 4. Gunn-Bellani
        // Intensitas = (Pembacaan I − Pembacaan II) × koefisien kalibrasi (default 20.8 kal/cm²).
        // Ref: Lampiran I Perka BMKG No. 4/2016; koefisien dapat diubah di Kelola Alat.
        // Catatan: 'gunn_bellani_skala' dan 'gunn_bellani_kemarin' tidak digunakan di stasiun ini;
        // perhitungan selalu dari selisih dua pembacaan tabung (baca_1 − baca_2).
        $gb1 = $angka('gunn_bellani_baca_1');
        $gb2 = $angka('gunn_bellani_baca_2');
        $gbSelisih = ($gb1 !== null && $gb2 !== null) ? $gb1 - $gb2 : null;
        $set('gunn_bellani_selisih', $gbSelisih);

        $koef = $byKode->get('gunn_bellani_intensitas')?->koefisien
            ?? config('skp.gunn_bellani_koefisien_default', 20.8);

        $set('gunn_bellani_intensitas', $gbSelisih !== null ? $gbSelisih * (float) $koef : null);

        // 5. Piche
        $pSeb = $angka('piche_sebelum');
        $pSek = $angka('piche_sekarang');
        $set('penguapan_piche', ($pSeb !== null && $pSek !== null) ? $pSek - $pSeb : null);

        return $values;
    }

    /**
     * Semua pelanggaran aturan fisika, dalam bahasa Indonesia. Nilai kosong dilewati.
     *
     * @param  array<int, array{manual?: mixed, aws?: mixed}>  $values  keyed by parameter id
     * @return array<string, string> kunci error => pesan
     */
    public function periksa(array $values, Collection $params): array
    {
        $errors = [];
        $byKode = $params->keyBy('kode');
        $batasAws = config('skp.batas_aws', []);

        // 1. Angka dan batas wajar per parameter (manual dan AWS)
        foreach ($params as $p) {
            if (!in_array($p->tipe_input, ['number', 'integer'], true) || $p->sifat === 'dihitung_app') {
                continue;
            }

            foreach (['manual', 'aws'] as $sumber) {
                $v = $values[$p->id][$sumber] ?? null;
                if ($v === null || $v === '') {
                    continue;
                }
                if ($v === '9999' || $v === '8888' || (is_numeric($v) && in_array((float) $v, [9999.0, 8888.0], true))) {
                    continue;
                }
                $nama = $p->label . ($sumber === 'aws' ? " (AWS {$p->kode_aws})" : '');

                if (!is_numeric($v)) {
                    $errors["values.{$p->kode}.{$sumber}"] = "{$nama} harus berupa angka.";
                    continue;
                }
                if ($p->tipe_input === 'integer' && $sumber === 'manual' && floor((float) $v) != (float) $v) {
                    $errors["values.{$p->kode}.{$sumber}"] = "{$nama} harus bilangan bulat.";
                    continue;
                }

                [$min, $max] = $sumber === 'manual'
                    ? [$p->batas_min, $p->batas_max]
                    : ($batasAws[$p->kode_aws] ?? [null, null]);

                if (($min !== null && (float) $v < $min) || ($max !== null && (float) $v > $max)) {
                    $errors["values.{$p->kode}.{$sumber}"] = "{$nama} = {$v} di luar batas wajar ("
                        . self::rentang($min, $max, $p->satuan) . ').';
                }
            }
        }

        $angka = function (string $kode) use ($values, $byKode) {
            $p = $byKode->get($kode);
            $v = $p ? self::nilaiTerpakai($p, $values[$p->id] ?? null) : null;

            return is_numeric($v) ? (float) $v : null;
        };

        // 2. Pasangan bawah <= atas (TBB <= TBK, Min <= Maks)
        foreach (config('skp.aturan_fisika.tidak_lebih_dari') as [$bawah, $atas, $pesan]) {
            $b = $angka($bawah);
            $a = $angka($atas);
            if ($b !== null && $a !== null && $b > $a) {
                $errors["values.{$bawah}"] ??= $pesan . " ({$b} > {$a})";
            }
        }

        // 3. Bacaan sekarang tidak boleh lebih kecil dari "Sebelum"
        $bolehTurun = config('skp.aturan_fisika.sebelum_boleh_turun', []);
        foreach (config('skp.aturan_fisika.sebelum') as $kodeSebelum => $kodeSumber) {
            if (in_array($kodeSumber, $bolehTurun, true)) {
                continue;
            }
            $seb = $angka($kodeSebelum);
            $sek = $angka($kodeSumber);
            if ($seb !== null && $sek !== null && $sek < $seb) {
                $labelSumber = $byKode->get($kodeSumber)?->label ?? $kodeSumber;
                $labelSebelum = $byKode->get($kodeSebelum)?->label ?? $kodeSebelum;
                $errors["values.{$kodeSumber}"] ??= "{$labelSumber} ({$sek}) lebih kecil dari {$labelSebelum} ({$seb}). "
                    . 'Jika alat direset atau diisi ulang, tekan "Ubah" pada field Sebelum dan sesuaikan nilainya.';
            }
        }

        // 4. Hasil hitung yang tidak mungkin negatif
        foreach (config('skp.aturan_fisika.tidak_negatif') as $kode => $pesan) {
            $v = $angka($kode);
            if ($v !== null && $v < 0) {
                $errors["values.{$kode}"] ??= $pesan . " (hasil {$v})";
            }
        }

        return $errors;
    }

    protected static function format(float $v, int $decimals = 1): string
    {
        $s = number_format(round($v, $decimals), $decimals, '.', '');

        return ($s === '-0.0' || $s === '-0') ? ($decimals > 0 ? '0.0' : '0') : $s;
    }

    protected static function rentang($min, $max, ?string $satuan): string
    {
        $u = $satuan ? ' ' . $satuan : '';
        $f = fn ($x) => rtrim(rtrim(number_format((float) $x, 2, '.', ''), '0'), '.');

        if ($min !== null && $max !== null) {
            return "{$f($min)}–{$f($max)}{$u}";
        }

        return $min !== null ? "minimal {$f($min)}{$u}" : "maksimal {$f($max)}{$u}";
    }
}
