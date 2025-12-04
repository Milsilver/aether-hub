# 🔄 Workflow Git

## Préambule

Ce document établit les règles et bonnes pratiques pour l'utilisation de Git dans ce projet. Ces recommandations sont basées sur des pratiques largement adoptées dans l'industrie.

> **Note :** Le workflow Git doit être adapté à la taille de l'équipe et à la complexité du projet.

---

## 1. Choix du Workflow

### 1.1 Gitflow

**Description :** Workflow avec branches dédiées (develop, feature, release, hotfix).

**Structure :**
```
main (production)
  └── release/v1.0
develop (intégration)
  ├── feature/user-auth
  ├── feature/payment
  └── feature/dashboard
```

**Avantages :**
- Séparation claire des environnements
- Gestion structurée des releases
- Adapté aux releases planifiées

**Inconvénients :**
- Complexité pour petites équipes
- Merges fréquents

**Quand l'utiliser :** Équipes moyennes/grandes, releases planifiées, plusieurs versions en production.

### 1.2 Trunk-Based Development

**Description :** Tout le monde commit sur la branche principale (main/trunk).

**Caractéristiques :**
- Branches de courte durée (< 1 jour)
- Intégration continue
- Feature flags pour fonctionnalités incomplètes

**Avantages :**
- Simplicité
- Intégration continue facilitée
- Moins de conflits

**Inconvénients :**
- Nécessite discipline
- Feature flags requis
- Tests automatisés indispensables

**Quand l'utiliser :** Petites équipes, déploiement continu, forte culture de tests.

### 1.3 GitHub Flow (Recommandé pour débuter)

**Description :** Workflow simplifié avec main + feature branches.

**Processus :**
1. Créer une branche depuis `main`
2. Développer et commiter
3. Ouvrir une Pull Request
4. Review et discussion
5. Merger dans `main`
6. Déployer

**Avantages :**
- Simple et efficace
- Adapté au déploiement continu
- Facile à apprendre

**Quand l'utiliser :** Équipes de toutes tailles, déploiement fréquent.

---

## 2. Conventional Commits

### 2.1 Format

```
<type>(<scope>): <description>

[corps optionnel]

[footer optionnel]
```

### 2.2 Types de Commits

| Type | Description | Exemple |
|------|-------------|---------|
| `feat` | Nouvelle fonctionnalité | `feat(auth): add OAuth2 login` |
| `fix` | Correction de bug | `fix(api): handle null response` |
| `docs` | Documentation uniquement | `docs(readme): update install steps` |
| `style` | Formatage, pas de changement de code | `style: fix indentation` |
| `refactor` | Refactoring sans changement fonctionnel | `refactor(user): extract validation logic` |
| `test` | Ajout ou modification de tests | `test(auth): add login unit tests` |
| `chore` | Tâches de maintenance | `chore: update dependencies` |
| `perf` | Amélioration de performance | `perf(db): add index on user_id` |

### 2.3 Scope (Optionnel)

Le scope indique la partie du projet affectée :
- `auth`, `api`, `ui`, `db`, `config`, etc.

### 2.4 Description

**Règles :**
- Utiliser l'impératif ("add" pas "added")
- Pas de majuscule au début
- Pas de point à la fin
- Maximum 50 caractères

### 2.5 Corps (Optionnel)

**Quand l'utiliser :**
- Expliquer le "pourquoi" pas le "quoi"
- Contexte additionnel
- Références à des issues

**Format :**
- Ligne vide après la description
- Lignes de 72 caractères max

### 2.6 Footer (Optionnel)

**Usages :**
- Breaking changes : `BREAKING CHANGE: description`
- Références : `Closes #123`, `Fixes #456`

### 2.7 Exemples Complets

```
feat(auth): add JWT token refresh mechanism

Implement automatic token refresh to improve UX.
Tokens are now refreshed 5 minutes before expiration.

Closes #234
```

```
fix(api): prevent race condition in order processing

Added mutex lock to ensure atomic operations.
This fixes the duplicate order issue reported by users.

Fixes #567
```

```
docs: update API documentation

BREAKING CHANGE: /api/v1/users endpoint now requires authentication
```

---

## 3. Stratégie de Branching

### 3.1 Nomenclature des Branches

**Format recommandé :**
```
<type>/<description-courte>
```

**Exemples :**
- `feature/user-authentication`
- `fix/payment-validation-bug`
- `refactor/database-layer`
- `docs/api-documentation`

### 3.2 Branches Principales

**`main` (ou `master`) :**
- Code en production
- Toujours stable et déployable
- Protégée (pas de push direct)

**`develop` (si Gitflow) :**
- Intégration des features
- Prochaine release
- Protégée

### 3.3 Branches de Travail

**Feature branches :**
- Créées depuis `main` (ou `develop`)
- Durée de vie courte (< 1 semaine recommandé)
- Supprimées après merge

**Hotfix branches :**
- Créées depuis `main`
- Corrections urgentes en production
- Mergées dans `main` ET `develop`

### 3.4 Règles de Branches

- [ ] Créer une branche par fonctionnalité/fix
- [ ] Nom descriptif et cohérent
- [ ] Synchroniser régulièrement avec la branche principale
- [ ] Supprimer après merge

---

