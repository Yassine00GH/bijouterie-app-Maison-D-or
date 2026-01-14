<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminInventoryController extends Controller
{
    public function index()
    {
        $products = Product::with('category')
            ->select('id', 'name', 'category_id', 'stock_quantity', 'price')
            ->orderBy('stock_quantity', 'asc')
            ->get();

        $movements = DB::table('stock_movements')
            ->join('products', 'stock_movements.product_id', '=', 'products.id')
            ->select('stock_movements.*', 'products.name as product_name')
            ->orderBy('created_at', 'desc')
            ->take(20)
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'products' => $products,
                'recent_movements' => $movements
            ]
        ]);
    }
}
