<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Instrument;
use App\Models\InstrumentParameter;
use App\Models\ParameterOption;
use App\Models\Setting;

class InstrumentSeeder extends Seeder
{
    public function run(): void
    {
        Setting::set('jam_mulai', '7');
        Setting::set('jam_selesai', '22');

        // =============================================================
        // 1. SEED PARAMETER OPTIONS (DROPDOWN FORM NASIONAL FDIH)
        // =============================================================

        // Keadaan Tanah
        $keadaanTanahOptions = [
            ['nilai' => 'Pecah-pecah', 'label' => 'Pecah-pecah', 'urutan' => 1],
            ['nilai' => 'Kering', 'label' => 'Kering', 'urutan' => 2],
            ['nilai' => 'Berdebu', 'label' => 'Berdebu', 'urutan' => 3],
            ['nilai' => 'Basah', 'label' => 'Basah', 'urutan' => 4],
            ['nilai' => 'Becek', 'label' => 'Becek', 'urutan' => 5],
            ['nilai' => 'Tergenang Air', 'label' => 'Tergenang Air', 'urutan' => 6],
        ];
        foreach ($keadaanTanahOptions as $opt) {
            ParameterOption::updateOrCreate(
                ['parameter_kode' => 'keadaan_tanah', 'nilai' => $opt['nilai']],
                ['label' => $opt['label'], 'urutan' => $opt['urutan']]
            );
        }

        // Keadaan Hujan
        $keadaanHujanOptions = [
            ['nilai' => 'Tidak Ada', 'label' => 'Tidak Ada', 'urutan' => 1],
            ['nilai' => 'Ringan', 'label' => 'Ringan', 'urutan' => 2],
            ['nilai' => 'Sedang', 'label' => 'Sedang', 'urutan' => 3],
            ['nilai' => 'Lebat', 'label' => 'Lebat', 'urutan' => 4],
        ];
        foreach ($keadaanHujanOptions as $opt) {
            ParameterOption::updateOrCreate(
                ['parameter_kode' => 'keadaan_hujan', 'nilai' => $opt['nilai']],
                ['label' => $opt['label'], 'urutan' => $opt['urutan']]
            );
        }

        // Keadaan Udara: Hujan
        $kuHujanOptions = [
            ['nilai' => '-', 'label' => '-', 'urutan' => 1],
            ['nilai' => 'ringan - Kurang dari 13mm /jam', 'label' => 'ringan - Kurang dari 13mm /jam', 'urutan' => 2],
            ['nilai' => 'sedang - 13mm /jam sampai 38mm /jam', 'label' => 'sedang - 13mm /jam sampai 38mm /jam', 'urutan' => 3],
            ['nilai' => 'lebat - Lebih dari 38mm /jam', 'label' => 'lebat - Lebih dari 38mm /jam', 'urutan' => 4],
        ];
        foreach ($kuHujanOptions as $opt) {
            ParameterOption::updateOrCreate(
                ['parameter_kode' => 'keadaan_udara_hujan', 'nilai' => $opt['nilai']],
                ['label' => $opt['label'], 'urutan' => $opt['urutan']]
            );
        }

        // Keadaan Udara: Rambun Tiba-tiba
        $kuRambunOptions = [
            ['nilai' => '-', 'label' => '-', 'urutan' => 1],
            ['nilai' => 'ringan - Butir-butir es kecil dan jarang sering bercampur dengan hujan', 'label' => 'ringan - Butir-butir es kecil dan jarang sering bercampur dengan hujan', 'urutan' => 2],
            ['nilai' => 'sedang - Jika meleleh dapat menghasilkan genangan air seperti pada hujan sedang', 'label' => 'sedang - Jika meleleh dapat menghasilkan genangan air seperti pada hujan sedang', 'urutan' => 3],
            ['nilai' => 'lebat - Palawija rusak karenanya daun-daun terlepas dari pohonnya dapat memecahkan kaca', 'label' => 'lebat - Palawija rusak karenanya daun-daun terlepas dari pohonnya dapat memecahkan kaca', 'urutan' => 4],
        ];
        foreach ($kuRambunOptions as $opt) {
            ParameterOption::updateOrCreate(
                ['parameter_kode' => 'keadaan_udara_rambun', 'nilai' => $opt['nilai']],
                ['label' => $opt['label'], 'urutan' => $opt['urutan']]
            );
        }

        // Keadaan Udara: Pembekuan (Embun Upas)
        $kuPembekuanOptions = [
            ['nilai' => '-', 'label' => '-', 'urutan' => 1],
            ['nilai' => 'ringan - Sedikit memengaruhi tumbuh-tumbuhan', 'label' => 'ringan - Sedikit memengaruhi tumbuh-tumbuhan', 'urutan' => 2],
            ['nilai' => 'sedang - Sebagian tumbuh-tumbuhan mati', 'label' => 'sedang - Sebagian tumbuh-tumbuhan mati', 'urutan' => 3],
            ['nilai' => 'tebal - Sebagian besar tumbuh-tumbuhan mati', 'label' => 'tebal - Sebagian besar tumbuh-tumbuhan mati', 'urutan' => 4],
        ];
        foreach ($kuPembekuanOptions as $opt) {
            ParameterOption::updateOrCreate(
                ['parameter_kode' => 'keadaan_udara_pembekuan', 'nilai' => $opt['nilai']],
                ['label' => $opt['label'], 'urutan' => $opt['urutan']]
            );
        }

        // Keadaan Udara: Kabut Debu (Haze)
        $kuHazeOptions = [
            ['nilai' => '-', 'label' => '-', 'urutan' => 1],
            ['nilai' => 'ringan - Penglihatan kurang dari 4 km', 'label' => 'ringan - Penglihatan kurang dari 4 km', 'urutan' => 2],
            ['nilai' => 'sedang - Penglihatan kurang dari 2 km', 'label' => 'sedang - Penglihatan kurang dari 2 km', 'urutan' => 3],
            ['nilai' => 'tebal - Penglihatan kurang dari 1 km', 'label' => 'tebal - Penglihatan kurang dari 1 km', 'urutan' => 4],
        ];
        foreach ($kuHazeOptions as $opt) {
            ParameterOption::updateOrCreate(
                ['parameter_kode' => 'keadaan_udara_haze', 'nilai' => $opt['nilai']],
                ['label' => $opt['label'], 'urutan' => $opt['urutan']]
            );
        }

        // Keadaan Udara: Embun
        $kuEmbunOptions = [
            ['nilai' => '-', 'label' => '-', 'urutan' => 1],
            ['nilai' => 'ringan - Tetes-tetes air kecil', 'label' => 'ringan - Tetes-tetes air kecil', 'urutan' => 2],
            ['nilai' => 'sedang - Tetes-tetes air besar', 'label' => 'sedang - Tetes-tetes air besar', 'urutan' => 3],
        ];
        foreach ($kuEmbunOptions as $opt) {
            ParameterOption::updateOrCreate(
                ['parameter_kode' => 'keadaan_udara_embun', 'nilai' => $opt['nilai']],
                ['label' => $opt['label'], 'urutan' => $opt['urutan']]
            );
        }

        // Keadaan Udara: Badai Debu
        $kuBadaiDebuOptions = [
            ['nilai' => '-', 'label' => '-', 'urutan' => 1],
            ['nilai' => 'ringan - Penglihatan kurang dari 4 km', 'label' => 'ringan - Penglihatan kurang dari 4 km', 'urutan' => 2],
            ['nilai' => 'sedang - Penglihatan kurang dari 2 km', 'label' => 'sedang - Penglihatan kurang dari 2 km', 'urutan' => 3],
            ['nilai' => 'tebal - Penglihatan kurang dari 1 km', 'label' => 'tebal - Penglihatan kurang dari 1 km', 'urutan' => 4],
        ];
        foreach ($kuBadaiDebuOptions as $opt) {
            ParameterOption::updateOrCreate(
                ['parameter_kode' => 'keadaan_udara_badai_debu', 'nilai' => $opt['nilai']],
                ['label' => $opt['label'], 'urutan' => $opt['urutan']]
            );
        }

        // Keadaan Udara: Kabut
        $kuKabutOptions = [
            ['nilai' => '-', 'label' => '-', 'urutan' => 1],
            ['nilai' => 'ringan - Penglihatan kurang dari 2 km', 'label' => 'ringan - Penglihatan kurang dari 2 km', 'urutan' => 2],
            ['nilai' => 'sedang - Penglihatan kurang dari 1 km', 'label' => 'sedang - Penglihatan kurang dari 1 km', 'urutan' => 3],
            ['nilai' => 'tebal - Penglihatan kurang dari 200 m', 'label' => 'tebal - Penglihatan kurang dari 200 m', 'urutan' => 4],
        ];
        foreach ($kuKabutOptions as $opt) {
            ParameterOption::updateOrCreate(
                ['parameter_kode' => 'keadaan_udara_kabut', 'nilai' => $opt['nilai']],
                ['label' => $opt['label'], 'urutan' => $opt['urutan']]
            );
        }

        // Keadaan Udara: Angin Ribut Kencang
        $kuAnginRibutOptions = [
            ['nilai' => '-', 'label' => '-', 'urutan' => 1],
            ['nilai' => 'lemah - Kencang : kecepatan 30-50 km/jam', 'label' => 'lemah - Kencang : kecepatan 30-50 km/jam', 'urutan' => 2],
            ['nilai' => 'sedang - Amat kencang : kecepatan diatas 50 km/jam', 'label' => 'sedang - Amat kencang : kecepatan diatas 50 km/jam', 'urutan' => 3],
        ];
        foreach ($kuAnginRibutOptions as $opt) {
            ParameterOption::updateOrCreate(
                ['parameter_kode' => 'keadaan_udara_angin_ribut', 'nilai' => $opt['nilai']],
                ['label' => $opt['label'], 'urutan' => $opt['urutan']]
            );
        }

        // Keadaan Udara: Udara Buruk Tanpa Rambun
        $kuUdaraBurukOptions = [
            ['nilai' => '-', 'label' => '-', 'urutan' => 1],
            ['nilai' => 'ringan - Guntur dan kilat kadang-kadang', 'label' => 'ringan - Guntur dan kilat kadang-kadang', 'urutan' => 2],
            ['nilai' => 'sedang - Sering terjadi guntur dan kilat dengan hujan sedang,kec. angin 30-70 km/jam', 'label' => 'sedang - Sering terjadi guntur dan kilat dengan hujan sedang,kec. angin 30-70 km/jam', 'urutan' => 3],
            ['nilai' => 'kuat - Guntur dan kilat terus menerus dengan hujan lebat,kec. angin di atas 70 km/jam', 'label' => 'kuat - Guntur dan kilat terus menerus dengan hujan lebat,kec. angin di atas 70 km/jam', 'urutan' => 4],
        ];
        foreach ($kuUdaraBurukOptions as $opt) {
            ParameterOption::updateOrCreate(
                ['parameter_kode' => 'keadaan_udara_buruk_tanpa_rambun', 'nilai' => $opt['nilai']],
                ['label' => $opt['label'], 'urutan' => $opt['urutan']]
            );
        }

        // Keadaan Cuaca Waktu Peramatan
        $cuacaPeramatanOptions = [
            ['nilai' => '-', 'label' => '-', 'urutan' => 1],
            ['nilai' => '0 - Langit tak berawan / sedikit berawan', 'label' => '0 - Langit tak berawan / sedikit berawan', 'urutan' => 2],
            ['nilai' => '1 - Perawanan berganti-ganti / berubah-ubah', 'label' => '1 - Perawanan berganti-ganti / berubah-ubah', 'urutan' => 3],
            ['nilai' => '2 - Langit berawan seluruhnya', 'label' => '2 - Langit berawan seluruhnya', 'urutan' => 4],
            ['nilai' => '3 - Badai debu', 'label' => '3 - Badai debu', 'urutan' => 5],
            ['nilai' => '4 - Kabut/kabur yang tebal', 'label' => '4 - Kabut/kabur yang tebal', 'urutan' => 6],
            ['nilai' => '5 - Hujan rintik-rintik', 'label' => '5 - Hujan rintik-rintik', 'urutan' => 7],
            ['nilai' => '6 - Hujan', 'label' => '6 - Hujan', 'urutan' => 8],
            ['nilai' => '7 - Salju', 'label' => '7 - Salju', 'urutan' => 9],
            ['nilai' => '8 - Hujan tiba-tiba', 'label' => '8 - Hujan tiba-tiba', 'urutan' => 10],
            ['nilai' => '9 - Udara buruk dengan / tanpa hujan', 'label' => '9 - Udara buruk dengan / tanpa hujan', 'urutan' => 11],
        ];
        foreach ($cuacaPeramatanOptions as $opt) {
            ParameterOption::updateOrCreate(
                ['parameter_kode' => 'keadaan_cuaca_peramatan', 'nilai' => $opt['nilai']],
                ['label' => $opt['label'], 'urutan' => $opt['urutan']]
            );
        }

        // =============================================================
        // 2. INSTRUMEN / KARTU (1 s/d 14)
        // =============================================================

        $instSangkar = Instrument::updateOrCreate(
            ['nama' => 'Psikrometer Sangkar 1,2 m'],
            ['kategori' => 'taman_alat', 'is_active' => true, 'urutan_form' => 1]
        );

        $instAngin = Instrument::updateOrCreate(
            ['nama' => 'Anemometer & Wind Vane (Angin)'],
            ['kategori' => 'taman_alat', 'is_active' => true, 'urutan_form' => 2]
        );

        $instOpenPan = Instrument::updateOrCreate(
            ['nama' => 'Open Pan Evaporimeter (OP Penguapan)'],
            ['kategori' => 'taman_alat', 'is_active' => true, 'urutan_form' => 3]
        );

        $instGunnBellani = Instrument::updateOrCreate(
            ['nama' => 'Gunn-Bellani (Gunbellani)'],
            ['kategori' => 'taman_alat', 'is_active' => true, 'urutan_form' => 4]
        );

        $instCampbellStokes = Instrument::updateOrCreate(
            ['nama' => 'Campbell-Stokes (Lama Penyinaran)'],
            ['kategori' => 'taman_alat', 'is_active' => true, 'urutan_form' => 5]
        );

        $instSuhuMinRumput = Instrument::updateOrCreate(
            ['nama' => 'Termometer Suhu Minimum Rumput'],
            ['kategori' => 'taman_alat', 'is_active' => true, 'urutan_form' => 6]
        );

        $instSuhuEkstrem = Instrument::updateOrCreate(
            ['nama' => 'Termometer Suhu Udara Ekstrem (Sangkar 1,2 m)'],
            ['kategori' => 'taman_alat', 'is_active' => true, 'urutan_form' => 7]
        );

        $instTekananDanLuar = Instrument::updateOrCreate(
            ['nama' => 'Tekanan Udara QFE & Alat Luar'],
            ['kategori' => 'taman_alat', 'is_active' => true, 'urutan_form' => 8]
        );

        $instKeadaanUdara = Instrument::updateOrCreate(
            ['nama' => 'Keadaan Udara'],
            ['kategori' => 'taman_alat', 'is_active' => true, 'urutan_form' => 9]
        );

        $instCuacaPeramatan = Instrument::updateOrCreate(
            ['nama' => 'Keadaan Cuaca Waktu Peramatan & Catatan'],
            ['kategori' => 'taman_alat', 'is_active' => true, 'urutan_form' => 10]
        );

        $instAssman = Instrument::updateOrCreate(
            ['nama' => 'Psikrometer Assman (Bertingkat)'],
            ['kategori' => 'taman_alat', 'is_active' => true, 'urutan_form' => 11]
        );

        $instPiche = Instrument::updateOrCreate(
            ['nama' => 'Piche Evaporimeter (Penguapan Piche)'],
            ['kategori' => 'taman_alat', 'is_active' => true, 'urutan_form' => 12]
        );

        $instKualitatif = Instrument::updateOrCreate(
            ['nama' => 'Pengamatan Kualitatif (Tanah & Hujan)'],
            ['kategori' => 'taman_alat', 'is_active' => true, 'urutan_form' => 13]
        );

        $instTanah = Instrument::updateOrCreate(
            ['nama' => 'Termometer Tanah (Gundul & Berumput)'],
            ['kategori' => 'taman_alat', 'is_active' => true, 'urutan_form' => 14]
        );

        // =============================================================
        // 3. DAFTAR PARAMETER (SEMUA OPSIONAL & SERAGAM DI SEMUA JAM)
        // =============================================================
        $params = [
            // KARTU 1: Psikrometer Sangkar 1,2 m
            [
                'instrument_id' => $instSangkar->id,
                'kode' => 'suhu_bola_kering',
                'label' => 'TBK',
                'satuan' => '°C',
                'kartu' => 1,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 5,
                'batas_max' => 40,
                'kode_aws' => 'TA_meas',
                'urutan' => 10,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instSangkar->id,
                'kode' => 'suhu_bola_basah',
                'label' => 'TBB',
                'satuan' => '°C',
                'kartu' => 1,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 5,
                'batas_max' => 35,
                'kode_aws' => null,
                'urutan' => 20,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instSangkar->id,
                'kode' => 'rh_sangkar',
                'label' => 'RH',
                'satuan' => '%',
                'kartu' => 1,
                'sifat' => 'dihitung_app',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => 100,
                'kode_aws' => 'RH_meas',
                'urutan' => 30,
                'opsional' => true,
                'is_active' => true,
            ],

            // KARTU 2: Angin
            [
                'instrument_id' => $instAngin->id,
                'kode' => 'counter_angin_sebelum',
                'label' => 'Counter Sebelum (0,5 m)',
                'satuan' => 'km',
                'kartu' => 2,
                'sifat' => 'sebelum',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => null,
                'urutan' => 40,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instAngin->id,
                'kode' => 'counter_angin_dibaca',
                'label' => 'Counter Dibaca (0,5 m)',
                'satuan' => 'km',
                'kartu' => 2,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => null,
                'urutan' => 50,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instAngin->id,
                'kode' => 'counter_angin_rata',
                'label' => 'Counter Rata (0,5 m)',
                'satuan' => 'km/jam',
                'kartu' => 2,
                'sifat' => 'dihitung_nasional',
                'tipe_input' => 'number',
                'urutan' => 60,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instAngin->id,
                'kode' => 'counter_angin_7m_sebelum',
                'label' => 'Counter Sebelum (7 m)',
                'satuan' => 'km',
                'kartu' => 2,
                'sifat' => 'sebelum',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => null,
                'urutan' => 62,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instAngin->id,
                'kode' => 'counter_angin_7m_dibaca',
                'label' => 'Counter Dibaca (7 m)',
                'satuan' => 'km',
                'kartu' => 2,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => null,
                'urutan' => 64,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instAngin->id,
                'kode' => 'counter_angin_7m_rata',
                'label' => 'Counter Rata (7 m)',
                'satuan' => 'km/jam',
                'kartu' => 2,
                'sifat' => 'dihitung_nasional',
                'tipe_input' => 'number',
                'urutan' => 66,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instAngin->id,
                'kode' => 'arah_angin_10m',
                'label' => 'Arah Angin saat Peramatan (10 m)',
                'satuan' => '°',
                'kartu' => 2,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => 360,
                'kode_aws' => 'WD_meas',
                'urutan' => 68,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instAngin->id,
                'kode' => 'kecepatan_angin_10m',
                'label' => 'Kecepatan saat Pengamatan (10 m)',
                'satuan' => 'm/s',
                'kartu' => 2,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => 75, // sesuai batas_aws WS_meas & parameter-pengamatan.md
                'kode_aws' => 'WS_meas',
                'urutan' => 70,
                'opsional' => true,
                'is_active' => true,
            ],

            // KARTU 3: OP Penguapan
            [
                'instrument_id' => $instOpenPan->id,
                'kode' => 'tinggi_air_sebelum',
                'label' => 'Tinggi Air Sebelum',
                'satuan' => 'mm',
                'kartu' => 3,
                'sifat' => 'sebelum',
                'tipe_input' => 'number',
                'batas_min' => 10,
                'batas_max' => 46,
                'urutan' => 80,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instOpenPan->id,
                'kode' => 'tinggi_air_dibaca',
                'label' => 'Tinggi Air Dibaca',
                'satuan' => 'mm',
                'kartu' => 3,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 10,
                'batas_max' => 46,
                'urutan' => 90,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instOpenPan->id,
                'kode' => 'selisih_tinggi_air',
                'label' => 'Selisih Tinggi Air',
                'satuan' => 'mm',
                'kartu' => 3,
                'sifat' => 'dihitung_app',
                'tipe_input' => 'number',
                'batas_min' => -400,
                'batas_max' => 50,
                'urutan' => 100,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instOpenPan->id,
                'kode' => 'suhu_air_maks',
                'label' => 'T Air Maks',
                'satuan' => '°C',
                'kartu' => 3,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 10,
                'batas_max' => 46,
                'urutan' => 110,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instOpenPan->id,
                'kode' => 'suhu_air_min',
                'label' => 'T Air Min',
                'satuan' => '°C',
                'kartu' => 3,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 5,
                'batas_max' => 45,
                'urutan' => 120,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instOpenPan->id,
                'kode' => 'suhu_air_rata',
                'label' => 'T Rata Air',
                'satuan' => '°C',
                'kartu' => 3,
                'sifat' => 'dihitung_app',
                'tipe_input' => 'number',
                'urutan' => 130,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instOpenPan->id,
                'kode' => 'ch_diukur_openpan',
                'label' => 'CH Diukur',
                'satuan' => 'mm',
                'kartu' => 3,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => 300,
                'urutan' => 140,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instOpenPan->id,
                'kode' => 'penguapan_openpan',
                'label' => 'Penguapan',
                'satuan' => 'mm',
                'kartu' => 3,
                'sifat' => 'dihitung_app',
                'tipe_input' => 'number',
                'urutan' => 150,
                'opsional' => true,
                'is_active' => true,
            ],

            // KARTU 4: Gunn-Bellani (Gunbellani)
            [
                'instrument_id' => $instGunnBellani->id,
                'kode' => 'gunn_bellani_sebelum',
                'label' => 'Tinggi Air Sebelum',
                'satuan' => 'skala',
                'kartu' => 4,
                'sifat' => 'sebelum',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => 50,
                'urutan' => 152,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instGunnBellani->id,
                'kode' => 'gunn_bellani_baca_1',
                'label' => 'Tinggi Air Pembacaan I',
                'satuan' => 'skala',
                'kartu' => 4,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => 50,
                'urutan' => 154,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instGunnBellani->id,
                'kode' => 'gunn_bellani_baca_2',
                'label' => 'Tinggi Air Pembacaan II',
                'satuan' => 'skala',
                'kartu' => 4,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => 50,
                'urutan' => 156,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instGunnBellani->id,
                'kode' => 'gunn_bellani_selisih',
                'label' => 'Selisih Pembacaan',
                'satuan' => 'skala',
                'kartu' => 4,
                'sifat' => 'dihitung_app',
                'tipe_input' => 'number',
                'urutan' => 157,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instGunnBellani->id,
                'kode' => 'gunn_bellani_intensitas',
                'label' => 'Radiasi Matahari',
                'satuan' => 'kal/cm²',
                'kartu' => 4,
                'sifat' => 'dihitung_app',
                'tipe_input' => 'number',
                'koefisien' => 20.8,
                'urutan' => 158,
                'opsional' => true,
                'is_active' => true,
            ],

            // KARTU 5: Campbell-Stokes (Lama Penyinaran)
            [
                'instrument_id' => $instCampbellStokes->id,
                'kode' => 'campbell_stokes_8jam',
                'label' => '8 Jam',
                'satuan' => 'jam',
                'kartu' => 5,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => 8,
                'urutan' => 159,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instCampbellStokes->id,
                'kode' => 'campbell_stokes_12jam',
                'label' => '12 Jam',
                'satuan' => 'jam',
                'kartu' => 5,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => 12,
                'urutan' => 160,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instCampbellStokes->id,
                'kode' => 'lama_penyinaran_jam',
                'label' => 'Per Jam',
                'satuan' => 'jam',
                'kartu' => 5,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => 1,
                'urutan' => 161,
                'opsional' => true,
                'is_active' => true,
            ],

            // KARTU 6: Suhu Minimum Rumput
            [
                'instrument_id' => $instSuhuMinRumput->id,
                'kode' => 'suhu_min_rumput',
                'label' => 'Tmin',
                'satuan' => '°C',
                'kartu' => 6,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 5,
                'batas_max' => 45,
                'urutan' => 162,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instSuhuMinRumput->id,
                'kode' => 'suhu_min_rumput_reset',
                'label' => 'Treset',
                'satuan' => '°C',
                'kartu' => 6,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 5,
                'batas_max' => 45,
                'urutan' => 163,
                'opsional' => true,
                'is_active' => true,
            ],

            // KARTU 7: Suhu Udara Ekstrem (1,2 m)
            [
                'instrument_id' => $instSuhuEkstrem->id,
                'kode' => 'suhu_min_sangkar',
                'label' => 'Tmin',
                'satuan' => '°C',
                'kartu' => 7,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 5,
                'batas_max' => 45,
                'urutan' => 164,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instSuhuEkstrem->id,
                'kode' => 'suhu_min_sangkar_reset',
                'label' => 'Treset Min',
                'satuan' => '°C',
                'kartu' => 7,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 5,
                'batas_max' => 45,
                'urutan' => 165,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instSuhuEkstrem->id,
                'kode' => 'suhu_maks_sangkar',
                'label' => 'Tmax',
                'satuan' => '°C',
                'kartu' => 7,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 5,
                'batas_max' => 45,
                'urutan' => 166,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instSuhuEkstrem->id,
                'kode' => 'suhu_maks_sangkar_reset',
                'label' => 'Treset Max',
                'satuan' => '°C',
                'kartu' => 7,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 5,
                'batas_max' => 45,
                'urutan' => 167,
                'opsional' => true,
                'is_active' => true,
            ],

            // KARTU 8: Tekanan Udara QFE & Alat Luar
            [
                'instrument_id' => $instTekananDanLuar->id,
                'kode' => 'tekanan_udara_qfe',
                'label' => 'Tekanan Udara QFE',
                'satuan' => 'mb',
                'kartu' => 8,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 900,
                'batas_max' => 1100,
                'kode_aws' => 'PA_QFE',
                'urutan' => 168,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instTekananDanLuar->id,
                'kode' => 'jumlah_awan_okta',
                'label' => 'Jumlah Awan (Okta)',
                'satuan' => 'okta',
                'kartu' => 8,
                'sifat' => 'input',
                'tipe_input' => 'integer',
                'batas_min' => 0,
                'batas_max' => 8,
                'urutan' => 169,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instTekananDanLuar->id,
                'kode' => 'jarak_pandang_km',
                'label' => 'Penglihatan Mendatar (Jarak Pandang)',
                'satuan' => 'km',
                'kartu' => 8,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => 100,
                'urutan' => 170,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instTekananDanLuar->id,
                'kode' => 'curah_hujan_ombrometer',
                'label' => 'Curah Hujan (Ombrometer)',
                'satuan' => 'mm',
                'kartu' => 8,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => 300,
                'kode_aws' => 'rainHourly',
                'urutan' => 171,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instTekananDanLuar->id,
                'kode' => 'tekanan_udara_barograf',
                'label' => 'Microbarograf',
                'satuan' => 'mbar',
                'kartu' => 8,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 900,
                'batas_max' => 1100,
                'kode_aws' => 'PA_QFE',
                'urutan' => 172,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instTekananDanLuar->id,
                'kode' => 'suhu_udara_termograf',
                'label' => 'Termograf',
                'satuan' => '°C',
                'kartu' => 8,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'batas_min' => 0,
                'batas_max' => 50,
                'kode_aws' => 'TA_meas',
                'urutan' => 173,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instTekananDanLuar->id,
                'kode' => 'suhu_udara_maks',
                'label' => 'Suhu Udara Maksimum',
                'satuan' => '°C',
                'kartu' => 8,
                'sifat' => 'input',
                'sumber' => 'aws',
                'tipe_input' => 'number',
                'kode_aws' => 'TA_Max',
                'urutan' => 174,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instTekananDanLuar->id,
                'kode' => 'suhu_udara_min',
                'label' => 'Suhu Udara Minimum',
                'satuan' => '°C',
                'kartu' => 8,
                'sifat' => 'input',
                'sumber' => 'aws',
                'tipe_input' => 'number',
                'kode_aws' => 'TA_Min',
                'urutan' => 175,
                'opsional' => true,
                'is_active' => true,
            ],

            // KARTU 9: Keadaan Udara
            [
                'instrument_id' => $instKeadaanUdara->id,
                'kode' => 'keadaan_udara_hujan',
                'label' => 'Hujan',
                'satuan' => null,
                'kartu' => 9,
                'sifat' => 'input',
                'tipe_input' => 'select',
                'urutan' => 180,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instKeadaanUdara->id,
                'kode' => 'keadaan_udara_rambun',
                'label' => 'Rambun Tiba-tiba',
                'satuan' => null,
                'kartu' => 9,
                'sifat' => 'input',
                'tipe_input' => 'select',
                'urutan' => 181,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instKeadaanUdara->id,
                'kode' => 'keadaan_udara_pembekuan',
                'label' => 'Pembekuan (Embun Upas)',
                'satuan' => null,
                'kartu' => 9,
                'sifat' => 'input',
                'tipe_input' => 'select',
                'urutan' => 182,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instKeadaanUdara->id,
                'kode' => 'keadaan_udara_haze',
                'label' => 'Kabut Debu (Haze)',
                'satuan' => null,
                'kartu' => 9,
                'sifat' => 'input',
                'tipe_input' => 'select',
                'urutan' => 183,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instKeadaanUdara->id,
                'kode' => 'keadaan_udara_embun',
                'label' => 'Embun',
                'satuan' => null,
                'kartu' => 9,
                'sifat' => 'input',
                'tipe_input' => 'select',
                'urutan' => 184,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instKeadaanUdara->id,
                'kode' => 'keadaan_udara_badai_debu',
                'label' => 'Badai Debu',
                'satuan' => null,
                'kartu' => 9,
                'sifat' => 'input',
                'tipe_input' => 'select',
                'urutan' => 185,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instKeadaanUdara->id,
                'kode' => 'keadaan_udara_kabut',
                'label' => 'Kabut',
                'satuan' => null,
                'kartu' => 9,
                'sifat' => 'input',
                'tipe_input' => 'select',
                'urutan' => 186,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instKeadaanUdara->id,
                'kode' => 'keadaan_udara_angin_ribut',
                'label' => 'Angin Ribut Kencang',
                'satuan' => null,
                'kartu' => 9,
                'sifat' => 'input',
                'tipe_input' => 'select',
                'urutan' => 187,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instKeadaanUdara->id,
                'kode' => 'keadaan_udara_buruk_tanpa_rambun',
                'label' => 'Udara Buruk Tanpa Rambun',
                'satuan' => null,
                'kartu' => 9,
                'sifat' => 'input',
                'tipe_input' => 'select',
                'urutan' => 188,
                'opsional' => true,
                'is_active' => true,
            ],

            // KARTU 10: Keadaan Cuaca Waktu Peramatan & Catatan
            [
                'instrument_id' => $instCuacaPeramatan->id,
                'kode' => 'keadaan_cuaca_peramatan',
                'label' => 'Keadaan Cuaca Waktu Peramatan',
                'satuan' => null,
                'kartu' => 10,
                'sifat' => 'input',
                'tipe_input' => 'select',
                'urutan' => 190,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instCuacaPeramatan->id,
                'kode' => 'event_cuaca',
                'label' => 'EVENT',
                'satuan' => null,
                'kartu' => 10,
                'sifat' => 'input',
                'tipe_input' => 'text',
                'urutan' => 192,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instCuacaPeramatan->id,
                'kode' => 'catatan_agm1a',
                'label' => 'CATATAN AGM 1-A',
                'satuan' => null,
                'kartu' => 10,
                'sifat' => 'input',
                'tipe_input' => 'text',
                'urutan' => 194,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instCuacaPeramatan->id,
                'kode' => 'catatan_gunbellani',
                'label' => 'CATATAN GUNBELLANI',
                'satuan' => null,
                'kartu' => 10,
                'sifat' => 'input',
                'tipe_input' => 'text',
                'urutan' => 196,
                'opsional' => true,
                'is_active' => true,
            ],

            // KARTU 11: Psikrometer Assman (Tinggi 5, 10, 20, 50, 100, 150, 200 cm)
            ...array_merge(...array_map(function ($h, $idx) use ($instAssman) {
                return [
                    [
                        'instrument_id' => $instAssman->id,
                        'kode' => "assman_tbk_{$h}cm",
                        'label' => "Assman {$h} cm - TBK",
                        'satuan' => '°C',
                        'kartu' => 11,
                        'sifat' => 'input',
                        'tipe_input' => 'number',
                        'batas_min' => 5,
                        'batas_max' => 40,
                        'urutan' => 200 + ($idx * 3),
                        'opsional' => true,
                        'is_active' => true,
                    ],
                    [
                        'instrument_id' => $instAssman->id,
                        'kode' => "assman_tbb_{$h}cm",
                        'label' => "Assman {$h} cm - TBB",
                        'satuan' => '°C',
                        'kartu' => 11,
                        'sifat' => 'input',
                        'tipe_input' => 'number',
                        'batas_min' => 5,
                        'batas_max' => 35,
                        'urutan' => 201 + ($idx * 3),
                        'opsional' => true,
                        'is_active' => true,
                    ],
                    [
                        'instrument_id' => $instAssman->id,
                        'kode' => "assman_rh_{$h}cm",
                        'label' => "Assman {$h} cm - RH",
                        'satuan' => '%',
                        'kartu' => 11,
                        'sifat' => 'dihitung_app',
                        'tipe_input' => 'number',
                        'batas_min' => 0,
                        'batas_max' => 100,
                        'urutan' => 202 + ($idx * 3),
                        'opsional' => true,
                        'is_active' => true,
                    ],
                ];
            }, [5, 10, 20, 50, 100, 150, 200], array_keys([5, 10, 20, 50, 100, 150, 200]))),

            // KARTU 12: Piche Penguapan
            [
                'instrument_id' => $instPiche->id,
                'kode' => 'piche_sebelum',
                'label' => 'Pembacaan Piche Sebelum',
                'satuan' => 'cm³',
                'kartu' => 12,
                'sifat' => 'sebelum',
                'tipe_input' => 'number',
                'urutan' => 250,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instPiche->id,
                'kode' => 'piche_sekarang',
                'label' => 'Pembacaan Piche Sekarang',
                'satuan' => 'cm³',
                'kartu' => 12,
                'sifat' => 'input',
                'tipe_input' => 'number',
                'urutan' => 252,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instPiche->id,
                'kode' => 'penguapan_piche',
                'label' => 'Penguapan Piche',
                'satuan' => 'cm³',
                'kartu' => 12,
                'sifat' => 'dihitung_app',
                'tipe_input' => 'number',
                'urutan' => 254,
                'opsional' => true,
                'is_active' => true,
            ],

            // KARTU 13: Kualitatif (Keadaan Tanah, Hujan & Keterangan AGM 1-B)
            [
                'instrument_id' => $instKualitatif->id,
                'kode' => 'keadaan_tanah',
                'label' => 'Keadaan Tanah',
                'satuan' => null,
                'kartu' => 13,
                'sifat' => 'input',
                'tipe_input' => 'select',
                'urutan' => 260,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instKualitatif->id,
                'kode' => 'keadaan_hujan',
                'label' => 'Keadaan Hujan',
                'satuan' => null,
                'kartu' => 13,
                'sifat' => 'input',
                'tipe_input' => 'select',
                'urutan' => 262,
                'opsional' => true,
                'is_active' => true,
            ],
            [
                'instrument_id' => $instKualitatif->id,
                'kode' => 'keterangan_agm1b',
                'label' => 'Keterangan AGM 1-B',
                'satuan' => null,
                'kartu' => 13,
                'sifat' => 'input',
                'tipe_input' => 'text',
                'urutan' => 264,
                'opsional' => true,
                'is_active' => true,
            ],

            // KARTU 14: Suhu Tanah (0, 2, 5, 10, 20, 50, 100 cm)
            ...array_merge(...array_map(function ($d, $idx) use ($instTanah) {
                $is2cm = ($d === 2);
                return [
                    [
                        'instrument_id' => $instTanah->id,
                        'kode' => "suhu_tanah_rumput_{$d}cm",
                        'label' => "Berumput {$d} cm",
                        'satuan' => '°C',
                        'kartu' => 14,
                        'sifat' => 'input',
                        'tipe_input' => 'number',
                        'batas_min' => 0,
                        'batas_max' => 65,
                        'urutan' => 270 + ($idx * 2),
                        'opsional' => true,
                        'is_active' => !$is2cm, // Baris 2 cm nonaktif (cetak 9999)
                    ],
                    [
                        'instrument_id' => $instTanah->id,
                        'kode' => "suhu_tanah_gundul_{$d}cm",
                        'label' => "Gundul {$d} cm",
                        'satuan' => '°C',
                        'kartu' => 14,
                        'sifat' => 'input',
                        'tipe_input' => 'number',
                        'batas_min' => 0,
                        'batas_max' => 65,
                        'urutan' => 271 + ($idx * 2),
                        'opsional' => true,
                        'is_active' => !$is2cm, // Baris 2 cm nonaktif (cetak 9999)
                    ],
                ];
            }, [0, 2, 5, 10, 20, 50, 100], array_keys([0, 2, 5, 10, 20, 50, 100]))),
        ];

        foreach ($params as $p) {
            $p['jadwal_baca'] = ['JAM_PENUH', 'AGM1B'];
            InstrumentParameter::updateOrCreate(
                ['kode' => $p['kode']],
                $p
            );
        }
    }
}
