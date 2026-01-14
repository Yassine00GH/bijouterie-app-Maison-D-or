<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\Admin\AdminProductController;
use App\Http\Controllers\Api\Admin\AdminOrderController;
use App\Http\Controllers\Api\Admin\AdminDashboardController;
use App\Http\Controllers\Api\Admin\AdminCustomerController;
use App\Http\Controllers\Api\Admin\AdminInventoryController;
use App\Http\Controllers\Api\Admin\AdminAnalyticsController;
use App\Http\Controllers\Api\Admin\AdminFinanceController;
use App\Http\Controllers\Api\Admin\AdminMarketingController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\WishlistController;
use App\Http\Controllers\Api\ReviewController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

Route::prefix('v1')->group(function () {
    // --- Public Routes ---
    
    // Products
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/search', [ProductController::class, 'search']);
    Route::get('/products/filter-meta', [ProductController::class, 'filterMeta']);
    Route::get('/products/category/{category_slug}', [ProductController::class, 'byCategory']);
    Route::get('/products/{slug}', [ProductController::class, 'show']);
    Route::get('/products/{id}/reviews', [ReviewController::class, 'index']);
    
    // Categories
    Route::get('/categories', [CategoryController::class, 'index']);

    // Orders
    Route::post('/orders', [OrderController::class, 'store']);
    
    // Auth with Rate Limiting (Protection contre force brute)
    Route::middleware('throttle:5,1')->group(function () {
        Route::post('/login', [AuthController::class, 'login']);
        Route::post('/register', [AuthController::class, 'register']);
    });

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/me', [AuthController::class, 'me']);
        Route::put('/me/update', [AuthController::class, 'updateProfile']);
        Route::get('/my-orders', [OrderController::class, 'myOrders']);
        Route::get('/orders/{id}/invoice', [OrderController::class, 'downloadInvoice']);
        
        // Wishlist (Favoris)
        Route::get('/wishlist', [WishlistController::class, 'index']);
        Route::post('/wishlist', [WishlistController::class, 'store']);
        Route::post('/wishlist/toggle', [WishlistController::class, 'toggle']);
        Route::delete('/wishlist/{productId}', [WishlistController::class, 'destroy']);
        Route::get('/wishlist/check/{productId}', [WishlistController::class, 'check']);
        
        // Reviews
        Route::post('/reviews', [ReviewController::class, 'store']);
    });

    // --- Admin Routes ---
    // 🔒 PROTÉGÉ par Sanctum (authentification) ET AdminAuth (vérification rôle)
    Route::prefix('admin')->middleware(['auth:sanctum', 'admin.auth'])->group(function () {
        Route::get('/dashboard/stats', [AdminDashboardController::class, 'stats']);

        // Products
        Route::get('/products', [AdminProductController::class, 'index']);
        Route::get('/products/trashed', [AdminProductController::class, 'trashed']); // NEW
        Route::post('/products', [AdminProductController::class, 'store']);
        Route::post('/products/upload', [AdminProductController::class, 'uploadImage']);
        Route::put('/products/{id}', [AdminProductController::class, 'update']);
        Route::delete('/products/{id}', [AdminProductController::class, 'destroy']);
        Route::post('/products/{id}/restore', [AdminProductController::class, 'restore']); // NEW
        Route::post('/products/{id}/stock', [AdminProductController::class, 'updateStock']);
        Route::get('/products/{id}', [AdminProductController::class, 'show']);

        // Orders
        Route::get('/orders', [AdminOrderController::class, 'index']);
        Route::get('/orders/trashed', [AdminOrderController::class, 'trashed']); // NEW
        Route::get('/orders/{id}', [AdminOrderController::class, 'show']);
        Route::put('/orders/{id}/status', [AdminOrderController::class, 'updateStatus']);
        Route::delete('/orders/{id}', [AdminOrderController::class, 'destroy']);
        Route::post('/orders/{id}/restore', [AdminOrderController::class, 'restore']); // NEW

        // Customers
        Route::get('/customers', [AdminCustomerController::class, 'index']);
        Route::get('/customers/{email}', [AdminCustomerController::class, 'show']);

        // New Sections
        Route::get('/inventory', [AdminInventoryController::class, 'index']);
        
        Route::get('/analytics', [AdminAnalyticsController::class, 'index']);
        
        Route::get('/finance', [AdminFinanceController::class, 'index']);
        Route::post('/finance', [AdminFinanceController::class, 'store']);
        Route::delete('/finance/{id}', [AdminFinanceController::class, 'destroy']);
        
        Route::get('/marketing', [AdminMarketingController::class, 'index']);
        Route::post('/marketing/campaigns', [AdminMarketingController::class, 'storeCampaign']);
        Route::delete('/marketing/campaigns/{id}', [AdminMarketingController::class, 'destroyCampaign']);
        Route::post('/marketing/promotions', [AdminMarketingController::class, 'storePromotion']);
        Route::delete('/marketing/promotions/{id}', [AdminMarketingController::class, 'destroyPromotion']);
    });
});
