import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../api';

const AdminCustomers = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        try {
            const response = await adminAPI.getCustomers();
            setCustomers(response.data.data);
        } catch (error) {
            console.error("Failed to fetch customers", error);
        } finally {
            setLoading(false);
        }
    };

    const handleViewDetails = async (email) => {
        try {
            const response = await adminAPI.getCustomer(email);
            setSelectedCustomer(response.data.data);
        } catch (error) {
            console.error("Failed to fetch customer details", error);
            alert("Erreur lors du chargement des détails du client");
        }
    };

    // Filtrage dynamique
    const filteredCustomers = customers.filter(customer =>
        customer.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.customer_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.customer_phone.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="p-8 text-center text-gray-500">Chargement des clients...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-gray-800">Clients</h1>
                    <p className="text-gray-500 mt-1">Gérez vos clients et leurs commandes</p>
                </div>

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
                            placeholder="Rechercher par nom, email..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100 whitespace-nowrap">
                        <span className="text-2xl font-bold text-gold-600">{filteredCustomers.length}</span>
                        <span className="text-sm text-gray-500 ml-2">clients</span>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Commandes</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total dépensé</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dernière commande</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {filteredCustomers.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                                    <div className="flex flex-col items-center">
                                        <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                        <p className="font-medium">{searchTerm ? 'Aucun résultat' : 'Aucun client trouvé'}</p>
                                        <p className="text-sm text-gray-400 mt-1">{searchTerm ? 'Essayez une autre recherche' : 'Les clients apparaîtront ici après leur première commande'}</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            filteredCustomers.map((customer, index) => (
                                <tr key={index} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gold-100 flex items-center justify-center">
                                                <span className="text-gold-800 font-bold text-sm">
                                                    {customer.customer_name.charAt(0).toUpperCase()}
                                                </span>
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">{customer.customer_name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900">{customer.customer_email}</div>
                                        <div className="text-sm text-gray-500">{customer.customer_phone}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                            {customer.total_orders} commande{customer.total_orders > 1 ? 's' : ''}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                                        {parseFloat(customer.total_spent).toFixed(2)} TND
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(customer.last_order_date).toLocaleDateString('fr-FR')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button
                                            onClick={() => handleViewDetails(customer.customer_email)}
                                            className="text-gold-600 hover:text-gold-900 font-medium"
                                        >
                                            Voir détails
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Customer Detail Modal */}
            {selectedCustomer && (
                <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden animate-slide-up">
                        <div className="px-8 py-6 bg-luxury-black text-white flex justify-between items-center">
                            <div>
                                <h3 className="text-2xl font-serif font-bold">Détails du Client</h3>
                                <p className="text-gray-400 text-sm mt-1">{selectedCustomer.email}</p>
                            </div>
                            <button
                                onClick={() => setSelectedCustomer(null)}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="p-8 space-y-8">
                            {/* Customer Info Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
                                    <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Nom</p>
                                    <p className="text-lg font-bold text-gray-900 mt-1">{selectedCustomer.name}</p>
                                </div>
                                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl border border-purple-200">
                                    <p className="text-xs font-semibold text-purple-600 uppercase tracking-wider">Téléphone</p>
                                    <p className="text-lg font-bold text-gray-900 mt-1">{selectedCustomer.phone}</p>
                                </div>
                                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200">
                                    <p className="text-xs font-semibold text-green-600 uppercase tracking-wider">Commandes</p>
                                    <p className="text-lg font-bold text-gray-900 mt-1">{selectedCustomer.total_orders}</p>
                                </div>
                                <div className="bg-gradient-to-br from-gold-50 to-yellow-100 p-4 rounded-xl border border-gold-200">
                                    <p className="text-xs font-semibold text-gold-700 uppercase tracking-wider">Total dépensé</p>
                                    <p className="text-lg font-bold text-gray-900 mt-1">{parseFloat(selectedCustomer.total_spent).toFixed(2)} TND</p>
                                </div>
                            </div>

                            {/* Orders History */}
                            <div>
                                <h4 className="text-xl font-serif font-bold text-gray-800 mb-4">Historique des Commandes</h4>
                                <div className="space-y-3 max-h-96 overflow-y-auto">
                                    {selectedCustomer.orders.map((order) => (
                                        <div key={order.id} className="bg-gray-50 p-4 rounded-xl border border-gray-200 hover:border-gold-300 transition-colors">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <span className="font-bold text-gray-900">{order.order_number}</span>
                                                    <p className="text-xs text-gray-500 mt-1">
                                                        {new Date(order.created_at).toLocaleDateString('fr-FR', {
                                                            day: 'numeric',
                                                            month: 'long',
                                                            year: 'numeric',
                                                            hour: '2-digit',
                                                            minute: '2-digit'
                                                        })}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold text-lg text-gold-600">{parseFloat(order.total_amount).toFixed(2)} TND</p>
                                                    <StatusBadge status={order.status} />
                                                </div>
                                            </div>
                                            {order.items && order.items.length > 0 && (
                                                <div className="mt-3 pt-3 border-t border-gray-200">
                                                    <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Articles ({order.items.length})</p>
                                                    <div className="space-y-1">
                                                        {order.items.map((item) => (
                                                            <div key={item.id} className="flex justify-between text-sm">
                                                                <span className="text-gray-700">{item.product_name} <span className="text-gray-400">x{item.quantity}</span></span>
                                                                <span className="text-gray-900 font-medium">{parseFloat(item.price).toFixed(2)} TND</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="px-8 py-4 bg-gray-50 flex justify-end">
                            <button
                                onClick={() => setSelectedCustomer(null)}
                                className="px-6 py-2 bg-luxury-black text-white rounded-full font-medium hover:bg-gold-600 transition-colors"
                            >
                                Fermer
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const StatusBadge = ({ status }) => {
    const colors = {
        pending: 'bg-yellow-100 text-yellow-800',
        processing: 'bg-blue-100 text-blue-800',
        shipped: 'bg-purple-100 text-purple-800',
        completed: 'bg-green-100 text-green-800',
        cancelled: 'bg-red-100 text-red-800',
    };
    const labels = {
        pending: 'En attente',
        processing: 'En cours',
        shipped: 'Expédiée',
        completed: 'Livrée',
        cancelled: 'Annulée'
    };
    return (
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${colors[status] || 'bg-gray-100 text-gray-800'}`}>
            {labels[status] || status}
        </span>
    );
};

export default AdminCustomers;

