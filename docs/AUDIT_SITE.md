# Audit de livraison et travaux restants

Audit du 9 décembre 2026 sur une compilation reproduisant la base GitHub Pages /Tsaraloha-Web/.

| Vérification | Résultat |
| --- | --- |
| Construction et référencement | 152 pages HTML rendues, dont 142 URL distinctes dans le sitemap. Métadonnées, Open Graph, canonical et langues alternatives construits par route. Aucun lien ou actif local référencé manquant dans les pages générées. |
| Documentation | 120 articles, 60 par langue. Le registre du commit TSA audité compte 34 destinations, dont l’accueil de l’aide. Les 33 identifiants d’article sont contrôlés. La suite de documentation rapporte 47 contrôles réussis. |
| Catalogue de versions | La suite simulant l’API GitHub valide le tri, les canaux, les fichiers acceptés, l’empreinte et le comportement hors ligne. Le catalogue réel contient une publication TSA stable. |
| Tests réels dans Chromium | 24 adresses sur quatre largeurs, 1920, 1366, 768 et 390 px. Les contrôles n’ont remonté aucune erreur console ou réseau inattendue, image cassée, commande sans nom, débordement horizontal ou lien interne inconnu. |
| Interactions | Menu mobile, focus clavier, recherche globale et documentaire, changement de langue avec paramètres conservés, aperçu des étapes, filtres et visionneuse, validation du formulaire et préparation du brouillon, lien du binaire et historique de version. |
| Accessibilité | Parcours Tab et Échap, focus visible, fermeture des dialogues avec retour du focus, noms des commandes et présence des alternatives d’images. Après correction du contraste documentaire et du nom accessible du sélecteur de langue, axe-core ne signale plus de violation dans les 32 contrôles WCAG à 1366 et 390 px. |
| Performance locale | Sur l’audit de 96 chargements en boucle locale, LCP maximal observé de 676 ms et CLS cumulé maximal de 0,0102. Page principale de 20,7 ko avant compression et image du héros 960 px de 50,1 ko. Client initial d’environ 101 ko gzip et CSS d’environ 20 ko gzip après la mise à jour de Vite. Les mesures de terrain et l’INP restent à observer sur un site publié. |
| Sécurité | Tests du rendu Markdown et des URL, catalogue contrôlé par SHA-256 et aucune vulnérabilité signalée par npm audit après passage de Vite 8.3.2 à 8.3.3. Le lint signale des avertissements de conventions React et de scripts, sans erreur. |
| Installateur TSA 0.1.0 | L’URL de l’installateur Windows x64 répond HTTP 200. La taille API est 138 854 695 octets. L’empreinte de l’API, du fichier SHA256SUMS.txt et du catalogue concorde. Le transfert local complet a expiré. |
| Publication et support | Le dépôt de diffusion et ses tickets sont accessibles. Un visiteur peut préparer un brouillon public et ouvrir GitHub après validation du formulaire. Aucun ticket n’a été envoyé lors des tests. |

Les résultats détaillés et les captures figurent dans audit-out/platform-final/ pour l’audit responsive, audit-out/vite-833/ pour la régression après mise à jour de Vite et audit-out/axe/ pour la validation d’accessibilité de la dernière compilation. Le dossier dist/ contient l’artefact déployable. Après autorisation, le déclenchement manuel du workflow GitHub Pages est décrit dans le [guide de déploiement](PLATEFORME_TSA.md).

## Travaux restant à réaliser

- **Distribution TSA.** Tester l’installation et le lancement sur une machine Windows propre à partir d’un binaire téléchargé intégralement. Publier des prérequis CPU, RAM et GPU après mesures reproductibles.
- **Versions et BIM.** Documenter chaque nouvelle version à partir de son manifeste. Compléter une matrice de compatibilité IFC selon les outils et révisions réellement testés.
- **Médias.** Ajouter une capture TSA de la vue Charges lorsque le projet en fournit une. La galerie présente actuellement un schéma de charge et des captures réelles de modèles et de résultats.
- **Support.** Définir un canal privé et une destination de formulaire si le projet souhaite recevoir des demandes confidentielles en dehors des tickets publics.
- **Accès au code source.** Vérifier les permissions publiques du dépôt source officiel. Son accès anonyme renvoyait HTTP 404 pendant le contrôle direct, tandis que le dépôt de distribution répondait.
- **Après publication.** Relever les Core Web Vitals de terrain, suivre l’indexation dans Search Console et approfondir la couverture avec un lecteur d’écran.
