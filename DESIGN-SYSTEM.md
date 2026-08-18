# 🎨 SEWA Learning - Design System & Brand Guidelines

## 📋 Vue d'ensemble

SEWA Learning est une application mobile d'apprentissage d'anglais premium, positionnée comme "The Pan African Institute" avec un focus sur l'excellence académique et le prestige.

**Positionnement** : Premium, Professionnel, Académique, Prestigieux  
**Public cible** : Apprenants sérieux cherchant l'excellence linguistique  
**Inspiration design** : Masterclass, Coursera Premium, LinkedIn Learning

---

## 🎨 PALETTE DE COULEURS

### Couleurs Principales

```css
/* Background & Surfaces */
--navy-dark: #0A1628;        /* Background principal */
--navy-darker: #0D1B2A;      /* Background alternatif */
--charcoal: #111827;         /* Cards, sections */
--charcoal-light: #1F2937;   /* Cards hover */

/* Accent & CTA */
--gold: #D4AF37;             /* Boutons primaires, badges */
--gold-light: #F5C842;       /* Gold plus clair pour hover */
--gold-dark: #B8941F;        /* Gold plus foncé */

/* Interactif */
--blue-royal: #2563EB;       /* Boutons secondaires, liens */
--blue-royal-dark: #1E3A8A;  /* Hover state */
--blue-accent: #3B82F6;      /* États actifs */

/* Text */
--white: #FFFFFF;            /* Texte principal */
--gray-light: #9CA3AF;       /* Texte secondaire */
--gray-medium: #6B7280;      /* Texte désactivé */
--gray-dark: #4B5563;        /* Texte subtle */
```

### Utilisation des couleurs

