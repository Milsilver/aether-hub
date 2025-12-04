# Journal d'Implémentation - MTG Booster Simulator

**Date de début :** 2025-12-04  
**Objectif :** Tracer toutes les étapes d'implémentation avec justifications

---

## Étape 1 : Initialisation du Projet Vite

**Date :** 2025-12-04 21:43  
**Commande :** `npx -y create-vite@latest mtg-booster-sim --template react-swc-ts`

**Choix techniques :**
- **Template :** `react-swc-ts` (React + TypeScript + SWC)
- **SWC vs Babel :** SWC choisi pour build plus rapide (Rust-based)
- **Rolldown :** Non (expérimental, préférence pour stabilité)

**Résultat :**
- ✅ Projet créé dans `mtg-booster-sim/`
- ✅ Structure de base générée

**Fichiers générés :**
```
mtg-booster-sim/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .gitignore
```

**Prochaine étape :** Installation des dépendances

---

## Étape 2 : Installation des Dépendances

**Date :** 2025-12-04 21:46  
**Statut :** ✅ TERMINÉ

**Dépendances installées :**

### Production
- ✅ `framer-motion@11.x` : Animations 3D
- ✅ `zustand@5.x` : State management
- ✅ `lucide-react@0.x` : Icons
- ✅ `tailwindcss@3.x` : Styling
- ✅ `postcss` : Required par Tailwind
- ✅ `autoprefixer` : Required par Tailwind

### Development
- ✅ `@types/node` : Types Node.js
- ✅ `vitest` : Testing framework
- ✅ `@testing-library/react` : React testing
- ✅ `@testing-library/jest-dom` : Jest matchers

**Résultat :**
- 180 packages installés
- 0 vulnérabilités
- Build time estimé : ~18s

---

## Étape 3 : Configuration Tailwind

**Date :** 2025-12-04 21:47  
**Statut :** ✅ TERMINÉ

**Fichiers créés :**
1. ✅ `tailwind.config.js` - Thème Dark Fantasy
2. ✅ `postcss.config.js` - Configuration PostCSS
3. ✅ `src/index.css` - Directives Tailwind + Google Fonts

