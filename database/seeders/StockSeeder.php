<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class StockSeeder extends Seeder
{
    public function run(): void
    {
        // Met à jour tous les produits pour avoir 100 en stock
        DB::table('products')->update(['stock_quantity' => 100]);
        
        $this->command->info('Tous les produits ont reçu un stock de 100 !');
    }
}
