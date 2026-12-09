# Audit du dépôt Tsaraloha Structural Analysis

Audit du 9 décembre 2026. La page publique du projet a été consultée et confrontée à la copie de travail voisine, au commit `9aabf13120afdd41b960fb78349754da1ee9792c`. Le rapport Graphify de cette copie correspond à ce commit. L’API GitHub non authentifiée a renvoyé HTTP 404 pour les requêtes sur la branche, les tags et les versions du dépôt source. La copie locale et l’installateur de diffusion sont donc deux preuves distinctes. [Dépôt TSA](https://github.com/ChristinotLeonnel/Tsaraloha-Structural-Analysis)

La page source indexée était disponible dans le moteur de recherche. Un accès direct anonyme a ensuite renvoyé HTTP 404, tout comme les tickets de ce dépôt. Le site garde l’adresse officielle demandée et dirige les nouveaux signalements vers le dépôt de diffusion accessible. [Tickets de diffusion](https://github.com/ChristinotLeonnel/Setup-Livrable/issues)

## Dossiers et vérifications

| Périmètre | Éléments examinés | Formulation retenue |
| --- | --- | --- |
| Architecture | `CMakeLists.txt`, `CMakePresets.json`, `src/`, `Extensions/TSALib/`, `tests/`, `docs/`, `examples/`, `packaging/` | Application de bureau C++20 et Qt 6. OpenCASCADE pour la géométrie et l’affichage. OpenSees pour le calcul lorsque le composant est disponible. |
| Modélisation | `src/Grid/CartesianGrid.cpp`, `src/Coordinate/WorkPlaneManager.cpp`, README, modèles d’exemple | Vues 2D et 3D, grilles, niveaux, plans de travail, poutres, poteaux, dalles, voiles, sections, matériaux, charges et appuis. La présence d’un objet dans la vue physique ne garantit pas sa participation directe au modèle de calcul. |
| Analyse | `src/Analysis/Engine/AnalysisManager.cpp`, `docs/ANALYSIS_ENGINES.md`, README du commit local | Mettre en avant la statique linéaire, commune aux sources. La copie de travail documente également une analyse modale avec OpenSees. La présenter à part du paquet publié. La non-linéarité et les analyses dynamiques transitoires ne sont pas annoncées comme disponibles. |
| Résultats | Graphify, vues de résultats, captures et exemples du site | Présenter les déplacements, réactions, efforts internes et diagrammes pour les résultats calculés. Les captures montrent des modèles de démonstration. |
| Formats | `src/BIM/IFC/IfcImporter.h`, `IfcOpenShellImport.h`, `IfcExporter.h`, `IfcStepWriter.h` | Le code audité comporte une lecture IFC2X3, IFC4 et IFC4X3, avec une passe physique dépendante d’IfcOpenShell. L’export écrit IFC4X3_ADD2. Décrire le périmètre par opération et ne pas généraliser à un aller-retour sans pertes. |
| Médias | `src/config/screenshots.ts`, `src/config/showcase.ts`, `public/images/tsa/screenshots/` | Réutiliser les captures WebP du logiciel, leurs variantes 960 et 1920 px, les projets et notes associés. Les visuels pédagogiques restent identifiés comme des exemples. |
| Distribution | `packaging/`, README, données du site, dépôt Setup-Livrable | Windows 10/11 x64 documenté. L’URL de l’installateur TSA 0.1.0 a répondu HTTP 200 après redirection. Les tags locaux incluent `v0.1.0` et `v0.2.0-dynamique`. Un tag source ne constitue pas un binaire publié. |
| Préconisations matérielles | README, documentation de livraison | Windows x64 et pilote OpenGL compatible documentés. Aucun seuil de RAM, CPU ou GPU mesuré n’a été établi durant cet audit. |

Le README public indexé, le README local et les anciennes notes de distribution ne décrivent pas le même périmètre d’analyse ni les mêmes formats. Le site présente les capacités confirmées en commun, identifie la documentation du code de développement et laisse les notes historiques à la version concernée. Aucune certification réglementaire, mesure de performance du solveur ou validation d’un projet réel ne découle de cet audit.

L’API de diffusion renvoie un fichier de 138 854 695 octets. L’empreinte de l’API correspond à SHA256SUMS.txt et au catalogue du site. Le transfert local intégral a expiré à 19 308 992 octets. Le binaire n’a pas été exécuté.

[Distribution TSA 0.1.0](https://github.com/ChristinotLeonnel/Setup-Livrable/releases/tag/tsa-v0.1.0) · [Installateur Windows x64](https://github.com/ChristinotLeonnel/Setup-Livrable/releases/download/tsa-v0.1.0/TSA-0.1.0-windows-x64-setup.exe)
