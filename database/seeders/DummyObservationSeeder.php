<?php

namespace Database\Seeders;

use App\Models\InstrumentParameter;
use App\Models\Observation;
use App\Models\ObservationValue;
use App\Models\RekapSkpTriwulan;
use App\Models\Schedule;
use App\Models\User;
use App\Services\ObservationRules;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

class DummyObservationSeeder extends Seeder
{
    private function generateGeotagPhoto(string $tanggal, string $jamWib, User $user): string
    {
        $w = 1024;
        $h = 768;
        $img = imagecreatetruecolor($w, $h);
        imagealphablending($img, true);

        // Latar langit siang/sore & rumput taman alat agar mirip foto lapangan asli
        $isSore = substr($jamWib, 0, 2) >= 16;
        for ($y = 0; $y < $h; $y++) {
            $ratio = $y / $h;
            if ($ratio < 0.62) {
                $t = $ratio / 0.62;
                $r = $isSore ? (int) (75 + 140 * $t) : (int) (55 + 115 * $t);
                $g = $isSore ? (int) (130 + 70 * $t) : (int) (145 + 75 * $t);
                $b = $isSore ? (int) (200 - 30 * $t) : (int) (225 + 20 * $t);
            } else {
                $t = ($ratio - 0.62) / 0.38;
                $r = (int) (68 - 22 * $t);
                $g = (int) (135 - 35 * $t);
                $b = (int) (58 - 18 * $t);
            }
            $lineColor = imagecolorallocate($img, $r, $g, $b);
            imageline($img, 0, $y, $w, $y, $lineColor);
        }

        // Siluet sangkar meteorologi putih sederhana di taman alat
        $white = imagecolorallocate($img, 248, 250, 252);
        $gray = imagecolorallocate($img, 203, 213, 225);
        $dark = imagecolorallocate($img, 51, 65, 85);
        imagefilledrectangle($img, 455, 360, 575, 480, $gray);
        imagefilledrectangle($img, 465, 300, 565, 385, $white);
        imagefilledrectangle($img, 450, 290, 580, 305, $white);
        imageline($img, 485, 385, 470, 500, $dark);
        imageline($img, 545, 385, 560, 500, $dark);

        // Overlay Geotag di kiri bawah (gaya kamera geotag)
        $overlayBg = imagecolorallocatealpha($img, 15, 23, 42, 42);
        imagefilledrectangle($img, 24, $h - 175, $w - 24, $h - 24, $overlayBg);

        // Peta mini sederhana di kiri overlay
        $mapBg = imagecolorallocate($img, 219, 234, 254);
        $mapRoad = imagecolorallocate($img, 148, 163, 184);
        $pinRed = imagecolorallocate($img, 225, 29, 72);
        imagefilledrectangle($img, 40, $h - 159, 165, $h - 40, $mapBg);
        imageline($img, 40, $h - 110, 165, $h - 90, $mapRoad);
        imageline($img, 100, $h - 159, 112, $h - 40, $mapRoad);
        imagefilledellipse($img, 103, $h - 100, 14, 14, $pinRed);

        // Teks Geotag
        $textWhite = imagecolorallocate($img, 255, 255, 255);
        $textSky = imagecolorallocate($img, 125, 211, 252);
        $jamShort = substr($jamWib, 0, 5);
        imagestring($img, 5, 185, $h - 156, 'Stasiun Klimatologi Jawa Tengah', $textSky);
        imagestring($img, 3, 185, $h - 130, 'Jl. Siliwangi No. 291, Kalibanteng Kulon, Semarang', $textWhite);
        imagestring($img, 3, 185, $h - 106, 'Lat -6.985421, Long 110.382145  |  Plus Code: 6P5G297J+RV', $textWhite);
        imagestring($img, 4, 185, $h - 80, "{$tanggal} {$jamShort} GMT +07:00  |  Pengamat: {$user->nip}", $textWhite);
        imagestring($img, 2, 185, $h - 54, "SKP Pegawai - Dokumentasi Pengamatan Lapangan", $textSky);

        ob_start();
        imagejpeg($img, null, 88);
        $bytes = ob_get_clean();
        imagedestroy($img);

        return $bytes;
    }

