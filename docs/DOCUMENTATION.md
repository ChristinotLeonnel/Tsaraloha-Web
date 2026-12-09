# Documentation de TSA : rédaction, aide contextuelle et publication

Ce guide s'adresse à quiconque ajoute ou modifie une page de la documentation de TSA sur ce site.

## 1. Où se trouvent les pages

Chaque page est un fichier Markdown :

```text
src/content/docs/<langue>/<catégorie>/<page>.md
```

| Élément | Valeurs |
| :--- | :--- |
| Langue | `fr` (référence, obligatoire) ou `en` (facultatif) |
| Catégorie | `getting-started`, `modeling`, `loading`, `mesh`, `analysis`, `results`, `bim`, `troubleshooting` |
| Page | minuscules et tirets ; `index` pour la page d'accueil de la catégorie |

L'adresse publique suit l'emplacement : `fr/loading/distributed-loads.md` devient `/docs/loading/distributed-loads`.
Ne renommez pas une page publiée : son adresse est utilisée par TSA et par les moteurs de recherche.

Les titres et l'ordre des catégories sont définis dans `src/docs/categories.ts`.

## 2. En-tête d'une page

```markdown
---
title: Charges réparties
description: Appliquer une charge linéique uniforme sur toute la barre ou sur une partie.
order: 4
status: available
version: 0.1.0
updated: 2026-10-10
keywords: [charge répartie, charge uniforme, udl, distributed load]
helpIds: [loading.distributed]
---
```

| Champ | Rôle |
| :--- | :--- |
| `title`, `description` | Titre et résumé, repris par la recherche et le référencement |
| `order` | Position dans la catégorie |
| `status` | `available` (disponible), `experimental` ou `planned` (prévu) |
| `version` | Version de TSA décrite |
| `updated` | Date de mise à jour, format AAAA-MM-JJ |
| `keywords` | Termes de recherche supplémentaires, séparés par des virgules (sans virgule dans un terme) |
| `helpIds` | Identifiants d'aide de TSA qui ouvrent cette page |

## 3. Syntaxe disponible

- Intertitres `##` et `###` : ils alimentent le sommaire de la page. Le titre `#` est inutile.
- Listes, tableaux, code en ligne, blocs de code, gras, italique.
- Encadrés : `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`, `> [!IMPORTANT]` sur la première ligne de la citation.
- Liens internes absolus (`/docs/modeling/nodes`) ou externes en HTTPS. Les autres liens sont refusés.

Aucun HTML n'est interprété : le contenu est rendu en éléments React.

## 4. Règles de contenu

- Ne décrire que ce que TSA fait réellement, et indiquer l'état de chaque fonction.
- Ne pas inventer de lien de téléchargement, de prix ou de licence.
- Pas de traduction automatique non relue : sans page `en`, le site affiche la page française avec un avis.

## 5. Aide contextuelle de TSA

Les boutons Aide de TSA ouvrent une page par un identifiant stable, par exemple `loading.distributed`.

1. La table des identifiants est dans le dépôt TSA : `src/Help/HelpTopics.cpp`.
2. La page cible déclare le même identifiant dans `helpIds`.
3. L'adresse de base est `kDocsBaseUrl` dans `product/ProductIdentity.h` de TSA. Elle doit être identique à `siteUrl` dans `src/config/deployment.json`.

TSA n'envoie que la langue (`?lang=fr`) et sa version (`&v=0.1.0`). Un identifiant inconnu ouvre `/docs`.

Pour ajouter un identifiant : ajouter la ligne dans `HelpTopics.cpp`, ajouter l'identifiant dans `helpIds`,
puis lancer `npm run check:docs` avec le dépôt TSA placé à côté de ce dépôt (`../TSA`).

## 6. Vérifier

```bash
npm run check:docs   # en-têtes, pages vides, liens internes, identifiants d'aide (et registre de TSA s'il est présent)
npm run build        # vérification, compilation, une page HTML par route, sitemap.xml
npm run test:docs    # catalogue, recherche, sûreté du rendu, pages de route
npm run preview      # aperçu local
```

Pour un aperçu identique à GitHub Pages, construire avec la base du dépôt :

```bash
VITE_BASE_PATH=/Tsaraloha-Web/ npm run build
VITE_BASE_PATH=/Tsaraloha-Web/ npm run preview
```

Sous Git Bash, préfixer ces commandes par `MSYS_NO_PATHCONV=1`.

Audit visuel du site construit dans Chrome ou Edge aux largeurs 1920, 1366, 768 et 390 px.
Il vérifie notamment la console, les images, les liens internes, la recherche, les formulaires et le clavier.

```bash
npm run build && npx vite preview --port 4179   # dans un terminal
npm run audit:visual                            # dans un autre ; --theme light pour le thème clair
```

Les captures et `report.json` sont écrits dans `audit-out/` (ignoré par Git).

## 7. Publier

1. Sélectionner GitHub Actions comme source dans les réglages Pages du dépôt.
2. Après autorisation de publication, lancer manuellement le workflow `.github/workflows/deploy.yml` sur la branche approuvée.
3. Vérifier quelques adresses directes dans les deux langues, par exemple `/docs/loading/distributed-loads/` et sa variante sous `/fr/`.

Une construction échoue si `check:docs` trouve une erreur : aucune page cassée n'est publiée.

La documentation du moteur Fem3D n'est pas construite ici : elle est publiée par le dépôt `TSA-3D-FEM-Engine`
(`https://christinotleonnel.github.io/TSA-3D-FEM-Engine/`, procédure dans son `docs/developer/DEVELOPER_GUIDE.md`
§8) et la page `analysis/engines` y renvoie. L'ancienne copie `/fem3d/` (2026-10-19) redirige vers ce site, page
par page (`public/fem3d/index.html`, `public/404.html`).

## 8. Ressources graphiques et captures du logiciel

- **Logo et icônes** : copiés depuis le dépôt du logiciel (`../TSA/resources/icons`, ceux qu'utilise l'application)
  par `npm run sync:tsa-assets` (variable `TSA_ROOT` si le dépôt est ailleurs). Ne pas modifier les copies du site :
  modifier la ressource dans TSA puis relancer la synchronisation. Correspondance des icônes et usage réel dans
  l'application : `src/config/tsaIcons.ts`.
- **Captures** : `public/images/tsa/screenshots/<id>.webp` (1920 px) et `<id>-960.webp`, légendes et textes
  alternatifs dans `src/config/screenshots.ts`. Elles proviennent de l'application exécutée :
  1. `TSA_DEMO_DIR=<TSA>/examples TSA_TestSuite --suite=demo` (dépôt TSA) écrit les trois projets ;
  2. `tools/ui_tests/demo_screenshots.ps1 -OutDir <dossier>` (dépôt TSA) ouvre chaque projet dans TSA et capture
     les vues ;
  3. conversion en WebP (redimensionnement seul, aucune retouche) puis copie des projets dans `public/examples/`.
