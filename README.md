# MERCI — Blog (GitHub Pages + Jekyll)

Site statique pour **MERCI — Ministère d’Encouragement et de Rédemption en Christ pour l’Impact**.

## Déploiement rapide
1. **Téléchargez le ZIP**, extrayez et poussez le dossier dans un dépôt GitHub public nommé `merci` (ou autre).
2. Dans **Settings > Pages**, choisissez `Deploy from a branch` → `main` → `/ (root)`.
3. Remplacez les placeholders des liens de paiement dans `_data/products.yml`.
4. Remplacez le logo: `assets/img/logo-merci.svg` par votre fichier si besoin.
5. Pour développer en local :
   ```bash
   bundle install
   bundle exec jekyll serve
   ```

## Contenu
- 7 collections : Voix du Royaume, Bible & Leadership, DevOps pour Dieu, PM du Royaume, Téléchargements utiles, Coaching & Rendez-vous, Annonces & Témoignages.
- Boutique (Shop) basée sur `_data/products.yml` avec boutons Chariow / Orange Money / MTN MoMo / Crypto.

## Licence
Usage privé par MERCI.
