# 🏗️ Architecture Générale

## Préambule

Ce document présente des concepts architecturaux fondamentaux applicables à la plupart des projets logiciels. Les principes décrits sont largement reconnus dans l'industrie, mais leur application concrète doit être adaptée au contexte spécifique de votre projet.

> **Note :** L'architecture "parfaite" n'existe pas. Chaque choix architectural implique des compromis (trade-offs) qui doivent être documentés via des ADR (Architecture Decision Records).

---

## 1. Séparation des Préoccupations

### 1.1 Principe Fondamental

**Définition :** Diviser un système en parties distinctes, chacune ayant une responsabilité claire et limitée.

### 1.2 Architecture en Couches Classique

```
┌─────────────────────────────────────┐
│     Présentation (UI/Frontend)      │
├─────────────────────────────────────┤
│     Logique Métier (Business)       │
├─────────────────────────────────────┤
│     Accès aux Données (Data)        │
├─────────────────────────────────────┤
│     Infrastructure (Services)        │
└─────────────────────────────────────┘
```

### 1.3 Séparation Frontend / Backend

**Responsabilités Frontend :**
- Affichage et interaction utilisateur
- Validation côté client (UX)
- Gestion de l'état local

**Responsabilités Backend :**
- Logique métier
- Validation côté serveur (sécurité)
- Accès aux données
- Authentification/Autorisation

---

## 2. Stratégie de Tests

### 2.1 Pyramide des Tests

```
           /\
          /E2E\      ← Peu nombreux (5-10%)
         /------\
        /Intégr.\   ← Nombre moyen (20-30%)
       /----------\
      / Unitaires  \ ← Nombreux (60-70%)
     /--------------\
```

### 2.2 Tests Unitaires

**Objectif :** Tester une unité de code isolée.

**Caractéristiques :**
- Rapides (< 1ms par test idéalement)
- Isolés (pas de dépendances externes)
- Déterministes

**Pattern AAA (Arrange, Act, Assert) :**
```
test_calculateTotal_withDiscount() {
    // Arrange : Préparer
    cart = new Cart();
    cart.addItem(item, price=100);
    
    // Act : Agir
    total = cart.calculateTotal(discount=10%);
    
    // Assert : Vérifier
    assert(total == 90);
}
```

### 2.3 Tests d'Intégration

**Objectif :** Tester l'interaction entre plusieurs composants.

**Exemples :**
- API + Base de données
- Service A + Service B

**Bonnes pratiques :**
- Utiliser des bases de données de test
- Nettoyer l'état entre les tests
- Tester les cas d'erreur

### 2.4 Tests End-to-End (E2E)

**Objectif :** Tester l'application complète du point de vue utilisateur.

**Bonnes pratiques :**
- Limiter le nombre de tests E2E
- Tester les parcours critiques uniquement
- Utiliser des sélecteurs stables (data-testid)

### 2.5 Test-Driven Development (TDD)

**Cycle Red-Green-Refactor :**
1. **Red :** Écrire un test qui échoue
2. **Green :** Écrire le code minimal pour passer le test
3. **Refactor :** Améliorer le code sans changer le comportement

**Recommandation :** TDD est particulièrement utile pour la logique métier complexe et les corrections de bugs.

---

## 3. Patterns Architecturaux Courants

### 3.1 Architecture en Couches (Layered)

**Avantages :** Simple à comprendre, séparation claire  
**Inconvénients :** Peut devenir rigide  
**Quand l'utiliser :** Projets petite/moyenne taille

### 3.2 Architecture Hexagonale (Ports & Adapters)

**Avantages :** Testabilité élevée, indépendance des frameworks  
**Inconvénients :** Complexité initiale plus élevée  
**Quand l'utiliser :** Logique métier complexe

### 3.3 Microservices

**Avantages :** Évolutivité indépendante, technologies hétérogènes  
**Inconvénients :** Complexité opérationnelle élevée  
**Quand l'utiliser :** Grandes applications, équipes multiples

**Note :** Ne pas commencer par des microservices sans raison valable.

---

## 4. Gestion des Erreurs et Résilience

### 4.1 Patterns de Résilience

| Pattern | Description | Quand l'utiliser |
|---------|-------------|------------------|
| **Retry** | Réessayer en cas d'échec | Erreurs transitoires |
| **Circuit Breaker** | Arrêter si trop d'échecs | Services instables |
| **Timeout** | Limiter le temps d'attente | Toutes opérations I/O |
| **Fallback** | Valeur par défaut | Données non critiques |

---

## 5. Scalabilité

### 5.1 Verticale vs Horizontale

**Verticale :** Augmenter ressources d'un serveur  
**Horizontale :** Ajouter plus de serveurs

**Recommandation :** Concevoir pour la scalabilité horizontale.

### 5.2 Principes

- Stateless
- Caching
- Asynchrone
- Database sharding

---

## 6. Sécurité Architecturale

### 6.1 Checklist

- [ ] Authentification robuste
- [ ] Autorisation granulaire
- [ ] Chiffrement en transit (HTTPS)
- [ ] Chiffrement au repos
- [ ] Validation des entrées
- [ ] Protection CSRF, XSS, SQL Injection
- [ ] Rate limiting
- [ ] Logging de sécurité

---

## 7. Observabilité

### 7.1 Les Trois Piliers

**Logs :** Événements discrets  
**Metrics :** Mesures numériques  
**Traces :** Parcours d'une requête

### 7.2 Recommandations

- Implémenter dès le début
- Identifiants de corrélation
- Monitorer métriques métier
- Alertes sur métriques critiques

---

## Conclusion

**Principes directeurs :**
- Commencer simple, complexifier si nécessaire
- Documenter les décisions (ADR)
- Privilégier la maintenabilité
- Mesurer avant d'optimiser
- Tester à tous les niveaux

---

*Créé le : 2025-12-04*
