# ForexPro - Plateforme d'Analyse EURUSD

Une application web moderne et professionnelle pour l'apprentissage et le suivi de stratégies de trading EURUSD à titre éducatif.

## 🌟 Caractéristiques

### Authentification & Sécurité
- ✅ Inscription et connexion sécurisée par email/mot de passe
- ✅ Authentification avec Supabase
- ✅ Gestion de session automatique
- ✅ Row Level Security (RLS) pour chaque utilisateur

### Configuration Personnelle
- ✅ Définition du capital initial
- ✅ Fixation d'objectifs de profit
- ✅ Durée pour atteindre les objectifs
- ✅ Calculs automatiques (ROI, profit quotidien)

### Analyse Technique
- ✅ Analyse en temps réel EURUSD
- ✅ Identification des niveaux support/résistance
- ✅ Signaux techniques (BUY/SELL/NEUTRAL)
- ✅ Indicateurs de volatilité

### Gestion des Trades
- ✅ Ajouter des trades avec paramètres complets
- ✅ Calcul automatique du ratio risque/récompense
- ✅ Suivi du statut (Pending, TP, SL)
- ✅ Historique complet des trades

### Statistiques & Performance
- ✅ Tableau de bord automatique
- ✅ Progression visuelle vers l'objectif
- ✅ Taux de victoire et statistiques
- ✅ Gestion du temps restant
- ✅ ROI et rendements

---

## 🚀 Démarrage Rapide

### Installation

```bash
# 1. Cloner le projet
git clone <repository>
cd project

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur de développement
npm run dev

# 4. Ouvrir dans le navigateur
# http://localhost:5173
```

### Build Production

```bash
npm run build
# Crée le dossier dist/ prêt pour le déploiement
```

---

## 📁 Structure du Projet

```
src/
├── components/
│   ├── Auth.tsx              # Page de connexion/inscription
│   ├── Dashboard.tsx         # Tableau de bord principal
│   ├── AnalysisPanel.tsx     # Analyse EURUSD en temps réel
│   ├── ProfileForm.tsx       # Configuration du profil
│   ├── TradesBoard.tsx       # Tableau des trades
│   ├── TradeForm.tsx         # Ajouter un trade
│   └── PerformanceStats.tsx  # Statistiques de performance
├── lib/
│   └── supabase.ts           # Client Supabase + types
├── App.tsx                   # Application principale
├── main.tsx                  # Point d'entrée
└── index.css                 # Styles globaux

supabase/
└── functions/
    └── handle_trades/
        └── index.ts          # Edge Function pour emails

public/
├── DOCUMENTATION.md          # Documentation technique
├── GUIDE_UTILISATEUR.md      # Guide utilisateur détaillé
├── DEPLOYMENT_HOSTINGER.md   # Guide de déploiement Hostinger
└── README.md                 # Ce fichier
```

---

## 🗄️ Base de Données

### Tables Créées

#### `user_profiles`
Stocke les informations de chaque utilisateur:
- Capital initial
- Objectif de profit
- Durée en jours
- Email
- Balance actuelle
- Timestamps

#### `trades`
Enregistre les trades de chaque utilisateur:
- Paire (EURUSD)
- Prix d'entrée, TP1, TP2, SL
- Taille du lot
- Statut (pending, tp, sl, closed)
- Timestamps

### Sécurité RLS
- Chaque utilisateur ne voit que ses propres données
- Les policies RLS vérifient l'authentification
- Pas d'accès possible aux données d'autres utilisateurs

---

## 🛠️ Technologies

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Edge Functions**: Deno Runtime
- **Build Tool**: Vite
- **UI Icons**: Lucide React
- **State Management**: React Hooks
- **Styling**: Tailwind CSS + Custom CSS

---

## 📝 Utilisation

### 1. S'inscrire
```
- Email
- Mot de passe (min. 8 caractères)
- Cliquer "S'inscrire"
```

### 2. Configurer le Profil
```
- Capital Initial: 1000$ (exemple)
- Objectif: 2000$
- Durée: 30 jours
- Email: votre@email.com
- Enregistrer
```

### 3. Consulter l'Analyse
```
- Voir les données EURUSD en temps réel
- Identifier les support/résistance
- Observer les signaux techniques
```

