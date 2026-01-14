import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../api';

const AdminFinance = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        category: 'other',
        description: '',
        amount: '',
        expense_date: new Date().toISOString().split('T')[0],
        payment_method: 'Espèces'
    });

    const fetchFinance = async () => {
        try {
            const response = await adminAPI.getFinance();
            setData(response.data.data);
        } catch (error) {
            console.error("Failed to fetch finance data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFinance();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await adminAPI.createExpense(formData);
            setShowForm(false);
            setFormData({
                category: 'other',
                description: '',
                amount: '',
                expense_date: new Date().toISOString().split('T')[0],
                payment_method: 'Espèces'
            });
            fetchFinance();
        } catch (error) {
            alert("Erreur lors de l'ajout");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Supprimer cette dépense ?")) return;
        try {
            await adminAPI.deleteExpense(id);
            fetchFinance();
        } catch (error) {
            alert("Erreur lors de la suppression");
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500 font-serif font-bold animate-pulse">Chargement des données financières...</div>;

    if (!data) return <div className="p-8 text-center text-red-500 font-serif font-bold">Erreur: Impossible de charger les données financières.</div>;

    const { summary, expenses } = data;

    return (
        <div className="space-y-10 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-luxury-black">💰 Finance</h1>
                    <p className="text-gray-500 mt-1 uppercase tracking-widest text-[10px]">Gestion des revenus et dépenses en TND</p>
                </div>
            </div>

            {/* Income Statement Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Box icon="📈" label="Revenu Total" value={summary.total_revenue || 0} color="text-green-600" />
                <Box icon="📉" label="Dépenses Totales" value={summary.total_expenses || 0} color="text-red-500" />
                <Box icon="💎" label="Profit Net" value={summary.net_profit || 0} color="text-gold-600" highlight={true} />
            </div>

            {/* Quick Add Form Section */}
            {showForm && (
                <div className="bg-white p-8 rounded-[2rem] shadow-2xl border border-gold-100 animate-slide-up">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-serif font-bold">Nouvelle Dépense</h2>
                        <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600">Fermer</button>
                    </div>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Description</label>
                            <input
                                type="text"
                                required
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                                placeholder="ex: Loyer boutique"
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Montant (TND)</label>
                            <input
                                type="number"
                                required
                                step="0.01"
                                value={formData.amount}
                                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Date</label>
                            <input
                                type="date"
                                required
                                value={formData.expense_date}
                                onChange={(e) => setFormData({ ...formData, expense_date: e.target.value })}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                            />
                        </div>
                        <div className="flex items-end">
                            <button type="submit" className="w-full bg-gold-600 text-white py-2 rounded-lg font-bold uppercase text-xs tracking-widest hover:bg-gold-700 transition-colors">
                                Enregistrer
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Detailed Expenses Table */}
            <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-gray-100">
                <div className="p-10 bg-luxury-black text-white flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-serif font-bold">Registre des Dépenses</h2>
                        <p className="text-gray-400 text-xs mt-1">Historique complet des sorties de fonds</p>
                    </div>
                    {!showForm && (
                        <button
                            onClick={() => setShowForm(true)}
                            className="bg-gold-600 hover:bg-gold-500 text-white px-6 py-3 rounded-full text-xs font-bold uppercase transition-all shadow-lg active:scale-95"
                        >
                            + Ajouter Dépense
                        </button>
                    )}
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-400 text-[10px] uppercase font-bold tracking-widest">
                            <tr>
                                <th className="px-10 py-5">Date</th>
                                <th className="px-10 py-5">Catégorie</th>
                                <th className="px-10 py-5">Description</th>
                                <th className="px-10 py-5 text-right">Montant</th>
                                <th className="px-10 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {expenses.map((expense) => (
                                <tr key={expense.id} className="hover:bg-gray-50 transition-colors group">
                                    <td className="px-10 py-6 font-medium text-gray-500 text-sm">
                                        {new Date(expense.expense_date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                                    </td>
                                    <td className="px-10 py-6">
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase ${expense.category === 'marketing' ? 'bg-blue-100 text-blue-700' :
                                            expense.category === 'salaries' ? 'bg-purple-100 text-purple-700' :
                                                expense.category === 'rent' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-700'
                                            }`}>
                                            {expense.category}
                                        </span>
                                    </td>
                                    <td className="px-10 py-6 text-gray-800 font-serif font-bold italic">{expense.description}</td>
                                    <td className="px-10 py-6 text-right font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                                        {parseFloat(expense.amount).toFixed(2)} TND
                                    </td>
                                    <td className="px-10 py-6 text-right">
                                        <button
                                            onClick={() => handleDelete(expense.id)}
                                            className="text-gray-300 hover:text-red-500 transition-colors"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const Box = ({ icon, label, value, color, highlight }) => (
    <div className={`p-10 rounded-[2.5rem] ${highlight ? 'bg-luxury-black text-white' : 'bg-white border border-gray-100'} shadow-2xl group transition-all duration-500 hover:scale-105`}>
        <div className="flex items-center gap-4">
            <span className="text-4xl group-hover:animate-bounce">{icon}</span>
            <div>
                <p className={`text-[10px] font-bold uppercase tracking-widest ${highlight ? 'text-gray-400' : 'text-gray-400'}`}>{label}</p>
                <p className={`text-3xl font-serif font-bold ${color} mt-1`}>{parseFloat(value || 0).toFixed(2)} TND</p>
            </div>
        </div>
    </div>
);

export default AdminFinance;
