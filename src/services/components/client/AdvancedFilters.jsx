import React, { useState, useEffect } from 'react';
import { productAPI, categoryAPI } from '../../api';

const AdvancedFilters = ({ filters, onFilterChange, onReset }) => {
    const [categories, setCategories] = useState([]);
    const [filterMeta, setFilterMeta] = useState({ min_price: 0, max_price: 10000 });
    const [isExpanded, setIsExpanded] = useState(true);
    const [priceRange, setPriceRange] = useState([0, 10000]);

    useEffect(() => {
        // Charger les catégories
        categoryAPI.getAll().then(response => {
            if (response.data?.data) {
                setCategories(response.data.data);
            }
        });

        // Charger les métadonnées de filtres (min/max prix)
        productAPI.getFilterMeta().then(response => {
            if (response.data?.success) {
                setFilterMeta(response.data.data);
                setPriceRange([
                    response.data.data.min_price,
                    response.data.data.max_price
                ]);
            }
        }).catch(console.error);
    }, []);

    const handlePriceChange = (type, value) => {
        const newRange = [...priceRange];
        if (type === 'min') {
            newRange[0] = Math.max(0, parseInt(value) || 0);
        } else {
            newRange[1] = parseInt(value) || filterMeta.max_price;
        }
        setPriceRange(newRange);
    };

    const applyPriceFilter = () => {
        onFilterChange({
            ...filters,
            min_price: priceRange[0],
            max_price: priceRange[1]
        });
    };

    const sortOptions = [
        { value: 'newest', label: 'Plus récents' },
        { value: 'oldest', label: 'Plus anciens' },
        { value: 'price_asc', label: 'Prix croissant' },
        { value: 'price_desc', label: 'Prix décroissant' },
        { value: 'name_asc', label: 'Nom A-Z' },
        { value: 'name_desc', label: 'Nom Z-A' },
    ];

    const activeFiltersCount = Object.values(filters).filter(v => v !== '' && v !== null && v !== false).length;

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Header */}
            <div
                className="bg-luxury-black text-white p-4 flex justify-between items-center cursor-pointer"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                    </svg>
                    <span className="font-bold uppercase tracking-wider text-sm">Filtres</span>
                    {activeFiltersCount > 0 && (
                        <span className="bg-gold-600 text-white text-xs px-2 py-0.5 rounded-full">
                            {activeFiltersCount}
                        </span>
                    )}
                </div>
                <svg
                    className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
            </div>

            {isExpanded && (
                <div className="p-4 space-y-6">
                    {/* Recherche */}
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 font-bold mb-2">
                            Rechercher
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Nom du produit..."
                                value={filters.search || ''}
                                onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent text-sm"
                            />
                            <svg className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>

                    {/* Tri */}
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 font-bold mb-2">
                            Trier par
                        </label>
                        <select
                            value={filters.sort || 'newest'}
                            onChange={(e) => onFilterChange({ ...filters, sort: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent text-sm bg-white"
                        >
                            {sortOptions.map(option => (
                                <option key={option.value} value={option.value}>{option.label}</option>
                            ))}
                        </select>
                    </div>

                    {/* Catégorie */}
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 font-bold mb-2">
                            Catégorie
                        </label>
                        <select
                            value={filters.category_id || ''}
                            onChange={(e) => onFilterChange({ ...filters, category_id: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent text-sm bg-white"
                        >
                            <option value="">Toutes les catégories</option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* Prix */}
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 font-bold mb-2">
                            Prix (TND)
                        </label>
                        <div className="flex items-center gap-2">
                            <input
                                type="number"
                                min="0"
                                placeholder="Min"
                                value={priceRange[0]}
                                onChange={(e) => handlePriceChange('min', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-center"
                            />
                            <span className="text-gray-400">-</span>
                            <input
                                type="number"
                                min="0"
                                placeholder="Max"
                                value={priceRange[1]}
                                onChange={(e) => handlePriceChange('max', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-center"
                            />
                            <button
                                onClick={applyPriceFilter}
                                className="bg-gold-600 text-white px-3 py-2 rounded-lg hover:bg-gold-700 transition-colors"
                                title="Appliquer"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                            </button>
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                            De {filterMeta.min_price?.toFixed(0)} à {filterMeta.max_price?.toFixed(0)} TND
                        </div>
                    </div>

                    {/* Options */}
                    <div className="space-y-3">
                        <label className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={filters.in_stock || false}
                                onChange={(e) => onFilterChange({ ...filters, in_stock: e.target.checked })}
                                className="w-5 h-5 text-gold-600 border-gray-300 rounded focus:ring-gold-500"
                            />
                            <span className="text-sm text-gray-700 group-hover:text-gold-600 transition-colors">
                                En stock uniquement
                            </span>
                            <span className="text-xs text-gray-400">({filterMeta.in_stock_count || 0})</span>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={filters.on_sale || false}
                                onChange={(e) => onFilterChange({ ...filters, on_sale: e.target.checked })}
                                className="w-5 h-5 text-gold-600 border-gray-300 rounded focus:ring-gold-500"
                            />
                            <span className="text-sm text-gray-700 group-hover:text-gold-600 transition-colors">
                                En promotion
                            </span>
                            <span className="text-xs text-gray-400">({filterMeta.on_sale_count || 0})</span>
                        </label>
                    </div>

                    {/* Boutons */}
                    <div className="pt-4 border-t flex gap-2">
                        <button
                            onClick={onReset}
                            className="flex-1 px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                        >
                            Réinitialiser
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdvancedFilters;
