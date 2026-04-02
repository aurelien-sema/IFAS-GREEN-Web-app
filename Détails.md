# GREEN - Application Web de Contrôle de Drone Agricole Intelligent
## Documentation Complète de l'Expérience Utilisateur

### Table des Matières
1. [Identité Visuelle](#identité-visuelle)
2. [Design System](#design-system)
3. [Description Détaillée des 14 Pages](#description-détaillée-des-pages)
4. [Interactions et Animations](#interactions-et-animations)
5. [Responsive Design](#responsive-design)
6. [Contrôle du Drone](#contrôle-du-drone)

---

## 1. Identité Visuelle

### Palette de Couleurs
**Couleurs Principales:**
- **Vert Clair (Primary)**: `#86EFAC` → `#22C55E` → `#15803D`
  - Symbolise la nature, la croissance, la santé des cultures
  - Utilisé pour: éléments d'interface primaires, zones saines, boutons d'action positive

- **Marron Clair (Secondary)**: `#FED7AA` → `#D97706` → `#92400E`
  - Évoque la terre, l'agriculture, la naturalité
  - Utilisé pour: accents secondaires, badges, éléments décoratifs

- **Blanc/Neutre**: `#FFFFFF` → `#FAFAF9` → `#F5F5F4`
  - Propreté, clarté, lisibilité
  - Utilisé pour: arrière-plans, cartes, conteneurs

**Couleurs de Statut:**
- **Sain**: `#22C55E` (Vert vif)
- **Avertissement**: `#F59E0B` (Orange/Ambre)
- **Maladie**: `#EF4444` (Rouge)
- **Ravageurs**: `#A855F7` (Violet)

### Dégradés
- **Hero**: `linear-gradient(135deg, #F0FDF4 0%, #FFFFFF 50%, #FFFBEB 100%)`
- **Primaire**: `linear-gradient(135deg, #86EFAC 0%, #22C55E 50%, #16A34A 100%)`
- **Secondaire**: `linear-gradient(135deg, #FED7AA 0%, #F59E0B 50%, #D97706 100%)`
- **Maladie**: `linear-gradient(90deg, #F87171 0%, #EF4444 100%)`
- **Ravageurs**: `linear-gradient(90deg, #C084FC 0%, #A855F7 100%)`

### Typographie

**Polices:**
- **Principale (Interface)**: Inter (sans-serif)
  - Hauteur de ligne: 150% pour le corps, 120% pour les titres
  - Poids: 400 (Regular), 500 (Medium), 600 (Semibold)

- **Titres (Display)**: Outfit (sans-serif)
  - Utilisée pour: logo, titres de pages, éléments héros
  - Poids: 600 (Semibold), 700 (Bold)

**Tailles de Police:**
- **Micro**: 12px (0.75rem) - Labels, badges
- **Petit**: 14px (0.875rem) - Corps de texte secondaire
- **Base**: 16px (1rem) - Corps de texte principal
- **Grand**: 18px (1.125rem) - Sous-titres
- **XL**: 20px (1.25rem) - Titres de section
- **2XL**: 24px (1.5rem) - Titres de page
- **3XL**: 30px (1.875rem) - Titres héros
- **4XL**: 36px (2.25rem) - Grands titres
- **5XL**: 48px (3rem) - Titres principaux

### Iconographie

**Icône Principale:**
- **Feuille verte**: Logo de l'application (Lucide: `Leaf`)
- Variantes: solide pour le logo, outline pour l'interface

**Bibliothèque d'Icônes**: Lucide React (cohérente, moderne, optimisée)

**Icônes de Navigation:**
- Accueil: `Home`
- Drone: `Radio`
- Carte: `Map`
- Historique: `History`
- Chat: `MessageSquare`
- Marketplace: `ShoppingCart`
- Profil: `User`
- Paramètres: `Settings`

**Icônes de Statut:**
- Sain: `CheckCircle` (vert)
- Avertissement: `AlertTriangle` (orange)
- Maladie: `XCircle` (rouge)
- Ravageurs: `Bug` (violet)

**Icônes d'Actions:**
- Lecture: `Play`
- Pause: `Pause`
- Capture: `Camera`
- Téléchargement: `Download`
- Partage: `Share2`
- Édition: `Edit`
- Suppression: `Trash2`
- Ajout: `Plus`

---

## 2. Design System

### Système d'Espacement (8px base)
- **XS**: 4px (0.5 unités)
- **S**: 8px (1 unité)
- **M**: 16px (2 unités)
- **L**: 24px (3 unités)
- **XL**: 32px (4 unités)
- **2XL**: 48px (6 unités)
- **3XL**: 64px (8 unités)

### Composants de Base

#### Boutons
**Primaire:**
- Fond: Dégradé vert (`bg-gradient-to-r from-green-500 to-green-600`)
- Texte: Blanc, 14px, Semibold
- Padding: 12px 24px
- Border-radius: 8px
- Ombre: `shadow-lg`
- Hover: Scale 1.02, ombre plus prononcée
- Transition: 300ms cubic-bezier

**Secondaire:**
- Fond: Transparent
- Bordure: 2px solide vert
- Texte: Vert foncé, 14px, Medium
- Padding: 10px 22px
- Border-radius: 8px
- Hover: Fond vert clair (50)

**Icône:**
- Taille: 40x40px
- Fond: Blanc avec ombre subtile
- Icône: 20x20px, couleur primaire
- Border-radius: 10px
- Hover: Fond vert clair (50)

#### Cartes
**Standard:**
- Fond: Blanc
- Border-radius: 12px
- Ombre: `shadow-md`
- Padding: 24px
- Hover: `shadow-lg`, transition 300ms

**Interactive:**
- Cursor: pointer
- Hover: Transform translateY(-2px), scale 1.01
- Active: Scale 0.98

#### Champs de Formulaire
**Input:**
- Hauteur: 48px
- Padding: 12px 16px
- Border: 1px solide neutre-200
- Border-radius: 8px
- Focus: Border vert-500, ring 4px vert-100
- Police: 14px Regular

**Label:**
- Police: 14px Medium
- Couleur: Neutre-700
- Margin-bottom: 8px

**Message d'Erreur:**
- Police: 12px Regular
- Couleur: Rouge-500
- Icône: `AlertCircle` (16px)
- Margin-top: 4px

#### Badges
**Statut:**
- Padding: 4px 12px
- Border-radius: 16px (pill)
- Police: 12px Medium
- Icône: 14px à gauche

Variations:
- Sain: Fond vert-100, texte vert-700
- Avertissement: Fond orange-100, texte orange-700
- Maladie: Fond rouge-100, texte rouge-700
- Ravageurs: Fond violet-100, texte violet-700

#### Navigation
**Desktop (Sidebar):**
- Largeur: 260px
- Fond: Blanc
- Ombre droite: `shadow-sm`
- Items: 48px hauteur, padding 12px 16px
- Icône: 20px, marge droite 12px
- Active: Fond vert-50, bordure gauche verte 3px
- Hover: Fond neutre-50

**Mobile (Bottom Navigation):**
- Hauteur: 64px
- Fond: Blanc avec ombre supérieure
- 5 items maximum
- Icône: 24px
- Label: 10px
- Active: Icône et label en vert-600

---

## 3. Description Détaillée des 14 Pages

### Page 1: Inscription

**Layout:**
```
┌─────────────────────────────────────┐
│         [Logo Feuille]              │
│      GREEN                           │
│   Créez votre compte                │
│                                      │
│   [Input: Prénom]                   │
│   [Input: Nom]                      │
│   [Dropdown: Statut]                │
│   [Input: Email/Téléphone]          │
│   [Input: Mot de passe]             │
│   [Input: Confirmer mot de passe]   │
│                                      │
│   [Checkbox] J'accepte les CGU      │
│                                      │
│   [Bouton Primaire: S'inscrire]     │
│                                      │
│   Déjà un compte ? [Lien: Connexion]│
└─────────────────────────────────────┘
```

**Éléments et Interactions:**

1. **Logo (en-tête)**
   - Icône: Feuille verte 48x48px
   - Texte "GREEN": Outfit Bold 32px, dégradé vert
   - Position: Centré, margin-top 40px

2. **Titre "Créez votre compte"**
   - Police: Outfit Semibold 24px
   - Couleur: Neutre-900
   - Margin-bottom: 32px

3. **Champ Prénom**
   - Label: "Prénom" (14px Medium, neutre-700)
   - Input: 48px hauteur, icône utilisateur à gauche
   - Placeholder: "Entrez votre prénom"
   - Validation: Requis, 2 caractères minimum
   - Animation focus: Border verte + ring

4. **Champ Nom**
   - Identique au prénom
   - Label: "Nom"
   - Placeholder: "Entrez votre nom"

5. **Dropdown Statut**
   - Label: "Statut"
   - Options: Agriculteur, Entreprise, Chercheur
   - Icône: `Briefcase` à gauche
   - Menu déroulant: Animation slide-down 200ms

6. **Champ Email/Téléphone**
   - Label: "Email ou Téléphone"
   - Input: Icône `Mail` ou `Phone` selon détection
   - Validation: Format email ou numéro valide
   - Vérification en temps réel (debounce 500ms)

7. **Champ Mot de passe**
   - Label: "Mot de passe"
   - Input: Type password, icône `Lock`
   - Bouton toggle visibilité (icône `Eye`/`EyeOff`)
   - Indicateur de force: Barre de progression colorée
     - Faible: Rouge
     - Moyen: Orange
     - Fort: Vert

8. **Champ Confirmation**
   - Label: "Confirmer le mot de passe"
   - Validation: Doit correspondre au premier
   - Icône de validation verte si correspond

9. **Checkbox CGU**
   - Checkbox personnalisée (vert quand cochée)
   - Texte: "J'accepte les [Conditions Générales]" (lien)
   - Police: 14px Regular

10. **Bouton S'inscrire**
    - Pleine largeur
    - Dégradé vert
    - Texte: "S'inscrire" 16px Semibold
    - Icône: `UserPlus` à droite
    - Loading state: Spinner + texte "Inscription en cours..."
    - Disabled si formulaire invalide

11. **Lien Connexion**
    - Texte: "Déjà un compte ?" (neutre) + "Se connecter" (vert, underline hover)
    - Centré, margin-top 24px

**Animations:**
- Apparition: Fade in + slide up 400ms
- Validation champ: Shake si erreur
- Succès: Confetti + redirection

**Responsive Mobile:**
- Padding réduit: 16px
- Logo plus petit: 40px
- Titre: 20px
- Inputs: Largeur 100%

---

### Page 2: Connexion

**Layout:**
```
┌─────────────────────────────────────┐
│         [Logo Feuille]              │
│      GREEN                           │
│   Bon retour !                       │
│                                      │
│   [Input: Identifiant]              │
│   [Input: Mot de passe]             │
│                                      │
│   [Lien: Mot de passe oublié ?]     │
│                                      │
│   [Bouton Primaire: Se connecter]   │
│                                      │
│   Pas de compte ? [Lien: S'inscrire]│
└─────────────────────────────────────┘
```

**Éléments et Interactions:**

1. **Titre "Bon retour !"**
   - Police: Outfit Semibold 24px
   - Animation: Fade in avec délai

2. **Champ Identifiant**
   - Label: "Email, téléphone ou nom d'utilisateur"
   - Icône: `User`
   - Autocomplete: on
   - Mémorisation: Checkbox "Se souvenir de moi"

3. **Champ Mot de passe**
   - Label: "Mot de passe"
   - Toggle visibilité
   - Validation: Minimum 8 caractères

4. **Lien Mot de passe oublié**
   - Position: À droite sous le champ
   - Couleur: Vert-600
   - Hover: Underline
   - Ouvre modal de récupération

5. **Bouton Se connecter**
   - Pleine largeur
   - Loading state si API call
   - Icône: `LogIn`

**Animations:**
- Erreur de connexion: Alert rouge avec animation shake
- Succès: Transition fluide vers dashboard

**Responsive:**
- Formulaire centré verticalement sur mobile
- Optimisation du clavier virtuel

---

### Page 3: Flux Drone (Live Feed)

**Layout Desktop:**
```
┌────────────────────────────────────────────────────┐
│ [Sidebar Navigation]  │  [Flux Vidéo Plein Écran] │
│                        │  ┌─────────────────────┐  │
│                        │  │                     │  │
│                        │  │   FLUX LIVE DRONE   │  │
│                        │  │                     │  │
│                        │  │  [Overlay: Stats]   │  │
│                        │  └─────────────────────┘  │
│                        │                           │
│                        │  [Barre de Contrôle]      │
│                        │  ┌───────────────────┐    │
│                        │  │ [Select Parcelle] │    │
│                        │  │ [Batterie] [GPS]  │    │
│                        │  │ [Temp] [Signal]   │    │
│                        │  │ [📷] [⏺️] [⬇️]     │    │
│                        │  └───────────────────┘    │
└────────────────────────────────────────────────────┘
```

**Éléments et Interactions:**

1. **Zone Vidéo Principale**
   - Dimensions: 16:9, responsive
   - Fond: Noir avec loader si chargement
   - Source: WebSocket MJPEG stream
   - Qualité: 1080p ou 720p selon bande passante
   - FPS: 25-30 fps
   - Icône connexion: Pulse si en ligne

2. **Overlay Stats (coins supérieurs)**
   - **Coin haut-gauche:**
     - Statut: Badge "🟢 En vol" (vert) ou "🔴 Hors ligne" (rouge)
     - Altitude: "Alt: 12.5m" avec icône montagne
     - Vitesse: "5.2 km/h" avec icône vitesse

   - **Coin haut-droit:**
     - Horloge: "14:32:15" en temps réel
     - GPS: Coordonnées lat/long (petit, gris)
     - Signal: Barres de réseau colorées

3. **Sélecteur de Parcelle**
   - Dropdown stylisé
   - Icône: `MapPin`
   - Liste: Nom parcelle + surface
   - Active: Bordure verte épaisse
   - Change le contexte d'analyse

4. **Indicateurs de Capteurs (rangée d'icônes)**

   **a) Batterie:**
   - Icône: `Battery` avec remplissage dynamique
   - Couleurs: Vert (>60%), Orange (30-60%), Rouge (<30%)
   - Texte: "87%" en gros
   - Tooltip: "3h 24min restantes"
   - Animation pulse si <20%

   **b) GPS:**
   - Icône: `Navigation`
   - Statut: "Lock 12 satellites" (vert) ou "Recherche..." (orange)
   - Précision: "±2m"

   **c) Température:**
   - Icône: `Thermometer`
   - Valeur: "28°C"
   - Couleur: Adaptation selon valeur

   **d) Signal:**
   - Icône: `Wifi` avec barres
   - Force: 4/5 barres (vert), animation si faible
   - Type: "4G" ou "WiFi"

5. **Boutons de Contrôle (centré bas)**

   **Capture Photo:**
   - Icône: `Camera`
   - Taille: 56x56px
   - Effet: Flash blanc sur l'écran
   - Feedback: Son + vibration
   - Enregistrement: Miniature apparaît en coin

   **Enregistrement Vidéo:**
   - Icône: `Circle` (start) / `Square` (stop)
   - Animation: Pulse rouge si en enregistrement
   - Compteur: "00:02:34" affiché

   **Téléchargement:**
   - Icône: `Download`
   - Ouvre modal liste des médias
   - Badge: Nombre de fichiers disponibles

6. **Contrôles Avancés (menu hamburger)**
   - Icône: `Settings`
   - Menu déroulant:
     - Qualité vidéo: 1080p / 720p / 480p
     - FPS: 30 / 25 / 15
     - Mode nuit: ON/OFF
     - Stabilisation: ON/OFF
     - Grille: Tiers / Carrée / OFF

**Animations:**
- Flux vidéo: Transition smooth si changement de qualité
- Indicateurs: Mise à jour temps réel sans flicker
- Alertes: Toast notifications pour événements (batterie faible, signal perdu)

**Responsive Mobile:**
```
┌──────────────────────┐
│  [Flux Plein Écran]  │
│  ┌─────────────────┐ │
│  │                 │ │
│  │   LIVE FEED     │ │
│  │                 │ │
│  │  [Stats Mini]   │ │
│  └─────────────────┘ │
│                      │
│  [Bottom Controls]   │
│  [📷] [⏺️] [Menu]   │
│                      │
│  [Bottom Nav]        │
└──────────────────────┘
```

**États Particuliers:**
- **Chargement:** Skeleton avec pulse
- **Erreur connexion:** Message + bouton "Reconnecter"
- **Hors ligne:** Overlay grisé avec icône offline

---

### Page 4: Carte du Champ (Heatmap)

**Layout:**
```
┌─────────────────────────────────────────────────┐
│ [Sidebar] │ [Carte Interactive]                 │
│           │ ┌───────────────────────────────┐   │
│           │ │  🟩🟩🟩🟧🟧                    │   │
│           │ │  🟩🟩🟨🟧🟥                    │   │
│           │ │  🟩🟨🟨🟥🟥                    │   │
│           │ │  🟩🟩🟨🟟🟟                    │   │
│           │ │                                │   │
│           │ │  [Légende]                     │   │
│           │ └───────────────────────────────┘   │
│           │                                      │
│           │ [Bouton: Générer le Rapport]         │
└─────────────────────────────────────────────────┘
```

**Éléments et Interactions:**

1. **Carte en Grille Colorée**
   - Système: Grille hexagonale ou carrée (configurable)
   - Taille cellule: 2x2m (représentation réelle)
   - Zoom: Molette / pinch, min 50% max 200%
   - Pan: Drag avec souris/doigt
   - Couleurs:
     - **Vert foncé (#15803D)**: 90-100% sain
     - **Vert moyen (#22C55E)**: 70-89% sain
     - **Vert clair (#86EFAC)**: 50-69% sain
     - **Jaune (#FBBF24)**: Attention requise
     - **Orange (#F59E0B)**: Début maladie
     - **Rouge (#EF4444)**: Maladie sévère
     - **Violet (#A855F7)**: Présence ravageurs

2. **Tooltip Cellule (hover/tap)**
   - Apparition: Fade in 150ms
   - Contenu:
     ```
     Zone A3-12
     ─────────
     État: ⚠️ Maladie détectée
     Confiance: 87%
     Sévérité: Moyenne
     Type: Mildiou
     Coord: 4.05°N, 9.70°E
     ─────────
     [Voir détails →]
     ```
   - Design: Carte blanche, ombre large, border colorée selon statut

3. **Légende Interactive**
   - Position: Coin inférieur droit, flottant
   - Fond: Blanc semi-transparent (backdrop-blur)
   - Items cliquables:
     - **🟢 Sain (75%)**: Clic → filtre carte
     - **🟡 Attention (12%)**: Toggle visibilité
     - **🔴 Maladie (10%)**: Focus zones
     - **🟣 Ravageurs (3%)**: Highlight
   - Animation: Badge nombre pulse si valeur élevée

4. **Barre d'Outils (haut carte)**
   - **Bouton Couches:**
     - Icône: `Layers`
     - Menu:
       - ☑️ Grille de chaleur
       - ☑️ Limites parcelle
       - ☐ GPS drone
       - ☐ Points de prélèvement

   - **Bouton Vue:**
     - Icône: `Maximize`
     - Toggle plein écran

   - **Bouton Historique:**
     - Icône: `Clock`
     - Slider temps: Visualise évolution
     - Animation: Morphing entre états

5. **Info Panel (gauche)**
   - **Titre Parcelle:**
     - Nom: "Parcelle Nord" (24px Bold)
     - Surface: "2.4 hectares" (14px Regular)
     - Culture: Badge "🌽 Maïs"

   - **Statistiques:**
     - Camembert: Répartition états
     - Barres: Évolution semaine
     - KPIs:
       - Taux santé: 75% (jauge circulaire)
       - Zones critiques: 8 (rouge)
       - Recommandation: 🟢 Faible urgence

6. **Bouton Générer Rapport**
   - Style: Primaire, large
   - Icône: `FileText`
   - Texte: "Générer le Rapport Complet"
   - Loading: Progress bar lors génération
   - Succès: Animation checkmark + auto-redirection

**Interactions Avancées:**
- **Clic cellule:** Ouvre modal détails avec:
  - Photo originale drone
  - Niveau de confiance
  - Recommandations spécifiques
  - Bouton "Marquer comme traité"

- **Sélection multiple:**
  - Shift+clic: Sélection zone rectangle
  - Affiche stats agrégées
  - Action groupée possible

- **Export carte:**
  - Icône: `Download`
  - Formats: PNG, PDF, GeoJSON
  - Options: Avec/sans légende

**Animations:**
- Chargement: Skeleton grille qui se remplit progressivement
- Mise à jour: Morphing couleur smooth 500ms
- Alerte zone: Pulse subtil sur zones critiques

**Responsive Mobile:**
- Carte plein écran, sans sidebar
- Légende en bottom sheet swipeable
- Stats en drawer latéral (swipe droite)
- Contrôles en FAB (Floating Action Button)

---

### Page 5: Rapport d'Analyse

**Layout:**
```
┌──────────────────────────────────────────────────┐
│ [Header: Rapport - Parcelle Nord - 15/03/2026]   │
├──────────────────────────────────────────────────┤
│                                                   │
│  📊 STATISTIQUES GLOBALES                         │
│  ┌─────────┬─────────┬─────────┬─────────┐      │
│  │ 75%     │ 12%     │ 10%     │ 3%      │      │
│  │ Sain    │ Attention│ Maladie │ Ravag.  │      │
│  │ 🟢      │ 🟡      │ 🔴      │ 🟣      │      │
│  └─────────┴─────────┴─────────┴─────────┘      │
│                                                   │
│  🎯 NIVEAU DE GRAVITÉ                             │
│  ┌─────────────────────────────────────┐         │
│  │ ████████░░░░░░░░░░░░  42/100        │         │
│  │        MODÉRÉ                        │         │
│  └─────────────────────────────────────┘         │
│                                                   │
│  💡 RECOMMANDATIONS                               │
│  • Traitement fongicide zones A3-A8              │
│  • Surveillance ravageurs secteur B              │
│  • Irrigation réduite zones saines               │
│                                                   │
│  📎 ACTIONS                                       │
│  [📥 Télécharger PDF] [📤 Partager] [📧 Email]  │
│                                                   │
└──────────────────────────────────────────────────┘
```

**Éléments et Interactions:**

1. **Header Rapport**
   - Fond: Dégradé hero (vert clair → blanc)
   - Icône: `FileText` 32px
   - Titre: "Rapport d'Analyse" (Outfit Bold 28px)
   - Sous-titre: "Parcelle Nord - 15 mars 2026, 14:32"
   - Breadcrumb: Accueil → Carte → Rapport

2. **Section Statistiques**

   **Cartes KPI (4 colonnes):**
   - Design: Cartes blanches, ombre subtile, hover lift
   - Structure chaque carte:
     ```
     ┌────────────┐
     │  [Icône]   │
     │   75%      │ ← 36px Bold, couleur statut
     │   Sain     │ ← 14px Medium, gris
     │            │
     │  +2% ↗️    │ ← Évolution vs dernier scan
     └────────────┘
     ```
   - Icônes:
     - Sain: `CheckCircle2` (vert)
     - Attention: `AlertCircle` (jaune)
     - Maladie: `XCircle` (rouge)
     - Ravageurs: `Bug` (violet)

   - Animation: Count-up des pourcentages
   - Interaction: Clic → filtre carte associée

3. **Graphiques Analytiques**

   **a) Graphique en Barres (Évolution Temporelle):**
   - Titre: "Évolution sur 7 jours"
   - Axe X: Dates (format court)
   - Axe Y: Pourcentage
   - Barres empilées: Couleurs par statut
   - Tooltip: Détails au survol
   - Animation: Slide up 600ms avec délai

   **b) Graphique en Camembert (Répartition):**
   - Titre: "Répartition par État"
   - Segments: Couleurs design system
   - Légende: À droite, cliquable
   - Animation: Pie chart rotation + fade in

   **c) Carte de Chaleur (Mini):**
   - Aperçu de la carte générée
   - Cliquable: Retour à page carte complète
   - Border: Gradient selon gravité moyenne

4. **Jauge de Gravité**
   - Design: Barre horizontale large
   - Gradient: Vert → Jaune → Orange → Rouge
   - Curseur: Position selon score (0-100)
   - Labels:
     - 0-25: "FAIBLE" (vert)
     - 26-50: "MODÉRÉ" (jaune)
     - 51-75: "ÉLEVÉ" (orange)
     - 76-100: "CRITIQUE" (rouge)
   - Animation: Progress bar fill 1s
   - Icône: Varie selon niveau
     - Faible: `ThumbsUp`
     - Modéré: `AlertTriangle`
     - Élevé/Critique: `AlertOctagon`

5. **Section Recommandations**
   - Titre: "Recommandations Personnalisées" avec icône `Lightbulb`
   - Liste:
     - Icône action (variable)
     - Texte recommandation (16px Regular)
     - Badge priorité: Urgente/Moyenne/Faible
     - Checkbox "Fait" (optionnel, sauvegarde état)

   Exemples:
   ```
   🌱 Traitement fongicide zones A3-A8
      [Badge: Urgente] [Checkbox]

   💧 Réduire irrigation zones saines
      [Badge: Moyenne]

   🔍 Surveillance rapprochée secteur B
      [Badge: Faible]
   ```

6. **Section Détails Techniques**
   - Accordéon repliable
   - Contenu:
     - Date et heure scan
     - Durée du vol drone
     - Nombre d'images analysées
     - Modèles IA utilisés
     - Confiance moyenne
     - Conditions météo (si disponible)

7. **Boutons d'Actions (footer rapport)**

   **Télécharger PDF:**
   - Icône: `Download`
   - Génère PDF optimisé avec:
     - Logo et branding
     - Toutes sections + graphiques
     - Carte en haute résolution
   - Loading: Progress spinner

   **Partager:**
   - Icône: `Share2`
   - Options:
     - Lien public (7 jours)
     - Email direct
     - WhatsApp/Telegram
   - Modal de partage stylisée

   **Envoyer par Email:**
   - Icône: `Mail`
   - Formulaire:
     - Destinataires (multi)
     - Message personnalisé
     - Pièce jointe PDF auto

   **Imprimer:**
   - Icône: `Printer`
   - Version optimisée impression
   - CSS @media print

**Animations:**
- Apparition sections: Cascade avec délais (stagger)
- Graphiques: Animation au scroll (intersection observer)
- Succès action: Toast vert avec checkmark

**Responsive Mobile:**
- Grille 4 colonnes → 2 colonnes (KPI)
- Graphiques: Largeur 100%, hauteur adaptée
- Actions: Menu bottom sheet
- Scroll smooth avec ancres sections

---

### Page 6: Historique des Rapports

**Layout:**
```
┌────────────────────────────────────────────────────┐
│ [Header]                                           │
│  Historique des Rapports                           │
│  ┌──────────────────────────────────────────────┐ │
│  │ [Recherche] [Filtre Parcelle▾] [Filtre Date▾]│ │
│  │ [Filtre Sévérité▾] [Export▾]                 │ │
│  └──────────────────────────────────────────────┘ │
│                                                    │
│  📋 23 rapports trouvés                            │
│                                                    │
│  ┌─────────────────────────────────────────────┐  │
│  │ [Miniature Carte]  Parcelle Nord             │  │
│  │                    15 mars 2026, 14:32       │  │
│  │                    [Badge: MODÉRÉ 🟡]        │  │
│  │                    Sain: 75% | Maladie: 10%  │  │
│  │                    [Voir] [Télécharger] [⋮]  │  │
│  └─────────────────────────────────────────────┘  │
│                                                    │
│  ┌─────────────────────────────────────────────┐  │
│  │ [Miniature]        Parcelle Sud              │  │
│  │                    12 mars 2026, 09:15       │  │
│  │                    [Badge: CRITIQUE 🔴]      │  │
│  │                    ...                        │  │
│  └─────────────────────────────────────────────┘  │
│                                                    │
│  [Pagination: ← 1 2 3 ... 8 →]                    │
└────────────────────────────────────────────────────┘
```

**Éléments et Interactions:**

1. **Barre de Recherche et Filtres**

   **Recherche:**
   - Placeholder: "Rechercher par parcelle, date, maladie..."
   - Icône: `Search`
   - Autocomplete: Suggestions temps réel
   - Debounce: 300ms

   **Filtre Parcelle:**
   - Dropdown: Liste toutes parcelles
   - Multi-sélection: Checkboxes
   - Badge compte: "3 sélectionnées"

   **Filtre Date:**
   - Options rapides:
     - Aujourd'hui
     - 7 derniers jours
     - 30 derniers jours
     - Ce mois
     - Personnalisé (date picker)
   - Icône: `Calendar`

   **Filtre Sévérité:**
   - Checkboxes colorées:
     - ☐ Faible (vert)
     - ☑ Modéré (jaune)
     - ☑ Élevé (orange)
     - ☐ Critique (rouge)
   - Apply en temps réel

   **Bouton Export:**
   - Icône: `Download`
   - Options:
     - CSV (liste rapports)
     - Excel (détaillé)
     - Zip (tous PDF)

2. **Compteur Résultats**
   - Format: "📋 23 rapports trouvés"
   - Animation: Count-up si filtre
   - Couleur: Neutre-600

3. **Cartes Rapport (Liste)**

   **Design Carte:**
   - Layout: Horizontal (flexbox)
   - Hauteur: 140px
   - Padding: 20px
   - Hover: Shadow lift + scale 1.01
   - Cursor: pointer

   **Miniature Carte (gauche):**
   - Dimensions: 200x120px
   - Border-radius: 8px
   - Image: Snapshot carte chaleur
   - Overlay gradient si hover
   - Badge coin: "Nouveau" si <24h

   **Informations (centre):**
   - **Nom Parcelle:**
     - Police: 18px Semibold
     - Couleur: Neutre-900
     - Icône: `MapPin` (petite, verte)

   - **Date et Heure:**
     - Police: 14px Regular
     - Couleur: Neutre-500
     - Format: Relatif ("Il y a 3 jours") + absolu hover

   - **Badge Sévérité:**
     - Pill coloré selon niveau
     - Icône + texte
     - Exemples:
       - 🟢 FAIBLE
       - 🟡 MODÉRÉ
       - 🟠 ÉLEVÉ
       - 🔴 CRITIQUE

   - **Statistiques Clés:**
     - Ligne:
       - "Sain: 75%" (vert)
       - | (séparateur)
       - "Maladie: 10%" (rouge)
       - | (séparateur)
       - "Ravageurs: 3%" (violet)
     - Police: 14px Medium

   **Actions (droite):**
   - **Bouton Voir:**
     - Style: Secondaire
     - Icône: `Eye`
     - Action: Ouvre rapport détaillé

   - **Bouton Télécharger:**
     - Style: Icône uniquement
     - Icône: `Download`
     - Tooltip: "Télécharger PDF"
     - Téléchargement direct

   - **Menu Plus (trois points):**
     - Icône: `MoreVertical`
     - Dropdown:
       - Comparer avec...
       - Dupliquer
       - Archiver
       - Supprimer (rouge)

4. **États Vides**
   - Si aucun rapport:
     - Illustration: Image drone stylisée
     - Texte: "Aucun rapport disponible"
     - Sous-texte: "Lancez un scan pour générer votre premier rapport"
     - Bouton CTA: "Démarrer un Scan"

   - Si recherche sans résultat:
     - Icône: `SearchX`
     - Texte: "Aucun résultat trouvé"
     - Suggestions: "Essayez de modifier vos filtres"
     - Bouton: "Réinitialiser les filtres"

5. **Pagination**
   - Design: Centré, espacé
   - Boutons:
     - Précédent: Icône `ChevronLeft`
     - Numéros: 1, 2, 3, ..., 8
     - Suivant: Icône `ChevronRight`
   - Active: Fond vert, texte blanc
   - Disabled: Gris, cursor not-allowed
   - Items par page: Dropdown (10/20/50)

**Fonctionnalités Avancées:**

**Vue Alternative (Toggle):**
- Icône: `LayoutGrid` / `LayoutList`
- Grille: 3 colonnes, cartes verticales
- Liste: Détails étendus (défaut)

**Tri:**
- Dropdown: "Trier par"
- Options:
  - Date (plus récent)
  - Date (plus ancien)
  - Sévérité (décroissant)
  - Nom parcelle (A-Z)
- Icône tri: `ArrowUpDown`

**Sélection Multiple:**
- Checkbox sur chaque carte
- Actions groupées en header:
  - Tout sélectionner
  - Télécharger sélection
  - Comparer sélection
  - Supprimer sélection

**Comparaison:**
- Sélectionner 2-4 rapports
- Bouton: "Comparer"
- Ouvre vue côte à côte avec:
  - Cartes alignées
  - Graphiques superposés
  - Évolution temporelle

**Animations:**
- Chargement: Skeleton cards (3-4)
- Filtre: Fade out/in liste
- Suppression: Slide out + collapse

**Responsive Mobile:**
```
┌────────────────┐
│ [Recherche]    │
│ [Filtres ▾]    │
│                │
│ [Carte Rapport]│
│ ┌────────────┐ │
│ │[Mini]      │ │
│ │Parcelle    │ │
│ │15/03 14:32 │ │
│ │[Badge]     │ │
│ │Stats       │ │
│ │[Actions]   │ │
│ └────────────┘ │
│                │
│ [Pagination]   │
└────────────────┘
```
- Miniature plus petite: 80x60px
- Layout: Vertical
- Actions: Menu hamburger
- Filtres: Bottom sheet

---

### Page 7: Chatbot Green Bot

**Layout:**
```
┌────────────────────────────────────────────────────┐
│ [Sidebar] │ [Zone Chat]                            │
│           │ ┌────────────────────────────────────┐ │
│ [Liste    │ │ [Header: Green Bot 🤖]             │ │
│  Conver-  │ ├────────────────────────────────────┤ │
│  sations] │ │                                    │ │
│           │ │ [Message Bot]                      │ │
│ • Actuelle│ │ Bonjour ! Comment puis-je...       │ │
│ • Hier    │ │                                    │ │
│ • 12 mars │ │      [Message Utilisateur]         │ │
│           │ │      Mildiou sur maïs              │ │
│ [+Nouveau]│ │                                    │ │
│           │ │ [Message Bot avec image]           │ │
│           │ │ Voici les symptômes...             │ │
│           │ │ [Image]                            │ │
│           │ │                                    │ │
│           │ ├────────────────────────────────────┤ │
│           │ │ [Barre de Saisie]                  │ │
│           │ │ 📎 📷 🎤 │ Posez votre question... │ │
│           │ └────────────────────────────────────┘ │
└────────────────────────────────────────────────────┘
```

**Éléments et Interactions:**

1. **Sidebar Conversations (gauche)**

   **Header:**
   - Titre: "Conversations"
   - Bouton: "+ Nouvelle" (vert, icône `Plus`)

   **Liste:**
   - **Conversation Active:**
     - Fond: Vert-50
     - Bordure gauche: Verte 3px
     - Nom: Premier message tronqué
     - Date: Format relatif
     - Badge: Point vert si non lue

   - **Conversations Passées:**
     - Groupées par date:
       - Aujourd'hui
       - Hier
       - Cette semaine
       - Plus ancien
     - Hover: Fond gris clair
     - Actions (hover):
       - Renommer (icône `Edit2`)
       - Supprimer (icône `Trash2`)

   **Footer Sidebar:**
   - Statistiques:
     - Nombre total conversations
     - Messages ce mois
   - Bouton: "Nettoyer anciennes"

2. **Zone Chat Principale**

   **Header Chat:**
   - Avatar: Bot (icône `Bot` dans cercle vert)
   - Nom: "Green Bot" (18px Semibold)
   - Sous-titre: "Assistant agricole IA"
   - Statut: "🟢 En ligne"
   - Actions:
     - Icône `Info`: Ouvre panel détails bot
     - Icône `MoreVertical`: Menu (exporter, archiver)

   **Zone Messages (scroll):**
   - Padding: 24px
   - Fond: Dégradé subtil (hero)
   - Auto-scroll bas: Nouveaux messages

   **Message Bot:**
   ```
   ┌─────────────────────────────┐
   │ [Avatar] Green Bot          │
   │          10:32              │
   │                             │
   │ ┌───────────────────────┐   │
   │ │ Bonjour ! Je suis votre│   │
   │ │ assistant agricole...  │   │
   │ │                        │   │
   │ │ [Boutons Suggestions]  │   │
   │ │ • Identifier maladie   │   │
   │ │ • Conseils culture     │   │
   │ └───────────────────────┘   │
   └─────────────────────────────┘
   ```
   - Style:
     - Aligné: Gauche
     - Fond: Blanc
     - Border-radius: 12px (coin bas-gauche plat)
     - Shadow: Subtile
     - Max-width: 70%

   - Avatar:
     - 32x32px
     - Fond: Dégradé vert
     - Icône: `Bot`

   - Timestamp:
     - Police: 12px Regular
     - Couleur: Neutre-400
     - Position: Sous message

   - Actions message (hover):
     - Icône `Copy`: Copier texte
     - Icône `ThumbsUp`/`ThumbsDown`: Feedback

   **Message Utilisateur:**
   ```
                       ┌───────────────┐
                       │ Ma question   │
                       │ sur le mildiou│
                       └───────────────┘
                       10:33
   ```
   - Style:
     - Aligné: Droite
     - Fond: Dégradé vert
     - Texte: Blanc
     - Border-radius: 12px (coin bas-droit plat)
     - Max-width: 70%

3. **Types de Messages Spéciaux**

   **Message avec Image:**
   ```
   ┌────────────────────────────┐
   │ Voici les symptômes du     │
   │ mildiou sur maïs :         │
   │                            │
   │ [Image 300x200px]          │
   │                            │
   │ Les feuilles présentent... │
   └────────────────────────────┘
   ```
   - Image: Border-radius 8px, cliquable (lightbox)
   - Légende: Sous l'image, italique

   **Message avec Document:**
   ```
   ┌────────────────────────────┐
   │ 📄 Guide_Mildiou.pdf       │
   │    1.2 Mo                  │
   │    [Télécharger]           │
   └────────────────────────────┘
   ```
   - Icône selon type fichier
   - Nom + taille
   - Bouton téléchargement

   **Message Audio:**
   ```
   ┌────────────────────────────┐
   │ 🎤 [▶️ ═══════░░] 00:45    │
   │    Réponse vocale          │
   └────────────────────────────┘
   ```
   - Player audio intégré
   - Wave form visualisation
   - Contrôles: Play/Pause, vitesse

   **Message avec Carte:**
   ```
   ┌────────────────────────────┐
   │ Voici la zone affectée :   │
   │                            │
   │ [Miniature Carte]          │
   │ Parcelle Nord - Zone A3    │
   │                            │
   │ [Voir sur la carte]        │
   └────────────────────────────┘
   ```
   - Embed carte interactive mini
   - Bouton CTA vers page carte complète

4. **Suggestions Rapides (Chips)**
   - Apparaissent après message bot
   - Design: Pills horizontales scrollables
   - Exemples:
     ```
     [🌱 Identifier maladie] [💧 Conseil arrosage]
     [🌤️ Météo] [📊 Mes stats]
     ```
   - Clic: Envoie automatiquement

5. **Barre de Saisie**

   **Input Principal:**
   - Placeholder: "Posez votre question..."
   - Auto-resize: Jusqu'à 5 lignes
   - Fond: Blanc
   - Border: Neutre-200
   - Focus: Border verte + shadow

   **Boutons Gauche:**
   - **📎 Joindre Fichier:**
     - Icône: `Paperclip`
     - Formats: PDF, images, CSV
     - Max: 10 Mo
     - Preview avant envoi

   - **📷 Photo:**
     - Icône: `Camera`
     - Options:
       - Prendre photo
       - Galerie
       - Dernière photo drone
     - Preview + crop

   - **🎤 Audio:**
     - Icône: `Mic`
     - Maintenir pour enregistrer
     - Animation: Pulse rouge
     - Max: 2 minutes

   **Bouton Envoi (droite):**
   - Icône: `Send`
   - Fond: Dégradé vert (si texte)
   - Disabled: Gris (si vide)
   - Animation: Icône avion qui décolle

6. **Fonctionnalités RAG Spécialisées**

   **Détection Automatique:**
   - Image uploaded → Analyse automatique
   - Question détectée → Recherche dans knowledge base
   - Parcelle mentionnée → Contexte chargé

   **Sources Affichées:**
   ```
   ┌────────────────────────────┐
   │ Réponse basée sur :        │
   │                            │
   │ 📚 Sources (3):            │
   │ • Guide IRAD Maïs p.42     │
   │ • Votre rapport 12/03      │
   │ • Base maladies tropicales │
   │                            │
   │ [Voir détails sources]     │
   └────────────────────────────┘
   ```
   - Liste cliquable
   - Ouvre références complètes

   **Suggestions Contextuelles:**
   - Analyse le contexte conversation
   - Propose questions suivantes logiques
   - Exemples après diagnostic:
     ```
     Et ensuite ?
     • Quel traitement appliquer ?
     • Où acheter le produit ?
     • Combien ça coûte ?
     ```

**États Spéciaux:**

**Bot en train d'écrire:**
- Animation: 3 points qui pulsent
- Texte: "Green Bot est en train d'écrire..."
- Icône: Avatar qui "réfléchit"

**Erreur:**
- Message: Fond rouge clair
- Icône: `AlertCircle`
- Texte: "Erreur de connexion"
- Bouton: "Réessayer"

**Nouveau Chat:**
- Message accueil personnalisé:
  - "Bonjour [Prénom] ! 👋"
  - "Comment puis-je vous aider aujourd'hui ?"
- Suggestions catégories:
  - 🌱 Maladies & Ravageurs
  - 💧 Irrigation & Fertilisation
  - 📊 Analyse Parcelles
  - 🛒 Produits & Fournisseurs

**Animations:**
- Nouveaux messages: Slide in from bottom
- Bot typing: Dots wave animation
- Envoi: Message whoosh up
- Feedback: Thumb bounce

**Responsive Mobile:**
```
┌──────────────────┐
│ [<] Green Bot 🤖 │
├──────────────────┤
│                  │
│ [Messages]       │
│                  │
│ ...              │
│                  │
├──────────────────┤
│ 📎 📷 🎤 [Input] │
└──────────────────┘
```
- Liste conversations: Drawer gauche (swipe)
- Plein écran pour chat
- Actions: Bottom sheet
- Clavier: Push up interface

---

### Page 8: Profil Utilisateur

**Layout:**
```
┌────────────────────────────────────────────────────┐
│ [Header Cover: Dégradé vert]                       │
│                                                     │
│        [Avatar 128x128px]                          │
│        Jean Dupont                                  │
│        @jeandupont                                  │
│        🌱 Agriculteur                               │
│                                                     │
├────────────────────────────────────────────────────┤
│                                                     │
│  📊 STATISTIQUES                                    │
│  ┌──────┬──────┬──────┬──────┐                    │
│  │ 12   │ 45   │ 5    │ 892  │                    │
│  │Parc. │Scans │Rap.  │Ha    │                    │
│  └──────┴──────┴──────┴──────┘                    │
│                                                     │
│  📝 INFORMATIONS PERSONNELLES                       │
│  Nom complet : Jean Dupont                         │
│  Email : jean.dupont@email.com                     │
│  Téléphone : +237 6 XX XX XX XX                    │
│  Statut : Agriculteur                              │
│  Région : Littoral, Douala                         │
│  Membre depuis : 15 janvier 2026                   │
│                                                     │
│  [Bouton: Modifier le Profil]                      │
│  [Bouton Secondaire: Déconnexion]                  │
│  [Bouton Danger: Supprimer le Compte]              │
│                                                     │
└────────────────────────────────────────────────────┘
```

**Éléments et Interactions:**

1. **Header Cover**
   - Dimensions: Pleine largeur, hauteur 200px
   - Fond: Dégradé hero avec pattern feuilles subtil
   - Bouton éditer (hover): Icône `Camera` pour changer cover

2. **Avatar**
   - Dimensions: 128x128px
   - Position: Centré, superposé au cover (-64px)
   - Border: Blanc 4px
   - Shadow: Large
   - Upload hover:
     - Overlay semi-transparent
     - Icône: `Camera`
     - Texte: "Changer"
   - Formats: JPG, PNG, max 5 Mo
   - Crop: Modal avec ajustement

3. **Informations Principales**
   - **Nom:**
     - Police: Outfit Bold 28px
     - Couleur: Neutre-900
     - Centré

   - **Username:**
     - Police: 16px Regular
     - Couleur: Neutre-500
     - Préfixe: @ (style Twitter)
     - Centré sous le nom

   - **Badge Statut:**
     - Pill avec icône:
       - 🌱 Agriculteur (vert)
       - 🏢 Entreprise (bleu)
       - 🔬 Chercheur (violet)
     - Centré sous username

4. **Cartes Statistiques**
   - Layout: 4 colonnes égales
   - Design:
     ```
     ┌────────┐
     │   12   │ ← 32px Bold, vert
     │ Parc.  │ ← 14px Regular, gris
     └────────┘
     ```
   - Hover: Scale 1.05
   - Cliquable: Navigue vers section pertinente

5. **Section Informations**
   - **Titre:** "Informations Personnelles" + icône `User`
   - **Liste:**
     - Format: Label (gris) : Valeur (noir)
     - Espacement: 16px entre items
     - Items:
       - Nom complet
       - Email (vérifié avec badge vert ✓)
       - Téléphone (vérifié ou non)
       - Statut
       - Région (avec icône `MapPin`)
       - Date d'inscription (avec icône `Calendar`)

6. **Boutons d'Actions**

   **Modifier le Profil:**
   - Style: Primaire
   - Icône: `Edit`
   - Ouvre modal:
     ```
     Modal Édition
     ├─ Avatar upload
     ├─ Inputs: Nom, Prénom
     ├─ Email (confirmation requise si changé)
     ├─ Téléphone
     ├─ Dropdown: Région
     ├─ Textarea: Bio (optionnel)
     └─ [Enregistrer] [Annuler]
     ```

   **Déconnexion:**
   - Style: Secondaire (outline)
   - Icône: `LogOut`
   - Confirmation: Toast "Voulez-vous vraiment vous déconnecter ?"
   - Action: Clear session + redirect login

   **Supprimer le Compte:**
   - Style: Danger (rouge)
   - Icône: `Trash2`
   - Confirmation: Modal critique
     ```
     ⚠️ Attention

     Cette action est IRRÉVERSIBLE.
     Toutes vos données seront perdues.

     [Input: Tapez "SUPPRIMER" pour confirmer]

     [Annuler] [🗑️ Supprimer définitivement]
     ```
   - Nécessite: Mot de passe pour sécurité

**Sections Additionnelles (Tabs):**

**Tab Activité:**
- Timeline des actions:
  - Scan effectué
  - Rapport généré
  - Produit acheté
- Format:
  ```
  🔵 ──── Il y a 2 heures
         Scan parcelle Nord

  🟢 ──── Hier à 14:32
         Rapport généré
  ```

**Tab Badges:**
- Système de récompenses:
  - 🏆 Premier scan
  - 🌟 10 rapports générés
  - 🎯 Expert diagnostique
- Progress bars pour débloquer suivant

**Animations:**
- Chargement profil: Avatar skeleton + info placeholders
- Modification: Smooth transition
- Suppression: Countdown 5s avec possibilité annulation

**Responsive Mobile:**
- Cover réduit: 120px hauteur
- Avatar: 96x96px
- Stats: Grille 2x2
- Infos: Liste verticale complète
- Actions: Stack vertical

---

### Page 9: Paramètres

**Layout:**
```
┌────────────────────────────────────────────────────┐
│ [Sidebar] │ [Zone Paramètres]                      │
│           │                                         │
│ Général   │ ⚙️ PARAMÈTRES GÉNÉRAUX                 │
│ Affichage │                                         │
│ Notifs    │ 🌍 Langue                              │
│ Sécurité  │ [Dropdown: Français ▾]                 │
│ Données   │                                         │
│           │ 🔔 Notifications                        │
│           │ ☑ Email                                 │
│           │ ☑ Push                                  │
│           │ ☐ SMS                                   │
│           │                                         │
│           │ 🎨 Thème                                │
│           │ ⚪ Clair  ⚫ Sombre  🔄 Auto            │
│           │                                         │
│           │ [Enregistrer les Modifications]         │
└────────────────────────────────────────────────────┘
```

**Sections:**

**1. Général**

- **Langue:**
  - Dropdown: Français, English, Deutsch
  - Changement immédiat après sélection
  - Flag icônes

- **Fuseau Horaire:**
  - Auto-détecté
  - Override possible
  - Format: UTC+1 (Douala)

- **Format Date:**
  - Options:
    - DD/MM/YYYY
    - MM/DD/YYYY
    - YYYY-MM-DD

- **Unités:**
  - Température: °C / °F
  - Surface: Hectares / Acres
  - Distance: m / ft

**2. Affichage**

- **Thème:**
  - Radio buttons:
    - ⚪ Clair (défaut)
    - ⚫ Sombre
    - 🔄 Automatique (selon heure)
  - Preview en temps réel
  - Transition smooth 300ms

- **Couleur d'Accent:**
  - Palette: 6 couleurs prédéfinies
    - Vert (défaut)
    - Bleu
    - Violet
    - Orange
    - Rose
    - Teal
  - Swatch cliquables
  - Appliqué à boutons, liens, badges

- **Densité Interface:**
  - Slider: Compacte ↔ Confortable ↔ Aérée
  - Affecte: Padding, spacing général
  - Preview miniature

- **Animations:**
  - Toggle: Activer/Désactiver
  - Pour réduire motion (accessibilité)

**3. Notifications**

- **Canaux:**
  - ☑ Email
  - ☑ Push navigateur
  - ☐ SMS
  - ☐ WhatsApp

- **Types d'Alertes:**
  ```
  Scan terminé              [Toggle ✓]
  Maladie critique détectée [Toggle ✓]
  Nouveau message chatbot   [Toggle ✗]
  Produit marketplace       [Toggle ✗]
  Newsletter hebdomadaire   [Toggle ✓]
  ```

- **Fréquence:**
  - Temps réel
  - Résumé quotidien (heure configurable)
  - Résumé hebdomadaire

- **Ne pas déranger:**
  - Toggle: Actif/Inactif
  - Plage horaire: 22h00 - 07h00
  - Exceptions: Alertes critiques uniquement

**4. Sécurité**

- **Modifier Mot de Passe:**
  - Formulaire:
    ```
    [Input: Ancien mot de passe]
    [Input: Nouveau mot de passe]
    [Input: Confirmer nouveau]
    [Indicateur force]
    [Bouton: Mettre à jour]
    ```
  - Validation: Min 8 caractères, 1 majuscule, 1 chiffre

- **Authentification 2FA:**
  - Toggle: Activer/Désactiver
  - Méthodes:
    - SMS
    - Application (Google Authenticator)
  - QR Code setup

- **Sessions Actives:**
  - Liste:
    ```
    🖥️ Chrome Windows
       Douala, Cameroun
       Actif maintenant
       [Révoquer]

    📱 Safari iPhone
       Il y a 2 jours
       [Révoquer]
    ```
  - Bouton: "Déconnecter tous les appareils"

- **Journaux d'Activité:**
  - Historique connexions
  - Actions sensibles
  - Téléchargement CSV

**5. Données & Confidentialité**

- **Stockage Utilisé:**
  - Jauge circulaire: "1.2 Go / 5 Go"
  - Détails:
    - Images: 800 Mo
    - Rapports: 300 Mo
    - Autres: 100 Mo

- **Exporter Données:**
  - Bouton: "Télécharger mes données"
  - Format: ZIP (JSON + PDF + Images)
  - Délai: "Disponible sous 24h"

- **Supprimer Données:**
  - Par catégorie:
    - ☐ Historique scans
    - ☐ Conversations chatbot
    - ☐ Données parcelles
  - Bouton: "Supprimer sélection"

- **Confidentialité:**
  - Toggle: Profil public/privé
  - Toggle: Partager stats anonymes (amélioration)
  - Lien: "Politique de confidentialité"

**6. Intégrations (si Pro/Premium)**

- **API:**
  - Clé API: [xxxxxxxxxxxxxxxx] [Régénérer]
  - Documentation: Lien externe

- **Webhooks:**
  - Configurer URL callbacks
  - Événements: Scan complété, Rapport généré

- **Exports Automatiques:**
  - Vers: Google Drive, Dropbox, OneDrive
  - Fréquence: Quotidienne/Hebdomadaire

**Animations:**
- Changement thème: Transition couleurs 300ms
- Sauvegarde: Icône checkmark verte + toast
- Erreur validation: Shake champ + message rouge

**Responsive Mobile:**
- Sidebar → Tabs horizontaux scrollables
- Sections → Accordions
- Toggles → Plus gros (44px min)
- Boutons sauvegarde → Sticky bottom

---

### Page 10: Marketplace

**Layout:**
```
┌────────────────────────────────────────────────────┐
│ [Header]                                           │
│  🛒 Marketplace Agricole                           │
│  [Recherche________________________] [Panier: 3]   │
│                                                     │
│  [Catégories: Semences | Outils | Engrais...]      │
│                                                     │
│  [Filtres ▾]                                       │
│                                                     │
│  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐          │
│  │ Img  │  │ Img  │  │ Img  │  │ Img  │          │
│  │      │  │      │  │      │  │      │          │
│  │Produit│  │Produit│  │Produit│  │Produit│          │
│  │⭐⭐⭐⭐ │  │⭐⭐⭐⭐⭐│  │⭐⭐⭐   │  │⭐⭐⭐⭐ │          │
│  │$$$   │  │$$    │  │$$$$  │  │$$$   │          │
│  │[+🛒] │  │[+🛒] │  │[+🛒] │  │[+🛒] │          │
│  └──────┘  └──────┘  └──────┘  └──────┘          │
│                                                     │
│  [Pagination]                                       │
└────────────────────────────────────────────────────┘
```

**Éléments et Interactions:**

1. **Barre de Recherche**
   - Placeholder: "Rechercher produits, vendeurs..."
   - Icône: `Search`
   - Autocomplete: Suggestions + historique
   - Recherche vocale: Icône `Mic` (sur mobile)
   - Filtres avancés: Icône `SlidersHorizontal`

2. **Indicateur Panier**
   - Icône: `ShoppingCart`
   - Badge: Nombre d'articles
   - Animation: Bounce lors ajout
   - Clic: Ouvre drawer panier

3. **Catégories (Pills horizontales)**
   - **Liste:**
     - 🌱 Semences
     - 🛠️ Outils
     - 🧪 Engrais
     - 🐛 Pesticides
     - 💧 Irrigation
     - 🚜 Équipements
   - Active: Fond vert, texte blanc
   - Scroll horizontal sur mobile

4. **Panel Filtres (collapsible)**

   **Prix:**
   - Slider double: Min — Max
   - Input rapides: 0-1000 | 1000-5000 | 5000+

   **Notes:**
   - Checkboxes: ⭐⭐⭐⭐⭐ et plus, etc.

   **Vendeur:**
   - Dropdown: Tous | Certifiés uniquement
   - Toggle: Vendeurs locaux (rayon 50km)

   **Disponibilité:**
   - Radio: En stock | Pré-commande | Tous

   **Livraison:**
   - Checkboxes: Gratuite | Express | Standard

5. **Carte Produit**

   **Design:**
   ```
   ┌──────────────────┐
   │  [Image 300x250] │
   │  [Badge: -20%]   │
   ├──────────────────┤
   │ Nom Produit      │
   │ ⭐⭐⭐⭐⭐ (45)    │
   │                  │
   │ 12,500 FCFA      │
   │ ────────         │
   │ 15,000 FCFA      │
   │                  │
   │ 📍 Douala        │
   │ 👤 Vendeur ABC   │
   │                  │
   │ [Ajouter 🛒]     │
   └──────────────────┘
   ```

   **Image:**
   - Ratio: 4:3
   - Lazy loading
   - Hover: Zoom 1.05 + overlay
   - Badges coins:
     - Promo: Rouge "-20%"
     - Nouveau: Vert "Nouveau"
     - Certifié: Badge doré "✓"

   **Nom:**
   - Police: 16px Semibold
   - Max 2 lignes, ellipsis
   - Hover: Underline

   **Notes:**
   - Étoiles: Gold filled/outlined
   - Nombre avis: (45) gris
   - Cliquable: Scroll vers avis

   **Prix:**
   - Actuel: 18px Bold, vert
   - Barré si promo: 14px, gris, line-through

   **Localisation:**
   - Icône: `MapPin`
   - Ville + distance si géoloc active

   **Vendeur:**
   - Icône: `Store`
   - Nom cliquable → profil vendeur
   - Badge vérifié si certifié

   **Bouton Ajouter:**
   - Style: Primaire, pleine largeur
   - Icône: `ShoppingCart`
   - States:
     - Default: "Ajouter au panier"
     - Loading: Spinner
     - Succès: Checkmark green 500ms
   - Animation: Cart icon flies to header

6. **Drawer Panier (side)**

   **Header:**
   - Titre: "Mon Panier (3)"
   - Bouton fermer: `X`

   **Liste Articles:**
   ```
   [Miniature] Produit 1
               2× | 12,500 FCFA
               [- | 2 | +] [🗑️]

   [Miniature] Produit 2
               1× | 8,000 FCFA
               [- | 1 | +] [🗑️]
   ```

   - Quantité: Stepper (-/+)
   - Supprimer: Icône `Trash2`, confirmation

   **Footer:**
   ```
   Sous-total:     33,000 FCFA
   Livraison:       2,000 FCFA
   ─────────────────────────
   Total:          35,000 FCFA

   [Commander 🚀]
   [Continuer mes achats]
   ```

7. **Formulaire Commande (Modal/Page)**

   **Étapes:**
   1. **Informations Livraison**
      - Nom, Prénom
      - Téléphone
      - Adresse complète
      - Région, Ville
      - Instructions spéciales

   2. **Mode Livraison**
      - Radio cards:
        ```
        ⚡ Express (1-2 jours)     +5,000 FCFA
        📦 Standard (3-5 jours)    +2,000 FCFA
        🏪 Retrait en magasin       Gratuit
        ```

   3. **Paiement**
      - Méthodes:
        - 💳 Carte bancaire
        - 📱 Mobile Money (MTN, Orange)
        - 💰 Paiement à la livraison
      - Sécurisé: Badge padlock

   4. **Confirmation**
      - Récapitulatif
      - CGV checkbox
      - Bouton: "Valider la commande"

**États Spéciaux:**

**Liste Vide:**
- Illustration: Panier vide
- Texte: "Aucun produit trouvé"
- CTA: "Explorer les catégories"

**Panier Vide:**
- Illustration: Panier triste
- Texte: "Votre panier est vide"
- CTA: "Découvrir les produits"

**Animations:**
- Ajout panier: Icon fly animation
- Suppression: Slide out + collapse
- Chargement produits: Skeleton grid

**Responsive Mobile:**
- Grille: 2 colonnes → 1 colonne
- Filtres: Bottom sheet
- Panier: Full screen overlay
- Stepper: Plus grand (touch-friendly)

---

### Page 11: Détail Produit

**Layout:**
```
┌────────────────────────────────────────────────────┐
│ [Breadcrumb: Accueil > Marketplace > Semences]     │
│                                                     │
│ ┌──────────────┐  │  NOM DU PRODUIT                │
│ │              │  │  ⭐⭐⭐⭐⭐ (45 avis)            │
│ │  Image       │  │                                 │
│ │  Principale  │  │  15,000 FCFA                    │
│ │              │  │  ──────────                     │
│ │              │  │  18,000 FCFA (-17%)             │
│ │              │  │                                 │
│ ├──────────────┤  │  📦 En stock (125 unités)      │
│ │ [📷][📷][📷]│  │  🚚 Livraison 2-3 jours        │
│ └──────────────┘  │                                 │
│                    │  [- | 1 | +] [Ajouter 🛒]      │
│                    │  [❤️ Favoris] [📤 Partager]   │
│                                                     │
│ ┌───────────────────────────────────────────────┐  │
│ │ 📝 DESCRIPTION                                │  │
│ │ Lorem ipsum dolor sit amet...                 │  │
│ └───────────────────────────────────────────────┘  │
│                                                     │
│ ┌───────────────────────────────────────────────┐  │
│ │ 👤 INFORMATIONS VENDEUR                       │  │
│ │ [Avatar] Agricole Supply SARL                 │  │
│ │          ⭐ 4.8/5 (234 ventes)                │  │
│ │          📍 Douala, Cameroun                  │  │
│ │          📞 +237 6 XX XX XX XX                │  │
│ │          [Contacter] [Voir boutique]          │  │
│ └───────────────────────────────────────────────┘  │
│                                                     │
│ ┌───────────────────────────────────────────────┐  │
│ │ ⭐ AVIS CLIENTS (45)                          │  │
│ │                                                │  │
│ │ ⭐⭐⭐⭐⭐ Jean D. • Il y a 2 jours              │  │
│ │ Excellent produit, livraison rapide...        │  │
│ │ [👍 12] [👎 0]                                │  │
│ │                                                │  │
│ │ ⭐⭐⭐⭐ Marie K. • Il y a 1 semaine            │  │
│ │ Très bon rapport qualité/prix...              │  │
│ │ [👍 8] [👎 1]                                 │  │
│ │                                                │  │
│ │ [Voir tous les avis]                           │  │
│ └───────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────┘
```

**Éléments et Interactions:**

1. **Galerie Images**

   **Image Principale:**
   - Dimensions: 600x600px (desktop)
   - Zoom: Clic ou hover → loupe
   - Lightbox: Clic plein écran
   - Navigation: Flèches gauche/droite

   **Miniatures:**
   - 4-6 images
   - Défilement horizontal
   - Active: Border verte 2px
   - Clic: Change principale

   **Badges Overlay:**
   - Nouveau: Coin haut-gauche
   - Promo: Coin haut-droit

2. **Informations Produit**

   **Nom:**
   - Police: Outfit Bold 32px
   - Couleur: Neutre-900

   **Notes:**
   - Étoiles: 24px
   - Texte: "(45 avis)" cliquable
   - Scroll vers section avis

   **Prix:**
   - Actuel: 36px Bold, vert
   - Original: 24px, gris, barré
   - Badge: "-17%" rouge

   **Stock:**
   - Icône: `Package`
   - Couleurs:
     - Vert: >50 unités
     - Orange: 10-50
     - Rouge: <10 + "Dernières pièces!"

   **Livraison:**
   - Icône: `Truck`
   - Estimation: "2-3 jours ouvrés"
   - Gratuite si badge

3. **Section Achat**

   **Quantité Stepper:**
   - Boutons: - et +
   - Input: Centré, éditable
   - Min: 1, Max: Stock disponible
   - Validation temps réel

   **Bouton Ajouter Panier:**
   - Style: Primaire, large
   - Icône: `ShoppingCart`
   - States:
     - Default
     - Hover: Scale 1.02
     - Loading: Spinner
     - Succès: Checkmark 500ms
     - Erreur: Shake + message

   **Boutons Secondaires:**
   - **Favoris:**
     - Icône: `Heart` (outline → filled)
     - Toggle: Ajouter/Retirer
     - Count: Nombre de favoris

   - **Partager:**
     - Icône: `Share2`
     - Options:
       - Copier lien
       - WhatsApp
       - Facebook
       - Email

4. **Tabs Informations Détaillées**

   **Description:**
   - Texte riche: Bold, italique, listes
   - Collapse si >500 mots
   - Bouton: "Lire plus"

   **Spécifications:**
   - Tableau:
     ```
     Marque        | AgriSeed Pro
     Origine       | Cameroun
     Poids         | 1 kg
     Conditionnement | Sachet
     Certification | Bio
     ```

   **Utilisation:**
   - Guide étape par étape
   - Icônes illustratives
   - Vidéo tutoriel (si disponible)

5. **Card Vendeur**

   **Avatar/Logo:**
   - 64x64px
   - Badge vérifié si certifié

   **Informations:**
   - Nom: 20px Semibold
   - Note: ⭐ 4.8/5
   - Ventes: "(234 ventes)" gris
   - Localisation: Icône + ville
   - Téléphone: Icône + numéro (clic → appel)

   **Actions:**
   - **Contacter:**
     - Ouvre chatbot avec contexte produit
     - Message pré-rempli

   - **Voir Boutique:**
     - Page tous produits du vendeur
     - Filtres pré-appliqués

6. **Section Avis**

   **Statistiques:**
   ```
   ⭐⭐⭐⭐⭐ 4.6/5 (45 avis)

   5★ ████████████████ 72%
   4★ ███████░░░░░░░░░ 18%
   3★ ██░░░░░░░░░░░░░░  8%
   2★ ░░░░░░░░░░░░░░░░  2%
   1★ ░░░░░░░░░░░░░░░░  0%
   ```

   **Filtres Avis:**
   - Par étoiles: Checkboxes
   - Avec photo: Toggle
   - Plus récents / Plus utiles: Dropdown

   **Card Avis:**
   ```
   ┌─────────────────────────────┐
   │ [Avatar] Jean Dupont        │
   │          ⭐⭐⭐⭐⭐           │
   │          Il y a 2 jours      │
   │                             │
   │ Excellent produit ! La       │
   │ qualité est au rendez-vous.  │
   │                             │
   │ [📷 Photo] [📷 Photo]       │
   │                             │
   │ 👍 12    👎 0               │
   │                             │
   │ [Réponse vendeur ▾]         │
   └─────────────────────────────┘
   ```

   - Avatar: 40x40px
   - Nom: 16px Semibold
   - Date: Relative ou absolue
   - Étoiles: Visual rating
   - Texte: Max 500 caractères, "Lire plus"
   - Photos: Cliquables, lightbox
   - Votes: Utile/Pas utile
   - Réponse: Collapsible si existe

   **Laisser Avis:**
   - Bouton: "Écrire un avis"
   - Formulaire modal:
     - Note: 5 étoiles cliquables
     - Titre (optionnel)
     - Commentaire (requis)
     - Photos: Upload jusqu'à 3
     - [Publier]

7. **Produits Similaires**
   - Carrousel: 4-6 produits
   - Même catégorie ou même vendeur
   - Navigation: Flèches + dots

**Animations:**
- Chargement: Skeleton layout
- Ajout panier: Icon fly + cart bounce
- Zoom image: Smooth transition 300ms
- Vote avis: Number count-up

**Responsive Mobile:**
- Galerie: Swipe horizontal
- Layout: Stack vertical
- Sticky footer: Prix + Ajouter
- Tabs: Accordion
- Avis: Simplified cards

---

### Page 12: Tableau de Bord (Dashboard)

**Layout:**
```
┌────────────────────────────────────────────────────┐
│ Bonjour, Jean! 👋                                  │
│ Dernière activité: Aujourd'hui à 10:32             │
│                                                     │
│ ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐           │
│ │ 12   │  │ 45   │  │ 5    │  │ 892  │           │
│ │Scans │  │Rappts│  │Alerts│  │Ha    │           │
│ │📊 +2 │  │📄 +3 │  │⚠️ +1 │  │🌾    │           │
│ └──────┘  └──────┘  └──────┘  └──────┘           │
│                                                     │
│ ┌────────────────────┐  ┌───────────────────────┐ │
│ │ 📈 ÉVOLUTION       │  │ 🥧 RÉPARTITION        │ │
│ │ [Graphique Lignes] │  │ [Graphique Camembert] │ │
│ └────────────────────┘  └───────────────────────┘ │
│                                                     │
│ ┌─────────────────────────────────────────────┐   │
│ │ ⚠️ ALERTES RÉCENTES                        │   │
│ │ • Maladie détectée - Parcelle Nord          │   │
│ │ • Batterie drone faible - 15%               │   │
│ │ • Rapport prêt - Parcelle Sud               │   │
│ └─────────────────────────────────────────────┘   │
│                                                     │
│ ┌─────────────────────────────────────────────┐   │
│ │ 🗓️ CALENDRIER AGRICOLE                     │   │
│ │ [Timeline mois]                             │   │
│ └─────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────┘
```

**Éléments et Interactions:**

1. **Header Personnalisé**
   - **Salutation:**
     - Texte: "Bonjour, [Prénom]!" + emoji selon heure
       - 🌅 Matin (5h-12h)
       - ☀️ Après-midi (12h-18h)
       - 🌙 Soir (18h-23h)
       - 🌃 Nuit (23h-5h)
     - Police: Outfit Bold 28px

   - **Sous-titre:**
     - Dernière connexion
     - Météo actuelle (si géoloc)
     - Température + icône

2. **KPI Cards (4 colonnes)**

   **Design Carte:**
   ```
   ┌────────────┐
   │ [Icône]    │
   │   45       │ ← 36px Bold, couleur
   │ Rapports   │ ← 14px Medium, gris
   │            │
   │ 📄 +3      │ ← Évolution, vert/rouge
   └────────────┘
   ```

   - Fond: Blanc, hover lift
   - Icône: 32px, couleur thème
   - Nombre: Animation count-up
   - Évolution: Badge avec flèche
     - Vert: Positif
     - Rouge: Négatif
     - Gris: Stable

   **KPIs:**
   1. **Scans:**
      - Icône: `ScanLine`
      - Total scans effectués
      - +X cette semaine

   2. **Rapports:**
      - Icône: `FileText`
      - Rapports générés
      - +X ce mois

   3. **Alertes:**
      - Icône: `AlertTriangle`
      - Alertes actives
      - Couleur selon sévérité

   4. **Surface:**
      - Icône: `Maximize`
      - Hectares totaux surveillés
      - Nombre parcelles

3. **Graphique Évolution (Lignes)**

   **Titre:** "Évolution - 30 derniers jours"

   **Données:**
   - Axe X: Dates (format court)
   - Axe Y: Nombre/Pourcentage
   - Lignes:
     - Scans: Vert
     - Maladies: Rouge
     - Ravageurs: Violet

   **Interactions:**
   - Hover: Tooltip avec valeurs exactes
   - Légende: Cliquable (show/hide ligne)
   - Zoom: Drag pour sélection période

   **Options:**
   - Dropdown période: 7j / 30j / 3m / 1an
   - Toggle: Données absolues / relatives

4. **Graphique Répartition (Camembert)**

   **Titre:** "État des Cultures"

   **Segments:**
   - 🟢 Sain: 75%
   - 🟡 Attention: 12%
   - 🔴 Maladie: 10%
   - 🟣 Ravageurs: 3%

   **Design:**
   - Couleurs design system
   - Animation: Rotation + fade in
   - Hover: Segment lift + highlight
   - Center: Total hectares

   **Légende:**
   - Côté droit
   - Cliquable: Toggle visibilité
   - Avec pourcentage et valeur absolue

5. **Liste Alertes Récentes**

   **Card Alerte:**
   ```
   ┌────────────────────────────┐
   │ ⚠️ Maladie détectée        │
   │ Parcelle Nord - Zone A3    │
   │ Il y a 2 heures            │
   │ [Voir détails →]           │
   └────────────────────────────┘
   ```

   - Icône selon type:
     - Critique: `AlertOctagon` rouge
     - Warning: `AlertTriangle` orange
     - Info: `Info` bleu
   - Titre: 16px Semibold
   - Détails: 14px Regular, gris
   - Timestamp: Relatif
   - Action: Lien vers page concernée

   **Filtres:**
   - Tabs: Toutes / Non lues / Critiques
   - Badge count: Nombre non lues

6. **Calendrier Agricole**

   **Vue Mois:**
   ```
   Mars 2026
   ─────────────────────────
   L  M  M  J  V  S  D
   1  2  3  4  5  6  7
        🌱     🌱
   8  9  10 11 12 13 14
   💧       🌱
   15 16 17 18 19 20 21
      🌱    💧
   22 23 24 25 26 27 28
   29 30 31
   🌱
   ```

   - Icônes activités:
     - 🌱 Scan prévu
     - 💧 Irrigation
     - 🧪 Traitement
     - 🌾 Récolte
   - Clic jour: Détails + ajout événement

   **Événements:**
   - Liste sous calendrier
   - Format:
     ```
     📅 15 Mars - Scan Parcelle Nord
        10:00 - 12:00
        [Modifier] [Supprimer]
     ```

7. **Widgets Additionnels**

   **Météo:**
   - Prévisions 5 jours
   - Icône + température
   - Alerte si conditions défavorables

   **Tâches:**
   - Todo list intégrée
   - Checkbox + texte
   - Filtres: Aujourd'hui / Cette semaine / Toutes

   **Raccourcis:**
   - Boutons CTA:
     - Nouveau Scan
     - Voir Carte
     - Chatbot
   - Icône + label
   - Style: Cards avec hover

**Personnalisation:**
- Drag & drop widgets
- Resize containers
- Show/hide sections
- Sauvegarde layout par utilisateur

**Animations:**
- Chargement: Skeleton widgets
- Update données: Smooth transition
- KPI: Count-up animation
- Graphiques: Draw animation on scroll

**Responsive Mobile:**
- Stack vertical
- 2 colonnes KPI
- Graphiques: Largeur 100%
- Swipe calendar
- Bottom nav sticky

---

### Page 13: Recommandations

**Layout:**
```
┌────────────────────────────────────────────────────┐
│ 🌱 RECOMMANDATIONS PERSONNALISÉES                  │
│                                                     │
│ Basées sur votre région, la saison et vos données  │
│                                                     │
│ ┌─────────────────────────────────────────────┐   │
│ │ 🗓️ CALENDRIER AGRICOLE INTELLIGENT          │   │
│ │                                              │   │
│ │ [Dropdown: Région ▾] [Dropdown: Mois ▾]     │   │
│ │                                              │   │
│ │ Mars 2026 - Région Littoral                  │   │
│ │ ──────────────────────────────────────────   │   │
│ │                                              │   │
│ │ 🌽 MAÏS                           93% ✓      │   │
│ │ ├─ Plantation recommandée                    │   │
│ │ ├─ Conditions optimales                      │   │
│ │ └─ Précipitations: 150-200mm                 │   │
│ │                                              │   │
│ │ 🌾 RIZ                            87% ✓      │   │
│ │ ├─ Semis possible                            │   │
│ │ └─ Surveiller humidité                       │   │
│ │                                              │   │
│ │ 🍅 TOMATE                         45% ⚠️     │   │
│ │ ├─ Hors saison                               │   │
│ │ └─ Attendre avril-mai                        │   │
│ │                                              │   │
│ │ 🥔 MANIOC                         78% ✓      │   │
│ │ ├─ Plantation tardive possible               │   │
│ │ └─ Récolte dans 8-10 mois                    │   │
│ └─────────────────────────────────────────────┘   │
│                                                     │
│ ┌─────────────────────────────────────────────┐   │
│ │ 💡 CONSEILS PERSONNALISÉS                   │   │
│ │                                              │   │
│ │ Basés sur vos parcelles:                     │   │
│ │                                              │   │
│ │ 🌧️ Irrigation - Parcelle Nord              │   │
│ │ Réduire de 20% cette semaine                 │   │
│ │ (prévisions pluies)                          │   │
│ │ [Voir détails]                               │   │
│ │                                              │   │
│ │ 🧪 Traitement - Parcelle Sud                │   │
│ │ Appliquer fongicide préventif                │   │
│ │ (risque mildiou élevé)                       │   │
│ │ [Voir produits]                              │   │
│ └─────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────┘
```

**Éléments et Interactions:**

1. **Section Calendrier Agricole**

   **Filtres:**
   - **Région:**
     - Dropdown: Littoral, Centre, Ouest, etc.
     - Auto-détecté si géolocalisation
     - Change recommandations

   - **Mois:**
     - Slider: Jan → Déc
     - Affiche période actuelle par défaut
     - Navigation: Flèches prev/next

   **Card Culture:**
   ```
   ┌─────────────────────────┐
   │ 🌽 MAÏS           93% ✓ │
   │                         │
   │ [Jauge 93%: ████████░]  │
   │                         │
   │ ✓ Plantation recommandée│
   │ • Température: 22-28°C  │
   │ • Précipitations: OK    │
   │ • Humidité: Optimale    │
   │                         │
   │ [Guide complet →]       │
   └─────────────────────────┘
   ```

   **Jauge Compatibilité:**
   - 0-50%: Rouge, ❌ "Non recommandé"
   - 51-70%: Orange, ⚠️ "Possible avec précautions"
   - 71-100%: Vert, ✓ "Recommandé"

   **Détails:**
   - Conditions idéales:
     - Température
     - Pluviométrie
     - Type de sol
     - Durée culture

   - Timeline:
     - Semis: Semaine X
     - Entretien: Semaine Y
     - Récolte: Mois Z

   **Bouton Guide:**
   - Ouvre modal/page avec:
     - Instructions détaillées
     - Variétés adaptées
     - Fournisseurs recommandés (marketplace)
     - Vidéo tutoriel
     - PDF téléchargeable

2. **Section Conseils Personnalisés**

   **Card Conseil:**
   ```
   ┌──────────────────────────────┐
   │ 🌧️ Irrigation              │
   │ Parcelle Nord                │
   │ ──────────────               │
   │ Priorité: MOYENNE ●●○        │
   │                              │
   │ Réduire l'arrosage de 20%    │
   │ cette semaine. Prévisions:   │
   │ pluies 150mm.                │
   │                              │
   │ 📅 À appliquer: Maintenant   │
   │                              │
   │ [Marquer comme fait]         │
   │ [Voir détails]               │
   └──────────────────────────────┘
   ```

   **Icônes par Type:**
   - Irrigation: `Droplet`
   - Traitement: `Beaker`
   - Fertilisation: `Sprout`
   - Récolte: `Scissors`

   **Priorité:**
   - Haute: ●●● (rouge)
   - Moyenne: ●●○ (orange)
   - Basse: ●○○ (vert)

   **Actions:**
   - Marquer fait: Checkbox + archive
   - Voir détails: Expand avec plus d'infos
   - Rappel: Ajouter au calendrier

3. **Section Prévisions Météo**

   **Widget 7 Jours:**
   ```
   Lun   Mar   Mer   Jeu   Ven   Sam   Dim
   🌧️    ⛅    ☀️    ☀️    🌧️    ⛅    ☀️
   24°   26°   28°   29°   25°   26°   27°
   ```

   - Icônes météo animées
   - Température min/max
   - Précipitations (mm)
   - Vent (km/h)
   - Alerte: Banner si intempéries

4. **Section Analyses Prédictives**

   **Risques Détectés:**
   ```
   ⚠️ Risque Mildiou: ÉLEVÉ
   Conditions favorables détectées
   pour les 7 prochains jours.

   Action recommandée:
   • Traitement préventif
   • Surveillance renforcée zones humides

   [Voir produits] [Planifier traitement]
   ```

   - IA: Analyse historique + météo + état parcelles
   - Scores de risque: Faible/Modéré/Élevé/Critique
   - Timeline: Évolution risque 14 jours

5. **Section Optimisation Économique**

   **Scénarios:**
   ```
   💰 SIMULATION RENTABILITÉ

   Scénario 1: Maïs seul
   ├─ Investissement: 500,000 FCFA
   ├─ Rendement estimé: 3 tonnes/ha
   └─ Profit estimé: 1,200,000 FCFA

   Scénario 2: Maïs + Haricot (intercalaire)
   ├─ Investissement: 650,000 FCFA
   ├─ Rendement estimé: 2.5t + 0.8t
   └─ Profit estimé: 1,650,000 FCFA ✓

   [Comparer scénarios]
   ```

   - Basé sur: Surface, région, prix marché
   - Variables: Intrants, main d'œuvre, rendement
   - Graphique: Seuil rentabilité

**Animations:**
- Jauge compatibilité: Fill animation
- Météo: Icon transitions
- Conseils: Slide in with stagger
- Graphiques: Draw on scroll

**Responsive Mobile:**
- Stack vertical
- Calendrier: Swipe horizontal
- Conseils: Cards stack
- Météo: Horizontal scroll

---

### Page 14: Gestion Parcelles

**Layout:**
```
┌────────────────────────────────────────────────────┐
│ 🗺️ MES PARCELLES                                   │
│ [Recherche...] [Filtres ▾] [+ Nouvelle Parcelle]  │
│                                                     │
│ Vue: [🗂️ Liste] [📍 Carte] [📊 Statistiques]      │
│                                                     │
│ ┌─────────────────────────────────────────────┐   │
│ │ [Miniature Carte]  Parcelle Nord             │   │
│ │                    🌽 Maïs                   │   │
│ │                    2.4 hectares              │   │
│ │                    ──────────────────         │   │
│ │                    État: 🟢 75% Sain         │   │
│ │                    Dernier scan: Il y a 2j   │   │
│ │                    ───────────────────        │   │
│ │                    [👁️ Voir] [✏️] [⋮]       │   │
│ └─────────────────────────────────────────────┘   │
│                                                     │
│ ┌─────────────────────────────────────────────┐   │
│ │ [Miniature]        Parcelle Sud              │   │
│ │                    🍅 Tomate                 │   │
│ │                    1.8 hectares              │   │
│ │                    ──────────────────         │   │
│ │                    État: 🔴 45% Maladie      │   │
│ │                    Dernier scan: Il y a 5j   │   │
│ │                    ───────────────────        │   │
│ │                    [👁️ Voir] [✏️] [⋮]       │   │
│ └─────────────────────────────────────────────┘   │
│                                                     │
│  [Pagination]                                       │
└────────────────────────────────────────────────────┘
```

**Éléments et Interactions:**

1. **Barre d'Actions**

   **Recherche:**
   - Placeholder: "Rechercher parcelle..."
   - Par: Nom, culture, localisation
   - Autocomplete avec historique

   **Filtres:**
   - Culture: Dropdown multi-select
   - État: Sain/Attention/Maladie/Ravageurs
   - Taille: Slider (ha)
   - Dernière activité: Date range

   **Bouton Nouvelle Parcelle:**
   - Style: Primaire
   - Icône: `Plus`
   - Ouvre modal création

2. **Modes d'Affichage**

   **Liste (défaut):**
   - Cards verticales
   - Détails complets
   - Facile scan visuel

   **Carte:**
   - Vue géographique
   - Pins sur carte interactive
   - Cluster si proches
   - Clic pin: Popup info

   **Statistiques:**
   - Vue tableau
   - Colonnes:
     - Nom
     - Culture
     - Surface
     - État
     - Dernière activité
     - Actions
   - Tri cliquable
   - Export CSV/Excel

3. **Card Parcelle (Liste)**

   **Miniature:**
   - Dimensions: 200x150px
   - Image: Dernière carte chaleur ou photo aérienne
   - Overlay: Badge culture (coin)
   - Hover: Zoom 1.05

   **Informations:**
   - **Nom:**
     - Police: 20px Semibold
     - Editable inline (clic)
     - Icône: `Edit2` hover

   - **Culture:**
     - Icône emoji + texte
     - Badge coloré selon type

   - **Surface:**
     - Nombre + unité (ha/acres)
     - Icône: `Maximize`

   - **État:**
     - Jauge horizontale:
       ```
       🟢 Sain 75%
       [████████░░]
       ```
     - Couleur selon niveau

   - **Dernière Activité:**
     - Format: "Il y a X jours"
     - Icône: `Clock`

   **Actions:**
   - **Voir:**
     - Icône: `Eye`
     - Ouvre page détails parcelle

   - **Éditer:**
     - Icône: `Edit`
     - Modal modification

   - **Menu (trois points):**
     - Dupliquer
     - Archiver
     - Supprimer (confirmation)

4. **Modal Nouvelle Parcelle**

   **Formulaire:**
   ```
   ┌──────────────────────────────┐
   │ 📝 Nouvelle Parcelle         │
   ├──────────────────────────────┤
   │                              │
   │ Nom *                        │
   │ [Input]                      │
   │                              │
   │ Culture *                    │
   │ [Dropdown: Maïs ▾]          │
   │                              │
   │ Surface * (hectares)         │
   │ [Input: 2.4]                 │
   │                              │
   │ Localisation                 │
   │ [Carte Interactive]          │
   │ ou                           │
   │ [Input coordonnées GPS]      │
   │                              │
   │ Description                  │
   │ [Textarea]                   │
   │                              │
   │ [Annuler] [Créer 🌱]        │
   └──────────────────────────────┘
   ```

   **Champs:**
   - Nom: Text input, requis
   - Culture: Dropdown prédéfini + option "Autre"
   - Surface: Number input, min 0.1
   - Localisation:
     - Carte: Clic ou drag marker
     - GPS: Input manuel lat/long
     - Auto: Géolocalisation actuelle
   - Description: Textarea optionnel

   **Validation:**
   - Temps réel
   - Messages d'erreur clairs
   - Bouton créer disabled si invalide

5. **Page Détails Parcelle**

   **Header:**
   - Nom en grand
   - Badge culture
   - Bouton: Éditer/Supprimer

   **Tabs:**
   - **Vue d'Ensemble:**
     - Carte chaleur actuelle
     - KPIs: % sain, malade, ravageurs
     - Derniers événements

   - **Historique:**
     - Timeline scans
     - Évolution graphique
     - Rapports archivés

   - **Activités:**
     - Log toutes actions
     - Traitements appliqués
     - Observations manuelles

   - **Planification:**
     - Calendrier culture
     - Tâches planifiées
     - Rappels

   **Widget Météo:**
   - Prévisions locales
   - Alertes spécifiques

   **Actions Rapides:**
   - Lancer scan
   - Ajouter observation
   - Planifier tâche

**États Spéciaux:**

**Liste Vide:**
- Illustration: Champ vide
- Texte: "Aucune parcelle enregistrée"
- CTA: "Créer ma première parcelle"

**Aucun Résultat:**
- Icône: `SearchX`
- Texte: "Aucune parcelle trouvée"
- Bouton: "Réinitialiser filtres"

**Animations:**
- Chargement: Skeleton cards
- Ajout: Slide in from top
- Suppression: Fade out + collapse
- Modification: Highlight yellow → fade

**Responsive Mobile:**
- Liste: 1 colonne
- Miniature: Plus petite
- Actions: Bottom sheet
- Modal: Plein écran
- Carte: Fullscreen avec close button

---

## 4. Interactions et Animations

### Micro-interactions

**Boutons:**
- Hover: Scale 1.02 + shadow increase (100ms)
- Active: Scale 0.98 (50ms)
- Loading: Spinner avec pulse
- Success: Checkmark slide in + green flash

**Inputs:**
- Focus: Border color transition + ring fade in (200ms)
- Error: Shake animation (400ms) + border rouge
- Success: Checkmark apparition (300ms)
- Clear: X icon fade in on hover

**Cards:**
- Hover: translateY(-4px) + shadow (300ms cubic-bezier)
- Click: Ripple effect from click point
- Drag: Lift + shadow increase + rotate(2deg)

**Toggles/Switches:**
- Slide animation: 300ms ease-out
- Background color transition
- Checkmark scale in

### Animations de Navigation

**Page Transitions:**
- Route change: Fade out/in (200ms) avec slight slide
- Modal: Scale from 0.9 → 1.0 + fade (250ms)
- Drawer: Slide in from side (300ms)
- Toast: Slide in from top + auto-dismiss

**Scroll Effects:**
- Sticky header: Reduce height + add shadow
- Parallax backgrounds: Subtle depth
- Reveal on scroll: Fade in + slide up (stagger children)

### Loading States

**Skeleton Loading:**
- Pulse animation on grey shapes
- Match layout structure
- Smooth transition to real content

**Spinners:**
- Circular: 360° rotation infinite
- Dots: Wave animation
- Bar: Indeterminate progress

**Progress Indicators:**
- Determinate: Smooth fill (transition: width)
- Steps: Active step highlight + checkmarks
- Circular: Arc draw animation

### Feedback Animations

**Success:**
- Checkmark: Draw path animation
- Confetti: Particles burst
- Green flash: Background pulse

**Error:**
- Shake: translateX oscillation
- Red flash: Border + background
- X icon: Scale in

**Warning:**
- Pulse: Scale up/down loop
- Yellow glow: Box-shadow pulse
- Alert triangle: Bounce

### Animations Complexes

**Drone en Vol:**
- Icon rotation continue
- Pulse circle expanding
- Signal waves animation

**Carte de Chaleur:**
- Progressive reveal: Grid cells fade in with stagger
- Color morphing: Smooth transitions between états
- Hover zoom: Scale focal point

**Graphiques:**
- Line charts: Draw path animation (1s)
- Bar charts: Height growth from 0 (stagger)
- Pie charts: Arc draw + rotation (1.5s)

**Chatbot Typing:**
- 3 dots: Bounce animation loop
- Avatar: Subtle breathing effect

## 5. Responsive Design

### Breakpoints

```css
/* Mobile Small */
@media (max-width: 640px) { }

/* Mobile Large */
@media (min-width: 641px) and (max-width: 768px) { }

/* Tablet */
@media (min-width: 769px) and (max-width: 1024px) { }

/* Desktop */
@media (min-width: 1025px) and (max-width: 1280px) { }

/* Desktop Large */
@media (min-width: 1281px) { }
```

### Stratégies Adaptatives

**Navigation:**
- Desktop: Sidebar permanente (260px)
- Tablet: Sidebar collapsible
- Mobile: Bottom navigation (64px) + Drawer

**Grilles:**
- Desktop: 4 colonnes
- Tablet: 2-3 colonnes
- Mobile: 1-2 colonnes

**Typographie:**
- Desktop: Tailles pleines
- Tablet: Réduction 10%
- Mobile: Réduction 15%, line-height augmenté

**Espacement:**
- Desktop: 24px-32px entre sections
- Tablet: 16px-24px
- Mobile: 12px-16px

**Images:**
- Desktop: Pleine résolution
- Tablet: Résolution moyenne
- Mobile: Résolution basse + lazy loading

### Touch-Friendly

**Tailles Minimales:**
- Boutons: 44x44px (Apple HIG)
- Inputs: 48px hauteur
- Toggles: 48px largeur

**Gestures:**
- Swipe: Navigation, dismiss, refresh
- Pinch: Zoom cartes
- Long press: Context menu
- Tap: Actions primaires

### Flutter Integration

**Responsive Considerations:**
- Utiliser MediaQuery pour dimensions
- Breakpoints cohérents avec web
- Widgets adaptatifs (Material/Cupertino)
- Navigation drawer vs bottom bar
- SafeArea pour notches/barres système

**WebView:**
- Embedded pour pages complexes (cartes, graphiques)
- Communication bidirectionnelle (channels)
- Gestion cookies/storage

**Assets:**
- SVG préféré (scalable)
- Images: Multiple resolutions (1x, 2x, 3x)
- Fonts: Inclure fichiers .ttf/.otf

## 6. Contrôle du Drone

### Communication

**Architecture:**
```
Application Web (React)
    ↓ WebSocket/HTTP
Backend FastAPI
    ↓ WebSocket/MQTT
Raspberry Pi (Drone)
    ↓ UART/USB
Flight Controller
    ↓ Moteurs/Capteurs
Drone Hardware
```

**Protocoles:**
- WebSocket: Flux vidéo temps réel
- MQTT: Commandes contrôle (QoS 1)
- HTTP: Metadata, status, fichiers

### Interface de Contrôle

**Joysticks Virtuels:**
- Gauche: Altitude (throttle) + Rotation (yaw)
- Droit: Déplacement (pitch/roll)
- Dead zone: 10%
- Sensitivity: Réglable

**Boutons Rapides:**
- Décollage/Atterrissage: Un clic
- Return to Home: Bouton urgence rouge
- Pause/Resume: Mission autonome
- Emergency Stop: Confirmation requise

**Affichage Télémétrie:**
- Altitude: Nombre + jauge verticale
- Vitesse: Km/h + direction
- Batterie: % + temps restant estimé
- GPS: Satellite count + position
- Compass: Orientation visuelle

**Modes de Vol:**
- Manuel: Contrôle total joysticks
- GPS Hold: Maintien position
- Mission: Waypoints prédéfinis
- Follow Me: Suit utilisateur
- Orbit: Tourne autour point

### Sécurité

**Geofencing:**
- Zone autorisée définie sur carte
- Alerte si approche limite
- RTH automatique si dépassement

**Fail-safes:**
- Batterie < 20%: RTH forcé
- Signal perdu > 5s: RTH
- GPS perdu: Descente verticale douce

**Permissions:**
- Contrôle: Admin uniquement
- Visualisation: Tous utilisateurs
- Téléchargement médias: Selon plan

---

## Conclusion

Cette documentation UX complète décrit en détail l'ensemble de l'application **GREEN** pour le contrôle de drone agricole intelligent. Chaque page, composant, interaction et animation a été spécifié pour offrir une expérience utilisateur optimale, cohérente et professionnelle.

**Principes Clés:**
- **Clarté:** Informations hiérarchisées et facilement lisibles
- **Cohérence:** Design system unifié sur toutes les pages
- **Performance:** Animations fluides, chargements optimisés
- **Accessibilité:** Contraste, navigation clavier, touch-friendly
- **Responsive:** Adaptation parfaite mobile, tablet, desktop
- **Feedback:** Retours visuels immédiats sur chaque action

L'application est prête pour l'implémentation complète avec React + Tailwind CSS pour le frontend, FastAPI pour le backend, et intégration Flutter pour l'application mobile native.

<function_calls>
<invoke name="TodoWrite">
<parameter name="todos">[{"content": "Analyser les documents techniques fournis", "status": "completed", "activeForm": "Analyzing technical documents"}, {"content": "Cr\u00e9er le design system (couleurs, typographie, composants)", "status": "completed", "activeForm": "Creating design system"}, {"content": "Impl\u00e9menter la structure de l'application React/Tailwind", "status": "in_progress", "activeForm": "Implementing application structure"}, {"content": "Cr\u00e9er les 14 pages de l'application avec d\u00e9tails UX", "status": "in_progress", "activeForm": "Creating 14 application pages"}, {"content": "Int\u00e9grer le contr\u00f4le du drone et flux vid\u00e9o", "status": "pending", "activeForm": "Integrating drone control"}, {"content": "Impl\u00e9menter le backend FastAPI", "status": "pending", "activeForm": "Implementing FastAPI backend"}, {"content": "G\u00e9n\u00e9rer le document PDF avec description UX compl\u00e8te", "status": "pending", "activeForm": "Generating UX documentation PDF"}]