import React, { useState, useEffect } from 'react';
import { productAPI, adminAPI } from '../../api';
import { Link } from 'react-router-dom';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            // Utiliser l'API Admin pour voir tous les produits (y compris inactifs/archivés)
            const response = await adminAPI.getProducts();
            // L'API Admin retourne directement { data: { data: [...] } } ou { data: [...] } selon le contrôleur
            // AdminProductController::index retourne { data: { data: [...] } }
            setProducts(response.data.data.data || response.data.data || []);
        } catch (error) {
            console.error('Erreur chargement produits', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir archiver ce produit ? Il sera conservé en base (Corbeille) mais masqué du site.')) {
            try {
                await adminAPI.deleteProduct(id);
                setProducts(products.filter(p => p.id !== id));
            } catch (error) {
                alert('Erreur lors de l\'archivage');
            }
        }
    };

    // Filtrage dynamique
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.category?.name || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="text-center py-10">Chargement...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <h2 className="text-2xl font-bold text-gray-800">Liste des Produits</h2>
                <div className="flex items-center gap-4 w-full md:w-auto">
                    {/* Barre de Recherche */}
                    <div className="relative w-full md:w-64">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </span>
                        <input
                            type="text"
                            placeholder="Rechercher un produit..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <Link
                        to="/admin/products/new"
                        className="bg-gold-600 text-white px-4 py-2 rounded-lg hover:bg-gold-700 transition shadow flex items-center gap-2 whitespace-nowrap"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        Nouveau
                    </Link>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold tracking-wider">
                        <tr>
                            <th className="px-6 py-4">Produit</th>
                            <th className="px-6 py-4">Catégorie</th>
                            <th className="px-6 py-4">Prix</th>
                            <th className="px-6 py-4">Stock</th>
                            <th className="px-6 py-4">Statut</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredProducts.map((product) => (
                            <tr key={product.id} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={product.image_url}
                                            alt=""
                                            className="w-10 h-10 rounded-lg object-cover bg-gray-100"
                                        />
                                        <span className="font-medium text-gray-900">{product.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    {product.category?.name || '-'}
                                </td>
                                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                    {product.price} TND
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.stock_quantity > 0
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-red-100 text-red-700'
                                        }`}>
                                        {product.stock_quantity} en stock
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    <span className={`w-2 h-2 rounded-full inline-block mr-2 ${product.is_active ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                                    {product.is_active ? 'Actif' : 'Inactif'}
                                </td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <Link
                                        to={`/admin/products/edit/${product.id}`}
                                        className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                                    >
                                        Éditer
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(product.id)}
                                        className="text-orange-500 hover:text-orange-700 font-medium text-sm flex items-center gap-1"
                                        title="Archiver ce produit"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                                        </svg>
                                        Archiver
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredProducts.length === 0 && (
                    <div className="text-center py-10 text-gray-500">
                        {searchTerm ? 'Aucun produit ne correspond à votre recherche.' : 'Aucun produit trouvé.'}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminProducts;
