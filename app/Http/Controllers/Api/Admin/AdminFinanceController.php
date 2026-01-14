<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Expense;
use App\Models\Order;
use Illuminate\Http\Request;

class AdminFinanceController extends Controller
{
    public function index()
    {
        $expenses = Expense::orderBy('expense_date', 'desc')->get();
        $totalExpenses = Expense::sum('amount');
        $totalRevenue = Order::where('status', '!=', 'cancelled')->sum('total_amount');

        return response()->json([
            'success' => true,
            'data' => [
                'expenses' => $expenses,
                'summary' => [
                    'total_revenue' => $totalRevenue,
                    'total_expenses' => $totalExpenses,
                    'net_profit' => $totalRevenue - $totalExpenses
                ]
            ]
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'category' => 'required',
            'description' => 'required',
            'amount' => 'required|numeric',
            'expense_date' => 'required|date',
            'payment_method' => 'nullable',
            'notes' => 'nullable',
        ]);

        $expense = Expense::create($validated);

        return response()->json([
            'success' => true,
            'data' => $expense
        ]);
    }

    public function destroy($id)
    {
        Expense::destroy($id);
        return response()->json(['success' => true]);
    }
}
