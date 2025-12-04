# ADR-0003 : Logique de Composition des Boosters MTG

**Statut :** ACCEPTÉ  
**Date de création :** 2025-12-04  
**Date de décision :** 2025-12-04

---

## Contexte et Problème

Scryfall API ne fournit **pas** d'endpoint pour générer un booster pack complet. L'API fournit uniquement :
- Liste des cartes d'un set
- Champ `booster: boolean` indiquant si une carte est dans les boosters
- Rareté de chaque carte

**Problème :** La composition exacte des boosters varie selon les sets et les époques MTG.

**Question :** Quelle logique de composition implémenter ?

---

## Facteurs de Décision

- Précision historique
- Complexité d'implémentation
- Expérience utilisateur
- Maintenabilité

---

## Options Considérées

### Option 1 : Logique Standard Moderne (Uniforme)

**Description :** Appliquer la même composition à tous les sets :
- 10 commons
- 3 uncommons
- 1 rare/mythic (ratio 7:1)
- 1 land basique
- ~16% chance de foil

**Avantages :**
- ✅ Simple à implémenter
- ✅ Maintenable
- ✅ Cohérent

**Inconvénients :**
- ❌ Inexact pour sets anciens (Alpha, Beta, etc.)
- ❌ Ignore les variations spéciales (Double Masters, etc.)

### Option 2 : Logique par Époque

**Description :** Différentes règles selon l'année du set :
- Anciens sets (< 2003) : Composition différente
- Sets modernes : Composition standard
- Sets spéciaux : Règles custom

**Avantages :**
- ✅ Plus précis historiquement
- ✅ Meilleure simulation

**Inconvénients :**
- ❌ Complexité élevée
- ❌ Nécessite recherche approfondie par set
- ❌ Maintenance difficile

### Option 3 : Configuration par Set (JSON)

**Description :** Fichier de configuration avec règles par set :
```json
{
  "blb": { "commons": 10, "uncommons": 3, ... },
  "alpha": { "commons": 11, "uncommons": 3, ... }
}
```

**Avantages :**
- ✅ Flexible
- ✅ Précision maximale possible
- ✅ Extensible

**Inconvénients :**
- ❌ Nécessite données exhaustives
- ❌ Maintenance lourde

---

## Décision

**Option choisie :** Option 1 (Logique Standard Moderne) pour le MVP

**Justification :**
1. **Scope MVP :** Priorité à l'expérience d'ouverture, pas à la précision historique absolue
2. **Complexité :** Option 1 livrable immédiatement
3. **Expérience utilisateur :** La majorité des utilisateurs ouvriront des sets récents
4. **Évolutivité :** Migration vers Option 3 possible ultérieurement

**Composition implémentée :**
```typescript
{
  commons: 10,
  uncommons: 3,
  rares: 0,  // Calculé dynamiquement
  mythics: 0, // Calculé dynamiquement (1/8 chance)
  foilChance: 0.16, // ~1/6 packs
  landSlot: true
}
```

**Ratio Rare/Mythic :** 7:1 (87.5% rare, 12.5% mythic)

---

## Conséquences

### Positives
- ✅ Implémentation rapide
- ✅ Code simple et maintenable
- ✅ Expérience cohérente

### Négatives
- ❌ Inexact pour sets anciens (documenté dans l'UI)
- ❌ Pas de support sets spéciaux (Double Masters, etc.)

### Plan de Migration Future
Si nécessaire, migrer vers Option 3 :
1. Créer `booster-configs.json`
2. Implémenter fallback vers logique standard
3. Documenter dans ADR-0003-v2

---

## Vérification

**Test unitaire requis :**
```typescript
test('generateBooster returns correct composition', () => {
  const booster = generateBooster(cards);
  
  const commons = booster.filter(c => c.rarity === 'common');
  const uncommons = booster.filter(c => c.rarity === 'uncommon');
  const rareOrMythic = booster.filter(c => 
    c.rarity === 'rare' || c.rarity === 'mythic'
  );
  
  expect(commons.length).toBe(10);
  expect(uncommons.length).toBe(3);
  expect(rareOrMythic.length).toBe(1);
});
```

---

**Créé le :** 2025-12-04
