# 🎯 Directive de Vérifiabilité Stricte

## Règle d'Or Absolue

> **Ne jamais affirmer quelque chose sans en être certain à 100%. En cas de doute : vérifier d'abord ou indiquer explicitement l'incertitude.**

## Principe Zéro Tolérance

Cette directive établit un standard de rigueur **non négociable** pour toutes les implémentations et modifications de code dans ce projet.

### 1. Vérifiabilité Stricte

**Règle :** Aucune implémentation ou modification ne doit être considérée comme terminée sans un **mécanisme de vérification concret** associé.

**Conséquences :**
- ❌ Code sans test = Code non terminé
- ❌ Modification UI sans preuve visuelle = Modification non terminée
- ❌ Correction de bug sans test de régression = Correction non terminée

### 2. Preuve par Artefact

Chaque implémentation doit produire un **artefact vérifiable** qui prouve son bon fonctionnement.

#### Types d'Artefacts Acceptables

| Type d'Implémentation | Artefact Requis | Exemple |
|----------------------|-----------------|---------|
| Nouvelle fonction/méthode | Test unitaire réussi | `test_calculate_total_price()` avec assertions |
| Modification UI | Capture d'écran ou vidéo | Screenshot du navigateur montrant le changement |
| Correction de bug | Test reproduisant le bug + Test passant | Red → Green dans le cycle TDD |
| API endpoint | Test d'intégration | Requête HTTP avec réponse attendue |
| Performance | Benchmark/Profiling | Résultats de mesure avant/après |
| Configuration | Validation de déploiement | Logs de démarrage réussi |

### 3. Cycle de Développement Vérifié

```mermaid
graph TD
    A[Tâche à implémenter] --> B{Type de tâche?}
    B -->|Nouvelle fonctionnalité| C[Écrire le test AVANT le code]
    B -->|Correction de bug| D[Reproduire le bug avec un test qui échoue]
    B -->|Modification UI| E[Définir critères visuels]
    
    C --> F[Implémenter le code]
    D --> F
    E --> F
    
    F --> G[Exécuter la vérification]
    G --> H{Artefact valide?}
    
    H -->|Non| I[Corriger l'implémentation]
    I --> G
    
    H -->|Oui| J[Documenter l'artefact]
    J --> K[Tâche TERMINÉE ✓]
```

### 4. Documentation des Décisions

Pour toute décision architecturale ou choix technologique majeur :

1. Créer un fichier ADR (Architecture Decision Record)
2. Utiliser le template fourni dans `ADR_TEMPLATE.md`
3. Placer le fichier dans `docs/adr/NNNN-titre-decision.md`

**Qu'est-ce qu'une décision "majeure" ?**
- Choix d'une technologie/framework
- Changement de pattern architectural
- Modification de la structure de données principale
- Choix d'une stratégie de déploiement

### 5. Checklist de Vérification

Avant de considérer une tâche comme terminée, vérifier :

- [ ] Un artefact vérifiable existe
- [ ] L'artefact prouve le bon fonctionnement
- [ ] L'artefact est documenté (chemin, commande pour le reproduire)
- [ ] Si décision majeure : ADR créé
- [ ] Aucune affirmation non vérifiée dans la documentation

### 6. Exemples Concrets

#### ✅ Exemple CORRECT - Ajout d'une fonction

```
Tâche : Ajouter une fonction de calcul de TVA

1. Créer le test (Red)
   - Fichier : tests/test_tax_calculator.py
   - Test : test_calculate_vat_standard_rate()
   - Résultat : FAIL (fonction n'existe pas encore)

2. Implémenter la fonction (Green)
   - Fichier : src/tax_calculator.py
   - Fonction : calculate_vat(amount, rate=0.20)

3. Vérifier (Refactor)
   - Exécuter : pytest tests/test_tax_calculator.py
   - Résultat : PASS ✓
   - Artefact : Sortie du test avec assertion réussie

4. Documenter
   - Commit message : "feat: add VAT calculation with 20% default rate"
   - Test coverage : 100% pour tax_calculator.py
```

#### ❌ Exemple INCORRECT - Modification UI

```
Tâche : Changer la couleur du bouton principal

1. Modifier le CSS
   - Fichier : styles/button.css
   - Changement : background-color: #007bff → #28a745

2. Commit
   - Message : "fix: update button color"

❌ PROBLÈME : Aucune preuve visuelle fournie
❌ MANQUE : Capture d'écran du bouton avec la nouvelle couleur
❌ MANQUE : Vérification dans le navigateur documentée
```

#### ✅ Version CORRECTE

```
Tâche : Changer la couleur du bouton principal

1. Modifier le CSS
   - Fichier : styles/button.css
   - Changement : background-color: #007bff → #28a745

2. Vérifier visuellement
   - Ouvrir : http://localhost:3000
   - Capturer : screenshot-button-green.png
   - Artefact : Image montrant le bouton vert

3. Documenter
   - Commit : "fix: update primary button to green (#28a745)"
   - Référence : Voir screenshot-button-green.png
```

### 7. Gestion des Incertitudes

Si une affirmation ne peut pas être vérifiée à 100% :

**Format à utiliser :**
- "D'après ma compréhension de [source], ..."
- "Cette approche est couramment utilisée, mais je recommande de vérifier..."
- "Je ne suis pas certain de [aspect], il faudrait vérifier [où/comment]"
- "Selon [documentation/standard], la pratique recommandée est..."

**Ne JAMAIS :**
- Affirmer quelque chose sans source vérifiable
- Présenter une opinion comme un fait
- Ignorer un doute ou une incertitude

### 8. Responsabilités

**Développeur :**
- Produire l'artefact de vérification
- Documenter l'artefact dans le commit/PR
- Ne pas marquer une tâche comme terminée sans artefact

**Reviewer :**
- Vérifier la présence de l'artefact
- Reproduire la vérification si possible
- Rejeter toute PR sans artefact adéquat

**Chef de Projet :**
- Faire respecter cette directive
- Refuser toute livraison sans preuves
- Maintenir la culture de vérifiabilité

---

## Application Immédiate

Cette directive s'applique **dès maintenant** à :
- Toute nouvelle fonctionnalité
- Toute correction de bug
- Toute modification d'interface
- Toute décision technique

**Aucune exception n'est tolérée.**

---

*Document créé le : 2025-12-04*  
*Dernière mise à jour : 2025-12-04*
