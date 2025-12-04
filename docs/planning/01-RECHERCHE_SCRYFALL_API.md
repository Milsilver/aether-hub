# Recherche Scryfall API

**Date :** 2025-12-04  
**Objectif :** Valider les hypothèses techniques sur l'API Scryfall

---

## Endpoints Confirmés

### 1. Sets
✅ **`GET /sets`** - Liste tous les sets MTG  
✅ **`GET /sets/:code`** - Détails d'un set spécifique

**Structure Set Object (confirmée) :**
- `id` : UUID unique
- `code` : Code 3-5 lettres
- `name` : Nom en anglais
- `set_type` : Classification (core, expansion, etc.)
- `card_count` : Nombre de cartes
- `icon_svg_uri` : Icône du set
- `search_uri` : URI pour paginer les cartes du set

### 2. Cards
✅ **`GET /cards/search?q=set:CODE`** - Rechercher cartes d'un set  
✅ **`GET /cards/named?exact=NAME`** - Carte par nom exact  
✅ **`GET /cards/random`** - Carte aléatoire

**Structure Card Object (confirmée) :**
- `id` : UUID unique
- `name` : Nom de la carte
- `set` : Code du set
- `rarity` : common, uncommon, rare, mythic
- `image_uris` : URLs des images (normal, large, png, art_crop, border_crop)
- `prices` : Objet avec USD, EUR, tix
- **`booster` : Boolean** - Indique si la carte est dans les boosters ✅

**Pagination :** 175 cartes par page

### 3. Prices
✅ Les prix sont inclus dans l'objet Card via le champ `prices`

**Structure prices :**
```json
{
  "usd": "1.23",
  "usd_foil": "2.45",
  "eur": "1.10",
  "eur_foil": "2.20",
  "tix": "0.50"
}
```

---

## Rate Limiting - IMPORTANT

⚠️ **Règle Scryfall :**
- Délai de **50-100ms entre chaque requête**
- Risque : HTTP 429 ou ban IP temporaire/permanent
- **Recommandation :** Cache de 24h minimum

**Décision :** Implémenter un throttling de 100ms + cache LocalStorage

---

## Limitations Identifiées

### 1. Pas d'Endpoint "Booster Pack"
❌ Scryfall ne fournit **PAS** d'endpoint pour générer un booster complet

**Conséquence :** Je dois implémenter la logique de composition des boosters côté client

**Solution :**
1. Récupérer toutes les cartes d'un set avec `booster: true`
2. Filtrer par rareté
3. Appliquer la logique de distribution

### 2. Composition des Boosters
❌ Scryfall ne documente **PAS** la composition exacte par set

**Incertitude :** La composition varie selon les sets (anciens vs récents)

**Décision :**
- Implémenter une logique "standard moderne" par défaut :
  - 10 commons
  - 3 uncommons  
  - 1 rare/mythic (ratio 7:1)
  - 1 land (basic ou special selon le set)
  - Chance de foil (~1/6 packs)

**À documenter dans :** ADR-0003 - Logique de Composition des Boosters

### 3. Images - Performance
⚠️ Les images peuvent être lourdes

**Options disponibles :**
- `small` : 146 x 204
- `normal` : 488 x 680 (recommandé pour affichage)
- `large` : 672 x 936
- `png` : Full resolution
- `art_crop` : Art uniquement
- `border_crop` : Sans bordure

**Décision :** Utiliser `normal` pour l'affichage, lazy loading obligatoire

---

## Bulk Data (Alternative)

Scryfall recommande d'utiliser les **Bulk Data endpoints** pour télécharger toutes les cartes d'un coup plutôt que de faire des requêtes individuelles.

**Endpoint :** `GET /bulk-data`

**Avantages :**
- Pas de rate limiting
- Données complètes
- Meilleure performance

**Inconvénients :**
- Fichier JSON volumineux (~100MB+)
- Mise à jour quotidienne seulement

**Décision préliminaire :** 
- Utiliser l'API normale pour le MVP
- Migrer vers Bulk Data si nécessaire (ADR futur)

---

## Exemples de Requêtes

### Récupérer tous les sets
```
GET https://api.scryfall.com/sets
```

### Récupérer les cartes d'un set (ex: Bloomburrow)
```
GET https://api.scryfall.com/cards/search?q=set:blb+is:booster
```

**Note :** Le paramètre `is:booster` filtre uniquement les cartes présentes dans les boosters

### Récupérer les cartes par rareté
```
GET https://api.scryfall.com/cards/search?q=set:blb+rarity:common+is:booster
GET https://api.scryfall.com/cards/search?q=set:blb+rarity:uncommon+is:booster
GET https://api.scryfall.com/cards/search?q=set:blb+rarity:rare+is:booster
GET https://api.scryfall.com/cards/search?q=set:blb+rarity:mythic+is:booster
```

---

## Hypothèses Validées ✅

1. ✅ Scryfall fournit les sets via `/sets`
2. ✅ Les cartes sont accessibles par set
3. ✅ Les prix USD/EUR sont disponibles
4. ✅ Le champ `booster` indique si une carte est dans les boosters
5. ✅ Les images sont disponibles en plusieurs tailles

## Hypothèses Invalidées ❌

1. ❌ Pas d'endpoint pour générer un booster complet
2. ❌ Pas de documentation sur la composition exacte par set

## Nouvelles Contraintes Identifiées

1. ⚠️ Rate limiting strict (50-100ms entre requêtes)
2. ⚠️ Nécessité d'implémenter la logique de booster côté client
3. ⚠️ Cache obligatoire pour éviter les bans

---

## Impact sur l'Architecture

### Service Scryfall
Doit inclure :
- Throttling automatique (100ms)
- Cache LocalStorage avec TTL 24h
- Gestion d'erreurs (429, 503)
- Retry logic avec backoff exponentiel

### Logique Booster
Nouveau module nécessaire :
- `boosterGenerator.ts` - Génère un booster selon les règles MTG
- Configurable par set (pour gérer les variations futures)

---

**Prochaine étape :** Rechercher la documentation Framer Motion pour les animations 3D
