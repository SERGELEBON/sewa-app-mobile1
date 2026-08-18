# 🛠️ STACK TECHNIQUE DÉTAILLÉE

## Vue d'ensemble

| Catégorie | Technologies |
|-----------|--------------|
| **Monorepo** | Turborepo + pnpm workspaces |
| **Mobile** | React Native 0.76 + Expo SDK 52 |
| **Backend** | Next.js 15 + Vercel Functions |
| **Base de données** | PostgreSQL + Prisma ORM |
| **IA** | Vercel AI SDK + Claude (Anthropic) |
| **Auth** | NextAuth.js v5 |
| **Styling** | NativeWind (Tailwind CSS) |
| **State** | Zustand |
| **Navigation** | Expo Router |

---

## 📱 FRONTEND MOBILE

### React Native + Expo
**Pourquoi ?**
- ✅ Code partagé iOS/Android (90%+)
- ✅ Updates OTA (sans passer par stores)
- ✅ Écosystème riche de modules natifs
- ✅ Dev expérience excellente
- ✅ Gratuit et open source

**Fichiers clés:**
```
apps/mobile/
├── app/              # Expo Router (navigation file-based)
├── components/       # Composants réutilisables
├── screens/          # Écrans complets
├── hooks/            # Custom React hooks
└── store/            # State management Zustand
```

### TypeScript
**Pourquoi ?**
- ✅ Typage statique → moins de bugs
- ✅ Autocomplete dans l'IDE
- ✅ Refactoring plus sûr
- ✅ Code auto-documenté

### NativeWind (Tailwind CSS pour React Native)
**Pourquoi ?**
- ✅ Même syntaxe que Tailwind web
- ✅ Pas de StyleSheet à écrire
- ✅ Responsive design facile
- ✅ Dark mode natif

**Exemple:**
```tsx
<View className="flex-1 bg-white dark:bg-gray-900">
  <Text className="text-2xl font-bold text-green-500">
    Hello SEWA
  </Text>
</View>
```

### Zustand (State Management)
**Pourquoi ?**
- ✅ Plus simple que Redux
- ✅ Moins de boilerplate
- ✅ API moderne avec hooks
- ✅ Excellent pour React Native

**Exemple:**
```typescript
// store/userStore.ts
import { create } from 'zustand';

interface UserStore {
  user: User | null;
  xp: number;
  addXP: (points: number) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  xp: 0,
  addXP: (points) => set((state) => ({ xp: state.xp + points })),
}));

// Dans un composant:
const { xp, addXP } = useUserStore();
```

### Expo Router (Navigation)
**Pourquoi ?**
- ✅ Navigation file-based (comme Next.js)
- ✅ Deep linking automatique
- ✅ Type-safe routing
- ✅ Layouts partagés

**Structure:**
```
app/
├── (auth)/
│   ├── login.tsx       # /login
│   └── register.tsx    # /register
├── (tabs)/
│   ├── _layout.tsx     # Tab navigator
│   ├── index.tsx       # Home tab
│   ├── lessons.tsx     # Lessons tab
│   └── profile.tsx     # Profile tab
└── lesson/
    └── [id].tsx        # /lesson/123 (dynamic route)
```

### React Native Reanimated
**Pourquoi ?**
- ✅ Animations 60fps sur UI thread
- ✅ Gestes fluides
- ✅ API moderne avec Worklets

**Exemple:**
```tsx
import Animated, { FadeIn, SlideInRight } from 'react-native-reanimated';

<Animated.View entering={FadeIn.duration(300)}>
  <Text>Smooth animation!</Text>
</Animated.View>
```

### Expo AV (Audio/Vidéo)
**Pourquoi ?**
- ✅ Lecture audio pour prononciation
- ✅ Enregistrement vocal
- ✅ API simple et cohérente

**Exemple:**
```tsx
import { Audio } from 'expo-av';

const sound = new Audio.Sound();
await sound.loadAsync({ uri: audioUrl });
await sound.playAsync();
```

---

## ⚙️ BACKEND API

