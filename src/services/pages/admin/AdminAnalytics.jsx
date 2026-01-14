import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../api';

const AdminAnalytics = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const response = await adminAPI.getAnalytics();
                setData(response.data.data);
            } catch (error) {
                console.error("Failed to fetch analytics", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) return <div className="p-8 text-center text-gray-500 font-serif font-bold animate-pulse">Analyse des données en cours...</div>;

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h1 className="text-3xl font-serif font-bold text-luxury-black">📈 Analytics</h1>
                <p className="text-gray-500 mt-1 uppercase tracking-widest text-xs">Performance du site et engagement clients</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard title="Total Visiteurs" value={data.reduce((acc, curr) => acc + curr.visitors, 0)} icon="👥" color="text-blue-600" />
                <KPICard title="Pages Vues" value={data.reduce((acc, curr) => acc + curr.page_views, 0)} icon="📄" color="text-purple-600" />
                <KPICard title="Bounce Rate" value={(data.reduce((acc, curr) => acc + parseFloat(curr.bounce_rate), 0) / (data.length || 1)).toFixed(2) + '%'} icon="📉" color="text-red-600" />
                <KPICard title="Nouv. Clients" value={data.reduce((acc, curr) => acc + curr.new_customers, 0)} icon="✨" color="text-gold-600" />
            </div>

            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-50 bg-luxury-black text-white flex justify-between items-center">
                    <h2 className="text-xl font-serif font-bold">Rapport Quotidien</h2>
                    <span className="text-xs text-gray-400">30 derniers jours</span>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-400 text-[10px] uppercase font-bold tracking-widest">
                            <tr>
                                <th className="px-8 py-5">Date</th>
                                <th className="px-8 py-5">Visiteurs</th>
                                <th className="px-8 py-5">Pages Vues</th>
                                <th className="px-8 py-5">Taux de Rebond</th>
                                <th className="px-8 py-5">Paniers Abandonnés</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {data.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-8 py-4 font-bold text-gray-800">{new Date(item.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</td>
                                    <td className="px-8 py-4">{item.visitors}</td>
                                    <td className="px-8 py-4">{item.page_views}</td>
                                    <td className="px-8 py-4 font-medium text-red-500">{item.bounce_rate}%</td>
                                    <td className="px-8 py-4 font-bold text-orange-600">{item.cart_abandonment}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const KPICard = ({ title, value, icon, color }) => (
    <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all transform hover:-translate-y-1">
        <div className="flex justify-between items-start">
            <span className="text-3xl">{icon}</span>
        </div>
        <div className="mt-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">{title}</h3>
            <p className={`text-4xl font-serif font-bold ${color} mt-2`}>{value}</p>
        </div>
    </div>
);

export default AdminAnalytics;
