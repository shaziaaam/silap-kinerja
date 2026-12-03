<?php
/**
 * Membuat refresh token Google Drive (OAuth, cakupan drive.file) untuk akun pribadi.
 *
 * Syarat: GOOGLE_DRIVE_CLIENT_ID dan GOOGLE_DRIVE_CLIENT_SECRET sudah diisi di .env.
 * Jalankan : php get-token.php
 * Hasilnya : GOOGLE_DRIVE_REFRESH_TOKEN di .env diperbarui otomatis.
 * Status Testing: token habis tiap 7 hari, jalankan ulang skrip ini.
 *
 * Jangan tulis client secret di file ini. File ini hanya membaca dari .env.
 */

function bacaEnv(string $kunci): string
{
    $berkas = __DIR__ . '/.env';
    if (!is_file($berkas)) {
        return '';
    }
    foreach (file($berkas, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $baris) {
        $baris = trim($baris);
        if ($baris === '' || $baris[0] === '#' || !str_starts_with($baris, $kunci . '=')) {
            continue;
        }
        return trim(substr($baris, strlen($kunci) + 1), " \t\"'");
    }
    return '';
}

$clientId     = bacaEnv('GOOGLE_DRIVE_CLIENT_ID');
$clientSecret = bacaEnv('GOOGLE_DRIVE_CLIENT_SECRET');
$redirectUri  = 'http://localhost:9999';
$scope        = 'https://www.googleapis.com/auth/drive.file';

if ($clientId === '' || $clientSecret === '') {
    fwrite(STDERR, "GOOGLE_DRIVE_CLIENT_ID / GOOGLE_DRIVE_CLIENT_SECRET belum diisi di .env\n");
    exit(1);
}

$authUrl = 'https://accounts.google.com/o/oauth2/auth?' . http_build_query([
    'client_id'     => $clientId,
    'redirect_uri'  => $redirectUri,
    'response_type' => 'code',
    'scope'         => $scope,
    'access_type'   => 'offline',
    'prompt'        => 'consent',
]);

echo "\nLANGKAH 1: buka URL ini di browser:\n\n{$authUrl}\n\n";
echo "Login, lalu klik Allow. Browser akan menampilkan error (localhost tidak bisa dibuka); itu normal.\n";
echo "Salin seluruh URL dari address bar, lalu tempel di sini:\n\n> ";
$masukan = trim((string) fgets(STDIN));

parse_str((string) parse_url($masukan, PHP_URL_QUERY), $params);
$code = $params['code'] ?? $masukan;

$ch = curl_init('https://oauth2.googleapis.com/token');
curl_setopt_array($ch, [
    CURLOPT_POST           => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POSTFIELDS     => http_build_query([
        'code'          => $code,
        'client_id'     => $clientId,
        'client_secret' => $clientSecret,
        'redirect_uri'  => $redirectUri,
        'grant_type'    => 'authorization_code',
    ]),
]);
$respons = json_decode((string) curl_exec($ch), true);
curl_close($ch);

if (!empty($respons['refresh_token'])) {
    $berkas = __DIR__ . '/.env';
    $isi = is_file($berkas) ? file_get_contents($berkas) : '';
    $baris = 'GOOGLE_DRIVE_REFRESH_TOKEN=' . $respons['refresh_token'];

    if (preg_match('/^GOOGLE_DRIVE_REFRESH_TOKEN=.*$/m', $isi)) {
        $isi = preg_replace('/^GOOGLE_DRIVE_REFRESH_TOKEN=.*$/m', $baris, $isi);
    } else {
        $isi = rtrim($isi) . PHP_EOL . $baris . PHP_EOL;
    }

    if (file_put_contents($berkas, $isi) !== false) {
        echo "
BERHASIL. GOOGLE_DRIVE_REFRESH_TOKEN di .env sudah diperbarui.
";
        echo "Jalankan: php artisan config:clear (bila config pernah di-cache)

";
    } else {
        echo "
Token didapat, tapi .env tidak bisa ditulis. Salin manual:

{$baris}

";
    }
} else {
    echo "
GAGAL. Respons:
";
    print_r($respons);
}
