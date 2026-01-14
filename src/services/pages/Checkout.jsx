import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { orderAPI } from '../api';

const Checkout = () => {
    const navigate = useNavigate();
    const { cartItems, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const [isProcessing, setIsProcessing] = useState(false);
    const [errors, setErrors] = useState({});

    const [formData, setFormData] = useState({
        // Informations personnelles
        firstName: '',
        lastName: '',
        email: '',
        phone: '',

        // Adresse de livraison
        address: '',
        city: '',
        postalCode: '',
        country: 'Tunisie',

        // Notes
        orderNotes: '',

        // Méthode de paiement
        paymentMethod: 'cash_on_delivery', // Par défaut: paiement à la livraison
    });

    // Pré-remplir le formulaire si l'utilisateur est connecté
    useEffect(() => {
        if (user) {
            // Séparation basique du nom complet en Prénom/Nom si possible
            const nameParts = user.name ? user.name.split(' ') : [];
            const firstName = nameParts[0] || '';
            const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';

            setFormData(prev => ({
                ...prev,
                firstName: firstName,
                lastName: lastName,
                email: user.email || '',
                phone: user.phone || '',
                address: user.address || '',
                // On garde les autres champs existants ou vides
            }));
        }
    }, [user]);

    const governorates = [
        "Tunis", "Ariana", "Ben Arous", "Manouba", "Nabeul", "Zaghouan",
        "Bizerte", "Béja", "Jendouba", "Kef", "Siliana", "Kairouan",
        "Kasserine", "Sidi Bouzid", "Sousse", "Monastir", "Mahdia",
        "Sfax", "Gafsa", "Tozeur", "Kebili", "Gabès", "Medenine", "Tataouine"
    ].sort();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        // Validation des champs requis
        if (!formData.firstName.trim()) newErrors.firstName = 'Le prénom est requis';
        if (!formData.lastName.trim()) newErrors.lastName = 'Le nom est requis';
        if (!formData.email.trim()) {
            newErrors.email = 'L\'email est requis';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Email invalide';
        }
        if (!formData.phone.trim()) {
            newErrors.phone = 'Le téléphone est requis';
        } else if (!/^(\+216|00216)?[234579]\d{7}$/.test(formData.phone.replace(/\s/g, ''))) {
            newErrors.phone = 'Numéro invalide (ex: 22 123 456)';
        }
        if (!formData.address.trim()) newErrors.address = 'L\'adresse est requise';
        if (!formData.city.trim()) newErrors.city = 'Le gouvernorat est requis';
        if (!formData.postalCode.trim()) {
            newErrors.postalCode = 'Le code postal est requis';
        } else if (!/^\d{4}$/.test(formData.postalCode)) {
            newErrors.postalCode = 'Code postal invalide (4 chiffres)';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        if (cartItems.length === 0) {
            alert('Votre panier est vide');
            return;
        }

        setIsProcessing(true);

        try {
            // Préparer les données de commande
            const orderData = {
                customer_name: `${formData.firstName} ${formData.lastName}`,
                customer_email: formData.email,
                customer_phone: formData.phone,
                shipping_address: formData.address,
                shipping_city: formData.city,
                shipping_postal_code: formData.postalCode,
                shipping_country: formData.country,
                order_notes: formData.orderNotes,
                payment_method: formData.paymentMethod,
                total_amount: cartTotal,
                items: cartItems.map(item => ({
                    product_id: item.id,
                    product_name: item.name,
                    quantity: item.quantity,
                    price: parseFloat(item.discount_price) || parseFloat(item.price),
                }))
            };

            // Envoyer la commande au backend
            const response = await orderAPI.create(orderData);

            if (response.data.success) {
                // Vider le panier
                clearCart();

                // Rediriger vers la page de confirmation
                navigate('/order-confirmation', {
                    state: {
                        orderNumber: response.data.data.order_number || response.data.data.id,
                        orderData: formData
                    }
                });
            } else {
                throw new Error('Erreur lors de la création de la commande');
            }
        } catch (error) {
            console.error('Erreur lors de la commande:', error);
            const serverMessage = error.response?.data?.message || error.response?.data?.error || error.message;
            alert(`Erreur: ${serverMessage}`);
        } finally {
            setIsProcessing(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
                <div className="text-center">
                    <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Votre panier est vide</h2>
                    <p className="text-gray-600 mb-6">Ajoutez des produits avant de passer commande</p>
                    <button
                        onClick={() => navigate('/')}
                        className="px-6 py-3 bg-gold-600 text-white rounded-lg hover:bg-gold-700 transition-colors"
                    >
                        Continuer vos achats
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-serif font-bold text-luxury-black mb-2">
                        Finaliser votre commande
                    </h1>
                    <p className="text-gray-600">Remplissez vos informations pour compléter votre achat</p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Formulaire */}
                    <div className="lg:col-span-2">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Informations personnelles */}
                            <div className="bg-white rounded-xl shadow-sm p-6">
                                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    Informations personnelles
                                </h2>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Prénom <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent ${errors.firstName ? 'border-red-500' : 'border-gray-300'
                                                }`}
                                            placeholder="Jean"
                                        />
                                        {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Nom <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent ${errors.lastName ? 'border-red-500' : 'border-gray-300'
                                                }`}
                                            placeholder="Dupont"
                                        />
                                        {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Email <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent ${errors.email ? 'border-red-500' : 'border-gray-300'
                                                }`}
                                            placeholder="jean.dupont@example.com"
                                        />
                                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Téléphone <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent ${errors.phone ? 'border-red-500' : 'border-gray-300'
                                                }`}
                                            placeholder="22 123 456"
                                        />
                                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                                    </div>
                                </div>
                            </div>

                            {/* Adresse de livraison */}
                            <div className="bg-white rounded-xl shadow-sm p-6">
                                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    Adresse de livraison
                                </h2>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Adresse <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent ${errors.address ? 'border-red-500' : 'border-gray-300'
                                                }`}
                                            placeholder="123 Rue de la Paix"
                                        />
                                        {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                                    </div>

                                    <div className="grid md:grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Gouvernorat <span className="text-red-500">*</span>
                                            </label>
                                            <select
                                                name="city"
                                                value={formData.city}
                                                onChange={handleInputChange}
                                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent ${errors.city ? 'border-red-500' : 'border-gray-300'
                                                    }`}
                                            >
                                                <option value="">Sélectionner</option>
                                                {governorates.map(gov => (
                                                    <option key={gov} value={gov}>{gov}</option>
                                                ))}
                                            </select>
                                            {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Code postal <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="postalCode"
                                                value={formData.postalCode}
                                                onChange={handleInputChange}
                                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent ${errors.postalCode ? 'border-red-500' : 'border-gray-300'
                                                    }`}
                                                placeholder="1000"
                                                maxLength="4"
                                            />
                                            {errors.postalCode && <p className="text-red-500 text-xs mt-1">{errors.postalCode}</p>}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Pays <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="country"
                                                value={formData.country}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent bg-gray-50"
                                                readOnly
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Méthode de paiement */}
                            <div className="bg-white rounded-xl shadow-sm p-6">
                                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                    </svg>
                                    Méthode de paiement
                                </h2>

                                <div className="space-y-3">
                                    <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gold-500 transition-colors">
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="cash_on_delivery"
                                            checked={formData.paymentMethod === 'cash_on_delivery'}
                                            onChange={handleInputChange}
                                            className="w-4 h-4 text-gold-600 focus:ring-gold-500"
                                        />
                                        <div className="ml-3">
                                            <p className="font-medium text-gray-800">Paiement à la livraison</p>
                                            <p className="text-sm text-gray-600">Payez en espèces lors de la réception</p>
                                        </div>
                                    </label>

                                    <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gold-500 transition-colors opacity-50">
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="card"
                                            disabled
                                            className="w-4 h-4 text-gold-600 focus:ring-gold-500"
                                        />
                                        <div className="ml-3">
                                            <p className="font-medium text-gray-800">Carte bancaire</p>
                                            <p className="text-sm text-gray-600">Bientôt disponible</p>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            {/* Notes de commande */}
                            <div className="bg-white rounded-xl shadow-sm p-6">
                                <h2 className="text-xl font-bold text-gray-800 mb-4">Notes de commande (optionnel)</h2>
                                <textarea
                                    name="orderNotes"
                                    value={formData.orderNotes}
                                    onChange={handleInputChange}
                                    rows="4"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent resize-none"
                                    placeholder="Instructions spéciales pour la livraison..."
                                ></textarea>
                            </div>
                        </form>
                    </div>

                    {/* Récapitulatif */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-sm p-6 sticky top-4">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">Récapitulatif</h2>

                            {/* Articles */}
                            <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                                {cartItems.map(item => (
                                    <div key={item.id} className="flex gap-3 pb-3 border-b border-gray-100">
                                        <img
                                            src={item.image_url || '/placeholder.jpg'}
                                            alt={item.name}
                                            className="w-16 h-16 object-cover rounded-lg"
                                        />
                                        <div className="flex-1">
                                            <p className="font-medium text-sm text-gray-800 line-clamp-1">{item.name}</p>
                                            <p className="text-xs text-gray-600">Qté: {item.quantity}</p>
                                            <p className="text-sm font-bold text-gold-600">
                                                {((parseFloat(item.discount_price) || parseFloat(item.price)) * item.quantity).toFixed(2)} TND
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Totaux */}
                            <div className="space-y-2 py-4 border-t border-gray-200">
                                <div className="flex justify-between text-gray-600">
                                    <span>Sous-total</span>
                                    <span>{cartTotal.toFixed(2)} TND</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Livraison</span>
                                    <span className="text-green-600 font-medium">Gratuite</span>
                                </div>
                                <div className="flex justify-between text-xl font-bold text-gray-800 pt-2 border-t border-gray-200">
                                    <span>Total</span>
                                    <span className="text-gold-600">{cartTotal.toFixed(2)} TND</span>
                                </div>
                            </div>

                            {/* Bouton de commande */}
                            <button
                                onClick={handleSubmit}
                                disabled={isProcessing}
                                className="w-full py-4 bg-gold-600 text-white font-bold rounded-lg hover:bg-gold-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isProcessing ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Traitement en cours...
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                        Confirmer la commande
                                    </>
                                )}
                            </button>

                            {/* Sécurité */}
                            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                Paiement sécurisé
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
