# Recherche Framer Motion - Animations 3D

**Date :** 2025-12-04  
**Objectif :** Valider la faisabilité des animations 3D de flip de cartes avec Framer Motion

---

## Capacités 3D Confirmées ✅

Framer Motion **supporte nativement** les transformations 3D CSS, incluant `rotateY` pour les flips de cartes.

---

## Propriétés Clés pour Card Flip 3D

### 1. `rotateY`
- Rotation autour de l'axe vertical
- Valeurs : 0° (face avant) → 180° (face arrière)
- Animation fluide avec `transition`

### 2. `perspective`
**Obligatoire** pour l'effet 3D réaliste
- Appliqué sur le **conteneur parent**
- Valeur recommandée : `1000px` à `2000px`
- Crée la profondeur visuelle

### 3. `transformStyle: "preserve-3d"`
**Critique** pour maintenir l'espace 3D
- Appliqué sur le conteneur de la carte
- Empêche l'aplatissement des éléments enfants
- Nécessaire pour que les faces avant/arrière soient correctement positionnées

### 4. `backfaceVisibility: "hidden"`
**Essentiel** pour un flip propre
- Appliqué sur les deux faces (avant et arrière)
- Cache la face non visible pendant la rotation
- Évite les artefacts visuels

---

## Structure Recommandée

```tsx
// Conteneur avec perspective
<motion.div style={{ perspective: 1500 }}>
  
  // Carte qui flip (transformStyle preserve-3d)
  <motion.div
    style={{ transformStyle: "preserve-3d" }}
    animate={{ rotateY: isFlipped ? 180 : 0 }}
    transition={{ duration: 0.6, ease: "easeInOut" }}
  >
    
    // Face avant
    <motion.div
      style={{
        backfaceVisibility: "hidden",
        position: "absolute"
      }}
    >
      {/* Contenu face avant */}
    </motion.div>
    
    // Face arrière (initialement rotateY: 180deg)
    <motion.div
      style={{
        backfaceVisibility: "hidden",
        position: "absolute",
        transform: "rotateY(180deg)"
      }}
    >
      {/* Contenu face arrière */}
    </motion.div>
    
  </motion.div>
</motion.div>
```

---

## Déclencheurs d'Animation

### Option 1 : onClick (Recommandé pour notre cas)
```tsx
const [isFlipped, setIsFlipped] = useState(false);

<motion.div onClick={() => setIsFlipped(!isFlipped)}>
```

### Option 2 : whileHover
```tsx
<motion.div whileHover={{ rotateY: 180 }}>
```

### Option 3 : Auto-flip avec setInterval
```tsx
useEffect(() => {
  const interval = setInterval(() => {
    setIsFlipped(prev => !prev);
  }, 3000);
  return () => clearInterval(interval);
}, []);
```

---

## Animations Avancées

### 1. Tilt Dynamique avec Mouse (useTransform)
Permet de créer un effet de tilt 3D basé sur la position de la souris :

```tsx
import { useMotionValue, useTransform } from "framer-motion";

const x = useMotionValue(0);
const y = useMotionValue(0);

const rotateX = useTransform(y, [-100, 100], [30, -30]);
const rotateY = useTransform(x, [-100, 100], [-30, 30]);

<motion.div
  style={{ rotateX, rotateY }}
  onMouseMove={(e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }}
>
```

**Application pour MTG :** Effet de tilt subtil au hover avant le flip

### 2. transform-origin
Permet de changer le point de rotation :
- `center` (défaut)
- `top`, `bottom`, `left`, `right`
- Coordonnées personnalisées

### 3. translateZ pour Profondeur
Créer des effets de couches multiples :
```tsx
<motion.div
  animate={{ translateZ: isHovered ? 50 : 0 }}
>
```

---

## Transitions Recommandées

### Flip Standard
```tsx
transition={{ 
  duration: 0.6, 
  ease: "easeInOut" 
}}
```

### Flip Rapide (Reveal All)
```tsx
transition={{ 
  duration: 0.3, 
  ease: "easeOut" 
}}
```

### Flip avec Spring (Plus naturel)
```tsx
transition={{ 
  type: "spring",
  stiffness: 260,
  damping: 20
}}
```

---

## Animation du Pack (Tearing Effect)

Pour l'animation de "déchirement" du pack, plusieurs approches possibles :

### Option 1 : Scale + Opacity
```tsx
<motion.div
  initial={{ scale: 1, opacity: 1 }}
  animate={{ scale: 1.2, opacity: 0 }}
  transition={{ duration: 0.5 }}
>
```