| Couleur | Utilisation |
|---------|-------------|
| **Gold (#D4AF37)** | Boutons CTA principaux, badges Premium, éléments de progression, highlights, icônes importantes |
| **Bleu Royal (#2563EB)** | Boutons secondaires, liens, états actifs dans navigation |
| **Navy Dark (#0A1628)** | Background principal de l'app |
| **Charcoal (#111827)** | Cards, containers, input fields |
| **Blanc (#FFFFFF)** | Titres, texte principal |
| **Gris clair (#9CA3AF)** | Sous-titres, labels, texte secondaire |

---

## 🔤 TYPOGRAPHIE

### Font Stack
```css
font-family: 'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

### Hiérarchie Typographique

```css
/* Display - Hero Titles */
.display-large {
  font-size: 48px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

/* Headings */
.h1 {
  font-size: 32px;
  font-weight: 700;
  line-height: 1.2;
}

.h2 {
  font-size: 24px;
  font-weight: 600;
  line-height: 1.3;
}

.h3 {
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
}

/* Body */
.body-large {
  font-size: 18px;
  font-weight: 400;
  line-height: 1.6;
}

.body-medium {
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
}

.body-small {
  font-size: 14px;
  font-weight: 400;
  line-height: 1.5;
}

/* Labels & Captions */
.label {
  font-size: 14px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.caption {
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
}
```

---

## 🧩 COMPOSANTS UI

### 1. Boutons

#### Bouton Primaire (Gold)
```tsx
// Style
background: linear-gradient(135deg, #F5C842 0%, #D4AF37 100%);
border-radius: 16px;
padding: 16px 32px;
font-weight: 600;
font-size: 16px;
color: #0A1628;
box-shadow: 0 4px 12px rgba(213, 175, 55, 0.3);

// Exemple
<button className="bg-gradient-to-br from-gold-light to-gold rounded-2xl px-8 py-4 font-semibold text-navy-dark shadow-lg shadow-gold/30">
  Start Learning →
</button>
```

#### Bouton Secondaire (Bleu)
```tsx
// Style
background: #2563EB;
border-radius: 16px;
padding: 16px 32px;
font-weight: 600;
font-size: 16px;
color: #FFFFFF;

// Exemple
<button className="bg-blue-royal rounded-2xl px-8 py-4 font-semibold text-white">
  Sign In
</button>
```

#### Bouton Tertiaire (Ghost)
```tsx
// Style
background: transparent;
border: 1px solid #4B5563;
border-radius: 12px;
padding: 12px 24px;
color: #9CA3AF;

// Exemple
<button className="border border-gray-dark rounded-xl px-6 py-3 text-gray-light">
  Cancel
</button>
```

### 2. Cards

#### Card Standard
```tsx
background: #111827;
border-radius: 16px;
padding: 24px;
border: 1px solid rgba(255, 255, 255, 0.05);
box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
```

#### Card Premium (avec badge)
```tsx
<div className="bg-charcoal rounded-2xl p-6 border border-white/5 shadow-xl">
  <span className="inline-flex items-center gap-2 bg-gold px-3 py-1 rounded-full text-xs font-bold text-navy-dark">
    ⭐ PREMIUM
  </span>
  {/* Card content */}
</div>
```

#### Card Stats
```tsx
<div className="bg-charcoal rounded-xl p-4 text-center border border-white/5">
  <div className="text-2xl font-bold text-white">1,240</div>
  <div className="text-xs text-gray-light uppercase tracking-wide mt-1">Total XP</div>
</div>
```

### 3. Input Fields

```tsx
<div className="relative">
  <input 
    type="email"
    placeholder="Email Address"
    className="w-full bg-charcoal border border-gray-dark rounded-xl px-4 py-3 text-white placeholder:text-gray-medium focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition"
  />
</div>

// Avec icône (password)
<div className="relative">
  <input 
    type="password"
    placeholder="Password"
    className="w-full bg-charcoal border border-gray-dark rounded-xl px-4 py-3 pr-12 text-white"
  />
  <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-light">
    👁️
  </button>
</div>
```

### 4. Badges

#### Badge Premium
```tsx
<span className="inline-flex items-center gap-1 bg-gold px-3 py-1 rounded-full text-xs font-bold text-navy-dark">
  ⭐ PREMIUM
</span>
```

#### Badge XP
```tsx
<div className="flex items-center gap-2 bg-gradient-to-r from-gold/20 to-gold/10 border border-gold/30 rounded-full px-4 py-2">
  <span className="text-gold text-xl">⚡</span>
  <span className="text-white font-bold">520 XP</span>
</div>
```

#### Badge Status
```tsx
<span className="text-xs uppercase tracking-wider text-gold font-semibold">
  ONGOING CURRICULUM
</span>
```

### 5. Progress Bar

```tsx
<div className="w-full bg-gray-dark/30 rounded-full h-2 overflow-hidden">
  <div 
    className="h-full bg-gradient-to-r from-gold-light to-gold rounded-full transition-all duration-300"
    style={{ width: '65%' }}
  />
</div>

// Avec pourcentage
<div className="flex items-center justify-between mb-2">
  <span className="text-sm text-gray-light">Progress</span>
  <span className="text-sm font-semibold text-gold">65%</span>
</div>
```

### 6. Navigation Bottom

```tsx
<nav className="fixed bottom-0 left-0 right-0 bg-charcoal border-t border-white/5 px-4 py-3">
  <div className="flex items-center justify-around">
    <NavItem icon="🏠" label="Home" />
    <NavItem icon="🗺️" label="Roadmap" active />
    <NavItem icon="📚" label="Courses" />
    <NavItem icon="👤" label="Profile" />
  </div>
</nav>

// NavItem component
<button className={`flex flex-col items-center gap-1 ${active ? 'text-gold' : 'text-gray-light'}`}>
  <span className="text-xl">{icon}</span>
  <span className="text-xs font-medium">{label}</span>
</button>
```

### 7. Learning Path Nodes

#### Node Actif
```tsx
<div className="relative">
  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-royal to-blue-accent border-4 border-gold flex items-center justify-center shadow-lg shadow-gold/30">
    <span className="text-3xl">🎤</span>
  </div>
  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-sm font-medium text-white whitespace-nowrap">
    Interview Prep
  </span>
  <button className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-gold text-navy-dark px-4 py-1 rounded-full text-xs font-bold whitespace-nowrap">
    START
  </button>
</div>
```

#### Node Verrouillé
```tsx
<div className="w-16 h-16 rounded-full bg-gray-dark/30 border-2 border-gray-dark flex items-center justify-center opacity-50">
  <span className="text-xl">🔒</span>
</div>
```

### 8. Course Card

```tsx
<div className="bg-charcoal rounded-2xl overflow-hidden shadow-xl border border-white/5">
  {/* Badge Premium */}
  <div className="absolute top-3 left-3 z-10">
    <span className="bg-gold px-3 py-1 rounded-full text-xs font-bold text-navy-dark">
      ⭐ PREMIUM
    </span>
  </div>
  
  {/* Image */}
  <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-900">
    <img src={courseImage} className="w-full h-full object-cover" />
  </div>
  
  {/* Content */}
  <div className="p-4">
    <h3 className="text-lg font-bold text-white mb-2">
      Mastering the IELTS Speaking Test
    </h3>
    <div className="flex items-center justify-between text-sm text-gray-light">
      <span>👨‍🏫 Dr. Sarah</span>
      <span>📚 12 Lessons</span>
    </div>
  </div>
  
  {/* Play Button */}
  <button className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-blue-royal flex items-center justify-center shadow-lg">
    <span className="text-white text-xl">▶️</span>
  </button>
</div>
```

---

## 🖼️ ICONOGRAPHIE

### Style d'icônes
- **Type** : Outline + Fill selon importance
- **Poids** : 2px stroke pour outline
- **Taille** : 20px (small), 24px (medium), 32px (large)
- **Couleur** : Gold pour actif/important, Gray-light pour normal

### Icons utilisés

| Icône | Usage |
|-------|-------|
| 🎓 | Education, graduation, learning |
| ⚡ | XP, energy, power |
| ⭐ | Premium, featured |
| 🔒 | Locked content |
| 🏠 | Home navigation |
| 🗺️ | Roadmap/Path |
| 📚 | Courses/Lessons |
| 👤 | Profile |
| 🎤 | Speaking exercises |
| 📊 | Stats, progress |
| 🔥 | Streak |
| 🏆 | Achievements |

---

## 📐 SPACING & LAYOUT

### Spacing Scale
```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;
```

### Border Radius
```css
--radius-sm: 8px;   /* Small elements */
--radius-md: 12px;  /* Inputs, small cards */
--radius-lg: 16px;  /* Cards, buttons */
--radius-xl: 24px;  /* Large cards */
--radius-full: 9999px; /* Pills, badges */
```

### Shadows
```css
/* Elevation 1 - Cards */
box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);

/* Elevation 2 - Floating elements */
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);

/* Glow - Premium elements */
box-shadow: 0 4px 12px rgba(213, 175, 55, 0.3);
```

---

## 📱 ÉCRANS DE L'APPLICATION

### 1. Welcome/Onboarding
**Éléments** :
- Logo SEWA badge en haut
- Titre accrocheur "Learn English. Build Your Future."
- Sous-titre descriptif
- CTA gold proéminent "Start Learning"
- Lien "I already have an account"
- Stats de confiance en footer

### 2. Login/Signup
**Éléments** :
- Logo icône graduation cap (gold)
- Titre "SEWA Learning"
- Tagline "Elevate your academic journey"
- Inputs Email + Password (fond noir)
- Lien "Forgot Password?" (gold)
- Bouton bleu "Sign In"
- Social login (Google, Apple)
- Footer links

### 3. Learning Path/Roadmap
**Éléments** :
- Header avec avatar + XP badge
- Card "Ongoing Curriculum" avec progression
- Path vertical avec nodes circulaires
- Nodes : complétés, actif (avec bordure gold), verrouillés
- Labels pour chaque leçon
- Bouton "START" pour leçon active
- Bottom navigation

### 4. Courses/Browse
**Éléments** :
- Header avec XP
- Titre "Expand Your Fluency"
- Search bar
- Filtres en pills (All Courses actif en gold)
- Cards de cours avec images
- Badge Premium
- Info instructeur + nombre de leçons
- Bouton play

### 5. Profile
**Éléments** :
- Avatar avec bordure gold
- Badge Premium
- Nom + niveau
- Grid de stats (4 cards)
- Card Subscription status
- Bouton "Manage Plan" (gold)
- Bottom navigation

---

## 🎯 PRINCIPES DE DESIGN

### 1. Premium First
Chaque élément doit respirer la qualité et le prestige. Éviter le cheap ou le générique.

### 2. Hiérarchie Claire
- Gold = Essentiel, premium, actions primaires
- Bleu = Secondaire, navigation
- Blanc = Information principale
- Gris = Information secondaire

### 3. Accessibilité
- Contraste minimum WCAG AA
- Tailles de texte lisibles (min 14px)
- Zones de touch minimum 44x44px
- États focus/hover clairs

### 4. Consistance
- Réutiliser les composants
- Espacement cohérent
- Bordures arrondies uniformes
- Ombres similaires pour même niveau

### 5. Performance
- Images optimisées
- Animations fluides 60fps
- Feedback immédiat sur interactions

---

## 🚀 IMPLÉMENTATION REACT NATIVE

### Theme Configuration (NativeWind)
```tsx
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'navy-dark': '#0A1628',
        'navy-darker': '#0D1B2A',
        'charcoal': '#111827',
        'charcoal-light': '#1F2937',
        'gold': '#D4AF37',
        'gold-light': '#F5C842',
        'gold-dark': '#B8941F',
        'blue-royal': '#2563EB',
        'blue-royal-dark': '#1E3A8A',
        'blue-accent': '#3B82F6',
        'gray-light': '#9CA3AF',
        'gray-medium': '#6B7280',
        'gray-dark': '#4B5563',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
};
```

---

## 📝 NOTES IMPORTANTES

1. **Ne jamais utiliser le vert Duolingo** - SEWA utilise Gold + Bleu Royal
2. **Premium est clé** - Toujours montrer la valeur et la qualité
3. **Académique mais accessible** - Prestigieux sans être intimidant
4. **Pan-African identity** - Refléter l'excellence éducative africaine
5. **Multilingual focus** - Anglais, Français, Allemand (drapeaux dans logo)

---

Cette charte graphique doit être suivie rigoureusement pour maintenir la cohérence de la marque SEWA Learning.