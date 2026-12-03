import type { Level } from '../types/curriculum';

export const upcomingLevels: Level[] = [
  {
    id: 'niveau-7',
    number: 7,
    title: 'Classer et trier',
    subtitle: 'Tris fondamentaux, rangs, ex æquo et top N',
    objective:
      'Implémenter les trois algorithmes de tri classiques, utiliser Arrays.sort et Collections.sort, gérer les rangs avec ex æquo et extraire le podium (Top 3).',
    status: 'coming_soon',
    lessons: [],
    miniProjects: [],
    plannedLessons: [
      { number: '7.1', title: 'Tri à bulles', summary: 'Comparer et échanger des voisins jusqu’à l’ordre parfait' },
      { number: '7.2', title: 'Tri par sélection', summary: 'Placer le plus petit élément au début à chaque tour' },
      { number: '7.3', title: 'Tri par insertion', summary: 'Insérer chaque valeur à sa place comme des cartes en main' },
      { number: '7.4', title: 'Arrays.sort et Collections.sort', summary: 'Trier en une ligne avec les outils standard Java' },
      { number: '7.5', title: 'Classement avec rang et ex æquo', summary: 'Attribuer 1er, 2e, 2e ex æquo, 4e correctement' },
      { number: '7.6', title: 'Top 3, meilleur et pire', summary: 'Extraire un podium sans casser la liste d’origine' },
    ],
    plannedProjects: [
      { number: '7.1', title: 'Classer 10 élèves par moyenne', summary: 'Tableau de moyennes trié et affiché proprement' },
      { number: '7.2', title: 'Classement décroissant avec ex æquo', summary: 'Gérer les égalités de notes dans le rang final' },
    ],
  },
  {
    id: 'niveau-8',
    number: 8,
    title: 'Objets simples et projets finaux',
    subtitle: 'Modéliser des élèves ou produits et réaliser les 3 grands projets',
    objective:
      'Regrouper les données dans des classes simples (attributs, constructeurs, getters), trier des listes d’objets selon plusieurs critères et réussir l’épreuve finale.',
    status: 'coming_soon',
    lessons: [],
    miniProjects: [],
    plannedLessons: [
      { number: '8.1', title: 'Classe, attributs et constructeur', summary: 'Créer un modèle Eleve ou Produit' },
      { number: '8.2', title: 'Getters et encapsulation simple', summary: 'Lire proprement les propriétés d’un objet' },
      { number: '8.3', title: 'ArrayList d’objets', summary: 'Gérer une classe entière ou un catalogue de marché' },
      { number: '8.4', title: 'Comparable et Comparator', summary: 'Tri multi-critères (par moyenne puis par nom)' },
    ],
    plannedProjects: [
      { number: '8.1', title: 'Projet 1 : Classement d’une classe', summary: 'Nom, moyenne, rang avec ex æquo et mention' },
      { number: '8.2', title: 'Projet 2 : Convertisseur universel', summary: 'Devises FCFA/EUR/USD, températures, longueurs et bases 2/10/16' },
      { number: '8.3', title: 'Projet 3 : Comparateur de produits', summary: 'Prix, note et meilleur rapport qualité/prix' },
      { number: '8.4', title: 'Épreuve finale (QCM + 3 défis)', summary: 'Validation finale du parcours Java pas à pas' },
    ],
  },
];
