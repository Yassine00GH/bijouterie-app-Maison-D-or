import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

// Intercepteur pour gérer les tokens d'authentification (Admin et Client)
api.interceptors.request.use((config) => {
    // Si la route commence par /admin, on utilise le token admin
    if (config.url.startsWith('/admin')) {
        const adminToken = localStorage.getItem('admin_token');
        if (adminToken) {
            config.headers.Authorization = `Bearer ${adminToken}`;
        }
    } else {
        // Sinon, on utilise le token client (customer_token)
        const customerToken = localStorage.getItem('customer_token');
        if (customerToken) {
            config.headers.Authorization = `Bearer ${customerToken}`;
        }
    }
    return config;
});

// Intercepteur pour gérer les réponses et les erreurs globales (ex: token expiré)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            // Si l'erreur vient d'une route admin
            if (error.config.url.startsWith('/admin')) {
                console.warn("Session admin expirée ou invalide. Déconnexion...");
                localStorage.removeItem('admin_token');
                // Redirection vers login seulement si on n'y est pas déjà pour éviter les boucles
                if (!window.location.pathname.includes('/login')) {
                    window.location.href = '/login';
                }
            }
        }
        return Promise.reject(error);
    }
);

export const productAPI = {
    getAll: (params) => api.get('/products', { params }),
    getBySlug: (slug) => api.get(`/products/${slug}`),
    getById: (id) => api.get(`/products/${id}`),
    search: (query) => api.get('/products/search', { params: { q: query } }),
    getByCategory: (categorySlug) => api.get(`/products/category/${categorySlug}`),
    getFilterMeta: () => api.get('/products/filter-meta'),
    getReviews: (productId) => api.get(`/products/${productId}/reviews`)
};

export const reviewAPI = {
    store: (data) => api.post('/reviews', data)
};

export const adminAPI = {
    getProducts: (params) => api.get('/admin/products', { params }),
    getProduct: (id) => api.get(`/admin/products/${id}`),
    createProduct: (data) => api.post('/admin/products', data),
    updateProduct: (id, data) => api.put(`/admin/products/${id}`, data),
    uploadImage: (formData) => api.post('/admin/products/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    }),
    deleteProduct: (id) => api.delete(`/admin/products/${id}`),
    updateStock: (id, quantity) => api.post(`/admin/products/${id}/stock`, { stock_quantity: quantity }),

    // Orders
    getOrders: (params) => api.get('/admin/orders', { params }),
    getOrder: (id) => api.get(`/admin/orders/${id}`),
    updateOrderStatus: (id, status) => api.put(`/admin/orders/${id}/status`, { status }),
    deleteOrder: (id) => api.delete(`/admin/orders/${id}`),

    // Dashboard
    getDashboardStats: () => api.get('/admin/dashboard/stats'),

    // Customers
    getCustomers: () => api.get('/admin/customers'),
    getCustomer: (email) => api.get(`/admin/customers/${encodeURIComponent(email)}`),

    // New Sections
    getInventory: () => api.get('/admin/inventory'),
    getAnalytics: () => api.get('/admin/analytics'),

    getFinance: () => api.get('/admin/finance'),
    createExpense: (data) => api.post('/admin/finance', data),
    deleteExpense: (id) => api.delete(`/admin/finance/${id}`),

    getMarketing: () => api.get('/admin/marketing'),
    createCampaign: (data) => api.post('/admin/marketing/campaigns', data),
    deleteCampaign: (id) => api.delete(`/admin/marketing/campaigns/${id}`),
    createPromotion: (data) => api.post('/admin/marketing/promotions', data),
    deletePromotion: (id) => api.delete(`/admin/marketing/promotions/${id}`)
};

export const authAPI = {
    login: (credentials) => api.post('/login', credentials),
    logout: () => {
        localStorage.removeItem('admin_token');
        window.location.href = '/login';
    },
    isAuthenticated: () => !!localStorage.getItem('admin_token')
};

export const cartAPI = {
    addItem: (sessionId, productId, quantity) =>
        api.post('/cart', { session_id: sessionId, product_id: productId, quantity }),
    getCart: (sessionId) => api.get(`/cart/${sessionId}`),
    removeItem: (sessionId, itemId) => api.delete(`/cart/${sessionId}/items/${itemId}`)
};


export const categoryAPI = {
    getAll: () => api.get('/categories')
};

export const orderAPI = {
    create: (data) => api.post('/orders', data)
};

export default api;
