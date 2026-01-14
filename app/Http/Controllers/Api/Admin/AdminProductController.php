<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminProductController extends Controller
{
    use \App\Traits\SecureUploads;

    public function index()
    {
        // Admin gets all products, even inactive ones
        $products = Product::with('category')->orderBy('created_at', 'desc')->get();
        
        return response()->json([
            'success' => true,
            'data' => ['data' => $products]
        ]);
    }

    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,svg,webp|max:30720', // Max 30MB
        ]);

        if ($request->hasFile('image')) {
            $image = $request->file('image');
            
            // Utilisation du Trait sécurisé
            $imagePath = $this->uploadSecureImage($image, 'images/products');

            if ($imagePath) {
                return response()->json([
                    'success' => true,
                    'image_url' => $imagePath
                ]);
            }
            
            return response()->json(['success' => false, 'error' => 'Erreur lors de l\'upload sécurisé'], 500);
        }

        return response()->json(['success' => false, 'error' => 'Aucune image fournie'], 400);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'category_id' => 'required',
            'name' => 'required',
            'price' => 'required|numeric',
            'weight_grams' => 'required|numeric',
            'stock_quantity' => 'required|integer',
            'image_url' => 'required',
            'description' => 'nullable',
            'discount_price' => 'nullable|numeric',
            'carats' => 'nullable|numeric',
            'material' => 'nullable|string',
            'is_featured' => 'boolean',
            'is_active' => 'boolean',
        ]);

        // Forcer la valeur booléenne (par défaut à true si absent lors de la création pour éviter les oublis)
        $validated['is_active'] = $request->input('is_active', true); // Par défaut actif
        $validated['is_featured'] = $request->boolean('is_featured');

        $slug = Str::slug($validated['name']) . '-' . time();
        
        $product = new Product($validated);
        $product->slug = $slug;
        $product->save();

        return response()->json([
            'success' => true,
            'data' => ['data' => $product]
        ]);
    }

    public function update(Request $request, $id)
    {
        \Illuminate\Support\Facades\Log::info('Update Product Request - ID: ' . $id);
        \Illuminate\Support\Facades\Log::info('Données reçues:', $request->all());
        \Illuminate\Support\Facades\Log::info('Type de is_active: ' . gettype($request->input('is_active')) . ' Valeur: ' . json_encode($request->input('is_active')));

        $product = Product::findOrFail($id);

        $validated = $request->validate([
            'category_id' => 'sometimes',
            'name' => 'sometimes',
            'price' => 'sometimes|numeric',
            'weight_grams' => 'sometimes|numeric',
            'stock_quantity' => 'sometimes|integer',
            'image_url' => 'sometimes',
            'description' => 'nullable',
            'discount_price' => 'nullable|numeric',
            'carats' => 'nullable|numeric',
            'material' => 'nullable|string',
            'is_featured' => 'boolean',
            'is_active' => 'boolean',
        ]);

        // Si présent, on force le cast en booléen
        if ($request->has('is_active')) {
            $validated['is_active'] = $request->boolean('is_active');
        }
        if ($request->has('is_featured')) {
            $validated['is_featured'] = $request->boolean('is_featured');
        }

        $product->update($validated);

        return response()->json([
            'success' => true,
            'data' => ['data' => $product]
        ]);
    }

    public function destroy($id)
    {
        $product = Product::findOrFail($id);
        $product->delete();

        return response()->json(['success' => true]);
    }

    public function updateStock(Request $request, $id)
    {
         $product = Product::findOrFail($id);
         $product->stock_quantity = $request->input('stock_quantity');
         $product->save();

         return response()->json(['success' => true]);
    }

    public function show($id)
    {
        return response()->json(['success' => true, 'data' => Product::findOrFail($id)]);
    }

    /**
     * Liste les produits archivés (Corbeille).
     */
    public function trashed()
    {
        $products = Product::onlyTrashed()
            ->with('category')
            ->orderBy('deleted_at', 'desc')
            ->get();
            
        return response()->json([
            'success' => true,
            'data' => ['data' => $products]
        ]);
    }

    /**
     * Restaure un produit archivé.
     */
    public function restore($id)
    {
        $product = Product::onlyTrashed()->findOrFail($id);
        $product->restore();

        return response()->json([
            'success' => true,
            'message' => 'Produit restauré avec succès',
            'data' => $product
        ]);
    }
}
