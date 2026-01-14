import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI, reviewAPI } from '../../api';
import { useAuth } from '../../contexts/AuthContext';

const ProductReviews = ({ productId }) => {
    const { user, token } = useAuth();
    const [reviews, setReviews] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Form state
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');

    useEffect(() => {
        fetchReviews();
    }, [productId]);

    const fetchReviews = async () => {
        setLoading(true);
        try {
            const response = await productAPI.getReviews(productId);
            if (response.data.success) {
                setReviews(response.data.data);
                setStats(response.data.stats);
            }
        } catch (err) {
            console.error("Error fetching reviews", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!token) {
            setError('Vous devez être connecté pour laisser un avis.');
            return;
        }

        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            const response = await reviewAPI.store({
                product_id: productId,
                rating,
                comment
            });

            if (response.data.success) {
                setSuccess('Merci pour votre avis !');
                setComment('');
                setRating(5);
                setShowForm(false);
                fetchReviews(); // Refresh
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Une erreur est survenue.');
        } finally {
            setSubmitting(false);
        }
    };

    const renderStars = (count, size = "w-4 h-4") => {
        return (
            <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                    <svg
                        key={s}
                        className={`${size} ${s <= count ? 'text-gold-500' : 'text-gray-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                    >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                ))}
            </div>
        );
    };

    if (loading && !reviews.length) return <div className="py-8 text-center text-gray-500">Chargement des avis...</div>;

    return (
        <div className="mt-16 border-t pt-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-luxury-black mb-12 text-center">Avis Clients</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                {/* Stats Summary */}
                <div className="text-center md:border-r border-gray-100 flex flex-col justify-center">
                    <div className="text-6xl font-serif font-bold text-luxury-black mb-2">{stats?.average || 0}</div>
                    <div className="flex justify-center mb-2">{renderStars(Math.round(stats?.average || 0), "w-6 h-6")}</div>
                    <div className="text-gray-500 text-sm uppercase tracking-widest">{stats?.count || 0} avis au total</div>
                </div>

                {/* Rating Breakdown */}
                <div className="col-span-1 md:col-span-2 space-y-3">
                    {[5, 4, 3, 2, 1].map((star) => {
                        const count = stats?.breakdown[star] || 0;
                        const percentage = stats?.count > 0 ? (count / stats.count) * 100 : 0;
                        return (
                            <div key={star} className="flex items-center gap-4">
                                <span className="text-sm font-bold text-gray-700 w-4">{star}</span>
                                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gold-500 rounded-full transition-all duration-1000"
                                        style={{ width: `${percentage}%` }}
                                    ></div>
                                </div>
                                <span className="text-xs text-gray-400 w-8">{count}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Success/Error Messages */}
            {success && <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg text-center font-medium animate-fade-in">{success}</div>}
            {error && <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg text-center font-medium animate-fade-in">{error}</div>}

            {/* Action Buttons */}
            {!showForm && user && (
                <div className="text-center mb-12">
                    <button
                        onClick={() => setShowForm(true)}
                        className="bg-luxury-black text-white px-8 py-3 rounded-full uppercase tracking-widest text-sm font-bold hover:bg-gold-600 transition-all shadow-lg transform hover:-translate-y-1"
                    >
                        Laisser un avis
                    </button>
                </div>
            )}

            {!user && (
                <div className="text-center mb-12 p-6 bg-cream-50 rounded-xl border border-gold-200/50">
                    <p className="text-gray-600 mb-4 font-medium">Vous avez acheté ce produit ? Partagez votre expérience !</p>
                    <Link
                        to="/login"
                        className="text-gold-600 font-bold uppercase tracking-widest text-sm hover:text-gold-700"
                    >
                        Connectez-vous pour laisser un avis
                    </Link>
                </div>
            )}

            {/* Review Form */}
            {showForm && (
                <form onSubmit={handleSubmit} className="mb-16 p-8 bg-white rounded-2xl shadow-xl border border-gray-100 animate-slide-up">
                    <h3 className="text-xl font-serif font-bold text-luxury-black mb-6">Votre avis nous est précieux</h3>

                    <div className="mb-6">
                        <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">Note globale</label>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((s) => (
                                <button
                                    key={s}
                                    type="button"
                                    onClick={() => setRating(s)}
                                    className="focus:outline-none transition-transform hover:scale-110"
                                >
                                    <svg
                                        className={`w-10 h-10 ${s <= rating ? 'text-gold-500' : 'text-gray-200 hover:text-gold-200'}`}
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mb-8">
                        <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">Votre commentaire</label>
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all min-h-[150px]"
                            placeholder="Partagez les détails de votre expérience avec ce bijou..."
                            required
                        ></textarea>
                    </div>

                    <div className="flex gap-4">
                        <button
                            type="submit"
                            disabled={submitting}
                            className={`flex-1 bg-luxury-black text-white py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-gold-600 transition-all ${submitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            {submitting ? 'Envoi en cours...' : 'Publier mon avis'}
                        </button>
                        <button
                            type="button"
                            onClick={() => setShowForm(false)}
                            className="px-8 border border-gray-200 text-gray-500 py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-gray-50 transition-all"
                        >
                            Annuler
                        </button>
                    </div>
                </form>
            )}

            {/* Reviews List */}
            <div className="space-y-8">
                {reviews.length > 0 ? (
                    reviews.map((review) => (
                        <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-50 flex gap-6">
                            <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center text-gold-700 font-bold text-xl flex-shrink-0">
                                {review.user?.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h4 className="font-bold text-luxury-black">{review.user?.name}</h4>
                                        <div className="flex mt-1">{renderStars(review.rating)}</div>
                                    </div>
                                    <span className="text-xs text-gray-400 font-medium">
                                        {new Date(review.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                                    </span>
                                </div>
                                <p className="text-gray-600 leading-relaxed italic">"{review.comment}"</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                        <p className="text-gray-400 font-medium italic">Aucun avis pour le moment. Soyez le premier à partager votre expérience !</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductReviews;