### Option 2 : Clip-path Animation
```tsx
<motion.div
  animate={{ 
    clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" 
  }}
  transition={{ duration: 0.8 }}
>
```

### Option 3 : Combinaison avec Particles
- Utiliser `framer-motion` pour l'animation du pack
- Déclencher des particules (bibliothèque séparée ou custom) au moment du "tear"

**Décision :** Combiner Scale + Opacity + Particles custom pour l'effet "wow"

---

## Particules pour Mythic Rare

Pour l'effet de particules dorées sur les cartes Mythic :

### Option 1 : Bibliothèque Externe
- `react-particles` ou `tsparticles`
- Plus de contrôle, mais dépendance supplémentaire

### Option 2 : Custom avec Framer Motion
Créer plusieurs `motion.div` animés :
```tsx
{Array.from({ length: 20 }).map((_, i) => (
  <motion.div
    key={i}
    initial={{ 
      x: 0, 
      y: 0, 
      opacity: 1 
    }}
    animate={{
      x: Math.random() * 200 - 100,
      y: Math.random() * 200 - 100,
      opacity: 0
    }}
    transition={{ 
      duration: 1.5,
      delay: Math.random() * 0.3
    }}
    style={{
      position: "absolute",
      width: 4,
      height: 4,
      borderRadius: "50%",
      background: "gold"
    }}
  />
))}
```

**Décision préliminaire :** Custom avec Framer Motion pour éviter dépendances supplémentaires

---

## Gestion Mobile - Swipe to Flip

Framer Motion supporte les gestes tactiles via `drag` :

```tsx
<motion.div
  drag="x"
  dragConstraints={{ left: 0, right: 0 }}
  onDragEnd={(e, { offset, velocity }) => {
    if (Math.abs(offset.x) > 100) {
      setIsFlipped(!isFlipped);
    }
  }}
>
```

**Alternative :** Utiliser `onTap` pour mobile (plus simple)
```tsx
<motion.div onTap={() => setIsFlipped(!isFlipped)}>
```

---

## Performance - Considérations

### 1. Hardware Acceleration
Les transformations 3D (`rotateY`, `translateZ`) déclenchent automatiquement l'accélération GPU ✅

### 2. Will-change
Ajouter pour optimiser :
```tsx
style={{ willChange: "transform" }}
```

### 3. Nombre de Cartes Simultanées
- Limite recommandée : **15 cartes animées simultanément**
- Au-delà : risque de lag sur mobile
- Solution : Animer par lots (stagger)

### 4. Stagger Animation (Reveal All)
```tsx
<motion.div
  variants={{
    hidden: { rotateY: 0 },
    visible: { 
      rotateY: 180,
      transition: {
        staggerChildren: 0.1
      }
    }
  }}
>
  {cards.map((card, i) => (
    <motion.div key={i} variants={cardVariants}>
  ))}
</motion.div>
```

---

## Hypothèses Validées ✅

1. ✅ Framer Motion supporte `rotateY` pour flip 3D
2. ✅ `perspective` et `preserve-3d` sont supportés
3. ✅ Gestes tactiles possibles via `drag` ou `onTap`
4. ✅ Stagger animations pour "Reveal All"
5. ✅ Particules réalisables sans bibliothèque externe

## Nouvelles Informations

1. ℹ️ `useTransform` permet des effets de tilt dynamiques
2. ℹ️ Spring transitions pour mouvement plus naturel
3. ℹ️ Hardware acceleration automatique avec transforms 3D
4. ℹ️ Limite de ~15 cartes pour animations fluides

---

## Impact sur l'Architecture

### Composants à Créer

1. **`CardFlip.tsx`**
   - Props : `frontImage`, `backImage`, `isFlipped`, `onFlip`
   - Gère la logique 3D flip
   - Optimisé pour performance

2. **`PackTearing.tsx`**
   - Animation de déchirement
   - Déclenche l'apparition des cartes

3. **`MythicParticles.tsx`**
   - Effet de particules dorées
   - Conditionnel (si rareté === "mythic")

4. **`CardGrid.tsx`**
   - Layout des cartes révélées
   - Gère le stagger pour "Reveal All"

### Utilitaires

1. **`animations.ts`**
   - Variants réutilisables
   - Configurations de transition
   - Constantes (durées, easing)

---

**Prochaine étape :** Créer le plan d'implémentation détaillé avec toutes ces informations validées.
