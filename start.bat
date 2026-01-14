@echo off
echo ========================================
echo   Bijouterie - Demarrage de l'application
echo ========================================
echo.
echo Demarrage du serveur API PHP sur http://localhost:8000 - LARAVEL
echo.
start "API Backend" cmd /k "cd /d c:\xampp\htdocs\stage && C:\xampp\php\php.exe artisan serve --port=8000"
timeout /t 3 /nobreak >nul
echo.
echo Demarrage du serveur Frontend React sur http://localhost:5173
echo.
start "Frontend React" cmd /k "cd /d c:\xampp\htdocs\stage && node_modules\.bin\vite"
echo.
echo ========================================
echo   Les deux serveurs sont en cours de demarrage!
echo ========================================
echo.
echo   - API Backend:  http://localhost:8000
echo   - Frontend:     http://localhost:5173
echo.
echo Appuyez sur une touche pour fermer cette fenetre...
pause >nul
