import React from 'react';
import { categoryAPI } from '../../api';

const CategoryFilter = ({ selectedCategory, onSelectCategory }) => {
    const [categories, setCategories] = React.useState([{ id: null, name: 'Tous' }]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await categoryAPI.getAll();
                if (response.data.success) {
                    setCategories([{ id: null, name: 'Tous' }, ...response.data.data]);
                }
            } catch (error) {
                console.error('Erreur chargement catégories:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCategories();
    }, []);

    if (loading) return <div className="h-10"></div>;

    return (
        <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category) => (
                <button
                    key={category.id || 'all'}
                    onClick={() => onSelectCategory(category.id)}
                    className={`px-6 py-2 rounded-full font-medium transition-all ${selectedCategory === category.id
                        ? 'bg-gold-600 text-white shadow-lg scale-105'
                        : 'bg-white text-gray-600 hover:bg-gold-50 hover:text-gold-700'
                        }`}
                >
                    {category.name}
                </button>
            ))}
        </div>
    );
};

export default CategoryFilter;
