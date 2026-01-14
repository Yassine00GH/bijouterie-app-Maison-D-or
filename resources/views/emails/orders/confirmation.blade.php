<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
    <title>Confirmation de Commande</title>
    <style>
        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            line-height: 1.6;
            color: #333;
        }

        .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }

        .header {
            text-align: center;
            padding: 20px 0;
            border-bottom: 2px solid #D4AF37;
        }

        .logo {
            font-size: 24px;
            font-weight: bold;
            color: #1a1a1a;
            text-decoration: none;
        }

        .gold {
            color: #D4AF37;
        }

        .content {
            padding: 30px 0;
        }

        .order-details {
            background: #f9f9f9;
            padding: 20px;
            border-radius: 5px;
            margin: 20px 0;
        }

        .table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
        }

        .table th {
            text-align: left;
            border-bottom: 1px solid #ddd;
            padding: 10px;
        }

        .table td {
            border-bottom: 1px solid #eee;
            padding: 10px;
        }

        .total {
            font-size: 18px;
            font-weight: bold;
            text-align: right;
            padding-top: 15px;
        }

        .footer {
            text-align: center;
            font-size: 12px;
            color: #999;
            margin-top: 30px;
            border-top: 1px solid #eee;
            padding-top: 20px;
        }

        .btn {
            display: inline-block;
            background: #D4AF37;
            color: white;
            padding: 10px 20px;
            text-decoration: none;
            border-radius: 5px;
            margin-top: 20px;
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="header">
            <a href="#" class="logo"><span class="gold">M</span>aison <span class="gold">d'O</span>r</a>
        </div>

        <div class="content">
            <h2>Merci pour votre commande, {{ $order->customer_name }}! 🎉</h2>
            <p>Nous avons bien reçu votre commande et nous la traitons actuellement. Voici un récapitulatif de vos
                achats.</p>

            <div class="order-details">
                <h3>Commande #{{ $order->order_number }}</h3>
                <p>Date: {{ $order->created_at->format('d/m/Y H:i') }}</p>
                <p>Adresse de livraison: {{ $order->shipping_address }}</p>

                <table class="table">
                    <thead>
                        <tr>
                            <th>Produit</th>
                            <th>Qté</th>
                            <th>Prix</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($order->items as $item)
                            <tr>
                                <td>{{ $item->product_name }}</td>
                                <td>{{ $item->quantity }}</td>
                                <td>{{ number_format($item->price, 2) }} TND</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>

                <div class="total">
                    Total: <span class="gold">{{ number_format($order->total_amount, 2) }} TND</span>
                </div>
            </div>

            <p>Vous recevrez un nouvel email dès que votre commande sera expédiée.</p>

            <center>
                <a href="{{ env('APP_URL') }}" class="btn">Retourner à la boutique</a>
            </center>
        </div>

        <div class="footer">
            <p>&copy; {{ date('Y') }} Maison d'Or. Tous droits réservés.</p>
            <p>Si vous avez des questions, répondez simplement à cet email.</p>
        </div>
    </div>
</body>

</html>