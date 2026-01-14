<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class AnalyticsDaily extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'analytics_daily';
    public $timestamps = false;

    protected $fillable = [
        'date', 'visitors', 'page_views', 'bounce_rate',
        'avg_session_duration', 'new_customers', 'cart_abandonment'
    ];
}
