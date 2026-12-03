<?php

namespace App\Console\Commands;

use App\Models\Observation;
use App\Services\GoogleDriveService;
use Illuminate\Console\Command;

/**
 * Periksa apakah kredensial Google Drive masih berlaku. Berguna terutama untuk OAuth berstatus
 * "Testing", yang refresh token-nya habis tiap 7 hari (perbarui dengan `php get-token.php`).
 */
class CekDrive extends Command
{
    protected $signature = 'skp:cek-drive';

    protected $description = 'Periksa koneksi Google Drive dan jumlah foto yang masih menunggu diunggah';

    public function handle(GoogleDriveService $drive): int
    {
        $this->line('PHOTO_DISK : ' . config('skp.photo_disk'));
        $this->line('Jalur      : ' . $drive->mode());

        try {
            $tertunda = Observation::whereNotNull('photo_ref')
                ->whereNull('foto_gdrive_id')
                ->where('photo_ref', 'like', '%/%')
                ->count();
            $this->line("Foto menunggu unggah ke Drive: {$tertunda}");
        } catch (\Throwable) {
            $this->warn('Foto menunggu unggah: tidak diketahui (database tidak bisa dihubungi).');
        }

        $galat = $drive->ping();
        if ($galat === null) {
            $this->info('Koneksi Google Drive OK.');
            return self::SUCCESS;
        }

        $this->error('Koneksi Google Drive GAGAL: ' . $galat);
        if (str_contains($galat, 'invalid_grant')) {
            $this->warn('Refresh token habis atau dicabut. Jalankan: php get-token.php');
        }
        $this->line('Foto tidak hilang; tetap di server dan diunggah otomatis setelah koneksi pulih.');

        return self::FAILURE;
    }
}
