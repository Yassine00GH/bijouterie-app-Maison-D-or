import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { productAPI } from '../api';
import ProductCard from '../components/client/ProductCard';
import SearchBar from '../components/client/SearchBar';
import AdvancedFilters from '../components/client/AdvancedFilters';
import OptimizedImage from '../components/client/OptimizedImage';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalProducts, setTotalProducts] = useState(0);
    const [searchParams, setSearchParams] = useSearchParams();
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    // SEO
    useEffect(() => {
        document.title = "Maison d'Or | Bijouterie de Luxe & Créations Artisanales";
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute("content", "Découvrez Maison d'Or, votre bijouterie de luxe. Collections exclusives de bagues, colliers et bijoux artisanaux de haute qualité.");
        }
    }, []);

    // État des filtres
    const [filters, setFilters] = useState({
        search: searchParams.get('search') || '',
        category_id: searchParams.get('category') || '',
        sort: searchParams.get('sort') || 'newest',
        min_price: searchParams.get('min_price') || '',
        max_price: searchParams.get('max_price') || '',
        in_stock: searchParams.get('in_stock') === 'true',
        on_sale: searchParams.get('on_sale') === 'true'
    });

    const fetchProducts = useCallback(async (page = 1) => {
        setLoading(true);
        try {
            const params = {
                page,
                per_page: 12,
                ...Object.fromEntries(
                    Object.entries(filters).filter(([_, v]) => v !== '' && v !== false && v !== null)
                )
            };

            const response = await productAPI.getAll(params);
            const { data, current_page, last_page, total } = response.data.data;

            setProducts(data);
            setCurrentPage(current_page);
            setTotalPages(last_page);
            setTotalProducts(total);
        } catch (error) {
            console.error('Erreur lors du chargement des produits:', error);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        fetchProducts(1);

        // Mettre à jour l'URL avec les filtres actifs
        const activeFilters = Object.entries(filters)
            .filter(([_, v]) => v !== '' && v !== false && v !== null)
            .reduce((acc, [k, v]) => ({ ...acc, [k]: v.toString() }), {});

        setSearchParams(activeFilters);
    }, [filters]);

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
    };

    const handleReset = () => {
        setFilters({
            search: '',
            category_id: '',
            sort: 'newest',
            min_price: '',
            max_price: '',
            in_stock: false,
            on_sale: false
        });
    };

    const handlePageChange = (page) => {
        fetchProducts(page);
        window.scrollTo({ top: 400, behavior: 'smooth' });
    };

    const handleHeroSearch = (query) => {
        setFilters(prev => ({ ...prev, search: query }));
    };

    return (
        <div className="min-h-screen bg-cream-50">
            {/* Hero Section Animé avec Vidéo */}
            <section className="relative h-[90vh] bg-luxury-black overflow-hidden flex items-center justify-center">
                {/* Vidéo en arrière-plan */}
                <div className="absolute inset-0 z-0">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover opacity-60"
                    >
                        <source src="/images/products/colie%20cobra%20video.mp4" type="video/mp4" />
                        Votre navigateur ne supporte pas la vidéo.
                    </video>
                    {/* Gradient Overlay pour la lisibilité */}
                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent"></div>
                </div>

                <div className="relative container mx-auto px-4 text-center z-10 space-y-8">
                    <div className="animate-slide-down">
                        <span className="inline-block px-4 py-1.5 border border-gold-500/30 rounded-full text-gold-500 tracking-[0.3em] uppercase text-xs font-semibold bg-gold-950/20 backdrop-blur-sm mb-6">
                            Collection Exclusive 2024
                        </span>
                    </div>

                    <h1 className="font-serif text-5xl md:text-8xl font-bold text-white tracking-tight leading-tight animate-slide-up">
                        L'Élégance en <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 bg-[length:200%_auto] animate-gradient-x underline decoration-gold-600/30 decoration-offset-8">
                            Mouvement
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed animate-slide-up opacity-0" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
                        Chaque pièce raconte une histoire de passion et de savoir-faire unique,
                        capturant la lumière pour sublimer votre éclat.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center items-center mt-12 animate-slide-up opacity-0" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
                        <a
                            href="#produits"
                            className="px-10 py-4 bg-gold-600 text-white font-bold uppercase tracking-widest rounded-full hover:bg-gold-700 transition-all duration-300 shadow-luxury transform hover:-translate-y-1"
                        >
                            Découvrir la Collection
                        </a>
                        <div className="w-full max-w-sm md:w-auto">
                            <SearchBar onSearch={handleHeroSearch} />
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-gold-500 animate-bounce">
                    <span className="text-[10px] uppercase tracking-widest font-bold">Découvrir</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </section>

            {/* Section Produits avec Filtres */}
            <section id="produits" className="max-w-7xl mx-auto px-4 py-16">
                <div className="text-center mb-12 animate-fade-in">
                    <h2 className="text-3xl font-serif font-bold text-luxury-black mb-4">Nos Créations</h2>
                    <div className="w-24 h-1 bg-gold-600 mx-auto rounded-full"></div>
                </div>

                {/* Mobile Filter Toggle */}
                <button
                    className="lg:hidden w-full mb-4 flex items-center justify-center gap-2 bg-luxury-black text-white py-3 rounded-lg"
                    onClick={() => setShowMobileFilters(!showMobileFilters)}
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                    </svg>
                    Filtres & Recherche
                </button>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <aside className={`lg:w-80 flex-shrink-0 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
                        <div className="sticky top-24">
                            <AdvancedFilters
                                filters={filters}
                                onFilterChange={handleFilterChange}
                                onReset={handleReset}
                            />
                        </div>
                    </aside>

                    {/* Products Grid */}
                    <main className="flex-1">
                        {/* Results header */}
                        <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-lg shadow-sm">
                            <p className="text-gray-600">
                                <span className="font-bold text-gold-600">{totalProducts}</span> produit(s) trouvé(s)
                            </p>

                            {/* Quick sort for desktop */}
                            <div className="hidden md:flex items-center gap-2">
                                <span className="text-sm text-gray-500">Trier:</span>
                                <select
                                    value={filters.sort}
                                    onChange={(e) => handleFilterChange({ ...filters, sort: e.target.value })}
                                    className="border-0 bg-transparent text-sm font-medium text-gray-700 focus:ring-0 cursor-pointer"
                                >
                                    <option value="newest">Plus récents</option>
                                    <option value="price_asc">Prix ↑</option>
                                    <option value="price_desc">Prix ↓</option>
                                    <option value="name_asc">Nom A-Z</option>
                                </select>
                            </div>
                        </div>

                        {/* Loading */}
                        {loading ? (
                            <div className="flex justify-center items-center py-24">
                                <div className="relative w-16 h-16">
                                    <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
                                    <div className="absolute inset-0 border-4 border-gold-600 rounded-full border-t-transparent animate-spin"></div>
                                </div>
                            </div>
                        ) : products.length > 0 ? (
                            <>
                                {/* Products Grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {products.map((product, index) => (
                                        <div
                                            key={product.id}
                                            className="animate-fade-in"
                                            style={{ animationDelay: `${index * 50}ms` }}
                                        >
                                            <ProductCard product={product} />
                                        </div>
                                    ))}
                                </div>

                                {/* Pagination */}
                                {totalPages > 1 && (
                                    <div className="mt-12 flex justify-center items-center gap-2">
                                        <button
                                            onClick={() => handlePageChange(currentPage - 1)}
                                            disabled={currentPage === 1}
                                            className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                                        >
                                            ←
                                        </button>

                                        {[...Array(totalPages)].map((_, i) => {
                                            const page = i + 1;
                                            if (page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1)) {
                                                return (
                                                    <button
                                                        key={page}
                                                        onClick={() => handlePageChange(page)}
                                                        className={`px-4 py-2 rounded-lg transition-colors ${page === currentPage
                                                            ? 'bg-gold-600 text-white'
                                                            : 'border border-gray-300 hover:bg-gray-50'
                                                            }`}
                                                    >
                                                        {page}
                                                    </button>
                                                );
                                            } else if (page === currentPage - 2 || page === currentPage + 2) {
                                                return <span key={page} className="px-2">...</span>;
                                            }
                                            return null;
                                        })}

                                        <button
                                            onClick={() => handlePageChange(currentPage + 1)}
                                            disabled={currentPage === totalPages}
                                            className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                                        >
                                            →
                                        </button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-24 bg-white rounded-xl shadow-md">
                                <svg className="w-20 h-20 mx-auto text-gray-200 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <h2 className="text-xl font-bold text-gray-800 mb-2">Aucun produit trouvé</h2>
                                <p className="text-gray-500 mb-4">Essayez de modifier vos filtres ou votre recherche.</p>
                                <button
                                    onClick={handleReset}
                                    className="text-gold-600 hover:text-gold-700 font-medium"
                                >
                                    Réinitialiser les filtres
                                </button>
                            </div>
                        )}
                    </main>
                </div>
            </section>

            {/* Services Premium Section */}
            <section className="bg-white py-16 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { title: 'Livraison Offerte', desc: 'Dès 500 TND d\'achat', icon: 'M5 13l4 4L19 7' },
                            { title: 'Paiement Sécurisé', desc: 'Certifié SSL 256 bits', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
                            { title: 'Écrin de Luxe', desc: 'Offert pour chaque commande', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
                            { title: 'Service Client', desc: 'Disponible 6j/7', icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' }
                        ].map((service, i) => (
                            <div key={i} className="text-center group p-6 rounded-2xl hover:bg-cream-50 transition-colors">
                                <div className="w-12 h-12 bg-gold-100 text-gold-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={service.icon} /></svg>
                                </div>
                                <h3 className="font-bold text-luxury-black mb-1">{service.title}</h3>
                                <p className="text-gray-500 text-sm">{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="py-24 bg-luxury-black relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <img src="https://www.transparenttextures.com/patterns/carbon-fibre.png" alt="pattern" className="w-full h-full object-cover" />
                </div>
                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
                        Rejoignez le <span className="text-gold-500">Cercle Maison d'Or</span>
                    </h2>
                    <p className="text-gray-400 mb-10 text-lg">
                        Inscrivez-vous pour recevoir nos invitations exclusives,
                        découvrir nos nouvelles collections en avant-première et profiter d'offres privilèges.
                    </p>
                    <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
                        <input
                            type="email"
                            placeholder="Votre adresse email"
                            className="flex-1 px-8 py-4 bg-white/10 border border-white/20 rounded-full text-white outline-none focus:border-gold-500 transition-colors backdrop-blur-sm"
                            required
                        />
                        <button className="px-10 py-4 bg-gold-600 text-white font-bold uppercase tracking-widest rounded-full hover:bg-gold-700 transition-all shadow-lg whitespace-nowrap">
                            S'inscrire
                        </button>
                    </form>
                    <p className="mt-6 text-gray-500 text-xs">
                        En vous inscrivant, vous acceptez notre politique de confidentialité. Vous pouvez vous désinscrire à tout moment.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Home;
