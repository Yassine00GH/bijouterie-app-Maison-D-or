<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class SecurityHeaders
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    public function handle(Request $request, Closure $next)
    {
        $response = $next($request);

        // Protection contre le clickjacking (empêche le site d'être chargé dans une iframe sauf même origine)
        $response->headers->set('X-Frame-Options', 'SAMEORIGIN');

        // Protection contre le sniffing de type MIME (force le navigateur à respecter le type déclaré)
        $response->headers->set('X-Content-Type-Options', 'nosniff');

        // Protection XSS (Cross-Site Scripting) - active le filtre XSS du navigateur
        $response->headers->set('X-XSS-Protection', '1; mode=block');

        // Referrer Policy (contrôle les infos envoyées lors de la navigation vers un autre site)
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');

        // Permissions Policy (désactive les fonctionnalités sensibles non utilisées comme la caméra, micro, etc.)
        $response->headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');

        // Strict Transport Security (HSTS) - Force HTTPS (activé seulement en production pour éviter les soucis en local)
        if (app()->environment('production')) {
            $response->headers->set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
        }

        return $response;
    }
}
