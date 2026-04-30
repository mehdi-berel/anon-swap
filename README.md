# 🟢 AnonSwap - DEX Décentralisé et Anonyme

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-blue)](https://www.typescriptlang.org/)

**AnonSwap** est un échange décentralisé (DEX) open-source axé sur la confidentialité qui permet aux utilisateurs d'échanger des cryptomonnaies de manière anonyme sur plusieurs blockchains sans KYC.

Ce guide complet vous permettra de comprendre, installer, personnaliser et déployer votre propre instance d'AnonSwap, même si vous n'avez aucune expérience préalable en développement blockchain.

## 📖 Table des Matières

- [Présentation du Projet](#présentation-du-projet)
- [Fonctionnalités](#fonctionnalités)
- [Architecture Technique](#architecture-technique)
- [Prérequis](#prérequis)
- [Guide d'Installation Complet](#guide-dinstallation-complet)
- [Configuration Détaillée](#configuration-détaillée)
- [Développement Local](#développement-local)
- [Déploiement](#déploiement)
- [Personnalisation](#personnalisation)
- [Sécurité](#sécurité)
- [Dépannage](#dépannage)
- [Contribution](#contribution)

---

## 🎯 Présentation du Projet

### Qu'est-ce qu'AnonSwap ?

AnonSwap est une interface décentralisée qui permet d'échanger des cryptomonnaies directement depuis votre portefeuille, sans intermédiaire centralisé. Contrairement aux échanges centralisés (CEX) comme Binance ou Coinbase, AnonSwap :

- **Ne collecte aucune donnée personnelle** - Pas d'email, pas de KYC, pas de compte
- **Ne garde pas vos fonds** - Les échanges se font directement entre portefeuilles
- **Fonctionne sur plusieurs blockchains** - Ethereum, Base, Arbitrum, Polygon
- **Est entièrement open-source** - Le code est vérifiable et auditable

### Comment ça marche ?

1. **Connexion Wallet** - Vous connectez votre portefeuille (MetaMask, Trust Wallet, etc.)
2. **Sélection des Tokens** - Choisissez ce que vous voulez échanger
3. **Exécution de l'Échange** - La transaction est signée et envoyée directement sur la blockchain
4. **Confirmation** - Une fois confirmée par la blockchain, les tokens sont dans votre portefeuille

### Pourquoi utiliser AnonSwap ?

- **Confidentialité** - Aucune donnée n'est collectée ou stockée
- **Sécurité** - Vos fonds restent toujours dans votre contrôle
- **Liberté** - Aucune restriction géographique ou KYC
- **Transparence** - Code open-source vérifiable
- **Décentralisation** - Pas de point de défaillance unique

---

## ✨ Fonctionnalités

### Fonctionnalités Principales

- 🔒 **100% Anonyme** - Aucune collecte de données, aucun KYC, aucun compte requis
- 🌐 **Multi-Chaînes** - Support pour Ethereum, Base, Arbitrum, Polygon
- 💼 **Multi-Portefeuilles** - Compatible avec MetaMask, Coinbase Wallet, WalletConnect, Trust Wallet
- 🔐 **Non-Custodial** - Vous gardez toujours le contrôle total de vos fonds
- � **Interface Moderne** - UI/UX propre et réactive avec mode sombre
- 📱 **Responsive** - Optimisé pour mobile, tablette et desktop
- 🚀 **Rapide** - Build statique Next.js pour des performances optimales

### Fonctionnalités de Confidentialité

- �🌍 **Support Tor** - Détection automatique du navigateur Tor
- 🚫 **Pas de Tracking** - Aucun analytics, aucun cookie de suivi
- 📝 **Pas de Logs** - Aucune adresse IP ou données utilisateur stockées
- 🔒 **Headers de Sécurité** - Configuration CSP et headers HTTP sécurisés

### Fonctionnalités Techniques

- ⚡ **Next.js 16** - Dernière version avec App Router
- 📘 **TypeScript** - Type safety pour un code plus robuste
- 🎨 **Tailwind CSS 4** - Styling moderne et responsive
- 🔗 **Reown AppKit** - Intégration wallet moderne (WalletConnect v3)
- ⛓️ **wagmi + viem** - Bibliothèques blockchain légères et performantes
- 📊 **CoinCap API** - Prix des tokens en temps réel

---

## 🏗️ Architecture Technique

### Stack Technique Expliqué

#### Frontend Framework: Next.js 16

**Pourquoi Next.js ?**
- **App Router** - Architecture moderne basée sur les fichiers/répertoires
- **Server Components** - Meilleures performances et SEO
- **Static Generation** - Build statique pour un chargement instantané
- **API Routes** - Backend intégré pour les proxys et webhooks
- **Optimisation Automatique** - Images, fonts, code splitting

**Structure du Projet:**
```
src/
├── app/              # App Router (Next.js 13+)
│   ├── page.tsx      # Page d'accueil
│   ├── layout.tsx    # Layout principal
│   └── globals.css   # Styles globaux
├── components/       # Composants React réutilisables
├── context/          # React Context pour l'état global
├── hooks/            # Custom hooks React
└── config/           # Configuration (blockchains, etc.)
```

#### Langage: TypeScript 6

**Pourquoi TypeScript ?**
- **Type Safety** - Erreurs détectées à la compilation
- **Autocomplétion** - Meilleure expérience de développement
- **Refactoring** - Modifications plus sûres du code
- **Documentation** - Les types servent de documentation

#### Styling: Tailwind CSS 4

**Pourquoi Tailwind CSS ?**
- **Utility-First** - Classes CSS réutilisables
- **Responsive** - Mobile-first par défaut
- **Dark Mode** - Support natif du mode sombre
- **Performance** - CSS généré optimisé
- **Personnalisation** - Thème facile à modifier

#### Wallet Integration: Reown AppKit

**Pourquoi Reown AppKit (anciennement WalletConnect) ?**
- **Multi-Wallet** - Supporte tous les portefeuilles majeurs
- **Mobile-First** - UI responsive et optimisée mobile
- **Web3Modal** - Modal de connexion wallet moderne
- **Chain Abstraction** - Support multi-chaînes simplifié
- **TypeScript** - Full TypeScript support

#### Blockchain: wagmi + viem

**Pourquoi wagmi ?**
- **React Hooks** - Intégration React simple
- **Type Safety** - Full TypeScript support
- **Multi-Chain** - Support Ethereum et EVM chains
- **Caching** - Cache automatique des données blockchain

**Pourquoi viem ?**
- **Léger** - Beaucoup plus léger que ethers.js
- **TypeScript** - Types natifs
- **Modulaire** - Import only what you need
- **Performance** - Optimisé pour la performance

---

## 📋 Prérequis

### Système Requis

**Systèmes d'Exploitation Supportés:**
- ✅ Windows 10/11
- ✅ macOS (Intel et Apple Silicon)
- ✅ Linux (Ubuntu, Debian, Fedora, etc.)

**Navigateurs Supportés:**
- ✅ Chrome/Chromium (dernière version)
- ✅ Firefox (dernière version)
- ✅ Brave (dernière version)
- ✅ Safari (dernière version, macOS/iOS)
- ✅ Tor Browser (recommandé pour confidentialité)

### Outils Requis

#### Option 1: Node.js (Recommandé)

**Version Requise:** Node.js 18.x ou supérieur

**Installation:**

**Windows:**
1. Téléchargez depuis [nodejs.org](https://nodejs.org/)
2. Exécutez l'installateur
3. Vérifiez l'installation: `node --version` et `npm --version`

**macOS (avec Homebrew):**
```bash
brew install node
```

**Linux (Ubuntu/Debian):**
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Option 2: Bun (Alternative)

Bun est une alternative plus rapide à Node.js.

**Installation:**
```bash
curl -fsSL https://bun.sh/install | bash
```

### Comptes Requis

#### WalletConnect Project ID (GRATUIT)

**Pourquoi ?** Requis pour l'intégration des portefeuilles via WalletConnect

**Comment obtenir:**
1. Allez sur [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Cliquez sur "Sign Up" (gratuit)
3. Vérifiez votre email
4. Cliquez sur "Create Project"
5. Donnez un nom à votre projet (ex: "AnonSwap")
6. Sélectionnez les réseaux (Ethereum, Base, Arbitrum, Polygon)
7. Copiez le "Project ID" (format: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

**Note:** Le Project ID est public et peut être partagé. Il ne contient aucune information sensible.

---

## 🚀 Guide d'Installation Complet

### Étape 1: Cloner le Dépôt

**Méthode 1: Via HTTPS (le plus simple)**
```bash
git clone https://github.com/mehdi-berel/anon-swap.git
cd anon-swap
```

**Méthode 2: Via SSH (si vous avez configuré les clés SSH)**
```bash
git clone git@github.com:mehdi-berel/anon-swap.git
cd anon-swap
```

**Méthode 3: Télécharger directement**
1. Allez sur [GitHub Repository](https://github.com/mehdi-berel/anon-swap)
2. Cliquez sur le bouton vert "Code"
3. Sélectionnez "Download ZIP"
4. Extrayez l'archive
5. Naviguez dans le dossier extrait

### Étape 2: Installer les Dépendances

**Avec npm (Node.js):**
```bash
npm install
```

**Avec bun:**
```bash
bun install
```

**Ce que cela fait:**
- Télécharge toutes les bibliothèques nécessaires (Next.js, React, wagmi, etc.)
- Crée un dossier `node_modules` avec toutes les dépendances
- Génère un fichier `package-lock.json` pour verrouiller les versions

**Durée estimée:** 2-5 minutes selon votre connexion internet

**Problèmes courants:**
- **Erreur de permission:** Sur Linux/macOS, essayez avec `sudo npm install`
- **Erreur de réseau:** Vérifiez votre connexion ou utilisez un VPN
- **Version Node.js incompatible:** Assurez-vous d'avoir Node.js 18+

### Étape 3: Configuration de l'Environnement

#### Créer le fichier .env.local

**Méthode 1: Copier depuis .env.example (si disponible)**
```bash
cp .env.example .env.local
```

**Méthode 2: Créer manuellement**
```bash
# Sur Windows
echo NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=votre_project_id > .env.local

# Sur Linux/macOS
echo "NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=votre_project_id" > .env.local
```

**Méthode 3: Éditer avec un éditeur de texte**
```bash
# Windows
notepad .env.local

# Linux/macOS
nano .env.local
# ou
vim .env.local
```

#### Contenu du fichier .env.local

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

**Remplacez `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx` par votre vrai Project ID**

**Important:**
- Le fichier `.env.local` est dans `.gitignore` (ne sera pas commité)
- Les variables commençant par `NEXT_PUBLIC_` sont exposées au client
- Ne mettez JAMAIS de secrets privés dans ce fichier
- Le Project ID WalletConnect est public et peut être partagé

### Étape 4: Vérifier la Configuration

**Vérifier que le fichier existe:**
```bash
# Linux/macOS
cat .env.local

# Windows
type .env.local
```

**Vérifier que le Project ID est correct:**
- Doit être au format UUID: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`
- 36 caractères au total (avec les tirets)
- Exemple valide: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`

### Étape 5: Lancer le Serveur de Développement

**Démarrer le serveur:**
```bash
npm run dev
# ou
bun dev
```

**Sortie attendue:**
```
  ▲ Next.js 16.2.4
  - Local:        http://localhost:3000
  - Network:      http://192.168.x.x:3000

 ✓ Ready in 2.3s
```

**Ouvrir dans le navigateur:**
1. Ouvrez votre navigateur
2. Naviguez vers [http://localhost:3000](http://localhost:3000)
3. Vous devriez voir l'interface d'AnonSwap

### Étape 6: Tester l'Application

**Test 1: Vérifier l'affichage**
- ✅ La page se charge correctement
- ✅ Le logo AnonSwap est visible
- ✅ Le bouton "Connecter le Portefeuille" est visible
- ✅ Les icônes de chaînes (Ethereum, Base, etc.) sont visibles

**Test 2: Tester la connexion wallet**
- Cliquez sur "Connecter le Portefeuille"
- Le modal WalletConnect devrait s'ouvrir
- Sélectionnez un portefeuille (MetaMask, Trust Wallet, etc.)
- Acceptez la connexion dans votre portefeuille
- Votre adresse devrait s'afficher dans le header

**Test 3: Tester le responsive**
- Redimensionnez votre navigateur
- L'interface devrait s'adapter (mobile, tablette, desktop)
- Sur mobile, les icônes de chaînes devraient être cachées
- Le bouton de connexion devrait être plus petit

**Test 4: Tester le mode sombre**
- Activez le mode sombre de votre système
- L'interface devrait passer en mode sombre automatiquement
- Les couleurs devraient être inversées correctement

---

## 🌍 Déploiement

### Option 1: Vercel (Le Plus Simple - Recommandé)

**Pourquoi Vercel ?**
- ✅ **Gratuit** pour les projets personnels
- ✅ **Déploiement en 1 clic** depuis GitHub
- ✅ **SSL automatique** (HTTPS)
- ✅ **CDN global** pour des performances optimales
- ✅ **Preview deployments** pour chaque branche
- ✅ **Intégration Git** automatique

**Étapes Détaillées:**

1. **Fork le Repository**
   - Allez sur [GitHub Repository](https://github.com/mehdi-berel/anon-swap)
   - Cliquez sur "Fork" en haut à droite
   - Choisissez votre compte GitHub
   - Attendez que le fork se termine

2. **Connecter Vercel à GitHub**
   - Allez sur [vercel.com](https://vercel.com)
   - Cliquez sur "Sign Up" (ou "Log In")
   - Choisissez "Continue with GitHub"
   - Autorisez Vercel à accéder à vos repositories

3. **Importer le Projet**
   - Cliquez sur "Add New..." → "Project"
   - Sélectionnez votre fork d'AnonSwap
   - Cliquez sur "Import"

4. **Configurer les Variables d'Environnement**
   - Dans la section "Environment Variables"
   - Ajoutez: `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
   - Valeur: Votre Project ID WalletConnect
   - Cliquez sur "Add"

5. **Déployer**
   - Cliquez sur "Deploy"
   - Attendez le build (2-3 minutes)
   - Votre site sera disponible à `https://votre-projet.vercel.app`

6. **Domaine Personnalisé (Optionnel)**
   - Allez dans "Settings" → "Domains"
   - Ajoutez votre domaine (ex: `anonswap.com`)
   - Configurez les DNS selon les instructions Vercel
   - Attendez la propagation DNS (5-30 minutes)

**Mettre à jour après modifications:**
- Faites un `git push` vers votre fork
- Vercel détecte automatiquement le changement
- Redéploiement automatique

---

### Option 2: Docker (Recommandé pour VPS)

**Pourquoi Docker ?**
- ✅ **Isolation** - L'application est isolée du système
- ✅ **Reproductibilité** - Même environnement partout
- ✅ **Portabilité** - Facile à déplacer entre serveurs
- ✅ **Gestion facile** - Commandes simples pour démarrer/arrêter

**Installation Docker:**

**Ubuntu/Debian:**
```bash
# Mettre à jour les paquets
sudo apt update

# Installer les dépendances
sudo apt install -y curl gnupg apt-transport-https lsb-release ca-certificates

# Ajouter la clé GPG Docker
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg

# Ajouter le repository Docker
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Installer Docker
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

# Vérifier l'installation
docker --version
docker compose version
```

**CentOS/RHEL:**
```bash
sudo yum install -y yum-utils
sudo yum-config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo
sudo yum install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
sudo systemctl start docker
sudo systemctl enable docker
```

**Déploiement avec Docker:**

1. **Cloner le Repository**
```bash
cd /var/www  # ou votre dossier préféré
sudo git clone https://github.com/votre-username/anonswap.git
cd anonswap
```

2. **Créer le fichier .env**
```bash
sudo nano .env
```

Ajoutez:
```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=votre_project_id_ici
```

3. **Construire et Démarrer**
```bash
# Construire l'image
sudo docker compose build

# Démarrer en arrière-plan
sudo docker compose up -d

# Vérifier les logs
sudo docker compose logs -f
```

4. **Commandes Utiles**
```bash
# Arrêter les containers
sudo docker compose down

# Redémarrer
sudo docker compose restart

# Voir l'état
sudo docker compose ps

# Mettre à jour après git pull
sudo docker compose down
sudo git pull
sudo docker compose build
sudo docker compose up -d

# Nettoyer (supprimer images non utilisées)
sudo docker system prune -a
```

5. **Configuration Nginx (Reverse Proxy)**
```bash
sudo apt install nginx -y
sudo nano /etc/nginx/sites-available/anonswap
```

Configuration:
```nginx
server {
    listen 80;
    server_name votre-domaine.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Activer:
```bash
sudo ln -s /etc/nginx/sites-available/anonswap /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

### Option 3: VPS Manuel (Ubuntu/Debian)

**Pourquoi VPS Manuel ?**
- ✅ **Contrôle total** sur l'environnement
- ✅ **Pas de vendor lock-in**
- ✅ **Coût prévisible** (5-10$/mois)
- ✅ **Flexibilité** pour les configurations avancées

**Prérequis:**
- VPS avec Ubuntu 20.04+ ou Debian 11+
- Accès root ou sudo
- Au moins 1GB RAM, 1 CPU

**Étape 1: Préparer le Serveur**

```bash
# Mettre à jour le système
sudo apt update && sudo apt upgrade -y

# Installer Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Vérifier les versions
node --version  # Doit être v20.x.x
npm --version   # Doit être 10.x.x

# Installer PM2 (gestion de processus)
sudo npm install -g pm2

# Installer Git (si pas déjà installé)
sudo apt install -y git
```

**Étape 2: Cloner et Configurer**

```bash
# Créer le dossier
cd /var/www
sudo git clone https://github.com/votre-username/anonswap.git
cd anonswap

# Installer les dépendances
sudo npm install

# Créer .env.local
sudo nano .env.local
```

Ajoutez:
```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=votre_project_id_ici
```

**Étape 3: Build et Démarrage**

```bash
# Build de production
sudo npm run build

# Démarrer avec PM2
sudo pm2 start npm --name "anonswap" -- start

# Configurer PM2 pour démarrage automatique
sudo pm2 save
sudo pm2 startup
```

**Étape 4: Configurer Nginx**

```bash
# Installer Nginx
sudo apt install nginx -y

# Créer la configuration
sudo nano /etc/nginx/sites-available/anonswap
```

Configuration:
```nginx
server {
    listen 80;
    server_name votre-domaine.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Activer:
```bash
sudo ln -s /etc/nginx/sites-available/anonswap /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

**Étape 5: SSL avec Let's Encrypt**

```bash
# Installer Certbot
sudo apt install certbot python3-certbot-nginx -y

# Obtenir le certificat SSL
sudo certbot --nginx -d votre-domaine.com

# Renouvellement automatique (configuré par Certbot)
sudo certbot renew --dry-run
```

**Étape 6: Sécuriser le Serveur**

```bash
# Configurer le firewall (UFW)
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw enable

# Installer Fail2Ban
sudo apt install fail2ban -y
sudo systemctl enable fail2ban
sudo systemctl start fail2ban

# Mises à jour automatiques
sudo apt install unattended-upgrades -y
sudo dpkg-reconfigure -plow unattended-upgrades
```

**Mises à jour:**

```bash
cd /var/www/anonswap
sudo git pull
sudo npm install
sudo npm run build
sudo pm2 restart anonswap
```

---

### Option 4: Netlify

**Pourquoi Netlify ?**
- ✅ **Gratuit** pour les projets personnels
- ✅ **Déploiement continu** depuis Git
- ✅ **CDN global** et edge functions
- ✅ **Forms et functions** intégrés

**Déploiement:**

```bash
# Build
npm run build

# Installer Netlify CLI
npm install -g netlify-cli

# Déployer
netlify deploy --prod
```

**Configuration Dashboard:**
1. Allez sur [netlify.com](https://netlify.com)
2. Connectez votre compte GitHub
3. Importez le repository
4. Configurez `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` dans Site Settings → Environment Variables
5. Déployez

---

## 🔧 Configuration Détaillée

### Variables d'Environnement

| Variable | Description | Requis | Exemple |
|----------|-------------|--------|---------|
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | Votre WalletConnect Project ID | ✅ Oui | `a1b2c3d4-e5f6-7890-abcd-ef1234567890` |

**Note:** Les variables commençant par `NEXT_PUBLIC_` sont exposées au client JavaScript. Ne mettez JAMAIS de secrets privés dans ces variables.

---

### Personnalisation Avancée

#### Changer les Chaînes Supportées

**Fichier:** `src/config/web3.ts` (ou `src/context/Web3Provider.tsx`)

**Chaînes actuelles:**
```typescript
import { mainnet, base, arbitrum, polygon } from 'wagmi/chains';

const chains = [mainnet, base, arbitrum, polygon];
```

**Ajouter une nouvelle chaîne (ex: Optimism):**
```typescript
import { mainnet, base, arbitrum, polygon, optimism } from 'wagmi/chains';

const chains = [mainnet, base, arbitrum, polygon, optimism];
```

**Liste des chaînes disponibles dans wagmi:**
- `mainnet` - Ethereum Mainnet
- `base` - Base
- `arbitrum` - Arbitrum One
- `polygon` - Polygon
- `optimism` - Optimism
- `bsc` - Binance Smart Chain
- `avalanche` - Avalanche C-Chain
- `polygonMumbai` - Polygon Testnet
- `sepolia` - Ethereum Testnet

#### Modifier les Couleurs du Thème

**Fichier:** `src/app/globals.css` et composants Tailwind

**Couleurs actuelles:** Emerald/Green

**Pour changer la palette:**

1. **Dans les composants** - Remplacez `emerald` et `green` par votre palette:
   - `blue` - Bleu
   - `purple` - Violet
   - `pink` - Rose
   - `red` - Rouge
   - `orange` - Orange
   - `yellow` - Jaune

**Exemple - Changer pour Blue:**
```tsx
// Avant
className="bg-gradient-to-r from-emerald-500 to-green-600"

// Après
className="bg-gradient-to-r from-blue-500 to-indigo-600"
```

2. **Dans WalletConnect Modal:**
```typescript
// src/context/Web3Provider.tsx
themeVariables: {
  '--w3m-accent': '#3b82f6',  // Remplacez par votre couleur
  '--w3m-border-radius-master': '12px',
}
```

#### Modifier le Logo et le Nom

**Fichier:** `src/components/Header.tsx`

```tsx
// Modifier le texte
<span>AnonSwap</span>  // Changez "AnonSwap" par votre nom

// Modifier le logo
<div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-green-600">
  <span className="text-white font-bold text-sm">A</span>  // Changez "A"
</div>
```

**Pour utiliser une image:**
```tsx
<Image src="/votre-logo.png" alt="Logo" width={32} height={32} />
```

Placez votre image dans `public/`.

#### Ajouter une Nouvelle Page

**Exemple - Page "À Propos":**

1. **Créer le dossier:**
```bash
mkdir -p src/app/about
```

2. **Créer la page:**
```tsx
// src/app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-6">À Propos</h1>
      <p className="text-lg">Votre contenu ici...</p>
    </div>
  );
}
```

3. **Ajouter un lien dans le Header:**
```tsx
<Link href="/about" className="text-gray-600 hover:text-gray-900">
  À Propos
</Link>
```

#### Modifier la Configuration Next.js

**Fichier:** `next.config.ts`

**Options courantes:**

```typescript
const nextConfig: NextConfig = {
  // Désactiver le header "Powered by Next.js"
  poweredByHeader: false,
  
  // Compression gzip
  compress: true,
  
  // Mode de sortie (standalone pour Docker)
  output: 'standalone',
  
  // Images optimisées (domains autorisés)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com',
      },
    ],
  },
  
  // Redirects
  async redirects() {
    return [
      {
        source: '/old-page',
        destination: '/new-page',
        permanent: true,
      },
    ];
  },
};
```

---

## 💻 Développement Local

### Scripts Disponables

**Dans `package.json`:**

```json
{
  "scripts": {
    "dev": "next dev",           // Serveur de développement
    "build": "next build",       // Build de production
    "start": "next start",       // Démarrer en mode production
    "lint": "eslint"             // Linter le code
  }
}
```

### Commandes Utiles

**Démarrer le serveur de développement:**
```bash
npm run dev
```

- Hot reload activé
- URL: http://localhost:3000
- Logs détaillés dans le terminal

**Build de production:**
```bash
npm run build
```

- Optimisation du code
- Minification
- Génération statique
- Création du dossier `.next`

**Tester en mode production localement:**
```bash
npm run build
npm run start
```

**Linter le code:**
```bash
npm run lint
```

### Structure des Composants

**Arborescence:**
```
src/
├── app/
│   ├── page.tsx              # Page d'accueil
│   ├── layout.tsx            # Layout global
│   ├── globals.css           # Styles globaux
│   └── privacy/              # Page confidentialité
│       └── page.tsx
├── components/
│   ├── Header.tsx            # Header avec navigation
│   ├── Footer.tsx            # Footer avec liens
│   ├── SwapCard.tsx          # Carte de swap principale
│   ├── ConnectWallet.tsx     # Modal de connexion wallet
│   └── PrivacyBanner.tsx     # Bannière de confidentialité
├── context/
│   └── Web3Provider.tsx      # Provider Web3 global
├── hooks/
│   └── useSwap.ts            # Hook personnalisé pour le swap
└── config/
    └── web3.ts               # Configuration Web3
```

### Créer un Nouveau Composant

**Exemple - Composant "TokenSelector":**

1. **Créer le fichier:**
```tsx
// src/components/TokenSelector.tsx
'use client';

import { useState } from 'react';

export default function TokenSelector() {
  const [selected, setSelected] = useState('');

  return (
    <div className="p-4 border rounded-lg">
      <select 
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="w-full p-2 border rounded"
      >
        <option value="">Sélectionner un token</option>
        <option value="ETH">ETH</option>
        <option value="USDC">USDC</option>
      </select>
    </div>
  );
}
```

2. **Utiliser le composant:**
```tsx
import TokenSelector from '@/components/TokenSelector';

export default function MyPage() {
  return (
    <div>
      <TokenSelector />
    </div>
  );
}
```

### Debugging

**Voir les logs dans le navigateur:**
- Ouvrez les DevTools (F12)
- Allez dans l'onglet "Console"
- Les erreurs apparaîtront ici

**Voir les logs du serveur:**
- Les logs apparaissent dans le terminal où `npm run dev` est lancé

**React DevTools:**
- Installez l'extension React DevTools
- Permet d'inspecter les composants et l'état

---

## 🔒 Sécurité

### Configuration de Sécurité Actuelle

**Headers HTTP (next.config.ts):**
- `X-Content-Type-Options: nosniff` - Empêche le MIME sniffing
- `X-Frame-Options: DENY` - Empêche le clickjacking
- `X-XSS-Protection: 1; mode=block` - Protection XSS
- `Referrer-Policy: origin-when-cross-origin` - Contrôle le referrer
- `Permissions-Policy` - Restreint les fonctionnalités du navigateur
- `Content-Security-Policy` - Politique de sécurité du contenu

### Bonnes Pratiques de Sécurité

**1. Ne jamais commiter de secrets:**
- ❌ Clés API privées
- ❌ Tokens d'accès
- ❌ Mots de passe
- ❌ Clés privées de wallet

**2. Utiliser des variables d'environnement:**
```env
# .env.local (dans .gitignore)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=public_id
PRIVATE_API_KEY=private_key  # Jamais avec NEXT_PUBLIC_
```

**3. Valider les entrées utilisateur:**
- Toujours valider les données côté serveur
- Utiliser TypeScript pour la validation des types
- Sanitiser les entrées avant utilisation

**4. Garder les dépendances à jour:**
```bash
npm audit        # Vérifier les vulnérabilités
npm audit fix    # Corriger automatiquement
npm update       # Mettre à jour les dépendances
```

**5. Utiliser HTTPS en production:**
- Toujours utiliser SSL/TLS
- Utiliser Let's Encrypt (gratuit)
- Rediriger HTTP vers HTTPS

### Confidentialité

**Ce que AnonSwap NE collecte PAS:**
- ❌ Aucune adresse email
- ❌ Aucune information personnelle
- ❌ Aucun KYC/vérification d'identité
- ❌ Aucune adresse IP
- ❌ Aucun cookie de suivi
- ❌ Aucune analytics ou tracking

**Fonctionnalités de confidentialité:**
- ✅ Pas de logs serveur
- ✅ Pas de tracking tiers
- ✅ Support navigateur Tor
- ✅ Code entièrement open-source
- ✅ Non-custodial (pas de garde de fonds)

---

## 🐛 Dépannage

### Problèmes Courants

#### Problème: "Module not found" après npm install

**Cause:** Cache npm corrompu ou dépendances incomplètes

**Solution:**
```bash
# Nettoyer le cache npm
npm cache clean --force

# Supprimer node_modules et package-lock.json
rm -rf node_modules package-lock.json

# Réinstaller
npm install
```

#### Problème: "WalletConnect Project ID not found"

**Cause:** Variable d'environnement manquante ou incorrecte

**Solution:**
```bash
# Vérifier que le fichier existe
cat .env.local

# Vérifier le format (doit être un UUID)
# Exemple: a1b2c3d4-e5f6-7890-abcd-ef1234567890

# Recréer le fichier si nécessaire
echo "NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=votre_id" > .env.local

# Redémarrer le serveur
npm run dev
```

#### Problème: Port 3000 déjà utilisé

**Cause:** Un autre processus utilise le port 3000

**Solution:**
```bash
# Option 1: Utiliser un autre port
npm run dev -- -p 3001

# Option 2: Tuer le processus sur le port 3000
# Sur Linux/macOS
lsof -ti:3000 | xargs kill -9

# Sur Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

#### Problème: Build échoue

**Cause:** Erreur de code ou dépendance incompatible

**Solution:**
```bash
# Vérifier les erreurs
npm run build

# Si erreur de type TypeScript, vérifiez les types
# Si erreur de dépendance, essayez:
rm -rf node_modules package-lock.json
npm install

# Vérifier que Node.js est à jour
node --version  # Doit être 18+
```

#### Problème: Wallet ne se connecte pas

**Cause:** Project ID incorrect ou wallet non supporté

**Solution:**
1. Vérifiez votre WalletConnect Project ID
2. Assurez-vous que le wallet est supporté (MetaMask, Trust Wallet, etc.)
3. Vérifiez que vous êtes sur la bonne chaîne (Ethereum, Base, etc.)
4. Essayez avec un autre navigateur

#### Problème: Styles ne s'appliquent pas

**Cause:** Tailwind CSS mal configuré

**Solution:**
```bash
# Vérifier que Tailwind est installé
npm list tailwindcss

# Si manquant, réinstaller
npm install tailwindcss

# Vérifier la configuration
cat tailwind.config.ts
```

### Obtenir de l'Aide

**Ressources:**
- 📖 [Documentation Next.js](https://nextjs.org/docs)
- 📖 [Documentation Tailwind CSS](https://tailwindcss.com/docs)
- 📖 [Documentation wagmi](https://wagmi.sh/)
- 📖 [Documentation Reown AppKit](https://docs.reown.com/)

**Signaler un bug:**
1. Vérifiez les issues existantes sur GitHub
2. Créez une nouvelle issue avec:
   - Description du problème
   - Étapes pour reproduire
   - Environnement (OS, Node.js version, navigateur)
   - Logs d'erreur
   - Screenshots si applicable

---

## 📁 Structure du Projet

```
anonswap/
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── page.tsx          # Page d'accueil
│   │   ├── layout.tsx        # Layout principal
│   │   ├── globals.css       # Styles globaux
│   │   └── privacy/          # Page politique de confidentialité
│   │       └── page.tsx
│   ├── components/           # Composants React réutilisables
│   │   ├── Header.tsx        # Header avec navigation
│   │   ├── Footer.tsx        # Footer avec liens
│   │   ├── SwapCard.tsx      # Carte de swap principale
│   │   ├── ConnectWallet.tsx # Modal de connexion wallet
│   │   └── PrivacyBanner.tsx # Bannière de confidentialité
│   ├── context/              # React Context pour l'état global
│   │   └── Web3Provider.tsx  # Provider Web3 global
│   ├── hooks/                # Custom hooks React
│   │   └── useSwap.ts        # Hook personnalisé pour le swap
│   └── config/               # Configuration
│       └── web3.ts           # Configuration Web3 (chaînes, etc.)
├── public/                   # Assets statiques
│   ├── favicon.png          # Favicon du site
│   └── anonswap-favicon.png  # Favicon alternatif
├── .env.local               # Variables d'environnement (non commité)
├── .env.example             # Template variables d'environnement
├── .gitignore               # Fichiers ignorés par Git
├── next.config.ts           # Configuration Next.js
├── tailwind.config.ts       # Configuration Tailwind CSS
├── tsconfig.json            # Configuration TypeScript
├── package.json             # Dépendances et scripts
├── Dockerfile               # Configuration Docker
├── docker-compose.yml       # Docker Compose
└── README.md                # Ce fichier
```

**Explication des dossiers principaux:**

- **`src/app/`** - Contient toutes les pages et le layout de l'application (Next.js App Router)
- **`src/components/`** - Composants React réutilisables dans toute l'application
- **`src/context/`** - Contexte React pour l'état global (Web3)
- **`src/hooks/`** - Hooks personnalisés pour la logique réutilisable
- **`src/config/`** - Fichiers de configuration (blockchains, etc.)
- **`public/`** - Fichiers statiques accessibles publiquement

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Voici comment contribuer au projet.

### Signaler des Bugs

Avant de signaler un bug:

1. **Vérifiez les issues existantes** - Le bug a peut-être déjà été signalé
2. **Recherchez dans la documentation** - La solution pourrait être documentée
3. **Testez sur la dernière version** - Assurez-vous que le bug existe sur la version actuelle

Pour signaler un bug, créez une issue avec:

- **Titre clair** - Résumé du bug en une phrase
- **Description détaillée** - Expliquez ce qui se passe et ce qui devrait se passer
- **Étapes pour reproduire** - Liste précise des étapes pour reproduire le bug
- **Comportement attendu vs actuel** - Ce que vous attendiez vs ce qui s'est passé
- **Screenshots** - Si applicable, ajoutez des captures d'écran
- **Environnement** - OS, navigateur, version Node.js
- **Logs** - Copiez les erreurs de la console

### Proposer des Fonctionnalités

Avant de proposer une fonctionnalité:

1. **Vérifiez les issues existantes** - La fonctionnalité a peut-être déjà été proposée
2. **Discutez d'abord** - Ouvrez une discussion pour obtenir des retours
3. **Expliquez la valeur** - Pourquoi cette fonctionnalité est utile ?

Pour proposer une fonctionnalité:

1. Créez une issue avec le tag `enhancement`
2. Décrivez la fonctionnalité en détail
3. Expliquez le cas d'utilisation
4. Si possible, incluez des maquettes ou exemples
5. Attendez les retours de la communauté avant de développer

### Pull Requests

**Processus de contribution:**

1. **Fork le repository**
   ```bash
   # Cliquez sur "Fork" sur GitHub
   # Clonez votre fork
   git clone https://github.com/votre-username/anon-swap.git
   cd anon-swap
   ```

2. **Créez une branche** depuis `main`:
   ```bash
   git checkout -b feature/ma-fonctionnalite
   ```

3. **Faites vos changements** en suivant les standards de code
   - Utilisez TypeScript
   - Suivez le style Tailwind CSS
   - Ajoutez des commentaires si nécessaire
   - Testez vos changements

4. **Testez localement**:
   ```bash
   npm run dev
   npm run build
   npm run lint
   ```

5. **Commit avec des messages clairs** (Conventional Commits):
   ```bash
   git add .
   git commit -m "feat: ajoute support pour Optimism"
   # ou
   git commit -m "fix: corrige bug de connexion wallet"
   ```

6. **Push vers votre fork**:
   ```bash
   git push origin feature/ma-fonctionnalite
   ```

7. **Ouvrez une Pull Request** vers `main`:
   - Allez sur votre fork sur GitHub
   - Cliquez sur "New Pull Request"
   - Décrivez vos changements
   - Référencez l'issue liée (ex: "Fixes #123")

### Standards de Code

**Style de code:**

- ✅ **TypeScript** pour tout nouveau code
- ✅ **ESLint** configuré - corrigez les warnings
- ✅ **camelCase** pour les variables et fonctions
- ✅ **PascalCase** pour les composants React
- ✅ **Commentaires** pour la logique complexe
- ✅ **Tailwind CSS** pour le styling

**Conventions de commit (Conventional Commits):**

- `feat:` - Nouvelle fonctionnalité
- `fix:` - Correction de bug
- `docs:` - Documentation uniquement
- `style:` - Changements de formatage (espaces, indentation)
- `refactor:` - Refactoring (ni feature ni fix)
- `test:` - Ajout ou modification de tests
- `chore:` - Maintenance (mise à jour de dépendances, etc.)

**Exemples:**
```
feat: ajoute support pour Optimism
fix: corrige bug de connexion wallet sur mobile
docs: met à jour README avec instructions Docker
refactor: simplifie le hook useSwap
```

**Styling:**

- ✅ Utilisez uniquement Tailwind CSS
- ✅ Thème actuel: `emerald/green`
- ✅ Compatible dark mode
- ✅ Responsive (mobile, tablette, desktop)
- ✅ Utilisez les classes utilitaires de Tailwind

### Tests Avant de Soumettre

**Vérifications obligatoires:**

```bash
# Le build doit réussir
npm run build

# Pas d'erreurs ESLint
npm run lint

# Tester localement
npm run dev
```

**Checklist fonctionnelle:**
- ✅ Connexion wallet fonctionne
- ✅ Swap modal s'ouvre correctement
- ✅ Pas d'erreurs dans la console du navigateur
- ✅ Responsive sur mobile (320px+)
- ✅ Responsive sur tablette (768px+)
- ✅ Responsive sur desktop (1024px+)
- ✅ Dark mode fonctionne correctement
- ✅ Light mode fonctionne correctement

### Règles de Sécurité

**IMPORTANT:** AnonSwap est axé sur la confidentialité.

- ❌ **PAS de tracking/analytics** (Google Analytics, etc.)
- ❌ **PAS de collecte de données** (email, IP, etc.)
- ❌ **PAS de services tiers non essentiels**
- ✅ Code open-source et auditable
- ✅ Privacy-first toujours

**Ne jamais:**
- Ajouter des scripts de tracking
- Collecter des données utilisateur
- Envoyer des données à des serveurs tiers
- Hardcoder des clés API ou secrets

### Checklist Avant de Soumettre une PR

Avant de soumettre votre Pull Request, vérifiez:

- [ ] Le code build sans erreurs
- [ ] Le code suit les standards de style
- [ ] Les commits suivent la convention Conventional Commits
- [ ] La documentation est mise à jour si nécessaire
- [ ] Testé sur Chrome
- [ ] Testé sur Firefox
- [ ] Testé sur Brave
- [ ] Testé en mode sombre
- [ ] Testé en mode clair
- [ ] Testé sur mobile (responsive)
- [ ] Aucune régression de fonctionnalité
- [ ] Respecte les principes de confidentialité
- [ ] Pas de secrets ou clés API commités

---

## 📝 License

Ce projet est sous licence **MIT** - voir le fichier [LICENSE](LICENSE) pour plus de détails.

**Ce que la licence MIT vous permet de faire:**
- ✅ Utiliser le projet à des fins commerciales ou personnelles
- ✅ Modifier le projet
- ✅ Distribuer le projet
- ✅ Sublicenser le projet
- ✅ Utiliser le projet à des fins privées

**Conditions:**
- La notice de license doit être incluse
- Le projet est fourni "tel quel", sans garantie

**En contribuant à AnonSwap, vous acceptez que vos contributions soient sous licence MIT.**

---

## 📞 Support

### Obtenir de l'Aide

**Documentation:**
- 📖 Ce README - Guide complet d'installation et configuration
- 📖 [Documentation Next.js](https://nextjs.org/docs)
- 📖 [Documentation Tailwind CSS](https://tailwindcss.com/docs)
- 📖 [Documentation wagmi](https://wagmi.sh/)
- 📖 [Documentation Reown AppKit](https://docs.reown.com/)

**Signaler des problèmes:**
- 🐛 **Issues:** [GitHub Issues](https://github.com/mehdi-berel/anon-swap/issues)
- 💬 **Discussions:** [GitHub Discussions](https://github.com/mehdi-berel/anon-swap/discussions)

**Avant de demander de l'aide:**
1. Lisez attentivement ce README
2. Recherchez dans les issues existantes
3. Consultez la documentation des technologies utilisées
4. Préparez des détails sur votre problème (OS, versions, logs)

---

## 🙏 Remerciements

Ce projet n'aurait pas été possible sans les excellentes bibliothèques et outils open-source suivants:

- **[Reown AppKit](https://reown.com/)** - Intégration wallet moderne et responsive
- **[wagmi](https://wagmi.sh/)** - React Hooks pour Ethereum, simple et puissant
- **[viem](https://viem.sh/)** - Interface TypeScript légère pour Ethereum
- **[Next.js](https://nextjs.org/)** - Framework React pour le web
- **[Tailwind CSS](https://tailwindcss.com/)** - Framework CSS utility-first
- **[CoinCap API](https://coincap.io/)** - Données de prix de cryptomonnaies
- **[React](https://react.dev/)** - Bibliothèque JavaScript pour l'UI
- **[TypeScript](https://www.typescriptlang.org/)** - JavaScript avec typage statique

**Merci également à:**
- La communauté blockchain et Web3
- Tous les contributeurs open-source
- Les créateurs des bibliothèques utilisées

---

## ⚠️ Avertissement

**Lisez attentivement cet avertissement avant d'utiliser AnonSwap:**

1. **Aucune Garantie:** Ce logiciel est fourni "tel quel", sans garantie d'aucune sorte, expresse ou implicite.

2. **Responsabilité:** Les utilisateurs sont entièrement responsables de:
   - La conformité avec les lois et réglementations locales
   - La sécurité de leurs portefeuilles et clés privées
   - Les transactions qu'ils effectuent

3. **Transactions Irréversibles:** Les transactions blockchain sont **irréversibles**. Une fois confirmée, une transaction ne peut être annulée.

4. **Risques:** L'utilisation de cryptomonnaies comporte des risques, notamment:
   - Volatilité des prix
   - Perte de clés privées
   - Erreurs de transaction
   - Risques de régulation

5. **Pas de Conseil Financier:** AnonSwap est un outil technique et ne constitue pas un conseil financier. Faites vos propres recherches.

6. **Confidentialité:** Bien qu'AnonSwap soit conçu pour la confidentialité, les transactions blockchain sont publiques. Utilisez des pratiques de sécurité appropriées.

**En utilisant AnonSwap, vous acceptez ces termes et conditions.**

---

## 🗺️ Roadmap

Voici les fonctionnalités prévues pour les futures versions d'AnonSwap:

### Court Terme

- [ ] **Intégration 0x API** - Pour des frais d'échange optimisés
- [ ] **Support des bannières** - Pour la monétisation (optionnel)
- [ ] **Historique des transactions** - Voir les swaps récents
- [ ] **Mode clair/sombre automatique** - Basé sur les préférences système

### Moyen Terme

- [ ] **Intégration ChangeNow/FixedFloat** - Support des privacy coins (Monero, etc.)
- [ ] **Support multilingue** - EN, ES, DE, et plus
- [ ] **Graphiques de prix avancés** - Graphiques interactifs avec indicateurs
- [ ] **Alertes de prix** - Notifications pour les changements de prix

### Long Terme

- [ ] **DEX Aggregator** - Agrégation de plusieurs DEX pour les meilleurs prix
- [ ] **Limit Orders** - Ordres à cours limité
- [ ] **Cross-chain Swaps** - Échanges entre différentes blockchains
- [ ] **Application mobile native** - iOS et Android

**Note:** Cette roadmap est sujette à changement en fonction des priorités et des ressources disponibles.

---

## 📚 Ressources Additionnelles

### Apprendre Blockchain et Web3

- **[Ethereum.org Developer Documentation](https://ethereum.org/developers/)** - Guide complet pour les développeurs Ethereum
- **[Web3 University](https://www.web3.university/)** - Cours gratuits sur Web3
- **[LearnWeb3](https://learnweb3.io/)** - Tutoriels interactifs Web3

### Apprendre Next.js

- **[Next.js Documentation](https://nextjs.org/docs)** - Documentation officielle
- **[Next.js Learn](https://nextjs.org/learn)** - Tutoriels interactifs
- **[Next.js Examples](https://github.com/vercel/next.js/tree/canary/examples)** - Exemples de projets

### Apprendre TypeScript

- **[TypeScript Documentation](https://www.typescriptlang.org/docs/)** - Documentation officielle
- **[TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)** - Guide approfondi

### Apprendre Tailwind CSS

- **[Tailwind CSS Documentation](https://tailwindcss.com/docs)** - Documentation officielle
- **[Tailwind UI Components](https://tailwindui.com/)** - Composants UI prêts à l'emploi

---

**Dernière mise à jour:** Avril 2026
