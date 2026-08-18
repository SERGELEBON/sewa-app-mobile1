# 📱 PLAN COMPLET - SEWA Learning App

## 🎯 OBJECTIF
Créer **SEWA Learning** - une application mobile premium d'apprentissage d'anglais positionnée comme "The Pan African Institute" avec:
- App mobile iOS/Android de niveau Masterclass/Coursera Premium
- Backend API avec intelligence artificielle (Claude AI)
- Système de progression académique et certification
- Positionnement premium et prestigieux (vs style playful Duolingo)

---

## 🏗️ ARCHITECTURE TECHNIQUE

### **Frontend Mobile**
```
Technology: React Native + Expo
Langage: TypeScript
UI/Styling: NativeWind (Tailwind CSS natif)
Navigation: React Navigation v7
State Management: Zustand
Animations: React Native Reanimated
Audio/Video: Expo AV
```

### **Backend API**
```
Framework: Next.js 15 (App Router)
API: Route Handlers
IA: Vercel AI SDK + Claude (Anthropic)
Base de données: PostgreSQL + Prisma ORM
Auth: NextAuth.js v5
Déploiement: Vercel
```

### **Packages Partagés**
```
@sewa/shared: Types TypeScript, constantes, utils
@sewa/ui: Composants UI réutilisables
```

---

## 📂 STRUCTURE DU PROJET

```
sewa-app/
├── apps/
│   ├── mobile/           # App React Native + Expo
│   │   ├── app/          # Navigation (Expo Router)
│   │   ├── components/   # Composants React Native
│   │   ├── screens/      # Écrans de l'app
│   │   ├── hooks/        # Custom hooks
│   │   ├── store/        # Zustand stores
│   │   ├── services/     # API calls
│   │   └── assets/       # Images, sons, fonts
│   │
│   └── backend/          # API Next.js
│       ├── app/
│       │   ├── api/      # API Routes
│       │   │   ├── auth/
│       │   │   ├── lessons/
│       │   │   ├── progress/
│       │   │   ├── ai/
│       │   │   └── leaderboard/
│       │   └── page.tsx
│       ├── prisma/
│       │   └── schema.prisma
│       └── lib/
│           ├── db.ts
│           ├── auth.ts
│           └── ai.ts
│
└── packages/
    ├── shared/           # Code partagé
    │   └── src/
    │       ├── types.ts
    │       ├── constants.ts
    │       └── utils.ts
    │
    └── ui/              # Composants UI
        └── src/
            └── components/
```

---

## 🚀 ÉTAPES D'INSTALLATION

### **Étape 1: Prérequis**
```bash
# Vérifier Node.js (version 20+)
node --version

# Installer pnpm
npm install -g pnpm@latest

# Installer Expo CLI
npm install -g expo-cli

# Installer Expo Go sur votre téléphone (Play Store / App Store)
```

### **Étape 2: Installation des dépendances**
```bash
# Depuis la racine du projet
pnpm install

# Si problème d'espace disque, nettoyer:
pnpm store prune
npm cache clean --force
```

### **Étape 3: Configuration de la base de données**
```bash
# Créer fichier .env dans apps/backend/
cp apps/backend/.env.example apps/backend/.env

# Éditer .env et ajouter votre URL PostgreSQL:
# DATABASE_URL="postgresql://user:password@localhost:5432/sewa_learning"

# Créer les tables
cd apps/backend
pnpm db:push
```

### **Étape 4: Configuration de l'IA**
```bash
# Dans apps/backend/.env, ajouter:
# ANTHROPIC_API_KEY="votre-clé-api-anthropic"

# Obtenir une clé API: https://console.anthropic.com/
```

### **Étape 5: Lancer l'application**
```bash
# Terminal 1 - Backend API
cd apps/backend
pnpm dev
# API disponible sur http://localhost:3000

# Terminal 2 - App Mobile
cd apps/mobile
pnpm dev
# Scanner le QR code avec Expo Go
```

---

## 📱 FONCTIONNALITÉS À DÉVELOPPER

### **Phase 1 - MVP (4 semaines)**

#### Semaine 1: Authentification & Profil
- [x] Setup projet monorepo
- [ ] Écran d'inscription/connexion
- [ ] Profil utilisateur
- [ ] Sélection du niveau (A1-C2)
- [ ] API Auth backend

#### Semaine 2: Leçons de base
- [ ] Liste des leçons par niveau
- [ ] Écran de leçon
- [ ] Types d'exercices:
  - Choix multiples (vocabulaire)
  - Remplir les blancs
  - Traduction simple
- [ ] Système de points XP
- [ ] API Lessons backend

#### Semaine 3: Progression & Gamification
- [ ] Barre de progression
- [ ] Système de streaks (séries quotidiennes)
- [ ] Objectifs quotidiens
- [ ] Écran de statistiques
- [ ] API Progress backend