### Next.js 15 (App Router)
**Pourquoi ?**
- ✅ Full-stack framework moderne
- ✅ API Routes serverless
- ✅ Edge runtime pour vitesse
- ✅ Déploiement Vercel en 1 clic

**Structure:**
```
apps/backend/app/
├── api/
│   ├── auth/
│   │   ├── login/route.ts
│   │   └── register/route.ts
│   ├── lessons/
│   │   ├── route.ts          # GET /api/lessons
│   │   └── [id]/route.ts     # GET /api/lessons/123
│   ├── ai/
│   │   ├── pronunciation/route.ts
│   │   └── hint/route.ts
│   └── health/route.ts
└── page.tsx                   # Landing page
```

**Exemple de Route:**
```typescript
// app/api/lessons/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
  const lessons = await prisma.lesson.findMany({
    where: { level: 'A1' },
    include: { exercises: true },
  });
  
  return NextResponse.json({ success: true, data: lessons });
}
```

### Prisma ORM
**Pourquoi ?**
- ✅ Type-safe queries
- ✅ Migrations automatiques
- ✅ Studio visuel pour données
- ✅ Auto-completion parfaite

**Schéma:**
```prisma
// prisma/schema.prisma
model User {
  id            String   @id @default(cuid())
  email         String   @unique
  name          String
  passwordHash  String
  level         Level    @default(A1)
  totalXP       Int      @default(0)
  currentStreak Int      @default(0)
  progress      UserProgress[]
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

model Lesson {
  id          String     @id @default(cuid())
  title       String
  level       Level
  xpReward    Int        @default(10)
  exercises   Exercise[]
  userProgress UserProgress[]
}

enum Level {
  A1
  A2
  B1
  B2
  C1
  C2
}
```

**Utilisation:**
```typescript
// Récupérer un utilisateur avec sa progression
const user = await prisma.user.findUnique({
  where: { id: userId },
  include: {
    progress: {
      include: { lesson: true }
    }
  }
});

// Auto-completion pour tout! ✨
```

### Vercel AI SDK + Claude
**Pourquoi ?**
- ✅ Claude 3.7 Sonnet (meilleur modèle pour enseignement)
- ✅ API unifiée pour tous les providers
- ✅ Streaming natif
- ✅ Tool calling (function calling)

**Exemples d'utilisation:**

**1. Corriger une prononciation:**
```typescript
// app/api/ai/pronunciation/route.ts
import { anthropic } from '@ai-sdk/anthropic';
import { generateText } from 'ai';

export async function POST(req: Request) {
  const { audioTranscript, expectedText } = await req.json();
  
  const { text } = await generateText({
    model: anthropic('claude-3-7-sonnet-20250219'),
    system: 'Tu es un professeur d\'anglais expert en prononciation.',
    prompt: `
      L'élève devait dire: "${expectedText}"
      Il a dit: "${audioTranscript}"
      
      Donne-lui un feedback constructif sur sa prononciation.
    `,
  });
  
  return Response.json({ feedback: text });
}
```

**2. Générer un indice intelligent:**
```typescript
// app/api/ai/hint/route.ts
import { anthropic } from '@ai-sdk/anthropic';
import { streamText } from 'ai';

export async function POST(req: Request) {
  const { question, userAnswer } = await req.json();
  
  const result = streamText({
    model: anthropic('claude-3-7-sonnet-20250219'),
    prompt: `
      Question: ${question}
      Réponse de l'élève: ${userAnswer}
      
      Donne un indice subtil sans donner la réponse directement.
    `,
  });
  
  return result.toDataStreamResponse();
}
```

**3. Expliquer une règle grammaticale:**
```typescript
import { generateObject } from 'ai';
import { z } from 'zod';

const explanation = await generateObject({
  model: anthropic('claude-3-7-sonnet-20250219'),
  schema: z.object({
    rule: z.string(),
    examples: z.array(z.string()),
    commonMistakes: z.array(z.string()),
    tips: z.array(z.string()),
  }),
  prompt: `Explique le present perfect en anglais.`,
});

// Réponse structurée et typée! ✨
```

