import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import WishlistButton from './WishlistButton';
import OptimizedImage from './OptimizedImage';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    // Convertir les prix en nombres pour éviter les erreurs
    const price = parseFloat(product.price) || 0;
    const discountPrice = parseFloat(product.discount_price) || 0;
    const stockQuantity = parseInt(product.stock_quantity) || 0;

    const hasDiscount = discountPrice > 0 && discountPrice < price;
    const discountPercentage = hasDiscount
        ? Math.round(((price - discountPrice) / price) * 100)
        : 0;

    const inStock = stockQuantity > 0;

    return (
        <Link
            to={`/produits/${product.slug}`}
            className="group block relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
        >
            {/* Badge Promotion */}
            {hasDiscount && (
                <div className="absolute top-3 left-3 z-10 bg-luxury-red text-white px-3 py-1.5 rounded-sm text-xs font-bold tracking-wider shadow-md">
                    -{discountPercentage}%
                </div>
            )}

            {/* Bouton Favoris (Wishlist) */}
            <div className="absolute top-3 right-3 z-20">
                <WishlistButton productId={product.id} size="md" />
            </div>

            {/* Badge Stock */}
            {!inStock && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-10">
                    <div className="bg-luxury-black text-white px-6 py-2 uppercase text-sm font-bold tracking-widest border border-white">
                        Rupture
                    </div>
                </div>
            )}

            {/* Image */}
            <div className="relative h-72">
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 z-10"></div>
                <OptimizedImage
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full"
                    aspectRatio="h-full"
                />
            </div>

            {/* Détails */}
            <div className="p-6">
                <div className="mb-3">
                    <p className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-1">
                        {product.category_name || product.category?.name || 'Sans catégorie'}
                    </p>
                    <h3 className="text-xl font-serif font-bold text-luxury-black line-clamp-1 group-hover:text-gold-700 transition-colors">
                        {product.name}
                    </h3>
                </div>

                <div className="flex justify-between items-end border-t border-gray-100 pt-4 mt-2">
                    <div className="flex flex-col">
                        {hasDiscount ? (
                            <>
                                <span className="text-sm text-gray-400 line-through decoration-gold-600/50">
                                    {price.toFixed(2)} TND
                                </span>
                                <span className="text-2xl font-bold text-luxury-red">
                                    {discountPrice.toFixed(2)} <span className="text-base font-normal text-gray-600">TND</span>
                                </span>
                            </>
                        ) : (
                            <span className="text-2xl font-bold text-luxury-black group-hover:text-gold-700 transition-colors">
                                {price.toFixed(2)} <span className="text-base font-normal text-gray-400">TND</span>
                            </span>
                        )}
                    </div>

                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart(product);
                        }}
                        className="bg-luxury-black text-white p-3 rounded-lg opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-gold-600 shadow-lg active:scale-95"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                    </button>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;

