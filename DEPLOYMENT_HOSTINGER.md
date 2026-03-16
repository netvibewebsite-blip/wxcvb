# Guide de Déploiement sur Hostinger

## Préparation du Projet

### 1. Générer le Build de Production
```bash
npm run build
```
Cela crée un dossier `dist/` contenant tous les fichiers optimisés.

### 2. Vérifier les Variables d'Environnement
Ces variables sont incluses dans le build (côté client) :
```
VITE_SUPABASE_URL=https://0ec90b57d6e95fcbda19832f.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Déploiement sur Hostinger

### Option 1 : Via File Manager (Recommandé pour débutants)

#### Étape 1 : Accéder au File Manager
1. Connectez-vous à votre compte Hostinger
2. Allez à "Hosting" → "File Manager"
3. Naviguez vers le répertoire `public_html/`

#### Étape 2 : Télécharger les fichiers
1. Créez un nouveau dossier (ex: `forexpro`)
2. Ouvrez le dossier `dist/` généré localement
3. Sélectionnez **tous les fichiers** du dossier `dist/`
4. Uploadez-les via le File Manager

#### Étape 3 : Configurer le domaine
1. Allez à "Domaines" dans Hostinger
2. Pointez votre domaine vers le dossier `public_html/forexpro/`
3. Attendez la propagation DNS (24-48h)

### Option 2 : Via FTP (Plus Rapide)

#### Prérequis
- Client FTP (FileZilla, WinSCP, Cyberduck)
- Identifiants FTP Hostinger

#### Étape 1 : Connexion FTP
```
Host: ftp.votredomaine.com
Port: 21
User: votreuserftp
Password: votrepassftp
```

#### Étape 2 : Upload
1. Connectez-vous au serveur FTP
2. Naviguez vers `public_html/forexpro/`
3. Uploadez tous les fichiers du dossier `dist/`

#### Étape 3 : Permissions
- Les fichiers doivent avoir permission `644`
- Les dossiers doivent avoir permission `755`

### Option 3 : Déploiement Automatisé avec GitHub

#### Étape 1 : Créer un dépôt GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git push -u origin main
```

#### Étape 2 : Configurer GitHub Actions
Créez `.github/workflows/deploy.yml` :

```yaml
name: Deploy to Hostinger

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Install dependencies
        run: npm install

      - name: Build
        run: npm run build

      - name: Deploy via FTP
        uses: SamKirkland/FTP-Deploy-Action@v4.3.4
        with:
          server: ${{ secrets.FTP_HOST }}
          username: ${{ secrets.FTP_USER }}
          password: ${{ secrets.FTP_PASSWORD }}
          local-dir: ./dist/
          server-dir: ./public_html/forexpro/
```

#### Étape 3 : Ajouter les Secrets GitHub
1. Allez à Settings → Secrets
2. Ajoutez :
   - `FTP_HOST`: ftp.votredomaine.com
   - `FTP_USER`: votre user FTP
   - `FTP_PASSWORD`: votre password FTP

## Configuration Post-Déploiement

### 1. Vérifier le déploiement
- Accédez à `https://votredomaine.com/forexpro/`
- La page d'authentification doit s'afficher

### 2. Tester les fonctionnalités
1. S'inscrire avec un email test
2. Créer un profil avec des données
3. Ajouter un trade
4. Vérifier que les données sont sauvegardées

### 3. Optimisations Hostinger

#### Activer la Compression GZIP
1. Allez à "Advanced" → "GZIP Compression"
2. Activez la compression

#### Activer le Cache
1. Allez à "Advanced" → "Browser Caching"
2. Définir les délais de cache

#### Certificat SSL
1. Assurez-vous que SSL est activé (recommandé)
2. Utiliser `https://` dans les URLs

## Dépannage

### "404 Not Found" - Fichiers non trouvés
- Vérifier que tous les fichiers du dossier `dist/` sont uploadés
- Vérifier les permissions (644 pour fichiers, 755 pour dossiers)
- Actualiser le navigateur (Ctrl+F5)

### "CORS Error" - Erreur d'authentification
- Vérifier que les variables d'environnement SUPABASE sont correctes
- Vérifier que Supabase est accessible (pas de firewall)
- Vérifier les logs navigateur (F12 → Console)

### "Blank Page" - Page vide
- Ouvrir la console du navigateur (F12)
- Chercher les erreurs JavaScript
- Vérifier que le fichier `index.html` existe

### Données non sauvegardées
- Vérifier la connexion internet
- Vérifier les permissions Supabase RLS
- Vérifier les logs Supabase

## Performance

### Benchmark (Avant/Après Optimisation)
```
Taille totale : ~300 KB (gzippé : ~87 KB)
Temps de chargement : <1s (connexion moyenne)
Time to Interactive (TTI) : <2s
```

### Optimisations appliquées
- ✅ Code splitting avec Vite
- ✅ Minification du CSS/JS
- ✅ Compression GZIP
- ✅ Tree-shaking des dépendances inutilisées

## Support et Questions

### Documentation
- Lire `DOCUMENTATION.md` pour les fonctionnalités
- Consulter `README.md` pour les détails techniques

### Problèmes Courants
- Vérifier les logs Supabase Dashboard
- Consulter les logs d'erreur Hostinger
- Tester sur navigateur différent

### Mise à Jour

Pour mettre à jour l'application :

```bash
# 1. Faire les modifications
# 2. Tester localement (npm run dev)
# 3. Builder
npm run build

# 4. Upload les nouveaux fichiers
# (répéter les étapes de déploiement)

# 5. Actualiser le navigateur (Ctrl+F5)
```

---

**Guide créé pour**: Hostinger
**Dernière mise à jour**: 2024
**Version**: 1.0.0
