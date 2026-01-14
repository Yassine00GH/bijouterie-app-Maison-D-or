<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\AnalyticsDaily;
use Illuminate\Http\Request;

class AdminAnalyticsController extends Controller
{
    public function index()
    {
        $daily = AnalyticsDaily::orderBy('date', 'desc')->take(30)->get();
        
        return response()->json([
            'success' => true,
            'data' => $daily
        ]);
    }
}
