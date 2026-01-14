<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$response = $kernel->handle(
    $request = Illuminate\Http\Request::capture()
);

use App\Models\Order;

// Mettre à jour les commandes où l'email correspond ou simplement les dernières si c'est pour tester
// On va lier toutes les dernières commandes à l'user 2 pour être sûr
$updated = Order::whereNull('user_id')->update(['user_id' => 2]);

echo "Mise à jour de $updated commandes. Elles sont maintenant liées à l'utilisateur ID 2 (rassil).";
