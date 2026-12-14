# AYAS Digital

Site statique en HTML5, CSS et JavaScript natif. Les images WebP et le symbole SVG sont inclus. Aucun paquet à installer.

## Tester sous Ubuntu
Dans le dossier extrait contenant index.html, exécutez `python3 -m http.server 8080` et ouvrez http://localhost:8080. Arrêtez avec Ctrl+C.

## Déployer avec Vercel
1. Déposez le contenu extrait dans un dépôt GitHub avec index.html et vercel.json à la racine.
2. Sur https://vercel.com/new, importez le dépôt et sélectionnez Other pour Framework Preset.
3. Conservez la racine du dépôt comme Root Directory. La commande de compilation est vide et le dossier de sortie est le répertoire courant.
4. Cliquez sur Deploy et vérifiez la navigation et le formulaire sur l’URL fournie.

Avec Node.js et npm, vous pouvez aussi lancer `npx vercel` depuis le dossier extrait pour une prévisualisation puis `npx vercel --prod` pour publier.

## Personnalisation
Les textes se trouvent dans index.html et app.js, les styles dans style.css. Le formulaire ouvre la messagerie du visiteur avec un brouillon pour contact@ayas.digital. Aucun envoi côté serveur. Les visuels et pictogrammes sont illustratifs.
# ayas-digital
