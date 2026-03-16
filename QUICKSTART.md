# ForexPro - Démarrage Rapide

## ⚡ 5 Minutes pour Commencer

### 1️⃣ Installation (1 min)
```bash
npm install
```

### 2️⃣ Lancer le serveur (1 min)
```bash
npm run dev
```
Ouvrir: http://localhost:5173

### 3️⃣ S'inscrire (1 min)
- Email: `test@example.com`
- Mot de passe: `Secure123`
- Cliquer "S'inscrire"

### 4️⃣ Configurer le profil (1 min)
- Capital: `1000`
- Objectif: `2000`
- Durée: `30` jours
- Email: `test@example.com`
- Cliquer "Enregistrer"

### 5️⃣ Ajouter un Trade (1 min)
- Onglet "Mes Trades"
- Cliquer "Ajouter un Trade"
- Entrer les données
- Cliquer "Ajouter Trade"

---

## 📋 Checklist

### Installation
- [ ] `npm install` réussi
- [ ] Pas d'erreurs de dépendances
- [ ] `.env` contient Supabase URL et KEY

### Développement
- [ ] `npm run dev` lance le serveur
- [ ] Accès http://localhost:5173
- [ ] Pas d'erreurs console (F12)

### Authentification
- [ ] Inscription fonctionne
- [ ] Connexion possible
- [ ] Session persistante (refresh)

### Données
- [ ] Profil sauvegardé en BD
- [ ] Trades visibles après ajout
- [ ] Statistiques mises à jour

### Build
- [ ] `npm run build` sans erreurs
- [ ] Fichiers dans dossier `dist/`
- [ ] `npm run typecheck` OK

---

## 🚀 Déploiement

### Sur Hostinger (2-3 min)

**Via File Manager:**
```bash
1. npm run build
2. Ouvrir Hostinger File Manager
3. Aller dans public_html/
4. Créer dossier forexpro/
5. Upload fichiers de dist/
6. Done!
```

**URL d'accès:**
```
https://votredomaine.com/forexpro/
```

---

## 🐛 Problèmes Courants

### Erreur: "Module not found"
```bash
npm install
```

### Erreur: "CORS Error"
- Vérifier `.env` SUPABASE variables
- Vérifier Supabase est online

### Erreur: "Can't connect to Supabase"
- Vérifier connexion internet
- Vérifier variables d'environnement
- Vérifier Supabase dashboard

### Page blanche
- Ouvrir console (F12)
- Chercher erreurs rouges
- Rafraîchir page (Ctrl+F5)

---

## 📚 Ressources Utiles

| Besoin | Fichier |
|--------|---------|
| Fonctionnalités | `DOCUMENTATION.md` |
| Guide Utilisateur | `GUIDE_UTILISATEUR.md` |
| Architecture | `PROJECT_STRUCTURE.md` |
| Déploiement | `DEPLOYMENT_HOSTINGER.md` |

---

## ✅ Prêt?

```bash
# Démarrer
npm run dev

# Ou builder
npm run build

# Ou vérifier les types
npm run typecheck
```

**C'est parti! 🚀**

---

Version 1.0.0 | 2024
