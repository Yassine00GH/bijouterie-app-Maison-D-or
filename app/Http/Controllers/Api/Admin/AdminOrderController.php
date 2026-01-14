<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class AdminOrderController extends Controller
{
    /**
     * List all orders.
     */
    public function index()
    {
        $orders = Order::with('items')
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $orders
        ]);
    }

    /**
     * Show detailed order.
     */
    public function show($id)
    {
        $order = Order::with(['items', 'items.product'])->find($id);

        if (!$order) {
            return response()->json(['success' => false, 'error' => 'Order not found'], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $order
        ]);
    }

    /**
     * Update order status.
     */
    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:pending,processing,shipped,completed,cancelled'
        ]);

        $order = Order::find($id);

        if (!$order) {
            return response()->json(['success' => false, 'error' => 'Order not found'], 404);
        }

        $order->update(['status' => $request->status]);

        return response()->json([
            'success' => true,
            'data' => $order,
            'message' => 'Status updated successfully'
        ]);
    }

    /**
     * Delete an order.
     */
    public function destroy($id)
    {
        $order = Order::find($id);

        if (!$order) {
            return response()->json(['success' => false, 'error' => 'Order not found'], 404);
        }

        $order->items()->delete(); // Soft delete items
        $order->delete(); // Soft delete order

        return response()->json([
            'success' => true,
            'message' => 'Order archived successfully'
        ]);
    }

    /**
     * Liste les commandes archivées.
     */
    public function trashed()
    {
        $orders = Order::onlyTrashed()
            ->with('items')
            ->orderBy('deleted_at', 'desc')
            ->paginate(10);
            
        return response()->json([
            'success' => true,
            'data' => $orders
        ]);
    }

    /**
     * Restaure une commande archivée.
     */
    public function restore($id)
    {
        $order = Order::onlyTrashed()->findOrFail($id);
        $order->restore();
        
        // Restaurer les items associés
        \App\Models\OrderItem::onlyTrashed()->where('order_id', $id)->restore();

        return response()->json([
            'success' => true,
            'message' => 'Commande restaurée avec succès',
            'data' => $order
        ]);
    }
}