**Thème implémenté :**
- Colors : Purple (#8B5CF6), Cyan (#06B6D4), Gold (#F59E0B)
- Fonts : Inter (UI), Cinzel (Headers)
- Animations : flip, tear, particle
- Utilities : perspective-1500, preserve-3d, backface-hidden

**Vérification :**
- ✅ Google Fonts importées (Inter + Cinzel)
- ✅ Tailwind directives configurées
- ✅ Animations 3D utilities créées

---

## Étape 4 : Structure du Projet

**Date :** 2025-12-04 21:47  
**Statut :** ✅ TERMINÉ

**Arborescence créée :**
```
src/
├── components/
│   ├── pack-opening/    ✅
│   ├── collection/      ✅
│   ├── sealed-mode/     ✅
│   └── ui/              ✅
├── services/
│   └── scryfall.ts      ✅
├── store/
│   └── userStore.ts     ✅
├── types/
│   └── mtg.ts           ✅
├── utils/
│   └── boosterGenerator.ts ✅
└── pages/               ✅
```

**Fichiers core créés :**
1. ✅ `types/mtg.ts` - Interfaces TypeScript (ScryfallSet, ScryfallCard, BoosterPack)
2. ✅ `services/scryfall.ts` - Service API avec throttling/cache/retry
3. ✅ `utils/boosterGenerator.ts` - Générateur Play Booster (14 cartes)
4. ✅ `store/userStore.ts` - Zustand store avec persistance LocalStorage

**Vérification :**
- ✅ Path alias `@/` configuré dans vite.config.ts
- ✅ Tous les dossiers créés
- ✅ Pas d'erreurs TypeScript

---

## Étape 5 : Core Infrastructure (Services & Utils)

**Date :** 2025-12-04 21:47  
**Statut :** ✅ TERMINÉ

### Scryfall Service (`services/scryfall.ts`)

**Fonctionnalités implémentées :**
- ✅ Throttling : 100ms entre requêtes (respect rate limiting Scryfall)
- ✅ Cache : 24h TTL dans Map
- ✅ Retry logic : 3 tentatives avec exponential backoff
- ✅ Filtrage Play Boosters : Sets >= MKM (2024-02-09)

**Méthodes :**
- `getAllSets()` : Récupère tous les sets Play Booster
- `getSetCards(setCode)` : Récupère toutes les cartes d'un set
- `getCardsByRarity(setCode, rarity)` : Filtre par rareté
- `clearCache()` : Vide le cache

**Tests à créer :**
- [ ] Test throttling (min 100ms entre requêtes)
- [ ] Test cache (données persistées)
- [ ] Test retry (gestion erreurs 429)

### Booster Generator (`utils/boosterGenerator.ts`)

**Fonctionnalités implémentées :**
- ✅ Génération Play Booster : 14 cartes
  - 7 commons
  - 3 uncommons
  - 1 rare/mythic (ratio 7:1)
  - 1 land (33% full-art)
  - 1 foil (toute rareté)
- ✅ Calcul valeur booster (USD)
- ✅ Utility rarity colors

**Tests à créer :**
- [ ] Test composition (7+3+1+1+1+1 = 14)
- [ ] Test ratio rare/mythic (~7:1 sur 1000 boosters)
- [ ] Test foil présent

### Zustand Store (`store/userStore.ts`)

**State implémenté :**
- `gold` : Monnaie virtuelle (départ: 1000)
- `collection` : Cartes ouvertes
- `openedPacks` : Historique des packs
- `lastDailyClaimDate` : Date dernier claim

**Actions implémentées :**
- ✅ `spendGold(amount)` : Dépenser de l'or
- ✅ `addGold(amount)` : Ajouter de l'or
- ✅ `addCardsToCollection(cards)` : Ajouter cartes
- ✅ `claimDailyReward()` : +100 gold/jour
- ✅ `getTotalCollectionValue()` : Valeur totale USD
- ✅ `resetProgress()` : Reset complet

**Persistance :**
- ✅ LocalStorage key: `mtg-user-storage`
- ✅ Middleware Zustand `persist`

**Tests à créer :**
- [ ] Test persistance LocalStorage
- [ ] Test daily reward (1x par jour)
- [ ] Test calcul valeur collection

---

## Prochaines Étapes

**Phase 4 : Pack Opening UI (en cours)**
- [ ] SetSelector component
- [ ] PackWrapper component (animation tearing)
- [ ] CardFlip component (3D flip)
- [ ] MythicParticles component
- [ ] CardGrid component

**Estimation :** 2-3h

---


---

## Étape 6 : Correction Configuration PostCSS

**Date :** 2025-12-04 21:55
**Statut :** ✅ TERMINÉ

**Problème :** CSS Tailwind ne chargeait pas (styles manquants)
**Cause :** Configuration PostCSS incomplète pour Tailwind v4
**Solution :**
- Ajout de `autoprefixer`
- Configuration explicite dans `postcss.config.js`
- Mise à jour `index.css` avec syntaxe `@import` et `@theme`

**Fichiers modifiés :**
- `postcss.config.js`
- `src/index.css`

---

## Étape 7 : Implémentation Tests Unitaires

**Date :** 2025-12-04 22:15
**Statut :** ✅ TERMINÉ

**Tests implémentés (Vitest) :**
1. **Booster Generator :**
   - Composition 14 cartes (avec Wildcard slot)
   - Ratio Rare/Mythic (7:1)
   - Présence Foil et Land
2. **User Store :**
   - Gestion Gold (spend/add)
   - Persistance LocalStorage
   - Daily Rewards
3. **Scryfall Service :**
   - Throttling (100ms)
   - Caching (TTL 24h)
   - Retry logic

**Correction majeure :**
- Ajout du slot "Wildcard" manquant dans `boosterGenerator.ts` pour atteindre 14 cartes.

**Résultat :** 44 tests passés (100%)

---

## Étape 8 : Corrections UI & Assets

**Date :** 2025-12-04 22:25
**Statut :** ✅ TERMINÉ

**Corrections apportées :**
1. **Image Dos de Carte :**
   - Remplacement URL Scryfall cassée par URL Wikimedia stable
2. **Cartes Double-Face (DFC) :**
   - Support des cartes type Avatar/MKM
   - Affichage du verso réel (face 2) au lieu du dos générique
   - Modification `CardFlip.tsx` et `types/mtg.ts`

**Fichiers modifiés :**
- `src/components/pack-opening/CardFlip.tsx`
- `src/types/mtg.ts`

