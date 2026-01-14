import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../api';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await adminAPI.getDashboardStats();
                setStats(response.data.data);
            } catch (error) {
                console.error("Failed to fetch dashboard stats", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return (
        <div className="flex items-center justify-center h-screen">
            <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-gold-600 mx-auto mb-4"></div>
                <p className="text-gray-500">Chargement du dashboard...</p>
            </div>
        </div>
    );

    if (!stats) return <div className="p-8 text-center text-red-500">Erreur de chargement</div>;

    const { metrics, chart, sales_by_category, low_stock_products, top_products, recent_orders } = stats;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h1 className="text-3xl font-serif font-bold text-gray-800">Dashboard</h1>
                <p className="text-gray-500 mt-1">Vue d'ensemble de votre bijouterie de luxe</p>
            </div>

            {/* KPI Grid - 8 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard
                    title="Revenus Totaux"
                    value={`${parseFloat(metrics.total_revenue).toFixed(2)} TND`}
                    icon="💰"
                    gradient="from-green-500 to-emerald-600"
                    change="+12.5% vs mois dernier"
                />
                <KPICard
                    title="Total Commandes"
                    value={metrics.total_orders}
                    icon="🛍️"
                    gradient="from-blue-500 to-blue-600"
                    change={`${recent_orders.length} cette semaine`}
                />
                <KPICard
                    title="Produits"
                    value={metrics.total_products}
                    icon="💎"
                    gradient="from-purple-500 to-purple-600"
                />
                <KPICard
                    title="Stock Faible"
                    value={metrics.low_stock}
                    icon="⚠️"
                    gradient="from-red-500 to-red-600"
                    changeNegative="Réapprovisionner"
                />
                <KPICard
                    title="Valeur Moy. Transaction"
                    value={`${parseFloat(metrics.avg_transaction).toFixed(2)} TND`}
                    icon="💳"
                    gradient="from-cyan-500 to-cyan-600"
                />
                <KPICard
                    title="Clients Actifs"
                    value={metrics.total_customers}
                    icon="👥"
                    gradient="from-indigo-500 to-indigo-600"
                />
                <KPICard
                    title="Taux de Conversion"
                    value="22%"
                    icon="🎯"
                    gradient="from-emerald-500 to-green-600"
                    change="Objectif: 25%"
                />
                <KPICard
                    title="Marge Bénéficiaire"
                    value="85%"
                    icon="📊"
                    gradient="from-yellow-500 to-gold-600"
                    change="+2% vs objectif"
                />
            </div>

            {/* Bar Chart - Sales by Category */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-xl font-serif font-bold text-gray-800 mb-6 flex items-center gap-2">
                    📈 Ventes par Catégorie - Ce mois
                </h2>
                <BarChart data={sales_by_category} />
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Low Stock Products */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-xl font-serif font-bold text-gray-800 mb-6 flex items-center gap-2">
                        ⚠️ Produits en Stock Faible (&lt; 5 unités)
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Produit</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {low_stock_products.slice(0, 5).map((product) => (
                                    <tr key={product.id} className="hover:bg-gray-50">
                                        <td className="px-4 py-4 text-sm">{product.name}</td>
                                        <td className="px-4 py-4">
                                            <span className={`font-bold ${product.stock_quantity < 2 ? 'text-red-600' : 'text-orange-600'}`}>
                                                {product.stock_quantity}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${product.stock_quantity < 2
                                                ? 'bg-red-100 text-red-800'
                                                : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                {product.stock_quantity < 2 ? 'Urgent' : 'Réappro.'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Top Products */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-xl font-serif font-bold text-gray-800 mb-6 flex items-center gap-2">
                        🏆 Top 5 Produits les Plus Vendus
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rang</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Produit</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ventes</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revenus</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {top_products.map((product, index) => (
                                    <tr key={product.id} className="hover:bg-gray-50">
                                        <td className="px-4 py-4 text-sm font-bold">
                                            {index === 0 && '🥇 '}
                                            {index === 1 && '🥈 '}
                                            {index === 2 && '🥉 '}
                                            {index + 1}
                                        </td>
                                        <td className="px-4 py-4 text-sm">{product.name}</td>
                                        <td className="px-4 py-4 text-sm">{product.units_sold}</td>
                                        <td className="px-4 py-4 text-sm font-bold text-gold-600">
                                            {parseFloat(product.total_revenue).toFixed(2)} TND
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Alerts Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-serif font-bold text-gray-800 mb-6">🔔 Notifications & Alertes</h2>
                <div className="space-y-4">
                    {metrics.low_stock > 0 && (
                        <Alert
                            type="urgent"
                            icon="⚠️"
                            title="Stock Critique"
                            message={`${metrics.low_stock} produit${metrics.low_stock > 1 ? 's' : ''} nécessite${metrics.low_stock > 1 ? 'nt' : ''} réapprovisionnement urgent`}
                        />
                    )}
                    {recent_orders.length > 0 && (
                        <Alert
                            type="info"
                            icon="🛍️"
                            title="Nouvelle Commande"
                            message={`Commande ${recent_orders[0].order_number} reçue (${parseFloat(recent_orders[0].total_amount).toFixed(2)} TND)`}
                        />
                    )}
                    <Alert
                        type="success"
                        icon="🎯"
                        title="Performance"
                        message={`${metrics.total_orders} commandes ce mois - Excellent travail!`}
                    />
                </div>
            </div>
        </div>
    );
};

// KPI Card Component
const KPICard = ({ title, value, icon, gradient, change, changeNegative }) => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all transform hover:-translate-y-1">
        <div className="flex justify-between items-start">
            <div className="flex-1">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">{title}</h3>
                <div className="text-3xl font-bold text-gray-900">{value}</div>
                {(change || changeNegative) && (
                    <div className={`text-xs mt-2 ${changeNegative ? 'text-red-600' : 'text-green-600'}`}>
                        {change || changeNegative}
                    </div>
                )}
            </div>
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-2xl shadow-lg`}>
                {icon}
            </div>
        </div>
    </div>
);

// Bar Chart Component amélioré avec animations
const BarChart = ({ data }) => {
    if (!data || data.length === 0) return (
        <div className="flex flex-col items-center justify-center h-64 bg-gray-50 rounded-lg">
            <span className="text-4xl mb-4">📊</span>
            <p className="text-gray-500 font-medium">Aucune donnée de vente ce mois-ci</p>
            <p className="text-sm text-gray-400 mt-2">Les ventes apparaîtront ici</p>
        </div>
    );

    const maxValue = Math.max(...data.map(d => parseFloat(d.total_sales)));
    // Ajouter un buffer de 10% au max pour l'esthétique
    const yAxisMax = maxValue * 1.1;

    return (
        <div className="relative h-80 w-full p-4">
            {/* Simulation Grille de fond */}
            <div className="absolute inset-x-0 top-0 bottom-8 flex flex-col justify-between text-xs text-gray-400 pointer-events-none z-0">
                <div className="border-b border-gray-100 flex items-center w-full"><span className="-ml-8 w-12 text-right pr-2">{(yAxisMax).toFixed(0)} TND</span></div>
                <div className="border-b border-gray-100 flex items-center w-full"><span className="-ml-8 w-12 text-right pr-2">{(yAxisMax * 0.75).toFixed(0)} TND</span></div>
                <div className="border-b border-gray-100 flex items-center w-full"><span className="-ml-8 w-12 text-right pr-2">{(yAxisMax * 0.5).toFixed(0)} TND</span></div>
                <div className="border-b border-gray-100 flex items-center w-full"><span className="-ml-8 w-12 text-right pr-2">{(yAxisMax * 0.25).toFixed(0)} TND</span></div>
                <div className="border-b border-gray-200 w-full"></div>
            </div>

            {/* Container des barres */}
            <div className="absolute inset-x-8 top-4 bottom-8 flex items-end justify-around gap-4 gap-y-0 z-10 pl-8">
                {data.map((category, index) => {
                    const heightPercent = maxValue > 0 ? (parseFloat(category.total_sales) / yAxisMax) * 100 : 0;

                    // Logique de couleur : "Bagues" en OR, les autres en couleurs variées
                    let gradient = '';

                    if (category.category_name.toLowerCase().includes('bague')) {
                        // 💍 Bagues = GOLD (Or Luxe)
                        // Utilise gold-300 et gold-500 définis dans tailwind.config.js
                        gradient = 'from-gold-300 to-gold-500';
                    } else {
                        // Autres catégories = Couleurs variées
                        const otherColors = [
                            'from-emerald-400 to-green-500',
                            'from-blue-400 to-indigo-500',
                            'from-purple-400 to-pink-500',
                            'from-orange-400 to-red-500',
                            'from-cyan-400 to-blue-500'
                        ];
                        // On évite d'utiliser l'index 0 si par hasard c'est le même que bagues, mais ici l'index du map reste fiable
                        gradient = otherColors[index % otherColors.length];
                    }

                    return (
                        <div key={index} className="flex-1 max-w-[80px] flex flex-col items-center group h-full justify-end">
                            {/* La barre elle-même avec animation d'entrée */}
                            <div
                                className="w-full relative flex items-end justify-center rounded-t-lg transition-all duration-500 ease-out transform hover:scale-[1.02] hover:-translate-y-1 cursor-pointer"
                                style={{ height: `${heightPercent}%` }}
                            >
                                {/* Barre colorée */}
                                <div className={`w-full h-full bg-gradient-to-t ${gradient} opacity-90 group-hover:opacity-100 rounded-t-lg shadow-sm group-hover:shadow-md transition-all`}></div>

                                {/* Tooltip au survol */}
                                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 scale-0 group-hover:scale-100 transition-transform duration-200 z-50 pointer-events-none">
                                    <div className="bg-gray-800 text-white text-xs py-2 px-3 rounded-lg shadow-xl whitespace-nowrap flex flex-col items-center">
                                        <span className="font-bold text-gold-400">{parseFloat(category.total_sales).toFixed(2)} TND</span>
                                        <span className="text-gray-300 text-[10px]">{((parseFloat(category.total_sales) / data.reduce((a, b) => a + parseFloat(b.total_sales), 0)) * 100).toFixed(1)}%</span>
                                        {/* Petite flèche en bas */}
                                        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Label Axe X */}
                            <div className="mt-3 text-xs text-gray-600 font-medium text-center w-full truncate border-t border-transparent group-hover:border-gray-200 pt-1 transition-colors">
                                {category.category_name}
                            </div>
                        </div>
                    );
                })}
            </div>


        </div>
    );
};

// Alert Component
const Alert = ({ type, icon, title, message }) => {
    const styles = {
        urgent: 'border-red-500 bg-red-50 text-red-800',
        warning: 'border-yellow-500 bg-yellow-50 text-yellow-800',
        info: 'border-blue-500 bg-blue-50 text-blue-800',
        success: 'border-green-500 bg-green-50 text-green-800',
    };

    return (
        <div className={`border-l-4 rounded-lg p-4 ${styles[type]}`}>
            <div className="flex justify-between items-start">
                <div className="flex items-start gap-3">
                    <span className="text-2xl">{icon}</span>
                    <div>
                        <h4 className="font-bold">{title}</h4>
                        <p className="text-sm mt-1 opacity-90">{message}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

