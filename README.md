# SEWA English Learning App

Application mobile d'apprentissage d'anglais inspirée de Duolingo, développée pour l'école SEWA.

## 🏗️ Architecture

Ce projet est un monorepo géré par **Turborepo** et **pnpm** contenant:

### 📱 Applications

- **apps/mobile** - Application mobile React Native + Expo
- **apps/backend** - API Backend Next.js 15 + Vercel AI SDK

### 📦 Packages Partagés

- **packages/shared** - Types TypeScript, constantes et utils partagés
- **packages/ui** - Composants UI réutilisables

## 🚀 Stack Technique

### Frontend Mobile
- ⚛️ **React Native** + **Expo** - Framework mobile multiplateforme
- 📘 **TypeScript** - Typage statique
- 🎨 **NativeWind** - Tailwind CSS pour React Native
- 🧭 **React Navigation** - Navigation
- 🐻 **Zustand** - State management
- ✨ **React Native Reanimated** - Animations fluides
- 🎵 **Expo AV** - Audio/vidéo pour prononciation

### Backend
- ⚡ **Next.js 15** - App Router + API Routes
- 🤖 **Vercel AI SDK** - Intelligence artificielle (corrections, suggestions)
- 🗄️ **Prisma** - ORM TypeScript-first
- 🐘 **PostgreSQL** - Base de données
- 🔐 **NextAuth.js** - Authentification
- ☁️ **Vercel Functions** - Serverless

## 📋 Prérequis

- Node.js >= 20.0.0
- pnpm >= 9.0.0
- Expo Go (sur votre téléphone) ou émulateur Android/iOS

## 🛠️ Installation

```bash
# Installer les dépendances
pnpm install

# Configurer les variables d'environnement
cp apps/backend/.env.example apps/backend/.env
```

## 🎯 Démarrage

```bash
# Démarrer tout le monorepo en mode dev
pnpm dev

# Ou démarrer individuellement:
pnpm dev:mobile   # Application mobile
pnpm dev:backend  # API Backend
```

## 📱 Fonctionnalités Prévues

### Phase 1 - MVP
- ✅ Authentification utilisateur
- ✅ Leçons interactives (vocabulaire, grammaire)
- ✅ Exercices de prononciation
- ✅ Système de points et progression
- ✅ Quiz quotidiens

### Phase 2
- 🎯 Système de niveaux (A1 → C2)
- 🏆 Badges et achievements
- 👥 Mode multijoueur
- 📊 Statistiques détaillées
- 🔔 Notifications de rappel

### Phase 3
- 🎤 Reconnaissance vocale avancée
- 💬 Chatbot IA pour conversation
- 📚 Stories interactives
- 🌍 Mode hors ligne

## 📄 License

MIT © SEWA English School
