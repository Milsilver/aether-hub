# Architecture Decision Record (ADR) Template

## Contexte

Ce template doit être utilisé pour documenter toute décision architecturale ou choix technologique majeur dans le projet.

---

## Numéro et Titre

**ADR-NNNN : [Titre de la décision]**

*Remplacer NNNN par un numéro séquentiel (ex: ADR-0001)*

---

## Statut

**[PROPOSÉ | ACCEPTÉ | DÉPRÉCIÉ | REMPLACÉ PAR ADR-XXXX]**

- **PROPOSÉ :** En discussion
- **ACCEPTÉ :** Décision validée et appliquée
- **DÉPRÉCIÉ :** N'est plus recommandé mais encore en place
- **REMPLACÉ :** Remplacé par une nouvelle décision (indiquer le numéro)

---

## Date

**Date de création :** YYYY-MM-DD  
**Date de décision :** YYYY-MM-DD  
**Dernière mise à jour :** YYYY-MM-DD

---

## Contexte et Problème

**Décrire :**
- Le contexte dans lequel la décision doit être prise
- Le problème à résoudre
- Les contraintes existantes
- Les objectifs à atteindre

**Questions à répondre :**
- Quel problème essayons-nous de résoudre ?
- Pourquoi est-ce important maintenant ?
- Quelles sont les contraintes (techniques, budgétaires, temporelles) ?

---

## Facteurs de Décision

**Lister les critères importants pour la décision :**

- Performance
- Scalabilité
- Maintenabilité
- Coût
- Courbe d'apprentissage
- Écosystème et communauté
- Sécurité
- Compatibilité
- [Autres critères spécifiques]

---

## Options Considérées

### Option 1 : [Nom de l'option]

**Description :**
[Description détaillée de l'option]

**Avantages :**
- ✅ Avantage 1
- ✅ Avantage 2
- ✅ Avantage 3

**Inconvénients :**
- ❌ Inconvénient 1
- ❌ Inconvénient 2
- ❌ Inconvénient 3

**Évaluation selon les facteurs :**
| Facteur | Score (1-5) | Commentaire |
|---------|-------------|-------------|
| Performance | 4 | Très performant pour notre cas d'usage |
| Maintenabilité | 3 | Documentation moyenne |
| ... | ... | ... |

---

### Option 2 : [Nom de l'option]

**Description :**
[Description détaillée de l'option]

**Avantages :**
- ✅ Avantage 1
- ✅ Avantage 2

**Inconvénients :**
- ❌ Inconvénient 1
- ❌ Inconvénient 2

**Évaluation selon les facteurs :**
| Facteur | Score (1-5) | Commentaire |
|---------|-------------|-------------|
| Performance | 3 | Acceptable |
| Maintenabilité | 5 | Excellente documentation |
| ... | ... | ... |

---

### Option 3 : [Nom de l'option]

[Répéter la structure pour chaque option considérée]

---

## Décision

**Option choisie :** [Nom de l'option retenue]

**Justification :**

Expliquer pourquoi cette option a été choisie :
- Quels facteurs ont été déterminants ?
- Quels compromis ont été acceptés ?
- Pourquoi les autres options ont été rejetées ?

**Exemple :**
> Nous avons choisi l'Option 1 car la performance est critique pour notre cas d'usage, et malgré une documentation moyenne, l'équipe a déjà de l'expérience avec cette technologie. L'Option 2 a été écartée car le coût de licence est trop élevé pour notre budget actuel.

---

## Conséquences

### Positives

- ✅ Conséquence positive 1
- ✅ Conséquence positive 2
- ✅ Conséquence positive 3

### Négatives

- ❌ Conséquence négative 1 (et comment la mitiger)
- ❌ Conséquence négative 2 (et comment la mitiger)

### Neutres

- ℹ️ Changement neutre 1
- ℹ️ Changement neutre 2

---

## Plan d'Action

**Étapes pour implémenter cette décision :**

1. [ ] Étape 1 : [Description]
2. [ ] Étape 2 : [Description]
3. [ ] Étape 3 : [Description]

**Responsable :** [Nom ou équipe]  
**Échéance :** [Date]

---

## Métriques de Succès

**Comment mesurer si cette décision est réussie ?**

- Métrique 1 : [Description et cible]
- Métrique 2 : [Description et cible]
- Métrique 3 : [Description et cible]

**Exemple :**
- Temps de réponse API < 200ms (actuellement 500ms)
- Réduction du temps de build de 50%
- Zéro incident de sécurité lié à cette technologie

---

## Risques et Mitigations

| Risque | Probabilité | Impact | Mitigation |
|--------|-------------|--------|------------|
| Risque 1 | Faible/Moyen/Élevé | Faible/Moyen/Élevé | Plan de mitigation |
| Risque 2 | ... | ... | ... |

---

## Références

**Documents et ressources ayant influencé cette décision :**

- [Documentation officielle](https://example.com)
- [Article de blog pertinent](https://example.com)
- [Benchmark de performance](https://example.com)
- Discussion interne : [lien vers issue/discussion]
- ADR connexes : ADR-XXXX, ADR-YYYY

---

## Notes et Historique

**Historique des modifications :**

| Date | Auteur | Changement |
|------|--------|------------|
| YYYY-MM-DD | [Nom] | Création initiale |
| YYYY-MM-DD | [Nom] | Mise à jour suite à review |

**Notes additionnelles :**
[Tout contexte additionnel, discussions importantes, etc.]

---

## Guide d'Utilisation

### Quand créer un ADR ?

Créer un ADR pour :
- Choix d'une technologie/framework majeur
- Changement de pattern architectural
- Modification de la structure de données principale
- Choix d'une stratégie de déploiement
- Décisions ayant un impact à long terme

### Où placer les ADR ?

**Recommandation :** `docs/adr/NNNN-titre-decision.md`

**Exemple :**
- `docs/adr/0001-choix-base-de-donnees.md`
- `docs/adr/0002-architecture-microservices.md`
- `docs/adr/0003-strategie-authentification.md`

### Processus de Review

1. Créer l'ADR avec statut **PROPOSÉ**
2. Partager avec l'équipe pour discussion
3. Itérer selon les feedbacks
4. Valider et changer le statut à **ACCEPTÉ**
5. Implémenter la décision

---

*Template créé le : 2025-12-04*
