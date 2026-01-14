<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Promotion extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'name', 'code', 'type', 'value', 'min_purchase',
        'start_date', 'end_date', 'usage_limit', 'usage_count',
        'is_active', 'applicable_categories', 'applicable_products'
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'applicable_categories' => 'array',
            'applicable_products' => 'array',
            'is_active' => 'boolean',
        ];
    }
}
