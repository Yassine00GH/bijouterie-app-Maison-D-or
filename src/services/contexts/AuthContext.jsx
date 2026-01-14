import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api'; // Correction: import default

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    // On renomme 'token' interne en 'authToken' pour ne pas confondre avec le 'admin_token' qui est géré dans api.js pour l'admin.
    // Pour le client, on utilise 'customer_token'.
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('customer_token'));
    const [isLoading, setIsLoading] = useState(true);

    // Initial check
    useEffect(() => {
        const initAuth = async () => {
            if (token) {
                try {
                    // On configure le header d'autorisation spécifiquement pour ce token client
                    // Note: api.js a un intercepteur pour 'admin_token', attention aux conflits si on utilise la même instance 'api' pour les deux.
                    // Pour éviter les conflits, on peut passer le header explicitement ou créer une instance séparée.
                    // Ici, on va passer le header explicitement dans les appels Auth pour être sûr.

                    const response = await api.get('/me', {
                        headers: { Authorization: `Bearer ${token}` }
                    });

                    if (response.data.success) {
                        setUser(response.data.data);
                    }
                } catch (error) {
                    console.error('Auth initialization failed', error);
                    logout();
                }
            }
            setIsLoading(false);
        };

        if (token) {
            initAuth();
        } else {
            setIsLoading(false);
        }
    }, []);

    const login = async (email, password) => {
        try {
            const response = await api.post('/login', { email, password });

            if (response.data.success) {
                const newToken = response.data.token;
                const userData = response.data.user;

                setToken(newToken);
                setUser(userData);
                localStorage.setItem('customer_token', newToken);

                return { success: true };
            }
        } catch (error) {
            console.error('Login failed', error);
            // Gestion erreur Laravel
            const message = error.response?.data?.message ||
                (error.response?.data?.errors?.email ? error.response.data.errors.email[0] : 'Erreur de connexion');
            return {
                success: false,
                message: message
            };
        }
    };

    const register = async (userData) => {
        try {
            const response = await api.post('/register', userData);

            if (response.data.success || response.status === 201) {
                const newToken = response.data.token;
                const newUser = response.data.data;

                setToken(newToken);
                setUser(newUser);
                localStorage.setItem('customer_token', newToken);

                return { success: true };
            }
        } catch (error) {
            console.error('Registration failed', error);
            return {
                success: false,
                errors: error.response?.data?.errors,
                message: error.response?.data?.message || 'Erreur d\'inscription'
            };
        }
    };

    const logout = async () => {
        try {
            if (token) {
                await api.post('/logout', {}, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
            }
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('customer_token');
            setUser(null);
            setToken(null);
        }
    };

    const updateUserProfile = async (userData) => {
        try {
            const response = await api.put('/me/update', userData, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.data.user) {
                setUser(response.data.user); // Mettre à jour le state local
                return { success: true, message: response.data.message };
            }
            return { success: false, message: "Erreur lors de la mise à jour." };
        } catch (error) {
            console.error('Update profile error:', error);
            return {
                success: false,
                message: error.response?.data?.message || "Erreur de connexion serveur."
            };
        }
    };

    // Helper pour les appels API protégés
    // Utilisation: authRequest(api.get('/protected-route'))
    // Mais le mieux serait de configurer un intercepteur global.
    // Pour simplifier ici, on peut juste exposer le token pour que les composants l'utilisent si besoin.

    return (
        <AuthContext.Provider value={{ user, token, login, register, logout, updateUserProfile, isLoading, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
