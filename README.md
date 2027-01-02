# BLOK ROYAL

Application web de e-commerce pour **BLOK ROYAL**, une marque sénégalaise de streetwear portée par les valeurs d'ambition, d'identité, d'audace et de fierté africaine.

Le projet propose une boutique responsive, un panier persistant, une commande via WhatsApp et un espace d'administration connecté à Supabase.

## Fonctionnalités

### Boutique publique

- Page d'accueil avec présentation de la marque
- Catalogue de produits chargé depuis Supabase
- Filtrage par catégorie : T-shirts, Hoodies, Sweats et Accessoires
- Sélection de la taille disponible
- Panier sauvegardé dans `localStorage`
- Gestion des quantités et suppression des articles
- Récapitulatif de commande formaté en FCFA
- Passage de commande via WhatsApp
- Pages La marque, Lookbook et Contact
- Formulaire de contact préparant un message WhatsApp

### Administration

- Connexion administrateur par e-mail et mot de passe
- Protection des routes réservées aux administrateurs
- Vérification du rôle `admin` dans la table `profiles`
- Tableau de bord administrateur
- Ajout, modification, activation et suppression de produits
- Téléversement des images dans Supabase Storage
- Gestion du stock par taille : XS, S, M, L, XL et XXL

## Technologies

- React 19
- Vite 8
- React Router DOM 7
- Supabase : Auth, Database et Storage
- Lucide React
- CSS personnalisé
- ESLint

## Structure du projet

```text
src/
├── components/          # En-tête, pied de page, panier, cartes et grilles
├── data/                # Données de démonstration
├── lib/                 # Initialisation du client Supabase
├── pages/               # Pages publiques et administration
│   └── admin/           # Connexion, tableau de bord et gestion produits
├── services/            # Services d'authentification et de produits
├── App.jsx              # Routes, état global et gestion du panier
└── main.jsx             # Point d'entrée React
```

## Prérequis

- Node.js récent avec prise en charge de Vite
- npm
- Un projet Supabase

## Installation

1. Installer les dépendances :

```bash
npm install
```

2. Créer un fichier `.env.local` à la racine du projet :

```env
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_publique_supabase
```

3. Ajouter les tables, les politiques d'accès et le bucket décrits ci-dessous dans Supabase.

4. Lancer le serveur de développement :

```bash
npm run dev
```

L'application est généralement accessible sur l'adresse affichée par Vite, notamment `http://localhost:5173`.

## Configuration Supabase

### Tables attendues

#### `products`

Le formulaire d'administration utilise les colonnes suivantes :

| Colonne | Type recommandé | Description |
|---|---|---|
| `id` | UUID | Identifiant unique |
| `name` | text | Nom du produit |
| `description` | text | Description |
| `price` | integer / numeric | Prix en FCFA |
| `category` | text | T-shirts, Hoodies, Sweats ou Accessoires |
| `image_url` | text | URL publique de l'image |
| `is_active` | boolean | Visibilité dans la boutique |
| `created_at` | timestamptz | Date de création |

#### `product_variants`

| Colonne | Type recommandé | Description |
|---|---|---|
| `id` | UUID | Identifiant unique |
| `product_id` | UUID | Référence vers `products.id` |
| `size` | text | Taille XS, S, M, L, XL ou XXL |
| `stock` | integer | Quantité disponible |
| `sku` | text | Référence produit-taille |

#### `profiles`

| Colonne | Type recommandé | Description |
|---|---|---|
| `id` | UUID | Identifiant correspondant à l'utilisateur Supabase Auth |
| `role` | text | Utilisé pour autoriser le rôle `admin` |

Le compte administrateur doit exister dans Supabase Auth et posséder une ligne correspondante dans `profiles` avec `role = 'admin'`.

### Storage

Créer un bucket public nommé **`product-images`** pour permettre l'affichage des images des produits.

Les lectures publiques doivent être autorisées. Pour les opérations d'administration, configurer des politiques Supabase correspondant à l'utilisateur authentifié dont le rôle est administrateur.

## Configuration WhatsApp

Le numéro utilisé pour les commandes et le formulaire de contact est défini dans `src/App.jsx` :

```js
const WHATSAPP_NUMBER = "221770000000";
```

Remplacer cette valeur par le numéro officiel au format international sans `+`, espaces ou signes de ponctuation.

## Scripts disponibles

```bash
npm run dev      # Lance le serveur Vite
npm run build    # Crée le build de production dans dist/
npm run lint     # Analyse le code avec ESLint
npm run preview  # Prévisualise le build de production
```

## Routes

| Route | Description |
|---|---|
| `/` | Boutique publique |
| `/admin/login` | Connexion administrateur |
| `/admin` | Tableau de bord administrateur |
| `/admin/products` | Gestion du catalogue |

Toutes les routes externes inconnues redirigent vers la page d'accueil.

## Déploiement

Créer le build de production :

```bash
npm run build
```

Le dossier `dist/` peut être déployé sur Vercel, Netlify ou tout hébergeur supportant les applications Vite.

Pour React Router, configurer l'hébergement afin de rediriger les routes côté client vers `index.html`. Définir également les variables `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` dans les paramètres d'environnement du service de déploiement.

## Sécurité

- Ne jamais placer une clé privée Supabase, un secret de service ou un mot de passe dans les variables `VITE_*`.
- Utiliser uniquement la clé publique/anonyme côté navigateur.
- Restreindre les opérations d'écriture avec les Row Level Security (RLS) et les politiques Supabase.
- Vérifier correctement le rôle administrateur côté Supabase pour toutes les opérations sensibles.

## État actuel

Les sections Commandes, Stocks, Paramètres, statistiques de vente et activité récente sont présentes dans l'interface d'administration, mais leurs données restent à connecter à Supabase.
