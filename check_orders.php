<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$response = $kernel->handle(
    $request = Illuminate\Http\Request::capture()
);

use App\Models\Order;

$orders = Order::orderBy('created_at', 'desc')->take(5)->get();

foreach ($orders as $order) {
    echo "Order #{$order->order_number}: User ID = " . ($order->user_id ?? 'NULL') . "\n";
}
