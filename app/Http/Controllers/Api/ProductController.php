<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Database\Eloquent\Builder;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource with advanced filters.
     */
    public function index(Request $request)
    {
        $query = Product::query()->where('is_active', true);

        // Recherche textuelle
        if ($request->filled('search')) {
            $term = $request->search;
            $query->where(function (Builder $q) use ($term) {
                $q->where('name', 'like', "%{$term}%")
                  ->orWhere('description', 'like', "%{$term}%");
            });
        }

        // Filtre par catégorie
        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        // Filtre par prix minimum
        if ($request->filled('min_price')) {
            $query->where(function($q) use ($request) {
                $q->where('discount_price', '>=', $request->min_price)
                  ->orWhere(function($q2) use ($request) {
                      $q2->whereNull('discount_price')
                         ->orWhere('discount_price', 0)
                         ->where('price', '>=', $request->min_price);
                  });
            });
        }

        // Filtre par prix maximum
        if ($request->filled('max_price')) {
            $query->where(function($q) use ($request) {
                $q->where(function($q2) use ($request) {
                    $q2->where('discount_price', '>', 0)
                       ->where('discount_price', '<=', $request->max_price);
                })->orWhere(function($q2) use ($request) {
                    $q2->where(function($q3) {
                        $q3->whereNull('discount_price')->orWhere('discount_price', 0);
                    })->where('price', '<=', $request->max_price);
                });
            });
        }

        // Filtre "En stock uniquement"
        if ($request->boolean('in_stock')) {
            $query->where('stock_quantity', '>', 0);
        }

        // Filtre "Produits en promotion"
        if ($request->boolean('on_sale')) {
            $query->whereNotNull('discount_price')
                  ->where('discount_price', '>', 0);
        }

        // Filtre "Produits vedettes"
        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }

        // Tri
        $sortBy = $request->input('sort', 'newest');
        switch ($sortBy) {
            case 'price_asc':
                $query->orderByRaw('COALESCE(NULLIF(discount_price, 0), price) ASC');
                break;
            case 'price_desc':
                $query->orderByRaw('COALESCE(NULLIF(discount_price, 0), price) DESC');
                break;
            case 'name_asc':
                $query->orderBy('name', 'asc');
                break;
            case 'name_desc':
                $query->orderBy('name', 'desc');
                break;
            case 'oldest':
                $query->orderBy('created_at', 'asc');
                break;
            case 'newest':
            default:
                $query->orderBy('created_at', 'desc');
                break;
        }

        // Pagination
        $perPage = $request->input('per_page', 12);
        
        // Optimisation : Sélectionner uniquement les champs nécessaires pour les cartes produits
        $products = $query->select([
            'id', 'name', 'slug', 'price', 'discount_price', 
            'image_url', 'category_id', 'is_featured', 'stock_quantity', 'created_at'
        ])
        ->with('category:id,name,slug') // Optimisation relation category
        ->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => $products
        ]);
    }

    /**
     * Get filter metadata (price range, categories count, etc.)
     */
    public function filterMeta()
    {
        $minPrice = Product::where('is_active', true)
            ->selectRaw('MIN(COALESCE(NULLIF(discount_price, 0), price)) as min_price')
            ->value('min_price') ?? 0;

        $maxPrice = Product::where('is_active', true)
            ->selectRaw('MAX(COALESCE(NULLIF(discount_price, 0), price)) as max_price')
            ->value('max_price') ?? 10000;

        $totalProducts = Product::where('is_active', true)->count();
        $inStockCount = Product::where('is_active', true)->where('stock_quantity', '>', 0)->count();
        $onSaleCount = Product::where('is_active', true)
            ->whereNotNull('discount_price')
            ->where('discount_price', '>', 0)
            ->count();

        return response()->json([
            'success' => true,
            'data' => [
                'min_price' => (float) $minPrice,
                'max_price' => (float) $maxPrice,
                'total_products' => $totalProducts,
                'in_stock_count' => $inStockCount,
                'on_sale_count' => $onSaleCount
            ]
        ]);
    }

    /**
     * Search products.
     */
    public function search(Request $request)
    {
        $term = $request->query('q');

        if (strlen($term) < 2) {
            return response()->json(['success' => false, 'error' => 'Query too short']);
        }

        $products = Product::where('is_active', true)
            ->where(function (Builder $query) use ($term) {
                $query->where('name', 'like', "%{$term}%")
                      ->orWhere('description', 'like', "%{$term}%");
            })
            ->with('category')
            ->orderBy('created_at', 'desc')
            ->limit(12)
            ->get();

        return response()->json([
            'success' => true,
            'data' => ['data' => $products],
            'query' => $term
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show($slug)
    {
        $product = Product::where('slug', $slug)
            ->where('is_active', true)
            ->with('category')
            ->first();

        if (!$product) {
            return response()->json(['success' => false, 'error' => 'Product not found'], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $product
        ]);
    }

    /**
     * Get products by category slug.
     */
    public function byCategory($category_slug)
    {
        $products = Product::whereHas('category', function ($query) use ($category_slug) {
            $query->where('slug', $category_slug)
                  ->where('is_active', true);
        })
        ->where('is_active', true)
        ->with('category')
        ->orderBy('created_at', 'desc')
        ->limit(12)
        ->get();

        return response()->json([
            'success' => true,
            'data' => ['data' => $products]
        ]);
    }
}
