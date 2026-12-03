<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Google Drive Configuration
    |--------------------------------------------------------------------------
    |
    | Configuration for storing observation evidence photos using Google Drive API
    | via Service Account (Content Manager on the institutional Shared Drive) or via OAuth on a personal My Drive (scope drive.file).
    |
    */

    // Path to the downloaded service account JSON key file
    // (a relative path is resolved from the project root, not the web server's cwd)
    'service_account_path' => (function () {
        $path = env('GOOGLE_SERVICE_ACCOUNT_PATH', storage_path('app/google-service-account.json'));
        return preg_match('#^([a-zA-Z]:)?[\/]#', $path) ? $path : base_path($path);
    })(),

    // Optional raw JSON credentials content (useful for CI/CD or docker env variables)
    'service_account_json' => env('GOOGLE_SERVICE_ACCOUNT_JSON'),

    // Shared Drive (Team Drive) ID where the service account is a member (Content manager)
    'shared_drive_id' => env('GOOGLE_DRIVE_SHARED_DRIVE_ID'),

    // Specific Folder ID to store photos (defaults to the Shared Drive root / My Drive root if empty).
    // With OAuth drive.file leave empty: the app only sees folders it created itself.
    'folder_id' => env('GOOGLE_DRIVE_FOLDER_ID'),

    // Mandatory parameter for Shared Drives operations
    'supports_all_drives' => filter_var(env('GOOGLE_DRIVE_SUPPORTS_ALL_DRIVES', true), FILTER_VALIDATE_BOOLEAN),

    // OAuth 2.0 credentials for personal My Drive (used when Service Account is not set)
    'oauth_client_id' => env('GOOGLE_DRIVE_CLIENT_ID'),
    'oauth_client_secret' => env('GOOGLE_DRIVE_CLIENT_SECRET'),
    'oauth_refresh_token' => env('GOOGLE_DRIVE_REFRESH_TOKEN'),
];
