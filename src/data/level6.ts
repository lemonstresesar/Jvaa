import type { Level } from '../types/curriculum';

export const level6: Level = {
  id: 'niveau-6',
  number: 6,
  title: 'Méthodes et conversions de bases',
  subtitle: 'Découper son code, réutiliser et convertir en binaire / hexadécimal',
  objective:
    'Écrire des méthodes claires avec paramètres et valeurs de retour, comprendre la surcharge et la portée des variables, manipuler des tableaux en paramètre et convertir entre les bases 2, 10 et 16.',
  status: 'available',
  lessons: [
    {
      id: '6.1',
      number: '6.1',
      title: 'Définir une méthode et ses paramètres',
      mainConcept: 'Isoler une tâche réutilisable dans une méthode static avec des paramètres typés',
      why: 'Mettre tout son code dans `main` rend les programmes longs difficiles à relire et oblige à répéter les mêmes blocs ; les méthodes découpent ton programme en petites briques nommées et réutilisables.',
      explanation: [
        {
          kind: 'definition',
          term: 'Méthode (dans une classe)',
          definition:
            'Un sous-programme nommé placé à l’intérieur de la classe (mais en dehors de `main`), que tu peux appeler autant de fois que tu veux par son nom.',
        },
        {
          kind: 'definition',
          term: 'Paramètre (et argument)',
          definition:
            'Un paramètre est une variable déclarée entre les parenthèses de la méthode (ex. `int montant`) qui reçoit la valeur (l’argument, ex. `5000`) transmise lors de l’appel.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que tu écris la recette une seule fois (`afficherRecu(String nom, int montant)`), et tu peux l’appeler pour Aminata avec 2500 FCFA puis pour Brice avec 8000 FCFA sans copier-coller le code.',
        },
        {
          kind: 'definition',
          term: 'Mot-clé void',
          definition:
            'Indique que la méthode exécute une action (par exemple afficher quelque chose à l’écran) sans renvoyer de valeur calculée à celui qui l’a appelée.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire qu’on place `static` devant nos méthodes utilitaires tant qu’on les appelle directement depuis `public static void main`, parce que `main` est elle-même `static`.',
        },
      ],
      codeExample: {
        title: 'Afficher plusieurs reçus avec une seule méthode paramétrée',
        filename: 'MethodeRecu.java',
        language: 'java',
        code: `public class MethodeRecu {
    // Définition d'une méthode qui ne renvoie rien (void)
    public static void afficherRecu(String client, int montantFCFA) {
        System.out.println("--- REÇU ---");
        System.out.println("Client  : " + client);
        System.out.println("Montant : " + montantFCFA + " FCFA");
    }

    public static void main(String[] args) {
        // Deux appels avec des arguments différents
        afficherRecu("Nadine", 3500);
        afficherRecu("Fabrice", 12000);
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 3 : public static void afficherRecu(String client, int montantFCFA)',
            explanation:
              'Déclare la méthode afficherRecu prenant deux paramètres : un String puis un int, dans cet ordre exact.',
          },
          {
            lines: 'Lignes 11 et 12 : afficherRecu("Nadine", 3500);',
            explanation:
              'Appelle la méthode : "Nadine" est copié dans client, et 3500 dans montantFCFA. Java exécute les lignes 4 à 6 puis revient dans main.',
          },
        ],
      },
      exercises: [
        {
          id: '6.1-ex1',
          type: 'qcm',
          prompt: 'Où dois-tu écrire une nouvelle méthode comme `afficherRecu` ?',
          options: [
            'À l’intérieur de `main`.',
            'À l’intérieur de la classe `public class ...`, mais en dehors des accolades de `main`.',
            'Tout en haut, avant les `import`.',
          ],
          correctIndex: 1,
          hint1: 'Regarde l’exemple `MethodeRecu.java`.',
          hint2: '`main` est elle-même une méthode : on ne met pas une méthode dans une autre, on les place côte à côte dans la classe.',
          explanation:
            'Les méthodes se placent directement dans la classe, au même niveau que `main` (avant ou après `main`).',
          lessonRef: 'Leçon 6.1 · Définition Méthode et exemple MethodeRecu.java',
        },
        {
          id: '6.1-ex2',
          type: 'fill_blank',
          prompt: 'Complète la signature de la méthode `saluer` qui ne renvoie rien et reçoit un prénom `String` :',
          template: 'public static ___1___ saluer(___2___ prenom) {\n    System.out.println("Mbote " + prenom);\n}',
          blanks: [
            { id: '1', accepted: ['void'], placeholder: 'retour' },
            { id: '2', accepted: ['String'], placeholder: 'type' },
          ],
          hint1: 'Une méthode qui se contente d’afficher sans renvoyer de résultat utilise `void`.',
          hint2: 'Un prénom est du texte (`String` avec majuscule).',
          explanation:
            'On écrit `public static void saluer(String prenom)`.',
          lessonRef: 'Leçon 6.1 · Définitions Paramètre et void',
        },
        {
          id: '6.1-ex3',
          type: 'find_error',
          prompt: 'L’appel à `afficherPrix` ne compile pas. Repère la ligne fautive et choisis la correction :',
          lines: [
            'public class Boutique {',
            '    public static void afficherPrix(String nom, int fcfa) {',
            '        System.out.println(nom + " : " + fcfa);',
            '    }',
            '    public static void main(String[] args) {',
            '        afficherPrix(1500, "Huile");',
            '    }',
            '}',
          ],
          errorLineIndex: 5,
          fixOptions: [
            '        afficherPrix("Huile", 1500);',
            '        afficherPrix("Huile", "1500");',
            '        afficherPrix("Huile");',
          ],
          correctFixIndex: 0,
          hint1: 'Regarde l’ordre et le type des paramètres attendus à la ligne 2 : `(String nom, int fcfa)`.',
          hint2: 'L’appel de la ligne 6 passe d’abord un `int`, puis un `String` : c’est inversé !',
          explanation:
            'Les arguments doivent respecter exactement l’ordre et les types des paramètres (`String`, puis `int`).',
          lessonRef: 'Leçon 6.1 · Ligne 3 de MethodeRecu.java',
        },
        {
          id: '6.1-ex4',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `public class DoubleAppel {
    public static void ligne(int n) {
        System.out.println("Valeur = " + (n * 2));
    }
    public static void main(String[] args) {
        ligne(3);
        ligne(5);
    }
}`,
          acceptedOutputs: ['Valeur = 6\nValeur = 10'],
          hint1: 'Chaque appel exécute `ligne` avec une nouvelle valeur de `n`.',
          hint2: '3 × 2 = 6 puis 5 × 2 = 10.',
          explanation:
            'Le premier appel affiche `Valeur = 6`, le second affiche `Valeur = 10`.',
          lessonRef: 'Leçon 6.1 · Premier « C’est-à-dire »',
        },
        {
          id: '6.1-ex5',
          type: 'qcm',
          prompt: 'Pourquoi met-on `static` devant `void afficherRecu(...)` lorsqu’on l’appelle depuis `main` ?',
          options: [
            'Parce que `main` est `static` et ne peut appeler directement dans la même classe que des méthodes également `static`.',
            'Pour interdire d’appeler la méthode plus d’une fois.',
            'Pour rendre la méthode invisible.',
          ],
          correctIndex: 0,
          hint1: 'Relis le deuxième « C’est-à-dire » de la leçon.',
          hint2: 'Sans `static`, `javac` dirait `non-static method cannot be referenced from a static context`.',
          explanation:
            'Dans une classe contenant `main`, toute méthode appelée directement sans créer d’objet doit porter `static`.',
          lessonRef: 'Leçon 6.1 · Deuxième « C’est-à-dire »',
        },
        {
          id: '6.1-ex6',
          type: 'order_lines',
          prompt: 'Remets ces lignes dans l’ordre pour définir et appeler la méthode `bip()` :',
          lines: [
            '    public static void main(String[] args) { bip(); }',
            'public class Alerte {',
            '    public static void bip() { System.out.println("Bip"); }',
            '}',
          ],
          correctOrder: [1, 2, 0, 3],
          hint1: 'La classe `Alerte` ouvre en premier et ferme en dernier.',
          hint2: 'À l’intérieur se trouvent les méthodes `bip()` et `main(...)`.',
          explanation:
            'On ouvre la classe, on y place les deux méthodes, puis on referme la classe.',
          lessonRef: 'Leçon 6.1 · Exemple MethodeRecu.java',
        },
      ],
    },
    {
      id: '6.2',
      number: '6.2',
      title: 'Valeur de retour (return)',
      mainConcept: 'Calculer et renvoyer une valeur typée avec return pour la réutiliser dans un calcul',
      why: 'Une méthode `void` affiche à l’écran mais ne te rend aucun résultat utilisable ; avec `return`, ta méthode calcule une conversion ou un maximum et te le rend pour la suite du programme.',
      explanation: [
        {
          kind: 'definition',
          term: 'Type de retour et return',
          definition:
            'Au lieu de `void`, tu places devant le nom de la méthode le type de la valeur qu’elle fabrique (`int`, `double`, `boolean`, `String`), et tu termines son calcul par `return valeur;`.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire qu’une méthode `void` est un haut-parleur (elle affiche et c’est fini), tandis qu’une méthode avec `return` est une calculatrice (elle te rend le résultat dans une variable pour que tu puisses ensuite l’additionner, le comparer ou le formater).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `return` sort immédiatement de la méthode : dès que Java rencontre `return`, il renvoie la valeur et n’exécute rien de ce qui se trouve après dans cette méthode.',
        },
        {
          kind: 'note',
          title: 'Toujours un return garanti',
          items: [
            'Si ta méthode promet de renvoyer un `int` ou un `boolean`, TOUS les chemins possibles (y compris le `else`) doivent aboutir à un `return`, sinon `javac` refuse de compiler.',
          ],
        },
      ],
      codeExample: {
        title: 'Méthode réutilisable pour calculer le prix après remise',
        filename: 'CalculRemise.java',
        language: 'java',
        code: `public class CalculRemise {
    // Renvoie un double au lieu de void
    public static double appliquerRemise(double prix, double pourcentage) {
        double reduction = prix * (pourcentage / 100.0);
        return prix - reduction;
    }

    public static boolean estMajeur(int age) {
        return age >= 18; // Renvoie directement true ou false
    }

    public static void main(String[] args) {
        double net1 = appliquerRemise(10000, 10);
        double net2 = appliquerRemise(5000, 20);

        // On peut réutiliser les résultats dans un nouveau calcul !
        double total = net1 + net2;
        System.out.println("Total à payer : " + total + " FCFA");
        System.out.println("Client majeur : " + estMajeur(21));
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 3 : public static double appliquerRemise(...)',
            explanation:
              'Le mot double remplace void : cette méthode promet de renvoyer un nombre décimal.',
          },
          {
            lines: 'Ligne 5 : return prix - reduction;',
            explanation:
              'Renvoie le montant calculé à l’endroit où la méthode a été appelée.',
          },
          {
            lines: 'Ligne 9 : return age >= 18;',
            explanation:
              'L’expression age >= 18 vaut déjà un boolean : on peut la renvoyer directement sans écrire if (...) return true; else return false;.',
          },
          {
            lines: 'Lignes 13 à 17 : double net1 = ...; double total = net1 + net2;',
            explanation:
              'On récupère les deux valeurs retournées pour les additionner ensemble.',
          },
        ],
      },
      exercises: [
        {
          id: '6.2-ex1',
          type: 'fill_blank',
          prompt: 'Complète cette méthode qui reçoit deux entiers et renvoie leur maximum :',
          template: 'public static ___1___ maxDeDeux(int a, int b) {\n    if (a > b) ___2___ a;\n    return b;\n}',
          blanks: [
            { id: '1', accepted: ['int'], placeholder: 'type' },
            { id: '2', accepted: ['return'], placeholder: 'mot-clé' },
          ],
          hint1: 'La méthode compare deux `int` et renvoie l’un d’eux : son type de retour est donc `int`.',
          hint2: 'Pour renvoyer `a`, utilise `return`.',
          explanation:
            '`public static int maxDeDeux(int a, int b)` renvoie `a` si `a > b`, sinon atteint `return b;`.',
          lessonRef: 'Leçon 6.2 · Définition Type de retour et deuxième « C’est-à-dire »',
        },
        {
          id: '6.2-ex2',
          type: 'find_error',
          prompt: 'Cette méthode ne compile pas (`missing return statement`). Repère la ligne fautive et sa correction :',
          lines: [
            'public class Signe {',
            '    public static String decrire(int n) {',
            '        if (n >= 0) {',
            '            return "Positif";',
            '        }',
            '    }',
            '}',
          ],
          errorLineIndex: 4,
          fixOptions: [
            '        } else { return "Négatif"; }',
            '        } void;',
            '        } System.out.println("Négatif");',
          ],
          correctFixIndex: 0,
          hint1: 'Que renvoie la méthode si `n` vaut `-5` (`n >= 0` est faux) ?',
          hint2: 'Relis la note « Toujours un return garanti » : il faut un `return` même dans le cas `else`.',
          explanation:
            'Chaque branche possible d’une méthode non-`void` doit se terminer par un `return`.',
          lessonRef: 'Leçon 6.2 · Note Toujours un return garanti',
        },
        {
          id: '6.2-ex3',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `public class TestRetour {
    public static int carre(int x) {
        return x * x;
    }
    public static void main(String[] args) {
        int r = carre(3) + carre(4);
        System.out.println(r);
    }
}`,
          acceptedOutputs: ['25'],
          hint1: '`carre(3)` renvoie 9 et `carre(4)` renvoie 16.',
          hint2: '9 + 16 = 25.',
          explanation:
            'On peut combiner directement les valeurs renvoyées par deux appels : `9 + 16 = 25`.',
          lessonRef: 'Leçon 6.2 · Exemple CalculRemise.java',
        },
        {
          id: '6.2-ex4',
          type: 'qcm',
          prompt: 'Que se passe-t-il si tu écris `int x = afficher("Bonjour");` alors que `afficher` est déclarée `void` ?',
          options: [
            'Java refuse de compiler : une méthode `void` ne renvoie aucune valeur à ranger dans `x`.',
            '`x` reçoit `0`.',
            '`x` reçoit `"Bonjour"`.',
          ],
          correctIndex: 0,
          hint1: 'Relis le premier « C’est-à-dire » de la leçon.',
          hint2: 'Une méthode `void` ne rend rien (`incompatible types: void cannot be converted to int`).',
          explanation:
            'On ne peut pas affecter le résultat d’une méthode `void` à une variable.',
          lessonRef: 'Leçon 6.2 · Premier « C’est-à-dire »',
        },
        {
          id: '6.2-ex5',
          type: 'qcm',
          prompt: 'Dans `public static boolean estPair(int n)`, quelle ligne est la plus courte et la plus propre ?',
          options: [
            'return n % 2 == 0;',
            'System.out.println(n % 2 == 0);',
            'return n % 2;',
          ],
          correctIndex: 0,
          hint1: 'La méthode doit renvoyer un `boolean`, pas un `int` ni afficher.',
          hint2: '`n % 2 == 0` vaut déjà `true` ou `false` !',
          explanation:
            '`return n % 2 == 0;` renvoie directement le booléen attendu en une ligne.',
          lessonRef: 'Leçon 6.2 · Ligne 9 de CalculRemise.java',
        },
        {
          id: '6.2-ex6',
          type: 'predict_output',
          prompt: 'Attention ! Que s’affiche-t-il avec ce `return` placé avant un `println` ?',
          code: `public class SortieRapide {
    public static int f(int a) {
        if (a > 0) {
            return 100;
        }
        System.out.println("Suite");
        return 0;
    }
    public static void main(String[] args) {
        System.out.println(f(5));
    }
}`,
          acceptedOutputs: ['100'],
          hint1: 'Pour `a = 5`, `a > 0` est vrai.',
          hint2: 'Dès que `return 100;` est atteint, Java quitte la méthode immédiatement sans passer à la ligne `"Suite"`.',
          explanation:
            '`return` interrompt immédiatement la méthode `f` et renvoie `100` à `main`, donc `"Suite"` ne s’affiche jamais pour `a = 5`.',
          lessonRef: 'Leçon 6.2 · Deuxième « C’est-à-dire »',
        },
      ],
    },
    {
      id: '6.3',
      number: '6.3',
      title: 'Surcharge et portée des variables',
      mainConcept: 'Donner le même nom à deux méthodes aux paramètres différents et comprendre la visibilité locale',
      why: 'Tu peux vouloir une méthode `convertir` qui accepte 1 montant (taux fixe) et une autre version avec 2 paramètres (montant + taux personnalisé), tout en évitant que les variables d’une méthode n’interfèrent avec celles d’une autre.',
      explanation: [
        {
          kind: 'definition',
          term: 'Surcharge de méthode (overloading)',
          definition:
            'Définir plusieurs méthodes portant exactement le MÊME nom dans la même classe, à condition qu’elles aient des paramètres différents (nombre ou types différents).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `max(int a, int b)` et `max(int a, int b, int c)` (ou `max(double a, double b)`) peuvent coexister sans conflit : Java choisit automatiquement la bonne version selon les arguments que tu lui donnes.',
        },
        {
          kind: 'definition',
          term: 'Portée d’une variable (scope)',
          definition:
            'La zone du programme où une variable existe et peut être utilisée. Une variable déclarée dans une méthode (variable locale) ou dans un bloc `{ ... }` n’existe que dans ce bloc.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que si `main` a une variable `int x = 10;` et qu’une autre méthode `doubler(int x)` reçoit `x` et fait `x = x * 2;`, le `x` de `main` reste égal à `10` ! Chaque méthode a sa propre copie locale pour les types simples (`int`, `double`, `boolean`).',
        },
      ],
      codeExample: {
        title: 'Surcharge de max() et passage par valeur sur un int',
        filename: 'SurchargePortee.java',
        language: 'java',
        code: `public class SurchargePortee {
    // Version 1 : 2 entiers
    public static int max(int a, int b) {
        return (a > b) ? a : b;
    }

    // Version 2 (surchargée) : 3 entiers
    public static int max(int a, int b, int c) {
        return max(max(a, b), c);
    }

    public static void tenterModifier(int x) {
        x = 999; // Modifie seulement la copie locale de cette méthode
    }

    public static void main(String[] args) {
        System.out.println("Max de 2 : " + max(12, 18));
        System.out.println("Max de 3 : " + max(12, 18, 15));

        int prix = 500;
        tenterModifier(prix);
        System.out.println("Prix après appel : " + prix);
    }
}`,
        lineByLine: [
          {
            lines: 'Lignes 3 et 8 : max(int a, int b) et max(int a, int b, int c)',
            explanation:
              'Même nom max, mais 2 paramètres vs 3 paramètres : c’est une surcharge valide.',
          },
          {
            lines: 'Ligne 9 : return max(max(a, b), c);',
            explanation:
              'La version à 3 paramètres réutilise la version à 2 paramètres.',
          },
          {
            lines: 'Lignes 12 à 14 et 20 à 22 : tenterModifier(prix)',
            explanation:
              'prix envoie une copie de 500 dans le paramètre local x. Changer x en 999 ne touche pas à prix dans main.',
          },
        ],
      },
      exercises: [
        {
          id: '6.3-ex1',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `public class PassageValeur {
    public static void ajouterBonus(int note) {
        note = note + 2;
    }
    public static void main(String[] args) {
        int maNote = 14;
        ajouterBonus(maNote);
        System.out.println(maNote);
    }
}`,
          acceptedOutputs: ['14'],
          hint1: 'En Java, passer un `int` à une méthode envoie une COPIE de sa valeur.',
          hint2: '`note` devient 16 dans `ajouterBonus`, mais `maNote` dans `main` n’est pas modifiée.',
          explanation:
            '`maNote` reste égale à `14` car les variables locales d’une méthode sont isolées des variables de `main`.',
          lessonRef: 'Leçon 6.3 · Deuxième « C’est-à-dire »',
        },
        {
          id: '6.3-ex2',
          type: 'qcm',
          prompt: 'Quelle paire de méthodes constitue une SURCHARGE valide en Java ?',
          options: [
            '`int calc(int a)` et `int calc(int a, int b)`',
            '`int calc(int a)` et `double calc(int a)` (mêmes paramètres, seul le type de retour change)',
            'Deux méthodes `void afficher()` identiques dans la même classe',
          ],
          correctIndex: 0,
          hint1: 'Pour surcharger, ce sont les PARAMÈTRES (nombre ou types) qui doivent être différents.',
          hint2: 'Changer uniquement le type de retour ne permet pas à Java de savoir quelle méthode choisir à l’appel.',
          explanation:
            'La surcharge exige une liste de paramètres différente (`(int a)` vs `(int a, int b)`).',
          lessonRef: 'Leçon 6.3 · Définition Surcharge de méthode',
        },
        {
          id: '6.3-ex3',
          type: 'find_error',
          prompt: 'Ce code ne compile pas à cause d’un problème de portée (`cannot find symbol`). Repère la ligne fautive :',
          lines: [
            'public class PorteeTest {',
            '    public static void main(String[] args) {',
            '        if (true) {',
            '            int remise = 500;',
            '        }',
            '        System.out.println(remise);',
            '    }',
            '}',
          ],
          errorLineIndex: 5,
          fixOptions: [
            '        // Déclarer int remise = 0; avant le if, puis afficher remise',
            '        System.out.println("remise");',
            '        return remise;',
          ],
          correctFixIndex: 0,
          hint1: 'Où `remise` a-t-elle été déclarée ?',
          hint2: 'Elle a été déclarée à l’intérieur du bloc `{ ... }` du `if`, donc elle disparaît après l’accolade `}` de la ligne 5.',
          explanation:
            'La variable `remise` est locale au bloc `if` et n’existe plus à la ligne 6 : il faut la déclarer avant le `if`.',
          lessonRef: 'Leçon 6.3 · Définition Portée d’une variable',
        },
        {
          id: '6.3-ex4',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme utilisant deux méthodes surchargées ?',
          code: `public class SurchargeDemo {
    public static int somme(int a, int b) {
        return a + b;
    }
    public static double somme(double a, double b) {
        return a + b;
    }
    public static void main(String[] args) {
        System.out.println(somme(2, 3));
        System.out.println(somme(2.5, 1.5));
    }
}`,
          acceptedOutputs: ['5\n4.0'],
          hint1: '`somme(2, 3)` appelle la version `int` (renvoie `5`), `somme(2.5, 1.5)` appelle la version `double` (renvoie `4.0`).',
          hint2: 'Java choisit automatiquement selon les types des arguments.',
          explanation:
            'Le premier appel renvoie l’entier `5` et le second renvoie le décimal `4.0`.',
          lessonRef: 'Leçon 6.3 · Premier « C’est-à-dire »',
        },
        {
          id: '6.3-ex5',
          type: 'fill_blank',
          prompt: 'Complète la surcharge de `saluer` pour qu’elle accepte un prénom OU un prénom + une ville :',
          template: 'public static void saluer(String nom) {\n    System.out.println("Bonjour " + nom);\n}\npublic static void ___1___(String nom, ___2___ ville) {\n    System.out.println("Bonjour " + nom + " de " + ville);\n}',
          blanks: [
            { id: '1', accepted: ['saluer'], placeholder: 'nom' },
            { id: '2', accepted: ['String'], placeholder: 'type' },
          ],
          hint1: 'Dans une surcharge, les deux méthodes portent exactement le même nom.',
          hint2: 'Le nom de la ville est de type `String`.',
          explanation:
            'On garde le même nom `saluer` avec un second paramètre `String ville`.',
          lessonRef: 'Leçon 6.3 · Définition Surcharge de méthode',
        },
        {
          id: '6.3-ex6',
          type: 'qcm',
          prompt: 'Si tu veux vraiment que `ajouterBonus` augmente `maNote` dans `main`, comment dois-tu faire en Java ?',
          options: [
            'Faire que `ajouterBonus` renvoie la nouvelle note avec `return note + 2;` et écrire `maNote = ajouterBonus(maNote);`.',
            'Mettre deux `static` devant `ajouterBonus`.',
            'Donner le même nom au paramètre et à la variable.',
          ],
          correctIndex: 0,
          hint1: 'Comme `int` est passé par valeur (copie), une méthode ne peut pas changer la variable de `main` directement.',
          hint2: 'Il faut renvoyer la nouvelle valeur avec `return` et la récupérer avec `=`.',
          explanation:
            'En renvoyant le résultat calculé par `return` et en l’affectant (`maNote = ajouterBonus(maNote);`), on met bien `maNote` à jour.',
          lessonRef: 'Leçons 6.2 et 6.3',
        },
      ],
    },
    {
      id: '6.4',
      number: '6.4',
      title: 'Passer un tableau en paramètre',
      mainConcept: 'Écrire des méthodes qui analysent ou modifient un tableau (et savoir que la référence est partagée)',
      why: 'Pour écrire des algorithmes de classement réutilisables (trier des notes, calculer une moyenne, trouver un rang), tes méthodes doivent recevoir directement un tableau entier en paramètre.',
      explanation: [
        {
          kind: 'paragraph',
          text: 'Une méthode peut recevoir un tableau en paramètre comme n’importe quel autre type, par exemple `public static double moyenne(double[] notes)` — et elle peut aussi renvoyer un tableau.',
        },
        {
          kind: 'definition',
          term: 'Référence partagée (tableau en paramètre)',
          definition:
            'Contrairement à un `int` dont on envoie une copie, quand tu passes un tableau à une méthode, Java transmet son adresse mémoire : si la méthode modifie une case `t[0] = 99;`, le tableau original dans `main` est lui aussi modifié !',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que c’est un avantage immense pour les algorithmes de tri : tu écris une méthode `void trier(int[] t)` et elle range directement ton tableau en place. Mais si tu veux garder l’original intact, fais d’abord une copie du tableau.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que ta méthode connaît automatiquement la taille du tableau passé grâce à `t.length`, donc tu n’as pas besoin de passer la taille dans un 2e paramètre séparé.',
        },
      ],
      codeExample: {
        title: 'Méthodes calculant la moyenne et appliquant un bonus sur un tableau',
        filename: 'TableauMethode.java',
        language: 'java',
        code: `public class TableauMethode {
    // Lit le tableau sans le modifier
    public static double calculerMoyenne(double[] notes) {
        double somme = 0.0;
        for (double n : notes) {
            somme += n;
        }
        return somme / notes.length;
    }

    // Modifie directement les cases du tableau d'origine !
    public static void ajouterPoint(double[] notes) {
        for (int i = 0; i < notes.length; i++) {
            notes[i] = notes[i] + 1.0;
        }
    }

    public static void main(String[] args) {
        double[] classe = {10.0, 12.0, 14.0};
        System.out.println("Avant : " + calculerMoyenne(classe));
        ajouterPoint(classe);
        System.out.println("Après : " + calculerMoyenne(classe));
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 3 : public static double calculerMoyenne(double[] notes)',
            explanation:
              'Reçoit un tableau de double de n’importe quelle taille (notes.length).',
          },
          {
            lines: 'Lignes 12 à 16 : ajouterPoint(double[] notes)',
            explanation:
              'Modifie chaque case notes[i] directement dans le tableau partagé avec main.',
          },
          {
            lines: 'Lignes 20 à 22 : Avant : 12.0 / Après : 13.0',
            explanation:
              'Même si ajouterPoint est void, classe a bien été modifié en place.',
          },
        ],
      },
      exercises: [
        {
          id: '6.4-ex1',
          type: 'predict_output',
          prompt: 'Attention à la référence partagée ! Qu’affiche ce programme ?',
          code: `public class ModifTableau {
    public static void razPremier(int[] t) {
        t[0] = 0;
    }
    public static void main(String[] args) {
        int[] prix = {1500, 2000};
        razPremier(prix);
        System.out.println(prix[0]);
    }
}`,
          acceptedOutputs: ['0'],
          hint1: 'Un tableau passé en paramètre partage le même emplacement mémoire que dans `main`.',
          hint2: 'Modifier `t[0]` modifie donc directement `prix[0]`.',
          explanation:
            'Contrairement à un `int`, un tableau est passé par référence : `t[0] = 0` modifie `prix[0]` dans `main`, qui affiche `0`.',
          lessonRef: 'Leçon 6.4 · Définition Référence partagée',
        },
        {
          id: '6.4-ex2',
          type: 'fill_blank',
          prompt: 'Complète l’en-tête de cette méthode qui reçoit un tableau d’entiers `t` et renvoie son plus grand élément :',
          template: 'public static ___1___ trouverMax(___2___[] t) {\n    int max = t[0];\n    for (int i = 1; i < t.length; i++) {\n        if (t[i] > max) max = t[i];\n    }\n    return max;\n}',
          blanks: [
            { id: '1', accepted: ['int'], placeholder: 'retour' },
            { id: '2', accepted: ['int'], placeholder: 'type' },
          ],
          hint1: 'Le tableau contient des `int`, et le maximum est un `int`.',
          hint2: 'Le paramètre tableau d’entiers s’écrit `int[] t`.',
          explanation:
            'La signature complète est `public static int trouverMax(int[] t)`.',
          lessonRef: 'Leçon 6.4 · Exemple TableauMethode.java',
        },
        {
          id: '6.4-ex3',
          type: 'qcm',
          prompt: 'Pourquoi n’est-il pas obligatoire d’ajouter un paramètre `int taille` à `calculerMoyenne(double[] notes)` ?',
          options: [
            'Parce que le tableau porte déjà sa propre taille dans `notes.length`.',
            'Parce que tous les tableaux ont taille 10.',
            'Parce que Java devine combien de variables existent.',
          ],
          correctIndex: 0,
          hint1: 'Relis le deuxième « C’est-à-dire » de la leçon.',
          hint2: '`notes.length` donne automatiquement le nombre de cases du tableau reçu.',
          explanation:
            'Chaque tableau Java connaît sa longueur via `.length`, ce qui évite de passer la taille à part.',
          lessonRef: 'Leçon 6.4 · Deuxième « C’est-à-dire »',
        },
        {
          id: '6.4-ex4',
          type: 'find_error',
          prompt: 'Cette méthode essaie d’appeler `sommeTab` depuis `main`, mais il y a une erreur à l’appel. Repère la ligne fautive :',
          lines: [
            'public class AppelTab {',
            '    public static int sommeTab(int[] t) {',
            '        int s = 0; for (int v : t) s += v; return s;',
            '    }',
            '    public static void main(String[] args) {',
            '        int[] a = {5, 10};',
            '        System.out.println(sommeTab(a[]));',
            '    }',
            '}',
          ],
          errorLineIndex: 6,
          fixOptions: [
            '        System.out.println(sommeTab(a));',
            '        System.out.println(sommeTab(int[] a));',
            '        System.out.println(sommeTab(a[0]));',
          ],
          correctFixIndex: 0,
          hint1: 'À l’appel, on passe simplement le nom de la variable tableau, sans crochets.',
          hint2: 'Regarde la ligne 7 : `a[]` est invalide ; écris `sommeTab(a)`.',
          explanation:
            'On passe le nom du tableau sans crochets lors de l’appel : `sommeTab(a)`.',
          lessonRef: 'Leçon 6.4 · Ligne 20 de TableauMethode.java',
        },
        {
          id: '6.4-ex5',
          type: 'predict_output',
          prompt: 'Qu’affiche ce code ?',
          code: `public class ComptePositifs {
    public static int compterPositifs(int[] tab) {
        int c = 0;
        for (int x : tab) {
            if (x > 0) c++;
        }
        return c;
    }
    public static void main(String[] args) {
        int[] val = {-3, 5, 0, 12, -1};
        System.out.println(compterPositifs(val));
    }
}`,
          acceptedOutputs: ['2'],
          hint1: 'Attention : `0 > 0` est faux (`>` strict) !',
          hint2: 'Seuls `5` et `12` sont strictement positifs.',
          explanation:
            'Il y a `2` nombres strictement positifs (`5` et `12`).',
          lessonRef: 'Leçon 6.4 · Exemple TableauMethode.java',
        },
        {
          id: '6.4-ex6',
          type: 'qcm',
          prompt: 'Comment se comporte `int x` comparé à `int[] tab` lorsqu’on les passe à une méthode ?',
          options: [
            '`x` est copié (la méthode ne peut pas modifier le `x` de `main`), alors que `tab` partage son tableau en mémoire (la méthode peut modifier `tab[i]`).',
            'Les deux sont copiés à l’identique.',
            'Les deux sont modifiés en place.',
          ],
          correctIndex: 0,
          hint1: 'Compare la leçon 6.3 et la définition Référence partagée de 6.4.',
          hint2: 'Type primitif = copie de valeur ; Tableau = référence partagée.',
          explanation:
            'Les types primitifs (`int`, `double`) sont copiés par valeur, tandis que les tableaux transmettent leur référence mémoire.',
          lessonRef: 'Leçons 6.3 et 6.4',
        },
      ],
    },
    {
      id: '6.5',
      number: '6.5',
      title: 'Conversion de bases numériques (2, 10 et 16)',
      mainConcept: 'Convertir un entier décimal en binaire ou hexadécimal et inversement avec Integer',
      why: 'En informatique, les machines travaillent en base 2 (binaire) et les codes couleurs ou adresses s’écrivent en base 16 (hexadécimal) ; Java propose des méthodes intégrées dans `Integer` pour passer instantanément d’une base à l’autre.',
      explanation: [
        {
          kind: 'definition',
          term: 'Base numérique (base 10, base 2, base 16)',
          definition:
            'Le système utilisé pour compter : la base 10 (décimale, chiffres 0–9), la base 2 (binaire, uniquement 0 et 1) et la base 16 (hexadécimale, chiffres 0–9 puis lettres A–F pour 10 à 15).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que le nombre `13` (en base 10) s’écrit `"1101"` en binaire (8 + 4 + 0 + 1) et `"d"` (ou `"D"`) en hexadécimal — c’est exactement le même nombre écrit dans trois alphabets différents !',
        },
        {
          kind: 'comparison_table',
          headers: ['Conversion voulue', 'Méthode Java', 'Exemple et résultat'],
          rows: [
            ['Base 10 → Base 2 (String)', 'Integer.toBinaryString(n)', 'Integer.toBinaryString(13) → "1101"'],
            ['Base 10 → Base 16 (String)', 'Integer.toHexString(n)', 'Integer.toHexString(255) → "ff"'],
            ['Base 2 → Base 10 (int)', 'Integer.parseInt(texte, 2)', 'Integer.parseInt("1101", 2) → 13'],
            ['Base 16 → Base 10 (int)', 'Integer.parseInt(texte, 16)', 'Integer.parseInt("ff", 16) → 255'],
          ],
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que lorsqu’on passe du binaire ou de l’hexadécimal vers un `int` décimal, on passe deux arguments à `Integer.parseInt(texte, base)` : le texte à lire ET la base d’origine (`2` ou `16`).',
        },
        {
          kind: 'note',
          title: 'Majuscules en hexadécimal',
          items: [
            '`Integer.toHexString(255)` renvoie `"ff"` en minuscules. Si tu veux l’afficher en majuscules (`"FF"`), ajoute `.toUpperCase()` !',
            '`Integer.parseInt("FF", 16)` et `Integer.parseInt("ff", 16)` fonctionnent tous les deux.',
          ],
        },
      ],
      codeExample: {
        title: 'Convertir un nombre entre les bases 10, 2 et 16',
        filename: 'ConversionBases.java',
        language: 'java',
        code: `public class ConversionBases {
    public static void main(String[] args) {
        int nombre = 42;

        // Base 10 -> Base 2 et Base 16 (renvoient des String)
        String binaire = Integer.toBinaryString(nombre);
        String hexa = Integer.toHexString(nombre).toUpperCase();

        System.out.println("42 en binaire : " + binaire);
        System.out.println("42 en hexa    : " + hexa);

        // Base 2 -> Base 10 et Base 16 -> Base 10 (renvoient des int)
        int depuisBin = Integer.parseInt("101010", 2);
        int depuisHex = Integer.parseInt("2A", 16);

        System.out.println("101010 (base 2) -> " + depuisBin);
        System.out.println("2A (base 16)    -> " + depuisHex);
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 6 : Integer.toBinaryString(nombre);',
            explanation:
              'Convertit 42 en sa représentation binaire sous forme de texte : "101010".',
          },
          {
            lines: 'Ligne 7 : Integer.toHexString(nombre).toUpperCase();',
            explanation:
              'Convertit 42 en "2a" puis .toUpperCase() le met en majuscules : "2A".',
          },
          {
            lines: 'Lignes 13 et 14 : Integer.parseInt(..., 2) et Integer.parseInt(..., 16)',
            explanation:
              'Lit les textes en précisant la base source (2 ou 16) et retrouve l’entier décimal 42.',
          },
        ],
      },
      exercises: [
        {
          id: '6.5-ex1',
          type: 'fill_blank',
          prompt: 'Convertis le nombre décimal `25` en binaire (chaîne de texte) :',
          template: 'String bin = ___1___.___2___(25);',
          blanks: [
            { id: '1', accepted: ['Integer'], placeholder: 'classe' },
            { id: '2', accepted: ['toBinaryString'], placeholder: 'méthode' },
          ],
          hint1: 'Toutes ces méthodes de conversion de base se trouvent dans la classe `Integer`.',
          hint2: '« Vers chaîne binaire » se dit `toBinaryString`.',
          explanation:
            '`Integer.toBinaryString(25)` renvoie `"11001"`.',
          lessonRef: 'Leçon 6.5 · Tableau des conversions de base',
        },
        {
          id: '6.5-ex2',
          type: 'predict_output',
          prompt: 'Qu’affiche ce code ?',
          code: `public class BinVersDec {
    public static void main(String[] args) {
        int val = Integer.parseInt("1010", 2);
        System.out.println(val);
    }
}`,
          acceptedOutputs: ['10'],
          hint1: 'En base 2, `"1010"` vaut `1*8 + 0*4 + 1*2 + 0*1`.',
          hint2: '8 + 2 = 10.',
          explanation:
            '`"1010"` en binaire représente `10` en base 10.',
          lessonRef: 'Leçon 6.5 · Tableau des conversions de base',
        },
        {
          id: '6.5-ex3',
          type: 'qcm',
          prompt: 'Quelle instruction convertit la chaîne hexadécimale `"1F"` en entier décimal (`31`) ?',
          options: [
            'Integer.toHexString("1F")',
            'Integer.parseInt("1F", 16)',
            'Integer.parseInt("1F", 2)',
          ],
          correctIndex: 1,
          hint1: 'On part d’une `String` vers un `int` : il faut `parseInt`.',
          hint2: 'Comme `"1F"` est en hexadécimal (base 16), le deuxième argument est `16`.',
          explanation:
            '`Integer.parseInt("1F", 16)` lit `"1F"` en base 16 et renvoie `31`.',
          lessonRef: 'Leçon 6.5 · Deuxième « C’est-à-dire »',
        },
        {
          id: '6.5-ex4',
          type: 'predict_output',
          prompt: 'Qu’affiche ce code ?',
          code: `public class HexDemo {
    public static void main(String[] args) {
        System.out.println(Integer.toHexString(15).toUpperCase());
    }
}`,
          acceptedOutputs: ['F'],
          hint1: 'En hexadécimal, 10=A, 11=B, 12=C, 13=D, 14=E, 15=?',
          hint2: '`.toUpperCase()` transforme `"f"` en majuscule.',
          explanation:
            '15 en base 16 s’écrit `"f"`, et `.toUpperCase()` affiche `"F"`.',
          lessonRef: 'Leçon 6.5 · Note Majuscules en hexadécimal',
        },
        {
          id: '6.5-ex5',
          type: 'find_error',
          prompt: 'Ce code essaie de lire `"101"` comme un nombre binaire (`5`), mais il lit `"101"` en base 10 (`101`) ! Trouve la ligne et sa correction :',
          lines: [
            'public class LectureBin {',
            '    public static void main(String[] args) {',
            '        String bits = "101";',
            '        int resultat = Integer.parseInt(bits);',
            '        System.out.println(resultat);',
            '    }',
            '}',
          ],
          errorLineIndex: 3,
          fixOptions: [
            '        int resultat = Integer.parseInt(bits, 2);',
            '        int resultat = Integer.toBinaryString(bits);',
            '        int resultat = Integer.parseInt(bits, 16);',
          ],
          correctFixIndex: 0,
          hint1: 'Sans 2e argument, `Integer.parseInt(bits)` suppose que `bits` est écrit en base 10 !',
          hint2: 'Ajoute `, 2` pour indiquer que `"101"` est en base 2.',
          explanation:
            'Il faut préciser la base `, 2` : `Integer.parseInt(bits, 2)` donne `5`.',
          lessonRef: 'Leçon 6.5 · Deuxième « C’est-à-dire »',
        },
        {
          id: '6.5-ex6',
          type: 'qcm',
          prompt: 'Quel type renvoient `Integer.toBinaryString(...)` et `Integer.toHexString(...)` ?',
          options: ['int', 'String', 'boolean'],
          correctIndex: 1,
          hint1: 'Leur nom contient le mot `String` !',
          hint2: 'En hexadécimal on a des lettres (`A` à `F`), et en binaire un nombre commence parfois par plusieurs chiffres longs : c’est du texte `String`.',
          explanation:
            'Les deux méthodes renvoient une chaîne de caractères `String`.',
          lessonRef: 'Leçon 6.5 · Tableau des conversions de base',
        },
      ],
    },
  ],
  miniProjects: [
    {
      id: 'mp-6.1',
      number: '6.1',
      title: 'Bibliothèque de conversions réutilisables',
      summary:
        'Regroupe dans une même classe trois méthodes `static` réutilisables (`fcfaVersEur`, `celsiusVersFahrenheit`, `decimalVersBinaire`) et appelle-les depuis `main`.',
      competencies: [
        'Découper un programme en méthodes static avec return',
        'Combiner conversions de devises, d’unités et de bases numériques',
      ],
      challenge: {
        id: 'mp-6.1-challenge',
        type: 'vscode_challenge',
        title: 'Défi VS Code : Bibliothèque de conversions',
        prompt:
          'Crée `BibliothequeConversions.java` avec les 3 méthodes `fcfaVersEur(int fcfa)`, `celsiusVersFahrenheit(double c)` et `decimalVersBinaire(int n)`. Dans `main`, lis un `int fcfa`, un `double c` et un `int n`, appelle tes 3 méthodes et affiche exactement les 3 lignes attendues.',
        filename: 'BibliothequeConversions.java',
        skeletonCode: `import java.util.Locale;
import java.util.Scanner;

public class BibliothequeConversions {
    // 1. public static double fcfaVersEur(int fcfa) -> fcfa / 655.957
    // 2. public static double celsiusVersFahrenheit(double c) -> c * 9.0 / 5.0 + 32.0
    // 3. public static String decimalVersBinaire(int n) -> Integer.toBinaryString(n)

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        int fcfa = sc.nextInt();
        double c = sc.nextDouble();
        int n = sc.nextInt();

        // Appelle tes 3 méthodes et affiche avec printf / println

        sc.close();
    }
}`,
        tests: [
          {
            id: 't1',
            label: 'Test 1 : 655957 FCFA, 25.0 °C, 13 en binaire',
            input: '655957\n25.0\n13',
            expectedOutput: 'EUR : 1000.00\nF : 77.0\nBIN : 1101',
          },
          {
            id: 't2',
            label: 'Test 2 : 10000 FCFA, 30.5 °C, 42 en binaire',
            input: '10000\n30.5\n42',
            expectedOutput: 'EUR : 15.24\nF : 86.9\nBIN : 101010',
          },
        ],
        hint1:
          'Chaque méthode fait simplement son calcul et le renvoie avec `return`.',
        hint2:
          'Dans `main`, affiche avec `System.out.printf(Locale.US, "EUR : %.2f%n", fcfaVersEur(fcfa));`, `"F : %.1f%n"` et `System.out.println("BIN : " + decimalVersBinaire(n));`.',
        explanation:
          'Isoler chaque conversion dans sa propre méthode rend `main` court, lisible et réutilisable dans n’importe quel autre projet.',
        solutionCode: `import java.util.Locale;
import java.util.Scanner;

public class BibliothequeConversions {
    public static double fcfaVersEur(int fcfa) {
        return fcfa / 655.957;
    }

    public static double celsiusVersFahrenheit(double c) {
        return c * 9.0 / 5.0 + 32.0;
    }

    public static String decimalVersBinaire(int n) {
        return Integer.toBinaryString(n);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        int fcfa = sc.nextInt();
        double c = sc.nextDouble();
        int n = sc.nextInt();

        System.out.printf(Locale.US, "EUR : %.2f%n", fcfaVersEur(fcfa));
        System.out.printf(Locale.US, "F : %.1f%n", celsiusVersFahrenheit(c));
        System.out.println("BIN : " + decimalVersBinaire(n));

        sc.close();
    }
}`,
        solutionExplanation:
          'Les 3 méthodes `static` encapsulent chacune une formule ou une conversion de base et renvoient directement leur résultat à `main`.',
        lessonRef: 'Leçons 6.1, 6.2 et 6.5',
      },
    },
    {
      id: 'mp-6.2',
      number: '6.2',
      title: 'Méthode estPalindrome',
      summary:
        'Écris une méthode `boolean estPalindrome(String mot)` qui compare un mot de gauche à droite et de droite à gauche (en ignorant les majuscules) pour vérifier s’il se lit dans les deux sens.',
      competencies: [
        'Écrire une méthode booléenne avec return anticipé',
        'Parcourir une String avec length() et charAt(i)',
      ],
      challenge: {
        id: 'mp-6.2-challenge',
        type: 'vscode_challenge',
        title: 'Défi VS Code : Méthode estPalindrome',
        prompt:
          'Crée `PalindromeDemo.java`. Écris une méthode `public static boolean estPalindrome(String mot)` qui met d’abord le mot en minuscules (`mot.toLowerCase()`), puis compare les caractères symétriques `charAt(i)` et `charAt(n - 1 - i)` de `0` à `n / 2`. Dans `main`, lis un mot et affiche `Palindrome` si vrai, `Non palindrome` sinon.',
        filename: 'PalindromeDemo.java',
        skeletonCode: `import java.util.Scanner;

public class PalindromeDemo {
    public static boolean estPalindrome(String mot) {
        String s = mot.toLowerCase();
        int n = s.length();
        // Compare s.charAt(i) et s.charAt(n - 1 - i) pour i < n / 2
        // Dès qu'une paire diffère, renvoie false ; sinon renvoie true à la fin
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String mot = sc.nextLine();

        if (estPalindrome(mot)) {
            System.out.println("Palindrome");
        } else {
            System.out.println("Non palindrome");
        }

        sc.close();
    }
}`,
        tests: [
          {
            id: 't1',
            label: 'Mot palindrome avec majuscule ("Radar")',
            input: 'Radar',
            expectedOutput: 'Palindrome',
          },
          {
            id: 't2',
            label: 'Mot non palindrome ("Douala")',
            input: 'Douala',
            expectedOutput: 'Non palindrome',
          },
        ],
        hint1:
          'Souviens-toi de la boucle d’inversion à la leçon 5.3 (`i < n / 2`) : ici on ne fait pas d’échange, on teste `if (s.charAt(i) != s.charAt(n - 1 - i)) return false;` !',
        hint2:
          'Si la boucle se termine sans jamais avoir trouvé de différence, `return true;` après la boucle confirme que c’est un palindrome.',
        explanation:
          'Dès qu’un caractère de gauche diffère de son miroir à droite, `return false;` sort immédiatement de la méthode ; sinon tous les couples correspondent et `return true;` s’exécute.',
        solutionCode: `import java.util.Scanner;

public class PalindromeDemo {
    public static boolean estPalindrome(String mot) {
        String s = mot.toLowerCase();
        int n = s.length();
        for (int i = 0; i < n / 2; i++) {
            if (s.charAt(i) != s.charAt(n - 1 - i)) {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String mot = sc.nextLine();

        if (estPalindrome(mot)) {
            System.out.println("Palindrome");
        } else {
            System.out.println("Non palindrome");
        }

        sc.close();
    }
}`,
        solutionExplanation:
          'La comparaison symétrique sur la première moitié du mot en minuscules permet de répondre immédiatement `false` au premier décalage ou `true` à la fin.',
        lessonRef: 'Leçons 5.3 et 6.2',
      },
    },
  ],
};
