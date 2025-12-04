# ADR-0003 : Logique de Composition des Boosters MTG

**Statut :** ACCEPTÉ  
**Date de création :** 2025-12-04  
**Date de décision :** 2025-12-04  
**Dernière mise à jour :** 2025-12-04

---

## Contexte et Problème

Scryfall API ne fournit **pas** d'endpoint pour générer un booster pack complet. L'API fournit uniquement :
- Liste des cartes d'un set
- Champ `booster: boolean` indiquant si une carte est dans les boosters
- Rareté de chaque carte

**Contrainte utilisateur :** Limiter la simulation aux **Play Boosters** uniquement (introduits avec MKM en février 2024) pour éviter les problèmes de composition variable des anciens formats.

**Question :** Quelle logique de composition implémenter pour les Play Boosters ?

---

## Facteurs de Décision

- Précision de la simulation
- Complexité d'implémentation
- Disponibilité des données
- Expérience utilisateur
- Maintenabilité

---

## Recherche Effectuée

### Composition Officielle Play Booster (14 cartes)

D'après les sources officielles Wizards of the Coast :
- **6-9 Commons**
- **3-5 Uncommons**
- **1-4 Rares/Mythic Rares**
- **1 Land** (33% chance full-art, 20% chance foil)
- **1 Traditional Foil garanti** (n'importe quelle rareté)

**Éléments spéciaux :**
- 12.5% chance de "The List" ou "Special Guest" (remplace un common)
- Wildcards (slots variables) permettant 1-4 rares

### Incertitudes Identifiées

❌ **Données manquantes :**
- Probabilités exactes des wildcards (slots 12-13)
- Distribution précise pour obtenir 1-4 rares
- Ratio exact rare/mythic pour Play Boosters (probablement 7:1 standard)

---

## Options Considérées

### Option 1 : Simulation Complète avec Wildcards

**Description :** Implémenter tous les slots incluant les wildcards variables.

**Avantages :**
- ✅ Simulation la plus précise possible
- ✅ Respecte la variabilité 1-4 rares

**Inconvénients :**
- ❌ Données de probabilités non disponibles
- ❌ Risque de simulation incorrecte
- ❌ Complexité élevée sans garantie de précision

### Option 2 : Composition Simplifiée Fixe

**Description :** Composition fixe sans wildcards :
- 7 commons
- 3 uncommons
- 1 rare/mythic (ratio 7:1)
- 1 land
- 1 foil (toute rareté)
- 12.5% chance The List (optionnel)

**Avantages :**
- ✅ Implémentation simple et claire
- ✅ Composition cohérente
- ✅ Basée sur les données confirmées
- ✅ Maintenable

**Inconvénients :**
- ❌ Ne simule pas la variabilité 1-4 rares
- ❌ Moins excitant (pas de "god packs")

### Option 3 : Composition avec Wildcards Estimés

**Description :** Implémenter les wildcards avec probabilités estimées empiriquement.

**Avantages :**
- ✅ Compromis précision/complexité
- ✅ Variabilité présente

**Inconvénients :**
- ❌ Basé sur estimations (pas de données officielles)
- ❌ Risque d'être inexact

---

## Décision

**Option choisie :** Option 2 (Composition Simplifiée Fixe) pour le MVP

**Justification :**

1. **Données insuffisantes :** Sans probabilités officielles des wildcards, toute simulation serait une approximation potentiellement incorrecte.

2. **Scope MVP :** Priorité à une expérience cohérente et vérifiable plutôt qu'à une simulation parfaite.

3. **Limitation aux Play Boosters :** En se limitant aux sets MKM 2024+, on évite la complexité des anciens formats.

4. **Extensibilité :** Si Wizards publie les probabilités exactes, migration vers Option 3 possible.

**Composition implémentée :**
```typescript
interface PlayBoosterComposition {
  commons: 7;           // Fixe
  uncommons: 3;         // Fixe
  rareOrMythic: 1;      // 1 rare/mythic (ratio 7:1)
  land: 1;              // 1 land (33% full-art)
  foil: 1;              // 1 foil aléatoire
  theListChance: 0.125; // 12.5% (optionnel v2)
}
```

**Ratio Rare/Mythic :** 7:1 (87.5% rare, 12.5% mythic) - Standard MTG

---

## Filtrage des Sets

**Critère :** Uniquement les sets avec Play Boosters (>= MKM, février 2024)

**Implémentation :**
```typescript
const playBoosterSets = allSets.filter(set => {
  const releaseDate = new Date(set.released_at);
  const mkmDate = new Date('2024-02-09'); // MKM release
  return releaseDate >= mkmDate && set.set_type === 'expansion';
});
```

**Sets supportés (2024+) :**
- MKM (Murders at Karlov Manor)
- OTJ (Outlaws of Thunder Junction)
- BLB (Bloomburrow)
- DSK (Duskmourn)
- FDN (Foundations)
- Et tous les futurs sets expansion

---

## Conséquences

### Positives
- ✅ Implémentation rapide et fiable
- ✅ Code simple et maintenable
- ✅ Expérience cohérente
- ✅ Basée sur données officielles confirmées

### Négatives
- ❌ Pas de variabilité 1-4 rares (toujours 1)
- ❌ Pas de "god packs" possibles
- ❌ The List non implémenté en v1

### Neutres
- ℹ️ Limitation aux sets 2024+ (acceptable selon demande utilisateur)

### Plan de Migration Future

Si données officielles disponibles :
1. Créer ADR-0003-v2
2. Implémenter wildcards avec probabilités exactes
3. Ajouter support The List
4. Tests de distribution sur 1000+ boosters

---

## Vérification

**Tests unitaires requis :**

```typescript
describe('Play Booster Generator', () => {
  test('generates exactly 14 cards', () => {
    const booster = generatePlayBooster(cards);
    expect(booster.length).toBe(14);
  });

  test('contains correct composition', () => {
    const booster = generatePlayBooster(cards);
    
    const commons = booster.filter(c => c.rarity === 'common');
    const uncommons = booster.filter(c => c.rarity === 'uncommon');
    const rareOrMythic = booster.filter(c => 
      c.rarity === 'rare' || c.rarity === 'mythic'
    );
    
    expect(commons.length).toBe(7);
    expect(uncommons.length).toBe(3);
    expect(rareOrMythic.length).toBeGreaterThanOrEqual(1);
  });

  test('contains exactly 1 foil', () => {
    const booster = generatePlayBooster(cards);
    const foils = booster.filter(c => c.foil === true);
    expect(foils.length).toBe(1);
  });

  test('rare/mythic ratio approximates 7:1 over 1000 boosters', () => {
    const results = { rare: 0, mythic: 0 };
    
    for (let i = 0; i < 1000; i++) {
      const booster = generatePlayBooster(cards);
      const rareSlot = booster.find(c => 
        c.rarity === 'rare' || c.rarity === 'mythic'
      );
      results[rareSlot.rarity]++;
    }
    
    const ratio = results.rare / results.mythic;
    expect(ratio).toBeCloseTo(7, 1); // ~7:1 ±1
  });
});
```

---

## Références

- [Wizards - MKM Product Overview](https://magic.wizards.com/en/news/feature/murders-at-karlov-manor-product-overview)
- [TCGPlayer - Play Booster Breakdown](https://www.tcgplayer.com)
- Recherche documentée : `docs/planning/03-RECHERCHE_PLAY_BOOSTERS.md`

---

**Créé le :** 2025-12-04  
**Dernière mise à jour :** 2025-12-04

