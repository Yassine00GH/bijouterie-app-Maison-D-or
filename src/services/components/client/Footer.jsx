import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-luxury-black text-white pt-16 pb-8 border-t border-gold-900">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Colonne 1 : Marque */}
                    <div className="space-y-6">
                        <Link to="/" className="text-2xl font-serif font-bold text-white tracking-tight">
                            <span className="text-gold-500">M</span>aison <span className="text-gold-500">d'O</span>r
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            L'excellence de la joaillerie artisanale. Des créations uniques pour sublimer chaque instant de votre vie.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gold-500 hover:bg-gold-600 hover:text-white transition-all transform hover:-translate-y-1">
                                <span className="sr-only">Facebook</span>
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gold-500 hover:bg-gold-600 hover:text-white transition-all transform hover:-translate-y-1">
                                <span className="sr-only">Instagram</span>
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                            </a>
                        </div>
                    </div>

                    {/* Colonne 2 : Liens Rapides */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6 font-serif">Collections</h4>
                        <ul className="space-y-4">
                            <li><Link to="/?category=1" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Bagues</Link></li>
                            <li><Link to="/?category=2" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Colliers</Link></li>
                            <li><Link to="/?category=3" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Bracelets</Link></li>
                            <li><Link to="/?category=4" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Boucles d'oreilles</Link></li>
                            <li><Link to="/promotions" className="text-gold-600 hover:text-gold-400 transition-colors text-sm font-semibold">Promotions</Link></li>
                        </ul>
                    </div>

                    {/* Colonne 3 : Service Client */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6 font-serif">Service Client</h4>
                        <ul className="space-y-4">
                            <li><Link to="/contact" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Nous contacter</Link></li>
                            <li><Link to="/about" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">À propos</Link></li>
                            <li><a href="#" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Livraison & Retours</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Guide des tailles</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">FAQ</a></li>
                        </ul>
                    </div>

                    {/* Colonne 4 : Newsletter */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6 font-serif">Newsletter</h4>
                        <p className="text-gray-400 text-sm mb-4">Inscrivez-vous pour recevoir nos offres exclusives.</p>
                        <form className="space-y-2">
                            <input
                                type="email"
                                placeholder="Votre email"
                                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded text-white focus:outline-none focus:border-gold-500 text-sm"
                            />
                            <button type="submit" className="w-full bg-gold-600 text-white py-2 rounded font-medium hover:bg-gold-700 transition-colors text-sm">
                                S'abonner
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; 2026 Bijouterie Maison d'Or. Tous droits réservés.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-gold-500">Mentions Légales</a>
                        <a href="#" className="hover:text-gold-500">CGV</a>
                        <a href="#" className="hover:text-gold-500">Politique de Confidentialité</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
