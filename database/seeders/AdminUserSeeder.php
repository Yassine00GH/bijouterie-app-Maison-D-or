<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Vérifie si l'admin existe déjà pour éviter les doublons
        if (!User::where('email', 'admin@bijouterie.com')->exists()) {
            User::create([
                'name' => 'Administrateur',
                'email' => 'admin@bijouterie.com',
                'password' => Hash::make('MaisonDor2026!Secured'), // Mot de passe FORT
                'role' => 'admin',
                'phone' => '00000000',
                'address' => 'Siege Social',
            ]);
            $this->command->info('✅ Compte Admin créé : admin@bijouterie.com / MaisonDor2026!Secured');
        } else {
            $this->command->info('⚠️ Le compte Admin existe déjà.');
        }
    }
}
