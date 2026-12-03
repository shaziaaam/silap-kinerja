@echo off
rem Menjalankan artisan dengan PHP 8.3 (XAMPP di PATH masih 8.2).
rem Pakai: serve.bat            -> php artisan serve
rem        serve.bat migrate    -> php artisan migrate
set "PHP83=%LOCALAPPDATA%\Microsoft\WinGet\Packages\PHP.PHP.8.3_Microsoft.Winget.Source_8wekyb3d8bbwe\php.exe"
if "%~1"=="" (
  "%PHP83%" artisan serve
) else (
  "%PHP83%" artisan %*
)
