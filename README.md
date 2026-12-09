# Tsaraloha Structural Analysis Web

Site officiel de TSA. L’anglais est servi à la racine et le français sous /fr/. Le site présente le logiciel, sa documentation, des captures réelles et les versions Windows publiées.

## Développement local

Utiliser Node.js 22.12 ou supérieur et npm. Sous PowerShell, employer npm.cmd si les scripts PowerShell sont désactivés.

    npm ci
    npm run dev

## Compiler et vérifier

    npm run build
    npm run preview -- --host 127.0.0.1 --port 4179
    npm run test:docs
    npm run test:releases
    npm run lint
    npm run audit:visual -- --base http://127.0.0.1:4179 --out audit-out/platform

Le dossier dist/ est le livrable statique. Le répertoire dist-ssr/ contient uniquement les modules de rendu utilisés pendant la compilation. Le script d’audit détecte Chrome ou Edge et peut recevoir CHROME_PATH pour un autre Chromium.

Pour contrôler les règles WCAG dans le navigateur, fournir le chemin d’un fichier axe.min.js à l’option --axe. Les options --pages et --sizes sélectionnent les adresses et les largeurs d’écran à vérifier.

## Dossiers de travail

- src/pages/ et src/components/ contiennent le portail et ses interactions.
- src/content/docs/en/ et src/content/docs/fr/ contiennent les articles Markdown. Conserver les chemins et helpIds utilisés par l’aide contextuelle de l’application.
- src/config/screenshots.ts et src/config/showcase.ts décrivent la provenance, les légendes et les ressources de démonstration.
- src/config/deployment.json contient l’URL canonique de publication et la base GitHub Pages.
- src/generated/releases.json est le catalogue versionné utilisé par la construction locale. Exécuter npm run fetch:releases -- --strict pour le rafraîchir avec l’API et les manifestes d’empreintes GitHub.

## Livrables

- [Recherche concurrentielle](docs/RECHERCHE_CONCURRENTIELLE.md)
- [Audit du dépôt TSA](docs/AUDIT_DEPOT_TSA.md)
- [Architecture, maintenance et déploiement](docs/PLATEFORME_TSA.md)
- [Identité visuelle](design-system/tsa-web/MASTER.md)
- [Résultats des tests et travaux restant à réaliser](docs/AUDIT_SITE.md)
