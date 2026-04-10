# 🟢 AnonSwap - DEX Décentralisé et Anonyme

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)

**AnonSwap** est un échange décentralisé (DEX) open-source axé sur la confidentialité qui permet aux utilisateurs d'échanger des cryptomonnaies de manière anonyme sur plusieurs blockchains sans KYC.

## ✨ Fonctionnalités

- 🔒 **100% Anonyme** - Aucune collecte de données, aucun KYC, aucun compte
- 🌐 **Multi-Chaînes** - Support pour Ethereum, Base, Arbitrum, Polygon et plus
- 💼 **Multi-Portefeuilles** - Compatible avec MetaMask, Coinbase Wallet, WalletConnect, Trust Wallet
- 🔐 **Non-Custodial** - Vous gardez toujours le contrôle de vos fonds
- 🌍 **Support Tor** - Détection automatique du navigateur Tor pour une confidentialité maximale
- 🎨 **Interface Moderne** - UI/UX propre et réactive avec mode sombre
- 🚀 **Auto-Hébergeable** - Déployez votre propre instance facilement

## 🏗️ Stack Technique

- **Framework:** Next.js 15 (App Router)
- **Langage:** TypeScript
- **Styling:** Tailwind CSS
- **Wallet Integration:** Reown AppKit (WalletConnect v3)
- **Blockchain:** wagmi, viem
- **API:** CoinCap (prix des tokens)

## 📋 Prérequis

- Node.js 18+ ou Bun
- Un Project ID WalletConnect (gratuit)

## 🚀 Installation Rapide

### 1. Cloner le Dépôt

```bash
git clone https://github.com/mehdi-berel/anon-swap.git
cd anon-swap
```

### 2. Installer les Dépendances

```bash
npm install
# ou
bun install
```

### 3. Configuration de l'Environnement

Créez un fichier `.env.local` à la racine du projet :

```bash
cp .env.example .env.local
```

Éditez `.env.local` et ajoutez votre WalletConnect Project ID :

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=votre_project_id_ici
```

**Comment obtenir un Project ID WalletConnect :**
1. Allez sur [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Créez un compte gratuit
3. Créez un nouveau projet
4. Copiez votre Project ID

### 4. Lancer le Serveur de Développement

```bash
npm run dev
# ou
bun dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🌍 Déploiement

### Option 1: Vercel (Le Plus Simple)

**Avantages:** Gratuit, déploiement en 1 clic, SSL automatique, CDN global

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/mehdi-berel/anon-swap)

