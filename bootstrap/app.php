<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        // Activation de Sanctum pour les requêtes API (Stateful)
        $middleware->statefulApi();

        // Enregistrement des middlewares globaux
        $middleware->append(\App\Http\Middleware\SecurityHeaders::class);
        
        // Aliases pour les middlewares de routes
        $middleware->alias([
            'admin.auth' => \App\Http\Middleware\AdminAuth::class,
        ]);

        // Désactiver CSRF pour les routes API (car on utilise des tokens ou on gère ça via l'API)
        $middleware->validateCsrfTokens(except: [
            'api/*',
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();
