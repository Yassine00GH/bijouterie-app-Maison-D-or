<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="utf-8">
    <title>Facture #{{ $order->order_number }}</title>
    <style>
        body {
            font-family: 'Helvetica', 'Arial', sans-serif;
            color: #333;
            font-size: 14px;
            line-height: 1.6;
            margin: 0;
            padding: 0;
        }

        .container {
            width: 100%;
            margin: 0 auto;
        }

        .header {
            padding: 20px 0;
            margin-bottom: 30px;
            border-bottom: 2px solid #D4AF37;
            /* Gold color */
        }

        .logo {
            font-size: 24px;
            font-weight: bold;
            color: #000;
            text-transform: uppercase;
        }

        .logo span {
            color: #D4AF37;
        }

        .invoice-info {
            float: right;
            text-align: right;
        }

        .invoice-title {
            font-size: 20px;
            font-weight: bold;
            color: #D4AF37;
            text-transform: uppercase;
            margin-bottom: 5px;
        }

        .client-info {
            margin-bottom: 40px;
            clear: both;
        }

        .client-col {
            width: 48%;
            display: inline-block;
            vertical-align: top;
        }

        .table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
        }

        .table th {
            background-color: #f8f9fa;
            color: #333;
            font-weight: bold;
            text-align: left;
            padding: 12px;
            border-bottom: 2px solid #ddd;
        }

        .table td {
            padding: 12px;
            border-bottom: 1px solid #eee;
        }

        .text-right {
            text-align: right;
        }

        .total-section {
            width: 40%;
            float: right;
        }

        .total-row {
            padding: 10px 0;
            border-bottom: 1px solid #eee;
        }

        .total-row.final {
            border-bottom: 2px solid #D4AF37;
            font-weight: bold;
            font-size: 16px;
            color: #D4AF37;
        }

        .footer {
            margin-top: 50px;
            padding-top: 20px;
            border-top: 1px solid #eee;
            text-align: center;
            font-size: 12px;
            color: #777;
        }

        .badge {
            display: inline-block;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 11px;
            font-weight: bold;
            background-color: #eee;
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="header">
            <div style="float:left">
                <div class="logo"><span>M</span>aison <span>d'O</span>r</div>
                <div style="font-size: 12px; color: #666; margin-top: 5px;">
                    123 Avenue de la Bijouterie<br>
                    1000 Tunis, Tunisie<br>
                    +216 71 000 000
                </div>
            </div>
            <div class="invoice-info">
                <div class="invoice-title">Facture</div>
                <div>N°: <strong>{{ $order->order_number }}</strong></div>
                <div>Date: {{ \Carbon\Carbon::parse($order->created_at)->format('d/m/Y') }}</div>
                <div style="margin-top: 5px;">
                    Statut: <span class="badge">{{ ucfirst($order->status) }}</span>
                </div>
            </div>
            <div style="clear:both"></div>
        </div>

        <div class="client-info">
            <div class="client-col">
                <strong>Facturé à :</strong><br>
                {{ $order->customer_name }}<br>
                {{ $order->customer_email }}<br>
                {{ $order->customer_phone }}
            </div>
            <div class="client-col text-right">
                <strong>Expédié à :</strong><br>
                {{ $order->shipping_address }}
            </div>
        </div>

        <table class="table">
            <thead>
                <tr>
                    <th width="50%">Désignation</th>
                    <th width="15%" class="text-right">Prix Unitaire</th>
                    <th width="15%" class="text-right">Qté</th>
                    <th width="20%" class="text-right">Total</th>
                </tr>
            </thead>
            <tbody>
                @foreach($order->items as $item)
                    <tr>
                        <td>{{ $item->product_name }}</td>
                        <td class="text-right">{{ number_format($item->price, 2) }} TND</td>
                        <td class="text-right">{{ $item->quantity }}</td>
                        <td class="text-right">{{ number_format($item->price * $item->quantity, 2) }} TND</td>
                    </tr>
                @endforeach
            </tbody>
        </table>

        <div class="total-section">
            <div class="total-row">
                <span style="float:left">Sous-total</span>
                <span style="float:right">{{ number_format($order->total_amount, 2) }} TND</span>
                <div style="clear:both"></div>
            </div>
            <div class="total-row">
                <span style="float:left">Livraison</span>
                <span style="float:right">Gratuite</span>
                <div style="clear:both"></div>
            </div>
            <div class="total-row final">
                <span style="float:left">Total TTC</span>
                <span style="float:right">{{ number_format($order->total_amount, 2) }} TND</span>
                <div style="clear:both"></div>
            </div>
        </div>
        <div style="clear:both"></div>

        <div class="footer">
            <p>Merci de votre confiance.</p>
            <p>Maison d'Or - RC: 123456789 - MF: 1234567/A</p>
        </div>
    </div>
</body>

</html>