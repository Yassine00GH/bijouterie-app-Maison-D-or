<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class AdminDashboardController extends Controller
{
    public function stats()
    {
        // 1. Key Metrics
        $totalOrders = Order::count();
        $totalRevenue = Order::sum('total_amount');
        $totalProducts = Product::count();
        $lowStockProducts = Product::where('stock_quantity', '<', 5)->count();
        
        // Calculate average transaction value
        $avgTransaction = $totalOrders > 0 ? $totalRevenue / $totalOrders : 0;
        
        // Get unique customers
        $totalCustomers = Order::distinct('customer_email')->count('customer_email');

        // 2. Chart Data (Last 7 Days)
        $chartData = [];
        $today = Carbon::today();
        
        for ($i = 6; $i >= 0; $i--) {
            $date = $today->copy()->subDays($i);
            $dateString = $date->format('Y-m-d');
            
            $dayStats = Order::whereDate('created_at', $dateString)
                ->select(DB::raw('count(*) as count'), DB::raw('sum(total_amount) as total'))
                ->first();

            $chartData[] = [
                'date' => $date->format('d/m'),
                'orders' => $dayStats->count ?? 0,
                'revenue' => $dayStats->total ?? 0
            ];
        }

        // 3. Sales by Category
        $salesByCategory = DB::table('order_items')
            ->join('products', 'order_items.product_id', '=', 'products.id')
            ->join('categories', 'products.category_id', '=', 'categories.id')
            ->select(
                'categories.name as category_name',
                DB::raw('SUM(order_items.price * order_items.quantity) as total_sales'),
                DB::raw('SUM(order_items.quantity) as total_items')
            )
            ->groupBy('categories.id', 'categories.name')
            ->orderBy('total_sales', 'desc')
            ->get();

        // 4. Low Stock Products
        $lowStock = Product::where('stock_quantity', '<', 5)
            ->with('category')
            ->orderBy('stock_quantity', 'asc')
            ->take(10)
            ->get();

        // 5. Top Selling Products
        $topProducts = DB::table('order_items')
            ->join('products', 'order_items.product_id', '=', 'products.id')
            ->select(
                'products.id',
                'products.name',
                'products.stock_quantity',
                DB::raw('SUM(order_items.quantity) as units_sold'),
                DB::raw('SUM(order_items.price * order_items.quantity) as total_revenue')
            )
            ->groupBy('products.id', 'products.name', 'products.stock_quantity')
            ->orderBy('total_revenue', 'desc')
            ->take(5)
            ->get();

        // 6. Recent Activity (Latest 5 orders)
        $recentOrders = Order::with('items')
            ->orderBy('created_at', 'desc')
            ->take(5)
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'metrics' => [
                    'total_orders' => $totalOrders,
                    'total_revenue' => $totalRevenue,
                    'total_products' => $totalProducts,
                    'low_stock' => $lowStockProducts,
                    'avg_transaction' => $avgTransaction,
                    'total_customers' => $totalCustomers,
                ],
                'chart' => $chartData,
                'sales_by_category' => $salesByCategory,
                'low_stock_products' => $lowStock,
                'top_products' => $topProducts,
                'recent_orders' => $recentOrders
            ]
        ]);
    }
}
