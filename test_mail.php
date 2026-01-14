<?php

require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

echo "--- DEBUT DU TEST D'ENVOI ---\n";

try {
    $to = env('MAIL_ADMIN_ADDRESS') ?? 'votre-email@outlook.com';
    echo "Tentative d'envoi à : $to ...\n";

    Mail::raw("Ceci est un test de connexion SMTP depuis votre site Maison d'Or. Si vous recevez ce message, votre configuration Outlook est CORRECTE !", function ($message) use ($to) {
        $message->to($to)
                ->subject("Test de connexion E-mail - Maison d'Or");
    });

    echo "✅ SUCCÈS : L'e-mail a été envoyé à Laravel.\n";
    echo "Vérifiez maintenant votre boîte de réception Outlook.\n";
    
    if (env('MAIL_MAILER') === 'log') {
        echo "⚠️ ATTENTION : Votre MAIL_MAILER est encore sur 'log'.\n";
        echo "L'e-mail n'est pas réellement parti, il est écrit dans storage/logs/laravel.log\n";
    }

} catch (\Exception $e) {
    echo "❌ ÉCHEC : L'envoi a échoué.\n";
    echo "Erreur : " . $e->getMessage() . "\n";
    echo "\nVérifiez vos identifiants dans le fichier .env (Username et Password).\n";
}

echo "--- FIN DU TEST ---\n";
