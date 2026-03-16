# Guide Utilisateur - ForexPro

## Bienvenue sur ForexPro!

ForexPro est une plateforme éducative conçue pour apprendre et suivre des stratégies de trading sur EURUSD.

### ⚠️ Important
Cette plateforme est **exclusivement à titre éducatif**. Le trading forex comporte des risques importants. N'investissez jamais d'argent réel sans comprendre les risques.

---

## Première Visite

### 1. S'inscrire
1. Allez sur la page d'accueil
2. Cliquez sur "Pas de compte? S'inscrire"
3. Entrez un email valide
4. Créez un mot de passe sécurisé (min. 8 caractères)
5. Cliquez "S'inscrire"
6. Vous pouvez maintenant vous connecter

### 2. Se Connecter
1. Entrez votre email et mot de passe
2. Cliquez "Connexion"
3. Vous arrivez sur le tableau de bord

---

## Configuration de Votre Profil

Avant de commencer, configurez vos objectifs de trading.

### Étapes

**Onglet "Mon Profil"**

1. **Capital Initial ($)**
   - Montant avec lequel vous commencez
   - Exemple: 1000$
   - Minimum: 100$

2. **Objectif de Profit ($)**
   - Votre cible finale
   - Exemple: 2000$ (pour doubler votre capital)
   - Doit être supérieur au capital initial

3. **Durée (jours)**
   - Nombre de jours pour atteindre l'objectif
   - Exemple: 30 jours
   - Minimum: 1 jour

4. **Email**
   - Votre adresse email
   - Utilisée pour les futures notifications

### Résumé Automatique
Une fois rempli, le profil affiche:
- **Profit Total** : Différence entre objectif et capital
- **Par Jour** : Profit quotidien nécessaire
- **ROI** : Retour sur investissement en %

### Exemple
```
Capital: 1000$
Objectif: 2000$
Durée: 30 jours

Résultat:
- Profit à faire: 1000$
- Par jour: 33.33$
- ROI: 100%
```

Cliquez "Enregistrer" pour valider.

---

## Analyse en Temps Réel

**Onglet "Analyse"**

Consultez les données EURUSD en direct.

### Informations Affichées

1. **Prix Actuel**
   - Le prix en temps réel (mis à jour automatiquement)
   - Le % de variation

2. **Support**
   - Niveau de résistance à la baisse
   - Où risquent de rebondir les acheteurs
   - En red pips en bas

3. **Résistance**
   - Niveau de résistance à la hausse
   - Où risquent de reverser les vendeurs
   - En green pips en haut

4. **Signal Technique**
   - BUY : Signal d'achat
   - SELL : Signal de vente
   - NEUTRAL : Pas d'opportunité claire

5. **Volatilité**
   - Barre de volatilité du marché
   - Modérée, basse ou haute

### Comment Utiliser

- **Pour identifier les zones d'entrée**
  - Proche du support = zone d'achat potentielle
  - Proche de la résistance = zone de vente potentielle

- **Pour fixer les stops**
  - SL achat = sous le support
  - SL vente = au-dessus de la résistance

- **Pour évaluer le risque**
  - Si volatilité haute = plus de risque
  - Si volatilité basse = marché stable

---

## Ajouter des Trades

**Onglet "Mes Trades" → "Ajouter un Trade"**

### Paramètres à Entrer

1. **Entrée**
   - Le prix où vous achetez/vendez
   - Exemple: 1.0850

2. **TP1 (Take Profit 1)**
   - Premier objectif de profit
   - Exemple: 1.0900

3. **TP2 (Take Profit 2)**
   - Deuxième objectif (optionnel)
   - Exemple: 1.0950

4. **SL (Stop Loss)**
   - Où vous fermez si le trade perd
   - Exemple: 1.0800

5. **Lot Size**
   - La taille de votre position
   - Exemple: 0.1

### Calculs Automatiques

La plateforme affiche:

- **Risque** : Nombre de pips à perdre
  - Calcul: (Entrée - SL) × 10000
  - Exemple: (1.0850 - 1.0800) × 10000 = 50 pips

- **Profit** : Nombre de pips à gagner
  - Calcul: (TP - Entrée) × 10000
  - Exemple: (1.0900 - 1.0850) × 10000 = 50 pips

- **Ratio RR** : Risque/Récompense
  - Calcul: Profit / Risque
  - Exemple: 50 / 50 = 1:1
  - **Bon ratio** : Minimum 1:1 (idéalement 1:2 ou plus)

### Exemple Complet

```
Entrée: 1.0850
TP1: 1.0900
TP2: 1.0950
SL: 1.0800
Lot: 0.1

Résultats:
- Risque: 50 pips
- Profit: 50 pips
- Ratio RR: 1:1
```

Cliquez "Ajouter Trade" pour valider.

---

## Suivi des Trades

**Onglet "Mes Trades" - Tableau**

### Colonnes du Tableau

