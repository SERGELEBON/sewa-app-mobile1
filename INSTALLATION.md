# 🔧 GUIDE D'INSTALLATION DÉTAILLÉ

## ⚠️ IMPORTANT: À lire avant de commencer

Ce guide vous accompagne étape par étape pour installer et configurer l'application SEWA d'apprentissage d'anglais.

**Temps estimé**: 30-45 minutes  
**Niveau**: Débutant/Intermédiaire

---

## 📋 PRÉREQUIS

### 1. Vérifier Node.js
```bash
node --version
# Doit afficher: v20.x.x ou supérieur
# Si version < 20, télécharger: https://nodejs.org
```

### 2. Installer pnpm
```bash
# Installation globale de pnpm
npm install -g pnpm

# Vérifier l'installation
pnpm --version
# Doit afficher: 9.x.x ou supérieur
```

### 3. Installer Git (si pas déjà fait)
```bash
git --version
# Si erreur, installer: https://git-scm.com
```

### 4. Installer PostgreSQL

**Option A: Installation locale (recommandé pour développement)**
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib

# macOS (avec Homebrew)
brew install postgresql@16
brew services start postgresql@16

# Windows
# Télécharger: https://www.postgresql.org/download/windows/
```

**Option B: Base de données cloud (plus simple)**
- Créer un compte Vercel: https://vercel.com
- Aller sur Vercel Dashboard > Storage > Create Database
- Choisir Postgres
- Copier l'URL de connexion

### 5. Obtenir une clé API Anthropic (Claude)
```bash
# 1. Aller sur: https://console.anthropic.com/
# 2. Créer un compte
# 3. Aller dans "API Keys"
# 4. Créer une nouvelle clé
# 5. Copier la clé (commence par sk-ant-...)
```

### 6. Installer Expo Go sur votre téléphone
- **Android**: Google Play Store
- **iOS**: App Store
- Chercher "Expo Go" et installer

---

## 🚀 INSTALLATION PAS À PAS

### Étape 1: Cloner/Accéder au projet
```bash
# Se placer dans le dossier du projet
cd /home/serge/Téléchargements/sewa-app

# Vérifier qu'on est au bon endroit
ls -la
# Vous devez voir: package.json, apps/, packages/
```

### Étape 2: Installer les dépendances
```bash
# Installer toutes les dépendances du monorepo
pnpm install

# Cela peut prendre 5-10 minutes
# Vous verrez un arbre de dépendances s'installer
```

**Si erreur "espace disque insuffisant":**
```bash
# Nettoyer le cache npm/pnpm
pnpm store prune
npm cache clean --force

# Supprimer les anciens node_modules
find . -name "node_modules" -type d -exec rm -rf {} +

# Réessayer
pnpm install
```

### Étape 3: Configurer le Backend

#### 3.1 Créer le fichier .env
```bash
cd apps/backend
cp .env.example .env
```

#### 3.2 Éditer le fichier .env
```bash
# Ouvrir avec votre éditeur favori
nano .env
# ou
code .env
# ou
vim .env
```

#### 3.3 Remplir les variables
```env
# DATABASE_URL
# Remplacer par votre URL PostgreSQL
DATABASE_URL="postgresql://username:password@localhost:5432/sewa_learning"

# NEXTAUTH_SECRET
# Générer un secret aléatoire:
# Aller sur: https://generate-secret.vercel.app/32
# Ou utiliser: openssl rand -base64 32
NEXTAUTH_SECRET="votre-secret-généré-ici"

# NEXTAUTH_URL
# En développement local:
NEXTAUTH_URL="http://localhost:3000"

# ANTHROPIC_API_KEY
# Coller votre clé API Anthropic
ANTHROPIC_API_KEY="sk-ant-votre-clé-ici"

# NODE_ENV
NODE_ENV="development"
```

#### 3.4 Créer la base de données
```bash
# Si PostgreSQL local:
psql -U postgres
CREATE DATABASE sewa_learning;
\q

# Initialiser Prisma
pnpm db:push

# Vérifier que les tables sont créées
pnpm db:studio
# Ouvre une interface web sur http://localhost:5555
```

### Étape 4: Configurer l'App Mobile

#### 4.1 Créer le fichier .env mobile
```bash
cd ../mobile
touch .env
```

#### 4.2 Ajouter l'URL de l'API
```bash
echo 'EXPO_PUBLIC_API_URL=http://localhost:3000/api' > .env

# Si vous utilisez un émulateur Android:
# EXPO_PUBLIC_API_URL=http://10.0.2.2:3000/api

