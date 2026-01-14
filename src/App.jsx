import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import Home from './services/pages/Home';
import ProductDetail from './services/pages/ProductDetail';
import Login from './services/pages/admin/Login'; // Admin Login
import AdminLayout from './services/components/admin/AdminLayout';
import Dashboard from './services/pages/admin/Dashboard';
import AdminProducts from './services/pages/admin/AdminProducts';
import AdminOrders from './services/pages/admin/AdminOrders';
import AdminCustomers from './services/pages/admin/AdminCustomers';
import AdminInventory from './services/pages/admin/AdminInventory';
import AdminAnalytics from './services/pages/admin/AdminAnalytics';
import AdminFinance from './services/pages/admin/AdminFinance';
import AdminMarketing from './services/pages/admin/AdminMarketing';
import AdminSettings from './services/pages/admin/AdminSettings';
import EditProduct from './services/pages/admin/EditProduct';
import About from './services/pages/About';
import Contact from './services/pages/Contact';
import Checkout from './services/pages/Checkout';
import OrderConfirmation from './services/pages/OrderConfirmation';
import ClientLogin from './services/pages/client/Login';
import Register from './services/pages/client/Register';
import ClientDashboard from './services/pages/client/Dashboard';
import { authAPI, categoryAPI } from './services/api';
import { CartProvider, useCart } from './services/contexts/CartContext';
import { AuthProvider, useAuth } from './services/contexts/AuthContext';
import { WishlistProvider, useWishlist } from './services/contexts/WishlistContext';
import CartDrawer from './services/components/client/CartDrawer';
import Footer from './services/components/client/Footer';
import WishlistPage from './services/pages/client/Wishlist';

// Protected Route Component for Admin
const RequireAdminAuth = ({ children }) => {
    const location = useLocation();

    // Use current auth logic for admin (authAPI based on localStorage token)
    // We can update this later to use AuthContext if admin also uses Sanctum properly
    if (!authAPI.isAuthenticated()) {
        return <Navigate to="/admin/login" state={{ from: location }} replace />;
    }

    return children;
};

// Protected Route for Customer
const RequireCustomerAuth = ({ children }) => {
    const { user, isLoading } = useAuth();
    const location = useLocation();

    if (isLoading) return null; // Or a loading spinner

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
};

function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <WishlistProvider>
                    <Router future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
                        <div className="min-h-screen flex flex-col font-sans">
                            <CartDrawer />
                            <Routes>
                                {/* Public Routes */}
                                <Route path="/" element={
                                    <>
                                        <PublicNav />
                                        <Home />
                                        <Footer />
                                    </>
                                } />
                                <Route path="/about" element={
                                    <>
                                        <PublicNav />
                                        <About />
                                        <Footer />
                                    </>
                                } />
                                <Route path="/contact" element={
                                    <>
                                        <PublicNav />
                                        <Contact />
                                        <Footer />
                                    </>
                                } />

                                <Route path="/produits/:slug" element={
                                    <>
                                        <PublicNav />
                                        <ProductDetail />
                                        <Footer />
                                    </>
                                } />

                                <Route path="/checkout" element={
                                    <>
                                        <PublicNav />
                                        <Checkout />
                                        <Footer />
                                    </>
                                } />

                                <Route path="/order-confirmation" element={
                                    <>
                                        <PublicNav />
                                        <OrderConfirmation />
                                        <Footer />
                                    </>
                                } />

                                {/* Client Auth Routes */}
                                <Route path="/login" element={
                                    <>
                                        <PublicNav />
                                        <ClientLogin />
                                        <Footer />
                                    </>
                                } />

                                <Route path="/register" element={
                                    <>
                                        <PublicNav />
                                        <Register />
                                        <Footer />
                                    </>
                                } />

                                <Route path="/mon-compte" element={
                                    <RequireCustomerAuth>
                                        <PublicNav />
                                        <ClientDashboard />
                                        <Footer />
                                    </RequireCustomerAuth>
                                } />

                                <Route path="/favoris" element={
                                    <>
                                        <PublicNav />
                                        <WishlistPage />
                                        <Footer />
                                    </>
                                } />

                                <Route path="/dashboard" element={<Navigate to="/mon-compte" replace />} />

                                {/* Admin Auth Route */}
                                <Route path="/admin/login" element={<Login />} />

                                {/* Admin Routes */}
                                <Route path="/admin" element={
                                    <RequireAdminAuth>
                                        <AdminLayout />
                                    </RequireAdminAuth>
                                }>
                                    <Route index element={<Navigate to="/admin/dashboard" replace />} />
                                    <Route path="dashboard" element={<Dashboard />} />
                                    <Route path="products" element={<AdminProducts />} />
                                    <Route path="products/new" element={<EditProduct />} />
                                    <Route path="products/edit/:id" element={<EditProduct />} />
                                    <Route path="orders" element={<AdminOrders />} />
                                    <Route path="customers" element={<AdminCustomers />} />
                                    <Route path="inventory" element={<AdminInventory />} />
                                    <Route path="analytics" element={<AdminAnalytics />} />
                                    <Route path="finance" element={<AdminFinance />} />
                                    <Route path="marketing" element={<AdminMarketing />} />
                                    <Route path="settings" element={<AdminSettings />} />
                                </Route>

                                {/* Fallback */}
                                <Route path="*" element={<Navigate to="/" replace />} />
                            </Routes>
                        </div>
                    </Router>
                </WishlistProvider>
            </CartProvider>
        </AuthProvider>
    );
}

