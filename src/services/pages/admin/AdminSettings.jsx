import React, { useState } from 'react';

const AdminSettings = () => {
    const [settings, setSettings] = useState({
        // Site Info
        siteName: "Maison d'Or",
        contactEmail: "contact@maisondor.com",
        contactPhone: "+33 1 23 45 67 89",
        address: "123 Rue de la Paix, Paris, France",

        // Configuration
        currency: "EUR",
        taxRate: "20",
        maintenanceMode: false,
        language: "fr",

        // Social Media
        instagram: "https://instagram.com/maisondor",
        facebook: "https://facebook.com/maisondor",
        whatsapp: "+33123456789",

        // Working Hours
        workingHours: {
            monday: { open: "09:00", close: "19:00", closed: false },
            tuesday: { open: "09:00", close: "19:00", closed: false },
            wednesday: { open: "09:00", close: "19:00", closed: false },
            thursday: { open: "09:00", close: "19:00", closed: false },
            friday: { open: "09:00", close: "20:00", closed: false },
            saturday: { open: "10:00", close: "18:00", closed: false },
            sunday: { open: "00:00", close: "00:00", closed: true },
        }
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [activeTab, setActiveTab] = useState('general');

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleHourChange = (day, field, value) => {
        setSettings(prev => ({
            ...prev,
            workingHours: {
                ...prev.workingHours,
                [day]: {
                    ...prev.workingHours[day],
                    [field]: value
                }
            }
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setMessage({ type: 'success', text: 'Paramètres mis à jour avec succès !' });
            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        }, 1000);
    };

    const days = [
        { key: 'monday', label: 'Lundi' },
        { key: 'tuesday', label: 'Mardi' },
        { key: 'wednesday', label: 'Mercredi' },
        { key: 'thursday', label: 'Jeudi' },
        { key: 'friday', label: 'Vendredi' },
        { key: 'saturday', label: 'Samedi' },
        { key: 'sunday', label: 'Dimanche' },
    ];

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-serif font-bold text-gray-800">Paramètres de la Boutique</h2>
                    <p className="text-gray-500 mt-1">Gérez la configuration et les informations de votre bijouterie</p>
                </div>
                <button
                    onClick={handleSubmit}
                    className={`px-8 py-3 bg-gold-600 text-white rounded-xl font-bold hover:bg-gold-700 transition-all shadow-lg active:scale-95 flex items-center gap-2 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                    )}
                    {loading ? 'Enregistrement...' : 'Enregistrer tout'}
                </button>
            </div>

            {message.text && (
                <div className={`p-4 rounded-xl border flex items-center gap-3 animate-slide-in ${message.type === 'success' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-700 border-red-100'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${message.type === 'success' ? 'bg-green-200' : 'bg-red-200'}`}>
                        {message.type === 'success' ? '✓' : '!'}
                    </div>
                    {message.text}
                </div>
            )}

            {/* Tabs */}
            <div className="flex gap-4 border-b border-gray-200">
                {['general', 'horaires', 'social', 'securite'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-4 px-2 text-sm font-semibold capitalize transition-all border-b-2 ${activeTab === tab ? 'border-gold-600 text-gold-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                    >
                        {tab === 'general' ? 'Général' : tab === 'horaires' ? 'Horaires de Travail' : tab === 'social' ? 'Réseaux Sociaux' : 'Sécurité'}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <form onSubmit={handleSubmit} className="space-y-8">

                    {/* General Settings */}
                    {activeTab === 'general' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-6">
                                <h3 className="text-xl font-serif font-bold text-gray-800 flex items-center gap-2">
                                    <span className="p-2 bg-gold-100 rounded-lg text-gold-700">🏢</span>
                                    Informations de la Boutique
                                </h3>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nom de la Bijouterie</label>
                                    <input
                                        type="text"
                                        name="siteName"
                                        value={settings.siteName}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:bg-white transition-all outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email de Contact</label>
                                    <input
                                        type="email"
                                        name="contactEmail"
                                        value={settings.contactEmail}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:bg-white transition-all outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
                                    <input
                                        type="text"
                                        name="contactPhone"
                                        value={settings.contactPhone}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:bg-white transition-all outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Adresse Siège</label>
                                    <textarea
                                        name="address"
                                        value={settings.address}
                                        onChange={handleInputChange}
                                        rows="3"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:bg-white transition-all outline-none"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <h3 className="text-xl font-serif font-bold text-gray-800 flex items-center gap-2">
                                    <span className="p-2 bg-blue-100 rounded-lg text-blue-700">⚙️</span>
                                    Préférences Système
                                </h3>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Devise Locale</label>
                                    <select
                                        name="currency"
                                        value={settings.currency}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:bg-white transition-all outline-none"
                                    >
                                        <option value="EUR">Euro (€)</option>
                                        <option value="TND">Dinar Tunisien (TND)</option>
                                        <option value="USD">Dollar ($)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Langue de l'Interface</label>
                                    <select
                                        name="language"
                                        value={settings.language}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:bg-white transition-all outline-none"
                                    >
                                        <option value="fr">Français</option>
                                        <option value="en">English</option>
                                        <option value="ar">العربية</option>
                                    </select>
                                </div>
                                <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100 mt-8">
                                    <h4 className="font-bold text-orange-800 flex items-center gap-2 mb-2">
                                        🚧 Mode Maintenance
                                    </h4>
                                    <p className="text-sm text-orange-700 mb-4">
                                        Activez cette option pour rendre le site inaccessible aux clients pendant vos mises à jour.
                                    </p>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="maintenanceMode"
                                            checked={settings.maintenanceMode}
                                            onChange={handleInputChange}
                                            className="sr-only peer"
                                        />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                                        <span className="ml-3 text-sm font-medium text-gray-700">Mode Maintenance</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Working Hours */}
                    {activeTab === 'horaires' && (
                        <div className="space-y-6">
                            <h3 className="text-xl font-serif font-bold text-gray-800 flex items-center gap-2">
                                <span className="p-2 bg-purple-100 rounded-lg text-purple-700">⏰</span>
                                Horaires d'Ouverture
                            </h3>
                            <p className="text-gray-500">Définissez les horaires pour l'affichage client et les rendez-vous.</p>

                            <div className="grid grid-cols-1 gap-4">
                                {days.map((day) => (
                                    <div key={day.key} className="flex flex-wrap items-center gap-6 p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors">
                                        <div className="w-32">
                                            <span className="font-bold text-gray-700">{day.label}</span>
                                        </div>

                                        <div className="flex items-center gap-4 flex-1">
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="time"
                                                    value={settings.workingHours[day.key].open}
                                                    disabled={settings.workingHours[day.key].closed}
                                                    onChange={(e) => handleHourChange(day.key, 'open', e.target.value)}
                                                    className={`px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-500 outline-none ${settings.workingHours[day.key].closed ? 'bg-gray-100 text-gray-400' : 'bg-white'}`}
                                                />
                                                <span className="text-gray-400">à</span>
                                                <input
                                                    type="time"
                                                    value={settings.workingHours[day.key].close}
                                                    disabled={settings.workingHours[day.key].closed}
                                                    onChange={(e) => handleHourChange(day.key, 'close', e.target.value)}
                                                    className={`px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-500 outline-none ${settings.workingHours[day.key].closed ? 'bg-gray-100 text-gray-400' : 'bg-white'}`}
                                                />
                                            </div>

                                            <label className="flex items-center gap-2 cursor-pointer ml-auto">
                                                <input
                                                    type="checkbox"
                                                    checked={settings.workingHours[day.key].closed}
                                                    onChange={(e) => handleHourChange(day.key, 'closed', e.target.checked)}
                                                    className="w-4 h-4 text-gold-600 border-gray-300 rounded focus:ring-gold-500"
                                                />
                                                <span className={`text-sm ${settings.workingHours[day.key].closed ? 'text-red-500 font-bold' : 'text-gray-600'}`}>
                                                    Fermé
                                                </span>
                                            </label>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Social Media */}
                    {activeTab === 'social' && (
                        <div className="space-y-6 max-w-2xl">
                            <h3 className="text-xl font-serif font-bold text-gray-800 flex items-center gap-2">
                                <span className="p-2 bg-pink-100 rounded-lg text-pink-700">📱</span>
                                Liens Réseaux Sociaux
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Instagram</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">@</span>
                                        <input
                                            type="text"
                                            name="instagram"
                                            value={settings.instagram}
                                            onChange={handleInputChange}
                                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:bg-white transition-all outline-none"
                                            placeholder="https://instagram.com/votre_profil"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Facebook</label>
                                    <input
                                        type="text"
                                        name="facebook"
                                        value={settings.facebook}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:bg-white transition-all outline-none"
                                        placeholder="https://facebook.com/votre_page"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">WhatsApp Business</label>
                                    <input
                                        type="text"
                                        name="whatsapp"
                                        value={settings.whatsapp}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:bg-white transition-all outline-none"
                                        placeholder="+33123456789"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Security */}
                    {activeTab === 'securite' && (
                        <div className="space-y-6 max-w-2xl">
                            <h3 className="text-xl font-serif font-bold text-gray-800 flex items-center gap-2">
                                <span className="p-2 bg-red-100 rounded-lg text-red-700">🔒</span>
                                Sécurité du Compte
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Mot de passe actuel</label>
                                    <input
                                        type="password"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:bg-white transition-all outline-none"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Nouveau mot de passe</label>
                                        <input
                                            type="password"
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:bg-white transition-all outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Confirmer</label>
                                        <input
                                            type="password"
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:bg-white transition-all outline-none"
                                        />
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    className="px-6 py-2 bg-gray-800 text-white rounded-lg text-sm font-bold hover:bg-black transition-colors"
                                >
                                    Changer le mot de passe
                                </button>
                            </div>
                        </div>
                    )}

                </form>
            </div>
        </div>
    );
};

export default AdminSettings;
