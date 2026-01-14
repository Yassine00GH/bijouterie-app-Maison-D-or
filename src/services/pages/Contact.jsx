import React, { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState('idle');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        // Simulate sending
        setTimeout(() => {
            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 1500);
    };

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    return (
        <div className="min-h-screen bg-cream-50 pt-16 pb-24">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16 animate-fade-in">
                    <span className="text-gold-600 uppercase tracking-widest font-semibold text-sm">Nous sommes là pour vous</span>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-luxury-black mt-3">Contactez-nous</h1>
                    <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                        Une question sur une création ? Besoin d'un rendez-vous privé ? Notre équipe est à votre écoute pour répondre à toutes vos demandes.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                    <div className="space-y-8 animate-slide-up">
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gold-100">
                            <h3 className="text-2xl font-serif font-bold text-luxury-black mb-6">Nos Coordonnées</h3>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-gold-50 rounded-full flex items-center justify-center text-gold-600 shrink-0">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Notre Boutique</h4>
                                        <p className="text-gray-500 mt-1">123 Avenue de la Bijouterie<br />Les Berges du Lac 2, Tunis</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-gold-50 rounded-full flex items-center justify-center text-gold-600 shrink-0">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Téléphone</h4>
                                        <p className="text-gray-500 mt-1">+216 71 123 456</p>
                                        <p className="text-sm text-gray-400">Lun - Sam, 09h - 19h</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-gold-50 rounded-full flex items-center justify-center text-gold-600 shrink-0">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Email</h4>
                                        <p className="text-gray-500 mt-1">contact@maison-dor.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gold-100 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <h3 className="text-2xl font-serif font-bold text-luxury-black mb-6">Envoyez-nous un message</h3>
                        {status === 'success' ? (
                            <div className="bg-green-50 text-green-700 p-6 rounded-lg text-center">
                                <svg className="w-12 h-12 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <p className="font-bold">Message envoyé avec succès !</p>
                                <p className="text-sm">Nous vous répondrons dans les plus brefs délais.</p>
                                <button onClick={() => setStatus('idle')} className="mt-4 text-green-800 underline">Envoyer un autre message</button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nom Complet</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-colors"
                                        placeholder="Votre nom"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-colors"
                                        placeholder="votre@email.com"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="4"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-colors"
                                        placeholder="Comment pouvons-nous vous aider ?"
                                        required
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="w-full bg-luxury-black text-white py-4 rounded-lg font-bold hover:bg-gold-600 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50"
                                >
                                    {status === 'sending' ? 'Envoi en cours...' : 'Envoyer le message'}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