    public function run(): void
    {
        $pengamats = User::where('role', 'pengamat')->get();
        if ($pengamats->isEmpty()) {
            $this->command?->error('Tidak ada user pengamat ditemukan.');
            return;
        }

        $penyelia = User::whereIn('role', ['penyelia', 'admin'])->first();
        $params = InstrumentParameter::where('is_active', true)->get();
        $byKode = $params->keyBy('kode');
        $rules = new ObservationRules();

        $now = Carbon::now('Asia/Jakarta');
        $tahun = (int) $now->year;
        $triwulan = (int) ceil($now->month / 3);
        $slotIds = [
            '07:00:00' => Schedule::where('jam_wib', '07:00:00')->first()?->id,
            '17:00:00' => Schedule::where('jam_wib', '17:00:00')->first()?->id,
        ];

        $dayOffset = 0;
        foreach ($pengamats as $user) {
            // 5 laporan per orang pada triwulan berjalan, semua berstatus approved (ACC penyelia)
            for ($i = 0; $i < 5; $i++) {
                $tanggal = $now->copy()->subDays($dayOffset)->toDateString();
                $jamWib = ($i % 2 === 0) ? '07:00:00' : '17:00:00';
                $scheduleId = $slotIds[$jamWib] ?? Schedule::first()?->id;
                $dayOffset++;

                if (!$scheduleId) {
                    continue;
                }

                $dateObj = Carbon::parse($tanggal);
                $fotoPath = sprintf(
                    'foto_observasi/%s/%s/%s/geotag_%s_%s.jpg',
                    $dateObj->format('Y'),
                    $dateObj->format('m'),
                    $tanggal,
                    str_replace(':', '', substr($jamWib, 0, 5)),
                    $user->id
                );

                Storage::disk('local')->put($fotoPath, $this->generateGeotagPhoto($tanggal, $jamWib, $user));

                $obs = Observation::updateOrCreate(
                    ['tanggal' => $tanggal, 'schedule_id' => $scheduleId],
                    [
                        'user_id' => $user->id,
                        'status_pengamatan' => 'lengkap',
                        'status_approval' => 'approved',
                        'approved_by' => $penyelia?->id,
                        'catatan_supervisor' => null,
                        'foto_path' => $fotoPath,
                        'foto_sumber' => 'kamera',
                    ]
                );

                $sampleValues = $jamWib === '07:00:00'
                    ? [
                        'suhu_bola_kering' => '27.4',
                        'suhu_bola_basah' => '26.0',
                        'counter_angin_7m_sebelum' => '4265.84',
                        'counter_angin_7m_dibaca' => '4296.04',
                        'arah_angin_10m' => '180',
                        'kecepatan_angin_10m' => '3',
                        'tinggi_air_sebelum' => '42.0',
                        'tinggi_air_dibaca' => '58.9',
                        'ch_diukur_openpan' => '23.2',
                        'gunn_bellani_baca_1' => '42',
                        'gunn_bellani_baca_2' => '0',
                        'campbell_stokes_8jam' => '7.1',
                        'campbell_stokes_12jam' => '7.9',
                        'suhu_min_rumput' => '22.4',
                        'suhu_min_rumput_reset' => '24.8',
                        'suhu_min_sangkar' => '23.5',
                        'suhu_min_sangkar_reset' => '27.4',
                        'suhu_maks_sangkar' => '32.7',
                        'suhu_maks_sangkar_reset' => '30.0',
                        'tekanan_udara_qfe' => '1010.4',
                        'keadaan_cuaca_peramatan' => '1 - Perawanan berganti-ganti / berubah-ubah',
                        'keadaan_tanah' => 'Kering',
                        'keadaan_hujan' => 'Tidak Ada',
                    ]
                    : [
                        'suhu_bola_kering' => '29.8',
                        'suhu_bola_basah' => '26.8',
                        'counter_angin_7m_sebelum' => '4296.04',
                        'counter_angin_7m_dibaca' => '4341.66',
                        'arah_angin_10m' => '270',
                        'kecepatan_angin_10m' => '2',
                        'tinggi_air_sebelum' => '55.9',
                        'tinggi_air_dibaca' => '54.0',
                        'ch_diukur_openpan' => '0',
                        'piche_sebelum' => '1.5',
                        'piche_sekarang' => '2.7',
                        'tekanan_udara_qfe' => '1009.8',
                        'keadaan_cuaca_peramatan' => '0 - Langit tak berawan / sedikit berawan',
                        'keadaan_tanah' => 'Kering',
                        'keadaan_hujan' => 'Tidak Ada',
                    ];

                $rawValues = [];
                foreach ($sampleValues as $kode => $val) {
                    $p = $byKode->get($kode);
                    if ($p) {
                        $rawValues[$p->id] = ['manual' => $val, 'aws' => null];
                    }
                }
                $calculated = $rules->hitungUlang($rawValues, $params);

                foreach ($calculated as $paramId => $v) {
                    ObservationValue::updateOrCreate(
                        ['observation_id' => $obs->id, 'parameter_id' => $paramId],
                        ['nilai_manual' => $v['manual'] ?? null, 'nilai_aws' => $v['aws'] ?? null]
                    );
                }
            }

            // ACC Triwulan (SKP) agar PDF Triwulan langsung bisa dicetak
            RekapSkpTriwulan::updateOrCreate(
                ['user_id' => $user->id, 'tahun' => $tahun, 'triwulan' => $triwulan],
                [
                    'status' => 'approved',
                    'approved_by' => $penyelia?->id,
                    'approved_at' => $now,
                ]
            );

            $this->command?->info("5 observasi ACC + Rekap Triwulan Q{$triwulan} {$tahun} dibuat untuk {$user->nama}");
        }
    }
}