# Si vous testez sur un vrai téléphone (même réseau WiFi):
# Trouver votre IP locale:
# Linux/Mac: ifconfig | grep "inet "
# Windows: ipconfig
# Puis: EXPO_PUBLIC_API_URL=http://VOTRE_IP:3000/api
```

### Étape 5: Lancer l'application

#### 5.1 Démarrer le Backend (Terminal 1)
```bash
# Depuis la racine du projet
cd /home/serge/Téléchargements/sewa-app
pnpm dev:backend

# Attendre que vous voyiez:
# ✓ Starting...
# ✓ Ready in Xs
# ○ Local: http://localhost:3000
```

#### 5.2 Démarrer l'App Mobile (Terminal 2)
```bash
# Ouvrir un NOUVEAU terminal
cd /home/serge/Téléchargements/sewa-app
pnpm dev:mobile

# Attendre que vous voyiez un QR code
# Metro waiting on exp://...
```

#### 5.3 Ouvrir sur votre téléphone
```
1. Ouvrir Expo Go sur votre téléphone
2. Scanner le QR code affiché dans le terminal
   - iOS: Utiliser l'app Appareil photo
   - Android: Scanner depuis Expo Go directement
3. L'app va se charger (peut prendre 1-2 minutes la première fois)
```

---

## ✅ VÉRIFICATION DE L'INSTALLATION

### Test 1: Backend fonctionne
```bash
# Dans un nouveau terminal
curl http://localhost:3000/api/health

# Devrait retourner: {"status":"ok"}
```

### Test 2: Base de données connectée
```bash
cd apps/backend
pnpm db:studio

# Devrait ouvrir http://localhost:5555
# Vous devez voir vos tables: User, Lesson, Exercise, etc.
```

### Test 3: App mobile charge
```
Sur votre téléphone dans Expo Go:
- Vous devez voir l'écran de bienvenue SEWA
- Pas d'erreur rouge
- Si erreur jaune, c'est normal en dev
```

---

## 🐛 PROBLÈMES COURANTS

### Problème 1: "Cannot find module 'next'"
```bash
# Solution:
cd apps/backend
pnpm install
```

### Problème 2: "Prisma Client not generated"
```bash
cd apps/backend
pnpm db:generate
```

### Problème 3: "Port 3000 already in use"
```bash
# Trouver le processus qui utilise le port
lsof -i :3000

# Tuer le processus
kill -9 PID

# Ou changer le port:
# Dans apps/backend/package.json:
# "dev": "next dev -p 3001"
```

### Problème 4: "Cannot connect to database"
```bash
# Vérifier que PostgreSQL tourne:
sudo systemctl status postgresql

# Si arrêté, démarrer:
sudo systemctl start postgresql

# Vérifier l'URL dans .env:
# Le format doit être:
# postgresql://user:password@host:port/database
```

### Problème 5: Expo Go ne trouve pas l'app
```bash
# S'assurer que téléphone et PC sont sur le même WiFi
# Redémarrer le serveur Expo:
cd apps/mobile
pnpm start --clear

# Ou utiliser le mode Tunnel (plus lent):
pnpm start --tunnel
```

### Problème 6: "Espace disque insuffisant"
```bash
# Nettoyer les caches:
pnpm store prune
npm cache clean --force
docker system prune -a  # Si vous utilisez Docker

# Supprimer les builds:
rm -rf apps/backend/.next
rm -rf apps/mobile/.expo

# Réinstaller:
pnpm install
```

---

## 📱 DÉVELOPPEMENT

### Commandes utiles

```bash
# Depuis la racine du projet:

# Tout démarrer en une fois (mode TUI Turbo)
pnpm dev

# Backend seulement
pnpm dev:backend

# Mobile seulement
pnpm dev:mobile

# Linter (vérifier le code)
pnpm lint

# Formater le code
pnpm format

# Nettoyer tout
pnpm clean

# Voir la base de données
cd apps/backend && pnpm db:studio
```

### Hot Reload
- **Backend**: Sauvegardez un fichier → Recharge automatiquement
- **Mobile**: Sauvegardez un fichier → L'app se recharge sur votre téléphone
- Commandes dans Expo:
  - `r` - Recharger l'app
  - `m` - Ouvrir le menu dev
  - `j` - Ouvrir le debugger

---

## 🎯 PROCHAINES ÉTAPES

Une fois l'installation réussie:

1. **Lire PLAN.md** - Comprendre l'architecture complète
2. **Lire DEVELOPMENT.md** - Guide de développement
3. **Commencer par les issues** - Voir les tâches dans GitHub Issues
4. **Rejoindre le channel Slack/Discord** - Pour l'aide de l'équipe

---

## 📞 BESOIN D'AIDE?

Si vous êtes bloqué:
1. Vérifiez la section "Problèmes courants" ci-dessus
2. Relisez le PLAN.md
3. Contactez: guehipoegnansergej@gmail.com

**Note**: Gardez ce fichier ouvert pendant votre premier lancement!
