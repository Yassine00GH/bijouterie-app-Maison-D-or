import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const OrderConfirmation = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { orderNumber, orderData } = location.state || {};

    useEffect(() => {
        // Si pas de données de commande, rediriger vers l'accueil
        if (!orderNumber) {
            navigate('/');
        }
    }, [orderNumber, navigate]);

    if (!orderNumber) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gold-50 to-white py-12 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Animation de succès */}
                <div className="text-center mb-8 animate-fade-in">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6 animate-bounce-slow">
                        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>

                    <h1 className="text-4xl font-serif font-bold text-luxury-black mb-3">
                        Commande confirmée !
                    </h1>
                    <p className="text-lg text-gray-600 mb-2">
                        Merci pour votre achat chez <span className="text-gold-600 font-semibold">Maison d'Or</span>
                    </p>
                    <p className="text-gray-500">
                        Votre commande a été enregistrée avec succès
                    </p>
                </div>

                {/* Numéro de commande */}
                <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
                    <div className="text-center pb-6 border-b border-gray-200">
                        <p className="text-sm text-gray-600 mb-2">Numéro de commande</p>
                        <p className="text-3xl font-bold text-gold-600 font-mono tracking-wider">
                            #{orderNumber}
                        </p>
                    </div>

                    {/* Informations de commande */}
                    {orderData && (
                        <div className="mt-6 space-y-4">
                            <div className="grid md:grid-cols-2 gap-6">
                                {/* Informations client */}
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                        <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        Informations client
                                    </h3>
                                    <div className="space-y-2 text-sm">
                                        <p className="text-gray-800">
                                            <span className="font-medium">{orderData.firstName} {orderData.lastName}</span>
                                        </p>
                                        <p className="text-gray-600">{orderData.email}</p>
                                        <p className="text-gray-600">{orderData.phone}</p>
                                    </div>
                                </div>

                                {/* Adresse de livraison */}
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                        <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        Adresse de livraison
                                    </h3>
                                    <div className="space-y-1 text-sm text-gray-600">
                                        <p>{orderData.address}</p>
                                        <p>{orderData.postalCode} {orderData.city}</p>
                                        <p>{orderData.country}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Méthode de paiement */}
                            <div className="pt-4 border-t border-gray-100">
                                <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                    </svg>
                                    Méthode de paiement
                                </h3>
                                <p className="text-sm text-gray-600">
                                    {orderData.paymentMethod === 'cash_on_delivery' ? 'Paiement à la livraison' : 'Carte bancaire'}
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Prochaines étapes */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
                    <h2 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Que se passe-t-il maintenant ?
                    </h2>
                    <ol className="space-y-3">
                        <li className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                            <div>
                                <p className="font-medium text-blue-900">Confirmation par email</p>
                                <p className="text-sm text-blue-700">Vous recevrez un email de confirmation à {orderData?.email}</p>
                            </div>
                        </li>
                        <li className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                            <div>
                                <p className="font-medium text-blue-900">Préparation de la commande</p>
                                <p className="text-sm text-blue-700">Notre équipe prépare soigneusement vos articles</p>
                            </div>
                        </li>
                        <li className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
                            <div>
                                <p className="font-medium text-blue-900">Expédition</p>
                                <p className="text-sm text-blue-700">Livraison estimée sous 3-5 jours ouvrables</p>
                            </div>
                        </li>
                        <li className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
                            <div>
                                <p className="font-medium text-blue-900">Réception</p>
                                <p className="text-sm text-blue-700">Profitez de vos magnifiques bijoux !</p>
                            </div>
                        </li>
                    </ol>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={() => navigate('/')}
                        className="px-8 py-3 bg-gold-600 text-white font-bold rounded-lg hover:bg-gold-700 transition-colors flex items-center justify-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        Retour à l'accueil
                    </button>

                    <button
                        onClick={() => window.print()}
                        className="px-8 py-3 bg-white border-2 border-gray-300 text-gray-700 font-bold rounded-lg hover:border-gold-600 hover:text-gold-600 transition-colors flex items-center justify-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                        Imprimer
                    </button>
                </div>

                {/* Support */}
                <div className="mt-8 text-center">
                    <p className="text-gray-600 mb-2">Besoin d'aide ?</p>
                    <a href="/contact" className="text-gold-600 hover:text-gold-700 font-medium underline">
                        Contactez notre service client
                    </a>
                </div>
            </div>

            {/* Styles pour l'animation */}
            <style jsx>{`
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(-20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes bounce-slow {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-10px);
                    }
                }
                
                .animate-fade-in {
                    animation: fade-in 0.6s ease-out;
                }
                
                .animate-bounce-slow {
                    animation: bounce-slow 2s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
};

export default OrderConfirmation;
