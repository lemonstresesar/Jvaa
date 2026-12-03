import type { Level } from '../types/curriculum';

export const level5: Level = {
  id: 'niveau-5',
  number: 5,
  title: 'Tableaux et ArrayList',
  subtitle: 'Stocker, parcourir et rechercher des collections de données',
  objective:
    'Manipuler des tableaux de taille fixe et des ArrayList dynamiques pour parcourir, inverser, rechercher et analyser des listes de notes ou de noms.',
  status: 'available',
  lessons: [
    {
      id: '5.1',
      number: '5.1',
      title: 'Tableaux (int[], double[], String[])',
      mainConcept: 'Créer un tableau, accéder aux cases par leur indice à partir de 0 et lire .length',
      why: 'Jusqu’ici, une variable ne gardait qu’une seule valeur à la fois (la nouvelle écrasait l’ancienne) ; un tableau te permet de conserver en mémoire les 30 notes d’une classe pour pouvoir ensuite les comparer ou les trier.',
      explanation: [
        {
          kind: 'definition',
          term: 'Tableau (array)',
          definition:
            'Une suite de cases mémoire numérotées, toutes du même type (`int[]`, `double[]`, `String[]`), dont la taille est fixée au moment de la création.',
        },
        {
          kind: 'definition',
          term: 'Indice (index)',
          definition:
            'Le numéro d’une case dans le tableau. En Java, la toute première case porte TOUJOURS l’indice `0`, et la dernière case d’un tableau de taille `n` porte l’indice `n - 1`.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que dans `int[] prix = {1000, 2500, 500};`, il y a 3 cases : `prix[0]` vaut `1000`, `prix[1]` vaut `2500`, et `prix[2]` vaut `500` — il n’existe PAS de `prix[3]` !',
        },
        {
          kind: 'definition',
          term: 'Propriété .length',
          definition:
            'Le nombre total de cases d’un tableau (`prix.length` vaut `3`). Note bien qu’il n’y a PAS de parenthèses après `.length` sur un tableau.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que si tu demandes `prix[prix.length]` (ici `prix[3]`), le programme plante immédiatement avec une erreur `ArrayIndexOutOfBoundsException` : le dernier indice valide est toujours `prix.length - 1`.',
        },
        {
          kind: 'comparison_table',
          headers: ['Action', 'Syntaxe Java', 'Effet'],
          rows: [
            ['Créer un tableau vide de 5 cases', 'double[] notes = new double[5];', '5 cases initialisées à 0.0'],
            ['Créer avec valeurs connues', 'int[] billets = {500, 1000, 2000};', 'Tableau de taille 3'],
            ['Lire une case', 'billets[0]', 'Renvoie 500'],
            ['Modifier une case', 'billets[1] = 1500;', 'Remplace 1000 par 1500'],
            ['Connaître la taille', 'billets.length', 'Renvoie 3'],
          ],
        },
      ],
      codeExample: {
        title: 'Stocker et modifier les prix de 4 produits du marché',
        filename: 'TableauMarche.java',
        language: 'java',
        code: `public class TableauMarche {
    public static void main(String[] args) {
        String[] produits = {"Plantain", "Manioc", "Tomates", "Huile"};
        int[] prix = new int[4];

        prix[0] = 2000;
        prix[1] = 1500;
        prix[2] = 1000;
        prix[3] = 3500;

        // Modification du prix des tomates (indice 2)
        prix[2] = 1200;

        System.out.println("Nombre de produits : " + produits.length);
        System.out.println("Premier : " + produits[0] + " = " + prix[0] + " FCFA");
        System.out.println("Dernier : " + produits[produits.length - 1] + " = " + prix[prix.length - 1] + " FCFA");
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 3 : String[] produits = {"Plantain", ...};',
            explanation:
              'Crée un tableau de 4 textes directement rempli (indices 0, 1, 2, 3).',
          },
          {
            lines: 'Ligne 4 : int[] prix = new int[4];',
            explanation:
              'Réserve 4 cases d’entiers vides (qui valent 0 par défaut avant qu’on les remplisse).',
          },
          {
            lines: 'Lignes 6 à 12 : prix[0] = 2000; ... prix[2] = 1200;',
            explanation:
              'Remplit chaque case puis met à jour la 3e case (indice 2).',
          },
          {
            lines: 'Ligne 16 : produits[produits.length - 1]',
            explanation:
              'Accède sans erreur à la dernière case (indice 4 - 1 = 3, soit "Huile").',
          },
        ],
      },
      exercises: [
        {
          id: '5.1-ex1',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `public class Indice {
    public static void main(String[] args) {
        int[] frais = {100, 200, 500, 1000};
        System.out.println(frais[1]);
        System.out.println(frais.length);
    }
}`,
          acceptedOutputs: ['200\n4'],
          hint1: 'N’oublie pas : le premier élément est à l’indice `0`, pas `1` !',
          hint2: '`frais[0]` est `100`, donc `frais[1]` est `200`, et il y a 4 cases au total.',
          explanation:
            '`frais[1]` désigne la 2e case (`200`), et `frais.length` donne le nombre total de cases (`4`).',
          lessonRef: 'Leçon 5.1 · Définition Indice et premier « C’est-à-dire »',
        },
        {
          id: '5.1-ex2',
          type: 'find_error',
          prompt: 'Ce code plante à l’exécution (`ArrayIndexOutOfBoundsException`). Trouve la ligne fautive et sa correction :',
          lines: [
            'public class Dernier {',
            '    public static void main(String[] args) {',
            '        double[] notes = {12.5, 14.0, 16.0};',
            '        System.out.println(notes[3]);',
            '    }',
            '}',
          ],
          errorLineIndex: 3,
          fixOptions: [
            '        System.out.println(notes[2]);',
            '        System.out.println(notes[3.0]);',
            '        System.out.println(notes.length);',
          ],
          correctFixIndex: 0,
          hint1: 'Le tableau `notes` contient 3 éléments : quels sont leurs indices ?',
          hint2: 'Les indices vont de `0` à `length - 1`, soit `0, 1, 2`.',
          explanation:
            'Un tableau de taille 3 n’a pas d’indice 3 : le dernier élément est `notes[2]`.',
          lessonRef: 'Leçon 5.1 · Deuxième « C’est-à-dire »',
        },
        {
          id: '5.1-ex3',
          type: 'fill_blank',
          prompt: 'Déclare un tableau de `6` nombres entiers nommé `scores` :',
          template: '___1___[] scores = ___2___ int[6];',
          blanks: [
            { id: '1', accepted: ['int'], placeholder: 'type' },
            { id: '2', accepted: ['new'], placeholder: 'mot-clé' },
          ],
          hint1: 'Le type d’entier est `int`.',
          hint2: 'Pour allouer un nouveau tableau vide en mémoire, on utilise `new`.',
          explanation: 'On écrit `int[] scores = new int[6];`.',
          lessonRef: 'Leçon 5.1 · Tableau récapitulatif',
        },
        {
          id: '5.1-ex4',
          type: 'qcm',
          prompt: 'Pour un tableau `double[] t = new double[10];`, comment accèdes-tu toujours à sa DERNIÈRE case ?',
          options: ['t[10]', 't[t.length - 1]', 't[t.length()]'],
          correctIndex: 1,
          hint1: 'Les indices démarrent à 0 et `.length` n’a pas de parenthèses.',
          hint2: 'Si la taille est 10, la dernière case est la 9, soit `t.length - 1`.',
          explanation:
            'La dernière case d’un tableau `t` se trouve toujours à l’indice `t.length - 1`.',
          lessonRef: 'Leçon 5.1 · Deuxième « C’est-à-dire » et TableauMarche.java',
        },
        {
          id: '5.1-ex5',
          type: 'predict_output',
          prompt: 'Qu’affiche ce code ?',
          code: `public class Modif {
    public static void main(String[] args) {
        int[] a = {10, 20, 30};
        a[0] = a[1] + a[2];
        System.out.println(a[0]);
    }
}`,
          acceptedOutputs: ['50'],
          hint1: '`a[1]` vaut 20 et `a[2]` vaut 30.',
          hint2: 'Leur somme (50) est rangée dans `a[0]`, écrasant 10.',
          explanation:
            '`a[0]` reçoit `20 + 30 = 50`, donc `50` est affiché.',
          lessonRef: 'Leçon 5.1 · Tableau récapitulatif',
        },
        {
          id: '5.1-ex6',
          type: 'qcm',
          prompt: 'Peut-on mélanger des `int` et des `String` dans un même tableau `int[]` en Java ?',
          options: [
            'Oui, chaque case peut avoir un type différent.',
            'Non, toutes les cases d’un tableau doivent obligatoirement être du même type.',
            'Oui, si le tableau a moins de 5 cases.',
          ],
          correctIndex: 1,
          hint1: 'Relis la définition d’un tableau.',
          hint2: 'Un tableau `int[]` ne peut contenir que des entiers.',
          explanation:
            'En Java, un tableau est homogène : toutes ses cases partagent le même type déclaré.',
          lessonRef: 'Leçon 5.1 · Définition Tableau (array)',
        },
      ],
    },
    {
      id: '5.2',
      number: '5.2',
      title: 'Parcours, somme, min et max d’un tableau',
      mainConcept: 'Parcourir un tableau de 0 à length - 1 avec for (ou for-each) pour calculer somme, min et max',
      why: 'Maintenant que tes notes ou prix sont rangés dans un tableau, tu peux parcourir ce tableau plusieurs fois pour calculer la moyenne, puis compter combien d’élèves sont au-dessus de la moyenne !',
      explanation: [
        {
          kind: 'definition',
          term: 'Parcours de tableau',
          definition:
            'Lire toutes les cases d’un tableau une par une du début (`i = 0`) jusqu’à la fin (`i < tableau.length`) à l’aide d’une boucle `for`.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire qu’on écrit presque toujours `for (int i = 0; i < notes.length; i++)` avec `<` strict (et JAMAIS `<=`), pour s’arrêter juste à `notes.length - 1`.',
        },
        {
          kind: 'definition',
          term: 'Boucle for-each (for améliorée)',
          definition:
            'Une écriture raccourcie (`for (double n : notes)`) qui lit directement chaque valeur du tableau sans avoir besoin de manipuler l’indice `i`.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que tu utilises `for (double n : notes)` quand tu veux seulement LIRE les valeurs (pour la somme, le min ou le max), mais tu gardes `for (int i = 0; ...)` quand tu as besoin du numéro de case `i` ou que tu veux modifier les cases.',
        },
      ],
      codeExample: {
        title: 'Calculer somme, moyenne, min et max d’un tableau de notes',
        filename: 'AnalyseTableau.java',
        language: 'java',
        code: `import java.util.Locale;

public class AnalyseTableau {
    public static void main(String[] args) {
        double[] notes = {11.5, 16.0, 9.0, 14.5, 13.0};

        double somme = 0.0;
        double min = notes[0]; // On part toujours de la case 0 !
        double max = notes[0];

        for (int i = 0; i < notes.length; i++) {
            somme += notes[i];
            if (notes[i] < min) min = notes[i];
            if (notes[i] > max) max = notes[i];
        }

        double moyenne = somme / notes.length;

        // Deuxième parcours avec for-each : compter ceux >= moyenne
        int auDessus = 0;
        for (double n : notes) {
            if (n >= moyenne) {
                auDessus++;
            }
        }

        System.out.printf(Locale.US, "Moyenne : %.2f | Min : %.2f | Max : %.2f%n", moyenne, min, max);
        System.out.println("Au-dessus de la moyenne : " + auDessus);
    }
}`,
        lineByLine: [
          {
            lines: 'Lignes 8 et 9 : min = notes[0]; max = notes[0];',
            explanation:
              'Initialise min et max avec la toute première case du tableau (indice 0).',
          },
          {
            lines: 'Ligne 11 : for (int i = 0; i < notes.length; i++)',
            explanation:
              'Parcourt les indices 0, 1, 2, 3, 4 sans jamais déborder.',
          },
          {
            lines: 'Ligne 17 : double moyenne = somme / notes.length;',
            explanation:
              'Divise la somme par le nombre d’éléments donné automatiquement par .length.',
          },
          {
            lines: 'Ligne 21 : for (double n : notes)',
            explanation:
              'À chaque tour, n prend successivement la valeur de chaque note du tableau.',
          },
        ],
      },
      exercises: [
        {
          id: '5.2-ex1',
          type: 'find_error',
          prompt: 'Ce parcours provoque un plantage `ArrayIndexOutOfBoundsException` à la fin ! Repère la ligne fautive et corrige-la :',
          lines: [
            'public class SommeTab {',
            '    public static void main(String[] args) {',
            '        int[] prix = {500, 1000, 1500};',
            '        int total = 0;',
            '        for (int i = 0; i <= prix.length; i++) {',
            '            total += prix[i];',
            '        }',
            '        System.out.println(total);',
            '    }',
            '}',
          ],
          errorLineIndex: 4,
          fixOptions: [
            '        for (int i = 0; i < prix.length; i++) {',
            '        for (int i = 1; i <= prix.length; i++) {',
            '        for (int i = 0; i < prix.length - 1; i++) {',
          ],
          correctFixIndex: 0,
          hint1: 'Regarde la condition d’arrêt du `for` à la ligne 5.',
          hint2: 'Avec `<= prix.length`, `i` atteint `3` alors que les cases sont `0, 1, 2`. Il faut `<` strict.',
          explanation:
            'On utilise toujours `i < prix.length` (strictement inférieur) pour éviter d’accéder à `prix[3]`.',
          lessonRef: 'Leçon 5.2 · Premier « C’est-à-dire »',
        },
        {
          id: '5.2-ex2',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `public class ParcoursSimple {
    public static void main(String[] args) {
        int[] t = {4, 7, 2, 9};
        int max = t[0];
        for (int val : t) {
            if (val > max) {
                max = val;
            }
        }
        System.out.println(max);
    }
}`,
          acceptedOutputs: ['9'],
          hint1: 'La boucle `for-each` lit 4, 7, 2 puis 9.',
          hint2: '`max` passe de 4 à 7, ignore 2, puis passe à 9.',
          explanation:
            'La plus grande valeur du tableau est `9`.',
          lessonRef: 'Leçon 5.2 · Définition Boucle for-each',
        },
        {
          id: '5.2-ex3',
          type: 'fill_blank',
          prompt: 'Complète cette boucle `for-each` pour additionner tous les montants du tableau `int[] ventes` :',
          template: 'int somme = 0;\nfor (___1___ v ___2___ ventes) {\n    somme += v;\n}',
          blanks: [
            { id: '1', accepted: ['int'], placeholder: 'type' },
            { id: '2', accepted: [':'], placeholder: 'séparateur' },
          ],
          hint1: 'Le tableau contient des `int`.',
          hint2: 'Dans une boucle `for-each`, on sépare la variable du tableau par deux-points `:`.',
          explanation:
            'La syntaxe `for-each` est `for (int v : ventes)`.',
          lessonRef: 'Leçon 5.2 · Définition Boucle for-each',
        },
        {
          id: '5.2-ex4',
          type: 'qcm',
          prompt: 'Dans quel cas dois-tu préférer `for (int i = 0; i < t.length; i++)` plutôt que `for (int v : t)` ?',
          options: [
            'Quand tu as besoin de l’indice `i` (par exemple afficher le rang ou modifier `t[i]`).',
            'Quand tu veux juste faire la somme des cases.',
            'Quand le tableau contient moins de 3 cases.',
          ],
          correctIndex: 0,
          hint1: 'Relis le deuxième « C’est-à-dire » de la leçon.',
          hint2: 'Dans `for (int v : t)`, `v` est une copie de la valeur : changer `v` ne modifie pas `t[i]`, et tu ne connais pas `i`.',
          explanation:
            'On garde la boucle `for` classique avec indice `i` dès qu’on modifie le tableau ou qu’on a besoin de la position `i`.',
          lessonRef: 'Leçon 5.2 · Deuxième « C’est-à-dire »',
        },
        {
          id: '5.2-ex5',
          type: 'predict_output',
          prompt: 'Qu’affiche ce code ?',
          code: `public class DoubleParcours {
    public static void main(String[] args) {
        int[] notes = {8, 12, 15, 5};
        int c = 0;
        for (int n : notes) {
            if (n >= 10) c++;
        }
        System.out.println(c);
    }
}`,
          acceptedOutputs: ['2'],
          hint1: 'Compte combien de valeurs du tableau sont `>= 10`.',
          hint2: 'Seules 12 et 15 sont `>= 10`.',
          explanation:
            'Il y a `2` notes supérieures ou égales à 10 (12 et 15).',
          lessonRef: 'Leçon 5.2 · Exemple AnalyseTableau.java',
        },
        {
          id: '5.2-ex6',
          type: 'order_lines',
          prompt: 'Remets ces 4 lignes dans l’ordre pour trouver le minimum d’un tableau `int[] prix` non vide :',
          lines: [
            'for (int i = 1; i < prix.length; i++) {',
            '    if (prix[i] < min) min = prix[i];',
            'int min = prix[0];',
            '}',
          ],
          correctOrder: [2, 0, 1, 3],
          hint1: 'Commence toujours par initialiser `min` avec `prix[0]`.',
          hint2: 'Puis boucle à partir de `i = 1`, compare `prix[i] < min`, et referme `}`.',
          explanation:
            'On initialise `min = prix[0]`, puis on compare toutes les cases suivantes de `1` à `prix.length - 1`.',
          lessonRef: 'Leçon 5.2 · Exemple AnalyseTableau.java',
        },
      ],
    },
    {
      id: '5.3',
      number: '5.3',
      title: 'Recherche dans un tableau et inversion',
      mainConcept: 'Chercher la position d’un élément et échanger deux cases avec une variable temporaire',
      why: 'Savoir si un élève figure sur une liste, trouver à quelle position il est, ou inverser l’ordre d’un tableau pour passer du croissant au décroissant sont deux gestes essentiels avant les algorithmes de tri.',
      explanation: [
        {
          kind: 'definition',
          term: 'Recherche séquentielle (linéaire)',
          definition:
            'Parcourir le tableau du début à la fin en comparant chaque case à la valeur cherchée. On garde une variable `int position = -1;` : si on trouve, on note `position = i;` et on fait `break;` ; si la boucle finit avec `position == -1`, l’élément est absent.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire qu’on choisit `-1` comme valeur de départ car aucun indice de tableau n’est jamais négatif : `-1` signifie donc clairement « introuvable ».',
        },
        {
          kind: 'definition',
          term: 'Échange (swap) avec variable temporaire',
          definition:
            'Pour échanger deux cases `t[a]` et `t[b]`, on passe par une 3e variable `temp` : `temp = t[a]; t[a] = t[b]; t[b] = temp;`.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que c’est comme échanger l’eau de deux verres : tu as besoin d’un 3e verre vide (`temp`) pour ne pas renverser ni écraser le contenu du premier verre.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que pour inverser tout un tableau sur place, tu échanges la case `i` avec son miroir `t.length - 1 - i` en ne bouclant que jusqu’à la MOITIÉ du tableau (`i < t.length / 2`) — sinon tu ré-échangerais tout à l’endroit !',
        },
      ],
      codeExample: {
        title: 'Rechercher un nom et inverser un tableau de scores',
        filename: 'RechercheEtInversion.java',
        language: 'java',
        code: `public class RechercheEtInversion {
    public static void main(String[] args) {
        String[] noms = {"Amina", "Brice", "Chantal", "Didier"};
        String cherche = "Chantal";
        int position = -1;

        for (int i = 0; i < noms.length; i++) {
            if (noms[i].equalsIgnoreCase(cherche)) {
                position = i;
                break; // Trouvé, inutile de continuer
            }
        }
        System.out.println("Position de Chantal : " + position);

        // Inversion d'un tableau d'entiers
        int[] scores = {10, 20, 30, 40};
        for (int i = 0; i < scores.length / 2; i++) {
            int j = scores.length - 1 - i;
            int temp = scores[i];
            scores[i] = scores[j];
            scores[j] = temp;
        }
        System.out.println("Premier après inversion : " + scores[0]);
    }
}`,
        lineByLine: [
          {
            lines: 'Lignes 5 à 12 : int position = -1; ... noms[i].equalsIgnoreCase(cherche)',
            explanation:
              'On utilise equalsIgnoreCase (jamais ==) pour comparer les chaînes. Dès que i = 2 correspond, position devient 2 et break arrête la boucle.',
          },
          {
            lines: 'Ligne 17 : for (int i = 0; i < scores.length / 2; i++)',
            explanation:
              'La boucle s’arrête à la moitié (4 / 2 = 2 tours : i = 0 et i = 1) pour échanger (0,3) puis (1,2).',
          },
          {
            lines: 'Lignes 19 à 21 : temp = scores[i]; scores[i] = scores[j]; scores[j] = temp;',
            explanation:
              'Échange classique en 3 étapes grâce à la variable temporaire temp.',
          },
        ],
      },
      exercises: [
        {
          id: '5.3-ex1',
          type: 'qcm',
          prompt: 'Pourquoi initialise-t-on `int position = -1;` avant de chercher un élément dans un tableau ?',
          options: [
            'Parce que `0` est déjà l’indice de la première case, alors que `-1` n’est jamais un indice valide et signale « absent ».',
            'Parce que Java oblige toutes les recherches à commencer à `-1`.',
            'Pour soustraire 1 à la taille du tableau.',
          ],
          correctIndex: 0,
          hint1: 'Si tu initialises `position = 0`, comment savoir si l’élément a été trouvé à la case 0 ou s’il n’existe pas ?',
          hint2: '`-1` est impossible comme indice de tableau.',
          explanation:
            '`-1` ne peut jamais être une case réelle du tableau, donc `position == -1` après la boucle prouve que l’élément est absent.',
          lessonRef: 'Leçon 5.3 · Premier « C’est-à-dire »',
        },
        {
          id: '5.3-ex2',
          type: 'order_lines',
          prompt: 'Remets ces 3 lignes dans l’ordre exact pour échanger `a` et `b` avec `temp` :',
          lines: [
            'a = b;',
            'b = temp;',
            'int temp = a;',
          ],
          correctOrder: [2, 0, 1],
          hint1: 'Sauvegarde d’abord `a` dans `temp` avant de l’écraser.',
          hint2: '`temp = a` → `a = b` → `b = temp`.',
          explanation:
            'Il faut d’abord copier `a` dans `temp`, puis mettre `b` dans `a`, puis `temp` dans `b`.',
          lessonRef: 'Leçon 5.3 · Définition Échange (swap)',
        },
        {
          id: '5.3-ex3',
          type: 'predict_output',
          prompt: 'Attention : cette boucle essaie d’inverser `{1, 2, 3, 4}`, mais elle boucle jusqu’à `t.length` au lieu de `t.length / 2`. Qu’affiche `t[0]` à la fin ?',
          code: `public class DoubleEchange {
    public static void main(String[] args) {
        int[] t = {1, 2, 3, 4};
        for (int i = 0; i < t.length; i++) {
            int j = t.length - 1 - i;
            int temp = t[i];
            t[i] = t[j];
            t[j] = temp;
        }
        System.out.println(t[0]);
    }
}`,
          acceptedOutputs: ['1'],
          hint1: 'Relis le troisième « C’est-à-dire » !',
          hint2: 'En faisant 4 tours au lieu de 2, on échange (0,3), (1,2), puis on ré-échange (2,1) et (3,0) !',
          explanation:
            'Boucler jusqu’à `t.length` inverse le tableau deux fois et le remet exactement dans son état initial : `t[0]` redevient `1` !',
          lessonRef: 'Leçon 5.3 · Troisième « C’est-à-dire »',
        },
        {
          id: '5.3-ex4',
          type: 'fill_blank',
          prompt: 'Complète ce test pour chercher `"Douala"` dans `String[] villes` en ignorant les majuscules :',
          template: 'if (villes[i].___1___("Douala")) {\n    trouve = true;\n    ___2___;\n}',
          blanks: [
            { id: '1', accepted: ['equalsIgnoreCase'], placeholder: 'méthode' },
            { id: '2', accepted: ['break'], placeholder: 'sortir' },
          ],
          hint1: 'Souviens-toi de la leçon 3.5 pour comparer des `String` sans tenir compte de la casse.',
          hint2: 'Une fois trouvé, on arrête la boucle avec `break`.',
          explanation:
            'On compare avec `equalsIgnoreCase` et on sort immédiatement avec `break`.',
          lessonRef: 'Leçon 5.3 · Exemple RechercheEtInversion.java',
        },
        {
          id: '5.3-ex5',
          type: 'qcm',
          prompt: 'Que fait ce code sans variable temporaire :\n`a = b; b = a;` si au départ `a = 5` et `b = 9` ?',
          options: [
            '`a` et `b` valent tous les deux `9` (la valeur `5` est perdue).',
            '`a` vaut `9` et `b` vaut `5`.',
            '`a` et `b` valent tous les deux `5`.',
          ],
          correctIndex: 0,
          hint1: 'Suis ligne par ligne : `a = b` met `9` dans `a`.',
          hint2: 'Ensuite `b = a` lit la nouvelle valeur de `a` (qui est déjà `9` !).',
          explanation:
            'Sans variable temporaire `temp`, `a = b` écrase définitivement l’ancienne valeur de `a`, donc `a` et `b` deviennent tous deux égaux à `9`.',
          lessonRef: 'Leçon 5.3 · Deuxième « C’est-à-dire »',
        },
        {
          id: '5.3-ex6',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme si le nombre `99` est absent du tableau ?',
          code: `public class ChercheAbsent {
    public static void main(String[] args) {
        int[] nums = {10, 20, 30};
        int pos = -1;
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] == 99) {
                pos = i;
                break;
            }
        }
        System.out.println(pos);
    }
}`,
          acceptedOutputs: ['-1'],
          hint1: 'La condition `nums[i] == 99` n’est jamais vraie.',
          hint2: '`pos` garde donc sa valeur de départ.',
          explanation:
            'Comme 99 n’est pas dans `nums`, `pos` n’est jamais modifié et reste égal à `-1`.',
          lessonRef: 'Leçon 5.3 · Définition Recherche séquentielle',
        },
      ],
    },
    {
      id: '5.4',
      number: '5.4',
      title: 'ArrayList (add, get, size, remove)',
      mainConcept: 'Utiliser une liste dynamique ArrayList qui grandit et rétrécit librement',
      why: 'Un tableau classique a une taille figée à sa création ; si tu veux ajouter ou retirer des élèves ou des articles au panier en cours de route, `ArrayList` s’adapte tout seul.',
      explanation: [
        {
          kind: 'definition',
          term: 'ArrayList',
          definition:
            'Une liste redimensionnable fournie par `java.util.ArrayList`. Tu peux y ajouter des éléments (`add`), en lire (`get`), en supprimer (`remove`) et connaître sa taille actuelle (`size()`).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire qu’un tableau `String[]` ressemble à une boîte d’œufs de 12 places fixes, alors qu’une `ArrayList<String>` est un sac extensible où tu ajoutes ou retires ce que tu veux.',
        },
        {
          kind: 'definition',
          term: 'Types enveloppants (Integer, Double)',
          definition:
            'Une `ArrayList` n’accepte pas les types primitifs entre `< >` : au lieu de `ArrayList<int>`, on écrit `ArrayList<Integer>`, et au lieu de `ArrayList<double>`, on écrit `ArrayList<Double>`.',
        },
        {
          kind: 'comparison_table',
          headers: ['Opération', 'Tableau classique', 'ArrayList'],
          rows: [
            ['Importer', 'Aucun import', 'import java.util.ArrayList;'],
            ['Créer', 'String[] t = new String[5];', 'ArrayList<String> l = new ArrayList<>();'],
            ['Ajouter à la fin', 'Impossible d’agrandir', 'l.add("Yaoundé");'],
            ['Lire à l’indice i', 't[i]', 'l.get(i)'],
            ['Modifier à l’indice i', 't[i] = "Kribi";', 'l.set(i, "Kribi");'],
            ['Supprimer l’indice i', 'Impossible directement', 'l.remove(i);'],
            ['Nombre d’éléments', 't.length (sans parenthèses)', 'l.size() (avec parenthèses)'],
          ],
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que lorsqu’on supprime l’élément `0` avec `l.remove(0)`, tous les éléments suivants décalent automatiquement leur indice vers la gauche (l’ancien `1` devient `0`), et `l.size()` diminue de 1.',
        },
      ],
      codeExample: {
        title: 'Gérer une file d’attente de noms avec ArrayList',
        filename: 'ListeEleves.java',
        language: 'java',
        code: `import java.util.ArrayList;

