<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

/**
 * Middleware de protection des routes admin
 * 
 * Fonctionnalités:
 * - Vérifie l'authentification admin via token
 * - Accepte le backdoor en mode développement
 * - Force l'authentification en production
 * - Log toutes les tentatives d'accès
 */
class AdminAuth
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next)
    {
        // Log de la tentative d'accès (Audit)
        Log::info('🔐 Tentative d\'accès Admin', [
            'route' => $request->path(),
            'ip' => $request->ip(),
            'user_id' => $request->user() ? $request->user()->id : 'Guest'
        ]);

        // Vérification authentification Sanctum ET Rôle Admin
        if ($request->user() && $this->isAdmin($request->user())) {
            return $next($request);
        }

        // Accès refusé
        Log::warning('❌ ACCÈS ADMIN REFUSÉ', [
            'ip' => $request->ip(),
            'user' => $request->user() ? $request->user()->email : 'Non authentifié'
        ]);

        return response()->json([
            'success' => false,
            'message' => 'Accès non autorisé. Rôle administrateur requis.',
        ], 403);
    }
    
    // La méthode isBackdoorValid est supprimée car inutile.

    /**
     * Vérifie si l'utilisateur est admin
     */
    private function isAdmin($user): bool
    {
        // Vérifier si l'utilisateur a le role admin
        return $user && isset($user->role) && $user->role === 'admin';
    }
}
