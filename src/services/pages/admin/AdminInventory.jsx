import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../api';

const AdminInventory = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await adminAPI.getInventory();
                setData(response.data.data);
            } catch (error) {
                console.error("Failed to fetch inventory", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="p-8 text-center text-gray-500 font-serif">Chargement de l'inventaire...</div>;

    if (!data) return <div className="p-8 text-center text-red-500 font-serif font-bold">Erreur: Impossible de charger l'inventaire.</div>;

    const { products, recent_movements } = data;

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-luxury-black">📦 Stock & Inventaire</h1>
                    <p className="text-gray-500 mt-1 uppercase tracking-widest text-xs">Gestion des stocks en temps réel</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Product List with Stock Status */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="p-6 bg-luxury-black text-white">
                        <h2 className="text-xl font-serif font-bold">État des Produits</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-gray-400 text-[10px] uppercase font-bold tracking-widest">
                                <tr>
                                    <th className="px-6 py-4">Produit</th>
                                    <th className="px-6 py-4">Catégorie</th>
                                    <th className="px-6 py-4">Quantité</th>
                                    <th className="px-6 py-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {products.map((product) => (
                                    <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">{product.name}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{product.category?.name}</td>
                                        <td className="px-6 py-4 font-bold">{product.stock_quantity}</td>
                                        <td className="px-6 py-4">
                                            {product.stock_quantity === 0 ? (
                                                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase">Rupture</span>
                                            ) : product.stock_quantity < 5 ? (
                                                <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase">Faible</span>
                                            ) : (
                                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase">En Stock</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Movements */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="p-6 bg-gold-600 text-white">
                        <h2 className="text-xl font-serif font-bold">Derniers Mouvements</h2>
                    </div>
                    <div className="p-6 space-y-4">
                        {recent_movements.length === 0 ? (
                            <p className="text-center text-gray-400 py-8">Aucun mouvement récent</p>
                        ) : (
                            recent_movements.map((move) => (
                                <div key={move.id} className="border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-xs font-bold text-luxury-black uppercase tracking-wider">{move.product_name}</p>
                                            <p className="text-[10px] text-gray-400 mt-0.5">Ref: {move.reference || 'N/A'}</p>
                                        </div>
                                        <span className={`text-xs font-bold ${move.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                            {move.quantity > 0 ? '+' : ''}{move.quantity}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center mt-2">
                                        <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${move.type === 'sale' ? 'bg-blue-100 text-blue-700' :
                                            move.type === 'purchase' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                                            }`}>
                                            {move.type}
                                        </span>
                                        <span className="text-[9px] text-gray-400">{new Date(move.created_at).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminInventory;
