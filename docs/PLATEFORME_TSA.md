# Architecture, développement et déploiement de TSA Web

## Construction et architecture

React, TypeScript et Vite réutilisent le catalogue de documentation, les composants et les contenus du site. Tailwind fournit les utilitaires existants. Les nouvelles règles visuelles et la mise en page résident dans src/styles/platform.css.

Le build vérifie les articles et le registre d’aide TSA lorsqu’il est présent, compile le client, compile une entrée de rendu serveur et produit un HTML complet par route. Le navigateur hydrate ce HTML. Les modules de documentation et de recherche sont chargés à la demande. Aucun serveur Node ni appel API côté navigateur n’est nécessaire pour servir dist/.

Les pages principales et les articles existent en anglais à la racine et en français sous /fr/. L’aide embarquée peut continuer à ouvrir les chemins existants avec les paramètres lang et v. Le sélecteur de langue conserve la destination et sa section. Les anciennes rubriques Prix, Co-engineering et Feuille de route conservent des adresses de compatibilité qui renvoient sémantiquement aux fonctions ou à la présentation du projet. La page des téléchargements concentre les notes et l’historique.

Le pré-rendu génère les titres, descriptions, URL canoniques, liens hreflang réciproques, Open Graph, données structurées SoftwareApplication sur l’accueil, robots.txt et sitemap.xml. Les alias et la page 404 sont exclus du sitemap.

## Éditer le contenu

Pour maintenir une paire d’articles, modifier les fichiers correspondants dans src/content/docs/en et src/content/docs/fr. Conserver le chemin, le statut et les identifiants helpIds communs. Les identifiants pointent vers l’aide de l’application indépendamment de la langue affichée. Pour contrôler le site contre une révision figée de TSA, fournir le chemin d’une copie de HelpTopics.cpp via TSA_HELP_TOPICS.

Ajouter une capture dans public/images/tsa/screenshots, à 960 et 1920 px, puis renseigner les textes alternatifs et légendes des deux langues dans src/config/screenshots.ts. Les modèles TSA et notes PDF associés se trouvent sous public/examples et public/notes.

Le catalogue local est construit à partir de Setup-Livrable. La commande npm run fetch:releases -- --strict recoupe les noms des fichiers, les étiquettes et les empreintes publiées. Lorsqu’une publication est validée par GitHub, elle prime sur l’instantané de secours. Le téléchargement passe directement par le fichier de version. Le formulaire de support prépare un brouillon de ticket sans serveur. La connexion et la publication éventuelle ont lieu dans GitHub sur décision du visiteur.

## Préparer un déploiement GitHub Pages

1. Régler siteUrl et basePath dans src/config/deployment.json. La configuration fournie cible le projet /Tsaraloha-Web/. Pour un autre hébergement, renseigner TSA_SITE_URL et VITE_BASE_PATH ou modifier la configuration selon le guide Vite.
2. Exécuter npm ci et npm run fetch:releases -- --strict, puis lancer npm run build. Sur un poste local, fixer VITE_BASE_PATH à /Tsaraloha-Web/ pour reproduire le chemin de production.
3. Servir dist/ et vérifier l’accueil, /fr/, un article profond, le manifeste, les médias, sitemap.xml et le fichier 404.html.
4. Après autorisation explicite de publication, sélectionner GitHub Actions comme source dans Settings → Pages et lancer manuellement le workflow Deploy TSA Web to GitHub Pages sur la branche approuvée. Le workflow produit l’artefact et le déploie. [Déploiement statique Vite](https://vite.dev/guide/static-deploy.html)

Pour un domaine dédié à la racine, utiliser basePath "/" et le domaine HTTPS comme siteUrl. Après publication et validation du domaine, soumettre le sitemap dans Search Console. [Variantes linguistiques et indexation](https://developers.google.com/search/docs/specialty/international/localized-versions)
