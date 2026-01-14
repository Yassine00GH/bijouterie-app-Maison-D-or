import React from 'react';
import { useWishlist } from '../../contexts/WishlistContext';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import OptimizedImage from '../../components/client/OptimizedImage';

const WishlistPage = () => {
    const { wishlist, loading, removeFromWishlist } = useWishlist();
    const { user } = useAuth();
    const { addToCart } = useCart();
    const navigate = useNavigate();

    // SEO
    React.useEffect(() => {
        document.title = "Mes Favoris | Maison d'Or";
    }, []);

    if (!user) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center p-8 bg-white rounded-xl shadow-lg max-w-md">
                    <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <h2 className="text-xl font-bold text-gray-800 mb-2">Connectez-vous</h2>
                    <p className="text-gray-500 mb-4">Pour voir vos favoris, veuillez vous connecter.</p>
                    <button
                        onClick={() => navigate('/login')}
                        className="bg-gold-600 text-white px-6 py-2 rounded-lg hover:bg-gold-700 transition-colors"
                    >
                        Se connecter
                    </button>
                </div>
            </div>
        );
    }

    const handleAddToCart = (product) => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.discount_price || product.price,
            image: product.image_url,
            quantity: 1
        });
    };

    const handleRemove = async (productId) => {
        await removeFromWishlist(productId);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-serif font-bold text-gray-900">
                        Mes <span className="text-gold-600">Favoris</span>
                    </h1>
                    <span className="text-gray-500">{wishlist.length} article(s)</span>
                </div>

                {loading ? (
                    <div className="text-center py-12">Chargement...</div>
                ) : wishlist.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {wishlist.map(item => (
                            <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-xl transition-shadow">
                                {item.product ? (
                                    <>
                                        <div className="relative overflow-hidden">
                                            <Link to={`/produits/${item.product.slug}`}>
                                                <OptimizedImage
                                                    src={item.product.image_url}
                                                    alt={item.product.name}
                                                    className="w-full h-56"
                                                    aspectRatio="h-56"
                                                />
                                            </Link>

                                            {/* Bouton supprimer */}
                                            <button
                                                onClick={() => handleRemove(item.product_id)}
                                                className="absolute top-2 right-2 bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg"
                                                title="Retirer des favoris"
                                            >
                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                </svg>
                                            </button>

                                            {/* Badge promo */}
                                            {item.product.discount_price && (
                                                <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                                                    PROMO
                                                </span>
                                            )}
                                        </div>

                                        <div className="p-4">
                                            <Link to={`/produits/${item.product.slug}`}>
                                                <h3 className="font-medium text-gray-800 hover:text-gold-600 transition-colors line-clamp-2">
                                                    {item.product.name}
                                                </h3>
                                            </Link>

                                            <div className="mt-2 flex items-center gap-2">
                                                {item.product.discount_price ? (
                                                    <>
                                                        <span className="text-lg font-bold text-gold-600">{Number(item.product.discount_price).toFixed(2)} TND</span>
                                                        <span className="text-sm text-gray-400 line-through">{Number(item.product.price).toFixed(2)} TND</span>
                                                    </>
                                                ) : (
                                                    <span className="text-lg font-bold text-gold-600">{Number(item.product.price).toFixed(2)} TND</span>
                                                )}
                                            </div>

                                            <button
                                                onClick={() => handleAddToCart(item.product)}
                                                className="w-full mt-4 bg-luxury-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                                </svg>
                                                Ajouter au panier
                                            </button>
                                        </div>
                                    </>
                                ) : (
                                    <div className="p-4 text-center text-gray-400">Produit introuvable</div>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-white rounded-xl shadow-md">
                        <svg className="w-20 h-20 mx-auto text-gray-200 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <h2 className="text-xl font-bold text-gray-800 mb-2">Votre liste de favoris est vide</h2>
                        <p className="text-gray-500 mb-4">Parcourez nos produits et ajoutez vos coups de cœur !</p>
                        <button
                            onClick={() => navigate('/')}
                            className="bg-gold-600 text-white px-6 py-2 rounded-lg hover:bg-gold-700 transition-colors"
                        >
                            Découvrir nos produits
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WishlistPage;
