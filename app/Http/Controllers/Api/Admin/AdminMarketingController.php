<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\MarketingCampaign;
use App\Models\Promotion;
use Illuminate\Http\Request;

class AdminMarketingController extends Controller
{
    public function index()
    {
        $campaigns = MarketingCampaign::orderBy('start_date', 'desc')->get();
        $promotions = Promotion::orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => [
                'campaigns' => $campaigns,
                'promotions' => $promotions
            ]
        ]);
    }

    public function storeCampaign(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required',
            'channel' => 'required',
            'start_date' => 'required|date',
            'budget' => 'required|numeric',
            'status' => 'required'
        ]);

        $campaign = MarketingCampaign::create($validated);
        return response()->json(['success' => true, 'data' => $campaign]);
    }

    public function storePromotion(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required',
            'code' => 'nullable|unique:promotions,code',
            'type' => 'required',
            'value' => 'required|numeric',
            'start_date' => 'required|date',
            'end_date' => 'required|date',
        ]);

        $promotion = Promotion::create($validated);
        return response()->json(['success' => true, 'data' => $promotion]);
    }

    public function destroyCampaign($id)
    {
        MarketingCampaign::destroy($id);
        return response()->json(['success' => true]);
    }

    public function destroyPromotion($id)
    {
        Promotion::destroy($id);
        return response()->json(['success' => true]);
    }
}
