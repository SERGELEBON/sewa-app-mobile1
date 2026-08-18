# 📱 SPÉCIFICATIONS DES ÉCRANS - SEWA Learning

Basé sur les maquettes et l'identité visuelle établie.

---

## 📐 SPÉCIFICATIONS GÉNÉRALES

### Layout Global
- **Safe Area** : Top 44px, Bottom 34px (iPhone)
- **Padding horizontal** : 16px minimum
- **Background principal** : Navy Dark (#0A1628)
- **Bottom Navigation** : 68px de hauteur

### Typography
- **Font** : Inter (fallback: SF Pro Display, system)
- **Titres** : Font weight 700 (Bold)
- **Corps** : Font weight 400 (Regular)
- **Labels** : Font weight 500-600 (Medium-Semibold)

---

## 🖼️ ÉCRAN 1: WELCOME / ONBOARDING

### Layout
```
┌─────────────────────────────────┐
│      [Logo Badge SEWA]          │  ← Centré, 120px
│                                 │
│    WELCOME TO SEWA LEARNING     │  ← Label gold, 12px
│                                 │
│      Learn English.             │  ← 32px bold white
│      Build Your                 │
│      Future.                    │  ← "Future" en gold
│                                 │
│   Unlock global opportunities   │  ← 16px gray-light
│   with the prestige of world-   │
│   class linguistic mastery.     │
│                                 │
│                                 │
│   ┌───────────────────────┐    │
│   │   Start Learning →    │    │  ← Bouton gold, 56px
│   └───────────────────────┘    │
│                                 │
│   I already have an account     │  ← Lien gray-light
│                                 │
│  ───────────────────────────    │
│  EXCELLENCE IN EDUCATION        │  ← Footer stats
│  12,500+        4.9★            │
│  STUDENTS       RATING          │
└─────────────────────────────────┘
```

### Composants
- **Logo Badge** : 120x120px, centré en haut
- **Label** : "WELCOME TO SEWA LEARNING" - gold, uppercase, 12px, tracking 0.05em
- **Titre** : 
  - "Learn English." - white, 32px, bold
  - "Build Your" - white, 32px, bold
  - "Future." - gold (#D4AF37), 32px, bold
- **Sous-titre** : gray-light (#9CA3AF), 16px, regular, line-height 1.6
- **CTA Button** :
  - Gradient gold (from #F5C842 to #D4AF37)
  - Padding: 16px 32px
  - Border radius: 16px
  - Font: 16px, semibold
  - Shadow: 0 4px 12px rgba(213, 175, 55, 0.3)
  - Text color: Navy dark
- **Link** : "I already have an account" - gray-light, 14px
- **Footer Stats** : 
  - Separator line
  - Label "EXCELLENCE IN EDUCATION" - gray-medium, 10px
  - Stats en colonnes (12,500+ / 4.9★)

---

## 🔐 ÉCRAN 2: LOGIN

### Layout
```
┌─────────────────────────────────┐
│                                 │
│         [🎓 Icon]               │  ← Gold graduation cap
│                                 │
│      SEWA Learning              │  ← 24px bold gold
│  Elevate your academic journey  │  ← 14px gray-light
│                                 │
│  ┌───────────────────────────┐ │
│  │                           │ │
│  │  Email Address            │ │  ← Input field
│  │                           │ │
│  └───────────────────────────┘ │
│                                 │
│  ┌───────────────────────────┐ │
│  │                      [👁] │ │  ← Password + eye icon
│  │  Password                 │ │
│  └───────────────────────────┘ │
│                                 │
│         Forgot Password?        │  ← Gold link
│                                 │
│  ┌───────────────────────────┐ │
│  │       Sign In             │ │  ← Blue button
│  └───────────────────────────┘ │
│                                 │
│      OR CONTINUE WITH           │  ← Gray divider
│                                 │
│  ┌──────────┐  ┌──────────┐   │
│  │  Google  │  │  Apple   │   │  ← Social buttons
│  └──────────┘  └──────────┘   │
│                                 │
│  Don't have an account? Sign Up │
│                                 │
│  Privacy  Terms of Service Help│  ← Footer links
└─────────────────────────────────┘
```

### Composants
- **Icon** : Graduation cap gold, 48x48px dans container 64x64 arrondi
- **Titre** : "SEWA Learning" - gold, 24px, bold
- **Tagline** : "Elevate your academic journey" - gray-light, 14px
- **Input Fields** :
  - Background: Charcoal (#111827)
  - Border: 1px solid gray-dark (#4B5563)
  - Border radius: 12px
  - Padding: 12px 16px
  - Text: white, 16px
  - Placeholder: gray-medium
  - Focus: border-gold, ring 2px gold/20
- **Eye Icon** : Bouton absolu right-4, gray-light
- **Forgot Password** : Gold, 14px, medium
- **Sign In Button** :
  - Background: Blue royal (#2563EB)
  - Border radius: 16px
  - Padding: 16px
  - Font: 16px, semibold, white
- **Divider** : "OR CONTINUE WITH" - gray-medium, 12px, avec lignes
- **Social Buttons** :
  - Background: Charcoal-light
  - Border radius: 12px
  - Padding: 12px 24px
  - Icons + label
- **Sign Up Link** : White + "Sign Up" en gold
- **Footer Links** : Gray-medium, 12px

---

## 🗺️ ÉCRAN 3: LEARNING ROADMAP

### Layout
```
┌─────────────────────────────────┐
│  [Avatar]  SEWA Learning  [520]│  ← Header
│                            XP   │
│                                 │
│  ┌─────────────────────────┐   │
│  │ ONGOING CURRICULUM      │   │  ← Card progression
│  │ Unit 3: Career & Success│   │
│  │ [Progress Bar] 65%      │   │
│  └─────────────────────────┘   │
│                                 │
│         ╭────╮                  │
│         │ ○  │ Vocabulary I     │  ← Node completed
│         ╰────╯                  │
│            │                    │
│            ◇                    │  ← Path connector
│            │                    │
│         ╭────╮                  │
│         │ ○  │ Advanced Grammar │  ← Node locked
│         ╰────╯                  │
│            │                    │
│            ◇                    │
│            │                    │
│      ╭────────╮                 │
│      │   🎤   │                 │  ← Node ACTIF
│      │        │ Interview Prep  │     Bordure gold
│      ╰────────╯                 │
│   [START: Interview Prep]       │  ← Gold button
│            │                    │
│            ◇                    │
│            │                    │
│         ╭────╮                  │
│         │ 🔒 │ Speaking Drills  │  ← Node locked
│         ╰────╯                  │
│            │                    │
│                                 │
│  [▶️]                           │  ← FAB Gold
│                                 │
├─────────────────────────────────┤
│ Home  Roadmap  Courses  Profile│  ← Bottom Nav
└─────────────────────────────────┘
```

### Composants

#### Header
- **Avatar** : 40x40px, rounded-full, border gold
- **Titre** : "SEWA Learning" - white, 16px, semibold
- **XP Badge** :
  - Background: gradient gold/20 to gold/10
  - Border: gold/30
  - Icon: ⚡ gold
  - Text: "520 XP" - white, bold
  - Padding: 8px 16px
  - Border radius: full

#### Card Ongoing Curriculum
- **Background** : Charcoal, border white/5
- **Label** : "ONGOING CURRICULUM" - gold, 10px, uppercase, semibold
- **Titre** : "Unit 3: Career & Success" - white, 20px, semibold
- **Progress** :
  - Bar background: gray-dark/30
  - Fill: gradient gold
  - Height: 8px
  - Border radius: full
  - Percentage: "65%" - gold, 14px, à droite

#### Learning Path Nodes

**Node Standard (inactif/complété)** :
- Size: 64x64px (small) ou 80x80px (medium)
- Background: blue-royal to blue-accent gradient
- Border: 2px solid gray-dark (inactif) ou gold (actif)
- Border radius: full
- Icon: emoji ou SVG centré
- Label en dessous: white, 12px

**Node Actif** :
- Size: 96x96px
- Background: blue gradient
- Border: 4px solid gold
- Shadow: 0 4px 12px rgba(213, 175, 55, 0.3)
- Icon: 🎤 plus gros
- Label: white, 14px, semibold
- Bouton START en dessous:
  - Background: gold
  - Text: navy-dark, 12px, bold
  - Padding: 6px 16px
  - Border radius: full

**Node Verrouillé** :
- Size: 64x64px
- Background: gray-dark/30
- Border: 2px gray-dark
- Opacity: 0.5
- Icon: 🔒
- Label: gray-medium

**Path Connectors** :
- Ligne courbe/zigzag
- Couleur: gray-dark
- Width: 2px
- Petits diamants (◇) pour les segments

#### FAB (Floating Action Button)
- Position: bottom-right, au-dessus de bottom nav
- Size: 56x56px
- Background: gold gradient
- Icon: ▶️ ou play icon
- Shadow: large

#### Bottom Navigation
- **Height** : 68px
- **Background** : Charcoal, border-top white/5
- **Items** : 4 boutons espacés également
- **Active state** : gold
- **Inactive state** : gray-light
- **Icon** : 24px
- **Label** : 10px, medium

---

## 📚 ÉCRAN 4: COURSES / BROWSE

### Layout
```
┌─────────────────────────────────┐
│  [Avatar] SEWA Learning  [520] │
│                           XP    │
│                                 │
│  Expand Your                    │
│  Fluency                        │  ← "Fluency" gold
│                                 │
│  [🔍 Search for your next...]   │  ← Search bar
│                                 │
│  [All Courses] General English  │  ← Filter pills
│                                 │
│  ┌───────────────────────────┐ │
│  │  [⭐ PREMIUM]             │ │  ← Course card
│  │                           │ │
│  │  [Course image]           │ │
│  │                           │ │
│  │  Mastering the IELTS      │ │
│  │  Speaking Test            │ │
│  │                           │ │
│  │  👨‍🏫 Dr. Sarah  📚 12 Lessons│ │
│  │                      [▶️]  │ │  ← Play button
│  └───────────────────────────┘ │
│                                 │
│  [More course cards...]         │
│                                 │
├─────────────────────────────────┤
│ Home  Roadmap  Courses  Profile│
└─────────────────────────────────┘
```

### Composants

#### Header
Identique à Roadmap (avatar + XP)

#### Titre Section
- "Expand Your" - white, 32px, bold
- "Fluency" - gold, 32px, bold

#### Search Bar
- **Background** : Charcoal
- **Border** : gray-dark
- **Border radius** : 12px
- **Padding** : 12px 16px 12px 40px (place pour icon)
- **Icon** : 🔍 absolu left-16, gray-light
- **Placeholder** : "Search for your next..." - gray-medium
- **Button "Search"** : blue-royal, small, absolu right

#### Filter Pills
- **Container** : Horizontal scroll
- **Active pill** :
  - Background: gold
  - Text: navy-dark, 14px, semibold
  - Padding: 8px 16px
  - Border radius: full
- **Inactive pill** :
  - Background: transparent
  - Border: 1px gray-dark
  - Text: gray-light, 14px
  - Padding: 8px 16px

#### Course Card
- **Container** :
  - Background: charcoal
  - Border: white/5
  - Border radius: 16px
  - Shadow: 0 4px 16px rgba(0,0,0,0.3)
  - Overflow: hidden

- **Premium Badge** :
  - Position: absolute top-12 left-12 z-10
  - Background: gold
  - Text: "⭐ PREMIUM" - navy-dark, 10px, bold
  - Padding: 4px 12px
  - Border radius: full

- **Image** :
  - Height: 192px
  - Object-fit: cover
  - Background gradient si pas d'image

- **Content** :
  - Padding: 16px
  - Titre: 18px, bold, white
  - Info row: 14px, gray-light
    - Instructeur avec emoji/icon
    - Nombre de leçons
    - Spacing: justify-between

- **Play Button** :
  - Position: absolute bottom-16 right-16
  - Size: 48x48px
  - Background: blue-royal
  - Icon: ▶️ white, centered
  - Border radius: full
  - Shadow: 0 4px 12px rgba(37,99,235,0.4)

---

## 👤 ÉCRAN 5: PROFILE

### Layout
```
┌─────────────────────────────────┐
│  [Logo] SEWA Learning      [⚙️]│
│                                 │
│         ╭───────╮               │
│         │ Photo │               │  ← Avatar gold border
│         │ [⭐]  │               │     + badge Premium
│         ╰───────╯               │
│                                 │
│      Kofi Mensah                │  ← Nom
│  🎓 Advanced English Learner    │  ← Niveau
│                                 │
│  ┌─────────┐  ┌─────────┐      │
│  │  1,240  │  │   12    │      │  ← Stats grid 2x2
│  │TOTAL XP │  │ COURSES │      │
│  └─────────┘  └─────────┘      │
│  ┌─────────┐  ┌─────────┐      │
│  │   15    │  │    4    │      │
│  │DAY      │  │CERTIFI- │      │
│  │STREAK   │  │CATES    │      │
│  └─────────┘  └─────────┘      │
│                                 │
│  ┌───────────────────────────┐ │
│  │ [🎖️] Subscription Status  │ │  ← Card subscription
│  │      Sewa Premium         │ │
│  │      Active               │ │
│  │           [Manage Plan]   │ │  ← Gold button
│  └───────────────────────────┘ │
│                                 │
│  ┌───────────────────────────┐ │
│  │ ⚙️ Account Settings       │ │  ← Settings row
│  └───────────────────────────┘ │
│                                 │
├─────────────────────────────────┤
│ Learn  Stats  Profile  Support │
└─────────────────────────────────┘
```

### Composants

#### Header
- **Logo** : Icon 32x32px, left
- **Titre** : "SEWA Learning" - gold, 16px, semibold
- **Settings** : Icon ⚙️ right, gray-light

#### Avatar Section
- **Avatar** :
  - Size: 120x120px
  - Border: 4px gold
  - Border radius: full
  - Shadow: 0 4px 12px rgba(213, 175, 55, 0.3)
  - Centré

- **Premium Badge** :
  - Position: absolute bottom-0, centered
  - Background: gold
  - Text: "⭐ PREMIUM" - navy-dark, 10px, bold
  - Padding: 4px 12px
  - Border radius: full

#### User Info
- **Nom** : "Kofi Mensah" - white, 24px, bold, centré
- **Niveau** :
  - Icon: 🎓 gold
  - Text: "Advanced English Learner" - gray-light, 14px
  - Centré

#### Stats Grid
- **Container** : Grid 2x2, gap 12px
- **Stat Card** :
  - Background: charcoal
  - Border: white/5
  - Border radius: 12px
  - Padding: 16px
  - Text-align: center

- **Value** : 24px, bold, white
- **Label** :
  - 10px, uppercase, tracking-wide
  - Gray-light
  - Line-height: tight

#### Subscription Card
- **Container** :
  - Background: charcoal
  - Border: white/5
  - Border radius: 16px
  - Padding: 20px

- **Title Row** :
  - Icon: 🎖️ gold
  - Text: "Subscription Status" - white, 16px, semibold

- **Status** :
  - "Sewa Premium" - gold, 14px, semibold
  - "Active" - gray-light, 12px

- **Button "Manage Plan"** :
  - Background: gold
  - Text: navy-dark, 14px, bold
  - Padding: 10px 20px
  - Border radius: full
  - Align: right

#### Settings Row
- **Container** :
  - Background: charcoal
  - Border: white/5
  - Border radius: 12px
  - Padding: 16px
  - Flex row, items-center, justify-between

- **Content** :
  - Icon: ⚙️ gray-light
  - Text: "Account Settings" - white, 16px
  - Chevron: › gray-medium

---

## 🎨 ÉTATS INTERACTIFS

### Buttons
- **Hover** : Opacity 0.9, scale 1.02
- **Active/Press** : Opacity 0.8, scale 0.98
- **Disabled** : Opacity 0.5, cursor not-allowed

### Input Fields
- **Focus** : Border gold, ring 2px gold/20
- **Error** : Border red, ring 2px red/20
- **Success** : Border green, ring 2px green/20

### Navigation Items
- **Active** : Color gold, border-top 2px gold
- **Inactive** : Color gray-light
- **Hover** : Color white

### Cards
- **Hover** : Scale 1.02, shadow plus prononcée
- **Active** : Border gold/30

---

Cette spécification doit être suivie pour implémenter tous les écrans de l'application SEWA Learning.