<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class MarketingCampaign extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'name', 'channel', 'start_date', 'end_date', 'budget', 'spent',
        'revenue_generated', 'conversions', 'clicks', 'impressions', 'status', 'description'
    ];
}
