# 💎 Maison d'Or - Bijouterie en Ligne

Application e-commerce complète pour une bijouterie de luxe, développée avec **Laravel** (backend) et **React + Vite** (frontend).

---

## 🚀 Démarrage Rapide

### Prérequis
- PHP 8.1+ avec XAMPP
- Node.js 18+
- MySQL (via XAMPP)
- Composer

### Installation

1. **Cloner le projet** (si applicable)
```bash
cd c:\xampp\htdocs\stage
```

2. **Installer les dépendances**
```bash
# Backend Laravel
composer install

# Frontend React
npm install
```

3. **Configuration**
```bash
# Copier le fichier .env (déjà fait)
# Vérifier la configuration de la base de données dans .env
DB_DATABASE=bijouteriegh
DB_USERNAME=root
DB_PASSWORD=
```

4. **Démarrer les serveurs**

**Option 1 - Script automatique (Recommandé):**
```bash
# Double-cliquez sur start.bat
```

**Option 2 - Manuel:**
```bash
# Terminal 1 - Backend Laravel
C:\xampp\php\php.exe artisan serve --port=8000

# Terminal 2 - Frontend React
npm run dev
```

5. **Accéder à l'application**
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **Admin Panel:** http://localhost:5173/admin

---

## 📦 Fonctionnalités

### 🛍️ Espace Client
- ✅ Catalogue de produits avec filtres par catégorie
- ✅ Détails des produits avec images
- ✅ Panier d'achat avec localStorage
- ✅ **Système de checkout complet** (NOUVEAU!)
  - Formulaire détaillé avec validation
  - Page de confirmation de commande
  - Checkout rapide dans le panier
- ✅ Pages About et Contact
- ✅ Design responsive et moderne
- ✅ Animations et transitions fluides

### 👨‍💼 Panel Admin
- ✅ Dashboard avec statistiques
- ✅ Gestion des produits (CRUD)
  - Création/modification/suppression
  - Upload d'images
  - Gestion des stocks
- ✅ Gestion des commandes
  - Liste des commandes
  - Détails de commande
  - Changement de statut
- ✅ Gestion des clients
- ✅ Inventaire
- ✅ Analytics
- ✅ Finance (gestion des dépenses)
- ✅ Marketing (campagnes & promotions)
- ✅ Paramètres

### 🔐 Sécurité (NOUVEAU!)
- ✅ **Configuration CORS sécurisée**
- ✅ **Rate limiting** anti-brute force
- ✅ **Backdoor admin** configurable via .env
- ✅ **Logs de sécurité** pour le backdoor
- ✅ **Configuration production** pré-configurée (.env.production)
- ✅ **Guide de déploiement** complet
- ✅ Protection des fichiers sensibles (.gitignore)

### 🔧 Backend API
- ✅ API RESTful complète
- ✅ Authentification admin
- ✅ Validation des données
- ✅ Gestion des erreurs
- ✅ Transactions de base de données

---

## 🏗️ Architecture

### Frontend (React + Vite)
```
src/
├── services/
│   ├── pages/              # Pages de l'application
│   │   ├── Home.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Checkout.jsx    ← NOUVEAU
│   │   ├── OrderConfirmation.jsx ← NOUVEAU
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── admin/          # Pages admin
│   ├── components/         # Composants réutilisables
│   │   ├── client/
│   │   │   ├── CartDrawer.jsx
│   │   │   └── Footer.jsx
│   │   └── admin/
│   ├── contexts/           # Contextes React
│   │   └── CartContext.jsx
│   └── api.js             # Configuration API
├── App.jsx                # Routes principales
└── main.jsx              # Point d'entrée
```

### Backend (Laravel)
```
app/
├── Http/Controllers/Api/
│   ├── ProductController.php
│   ├── OrderController.php    ← MODIFIÉ
│   ├── CategoryController.php
│   ├── AuthController.php
│   └── Admin/
│       ├── AdminProductController.php
│       ├── AdminOrderController.php
│       ├── AdminDashboardController.php
│       └── ...
├── Models/
│   ├── Product.php
│   ├── Order.php
│   ├── OrderItem.php
│   ├── Category.php
│   └── ...
routes/
└── api.php               # Routes API
```

---

## 🎨 Technologies

### Frontend
- **React 18** - Framework UI
- **Vite** - Build tool rapide
- **React Router** - Navigation
- **Axios** - Requêtes HTTP
- **Tailwind CSS** - Styling
- **Context API** - Gestion d'état

### Backend
- **Laravel 10** - Framework PHP
- **MySQL** - Base de données
- **Eloquent ORM** - Gestion BDD
- **Laravel Validation** - Validation des données

---

## 📱 Routes Principales

