# ADR-0002 : Persistance LocalStorage pour Collection Utilisateur

**Statut :** ACCEPTÉ  
**Date de création :** 2025-12-04  
**Date de décision :** 2025-12-04

---

## Contexte et Problème

L'application doit sauvegarder :
- La collection de cartes de l'utilisateur
- Son montant d'or virtuel
- La date de dernier claim des daily rewards

**Question :** Comment persister ces données entre les sessions ?

---

## Facteurs de Décision

- Simplicité d'implémentation
- Coût (infrastructure)
- Sécurité (données non sensibles)
- Scope du MVP
- Expérience utilisateur

---

## Options Considérées

### Option 1 : LocalStorage

**Avantages :**
- ✅ Natif navigateur (0 dépendance)
- ✅ Implémentation immédiate
- ✅ Pas de backend requis
- ✅ Fonctionne offline

**Inconvénients :**
- ❌ Limité à ~5-10MB
- ❌ Données perdues si cache effacé
- ❌ Pas de synchronisation multi-device

### Option 2 : Backend + Database

**Avantages :**
- ✅ Synchronisation multi-device
- ✅ Données sécurisées
- ✅ Pas de limite de taille

**Inconvénients :**
- ❌ Nécessite authentification
- ❌ Infrastructure backend (coût, complexité)
- ❌ Hors scope MVP

---

## Décision

**Option choisie :** LocalStorage

**Justification :**
1. Le scope initial ne mentionne pas d'authentification
2. Les données ne sont pas sensibles (collection virtuelle)
3. MVP doit être livrable rapidement
4. 5MB suffisant pour des milliers de cartes

**Migration future :** Un backend pourra être ajouté ultérieurement (ADR-0002-v2)

---

## Conséquences

### Positives
- ✅ Implémentation immédiate
- ✅ Pas de coût infrastructure

### Négatives
- ❌ Données perdues si cache effacé (acceptable pour MVP)
- ❌ Pas de sync multi-device

---

**Créé le :** 2025-12-04
