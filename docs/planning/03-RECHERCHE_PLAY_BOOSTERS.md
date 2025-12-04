# Recherche Play Boosters - Composition Officielle

**Date :** 2025-12-04  
**Objectif :** Déterminer la composition exacte des Play Boosters (MKM 2024+)

---

## Contexte

Suite à la demande utilisateur, limitation aux **Play Boosters** uniquement, introduits avec **Murders at Karlov Manor (MKM)** en février 2024.

Les Play Boosters remplacent les anciens Draft Boosters et Set Boosters, combinant les deux formats.

---

## Composition Officielle Confirmée

### Structure de Base (14 cartes + 1 bonus)

**14 cartes Magic :**
- **6-9 Commons**
- **3-5 Uncommons**  
- **1-4 Rares/Mythic Rares**
- **1 Land**
- **1 Traditional Foil garanti** (n'importe quelle rareté)

**+1 carte bonus :**
- Token/Ad card (55%)
- Art Card (35% - dont 5% foil-stamped signature)
- Helper Punchout card (10%)

---

## Slots Détaillés

### Slot 1-7 : Commons (6-7 cartes)
- 6-7 commons dédiés
- **Note :** Un slot peut être remplacé par "The List" (12.5% chance)

### Slot 8-10 : Uncommons (3 cartes)
- 3 uncommons garantis

### Slot 11 : Rare/Mythic Rare (1 carte)
- 1 rare OU mythic rare
- **Ratio non précisé dans les sources** (probablement 7:1 comme standard)

### Slot 12 : Wildcard Non-Foil
- Peut être : Common, Uncommon, Rare, ou Mythic Rare
- Augmente la possibilité d'avoir plusieurs rares

### Slot 13 : Wildcard Foil (Traditional Foil garanti)
- Peut être : Common, Uncommon, Rare, ou Mythic Rare
- **Toujours foil**

### Slot 14 : Land
- 1 land basique
- **33% chance** : Full-Art Land
- **20% chance** : Traditional Foil Land

---

## Éléments Spéciaux

### The List / Special Guests (12.5% des boosters)
Remplace un common :
- **9.38%** : Common/Uncommon reprint de "The List"
- **1.56%** : Rare/Mythic Rare reprint de "The List"
- **1.56%** : Special Guest card (borderless)

### Full-Art Lands
- **33%** des boosters contiennent une full-art land
  - 26.66% non-foil
  - 6.33% foil

---

## Incertitudes Identifiées

### 1. Ratio Rare/Mythic Exact
❓ Les sources ne précisent **pas** le ratio exact rare/mythic pour les Play Boosters.

**Hypothèse :** Probablement le ratio standard 7:1 (87.5% rare, 12.5% mythic)

**À vérifier :** Données empiriques ou documentation Wizards plus détaillée

### 2. Distribution des Wildcards
❓ Probabilités exactes pour les wildcards (slots 12 et 13) non documentées.

**Impact :** Difficulté à simuler précisément la distribution 1-4 rares/mythics

### 3. Sets Suivants (Post-MKM)
❓ La composition est-elle identique pour tous les sets Play Booster ?

**Sets concernés (2024+) :**
- MKM (Murders at Karlov Manor) - Février 2024
- OTJ (Outlaws of Thunder Junction) - Avril 2024
- BLB (Bloomburrow) - Août 2024
- DSK (Duskmourn) - Septembre 2024
- FDN (Foundations) - Novembre 2024

**Hypothèse :** Composition identique pour tous les Play Boosters

---

## Décision d'Implémentation

### Approche Simplifiée pour MVP

Étant donné les incertitudes sur les wildcards, implémenter une **version simplifiée** :

**Composition simulée :**
```typescript
{
  commons: 7,           // Fixe
  uncommons: 3,         // Fixe
  rareOrMythic: 1,      // 1 rare/mythic garanti (ratio 7:1)
  land: 1,              // 1 land (33% full-art)
  foil: 1,              // 1 foil aléatoire (toute rareté)
  theListChance: 0.125  // 12.5% chance de The List
}
```

**Simplifications :**
- Pas de simulation des wildcards (slots 12-13)
- Foil = slot dédié (pas intégré dans les autres slots)
- The List optionnel (peut être ajouté en v2)

**Justification :**
- Données insuffisantes pour simuler précisément les wildcards
- Version simplifiée offre une expérience cohérente
- Extensible si données officielles deviennent disponibles

---

## Filtrage des Sets

### Critère : Play Booster uniquement

**Endpoint Scryfall pour filtrer :**
```
GET /sets?type=expansion
```

**Filtrage côté client :**
```typescript
const playBoosterSets = allSets.filter(set => {
  const releaseDate = new Date(set.released_at);
  const mkmDate = new Date('2024-02-09'); // MKM release
  return releaseDate >= mkmDate && set.set_type === 'expansion';
});
```

**Sets à exclure :**
- Tous les sets avant MKM (< 2024-02-09)
- Sets non-expansion (commander, masters, etc.)

---

## Impact sur l'Architecture

### Modifications Nécessaires

1. **SetSelector Component**
   - Filtrer uniquement sets Play Booster (>= MKM)
   - Afficher message si set non supporté

2. **boosterGenerator.ts**
   - Implémenter composition Play Booster
   - Ajouter logique foil
   - Ajouter logique full-art lands

3. **Tests**
   - Vérifier composition 14 cartes
   - Vérifier présence d'au moins 1 foil
   - Vérifier ratio rare/mythic

---

## Prochaines Étapes

1. [x] Recherche composition Play Booster
2. [ ] Mettre à jour ADR-0003
3. [ ] Mettre à jour implementation_plan.md
4. [ ] Commiter les changements

---

**Sources :**
- [Wizards Official - MKM Collation](https://magic.wizards.com/en/news/feature/murders-at-karlov-manor-product-overview)
- [TCGPlayer - Play Booster Breakdown](https://www.tcgplayer.com)
- [Card Kingdom - MKM Booster Contents](https://www.cardkingdom.com)

*Recherche effectuée le : 2025-12-04*