## 4. Pull Requests (PR) / Merge Requests (MR)

### 4.1 Création d'une PR

**Checklist avant de créer une PR :**
- [ ] Code fonctionne localement
- [ ] Tests passent
- [ ] Code respecte les standards
- [ ] Commits suivent Conventional Commits
- [ ] Branche à jour avec `main`

### 4.2 Description de la PR

**Template recommandé :**
```markdown
## Description
[Description claire des changements]

## Type de changement
- [ ] Nouvelle fonctionnalité
- [ ] Correction de bug
- [ ] Refactoring
- [ ] Documentation

## Checklist
- [ ] Tests ajoutés/mis à jour
- [ ] Documentation mise à jour
- [ ] Pas de breaking changes (ou documentés)
- [ ] Code review effectué

## Screenshots (si applicable)
[Captures d'écran pour les changements UI]

## Références
Closes #123
```

### 4.3 Review de PR

**Responsabilités du Reviewer :**
- Vérifier la logique et les cas limites
- Vérifier la lisibilité
- Vérifier les tests
- Vérifier la conformité aux standards

**Délai recommandé :** < 24h pour une review

### 4.4 Merge de PR

**Stratégies de merge :**

**1. Merge Commit (Recommandé pour Gitflow) :**
```
Conserve tout l'historique des commits
```

**2. Squash and Merge (Recommandé pour GitHub Flow) :**
```
Combine tous les commits en un seul
Historique plus propre
```

**3. Rebase and Merge :**
```
Historique linéaire
Peut être complexe en cas de conflits
```

**Recommandation :** Utiliser "Squash and Merge" pour garder un historique propre.

---

## 5. Bonnes Pratiques

### 5.1 Commits

**Fréquence :**
- Commiter souvent (au moins une fois par jour)
- Commits atomiques (une seule chose à la fois)

**Qualité :**
- Chaque commit doit compiler/fonctionner
- Message descriptif et utile
- Pas de code commenté ou de debug logs

### 5.2 Synchronisation

**Avant de commencer à travailler :**
```bash
git checkout main
git pull origin main
git checkout -b feature/ma-fonctionnalite
```

**Régulièrement pendant le développement :**
```bash
git checkout main
git pull origin main
git checkout feature/ma-fonctionnalite
git rebase main  # ou git merge main
```

### 5.3 Résolution de Conflits

**Processus :**
1. Identifier les fichiers en conflit
2. Résoudre manuellement
3. Tester que tout fonctionne
4. Marquer comme résolu : `git add <fichier>`
5. Continuer : `git rebase --continue` ou `git merge --continue`

**Prévention :**
- Synchroniser régulièrement
- Communiquer sur les zones de code travaillées
- Petites PR fréquentes

### 5.4 Protection des Branches

**Règles recommandées pour `main` :**
- [ ] Pas de push direct
- [ ] PR requise
- [ ] Au moins 1 review approuvée
- [ ] Tests CI passants
- [ ] Branche à jour avec `main`

---

## 6. Workflow Complet (GitHub Flow)

### 6.1 Processus Étape par Étape

**1. Créer une branche :**
```bash
git checkout main
git pull origin main
git checkout -b feature/user-profile
```

**2. Développer :**
```bash
# Faire des modifications
git add .
git commit -m "feat(profile): add user avatar upload"
```

**3. Pousser la branche :**
```bash
git push origin feature/user-profile
```

**4. Créer une Pull Request :**
- Sur GitHub/GitLab
- Remplir la description
- Assigner des reviewers

**5. Review et ajustements :**
```bash
# Si modifications demandées
git add .
git commit -m "fix(profile): handle large images"
git push origin feature/user-profile
```

**6. Merge :**
- Approuver la PR
- Squash and merge
- Supprimer la branche

**7. Synchroniser localement :**
```bash
git checkout main
git pull origin main
git branch -d feature/user-profile
```

---

## 7. Commandes Git Utiles

### 7.1 Commandes de Base

```bash
# Statut
git status

# Voir les changements
git diff

# Historique
git log --oneline --graph

# Annuler des changements non commités
git checkout -- <fichier>

# Annuler le dernier commit (garde les changements)
git reset --soft HEAD~1

# Modifier le dernier commit
git commit --amend
```

### 7.2 Commandes Avancées

```bash
# Stash (mettre de côté temporairement)
git stash
git stash pop

# Cherry-pick (appliquer un commit spécifique)
git cherry-pick <commit-hash>

# Rebase interactif (nettoyer l'historique)
git rebase -i HEAD~3

# Voir qui a modifié une ligne
git blame <fichier>
```

---

## 8. Règles d'Or

1. **Ne jamais réécrire l'historique public** (pas de force push sur main)
2. **Toujours tester avant de pousser**
3. **Commits atomiques et descriptifs**
4. **Synchroniser régulièrement**
5. **Reviewer rapidement les PR**
6. **Communiquer sur les changements importants**

---

## Conclusion

Un bon workflow Git facilite :
- La collaboration
- La traçabilité
- La qualité du code
- Le déploiement

**Prochaines étapes :**
1. Choisir le workflow adapté à votre équipe
2. Configurer les protections de branches
3. Créer des templates de PR
4. Former l'équipe aux Conventional Commits

---

*Créé le : 2025-12-04*
