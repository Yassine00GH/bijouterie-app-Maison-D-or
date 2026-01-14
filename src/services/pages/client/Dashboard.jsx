import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../../api';

const ClientDashboard = () => {
    const { user, logout, token, updateUserProfile } = useAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loadingOrders, setLoadingOrders] = useState(true);

    // Editing State
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        password: '',
        password_confirmation: ''
    });
    const [updateMessage, setUpdateMessage] = useState({ type: '', text: '' });
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        const fetchOrders = async () => {
            if (!token) return;
            try {
                // Utiliser la route my-orders qui filtre par email
                const response = await api.get('/my-orders', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (response.data.success) {
                    setOrders(response.data.data);
                }
            } catch (error) {
                console.error("Erreur chargement commandes", error);
            } finally {
                setLoadingOrders(false);
            }
        };

        if (token) fetchOrders();
    }, [token]);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const startEditing = () => {
        setEditForm({
            name: user.name || '',
            email: user.email || '',
            phone: user.phone || '',
            address: user.address || '',
            password: '',
            password_confirmation: ''
        });
        setUpdateMessage({ type: '', text: '' });
        setIsEditing(true);
    };

    const cancelEditing = () => {
        setIsEditing(false);
        setUpdateMessage({ type: '', text: '' });
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setIsUpdating(true);
        setUpdateMessage({ type: '', text: '' });

        const result = await updateUserProfile(editForm);

        if (result.success) {
            setUpdateMessage({ type: 'success', text: result.message });
            setTimeout(() => {
                setIsEditing(false);
                setUpdateMessage({ type: '', text: '' });
            }, 1000);
        } else {
            setUpdateMessage({ type: 'error', text: result.message });
        }
        setIsUpdating(false);
    };

    const downloadInvoice = async (orderId, orderNumber) => {
        try {
            const response = await api.get(`/orders/${orderId}/invoice`, {
                responseType: 'blob',
                headers: { Authorization: `Bearer ${token}` }
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `Facture-${orderNumber}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error("Erreur téléchargement facture", error);
            // Si c'est une 403, le message est dans response.data (qui est un blob, donc faut le lire)
            alert("Erreur: Impossible de télécharger cette facture (Vérifiez qu'elle vous appartient).");
        }
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    {/* Header */}
                    <div className="bg-luxury-black px-6 py-8 md:flex md:items-center md:justify-between">
                        <div>
                            <h1 className="text-2xl font-serif font-bold text-white">
                                Bonjour, <span className="text-gold-600">{user.name}</span>
                            </h1>
                            <p className="mt-1 text-gray-400">Gérez vos commandes et vos informations</p>
                        </div>
                        <div className="mt-4 md:mt-0 flex gap-4">
                            <button
                                onClick={() => navigate('/')}
                                className="px-4 py-2 bg-gold-600 text-white rounded-lg hover:bg-gold-700 transition-colors text-sm font-medium"
                            >
                                Nouvelle Commande
                            </button>
                            <button
                                onClick={handleLogout}
                                className="px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50 transition-colors text-sm font-medium"
                            >
                                Déconnexion
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 grid gap-8 lg:grid-cols-3">
                        {/* Informations */}
                        <div className="lg:col-span-1">
                            <div className="bg-gray-50 p-6 rounded-lg sticky top-6">
                                <h2 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2 flex items-center justify-between">
                                    <span className="flex items-center gap-2">
                                        <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                        Mes Informations
                                    </span>
                                    {!isEditing && (
                                        <button
                                            onClick={startEditing}
                                            className="text-xs text-gold-600 hover:text-gold-800 underline"
                                        >
                                            Modifier
                                        </button>
                                    )}
                                </h2>

                                {isEditing ? (
                                    <form onSubmit={handleUpdateProfile} className="space-y-4">
                                        {updateMessage.text && (
                                            <div className={`p-2 rounded text-sm ${updateMessage.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                                {updateMessage.text}
                                            </div>
                                        )}

                                        <div>
                                            <label className="block text-xs text-gray-500 uppercase">Nom complet</label>
                                            <input
                                                type="text"
                                                value={editForm.name}
                                                onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                                                className="w-full mt-1 px-3 py-2 border rounded text-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-500 uppercase">Email</label>
                                            <input
                                                type="email"
                                                value={editForm.email}
                                                onChange={e => setEditForm({ ...editForm, email: e.target.value })}
                                                className="w-full mt-1 px-3 py-2 border rounded text-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-500 uppercase">Téléphone</label>
                                            <input
                                                type="tel"
                                                value={editForm.phone}
                                                onChange={e => setEditForm({ ...editForm, phone: e.target.value })}
                                                className="w-full mt-1 px-3 py-2 border rounded text-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-500 uppercase">Adresse</label>
                                            <textarea
                                                value={editForm.address}
                                                onChange={e => setEditForm({ ...editForm, address: e.target.value })}
                                                className="w-full mt-1 px-3 py-2 border rounded text-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none"
                                                rows="3"
                                            />
                                        </div>

                                        <div className="pt-2 border-t">
                                            <p className="text-xs text-gray-400 mb-2 italic">Laisser vide pour ne pas changer</p>
                                            <label className="block text-xs text-gray-500 uppercase">Nouveau mot de passe</label>
                                            <input
                                                type="password"
                                                value={editForm.password}
                                                onChange={e => setEditForm({ ...editForm, password: e.target.value })}
                                                className="w-full mt-1 px-3 py-2 border rounded text-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none"
                                                placeholder="••••••••"
                                            />
                                        </div>
                                        {editForm.password && (
                                            <div>
                                                <label className="block text-xs text-gray-500 uppercase">Confirmer mot de passe</label>
                                                <input
                                                    type="password"
                                                    value={editForm.password_confirmation}
                                                    onChange={e => setEditForm({ ...editForm, password_confirmation: e.target.value })}
                                                    className="w-full mt-1 px-3 py-2 border rounded text-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none"
                                                    placeholder="••••••••"
                                                    required
                                                />
                                            </div>
                                        )}

                                        <div className="flex gap-2 pt-2">
                                            <button
                                                type="submit"
                                                disabled={isUpdating}
                                                className="flex-1 bg-gold-600 text-white py-2 rounded text-sm font-medium hover:bg-gold-700 disabled:opacity-50"
                                            >
                                                {isUpdating ? '...' : 'Enregistrer'}
                                            </button>
                                            <button
                                                type="button"
                                                onClick={cancelEditing}
                                                disabled={isUpdating}
                                                className="flex-1 bg-gray-200 text-gray-800 py-2 rounded text-sm font-medium hover:bg-gray-300"
                                            >
                                                Annuler
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <div className="space-y-4 text-gray-600 animate-fade-in">
                                        <div>
                                            <p className="text-xs text-gray-400 uppercase">Nom</p>
                                            <p className="font-medium text-gray-900">{user.name}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400 uppercase">Email</p>
                                            <p className="font-medium text-gray-900">{user.email}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400 uppercase">Téléphone</p>
                                            <p className="font-medium text-gray-900">{user.phone || 'Non renseigné'}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400 uppercase">Adresse par défaut</p>
                                            <p className="font-medium text-gray-900">{user.address || 'Non renseignée'}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Historique des Commandes */}
                        <div className="lg:col-span-2">
                            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2 flex items-center gap-2">
                                <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                                Historique des Commandes ({orders.length})
                            </h2>

                            {loadingOrders ? (
                                <div className="text-center py-8">Chargement...</div>
                            ) : orders.length > 0 ? (
                                <div className="space-y-4">
                                    {orders.map(order => (
                                        <div key={order.id} className="bg-white border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                                            <div className="bg-gray-50 px-4 py-3 border-b flex justify-between items-center flex-wrap gap-2">
                                                <div>
                                                    <span className="font-bold text-gray-800">{order.order_number}</span>
                                                    <span className="text-sm text-gray-500 ml-2">
                                                        {new Date(order.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className={`px-2 py-1 text-xs font-bold rounded-full uppercase
                                                        ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                            order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                                                                order.status === 'delivered' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                                        {order.status === 'pending' ? 'En attente' : order.status}
                                                    </span>
                                                    <span className="font-bold text-gold-600">{Number(order.total_amount).toFixed(2)} TND</span>
                                                </div>
                                            </div>
                                            <div className="p-4">
                                                <div className="space-y-2">
                                                    {order.items && order.items.map((item, idx) => (
                                                        <div key={idx} className="flex justify-between items-center text-sm">
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-gray-400">{item.quantity}x</span>
                                                                <span className="text-gray-800">{item.product_name}</span>
                                                            </div>
                                                            <span className="text-gray-600">{Number(item.price).toFixed(2)} TND</span>
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="mt-3 pt-3 border-t text-sm text-gray-500 flex justify-between items-center flex-wrap gap-2">
                                                    <span>Livré à : {order.shipping_address}</span>

                                                    <button
                                                        onClick={() => downloadInvoice(order.id, order.order_number)}
                                                        className="bg-gold-600 text-white hover:bg-gold-700 font-bold py-2 px-4 rounded shadow-md flex items-center gap-2 transition-transform transform hover:scale-105"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                                        TÉLÉCHARGER FACTURE
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                    <svg className="w-12 h-12 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                    </svg>
                                    <p className="text-gray-500 mb-4">Vous n'avez pas encore passé de commande, ou vos commandes ne correspondent pas à votre email actuel.</p>
                                    <button
                                        onClick={() => navigate('/')}
                                        className="text-gold-600 hover:text-gold-700 font-medium"
                                    >
                                        Commencer vos achats →
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientDashboard;
