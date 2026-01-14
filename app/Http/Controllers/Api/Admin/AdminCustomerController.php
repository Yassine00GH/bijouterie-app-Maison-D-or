<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminCustomerController extends Controller
{
    /**
     * Get all unique customers from orders.
     */
    public function index()
    {
        // Since there's no customers table, we extract unique customers from orders
        $customers = Order::select(
                'customer_email',
                'customer_name',
                'customer_phone',
                DB::raw('COUNT(*) as total_orders'),
                DB::raw('SUM(total_amount) as total_spent'),
                DB::raw('MAX(created_at) as last_order_date')
            )
            ->groupBy('customer_email', 'customer_name', 'customer_phone')
            ->orderBy('total_spent', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $customers
        ]);
    }

    /**
     * Get customer details by email.
     */
    public function show($email)
    {
        $orders = Order::where('customer_email', $email)
            ->with('items')
            ->orderBy('created_at', 'desc')
            ->get();

        if ($orders->isEmpty()) {
            return response()->json(['success' => false, 'error' => 'Customer not found'], 404);
        }

        $customer = [
            'email' => $email,
            'name' => $orders->first()->customer_name,
            'phone' => $orders->first()->customer_phone,
            'total_orders' => $orders->count(),
            'total_spent' => $orders->sum('total_amount'),
            'orders' => $orders
        ];

        return response()->json([
            'success' => true,
            'data' => $customer
        ]);
    }
}