### Frontend
| Route | Description |
|-------|-------------|
| `/` | Page d'accueil |
| `/produits/:slug` | Détails d'un produit |
| `/checkout` | Page de commande ✨ |
| `/order-confirmation` | Confirmation de commande ✨ |
| `/about` | À propos |
| `/contact` | Contact |
| `/admin` | Panel admin (protégé) |

### API Backend
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/v1/products` | Liste des produits |
| GET | `/api/v1/products/{slug}` | Détails d'un produit |
| GET | `/api/v1/categories` | Liste des catégories |
| POST | `/api/v1/orders` | Créer une commande ✨ |
| POST | `/api/v1/login` | Connexion admin |
| GET | `/api/v1/admin/*` | Routes admin (protégées) |

---

## 🔐 Authentification

### Admin
- **Route de connexion:** `/login`
- **Credentials par défaut:** (à configurer dans la base de données)
- **Token:** Stocké dans localStorage
- **Protection:** Middleware sur les routes admin

---

## 💾 Base de Données

### Tables Principales
- `products` - Produits de la bijouterie
- `categories` - Catégories de produits
- `orders` - Commandes clients
- `order_items` - Articles de commande
- `expenses` - Dépenses (finance)
- `marketing_campaigns` - Campagnes marketing
- `promotions` - Promotions actives
- `analytics_daily` - Statistiques journalières

---

## 🎯 Nouveautés - Système de Checkout

### Ce qui a été ajouté:
1. ✅ **Page Checkout complète** avec formulaire détaillé
2. ✅ **Page de Confirmation** avec numéro de commande
3. ✅ **Validation complète** frontend et backend
4. ✅ **Deux options de commande:**
   - Checkout complet (formulaire détaillé)
   - Checkout rapide (dans le panier)
5. ✅ **Backend compatible** avec les deux formats
6. ✅ **Design moderne** et responsive

### Documentation:
- 📖 **Guide complet:** `CHECKOUT_DOCUMENTATION.md`
- 🚀 **Guide rapide:** `CHECKOUT_GUIDE.md`
- 🔒 **Sécurité:** `AMELIORATIONS_SECURITE.md` (NOUVEAU!)
- 🚀 **Déploiement:** `DEPLOIEMENT_PRODUCTION.md` (NOUVEAU!)

---

## 🛠️ Développement

### Commandes Utiles

```bash
# Backend Laravel
php artisan serve              # Démarrer le serveur
php artisan migrate           # Exécuter les migrations
php artisan db:seed          # Peupler la base de données
php artisan route:list       # Lister les routes

# Frontend React
npm run dev                  # Mode développement
npm run build               # Build production
npm run preview             # Prévisualiser le build
```

### Structure des Commits
```
feat: Nouvelle fonctionnalité
fix: Correction de bug
docs: Documentation
style: Formatage
refactor: Refactoring
test: Tests
```

---

## 📊 Statut du Projet

### Complété ✅
- [x] Frontend client avec catalogue
- [x] Panier d'achat fonctionnel
- [x] **Système de checkout complet**
- [x] Panel admin complet
- [x] API RESTful
- [x] Gestion des produits
- [x] Gestion des commandes
- [x] Analytics et statistiques
- [x] Finance et marketing

### En Cours / À Faire 🚧
- [ ] Intégration paiement (Stripe/PayPal)
- [ ] Envoi d'emails de confirmation
- [ ] Système de suivi de commande
- [ ] Gestion des stocks automatique
- [ ] Espace client avec historique
- [ ] Génération de factures PDF
- [ ] Tests automatisés
- [ ] Déploiement production

---

## 🐛 Dépannage

### Le serveur ne démarre pas
```bash
# Vérifier que les ports sont libres
netstat -ano | findstr :8000
netstat -ano | findstr :5173
```

### Erreur de base de données
```bash
# Vérifier que MySQL est démarré dans XAMPP
# Vérifier les credentials dans .env
```

### Erreur npm
```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install
```

---

## 📞 Support

Pour toute question:
1. Consultez la documentation dans `/docs`
2. Vérifiez les logs Laravel: `storage/logs/laravel.log`
3. Console navigateur (F12) pour les erreurs frontend

---

## 📄 Licence

Projet privé - Maison d'Or © 2026

---

## 👥 Crédits

Développé avec ❤️ pour **Maison d'Or**

**Technologies:**
- Laravel Framework
- React + Vite
- Tailwind CSS
- MySQL

---

## 🎉 Changelog

### Version 1.1.0 (Janvier 2026)
- ✨ Ajout du système de checkout complet
- ✨ Page de confirmation de commande
- ✨ Amélioration du panier avec deux options de commande
- 🔧 Backend compatible avec plusieurs formats de données
- 📝 Documentation complète du checkout

### Version 1.0.0
- 🎉 Version initiale
- ✅ Frontend client
- ✅ Panel admin
- ✅ API RESTful
- ✅ Gestion produits et commandes

---

**Bon développement! 💎✨**