### 4. Ajouter des Trades
```
- Entrée: 1.0850
- TP1: 1.0900
- SL: 1.0800
- Lot: 0.1
- Ajouter Trade
```

### 5. Suivre la Performance
```
- Voir la progression (%)
- Statistiques des trades
- ROI et rendements
- Temps restant
```

---

## 🌐 Déploiement

### Sur Hostinger (Recommandé)

#### Via File Manager
1. Build: `npm run build`
2. Télécharger le contenu de `dist/` vers `public_html/forexpro/`
3. Pointer le domaine vers ce dossier

#### Via FTP
```bash
npm run build
# Connecter avec FileZilla/WinSCP
# Upload dist/ → public_html/forexpro/
```

Pour les détails complets, voir `DEPLOYMENT_HOSTINGER.md`

### Sur Vercel/Netlify
1. Connecter le dépôt GitHub
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Déployer automatiquement

### Variables d'Environnement
```
VITE_SUPABASE_URL=<votre-url>
VITE_SUPABASE_ANON_KEY=<votre-clé>
```

---

## 📊 Exemple d'Utilisation

### Configuration Initiale
```
Capital: 1000$
Objectif: 2000$
Durée: 30 jours

Résultats automatiques:
- Profit à faire: 1000$
- Par jour: 33.33$
- ROI: 100%
```

### Trade Exemple
```
Entrée: 1.0850
TP1: 1.0900
SL: 1.0800

Calculs:
- Risque: 50 pips (1.0850 - 1.0800)
- Profit: 50 pips (1.0900 - 1.0850)
- Ratio RR: 1:1
```

### Performance
```
10 trades ajoutés:
- TP: 6 (gagnants)
- SL: 3 (perdants)
- En cours: 1
- Taux Win: 60%
- ROI: +150%
```

---

## ⚠️ Avertissements Importants

### À Titre Éducatif Uniquement
Cette plateforme est conçue exclusivement à titre **éducatif**.

- ❌ Pas de conseil financier
- ❌ Pas de garantie de rentabilité
- ⚠️ Le trading forex comporte des **risques importants**
- ⚠️ Ne risquez jamais plus que vous ne pouvez perdre

### Responsabilités
- Consultez un conseiller financier avant de trader en réel
- Pratiquez sur compte démo avant le réel
- Comprenez complètement les risques
- Mettez en place une gestion du risque solide

---

## 🐛 Dépannage

### "404 Not Found"
- Vérifier que tous les fichiers sont uploadés
- Vérifier les permissions (644 fichiers, 755 dossiers)
- Actualiser navigateur (Ctrl+F5)

### "Erreur d'authentification"
- Vérifier les variables Supabase
- Vérifier la connexion internet
- Vérifier les logs navigateur (F12)

### "Données non sauvegardées"
- Vérifier la connexion Supabase
- Vérifier les permissions RLS
- Consulter les logs Supabase

---

## 📚 Documentation Complète

- **`DOCUMENTATION.md`** - Documentation technique détaillée
- **`GUIDE_UTILISATEUR.md`** - Guide utilisateur complet
- **`DEPLOYMENT_HOSTINGER.md`** - Guide de déploiement Hostinger

---

## 📧 Contact & Support

Pour les problèmes techniques, consultez:
1. La documentation fournie
2. Les logs du navigateur (F12 → Console)
3. Les logs Supabase Dashboard

---

## 📈 Roadmap Future

- [ ] Intégration API Exness pour prix en temps réel
- [ ] Système d'emails automatisés
- [ ] Graphiques candlesticks
- [ ] Backtesting de stratégies
- [ ] Alertes de prix personnalisées
- [ ] Export de données (CSV, PDF)
- [ ] Communauté et leaderboard

---

## 📄 Licence

Plateforme éducative. À usage éducatif uniquement.

---

## 🎉 Prêt à Commencer?

```bash
npm run dev
# L'application est maintenant en cours d'exécution
# Allez sur http://localhost:5173
```

**Bonne chance dans votre apprentissage du trading!**

---

**Version**: 1.0.0
**Dernière mise à jour**: 2024
**Stack**: React 18 + TypeScript + Vite + Supabase + Tailwind CSS

