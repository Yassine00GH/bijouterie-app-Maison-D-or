import React, { useState, useEffect } from 'react';
import { adminAPI, categoryAPI } from '../../../api';

const ProductForm = ({ onSuccess, existingProduct = null }) => {
    const [formData, setFormData] = useState({
        category_id: existingProduct?.category_id || '',
        name: existingProduct?.name || '',
        description: existingProduct?.description || '',
        price: existingProduct?.price || '',
        discount_price: existingProduct?.discount_price || '',
        weight_grams: existingProduct?.weight_grams || '',
        carats: existingProduct?.carats || '',
        material: existingProduct?.material || 'or_18k',
        stock_quantity: existingProduct?.stock_quantity || 0,
        image_url: existingProduct?.image_url || '',
        is_featured: !!(existingProduct?.is_featured),
        is_active: existingProduct?.is_active !== undefined ? !!existingProduct.is_active : true
    });

    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [categories, setCategories] = useState([]);

    // Synchroniser le formulaire quand le produit chargé change (important pour l'édition)
    useEffect(() => {
        if (existingProduct) {
            setFormData({
                category_id: existingProduct.category_id || '',
                name: existingProduct.name || '',
                description: existingProduct.description || '',
                price: existingProduct.price || '',
                discount_price: existingProduct.discount_price || '',
                weight_grams: existingProduct.weight_grams || '',
                carats: existingProduct.carats || '',
                material: existingProduct.material || 'or_18k',
                stock_quantity: existingProduct.stock_quantity || 0,
                image_url: existingProduct.image_url || '',
                is_featured: !!existingProduct.is_featured,
                is_active: existingProduct.is_active !== undefined ? !!existingProduct.is_active : true
            });
        }
    }, [existingProduct]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await categoryAPI.getAll();
                setCategories(response.data.data || []);
            } catch (error) {
                console.error('Erreur lors du chargement des catégories', error);
            }
        };
        fetchCategories();
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        console.log(`Changement: ${name}, Type: ${type}, Checked: ${checked}, Value: ${value}`);

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? !!checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setErrors({});

        try {
            const response = existingProduct
                ? await adminAPI.updateProduct(existingProduct.id, formData)
                : await adminAPI.createProduct(formData);

            onSuccess(response.data.data);

            // Réinitialiser le formulaire si création
            if (!existingProduct) {
                setFormData({
                    category_id: '',
                    name: '',
                    description: '',
                    price: '',
                    discount_price: '',
                    weight_grams: '',
                    carats: '',
                    material: 'or_18k',
                    stock_quantity: 0,
                    image_url: '',
                    is_featured: false,
                    is_active: true
                });
            }
        } catch (error) {
            console.error("Submission error:", error);
            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors);
            } else if (error.response?.data?.error) {
                alert('Erreur serveur: ' + error.response.data.error);
            } else {
                alert('Une erreur est survenue. Vérifiez que le serveur API est bien démarré (start.bat).');
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8 space-y-6">
            <h2 className="text-2xl font-bold text-luxury-black mb-6">
                {existingProduct ? 'Modifier le produit' : 'Ajouter un produit'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Catégorie */}
                <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Catégorie *
                    </label>
                    <select
                        name="category_id"
                        value={formData.category_id}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                        required
                    >
                        <option value="">Sélectionner une catégorie</option>
                        {categories.map(category => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                    {errors.category_id && <p className="text-red-500 text-sm mt-1">{errors.category_id[0]}</p>}
                </div>

                {/* Nom */}
                <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Nom du produit *
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                        required
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name[0]}</p>}
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Description
                    </label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500"
                    />
                    {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description[0]}</p>}
                </div>

                {/* Prix */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Prix (TND) *
                    </label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        step="0.01"
                        min="0"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500"
                        required
                    />
                    {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price[0]}</p>}
                </div>

                {/* Prix réduit */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Prix réduit (TND)
                    </label>
                    <input
                        type="number"
                        name="discount_price"
                        value={formData.discount_price}
                        onChange={handleChange}
                        step="0.01"
                        min="0"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500"
                    />
                    {errors.discount_price && <p className="text-red-500 text-sm mt-1">{errors.discount_price[0]}</p>}
                </div>

                {/* Poids */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Poids (grammes) *
                    </label>
                    <input
                        type="number"
                        name="weight_grams"
                        value={formData.weight_grams}
                        onChange={handleChange}
                        step="0.01"
                        min="0.01"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500"
                        required
                    />
                    {errors.weight_grams && <p className="text-red-500 text-sm mt-1">{errors.weight_grams[0]}</p>}
                </div>

                {/* Carats */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Carats
                    </label>
                    <input
                        type="number"
                        name="carats"
                        value={formData.carats}
                        onChange={handleChange}
                        step="0.01"
                        min="0"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500"
                    />
                    {errors.carats && <p className="text-red-500 text-sm mt-1">{errors.carats[0]}</p>}
                </div>

                {/* Matière */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Matière *
                    </label>
                    <select
                        name="material"
                        value={formData.material}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500"
                        required
                    >
                        <option value="or_18k">Or 18K</option>
                        <option value="or_14k">Or 14K</option>
                        <option value="or_blanc">Or Blanc</option>
                        <option value="argent_925">Argent 925</option>
                        <option value="platine">Platine</option>
                    </select>
                    {errors.material && <p className="text-red-500 text-sm mt-1">{errors.material[0]}</p>}
                </div>

                {/* Stock */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Quantité en stock *
                    </label>
                    <input
                        type="number"
                        name="stock_quantity"
                        value={formData.stock_quantity}
                        onChange={handleChange}
                        min="0"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500"
                        required
                    />
                    {errors.stock_quantity && <p className="text-red-500 text-sm mt-1">{errors.stock_quantity[0]}</p>}
                </div>

                {/* Image Upload */}
                <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Image du produit *
                    </label>
                    <div className="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                        {formData.image_url ? (
                            <div className="relative w-full h-48 mb-4 overflow-hidden rounded-lg shadow-sm">
                                <img
                                    src={formData.image_url.startsWith('http') ? formData.image_url : `${import.meta.env.VITE_API_URL?.replace('/api/v1', '') || 'http://localhost:8000'}${formData.image_url}`}
                                    alt="Aperçu"
                                    className="w-full h-full object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, image_url: '' }))}
                                    className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 shadow-md"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </div>
                        ) : (
                            <label className="flex flex-col items-center cursor-pointer w-full py-6">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span className="text-gray-600 font-medium">Cliquer pour télécharger une image</span>
                                <span className="text-gray-400 text-xs mt-1">PNG, JPG, WebP jusqu'à 2Mo</span>
                                <input
                                    type="file"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={async (e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                            const uploadFormData = new FormData();
                                            uploadFormData.append('image', file);
                                            try {
                                                const response = await adminAPI.uploadImage(uploadFormData);
                                                if (response.data.success) {
                                                    setFormData(prev => ({ ...prev, image_url: response.data.image_url }));
                                                }
                                            } catch (err) {
                                                console.error("Upload error:", err);
                                                alert("Erreur lors du téléchargement de l'image");
                                            }
                                        }
                                    }}
                                />
                            </label>
                        )}
                    </div>
                    {errors.image_url && <p className="text-red-500 text-sm mt-1">{errors.image_url[0]}</p>}
                </div>

                {/* Checkboxes */}
                <div className="flex items-center gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            name="is_featured"
                            checked={formData.is_featured}
                            onChange={handleChange}
                            className="w-5 h-5 text-gold-600 rounded focus:ring-2 focus:ring-gold-500"
                        />
                        <span className="text-sm font-medium text-gray-700">Produit vedette</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            name="is_active"
                            checked={formData.is_active}
                            onChange={handleChange}
                            className="w-5 h-5 text-gold-600 rounded focus:ring-2 focus:ring-gold-500"
                        />
                        <span className="text-sm font-medium text-gray-700">Actif</span>
                    </label>
                </div>
            </div>

            {/* Bouton de soumission */}
            <div className="pt-6 border-t">
                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-gradient-to-r from-gold-600 to-gold-700 text-white py-4 rounded-lg font-semibold hover:from-gold-700 hover:to-gold-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {submitting ? 'Enregistrement...' : (existingProduct ? 'Mettre à jour' : 'Créer le produit')}
                </button>
            </div>
        </form>
    );
};

export default ProductForm;
