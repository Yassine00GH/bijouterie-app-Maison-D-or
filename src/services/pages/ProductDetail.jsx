import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { productAPI } from '../api';
import ProductReviews from '../components/client/ProductReviews';
import WishlistButton from '../components/client/WishlistButton';
import OptimizedImage from '../components/client/OptimizedImage';

const ProductDetail = () => {
    const { addToCart } = useCart();
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                // Mock fetch or real fetch
                const response = await productAPI.getBySlug(slug);
                setProduct(response.data.data);
            } catch (error) {
                console.error("Produit non trouvé", error);

                // Fallback mock data for demo purposes if API fails
                if (slug === 'collier-cobra') {
                    setProduct({
                        id: 'cobra-mock',
                        name: 'Collier Cobra',
                        description: 'Symbole de puissance et de grâce, notre collier Cobra est une prouesse de joaillerie. Ses courbes fluides et son sertissage méticuleux capturent l\'essence même du luxe moderne.',
                        price: 3500.00,
                        weight_grams: 12.5,
                        material: 'or_18k',
                        image_url: '/images/products/colie%20cobra%20video.mp4', // This might be used as an image if not handled, but we can use a placeholder image if needed.
                        category: { name: 'Édition Limitée' }
                    });
                } else {
                    setProduct({
                        id: 1,
                        name: 'Bague Saphir Royal',
                        description: 'Une bague magnifique orné d\'un saphir profond.',
                        price: 1250.00,
                        weight_grams: 4.5,
                        material: 'or_18k',
                        image_url: 'https://placehold.co/600x400/png?text=Bague+Saphir',
                        category: { name: 'Bagues' }
                    });
                }
            } finally {
                setLoading(false);
            }
        };

        if (slug) fetchProduct();
    }, [slug]);

    // SEO Update
    useEffect(() => {
        if (product) {
            document.title = `${product.name} | Maison d'Or`;
            const metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc) {
                metaDesc.setAttribute("content", product.description?.substring(0, 160));
            }
        }
    }, [product]);

    if (loading) return <div className="p-8 text-center">Chargement...</div>;
    if (!product) return <div className="p-8 text-center">Produit introuvable</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-16">
            <Link to="/" className="text-gold-600 hover:underline mb-8 inline-block">&larr; Retour à la boutique</Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="h-96 md:h-[600px] bg-cream-50 relative">
                    {product.image_url?.endsWith('.mp4') ? (
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                        >
                            <source src={product.image_url} type="video/mp4" />
                        </video>
                    ) : (
                        <OptimizedImage
                            src={product.image_url}
                            alt={product.name}
                            className="w-full h-full"
                            aspectRatio="h-full"
                        />
                    )}
                </div>

                <div className="p-8 md:p-12 space-y-6">
                    <div className="space-y-2">
                        <span className="text-gold-600 uppercase tracking-widest text-sm font-semibold">
                            {product.category?.name}
                        </span>
                        <h1 className="text-4xl font-serif font-bold text-luxury-black">
                            {product.name}
                        </h1>
                        <p className="text-2xl font-medium text-gold-700">
                            {product.price} TND
                        </p>
                    </div>

                    <div className="prose text-gray-600">
                        <p>{product.description}</p>
                    </div>

                    <div className="border-t border-gray-100 pt-6 space-y-4">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Matière</span>
                            <span className="font-medium capitalize">{product.material?.replace('_', ' ')}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Poids</span>
                            <span className="font-medium">{product.weight_grams}g</span>
                        </div>
                    </div>

                    <button
                        onClick={() => addToCart(product)}
                        className="w-full bg-luxury-black text-white py-4 rounded-lg font-semibold hover:bg-gold-600 transition-colors mt-8 shadow-lg active:scale-95"
                    >
                        Ajouter au panier
                    </button>

                    <div className="flex items-center gap-2 text-gray-400 text-sm mt-4">
                        <WishlistButton productId={product.id} size="sm" />
                        <span>Ajouter aux favoris</span>
                    </div>
                </div>
            </div>

            {/* Avis Section */}
            <ProductReviews productId={product.id} />
        </div>
    );
};

export default ProductDetail;
