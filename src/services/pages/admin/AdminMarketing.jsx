import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../api';

const AdminMarketing = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showCampaignForm, setShowCampaignForm] = useState(false);
    const [showPromotionForm, setShowPromotionForm] = useState(false);
    const [campaignData, setCampaignData] = useState({ name: '', channel: 'facebook', start_date: new Date().toISOString().split('T')[0], budget: '', status: 'draft' });
    const [promotionData, setPromotionData] = useState({ name: '', code: '', type: 'percentage', value: '', start_date: new Date().toISOString().split('T')[0], end_date: '' });

    const fetchMarketing = async () => {
        try {
            const response = await adminAPI.getMarketing();
            setData(response.data.data);
        } catch (error) {
            console.error("Failed to fetch marketing data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMarketing();
    }, []);

    const handleAddCampaign = async (e) => {
        e.preventDefault();
        try {
            await adminAPI.createCampaign(campaignData);
            setShowCampaignForm(false);
            setCampaignData({ name: '', channel: 'facebook', start_date: new Date().toISOString().split('T')[0], budget: '', status: 'draft' });
            fetchMarketing();
        } catch (error) {
            alert("Erreur lors de l'ajout");
        }
    };

    const handleAddPromotion = async (e) => {
        e.preventDefault();
        try {
            // Set a default end date if not set
            const finalPromoData = { ...promotionData, end_date: promotionData.end_date || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] };
            await adminAPI.createPromotion(finalPromoData);
            setShowPromotionForm(false);
            setPromotionData({ name: '', code: '', type: 'percentage', value: '', start_date: new Date().toISOString().split('T')[0], end_date: '' });
            fetchMarketing();
        } catch (error) {
            alert("Erreur lors de l'ajout (Vérifiez si le code existe déjà)");
        }
    };

    const handleDeleteCampaign = async (id) => {
        if (!window.confirm("Supprimer cette campagne ?")) return;
        try {
            await adminAPI.deleteCampaign(id);
            fetchMarketing();
        } catch (error) {
            alert("Erreur lors de la suppression");
        }
    };

    const handleDeletePromotion = async (id) => {
        if (!window.confirm("Supprimer cette promotion ?")) return;
        try {
            await adminAPI.deletePromotion(id);
            fetchMarketing();
        } catch (error) {
            alert("Erreur lors de la suppression");
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500 font-serif font-bold animate-pulse">Configuration des campagnes...</div>;

    if (!data) return <div className="p-8 text-center text-red-500 font-serif font-bold">Erreur: Impossible de charger les données marketing.</div>;

    const { campaigns, promotions } = data;

    return (
        <div className="space-y-12 animate-fade-in pb-12">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-serif font-bold text-luxury-black tracking-tight">🎯 Marketing</h1>
                    <p className="text-gray-500 mt-2 uppercase tracking-[0.3em] font-bold text-[9px]">Croissance & Fidélisation</p>
                </div>
                {!showCampaignForm && (
                    <button
                        onClick={() => setShowCampaignForm(true)}
                        className="px-8 py-3 bg-luxury-black text-white hover:bg-gold-600 rounded-full font-bold uppercase text-[10px] tracking-widest transition-all shadow-xl hover:shadow-gold-500/20 active:scale-95"
                    >
                        + Nouvelle Campagne
                    </button>
                )}
            </div>

            {showCampaignForm && (
                <div className="bg-white p-8 rounded-[2rem] shadow-2xl border border-gold-100 animate-slide-up">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-serif font-bold text-luxury-black">Nouvelle Campagne</h2>
                        <button onClick={() => setShowCampaignForm(false)} className="text-gray-400 hover:text-gray-600">Fermer</button>
                    </div>
                    <form onSubmit={handleAddCampaign} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Nom de la Campagne</label>
                            <input
                                type="text" required value={campaignData.name}
                                onChange={(e) => setCampaignData({ ...campaignData, name: e.target.value })}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Canal</label>
                            <select
                                value={campaignData.channel}
                                onChange={(e) => setCampaignData({ ...campaignData, channel: e.target.value })}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                            >
                                <option value="facebook">Facebook</option>
                                <option value="instagram">Instagram</option>
                                <option value="tiktok">TikTok</option>
                                <option value="google">Google</option>
                                <option value="email">Email</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Budget (TND)</label>
                            <input
                                type="number" required value={campaignData.budget}
                                onChange={(e) => setCampaignData({ ...campaignData, budget: e.target.value })}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                            />
                        </div>
                        <div className="flex items-end">
                            <button type="submit" className="w-full bg-gold-600 text-white py-2 rounded-lg font-bold uppercase text-[10px] tracking-widest hover:bg-gold-700 transition-colors">
                                Créer Campagne
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Campaign Cards Section */}
            <div>
                <h2 className="text-xl font-serif font-bold mb-6 text-gray-800 border-l-4 border-gold-600 pl-4">Campagnes Actives</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {campaigns.map((campaign) => (
                        <div key={campaign.id} className="bg-white rounded-[2rem] shadow-xl border border-gray-50 overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
                            <div className={`h-2 bg-gradient-to-r ${campaign.channel === 'facebook' ? 'from-blue-600 to-blue-400' :
                                campaign.channel === 'instagram' ? 'from-pink-600 to-purple-500' :
                                    campaign.channel === 'tiktok' ? 'from-black to-gray-800' : 'from-gold-600 to-yellow-400'
                                }`} />
                            <div className="p-8">
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400">{campaign.channel}</span>
                                        <h3 className="text-xl font-serif font-bold text-luxury-black mt-1">{campaign.name}</h3>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-tighter ${campaign.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                                            }`}>
                                            {campaign.status}
                                        </span>
                                        <button
                                            onClick={() => handleDeleteCampaign(campaign.id)}
                                            className="text-gray-300 hover:text-red-500 transition-colors"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                                            <span>Budget Utilisé</span>
                                            <span>{Math.round((campaign.spent / campaign.budget) * 100)}%</span>
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gold-600 rounded-full transition-all duration-1000"
                                                style={{ width: `${(campaign.spent / campaign.budget) * 100}%` }}
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Stat mini label="Revenue" value={campaign.revenue_generated + ' TND'} color="text-green-600" />
                                        <Stat mini label="Conversions" value={campaign.conversions} color="text-luxury-black" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Promotions Section */}
            <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-50">
                <div className="p-10 bg-gold-600 text-white flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-serif font-bold">Codes Promo & Remises</h2>
                        <p className="text-cream-100 text-[10px] uppercase font-bold tracking-widest mt-1">Générez l'excitation chez vos clients</p>
                    </div>
                    {!showPromotionForm && (
                        <button
                            onClick={() => setShowPromotionForm(true)}
                            className="bg-luxury-black text-white px-6 py-3 rounded-full text-[10px] font-bold uppercase transition-all shadow-lg"
                        >
                            + Nouveau Code
                        </button>
                    )}
                </div>

                {showPromotionForm && (
                    <div className="p-10 border-b border-gray-100 bg-gray-50 animate-slide-down">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-serif font-bold">Nouveau Code Promo</h3>
                            <button onClick={() => setShowPromotionForm(false)} className="text-gray-400 hover:text-gray-600 text-xs uppercase font-bold">Annuler</button>
                        </div>
                        <form onSubmit={handleAddPromotion} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div>
                                <label className="block text-[9px] font-black uppercase text-gray-400 mb-2">Nom</label>
                                <input type="text" required value={promotionData.name} onChange={(e) => setPromotionData({ ...promotionData, name: e.target.value })} className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-gold-500" placeholder="ex: Soldes Été" />
                            </div>
                            <div>
                                <label className="block text-[9px] font-black uppercase text-gray-400 mb-2">Code</label>
                                <input type="text" value={promotionData.code} onChange={(e) => setPromotionData({ ...promotionData, code: e.target.value.toUpperCase() })} className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-gold-500" placeholder="ETE2024" />
                            </div>
                            <div>
                                <label className="block text-[9px] font-black uppercase text-gray-400 mb-2">Valeur (%)</label>
                                <input type="number" required value={promotionData.value} onChange={(e) => setPromotionData({ ...promotionData, value: e.target.value })} className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-gold-500" />
                            </div>
                            <div className="flex items-end">
                                <button type="submit" className="w-full bg-gold-600 text-white py-2 rounded-lg font-bold uppercase text-[10px] tracking-widest hover:bg-gold-700 transition-colors">
                                    Enregistrer
                                </button>
                            </div>
                        </form>
                    </div>
                )}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-[10px] uppercase font-black tracking-widest text-gray-400">
                            <tr>
                                <th className="px-10 py-6">Code</th>
                                <th className="px-10 py-6">Description</th>
                                <th className="px-10 py-6">Remise</th>
                                <th className="px-10 py-6 text-center">Utilisations</th>
                                <th className="px-10 py-6 text-right">Expiration</th>
                                <th className="px-10 py-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 text-sm">
                            {promotions.map((promo) => (
                                <tr key={promo.id} className="hover:bg-gold-50/30 transition-all duration-300">
                                    <td className="px-10 py-6">
                                        <code className="bg-luxury-black text-white px-4 py-2 rounded-lg font-black tracking-widest shadow-lg text-xs">{promo.code || 'Auto-Applied'}</code>
                                    </td>
                                    <td className="px-10 py-6 font-bold text-gray-800">{promo.name}</td>
                                    <td className="px-10 py-6 font-serif font-black text-gold-700 italic">
                                        {promo.type === 'percentage' ? `-${promo.value}%` : `-${promo.value} TND`}
                                    </td>
                                    <td className="px-10 py-6 text-center font-bold text-gray-500">{promo.usage_count} / {promo.usage_limit || '∞'}</td>
                                    <td className="px-10 py-6 text-right font-medium text-gray-400">
                                        {new Date(promo.end_date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                                    </td>
                                    <td className="px-10 py-6 text-right">
                                        <button
                                            onClick={() => handleDeletePromotion(promo.id)}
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

const Stat = ({ label, value, color, mini }) => (
    <div className={`${mini ? 'bg-gray-50 p-3' : 'p-6'} rounded-2xl`}>
        <p className="text-[9px] font-black uppercase tracking-widest text-gray-400">{label}</p>
        <p className={`font-serif font-black ${mini ? 'text-sm' : 'text-xl'} ${color} mt-0.5 tracking-tighter`}>{value}</p>
    </div>
);

export default AdminMarketing;
