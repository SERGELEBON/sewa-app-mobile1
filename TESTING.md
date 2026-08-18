# 🧪 Guide de Test - SEWA Learning App

## 📋 Prérequis

### 1. Libérer de l'espace disque
```bash
# Vérifier l'espace disque
df -h

# Nettoyer les caches npm/pnpm
pnpm store prune
npm cache clean --force

# Nettoyer Docker (si utilisé)
docker system prune -a

# Supprimer les anciens node_modules si nécessaire
find . -name "node_modules" -type d -prune -exec rm -rf '{}' +
```

### 2. Installer PostgreSQL
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib

# Démarrer PostgreSQL
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Créer la base de données
sudo -u postgres psql
CREATE DATABASE sewa_learning;
CREATE USER sewa_user WITH PASSWORD 'sewa_password';
GRANT ALL PRIVILEGES ON DATABASE sewa_learning TO sewa_user;
\q
```

### 3. Mettre à jour l'URL de base de données
Éditer `/home/serge/Téléchargements/sewa-app/apps/backend/.env`:
```env
DATABASE_URL="postgresql://sewa_user:sewa_password@localhost:5432/sewa_learning?schema=public"
```

---

## 🚀 ÉTAPE 1: Installer les dépendances

```bash
cd /home/serge/Téléchargements/sewa-app

# Installer toutes les dépendances du monorepo
pnpm install
```

**Si l'installation échoue à cause de l'espace disque**, libérer plus d'espace ou installer uniquement le backend:

```bash
cd apps/backend
npm install
```

---

## 🗄️ ÉTAPE 2: Configurer la base de données

```bash
cd /home/serge/Téléchargements/sewa-app/apps/backend

# Générer le client Prisma
pnpm db:generate
# ou
npx prisma generate

# Créer les tables dans la base de données
pnpm db:push
# ou
npx prisma db push

# (Optionnel) Voir la base de données dans Prisma Studio
pnpm db:studio
# ou
npx prisma studio
```

---

## 🖥️ ÉTAPE 3: Démarrer le backend

```bash
cd /home/serge/Téléchargements/sewa-app/apps/backend

# Démarrer le serveur Next.js
pnpm dev
# ou
npm run dev
```

Le backend devrait démarrer sur **http://localhost:3000**

### Tester le backend

```bash
# Test de santé
curl http://localhost:3000/api/health

# Devrait retourner:
# {"status":"ok","timestamp":"...","database":"connected"}
```

---

## 📱 ÉTAPE 4: Démarrer l'app mobile

### Option A: Émulateur Android (recommandé pour tests)

**Installer Android Studio** (si pas déjà fait):
1. Télécharger: https://developer.android.com/studio
2. Installer Android SDK
3. Créer un AVD (Android Virtual Device)

**Démarrer l'émulateur**:
```bash
# Lister les AVD disponibles
emulator -list-avds

# Démarrer un émulateur
emulator -avd Pixel_5_API_34 &
# (Remplacer par le nom de votre AVD)
```

**Lancer l'app**:
```bash
cd /home/serge/Téléchargements/sewa-app/apps/mobile

# Démarrer Metro bundler
pnpm start

# Dans un autre terminal, lancer sur Android
pnpm android
```

### Option B: Téléphone physique (Android/iOS)

1. **Installer Expo Go** sur votre téléphone
   - Android: Google Play Store
   - iOS: App Store

2. **Assurer que téléphone et PC sont sur le même WiFi**

3. **Démarrer l'app**:
```bash
cd /home/serge/Téléchargements/sewa-app/apps/mobile

pnpm start
# Scanner le QR code avec Expo Go
```

### Option C: Émulateur iOS (macOS uniquement)

```bash
pnpm ios
```

---

## 🧪 ÉTAPE 5: Tester le flux complet

### 1. Écran Welcome
- ✅ Logo SEWA affiché
- ✅ Texte "Learn English. Build Your Future."
- ✅ Bouton "Start Learning" visible
- ✅ Lien "I already have an account"
- ✅ Stats footer (12,500+ students, 4.9★)

### 2. Test Sign Up (Inscription)

**Action**: Cliquer sur "Start Learning"

**Écran attendu**:
- ✅ Icône graduation cap gold
- ✅ Formulaire avec: Name, Email, Password, Confirm Password
- ✅ Checkbox accepter les termes
- ✅ Bouton "Create Account" (gold)
- ✅ Options social login (Google, Apple)

**Test de validation**:
```
Cas 1 - Champs vides:
- Laisser tout vide → Erreurs s'affichent

