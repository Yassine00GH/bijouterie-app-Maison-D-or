import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
    const { user, token } = useAuth();
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(false);

    // Charger la wishlist quand l'utilisateur est connecté
    useEffect(() => {
        if (user && token) {
            fetchWishlist();
        } else {
            setWishlist([]);
        }
    }, [user, token]);

    const fetchWishlist = async () => {
        if (!token) return;
        setLoading(true);
        try {
            const response = await api.get('/wishlist', {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.data.success) {
                setWishlist(response.data.data);
            }
        } catch (error) {
            console.error('Erreur chargement wishlist', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleWishlist = async (productId) => {
        if (!token) {
            return { success: false, needsLogin: true, message: 'Connectez-vous pour ajouter aux favoris' };
        }

        try {
            const response = await api.post('/wishlist/toggle', { product_id: productId }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.data.success) {
                // Rafraîchir la liste
                await fetchWishlist();
                return {
                    success: true,
                    in_wishlist: response.data.in_wishlist,
                    message: response.data.message
                };
            }
        } catch (error) {
            console.error('Erreur toggle wishlist', error);
            return { success: false, message: 'Erreur serveur' };
        }
    };

    const isInWishlist = (productId) => {
        return wishlist.some(item => item.product_id === productId);
    };

    const removeFromWishlist = async (productId) => {
        if (!token) return { success: false };

        try {
            const response = await api.delete(`/wishlist/${productId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.data.success) {
                setWishlist(prev => prev.filter(item => item.product_id !== productId));
                return { success: true, message: response.data.message };
            }
        } catch (error) {
            console.error('Erreur suppression wishlist', error);
            return { success: false, message: 'Erreur serveur' };
        }
    };

    const value = {
        wishlist,
        loading,
        toggleWishlist,
        isInWishlist,
        removeFromWishlist,
        fetchWishlist,
        wishlistCount: wishlist.length
    };

    return (
        <WishlistContext.Provider value={value}>
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => useContext(WishlistContext);
