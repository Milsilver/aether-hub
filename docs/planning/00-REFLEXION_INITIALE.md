# Réflexion Initiale - MTG Booster Simulator

**Date :** 2025-12-04  
**Phase :** Analyse des Exigences

---

## 1. Analyse de la Demande Utilisateur

### Objectif Principal
Créer une application web complète simulant l'ouverture de boosters Magic: The Gathering avec :
- Expérience visuelle réaliste et satisfaisante
- Gestion de collection virtuelle
- Mode Sealed deck
- Données réelles via Scryfall API

### Stack Technique Imposée
- ✅ **Framework :** React (Vite) + TypeScript
- ✅ **Styling :** Tailwind CSS
- ✅ **Animations :** Framer Motion (obligatoire pour effets 3D)
- ✅ **Data :** Scryfall API
- ✅ **State :** Zustand ou React Context
- ✅ **Icons :** Lucide React

### Contraintes Identifiées
1. **Vérifiabilité :** Selon `DIRECTIVE_VERIFICATION.md`, chaque implémentation doit avoir un artefact vérifiable
2. **Documentation :** Suivre les principes de `BONNES_PRATIQUES_TECHNIQUES.md`
3. **Architecture :** Appliquer la séparation des préoccupations (`ARCHITECTURE_GENERALE.md`)
4. **Git :** Utiliser Conventional Commits (`WORKFLOW_GIT.md`)

---

## 2. Questions Techniques à Résoudre

### 2.1 Scryfall API - Endpoints Nécessaires

**Recherche effectuée :** Je dois vérifier la documentation Scryfall pour :
- [ ] Endpoint pour lister tous les sets (`/sets`)
- [ ] Endpoint pour obtenir les cartes d'un set spécifique
- [ ] Format de la réponse (structure des données)
- [ ] Disponibilité des prix (USD/EUR)
- [ ] Limites de rate limiting

**Note :** Je ne suis pas certain à 100% de la structure exacte des données Scryfall. Je devrai consulter leur documentation officielle.

### 2.2 Logique de Booster Pack

**Probabilités MTG Standard (à vérifier) :**
- 10 communes
- 3 uncommons
- 1 rare OU mythic (ratio 7:1 ou 8:1 selon les sets)
- Chance de foil variable

**Incertitude :** La composition exacte peut varier selon les sets (ex: sets récents vs anciens). Je devrai :
1. Vérifier si Scryfall fournit cette information
2. Sinon, implémenter une logique par défaut documentée dans un ADR

### 2.3 Animations 3D avec Framer Motion

**Effets à implémenter :**
- Rotation 3D pour flip de carte (rotateY)
- Animation de "déchirement" du pack
- Particules pour cartes mythiques

**Incertitude :** Je n'ai pas vérifié si Framer Motion supporte nativement les transformations 3D CSS. À vérifier dans leur documentation.

---

## 3. Décisions Architecturales Préliminaires

### 3.1 Structure de Dossiers Proposée

```
mtg-booster-simulator/
├── src/
│   ├── components/
│   │   ├── pack-opening/
│   │   ├── collection/
│   │   ├── sealed-mode/
│   │   └── ui/
│   ├── services/
│   │   └── scryfall.ts
│   ├── store/
│   │   └── userStore.ts
│   ├── types/
│   │   └── mtg.ts
│   ├── utils/
│   └── App.tsx
├── docs/
│   └── adr/
└── tests/
```

**Rationale :** Séparation par fonctionnalité (pack-opening, collection, sealed-mode) plutôt que par type de fichier.

### 3.2 State Management - Zustand vs Context

**Analyse :**
- **Zustand :** Plus léger, meilleure performance, syntaxe simple
- **Context :** Natif React, pas de dépendance externe

**Décision préliminaire :** Zustand
**Raison :** Meilleure performance pour un état global complexe (collection potentiellement grande)

**À documenter dans :** ADR-0001

### 3.3 Persistance des Données

**Question :** Comment sauvegarder la collection et l'or de l'utilisateur ?

**Options :**
1. LocalStorage (simple, pas d'authentification)
2. Backend + Database (complexe, hors scope initial)

**Décision préliminaire :** LocalStorage
**Raison :** Scope initial ne mentionne pas d'authentification

**À documenter dans :** ADR-0002

---

## 4. Risques Identifiés

| Risque | Impact | Probabilité | Mitigation |
|--------|--------|-------------|------------|
| Rate limiting Scryfall API | Élevé | Moyen | Implémenter cache + throttling |
| Taille des images (performance) | Moyen | Élevé | Lazy loading + image optimization |
| Complexité animations mobile | Moyen | Moyen | Tester tôt sur mobile |
| Données de prix non disponibles | Faible | Faible | Fallback vers prix estimé |

---

## 5. Plan d'Action Immédiat

### Étape 1 : Vérification des Hypothèses
- [ ] Consulter documentation Scryfall API
- [ ] Vérifier support 3D de Framer Motion
- [ ] Confirmer composition standard des boosters

### Étape 2 : Création du Plan d'Implémentation
- [ ] Créer `implementation_plan.md` détaillé
- [ ] Documenter les décisions dans des ADR
- [ ] Soumettre pour review utilisateur

### Étape 3 : Scaffolding
- [ ] Initialiser projet Vite
- [ ] Installer dépendances
- [ ] Configurer Tailwind avec thème custom

---

## 6. Questions pour l'Utilisateur

**Aucune pour le moment.** Les exigences sont claires. Si des ambiguïtés apparaissent pendant l'implémentation, je les documenterai ici et demanderai des clarifications.

---

## 7. Métriques de Succès

Comment savoir si l'implémentation est réussie ?

1. **Fonctionnel :**
   - [ ] Peut ouvrir un pack et voir les cartes
   - [ ] Animations fluides (60 FPS)
   - [ ] Collection sauvegardée entre sessions

2. **Qualité :**
   - [ ] Tests unitaires pour logique de booster
   - [ ] Tests d'intégration pour Scryfall API
   - [ ] Responsive sur mobile

3. **Expérience :**
   - [ ] Temps de chargement < 3s
   - [ ] Animations satisfaisantes (feedback utilisateur)

---

**Prochaine étape :** Rechercher la documentation Scryfall pour valider mes hypothèses.
