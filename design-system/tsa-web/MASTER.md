# Identité visuelle de TSA Web

Le monogramme officiel TSA se détache sur une navigation graphite. L’accueil associe un décor métallique bleu à une fenêtre interactive composée de captures du logiciel. Les pages intérieures reprennent la grille des plans de travail et laissent place à des surfaces claires pour la lecture technique.

| Usage | Couleur |
| --- | --- |
| En-tête et pied de page | #090F19 |
| Texte principal | #102138 |
| Texte secondaire | #475A70 |
| Fond et cartes | #FFFFFF |
| Fonds secondaires | #F2F6FB |
| Bordures de séparation | #D4DFEB |
| Liens sur fond clair | #085487 |
| Accent clair et action principale sur fond foncé | #A1D9FF |

Outfit sert aux titres et Inter aux contenus. JetBrains Mono est réservé aux repères techniques. Les trois familles sont servies localement. Le fichier `src/styles/platform.css` pose les couleurs de rôle, les espacements communs et les règles de lecture. `src/styles/experience.css` décrit la présentation du produit, les nouveaux parcours et leurs transitions.

## Composants et comportement

- La navigation présente les capacités de TSA sous un menu natif Product ou Logiciel. Les liens vers la galerie, la documentation et l’assistance restent directs. Échap ferme le menu ouvert et rend le focus à sa commande.
- L’accueil permet de passer du modèle physique au modèle analytique et aux résultats. Chaque état montre une capture réelle identifiable, avec agrandissement, navigation au clavier et légende.
- Les pages intérieures partagent un fil d’Ariane, une introduction, des cartes et le même système de boutons. La documentation dispose d’un rail de recherche et d’une commande distincte pour ouvrir la liste des chapitres sur mobile.
- Les contrôles principaux font au moins 44 px de haut. Les états actifs combinent le fond et un repère de bordure. Les changements sur un bouton, une carte ou une capture s’animent seulement lorsque la préférence l’autorise.
- Les transitions entre documents et les effets liés au défilement reposent sur le CSS natif. Les navigateurs sans prise en charge conservent l’interface statique et les mêmes fonctions.

## Ressources et attribution

Les captures sont issues du logiciel, avec variantes à 960 et 1920 px et texte alternatif bilingue. Le schéma de charge de la galerie est pédagogique. Les commandes usuelles utilisent Lucide. Les pictogrammes techniques sélectionnés proviennent du paquet officiel Tabler Icons 3.56.0. Le sprite et sa licence MIT se trouvent sous `public/assets/icons/tabler/`. Les commandes illustrées dans la documentation utilisent aussi les pictogrammes officiels TSA. [Lucide](https://lucide.dev/license), [Tabler Icons](https://tabler.io/icons)

Le décor d’accueil a été créé avec l’outil intégré ImageGen et exporté en deux WebP, `public/images/tsa/steel-truss-hero.webp` et `public/images/tsa/steel-truss-hero-900.webp`. Il accompagne les captures réelles comme un élément décoratif.

> Use case: stylized-concept. Asset type: decorative widescreen WebP-ready background artwork for an original structural engineering software website. Create a 16:9 wide cinematic dark graphite scene. The subject is a partial abstract steel truss and rolled I-beam assembly, exaggerated macro view with realistic brushed steel grain, clearly recognizable simple triangular bracing, alternating structural diagonals, deep dark gaps, sophisticated thin electric cobalt-blue glancing light on the machined edges, minimal mist, restrained silver reflections. Keep nearly the entire left 43 percent very dark navy with very low detail for separate webpage text. Right-hand upper area and far right edge can be more luminous, bottom fades to near-black. Suspended structure receding towards a vanishing point off right, high-end engineering editorial photograph style, crisp but low key, restrained palette. The artwork will sit behind a separate real product screenshot, so do not generate any interface, building-render screenshot, text, words, numbers, logos, monograms, icons, panels, borders, or labels. Original composition.