const PublicNav = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [categories, setCategories] = React.useState([]);
    const { user } = useAuth(); // Get user from context
    const { wishlistCount } = useWishlist();

    React.useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await categoryAPI.getAll();
                if (response.data && response.data.data) {
                    setCategories(response.data.data);
                }
            } catch (error) {
                console.error("Failed to fetch categories:", error);
            }
        };

        fetchCategories();
    }, []);

    return (
        <nav className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 transition-all duration-300">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-serif font-bold text-luxury-black tracking-tight hover:text-gold-600 transition-colors">
                    <span className="text-gold-600">M</span>aison <span className="text-gold-600">d'O</span>r
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    <Link to="/" className="text-gray-600 hover:text-gold-600 font-medium transition-colors text-sm uppercase tracking-wider">Accueil</Link>

                    {/* Dropdown Catégories */}
                    <div className="group relative">
                        <button className="text-gray-600 group-hover:text-gold-600 font-medium transition-colors text-sm uppercase tracking-wider flex items-center gap-1">
                            Collections
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                        </button>
                        <div className="absolute top-full left-0 w-48 bg-white shadow-xl rounded-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 border border-gray-100">
                            {categories.length > 0 ? (
                                categories.map((category) => (
                                    <Link
                                        key={category.id}
                                        to={`/?category=${category.id}`}
                                        className="block px-4 py-2 text-gray-600 hover:bg-gold-50 hover:text-gold-600 transition-colors"
                                    >
                                        {category.name}
                                    </Link>
                                ))
                            ) : (
                                <span className="block px-4 py-2 text-gray-400 text-sm">Chargement...</span>
                            )}
                        </div>
                    </div>

                    <Link to="/about" className="text-gray-600 hover:text-gold-600 font-medium transition-colors text-sm uppercase tracking-wider">À Propos</Link>
                    <Link to="/contact" className="text-gray-600 hover:text-gold-600 font-medium transition-colors text-sm uppercase tracking-wider">Contact</Link>
                </div>

                <div className="flex items-center space-x-4">
                    {/* Account User Link */}
                    {user ? (
                        <Link
                            to="/mon-compte"
                            className="hidden md:flex items-center gap-1 text-gray-600 hover:text-gold-600 font-medium transition-colors text-sm uppercase tracking-wider"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            {user.name.split(' ')[0]}
                        </Link>
                    ) : (
                        <Link
                            to="/login"
                            className="hidden md:flex items-center gap-1 text-gray-600 hover:text-gold-600 font-medium transition-colors text-sm uppercase tracking-wider"
                        >
                            Connexion
                        </Link>
                    )}

                    {/* Wishlist Button */}
                    <Link
                        to="/favoris"
                        className="relative p-2 text-luxury-black hover:text-red-500 transition-colors"
                        title="Mes Favoris"
                    >
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        {wishlistCount > 0 && (
                            <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    <CartButton />

                    {/* Admin Link (Only visible if admin? Or keep hidden/footer link) */}
                    {/* Let's keep it but maybe less prominent or check role */}
                    {(!user || user.role === 'admin') && (
                        <Link
                            to="/admin"
                            className="hidden md:block px-5 py-2 rounded-full border border-gold-600 text-gold-600 hover:bg-gold-600 hover:text-white transition-all duration-300 text-sm font-bold uppercase tracking-widest"
                        >
                            Admin
                        </Link>
                    )}

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-600"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-4 animate-fade-in">
                    <Link to="/" className="block text-gray-600 font-medium">Accueil</Link>
                    <div className="py-2 border-y border-gray-50">
                        <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Collections</p>
                        {categories.length > 0 ? (
                            categories.map((category) => (
                                <Link
                                    key={category.id}
                                    to={`/?category=${category.id}`}
                                    className="block py-1 pl-4 text-gray-600"
                                >
                                    {category.name}
                                </Link>
                            ))
                        ) : (
                            <span className="block py-1 pl-4 text-gray-400 text-sm">Chargement...</span>
                        )}
                    </div>
                    <Link to="/about" className="block text-gray-600 font-medium">À Propos</Link>
                    <Link to="/contact" className="block text-gray-600 font-medium">Contact</Link>

                    {user ? (
                        <Link to="/mon-compte" className="block text-gold-600 font-medium">Mon Compte ({user.name})</Link>
                    ) : (
                        <Link to="/login" className="block text-gray-600 font-medium">Connexion</Link>
                    )}

                    <Link to="/admin" className="block text-gray-400 text-sm mt-4">Accès Admin</Link>
                </div>
            )}
        </nav>
    );
};

const CartButton = () => {
    const { setIsCartOpen, cartCount } = useCart();
    return (
        <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-luxury-black hover:text-gold-600 transition-colors group"
        >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-gold-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white group-hover:scale-110 transition-transform">
                    {cartCount}
                </span>
            )}
        </button>
    );
};

export default App;
