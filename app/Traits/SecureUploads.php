<?php

namespace App\Traits;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

trait SecureUploads
{
    /**
     * Upload sécurisé avec redimensionnement automatique
     *
     * @param UploadedFile $file Le fichier à uploader
     * @param string $folder Dossier de destination
     * @return string|false Le chemin relatif du fichier ou false si erreur
     */
    public function uploadSecureImage(UploadedFile $file, string $folder = 'images')
    {
        try {
            // 1. Double vérification du type MIME
            $allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
            if (!in_array($file->getMimeType(), $allowedMimes)) {
                return false;
            }

            // 2. Générer un nom de fichier sécurisé (UUID) en .webp pour la performance
            $filename = Str::uuid() . '.webp';
            $destinationPath = public_path($folder);

            // Créer le dossier s'il n'existe pas
            if (!file_exists($destinationPath)) {
                mkdir($destinationPath, 0755, true);
            }

            // 3. Traitement de l'image (Intervention Image v3 - Méthode Directe)
            // On instancie le manager avec le driver GD (standard PHP)
            $manager = new ImageManager(new Driver());
            
            // Lecture et redimensionnement
            $image = $manager->read($file);
            $image->scale(width: 1200); // Redimensionne si plus large que 1200px, garde les proportions

            // Sauvegarde le fichier final
            $image->toWebp(80)->save($destinationPath . '/' . $filename);

            // Retourner le chemin relatif pour l'URL
            return '/' . $folder . '/' . $filename;

        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error('Erreur redimensionnement image: ' . $e->getMessage());
            
            // Fallback: Si le redimensionnement échoue, on tente un upload classique
            try {
                $filename = Str::uuid() . '.' . $file->getClientOriginalExtension();
                $file->move(public_path($folder), $filename);
                return '/' . $folder . '/' . $filename;
            } catch (\Throwable $e2) {
                return false;
            }
        }
    }
}