### NextAuth.js v5
**Pourquoi ?**
- ✅ Auth simple et sécurisée
- ✅ JWT + Sessions
- ✅ OAuth providers (Google, etc.)
- ✅ Edge compatible

**Configuration:**
```typescript
// lib/auth.ts
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { prisma } from './db';
import bcrypt from 'bcryptjs';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });
        
        if (!user) return null;
        
        const valid = await bcrypt.compare(
          credentials.password,
          user.passwordHash
        );
        
        if (!valid) return null;
        
        return { id: user.id, email: user.email, name: user.name };
      },
    }),
  ],
  session: { strategy: 'jwt' },
});
```

---

## 📦 PACKAGES PARTAGÉS

### @sewa/shared
Contient tout le code partagé entre mobile et backend:

**Types:**
```typescript
export interface User {
  id: string;
  email: string;
  level: UserLevel;
  totalXP: number;
}

export enum ExerciseType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  FILL_BLANK = 'FILL_BLANK',
  TRANSLATION = 'TRANSLATION',
  // ...
}
```

**Constantes:**
```typescript
export const XP_REWARDS = {
  LESSON_COMPLETE: 10,
  PERFECT_LESSON: 20,
  DAILY_GOAL: 5,
} as const;

export const API_ENDPOINTS = {
  LESSONS: '/api/lessons',
  PROGRESS: '/api/progress',
} as const;
```

**Utils:**
```typescript
export function calculateLevel(xp: number): UserLevel {
  if (xp < 500) return 'A1';
  // ...
}
```

**Importation:**
```typescript
// Dans mobile ou backend:
import { User, XP_REWARDS, calculateLevel } from '@sewa/shared';
```

---

## 🚀 DÉPLOIEMENT

### Vercel (Backend)
```bash
# Installation Vercel CLI
pnpm add -g vercel

# Login
vercel login

# Deploy
cd apps/backend
vercel

# Production
vercel --prod
```

**Configuration automatique:**
- ✅ Build Next.js
- ✅ Serverless functions
- ✅ Edge network global
- ✅ HTTPS gratuit
- ✅ Preview deployments sur chaque commit

### EAS (Expo Application Services) - Mobile

**Build iOS/Android:**
```bash
cd apps/mobile

# Installation
npm install -g eas-cli
eas login

# Configuration
eas build:configure

# Build
eas build --platform ios
eas build --platform android

# Submit aux stores
eas submit --platform ios
eas submit --platform android
```

---

## 📊 MONITORING & ANALYTICS

### Vercel Analytics
- ✅ Web Vitals automatiques
- ✅ Real User Monitoring
- ✅ Function logs

### Sentry (à ajouter)
- Crash reporting mobile
- Error tracking backend
- Performance monitoring

### Posthog (à ajouter)
- Analytics utilisateur
- Feature flags
- A/B testing

---

## 🔒 SÉCURITÉ

### Backend
- ✅ Passwords hashés avec bcrypt
- ✅ JWT tokens sécurisés
- ✅ CORS configuré
- ✅ Rate limiting (à ajouter)
- ✅ Input validation avec Zod

### Mobile
- ✅ Secure storage pour tokens
- ✅ HTTPS uniquement
- ✅ Pas de secrets dans le code

---

## 📈 PERFORMANCE

### Backend
- ✅ Edge runtime (latence <50ms)
- ✅ Database connection pooling
- ✅ Response caching

### Mobile
- ✅ Image optimization
- ✅ Lazy loading
- ✅ Liste virtualisées (FlatList)
- ✅ Memoization avec React.memo

---

## 🧪 TESTS (à ajouter)

### Backend
- Jest + Vitest
- Tests d'intégration API
- Tests Prisma

### Mobile
- Jest + React Native Testing Library
- E2E avec Detox

---

Cette stack est moderne, scalable et utilisée par des milliers d'apps en production. Vous avez toutes les meilleures pratiques intégrées! 🚀
