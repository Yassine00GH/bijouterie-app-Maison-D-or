import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductForm from '../../components/client/admin/ProductForm';
import { productAPI, adminAPI } from '../../api';

const EditProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) {
            setLoading(false);
            return;
        }

        const fetchProduct = async () => {
            try {
                const response = await adminAPI.getProduct(id);
                setProduct(response.data.data);
            } catch (error) {
                console.error("Impossible de charger le produit", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <div>Chargement...</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-800">
                    {id ? 'Modifier le Produit' : 'Nouveau Produit'}
                </h1>
                <button
                    onClick={() => navigate('/admin/products')}
                    className="text-gray-600 hover:text-gray-900"
                >
                    &larr; Retour à la liste
                </button>
            </div>
            <ProductForm
                existingProduct={product}
                onSuccess={() => navigate('/admin/products')}
            />
        </div>
    );
};

export default EditProduct;
