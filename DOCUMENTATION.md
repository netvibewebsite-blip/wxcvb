# ForexPro - Plateforme d'Analyse EURUSD Éducative

Une application web moderne pour l'apprentissage et le suivi de stratégies de trading EURUSD à titre éducatif.

## Fonctionnalités Principales

### 1. Authentification Sécurisée
- Inscription et connexion par email/mot de passe
- Gestion de session automatique
- Stockage sécurisé des données utilisateur avec RLS (Row Level Security)

### 2. Configuration du Profil
- Définir le capital initial
- Fixer un objectif de profit
- Spécifier la durée pour atteindre l'objectif
- Email pour recevoir les analyses

### 3. Analyse en Temps Réel
- Affichage des prix actuels EURUSD
- Identification des niveaux de support et résistance
- Signaux techniques (BUY/SELL/NEUTRAL)
- Volatilité du marché

### 4. Gestion des Trades
- Ajouter des trades avec :
  - Prix d'entrée
  - Take Profit 1 et 2
  - Stop Loss
  - Taille du lot
- Suivi du statut (Pending, TP, SL)
- Calcul automatique du ratio risque/récompense

### 5. Statistiques de Performance
- Progression vers l'objectif (%)
- Suivi quotidien des performances
- ROI (Return on Investment)
- Gestion du temps et délais restants
- Comparaison avec les cibles quotidiennes

## Structure de la Base de Données

### Table: user_profiles
```
- id: UUID (clé primaire)
- user_id: UUID (lien vers auth.users)
- capital: Nombre (montant initial)
- profit_goal: Nombre (objectif de profit)
- duration_days: Entier (durée en jours)
- email: Texte (email utilisateur)
- current_balance: Nombre (balance actuelle)
- created_at: Timestamp
- updated_at: Timestamp
```

### Table: trades
```
- id: UUID (clé primaire)
- user_id: UUID (lien vers auth.users)
- entry_price: Nombre (prix d'entrée)
- tp1: Nombre (take profit 1)
- tp2: Nombre (take profit 2, optionnel)
- sl: Nombre (stop loss)
- lot_size: Nombre (taille du lot)
- status: Texte ('pending', 'tp', 'sl', 'closed')
- pair: Texte (EURUSD)
- created_at: Timestamp
- closed_at: Timestamp (optionnel)
```

## Sécurité

### Row Level Security (RLS)
- Chaque utilisateur ne voit que ses propres données
- Authentification requise pour accéder aux données
- Les policies RLS vérifient l'ownership avant chaque opération

### Données Sensibles
- Les mots de passe sont gérés par Supabase Auth
- Pas de stockage de données sensibles côté client
- Connexions HTTPS obligatoires

## Déploiement

### Prérequis
- Node.js 18+
- Compte Supabase
- Hosting (Hostinger, Vercel, Netlify, etc.)

### Étapes

1. **Cloner le projet**
```bash
git clone <repository>
cd project
npm install
```

2. **Configurer les variables d'environnement**
```
VITE_SUPABASE_URL=<votre-url-supabase>
VITE_SUPABASE_ANON_KEY=<votre-anon-key>
```

3. **Build de production**
```bash
npm run build
```

4. **Déployer le dossier `dist/`**
- Sur Hostinger : via FTP ou File Manager
- Sur Vercel/Netlify : connecter le dépôt GitHub

## Utilisation

### 1. S'inscrire
- Entrer un email et un mot de passe
- Cliquer sur "S'inscrire"
- Se connecter avec les identifiants

### 2. Configurer le Profil
- Onglet "Mon Profil"
- Entrer le capital initial
- Fixer l'objectif de profit
- Définir la durée (jours)
- Entrer l'email
- Cliquer "Enregistrer"

### 3. Consulter l'Analyse
- Onglet "Analyse"
- Voir les données en temps réel EURUSD
- Identifier les niveaux support/résistance
- Observer les signaux techniques

### 4. Ajouter des Trades
- Onglet "Mes Trades"
- Cliquer "Ajouter un Trade"
- Entrer les paramètres (entrée, TP, SL, lot)
- Le ratio risque/récompense est calculé automatiquement
- Cliquer "Ajouter Trade"

### 5. Suivre la Performance
- Tableau de bord automatique
- Progression visuelle vers l'objectif
- Statistiques quotidiennes
- ROI et rendements

## Avertissements Importants

### À Titre Éducatif Uniquement
- Cette plateforme est conçue à titre **éducatif** uniquement
- Les données et signaux ne constituent pas un conseil financier
- Le trading forex comporte des **risques importants de perte**
- Pas de garantie de rentabilité

### Responsabilités
- Chaque utilisateur est responsable de ses décisions trading
- Consultez un conseiller financier avant de trader
- Ne risquez jamais plus que vous ne pouvez vous permettre de perdre

## Support Technique

### Issues Courantes

**Erreur de connexion**
- Vérifier les identifiants
- Vérifier la connexion internet
- Vérifier que Supabase est en ligne

**Données non visibles**
- Vérifier que le profil est configuré
- Vérifier les permissions RLS
- Actualiser la page

**Problèmes de déploiement**
- Vérifier les variables d'environnement
- Vérifier les permissions du serveur
- Consulter les logs d'erreur

## Technologies Utilisées

- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Backend**: Supabase + PostgreSQL
- **Edge Functions**: Deno Runtime
- **Build**: Vite
- **Icons**: Lucide React

## Roadmap Futures

- Intégration API Exness pour prix en temps réel
- Système de notifications email automatisé
- Graphiques et candlesticks en temps réel
- Backtesting de stratégies
- Alertes de prix personnalisées
- Export de données (CSV, PDF)

## Licence

À usage éducatif uniquement. Consulter les conditions d'utilisation.

---

**Dernière mise à jour**: 2024
**Version**: 1.0.0