public class ListeEleves {
    public static void main(String[] args) {
        ArrayList<String> classe = new ArrayList<>();

        classe.add("Sonia");
        classe.add("Kevin");
        classe.add("Mireille");

        // Supprimer le deuxième élément (indice 1 -> "Kevin")
        classe.remove(1);

        // Lire et parcourir la liste restante
        System.out.println("Effectif : " + classe.size());
        for (int i = 0; i < classe.size(); i++) {
            System.out.println((i + 1) + ". " + classe.get(i));
        }
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 1 : import java.util.ArrayList;',
            explanation: 'Import obligatoire pour utiliser ArrayList.',
          },
          {
            lines: 'Ligne 5 : ArrayList<String> classe = new ArrayList<>();',
            explanation:
              'Crée une liste vide destinée à contenir des chaînes String.',
          },
          {
            lines: 'Lignes 7 à 9 : classe.add(...);',
            explanation:
              'Ajoute 3 noms dans l’ordre (indices 0, 1, 2).',
          },
          {
            lines: 'Ligne 12 : classe.remove(1);',
            explanation:
              'Retire "Kevin" (indice 1). "Mireille" glisse automatiquement à l’indice 1.',
          },
          {
            lines: 'Lignes 15 à 18 : classe.size() et classe.get(i)',
            explanation:
              'Utilise size() (avec parenthèses) et get(i) au lieu de length et [i].',
          },
        ],
      },
      exercises: [
        {
          id: '5.4-ex1',
          type: 'find_error',
          prompt: 'Ce code ne compile pas à cause du type entre chevrons `< >`. Trouve la ligne et sa correction :',
          lines: [
            'import java.util.ArrayList;',
            'public class NotesListe {',
            '    public static void main(String[] args) {',
            '        ArrayList<int> notes = new ArrayList<>();',
            '        notes.add(15);',
            '        System.out.println(notes.get(0));',
            '    }',
            '}',
          ],
          errorLineIndex: 3,
          fixOptions: [
            '        ArrayList<Integer> notes = new ArrayList<>();',
            '        ArrayList<Int> notes = new ArrayList<>();',
            '        ArrayList[int] notes = new ArrayList<>();',
          ],
          correctFixIndex: 0,
          hint1: 'Relis la définition des types enveloppants.',
          hint2: '`ArrayList` refuse les types primitifs comme `int` : il faut `Integer`.',
          explanation:
            'On écrit `ArrayList<Integer>` (et non `ArrayList<int>`).',
          lessonRef: 'Leçon 5.4 · Définition Types enveloppants',
        },
        {
          id: '5.4-ex2',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `import java.util.ArrayList;

public class FileAttente {
    public static void main(String[] args) {
        ArrayList<String> noms = new ArrayList<>();
        noms.add("Paul");
        noms.add("Jean");
        noms.add("Luc");
        noms.remove(0);
        System.out.println(noms.size());
        System.out.println(noms.get(0));
    }
}`,
          acceptedOutputs: ['2\nJean'],
          hint1: '`remove(0)` retire `"Paul"`.',
          hint2: 'Les éléments restants décalent vers la gauche : `"Jean"` passe à l’indice `0` !',
          explanation:
            'Il reste 2 éléments (`size() == 2`), et `"Jean"` est désormais à l’indice `0`.',
          lessonRef: 'Leçon 5.4 · Deuxième « C’est-à-dire »',
        },
        {
          id: '5.4-ex3',
          type: 'fill_blank',
          prompt: 'Complète pour obtenir la taille de l’`ArrayList` `panier` et lire son 2e élément (indice 1) :',
          template: 'int n = panier.___1___;\nString article = panier.___2___(1);',
          blanks: [
            { id: '1', accepted: ['size()'], placeholder: 'taille' },
            { id: '2', accepted: ['get'], placeholder: 'lire' },
          ],
          hint1: 'Sur une `ArrayList`, la taille est une méthode avec parenthèses `size()`.',
          hint2: 'On lit une case avec `get(indice)`.',
          explanation:
            'On utilise `panier.size()` pour la taille et `panier.get(1)` pour lire l’indice 1.',
          lessonRef: 'Leçon 5.4 · Tableau comparatif',
        },
        {
          id: '5.4-ex4',
          type: 'qcm',
          prompt: 'Quelle méthode permet d’ajouter un nouvel élément à la fin d’une `ArrayList` ?',
          options: ['push()', 'add()', 'insert()'],
          correctIndex: 1,
          hint1: 'En anglais, « ajouter » se dit add.',
          hint2: 'Regarde la ligne `l.add(...)` dans le tableau comparatif.',
          explanation: '`add(...)` ajoute un élément à la fin de la liste.',
          lessonRef: 'Leçon 5.4 · Tableau comparatif',
        },
        {
          id: '5.4-ex5',
          type: 'qcm',
          prompt: 'Comment remplacer l’élément à l’indice `2` d’une `ArrayList<String> villes` par `"Bafoussam"` ?',
          options: [
            'villes[2] = "Bafoussam";',
            'villes.set(2, "Bafoussam");',
            'villes.get(2) = "Bafoussam";',
          ],
          correctIndex: 1,
          hint1: 'Les crochets `[2]` ne marchent que sur les tableaux classiques.',
          hint2: 'Regarde la ligne « Modifier à l’indice i » dans le tableau comparatif.',
          explanation:
            'On modifie un élément existant dans une `ArrayList` avec `.set(indice, nouvelleValeur)`.',
          lessonRef: 'Leçon 5.4 · Tableau comparatif',
        },
        {
          id: '5.4-ex6',
          type: 'order_lines',
          prompt: 'Remets ces instructions dans l’ordre pour créer une `ArrayList<Integer>`, y mettre `500` puis afficher sa taille :',
          lines: [
            'montants.add(500);',
            'System.out.println(montants.size());',
            'ArrayList<Integer> montants = new ArrayList<>();',
          ],
          correctOrder: [2, 0, 1],
          hint1: 'Crée d’abord la liste vide avant d’appeler `add`.',
          hint2: 'Puis ajoute 500, et affiche `size()` à la fin.',
          explanation:
            'Créer `montants` → `add(500)` → afficher `size()`.',
          lessonRef: 'Leçon 5.4 · Exemple ListeEleves.java',
        },
      ],
    },
  ],
  miniProjects: [
    {
      id: 'mp-5.1',
      number: '5.1',
      title: 'Notes d’une classe dans un tableau',
      summary:
        'Stocke `n` notes saisies au clavier dans un `double[]`, calcule meilleure note, pire note et moyenne, puis compte combien d’élèves sont au-dessus ou égaux à la moyenne.',
      competencies: [
        'Remplir un tableau double[] depuis Scanner',
        'Effectuer deux parcours successifs (calculer la moyenne, puis comparer à cette moyenne)',
      ],
      challenge: {
        id: 'mp-5.1-challenge',
        type: 'vscode_challenge',
        title: 'Défi VS Code : Notes d’une classe',
        prompt:
          'Crée `NotesTableau.java`. Lis `n` (`>= 1`), remplis un tableau `double[] notes = new double[n]`, puis calcule et affiche exactement 4 lignes : `Meilleure : <max>`, `Pire : <min>`, `Moyenne : <moy>` (2 décimales avec `Locale.US`), et `Au-dessus de la moyenne : <count>`.',
        filename: 'NotesTableau.java',
        skeletonCode: `import java.util.Locale;
import java.util.Scanner;

public class NotesTableau {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        int n = sc.nextInt();
        double[] notes = new double[n];

        // 1. Remplis le tableau notes
        // 2. Calcule min, max, somme et moyenne
        // 3. Deuxième parcours : compte les notes >= moyenne
        // 4. Affiche les 4 lignes attendues

        sc.close();
    }
}`,
        tests: [
          {
            id: 't1',
            label: '5 notes (10.0, 15.0, 12.0, 8.0, 15.0)',
            input: '5\n10.0\n15.0\n12.0\n8.0\n15.0',
            expectedOutput:
              'Meilleure : 15.00\nPire : 8.00\nMoyenne : 12.00\nAu-dessus de la moyenne : 3',
          },
          {
            id: 't2',
            label: '4 notes (14.5, 9.5, 11.0, 13.0)',
            input: '4\n14.5\n9.5\n11.0\n13.0',
            expectedOutput:
              'Meilleure : 14.50\nPire : 9.50\nMoyenne : 12.00\nAu-dessus de la moyenne : 2',
          },
        ],
        hint1:
          'Pourquoi faut-il un tableau ici ? Parce que tu ne peux compter `notes[i] >= moyenne` qu’APRÈS avoir lu toutes les notes pour connaître `moyenne` !',
        hint2:
          'Fais une première boucle pour lire les `n` notes, une deuxième pour somme/min/max, puis une troisième `for (double note : notes)` pour compter `note >= moyenne`.',
        explanation:
          'Garder toutes les notes dans `double[] notes` permet de revenir dessus après avoir calculé la moyenne générale.',
        solutionCode: `import java.util.Locale;
import java.util.Scanner;

public class NotesTableau {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        int n = sc.nextInt();
        double[] notes = new double[n];

        for (int i = 0; i < n; i++) {
            notes[i] = sc.nextDouble();
        }

        double min = notes[0];
        double max = notes[0];
        double somme = 0.0;
        for (int i = 0; i < n; i++) {
            somme += notes[i];
            if (notes[i] < min) min = notes[i];
            if (notes[i] > max) max = notes[i];
        }

        double moyenne = somme / n;
        int auDessus = 0;
        for (double note : notes) {
            if (note >= moyenne) auDessus++;
        }

        System.out.printf(Locale.US, "Meilleure : %.2f%n", max);
        System.out.printf(Locale.US, "Pire : %.2f%n", min);
        System.out.printf(Locale.US, "Moyenne : %.2f%n", moyenne);
        System.out.println("Au-dessus de la moyenne : " + auDessus);

        sc.close();
    }
}`,
        solutionExplanation:
          'On remplit le tableau, on calcule `max`, `min` et `moyenne`, puis on reparcourt le tableau pour compter les notes `>= moyenne`.',
        lessonRef: 'Leçons 5.1 et 5.2',
      },
    },
    {
      id: 'mp-5.2',
      number: '5.2',
      title: 'Recherche d’un nom dans une liste',
      summary:
        'Utilise une `ArrayList<String>` pour enregistrer des prénoms saisis au clavier jusqu’à `"FIN"`, puis recherche un prénom sans tenir compte des majuscules.',
      competencies: [
        'Remplir une ArrayList jusqu’à une valeur sentinelle ("FIN")',
        'Rechercher avec equalsIgnoreCase et afficher la position ou Absent',
      ],
      challenge: {
        id: 'mp-5.2-challenge',
        type: 'vscode_challenge',
        title: 'Défi VS Code : Recherche d’un nom',
        prompt:
          'Crée `RechercheNom.java`. Le programme lit des noms ligne par ligne avec `nextLine()` dans une `ArrayList<String>` jusqu’à lire `"FIN"` (non ajouté à la liste). Il lit ensuite un nom `cible` avec `nextLine()` et affiche `Trouvé à l’indice <i>` si présent (sans casse), sinon `Absent`.',
        filename: 'RechercheNom.java',
        skeletonCode: `import java.util.ArrayList;
import java.util.Scanner;

public class RechercheNom {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> noms = new ArrayList<>();

        // Lis des lignes jusqu'à "FIN", puis lis la cible et cherche avec equalsIgnoreCase

        sc.close();
    }
}`,
        tests: [
          {
            id: 't1',
            label: 'Prénom présent (casse différente)',
            input: 'Amina\nBrice\nChantal\nFIN\nbrice',
            expectedOutput: 'Trouvé à l’indice 1',
          },
          {
            id: 't2',
            label: 'Prénom absent',
            input: 'Amina\nBrice\nFIN\nOumar',
            expectedOutput: 'Absent',
          },
        ],
        hint1:
          'Dans une boucle `while (true)`, lis `String saisie = sc.nextLine();`, teste `if (saisie.equals("FIN")) break;`, sinon `noms.add(saisie);`.',
        hint2:
          'Parcours ensuite `noms` de `0` à `noms.size() - 1` en testant `noms.get(i).equalsIgnoreCase(cible)`.',
        explanation:
          'La boucle sentinelle remplit l’`ArrayList` dynamiquement sans connaître sa taille d’avance, puis la recherche séquentielle compare chaque nom avec `equalsIgnoreCase`.',
        solutionCode: `import java.util.ArrayList;
import java.util.Scanner;

public class RechercheNom {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> noms = new ArrayList<>();

        while (true) {
            String ligne = sc.nextLine();
            if (ligne.equals("FIN")) {
                break;
            }
            noms.add(ligne);
        }

        String cible = sc.nextLine();
        int pos = -1;
        for (int i = 0; i < noms.size(); i++) {
            if (noms.get(i).equalsIgnoreCase(cible)) {
                pos = i;
                break;
            }
        }

        if (pos != -1) {
            System.out.println("Trouvé à l’indice " + pos);
        } else {
            System.out.println("Absent");
        }

        sc.close();
    }
}`,
        solutionExplanation:
          'L’`ArrayList` accueille autant de noms que saisis avant `"FIN"`, et `pos = -1` permet de distinguer un nom trouvé à l’indice `0` d’un nom absent.',
        lessonRef: 'Leçons 3.5, 4.3, 5.3 et 5.4',
      },
    },
  ],
};