| Colonne | Signification |
|---------|---------------|
| Paire | EURUSD (toujours) |
| Entrée | Prix d'entrée |
| TP1 | Objectif 1 |
| SL | Stop Loss |
| Lot | Taille de position |
| Statut | État du trade |
| Date | Date d'ajout |

### Statuts Possibles

- **En cours** (Jaune) : Trade actif, prix entre SL et TP
- **TP** (Vert) : Trade gagnant, objectif atteint
- **SL** (Rouge) : Trade perdant, stop loss déclenché
- **Fermé** (Gris) : Trade fermé manuellement

### Comment Mettre à Jour

Les trades sont des exemples à titre éducatif. Pour modifier :

1. Notez le prix actuel EURUSD
2. Comparez avec vos niveaux TP et SL
3. Mettez à jour manuellement le statut si nécessaire

---

## Statistiques de Performance

**Onglet "Mes Trades" - En Haut**

### Métriques Affichées

1. **Total Trades**
   - Nombre total de trades ajoutés
   - Exemple: 10

2. **TP** (Take Profit)
   - Nombre de trades gagnants
   - Exemple: 6

3. **SL** (Stop Loss)
   - Nombre de trades perdants
   - Exemple: 3

4. **En cours**
   - Nombre de trades actifs
   - Exemple: 1

5. **Taux Win**
   - Pourcentage de victoires
   - Calcul: (TP / Total) × 100
   - Exemple: (6/10) × 100 = 60%

### Tableau de Progression

4 graphiques de progression:

1. **Progression vers l'Objectif**
   - Barre visuelle de votre avancement
   - En % du chemin parcouru

2. **Gestion du Temps**
   - Barre du temps restant
   - Jours écoulés / Durée total

3. **Cible Quotidienne**
   - Profit nécessaire par jour
   - Profit moyen atteint
   - Écart entre objectif et réalité

4. **Résumé Capital**
   - Capital initial
   - Balance actuelle
   - ROI en %

---

## Conseils Pratiques

### Gestion des Risques

1. **Respect du Ratio RR**
   - Minimum 1:1 (gagnez autant que vous risquez)
   - Idéal: 1:2 ou plus

2. **Stop Loss Obligatoire**
   - Toujours définir un stop loss
   - Limiter les pertes maximales

3. **Taille de Position**
   - Risquer max 2% du capital par trade
   - Exemple: Capital 1000$ → Risque max 20$ par trade

4. **Diversification**
   - Ne pas mettre tout sur un seul trade
   - Répartir les risques

### Stratégies Éducatives

#### Support et Résistance
- Chercher les niveaux clés sur la chaîne
- Entrer près des supports (achat)
- Sortir près des résistances (vente)

#### Breakout
- Attendre qu'un niveau soit cassé
- Confirmer avec la clôture d'une bougie
- Entrer dans le mouvement

#### Swing Trading
- Identifier les oscillations de prix
- Acheter bas, vendre haut
- Holding de plusieurs heures/jours

---

## FAQ

### Q: Combien de trades ajouter par jour?
**R:** Cela dépend de votre stratégie. Commencez par 1-2 pour apprendre.

### Q: Quel doit être mon Ratio RR minimum?
**R:** Au minimum 1:1, mais idéalement 1:2 pour être rentable.

### Q: Puis-je modifier mon profil après l'avoir créé?
**R:** Oui, allez à "Mon Profil" et modifiez les valeurs, puis cliquez "Enregistrer".

### Q: Où voir tous mes trades passés?
**R:** Dans l'onglet "Mes Trades", tous vos trades sont listés par date.

### Q: Quand puis-je commencer à trader en réel?
**R:** Jamais sans avoir:
1. Compris les concepts (support, résistance, risk management)
2. Pratiqué en démo (comme sur cette plateforme)
3. Défini une stratégie claire
4. Accepté les risques

---

## Besoin d'Aide?

### Erreurs Courantes

**"Je ne peux pas me connecter"**
- Vérifiez l'email et le mot de passe
- Rafraîchissez la page
- Vérifiez votre connexion internet

**"Mes données ne sont pas sauvegardées"**
- Vérifiez que vous avez cliqué "Enregistrer"
- Attendez quelques secondes
- Rafraîchissez la page

**"L'email n'existe pas déjà"**
- Utilisez un email différent
- Vérifiez l'orthographe

---

## Avertissements Finaux

### À Retenir
- ✅ **Éducation** : Apprenez d'abord, tradez ensuite
- ✅ **Démo** : Pratiquez sur compte démo avant le réel
- ✅ **Gestion du risque** : C'est la clé du succès
- ❌ **Ne jamais risquer** plus que vous ne pouvez perdre
- ❌ **Pas d'effet de levier** : Sans compétence avancée
- ❌ **Pas de garantie** : Le trading peut générer des pertes

### Ressources Externes
- Apprendre l'analyse technique
- Lire sur la gestion des risques
- Pratiquer sur compte démo
- Consulter un professionnel

---

**Bonne chance dans votre apprentissage du trading!**

Pour les détails techniques, consultez `DOCUMENTATION.md`.

---

Version 1.0.0 | 2024
