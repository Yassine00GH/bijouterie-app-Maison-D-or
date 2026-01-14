import React from 'react';

const SearchBar = ({ onSearch }) => {
    return (
        <div className="relative max-w-xl mx-auto">
            <input
                type="text"
                placeholder="Rechercher un bijou..."
                onChange={(e) => onSearch(e.target.value)}
                className="w-full px-6 py-4 rounded-full bg-white/95 text-gray-800 placeholder-gray-500 shadow-xl focus:ring-4 focus:ring-gold-500/20 focus:outline-none"
            />
            <button className="absolute right-2 top-2 p-2 bg-gold-600 rounded-full text-white hover:bg-gold-700 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            </button>
        </div>
    );
};

export default SearchBar;