#### Semaine 4: Audio & IA
- [ ] Exercices d'écoute (listening)
- [ ] Prononciation basique
- [ ] Corrections IA avec Claude
- [ ] Explications contextuelles
- [ ] API AI backend

### **Phase 2 - Améliorations (3 semaines)**

#### Semaine 5-6: Fonctionnalités sociales
- [ ] Classement (leaderboard)
- [ ] Badges et achievements
- [ ] Système d'amis
- [ ] Défis entre amis

#### Semaine 7: Contenu enrichi
- [ ] Plus de types d'exercices:
  - Matching (associer mots/images)
  - Ordering (remettre dans l'ordre)
  - Speaking avancé
- [ ] Stories interactives
- [ ] Quiz quotidiens

### **Phase 3 - Avancé (4 semaines)**

#### Semaine 8-9: IA Conversationnelle
- [ ] Chatbot pour pratiquer
- [ ] Analyse vocale avancée
- [ ] Recommandations personnalisées

#### Semaine 10-11: Finalisation
- [ ] Mode hors ligne
- [ ] Notifications push
- [ ] Optimisation performances
- [ ] Tests utilisateurs
- [ ] Publication App Store/Play Store

---

## 🗄️ SCHÉMA DE BASE DE DONNÉES

```prisma
// Users
User {
  id: string
  email: string
  name: string
  password: string (hashed)
  level: A1|A2|B1|B2|C1|C2
  totalXP: number
  currentStreak: number
  createdAt: datetime
}

// Lessons
Lesson {
  id: string
  title: string
  description: string
  level: A1|A2|B1|B2|C1|C2
  unit: string
  order: number
  exercises: Exercise[]
}

// Exercises
Exercise {
  id: string
  lessonId: string
  type: MULTIPLE_CHOICE|FILL_BLANK|TRANSLATION|LISTENING|SPEAKING
  question: string
  options: json
  correctAnswer: string
  audioUrl: string?
}

// UserProgress
UserProgress {
  userId: string
  lessonId: string
  score: number
  completedAt: datetime
}

// Achievements
Achievement {
  id: string
  userId: string
  type: string
  unlockedAt: datetime
}
```

---

## 🎨 DESIGN DE L'INTERFACE

### Écrans principaux:
1. **Splash Screen** - Logo SEWA
2. **Onboarding** - 3 slides d'introduction
3. **Auth** - Login/Register
4. **Home** - Liste des leçons en arbre
5. **Lesson** - Exercices interactifs
6. **Profile** - Stats, streaks, achievements
7. **Leaderboard** - Classement
8. **Settings** - Paramètres

### Palette de couleurs:
```
Primary: #58CC02 (vert Duolingo)
Secondary: #FF9600 (orange)
Error: #FF4B4B (rouge)
Success: #58CC02 (vert)
Background: #FFFFFF
Text: #4B4B4B
```

---

## 🔐 VARIABLES D'ENVIRONNEMENT

### Backend (.env)
```env
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=your-secret
NEXTAUTH_URL=http://localhost:3000
ANTHROPIC_API_KEY=sk-ant-...
```

### Mobile (.env)
```env
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

---

## 📚 RESSOURCES & DOCUMENTATION

### Docs officielles:
- React Native: https://reactnative.dev
- Expo: https://docs.expo.dev
- Next.js: https://nextjs.org/docs
- Prisma: https://prisma.io/docs
- Vercel AI SDK: https://sdk.vercel.ai/docs
- NativeWind: https://nativewind.dev

### Tutoriels recommandés:
- Expo Router: https://docs.expo.dev/router/introduction/
- React Navigation: https://reactnavigation.org
- Zustand: https://zustand.docs.pmnd.rs

---

## 🐛 TROUBLESHOOTING

### Problème: Espace disque insuffisant
```bash
# Nettoyer le cache
pnpm store prune
npm cache clean --force
rm -rf node_modules
rm -rf apps/*/node_modules
```

### Problème: Port déjà utilisé
```bash
# Changer le port backend
# Dans apps/backend/package.json:
"dev": "next dev -p 3001"
```

### Problème: Expo ne démarre pas
```bash
# Réinitialiser Expo
cd apps/mobile
rm -rf .expo node_modules
pnpm install
pnpm start --clear
```

---

## 📞 SUPPORT

Pour toute question:
- Email: guehipoegnansergej@gmail.com
- Documentation: Voir fichiers DOCS/ du projet

---

## ✅ CHECKLIST AVANT DE COMMENCER

- [ ] Node.js 20+ installé
- [ ] pnpm installé
- [ ] PostgreSQL installé (ou compte Vercel Postgres)
- [ ] Clé API Anthropic obtenue
- [ ] Expo Go installé sur téléphone
- [ ] Git initialisé
- [ ] Compte Vercel créé (pour déploiement)

---

**Prochain fichier à lire: INSTALLATION.md pour le guide pas à pas**
