<?php

use Illuminate\Database\Migrations\Migration;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

return new class extends Migration
{
    public function up(): void
    {
        $user = User::where('email', 'admin@bijouterie.com')->first();
        
        if ($user) {
            $user->role = 'admin';
            // On réinitialise aussi le mot de passe pour être sûr
            $user->password = Hash::make('MaisonDor2026!Secured');
            $user->save();
            echo "✅ Compte admin@bijouterie.com promu ADMIN avec succès.\n";
        } else {
            // Création si inexistant (ceinture et bretelles)
            User::create([
                'name' => 'Administrateur',
                'email' => 'admin@bijouterie.com',
                'password' => Hash::make('MaisonDor2026!Secured'),
                'role' => 'admin',
                'phone' => '00000000',
                'address' => 'Siege Social',
            ]);
            echo "✅ Compte admin@bijouterie.com CRÉÉ avec succès.\n";
        }
    }

    public function down(): void
    {
        // Rien à faire
    }
};
