# ADR-0001 : Choix de Zustand pour State Management

**Statut :** ACCEPTÉ  
**Date de création :** 2025-12-04  
**Date de décision :** 2025-12-04

---

## Contexte et Problème

L'application MTG Booster Simulator nécessite une gestion d'état global pour :
- L'or virtuel de l'utilisateur (currency)
- La collection de cartes ouvertes
- Les paramètres utilisateur (dernière connexion pour daily rewards)

Le stack technique impose React + TypeScript. Deux options principales sont disponibles :
1. React Context API (natif)
2. Zustand (bibliothèque externe légère)

**Question :** Quelle solution de state management utiliser ?

---

## Facteurs de Décision

- Performance (re-renders)
- Simplicité d'utilisation
- Taille du bundle
- Persistance (LocalStorage)
- TypeScript support
- Courbe d'apprentissage

---

## Options Considérées

### Option 1 : React Context API

**Description :** Solution native de React pour partager l'état entre composants.

**Avantages :**
- ✅ Natif React (pas de dépendance externe)
- ✅ Zéro overhead de bundle
- ✅ Bien documenté
- ✅ Support TypeScript natif

**Inconvénients :**
- ❌ Re-renders de tous les consommateurs du context
- ❌ Nécessite du boilerplate (Provider, hooks custom)
- ❌ Pas de middleware natif pour persistance
- ❌ Performance dégradée avec état complexe

**Évaluation :**
| Facteur | Score (1-5) | Commentaire |
|---------|-------------|-------------|
| Performance | 2 | Re-renders excessifs |
| Simplicité | 3 | Boilerplate nécessaire |
| Taille bundle | 5 | Natif, 0 KB |
| Persistance | 2 | À implémenter manuellement |
| TypeScript | 5 | Support natif |

---

### Option 2 : Zustand

**Description :** Bibliothèque de state management minimaliste basée sur hooks.

**Avantages :**
- ✅ Performance optimale (sélecteurs granulaires)
- ✅ API simple et concise
- ✅ Middleware pour persistance (LocalStorage)
- ✅ Excellent support TypeScript
- ✅ Très petit bundle (~1KB gzipped)
- ✅ Pas de Provider nécessaire

**Inconvénients :**
- ❌ Dépendance externe (+1KB)
- ❌ Moins universel que Context (courbe d'apprentissage minime)

**Évaluation :**
| Facteur | Score (1-5) | Commentaire |
|---------|-------------|-------------|
| Performance | 5 | Sélecteurs optimisés |
| Simplicité | 5 | API minimale |
| Taille bundle | 4 | ~1KB (négligeable) |
| Persistance | 5 | Middleware intégré |
| TypeScript | 5 | Excellent support |

---

## Décision

**Option choisie :** Zustand

**Justification :**

1. **Performance :** La collection de cartes peut devenir volumineuse (centaines de cartes). Zustand évite les re-renders inutiles grâce aux sélecteurs granulaires, contrairement à Context qui re-render tous les consommateurs.

2. **Persistance :** Le middleware `persist` de Zustand simplifie énormément la sauvegarde dans LocalStorage. Avec Context, il faudrait implémenter cette logique manuellement.

3. **Simplicité :** Moins de boilerplate que Context (pas de Provider, hooks simples).

4. **Taille :** 1KB est négligeable comparé aux bénéfices (Framer Motion = ~50KB, React = ~40KB).

5. **TypeScript :** Support excellent avec inférence de types automatique.

**Pourquoi Context a été écarté :**
- Performance insuffisante pour un état complexe et fréquemment mis à jour
- Nécessite trop de code custom pour la persistance
- Risque de re-renders excessifs impactant les animations

---

## Conséquences

### Positives

- ✅ Performance optimale pour la gestion de collection
- ✅ Persistance LocalStorage en 2 lignes de code
- ✅ Code plus concis et maintenable
- ✅ Meilleure expérience développeur

### Négatives

- ❌ +1KB au bundle (impact négligeable)
- ❌ Dépendance externe à maintenir (mais très stable, 4M downloads/semaine)

### Neutres

- ℹ️ Courbe d'apprentissage minime pour l'équipe

---

## Plan d'Action

1. [x] Installer Zustand : `npm install zustand`
2. [ ] Créer le store principal : `src/store/userStore.ts`
3. [ ] Configurer le middleware persist
4. [ ] Définir les types TypeScript pour le state
5. [ ] Implémenter les actions (addCard, spendGold, etc.)

**Responsable :** Agent Antigravity  
**Échéance :** Phase 3 (Core Infrastructure)

---

## Métriques de Succès

- State persisté entre sessions (vérifiable en rechargeant la page)
- Aucun re-render inutile (vérifiable avec React DevTools Profiler)
- Temps d'accès au state < 1ms

---

## Risques et Mitigations

| Risque | Probabilité | Impact | Mitigation |
|--------|-------------|--------|------------|
| Zustand abandonné | Faible | Moyen | Bibliothèque très populaire, migration vers Context possible si nécessaire |
| Problème de persistance | Faible | Faible | Middleware bien testé, fallback manuel possible |

---

## Références

- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [Zustand vs Context Performance](https://blog.logrocket.com/zustand-vs-usecontext/)
- [React Context Performance Issues](https://kentcdodds.com/blog/how-to-use-react-context-effectively)

---

**Créé le :** 2025-12-04
