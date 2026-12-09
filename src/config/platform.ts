import type { Language } from '../types';

type Localized = Record<Language, string>;
interface PlatformPage {
  path: string;
  label: Localized;
  summary: Localized;
  primary?: boolean;
}

export const platformPages: PlatformPage[] = [
  { path: '/features', label: { en: 'Features', fr: 'Fonctionnalités' }, summary: { en: 'Structural modeling, materials, sections and loads', fr: 'Modélisation structurelle, matériaux, sections et charges' }, primary: true },
  { path: '/gallery', label: { en: 'Gallery', fr: 'Galerie' }, summary: { en: 'TSA screenshots, examples, models and diagrams', fr: 'Captures TSA, exemples, modèles et diagrammes' }, primary: true },
  { path: '/docs', label: { en: 'Documentation', fr: 'Documentation' }, summary: { en: 'Installation, first project, structural analysis and results', fr: 'Installation, premier projet, analyse et résultats' }, primary: true },
  { path: '/support', label: { en: 'Support', fr: 'Support' }, summary: { en: 'Contact, bug reports, suggestions and troubleshooting', fr: 'Contact, bugs, suggestions et dépannage' }, primary: true },
  { path: '/downloads', label: { en: 'Download TSA', fr: 'Télécharger TSA' }, summary: { en: 'Windows installer, system requirements and version history', fr: 'Installateur Windows, configuration et historique' } },
  { path: '/analysis', label: { en: 'Finite element analysis', fr: 'Analyse par éléments finis' }, summary: { en: 'Linear static calculation with OpenSees and result inspection', fr: 'Calcul statique linéaire avec OpenSees et exploitation des résultats' } },
  { path: '/bim', label: { en: 'IFC & BIM', fr: 'IFC et BIM' }, summary: { en: 'IFC import and export scope', fr: 'Périmètre des imports et exports IFC' } },
  { path: '/about', label: { en: 'About TSA', fr: 'À propos de TSA' }, summary: { en: 'Project, technologies, and development direction', fr: 'Projet, technologies et perspectives de développement' } },
  { path: '/licensing', label: { en: 'Licensing', fr: 'Licences' }, summary: { en: 'TSA and third-party software licenses', fr: 'Licences de TSA et des composants tiers' } },
];

export const sourceRepo = 'https://github.com/ChristinotLeonnel/Tsaraloha-Structural-Analysis';
export const releaseRepo = 'https://github.com/ChristinotLeonnel/Setup-Livrable';