Cas 2 - Email invalide:
- Name: "Test User"
- Email: "invalidemail"
- Password: "123456"
- Confirm: "123456"
→ Erreur "Email is invalid"

Cas 3 - Mots de passe différents:
- Password: "123456"
- Confirm: "654321"
→ Erreur "Passwords do not match"

Cas 4 - Sans accepter les termes:
- Remplir correctement
- Ne pas cocher la checkbox
→ Alert "You must accept terms..."

Cas 5 - Inscription réussie:
- Name: "Kofi Mensah"
- Email: "kofi@example.com"
- Password: "password123"
- Confirm: "password123"
- ✅ Cocher les termes
→ Devrait naviguer vers Home screen
```

**Vérifier dans la base de données**:
```bash
cd apps/backend
npx prisma studio

# Aller sur table "users"
# Vérifier qu'un utilisateur "Kofi Mensah" existe
```

### 3. Test Sign In (Connexion)

**Action**: Depuis Welcome, cliquer "I already have an account"

**Écran attendu**:
- ✅ Formulaire Email + Password
- ✅ Lien "Forgot Password?"
- ✅ Bouton "Sign In" (bleu)
- ✅ Options social login

**Test de validation**:
```
Cas 1 - Identifiants incorrects:
- Email: "wrong@example.com"
- Password: "wrongpassword"
→ Alert "Invalid email or password"

Cas 2 - Connexion réussie:
- Email: "kofi@example.com"
- Password: "password123"
→ Devrait naviguer vers Home screen
→ Devrait afficher "Welcome Back!"
→ Nom et email affichés
```

### 4. Test de persistance

**Test**: Fermer l'app et la rouvrir
- ❌ Devrait retourner au Welcome (pas de persistance pour l'instant)
- ℹ️ La persistance du token sera ajoutée plus tard avec AsyncStorage

---

## 🐛 Dépannage

### Problème: "No space left on device"
```bash
# Nettoyer les caches
pnpm store prune
npm cache clean --force

# Supprimer node_modules et réinstaller
rm -rf node_modules apps/*/node_modules
pnpm install
```

### Problème: "Cannot connect to database"
```bash
# Vérifier que PostgreSQL tourne
sudo systemctl status postgresql

# Démarrer si arrêté
sudo systemctl start postgresql

# Tester la connexion
psql -U sewa_user -d sewa_learning -h localhost
```

### Problème: "Prisma Client not generated"
```bash
cd apps/backend
npx prisma generate
```

### Problème: Backend ne démarre pas (port 3000 occupé)
```bash
# Trouver le processus
lsof -i :3000

# Tuer le processus
kill -9 PID

# Ou changer le port dans package.json
"dev": "next dev -p 3001"
```

### Problème: Expo ne se connecte pas au backend
```bash
# Vérifier que le backend tourne
curl http://localhost:3000/api/health

# Sur Android émulateur, utiliser:
# Dans apps/mobile/utils/api.ts changer:
# const API_BASE_URL = 'http://10.0.2.2:3000/api';

# Sur téléphone physique, utiliser l'IP locale du PC:
# Trouver votre IP:
ifconfig | grep "inet "
# Puis mettre dans api.ts:
# const API_BASE_URL = 'http://VOTRE_IP:3000/api';
```

---

## ✅ Checklist de test complète

- [ ] Backend démarre sans erreur
- [ ] `/api/health` retourne status "ok"
- [ ] Base de données connectée
- [ ] Tables Prisma créées
- [ ] App mobile démarre
- [ ] Welcome screen s'affiche correctement
- [ ] Navigation vers Sign Up fonctionne
- [ ] Validation des formulaires fonctionne
- [ ] Inscription crée un utilisateur en BDD
- [ ] Token JWT est généré
- [ ] Navigation vers Home après signup
- [ ] Navigation vers Sign In fonctionne
- [ ] Connexion avec credentials valides fonctionne
- [ ] Home screen affiche les infos utilisateur
- [ ] Logout ramène au Welcome screen

---

## 📊 Prochaines étapes après les tests

1. **Ajouter la persistance du token** (AsyncStorage)
2. **Créer les écrans Learning Roadmap, Courses, Profile**
3. **Implémenter les leçons et exercices**
4. **Ajouter l'intégration IA (Claude)**
5. **Implémenter le système de progression et XP**
6. **Ajouter les notifications push**
7. **Mode hors ligne**

---

Bon test ! 🚀
