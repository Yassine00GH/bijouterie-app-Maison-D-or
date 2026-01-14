import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../../api';

const Login = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await authAPI.login(credentials);
            if (response.data.success) {
                // Vérification du rôle Admin
                if (response.data.role !== 'admin') {
                    throw new Error("Accès refusé. Vous n'avez pas les droits d'administrateur.");
                }

                // Sauvegarde du token réel
                localStorage.setItem('admin_token', response.data.token);
                navigate('/admin/dashboard');
            } else {
                throw new Error("Erreur de connexion inconnue");
            }
        } catch (err) {
            console.error("Login Error:", err);
            // Gestion erreur plus précise
            const msg = err.response?.data?.message || err.message || 'Email ou mot de passe incorrect';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-cream-50">
            <div className="max-w-md w-full bg-white rounded-xl shadow-2xl overflow-hidden">
                <div className="bg-luxury-black p-8 text-center">
                    <h2 className="text-3xl font-serif font-bold text-white">Administration</h2>
                    <p className="text-gold-500 mt-2">Connectez-vous à votre espace</p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    {error && (
                        <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm text-center">
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={credentials.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition"
                            placeholder="admin@bijouterie.com"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
                        <input
                            type="password"
                            name="password"
                            value={credentials.password}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-gold-600 to-gold-700 text-white py-4 rounded-lg font-bold hover:from-gold-700 hover:to-gold-800 transition transform hover:scale-[1.02] disabled:opacity-50"
                    >
                        {loading ? 'Connexion...' : 'Se connecter'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
