<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use App\Mail\OrderConfirmation;
use Barryvdh\DomPDF\Facade\Pdf;

class OrderController extends Controller
{
    // Télécharger la facture PDF
    public function downloadInvoice(Request $request, $id)
    {
        $order = Order::with('items')->findOrFail($id);

        // Vérification de sécurité stricte : l'email de la commande doit correspondre à l'email de l'utilisateur
        if ($order->customer_email !== $request->user()->email) {
            return response()->json(['message' => 'Non autorisé. Cette facture ne correspond pas à votre adresse email.'], 403);
        }

        $pdf = Pdf::loadView('invoices.modern', compact('order'));
        
        return $pdf->download('facture-' . $order->order_number . '.pdf');
    }

    // Récupérer les commandes de l'utilisateur connecté
    public function myOrders(Request $request)
    {
        // On filtre STRICTEMENT par l'adresse email de l'utilisateur connecté
        $orders = Order::where('customer_email', $request->user()->email)
            ->with('items') // Charger les articles
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $orders
        ]);
    }

    public function store(Request $request)
    {
        Log::info('Order creation attempt', $request->all());

        try {
            $validated = $request->validate([
                'customer_name' => 'required_without:name|string|max:255',
                'name' => 'required_without:customer_name|string|max:255',
                'customer_email' => 'required_without:email|email|max:255',
                'email' => 'required_without:customer_email|email|max:255',
                'customer_phone' => 'required_without:phone|string|max:20',
                'phone' => 'required_without:customer_phone|string|max:20',
                'shipping_address' => 'nullable|string',
                'address' => 'nullable|string',
                'shipping_city' => 'nullable|string|max:100',
                'shipping_postal_code' => 'nullable|string|max:10',
                'shipping_country' => 'nullable|string|max:100',
                'order_notes' => 'nullable|string',
                'payment_method' => 'nullable|string|in:cash_on_delivery,card',
                'total_amount' => 'nullable|numeric|min:0',
                'items' => 'required|array|min:1',
                'items.*.id' => 'sometimes|exists:products,id',
                'items.*.product_id' => 'sometimes|exists:products,id',
                'items.*.quantity' => 'required|integer|min:1',
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'error' => 'Erreur de validation: ' . json_encode($e->errors())
            ], 422);
        }

        try {
            DB::beginTransaction();

            $customerName = $validated['customer_name'] ?? $validated['name'];
            $customerEmail = $validated['customer_email'] ?? $validated['email'];
            $customerPhone = $validated['customer_phone'] ?? $validated['phone'];
            $shippingAddress = $validated['shipping_address'] ?? $validated['address'] ?? '';
            
            $fullAddress = $shippingAddress;
            if (!empty($validated['shipping_city'])) {
                $fullAddress .= ', ' . $validated['shipping_city'];
            }
            if (!empty($validated['shipping_postal_code'])) {
                $fullAddress .= ' ' . $validated['shipping_postal_code'];
            }
            if (!empty($validated['shipping_country'])) {
                $fullAddress .= ', ' . $validated['shipping_country'];
            }

            // Essayer de trouver l'utilisateur connecté (même sur une route publique)
            $userId = null;
            if ($user = auth('sanctum')->user()) {
                $userId = $user->id;
            }

            $order = Order::create([
                'order_number' => 'ORD-' . time() . '-' . rand(1000, 9999),
                'user_id' => $userId, // Lier à l'utilisateur
                'customer_name' => $customerName,
                'customer_email' => $customerEmail,
                'customer_phone' => $customerPhone,
                'shipping_address' => trim($fullAddress),
                'total_amount' => 0,
                'status' => 'pending',
                'payment_method' => $validated['payment_method'] ?? 'cash_on_delivery',
                'order_notes' => $validated['order_notes'] ?? null,
            ]);

            $total = 0;

            foreach ($validated['items'] as $itemData) {
                $productId = $itemData['product_id'] ?? $itemData['id'];
                $product = Product::findOrFail($productId);
                
                if ($product->stock_quantity < $itemData['quantity']) {
                    throw new \Exception("Stock insuffisant pour le produit: {$product->name} (Disponible: {$product->stock_quantity})");
                }

                $price = $product->discount_price && $product->discount_price > 0 
                    ? $product->discount_price 
                    : $product->price;

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'product_name' => $itemData['product_name'] ?? $product->name,
                    'quantity' => $itemData['quantity'],
                    'price' => $itemData['price'] ?? $price,
                ]);

                $product->decrement('stock_quantity', $itemData['quantity']);

                $total += ($itemData['price'] ?? $price) * $itemData['quantity'];
            }

            $order->update(['total_amount' => $total]);
            $order->load('items');

            DB::commit();

            try {
                // Email au client
                Mail::to($order->customer_email)->send(new OrderConfirmation($order));
                
                // Notification à l'administrateur (votre compte Outlook)
                $adminEmail = env('MAIL_ADMIN_ADDRESS');
                if ($adminEmail) {
                    Mail::to($adminEmail)->send(new OrderConfirmation($order));
                }
            } catch (\Exception $e) {
                Log::error('Email sending failed: ' . $e->getMessage());
            }

            return response()->json([
                'success' => true,
                'data' => $order,
                'message' => 'Commande enregistrée avec succès'
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Order creation failed: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'error' => 'Erreur serveur: ' . $e->getMessage()
            ], 500);
        }
    }
}
