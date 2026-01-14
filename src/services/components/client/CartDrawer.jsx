import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { orderAPI } from '../../api'; // Import orderAPI

const CartDrawer = () => {
    const navigate = useNavigate();
    const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const [isCheckout, setIsCheckout] = useState(false);
    const [status, setStatus] = useState('idle');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: ''
    });
    const [errorMessage, setErrorMessage] = useState('');

    if (!isCartOpen) return null;

    const handleClose = () => {
        setIsCartOpen(false);
        // Reset state after closing animation
        setTimeout(() => {
            setIsCheckout(false);
            setStatus('idle');
            setErrorMessage('');
            setFormData({ name: '', email: '', phone: '', address: '' });
        }, 300);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        setErrorMessage('');

        try {
            const orderData = {
                ...formData,
                items: cartItems.map(item => ({
                    id: item.id,
                    quantity: item.quantity,
                    price: item.discount_price || item.price || 0
                }))
            };

            await orderAPI.create(orderData);
            setStatus('success');
            clearCart();
        } catch (error) {
            console.error("Order error:", error);
            const msg = error.response?.data?.error ||
                error.response?.data?.message ||
                'Une erreur est survenue (Vérifiez serveur API)';
            setErrorMessage(msg);
            setStatus('error');
        }
    };

    return (
        <div className="fixed inset-0 z-[100] overflow-hidden">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity animate-fade-in"
                onClick={handleClose}
            ></div>

            {/* Panel */}
            <div className="absolute inset-y-0 right-0 max-w-full flex">
                <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col animate-slide-left">
                    {/* Header */}
                    <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between bg-luxury-black text-white">
                        <div className="flex items-center gap-3">
                            {isCheckout && status !== 'success' ? (
                                <button onClick={() => setIsCheckout(false)} className="mr-2 hover:text-gold-500 transition-colors">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                                </button>
                            ) : (
                                <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                            )}
                            <h2 className="text-xl font-serif font-bold tracking-tight">
                                {status === 'success' ? 'Confirmation' : (isCheckout ? 'Validation' : 'Votre Commande')}
                            </h2>
                        </div>
                        <button
                            onClick={handleClose}
                            className="p-2 hover:bg-white/10 rounded-full transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Body */}
                    <div className="flex-1 overflow-y-auto p-6">
                        {status === 'success' ? (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-fade-in">
                                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <h3 className="text-2xl font-serif font-bold text-luxury-black">Commande Confirmée !</h3>
                                <p className="text-gray-500">Merci. Votre commande a été enregistrée avec succès.</p>
                                <button
                                    onClick={handleClose}
                                    className="px-8 py-3 bg-luxury-black text-white rounded-full font-bold uppercase tracking-widest hover:bg-gold-600 transition-colors shadow-lg"
                                >
                                    Fermer
                                </button>
                            </div>
                        ) : isCheckout ? (
                            <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
                                <div className="bg-cream-50 p-4 rounded-lg border border-gold-100 mb-6">
                                    <p className="text-sm text-gray-500 flex justify-between">
                                        <span>Total à payer:</span>
                                        <span className="font-bold text-luxury-black">{cartTotal.toFixed(2)} TND</span>
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1">Nom Complet</label>
                                        <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent" placeholder="Votre nom" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                                        <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent" placeholder="votre@email.com" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1">Téléphone</label>
                                        <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent" placeholder="+216" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1">Adresse de livraison</label>
                                        <textarea name="address" required value={formData.address} onChange={handleChange} rows="3" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent" placeholder="Votre adresse complète"></textarea>
                                    </div>
                                </div>

                                {status === 'error' && (
                                    <div className="text-red-500 text-sm text-center bg-red-50 p-3 rounded-lg border border-red-100">
                                        {errorMessage}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="w-full bg-luxury-black text-white py-4 rounded-full font-bold uppercase tracking-[0.2em] shadow-xl hover:bg-gold-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {status === 'sending' ? 'Traitement...' : 'Confirmer la Commande'}
                                </button>
                            </form>
                        ) : (
                            // Cart List
                            <div className="space-y-6">
                                {cartItems.length === 0 ? (
                                    <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
                                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                                        </div>
                                        <p className="text-gray-500">Votre panier est vide</p>
                                        <button onClick={handleClose} className="text-gold-600 font-bold uppercase text-xs border-b border-gold-600 pb-1 hover:text-gold-700 transition-colors">Continuer vos achats</button>
                                    </div>
                                ) : (
                                    cartItems.map((item) => (
                                        <div key={item.id} className="flex gap-4 group">
                                            <div className="w-20 h-20 bg-cream-50 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100">
                                                <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-between py-1">
                                                <div>
                                                    <div className="flex justify-between items-start">
                                                        <h4 className="font-serif font-bold text-luxury-black line-clamp-1 group-hover:text-gold-600 transition-colors">{item.name}</h4>
                                                        <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between items-center text-sm">
                                                    <div className="flex items-center border border-gray-200 rounded">
                                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 hover:bg-gray-100">-</button>
                                                        <span className="px-2 font-bold">{item.quantity}</span>
                                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 hover:bg-gray-100">+</button>
                                                    </div>
                                                    <span className="font-bold text-gold-700">{(parseFloat(item.discount_price || item.price) * item.quantity).toFixed(2)} TND</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}
                    </div>

                    {/* Footer Actions */}
                    {!isCheckout && cartItems.length > 0 && (
                        <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-500 font-medium">Sous-total</span>
                                <span className="text-2xl font-serif font-bold text-luxury-black">{cartTotal.toFixed(2)} TND</span>
                            </div>
                            <p className="text-[10px] text-gray-400 uppercase tracking-widest text-center">
                                Livraison gratuite en Tunisie • Écrin offert
                            </p>
                            <button
                                onClick={() => {
                                    setIsCartOpen(false);
                                    navigate('/checkout');
                                }}
                                className="w-full bg-luxury-black text-white py-4 rounded-full font-bold uppercase tracking-[0.2em] shadow-xl hover:bg-gold-600 transition-all transform hover:-translate-y-1"
                            >
                                Passer Commande
                            </button>
                            <button
                                onClick={() => setIsCheckout(true)}
                                className="w-full bg-white border-2 border-luxury-black text-luxury-black py-3 rounded-full font-bold uppercase tracking-[0.2em] hover:bg-gray-50 transition-all text-sm"
                            >
                                Commande Rapide
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CartDrawer;