**Étapes:**
1. Fork le repository sur GitHub
2. Connectez-vous à [Vercel](https://vercel.com)
3. Importez votre fork et ajoutez `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
4. Déployez !

**Domaine personnalisé:** Vercel Dashboard → Settings → Domains

---

### Option 2: Docker (Recommandé pour VPS)

**Avantages:** Isolation, portable, facile à gérer

**Installation Docker:**
```bash
# Installer Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Installer Docker Compose
sudo apt-get install docker-compose-plugin
```

**Déploiement:**
```bash
# Cloner le repo
git clone https://github.com/votre-username/anonswap.git
cd anonswap

# Créer .env
echo "NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=votre_id" > .env

# Lancer avec Docker Compose
docker-compose up -d

# Vérifier les logs
docker-compose logs -f
```

**Commandes utiles:**
```bash
docker-compose down              # Arrêter
docker-compose restart           # Redémarrer
docker-compose up -d --build     # Mettre à jour
```

---

### Option 3: VPS Manuel (Ubuntu/Debian)

**Avantages:** Contrôle total, pas de vendor lock-in

**1. Préparer le serveur:**
```bash
# Mettre à jour
sudo apt update && sudo apt upgrade -y

# Installer Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Installer PM2
sudo npm install -g pm2
```

**2. Cloner et configurer:**
```bash
cd /var/www
sudo git clone https://github.com/votre-username/anonswap.git
cd anonswap
sudo npm install

# Créer .env.local
sudo nano .env.local
# Ajouter: NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=votre_id
```

**3. Build et démarrer:**
```bash
sudo npm run build
sudo pm2 start npm --name "anonswap" -- start
sudo pm2 save
sudo pm2 startup
```

**4. Nginx (Reverse Proxy):**
```bash
sudo apt install nginx -y
sudo nano /etc/nginx/sites-available/anonswap
```

Ajoutez:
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

```bash
sudo ln -s /etc/nginx/sites-available/anonswap /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

**5. SSL avec Let's Encrypt:**
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d votre-domaine.com
```

---

### Option 4: Netlify

```bash
npm run build
npm install -g netlify-cli
netlify deploy --prod
```

Configurez `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` dans Netlify Dashboard.

---

### 🔒 Sécurité Post-Déploiement

**Firewall (UFW):**
```bash
sudo ufw enable
sudo ufw allow 22/tcp   # SSH
sudo ufw allow 80/tcp   # HTTP
sudo ufw allow 443/tcp  # HTTPS
```

**Fail2Ban:**
```bash
sudo apt install fail2ban -y
sudo systemctl enable fail2ban
```

**Mises à jour automatiques:**
```bash
sudo apt install unattended-upgrades -y
sudo dpkg-reconfigure -plow unattended-upgrades
```

## 🔧 Configuration

### Variables d'Environnement

| Variable | Description | Requis |
|----------|-------------|--------|
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | Votre WalletConnect Project ID | ✅ Oui |

### Personnalisation

#### Changer les Chaînes Supportées

Éditez `src/context/Web3Provider.tsx` :

```typescript
const chains = [mainnet, base, arbitrum, polygon, optimism, bsc, avalanche];
```

#### Modifier le Thème

Les couleurs sont dans `tailwind.config.ts` et utilisent la palette `emerald/green`.

#### Ajouter des Langues

Actuellement en français. Pour ajouter d'autres langues, créez un système i18n.

## 📁 Structure du Projet

```
anonswap/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── api/          # API routes (proxy CoinCap)
│   │   ├── privacy/      # Page politique de confidentialité
│   │   └── layout.tsx    # Layout principal
│   ├── components/       # Composants React
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── SwapCard.tsx
│   │   └── PrivacyBanner.tsx
│   ├── context/          # React Context (Web3)
│   └── hooks/            # Custom hooks
├── public/               # Assets statiques
├── .env.example          # Template variables d'environnement
└── package.json
```

## 🔒 Confidentialité et Sécurité

### Ce Que Nous NE Collectons PAS

- ❌ Aucune adresse e-mail
- ❌ Aucune information personnelle
- ❌ Aucun KYC/vérification d'identité
- ❌ Aucune adresse IP (pas de logs)
- ❌ Aucun cookie de suivi
- ❌ Aucune analyse utilisateur

### Fonctionnalités de Sécurité

- Headers de sécurité HTTP configurés
- Pas de télémétrie Next.js
- Support natif du navigateur Tor
- Non-custodial (pas de garde de fonds)
- Code open-source et auditable

### Recommandations pour les Utilisateurs

1. **Utilisez le Navigateur Tor** pour un anonymat maximal
2. **Utilisez un VPN** si Tor n'est pas disponible
3. **Utilisez des adresses de portefeuille séparées** pour différentes activités

## 🤝 Contribution

Les contributions sont les bienvenues ! Voici comment contribuer :

### Signaler des Bugs

Créez une issue avec :
- Description claire du problème
- Étapes pour reproduire
- Comportement attendu vs actuel
- Screenshots si applicable
- Environnement (OS, navigateur, Node.js version)

### Proposer des Fonctionnalités

1. Vérifiez les issues existantes
2. Créez une issue avec le tag `enhancement`
3. Décrivez la fonctionnalité et son utilité
4. Attendez les retours avant de développer

### Pull Requests

1. **Fork** le repository
2. **Créez une branche** depuis `main`:
   ```bash
   git checkout -b feature/ma-fonctionnalite
   ```
3. **Faites vos changements** en suivant les standards
4. **Testez** localement
5. **Commit** avec des messages clairs:
   ```bash
   git commit -m "feat: ajoute support pour Optimism"
   ```
6. **Push** vers votre fork:
   ```bash
   git push origin feature/ma-fonctionnalite
   ```
7. **Ouvrez une Pull Request** vers `main`

### Standards de Code

**Style:**
- TypeScript pour tout nouveau code
- ESLint configuré
- Prettier pour le formatage
- camelCase pour variables/fonctions
- PascalCase pour composants React

**Commits (Conventional Commits):**
- `feat:` - Nouvelle fonctionnalité
- `fix:` - Correction de bug
- `docs:` - Documentation
- `style:` - Formatage
- `refactor:` - Refactoring
- `test:` - Tests
- `chore:` - Maintenance

**Styling:**
- Tailwind CSS uniquement
- Thème `emerald/green`
- Compatible dark mode
- Responsive (mobile, tablette, desktop)

### Tests Avant PR

```bash
npm run build        # Doit build sans erreurs
npm run dev          # Tester localement
```

Vérifiez:
- ✅ Connexion wallet fonctionne
- ✅ Swap modal s'ouvre
- ✅ Pas d'erreurs console
- ✅ Responsive sur mobile
- ✅ Dark mode fonctionne

### Règles de Sécurité

**IMPORTANT:** AnonSwap est axé sur la confidentialité.

- ❌ Pas de tracking/analytics
- ❌ Pas de collecte de données
- ❌ Pas de services tiers non essentiels
- ✅ Code open-source et auditable
- ✅ Privacy-first toujours

### Checklist PR

Avant de soumettre :
- [ ] Code build sans erreurs
- [ ] Suit les standards de style
- [ ] Commits suivent la convention
- [ ] Documentation mise à jour
- [ ] Testé sur Chrome, Firefox, Brave
- [ ] Testé en mode sombre et clair
- [ ] Testé sur mobile
- [ ] Aucune régression
- [ ] Respecte les principes de confidentialité

## 📝 License

Ce projet est sous licence MIT - voir le fichier [LICENSE](LICENSE) pour plus de détails.

En contribuant à AnonSwap, vous acceptez que vos contributions soient sous licence MIT.

## 📞 Support

- 🐛 **Issues:** [GitHub Issues](https://github.com/mehdi-berel/anon-swap/issues)
- 💬 **Discussions:** [GitHub Discussions](https://github.com/mehdi-berel/anon-swap/discussions)

## � Remerciements

- [Reown AppKit](https://reown.com/) - Intégration wallet
- [wagmi](https://wagmi.sh/) - React Hooks pour Ethereum
- [CoinCap API](https://coincap.io/) - Données de prix
- [Next.js](https://nextjs.org/) - Framework React
- [Tailwind CSS](https://tailwindcss.com/) - Styling

## ⚠️ Avertissement

Ce logiciel est fourni "tel quel", sans garantie d'aucune sorte. Les utilisateurs sont responsables de la conformité avec les lois et réglementations locales. Les transactions blockchain sont irréversibles - utilisez à vos propres risques.

## 🗺️ Roadmap

- [ ] Intégration 0x API pour les frais d'échange
- [ ] Support des bannières publicitaires
- [ ] Intégration ChangeNow/FixedFloat pour les privacy coins
- [ ] Support multilingue (EN, ES, DE)
- [ ] Mode clair/sombre automatique
- [ ] Historique des transactions
- [ ] Graphiques de prix avancés

---

**Fait avec ❤️ pour la communauté crypto anonyme**
