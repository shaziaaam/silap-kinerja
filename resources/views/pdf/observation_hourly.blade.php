<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Laporan Pengamatan Cuaca - BMKG</title>
    <style>
        @font-face {
            font-family: 'Inter';
            font-style: normal;
            font-weight: normal;
            src: url('{{ str_replace('\\', '/', resource_path('fonts/Inter-Regular.ttf')) }}') format('truetype');
        }
        @font-face {
            font-family: 'Inter';
            font-style: normal;
            font-weight: bold;
            src: url('{{ str_replace('\\', '/', resource_path('fonts/Inter-Bold.ttf')) }}') format('truetype');
        }
        @font-face {
            font-family: 'Inter';
            font-style: italic;
            font-weight: normal;
            src: url('{{ str_replace('\\', '/', resource_path('fonts/Inter-Italic.ttf')) }}') format('truetype');
        }
        @page { size: A4 portrait; margin: 12mm 12mm 14mm 12mm; }
        body { font-family: 'Inter', Arial, Helvetica, sans-serif; font-size: 11px; color: #1e293b; margin: 0; }

        .kop-wrap { border-bottom: 2.5px solid #000000; padding-bottom: 7px; }
        .kop-line2 { border-bottom: 0.75px solid #000000; margin-top: 2px; margin-bottom: 18px; }
        .kop { width: 100%; border-collapse: collapse; font-family: 'Inter', Arial, Helvetica, sans-serif; }
        .kop td { vertical-align: middle; }
        .kop .logo { width: 82px; padding-left: 20px; padding-right: 6px; text-align: right; }
        .kop .logo img { width: 56px; height: auto; display: block; margin-left: auto; }
        .kop .teks { text-align: center; padding-left: 4px; padding-right: 4px; line-height: 1.3; }
        .kop .i1 { font-size: 16px; font-weight: bold; color: #000000; }
        .kop .i2 { font-size: 14.5px; font-weight: normal; color: #000000; margin-top: 1px; }
        .kop .i3 { font-size: 9.2px; font-weight: normal; color: #000000; margin-top: 2px; white-space: nowrap; }
        .judul { text-align: center; font-size: 13.5px; font-weight: bold; color: #000000; text-transform: uppercase; margin: 0 0 12px 0; }

        .meta { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
        .meta td { padding: 2px 0; font-size: 11px; vertical-align: top; }
        .meta td.l { width: 13%; color: #475569; }

        .tabel { width: 100%; border-collapse: collapse; }
        .tabel th { background: #e2e8f0; border: 1px solid #94a3b8; padding: 4px 5px; font-size: 10px; text-align: center; }
        .tabel td { border: 1px solid #cbd5e1; padding: 3px 5px; font-size: 10px; vertical-align: middle; }
        .tabel tr.kartu td { background: #dbeafe; color: #0f172a; font-weight: bold; font-size: 10.5px; border-color: #94a3b8; }
        .tabel tr { page-break-inside: avoid; }
        .c { text-align: center; }
        .nilai { text-align: center; font-weight: bold; font-size: 10px; }
        .na { color: #94a3b8; font-weight: normal; }
        .auto { color: #15803d; font-style: italic; font-weight: normal; }
        .pre { color: #475569; }
        .ket { font-size: 9.5px; color: #475569; }
        .ket.ketik { color: #0369a1; font-weight: bold; }

        .legend { font-size: 9.5px; color: #475569; margin-top: 7px; line-height: 1.4; }
        .batal { background: #fffbeb; border: 1px solid #fde68a; padding: 6px; border-radius: 3px; color: #92400e; margin-bottom: 8px; font-size: 10.5px; }
        .ttd { width: 100%; margin-top: 16px; page-break-inside: avoid; }
        .ttd td { text-align: center; font-size: 11px; vertical-align: top; }
        .foot { position: fixed; bottom: -8mm; left: 0; right: 0; font-size: 9px; color: #94a3b8; }
    </style>
</head>
<body>
@php
    $jam = $jamWib ?? substr($observation->schedule->jam_wib ?? '07:00', 0, 5);
    $shift = $observation->shift ?? ((int) substr($jam, 0, 2) < 15 ? 'pagi' : 'siang');
    $agm = in_array($jam, ['07:30', '13:30', '17:30'], true);
    $judulKartu = [
        1 => '1. Psikrometer Sangkar (1,2 m)',
        2 => '2. Anemometer & Wind Vane (Angin)',
        3 => '3. Open Pan Evaporimeter (OP Penguapan)',
        4 => '4. Gunn-Bellani (Gunbellani)',
        5 => '5. Campbell-Stokes (Lama Penyinaran)',
        6 => '6. Suhu Minimum Rumput',
        7 => '7. Suhu Udara Ekstrem (Sangkar 1,2 m)',
        8 => '8. Tekanan Udara QFE & Alat Luar',
        9 => '9. Keadaan Udara',
        10 => '10. Keadaan Cuaca Waktu Peramatan & Catatan',
        11 => '11. Psikrometer Assman (Bertingkat)',
        12 => '12. Piche Evaporimeter (Penguapan Piche)',
        13 => '13. Pengamatan Kualitatif (Tanah & Hujan)',
        14 => '14. Termometer Tanah (Gundul & Berumput)',
    ];
    $kelompok = $parameters->groupBy(fn ($p) => $p->kartu ?? 8)->sortKeys();
    $no = 0;
    $logoKop = collect([public_path('images/brand/bmkg-kop.jpg'), public_path('images/brand/bmkg.png'), public_path('images/brand/logo.png')])->first(fn ($p) => file_exists($p));
@endphp

    <div class="foot">
        Dicetak dari Sasaran Kinerja Pegawai {{ now()->format('d/m/Y H:i') }} WIB &middot;
        status: {{ $observation->status_approval === 'approved' ? 'Terverifikasi' : 'Belum diverifikasi' }} &middot;
        urutan baris sama dengan urutan input form nasional
    </div>

    <div class="kop-wrap">
        <table class="kop">
            <tr>
                <td class="logo">
                    @if($logoKop)<img src="{{ $logoKop }}" alt="BMKG">@endif
                </td>
                <td class="teks">
                    <div class="i1">BADAN METEOROLOGI, KLIMATOLOGI, DAN GEOFISIKA</div>
                    <div class="i2">STASIUN KLIMATOLOGI JAWA TENGAH</div>
                    <div class="i3">Jl. Siliwangi No.&nbsp;291, Semarang 50145 &middot; Telp. (024) 7609016 &middot; Fax. (024) 7612394 &middot; Email: staklim.semarang@bmkg.go.id</div>
                </td>
            </tr>
        </table>
    </div>
    <div class="kop-line2"></div>

    <div class="judul">Laporan Pengamatan Cuaca Shift {{ ucfirst($shift) }}</div>

    <table class="meta">
        <tr>
            <td class="l">Stasiun</td><td>: Stasiun Klimatologi Jawa Tengah ({{ config('skp.stasiun_id', '96835') }})</td>
            <td class="l">Pengamat</td><td>: {{ $observation->user->nama ?? '-' }}</td>
        </tr>
        <tr>
            <td class="l">Tanggal</td><td>: {{ \Carbon\Carbon::parse($observation->tanggal)->locale('id')->isoFormat('dddd, D MMMM YYYY') }}</td>
            <td class="l">NIP</td><td>: {{ $observation->user->nip ?? '-' }}</td>
        </tr>
        <tr>
            <td class="l">Jam</td><td>: {{ str_replace(':', '.', $jam) }} WIB ({{ str_replace(':', '.', $jam) }} WS) &middot; {{ $agm ? 'AGM 1-B (tab FDIH)' : 'jam penuh' }}</td>
            <td class="l">Shift</td><td>: {{ ucfirst($shift) }}</td>
        </tr>
    </table>

    @if($observation->alasan_batal)
        <div class="batal"><b>Kondisi khusus:</b> {{ $observation->alasan_batal }}</div>
    @endif

    <table class="tabel">
        <thead>
            <tr>
                <th style="width:6%">No</th>
                <th style="width:44%">Parameter</th>
                <th style="width:16%">Nilai</th>
                <th style="width:10%">Satuan</th>
                <th>Keterangan</th>
            </tr>
        </thead>
        <tbody>
        @foreach($kelompok as $k => $daftar)
            <tr class="kartu"><td colspan="5">{{ $judulKartu[$k] ?? 'Kartu ' . $k }}</td></tr>
            @foreach($daftar as $p)
                @php
                    $no++;
                    $manual = $nilai[$p->kode]['manual'] ?? null;
                    $ada = $manual !== null && $manual !== '';
                    $teksBebas = in_array($p->tipe_input, ['text', 'select'], true);

                    if (!$p->is_active) {
                        $isi = '<span class="na">9999</span>'; $ket = 'Nonaktif'; $kelasKet = '';
                    } elseif ($p->sifat === 'dihitung_nasional') {
                        $isi = '<span class="auto">otomatis</span>'; $ket = 'Otomatis (nasional)'; $kelasKet = '';
                    } elseif ($p->sifat === 'dihitung_app') {
                        $isi = $ada ? e($manual) : '<span class="na">&ndash;</span>'; $ket = 'Dihitung, cek'; $kelasKet = '';
                    } elseif ($p->sifat === 'sebelum') {
                        $isi = $ada ? '<span class="pre">' . e($manual) . '</span>' : '<span class="na">9999</span>'; $ket = 'Bacaan sebelumnya'; $kelasKet = '';
                    } elseif ($p->sumber === 'aws') {
                        $isi = '<span class="na">&ndash;</span>'; $ket = 'Hanya dari AWS'; $kelasKet = '';
                    } elseif ($ada) {
                        $isi = e($manual); $ket = 'Diketik'; $kelasKet = 'ketik';
                    } else {
                        $isi = $teksBebas ? '<span class="na">&ndash;</span>' : '<span class="na">9999</span>';
                        $ket = $teksBebas ? 'Kosong' : 'Tidak diukur'; $kelasKet = '';
                    }
                @endphp
                <tr>
                    <td class="c">{{ $no }}</td>
                    <td>{{ $p->label }}</td>
                    <td class="nilai">{!! $isi !!}</td>
                    <td class="c">{{ $teksBebas ? '' : $p->satuan }}</td>
                    <td class="ket {{ $kelasKet }}">{{ $ket }}</td>
                </tr>
            @endforeach
        @endforeach
        </tbody>
    </table>

    <div class="legend">
        <b>Keterangan:</b> Diketik = salin ke form nasional sesuai urutan nomor &middot; Otomatis (nasional) = dihitung sistem nasional, tidak perlu diketik &middot;
        Dihitung, cek = dihitung aplikasi untuk mencocokkan &middot; Bacaan sebelumnya = terisi dari pembacaan terakhir &middot; 9999 = tidak diukur.
    </div>

    <table class="ttd">
        <tr>
            <td style="width:50%"></td>
            <td style="width:50%">
                Semarang, {{ \Carbon\Carbon::parse($observation->tanggal)->locale('id')->isoFormat('D MMMM YYYY') }}<br>Pengamat,
                <div style="height:40px"></div>
                <b><u>{{ $observation->user->nama ?? '-' }}</u></b><br>NIP. {{ $observation->user->nip ?? '-' }}
            </td>
        </tr>
    </table>
</body>
</html>
