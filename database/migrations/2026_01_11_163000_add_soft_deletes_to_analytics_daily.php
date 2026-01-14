<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Corrige le cas où la table est au singulier
        if (Schema::hasTable('analytics_daily') && !Schema::hasColumn('analytics_daily', 'deleted_at')) {
            Schema::table('analytics_daily', function (Blueprint $table) {
                $table->softDeletes();
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('analytics_daily') && Schema::hasColumn('analytics_daily', 'deleted_at')) {
            Schema::table('analytics_daily', function (Blueprint $table) {
                $table->dropSoftDeletes();
            });
        }
    }
};
