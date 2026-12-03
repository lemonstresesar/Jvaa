import type { Level } from '../types/curriculum';

export const level4: Level = {
  id: 'niveau-4',
  number: 4,
  title: 'Les boucles',
  subtitle: 'Répéter, accumuler et trouver le min / max d’une série',
  objective:
    'Automatiser les répétitions avec for, while et do-while, compter et accumuler des valeurs, et trouver le minimum, le maximum et la moyenne d’une série saisie.',
  status: 'available',
  lessons: [
    {
      id: '4.1',
      number: '4.1',
      title: 'La boucle for',
      mainConcept: 'Répéter un bloc d’instructions un nombre connu de fois avec for',
      why: 'Afficher les 10 lignes d’une table de multiplication ou lire les notes de 30 élèves en copiant-collant 30 fois le même code serait interminable ; la boucle `for` répète automatiquement une action autant de fois que tu le décides.',
      explanation: [
        {
          kind: 'definition',
          term: 'Boucle (itération)',
          definition:
            'Une structure qui exécute plusieurs fois le même bloc d’instructions `{ ... }` tant qu’une condition reste vraie. Chaque passage dans la boucle s’appelle un tour (ou une itération).',
        },
        {
          kind: 'definition',
          term: 'Boucle for',
          definition:
            'La boucle idéale quand tu sais à l’avance combien de tours tu veux faire. Son en-tête réunit trois parties séparées par des points-virgules : `for (départ; condition; pas)`.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `for (int i = 1; i <= 5; i++)` signifie : « pars de `i = 1`, continue tant que `i <= 5`, et ajoute `1` à `i` après chaque tour » (`i++` veut dire `i = i + 1`).',
        },
        {
          kind: 'comparison_table',
          headers: ['Partie de for', 'Exemple', 'Quand s’exécute-t-elle ?'],
          rows: [
            ['Initialisation', 'int i = 1', 'Une seule fois au tout début, avant le 1er tour'],
            ['Condition', 'i <= 5', 'Vérifiée avant CHAQUE tour (si false, la boucle s’arrête)'],
            ['Incrémentation (pas)', 'i++ (ou i += 2)', 'À la fin de CHAQUE tour, juste avant de retester la condition'],
          ],
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que tu peux aussi compter à rebours avec `i--` (par exemple `for (int i = 5; i >= 1; i--)`) ou avancer de 2 en 2 avec `i += 2`.',
        },
        {
          kind: 'note',
          title: 'Attention au piège du point-virgule et de la boucle infinie',
          items: [
            'Comme pour `if`, ne mets jamais de `;` juste après `for (...)` avant l’accolade `{`.',
            'Vérifie toujours que ton compteur finit par rendre la condition fausse, sinon le programme tourne à l’infini.',
          ],
        },
      ],
      codeExample: {
        title: 'Afficher les prix de 1 à 5 sacs de riz au marché',
        filename: 'BoucleForPrix.java',
        language: 'java',
        code: `public class BoucleForPrix {
    public static void main(String[] args) {
        int prixUnitaire = 22500;

        // Répète pour i allant de 1 jusqu'à 5 inclus
        for (int i = 1; i <= 5; i++) {
            int total = i * prixUnitaire;
            System.out.println(i + " sac(s) : " + total + " FCFA");
        }
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 6 : for (int i = 1; i <= 5; i++) {',
            explanation:
              'Crée la variable compteur i à 1. Tant que i <= 5, le bloc entre { et } s’exécute, puis i++ augmente i de 1.',
          },
          {
            lines: 'Ligne 7 : int total = i * prixUnitaire;',
            explanation:
              'Calcule le prix pour i sacs (22500 au 1er tour, 45000 au 2e, ..., 112500 au 5e).',
          },
          {
            lines: 'Ligne 8 : System.out.println(...);',
            explanation:
              'Affiche une ligne par tour de boucle (5 lignes au total). Après le tour i = 5, i passe à 6, 6 <= 5 est faux, la boucle s’arrête.',
          },
        ],
      },
      exercises: [
        {
          id: '4.1-ex1',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `public class Compte {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            System.out.println("Tour " + i);
        }
    }
}`,
          acceptedOutputs: ['Tour 1\nTour 2\nTour 3'],
          hint1: '`i` commence à 1 et s’arrête dès qu’il dépasse 3 (`i <= 3`).',
          hint2: 'Les valeurs prises par `i` dans la boucle sont 1, 2 puis 3.',
          explanation:
            'La boucle exécute `println` pour `i = 1`, `i = 2` et `i = 3`, soit 3 lignes.',
          lessonRef: 'Leçon 4.1 · Tableau des 3 parties de for',
        },
        {
          id: '4.1-ex2',
          type: 'fill_blank',
          prompt: 'Complète cette boucle `for` pour afficher les nombres pairs de 2 à 8 inclus (`2, 4, 6, 8`) :',
          template: 'for (int i = 2; i ___1___ 8; i ___2___ 2) {\n    System.out.println(i);\n}',
          blanks: [
            { id: '1', accepted: ['<='], placeholder: 'op' },
            { id: '2', accepted: ['+='], placeholder: 'pas' },
          ],
          hint1: '8 doit être inclus dans l’affichage : quel opérateur compare `i` à 8 ?',
          hint2: 'Pour avancer de 2 en 2, on écrit `i += 2`.',
          explanation:
            '`i <= 8` inclut 8, et `i += 2` fait passer `i` de 2 à 4, 6 puis 8.',
          lessonRef: 'Leçon 4.1 · Deuxième « C’est-à-dire »',
        },
        {
          id: '4.1-ex3',
          type: 'qcm',
          prompt: 'Combien de fois s’exécute la boucle `for (int i = 0; i < 5; i++)` ?',
          options: ['4 fois', '5 fois (pour i = 0, 1, 2, 3, 4)', '6 fois'],
          correctIndex: 1,
          hint1: 'Compte sur tes doigts : 0, 1, 2, 3, 4.',
          hint2: 'Quand `i` devient 5, `5 < 5` est faux donc la boucle s’arrête avant le 6e tour.',
          explanation:
            'De `0` à `< 5`, il y a exactement 5 valeurs (0, 1, 2, 3, 4). C’est la forme la plus courante en Java.',
          lessonRef: 'Leçon 4.1 · Premier « C’est-à-dire »',
        },
        {
          id: '4.1-ex4',
          type: 'find_error',
          prompt: 'Cette boucle est infinie ! Repère la ligne fautive et choisis la correction qui compte à rebours de 5 à 1 :',
          lines: [
            'public class Rebours {',
            '    public static void main(String[] args) {',
            '        for (int i = 5; i >= 1; i++) {',
            '            System.out.println(i);',
            '        }',
            '    }',
            '}',
          ],
          errorLineIndex: 2,
          fixOptions: [
            '        for (int i = 5; i >= 1; i--) {',
            '        for (int i = 5; i <= 1; i++) {',
            '        for (int i = 1; i >= 5; i--) {',
          ],
          correctFixIndex: 0,
          hint1: '`i` part de 5 et augmente (`i++`) : il sera toujours `>= 1` !',
          hint2: 'Pour descendre de 5 vers 1, il faut diminuer `i` avec `i--`.',
          explanation:
            'En écrivant `i--`, `i` passe par 5, 4, 3, 2, 1 puis 0, ce qui arrête la boucle.',
          lessonRef: 'Leçon 4.1 · Deuxième « C’est-à-dire » et Note',
        },
        {
          id: '4.1-ex5',
          type: 'predict_output',
          prompt: 'Qu’affiche ce compte à rebours ?',
          code: `public class Depart {
    public static void main(String[] args) {
        for (int k = 3; k >= 1; k--) {
            System.out.println(k);
        }
        System.out.println("Go !");
    }
}`,
          acceptedOutputs: ['3\n2\n1\nGo !'],
          hint1: '`"Go !"` est en dehors de la boucle `for` : il ne s’affiche qu’une fois tout à la fin.',
          hint2: '`k` prend les valeurs 3, 2, 1 avant que `k >= 1` devienne faux.',
          explanation:
            'La boucle affiche 3, 2, 1, puis une fois terminée, le programme affiche `Go !`.',
          lessonRef: 'Leçon 4.1 · Exemple BoucleForPrix.java',
        },
        {
          id: '4.1-ex6',
          type: 'order_lines',
          prompt: 'Remets ces lignes dans le bon ordre pour afficher 4 fois `"Merci"` :',
          lines: [
            '    System.out.println("Merci");',
            'for (int i = 0; i < 4; i++) {',
            '}',
          ],
          correctOrder: [1, 0, 2],
          hint1: 'L’en-tête `for (...) {` ouvre le bloc.',
          hint2: 'L’instruction `println` est à l’intérieur, suivie de `}`.',
          explanation:
            'On ouvre `for`, on écrit l’action répétée à l’intérieur, puis on referme `}`.',
          lessonRef: 'Leçon 4.1 · Exemple BoucleForPrix.java',
        },
      ],
    },
    {
      id: '4.2',
      number: '4.2',
      title: 'Les boucles while et do-while',
      mainConcept: 'Répéter tant qu’une condition reste vraie quand on ne connaît pas le nombre de tours à l’avance',
      why: 'Quand un utilisateur saisit des prix au clavier jusqu’à taper `0` pour terminer, ou recommence tant que son code PIN est faux, tu ne sais pas combien d’essais il fera : `while` et `do-while` gèrent ces cas.',
      explanation: [
        {
          kind: 'definition',
          term: 'Boucle while (« tant que »)',
          definition:
            'Teste la condition AVANT le premier tour : si la condition est vraie, elle exécute le bloc puis recommence ; si la condition est déjà fausse au départ, le bloc ne s’exécute jamais (0 tour).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `while` est la boucle parfaite pour lire des saisies jusqu’à une valeur d’arrêt (appelée sentinelle, par exemple `-1` ou `0`) : si l’utilisateur tape directement `-1`, on s’arrête sans rien traiter.',
        },
        {
          kind: 'definition',
          term: 'Boucle do-while (« faire ... tant que »)',
          definition:
            'Exécute d’abord le bloc AU MOINS UNE FOIS, puis teste la condition tout à la fin après `while (...);` (avec un point-virgule obligatoire à la fin).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que la différence entre `while` et `do-while` tient en une question : « Est-ce que je dois exécuter le bloc au moins 1 fois même si la condition est fausse au début ? » (Oui → `do-while`, par exemple pour redemander une note tant qu’elle est hors de `[0, 20]` ; Non → `while`).',
        },
        {
          kind: 'comparison_table',
          headers: ['Boucle', 'Quand la condition est testée', 'Nombre minimal de tours'],
          rows: [
            ['for', 'Avant chaque tour (compteur connu)', '0 tour'],
            ['while', 'Avant chaque tour (condition libre)', '0 tour'],
            ['do-while', 'Après chaque tour', '1 tour minimum'],
          ],
        },
      ],
      codeExample: {
        title: 'Valider une note sur 20 avec do-while',
        filename: 'ValidationNote.java',
        language: 'java',
        code: `import java.util.Locale;
import java.util.Scanner;

public class ValidationNote {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);
        double note;

        // On demande au moins une fois, et on recommence tant que la note est invalide
        do {
            System.out.print("Saisis une note entre 0 et 20 : ");
            note = sc.nextDouble();
        } while (note < 0 || note > 20);

        System.out.println("Note enregistrée : " + note + "/20");
        sc.close();
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 8 : double note;',
            explanation:
              'Déclare la variable note AVANT le do { ... } pour pouvoir l’utiliser dans le while (...) à la ligne 14.',
          },
          {
            lines: 'Lignes 11 à 14 : do { ... } while (note < 0 || note > 20);',
            explanation:
              'Lit une note au moins une fois. Tant que note < 0 OU note > 20, Java remonte au do et redemande.',
          },
          {
            lines: 'Ligne 14 : ... ;',
            explanation:
              'Remarque le point-virgule ; obligatoire juste après while (...) dans un do-while.',
          },
        ],
      },
      exercises: [
        {
          id: '4.2-ex1',
          type: 'qcm',
          prompt: 'Quelle est la différence principale entre `while` et `do-while` ?',
          options: [
            '`while` est uniquement pour les entiers.',
            '`do-while` exécute son bloc au moins 1 fois avant de tester la condition ; `while` teste avant le 1er tour.',
            '`do-while` ne s’arrête jamais.',
          ],
          correctIndex: 1,
          hint1: 'Regarde où est placée la condition dans chacun des deux.',
          hint2: 'Dans `do { ... } while (...);`, le test est à la fin.',
          explanation:
            '`do-while` garantit au moins une exécution du bloc, alors que `while` peut faire 0 tour si la condition est fausse d’entrée.',
          lessonRef: 'Leçon 4.2 · Tableau comparatif et deuxième « C’est-à-dire »',
        },
        {
          id: '4.2-ex2',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `public class TestWhile {
    public static void main(String[] args) {
        int essai = 10;
        while (essai < 5) {
            System.out.println("Dans while");
        }
        do {
            System.out.println("Dans do-while");
        } while (essai < 5);
    }
}`,
          acceptedOutputs: ['Dans do-while'],
          hint1: '`10 < 5` est faux dès le départ.',
          hint2: 'Le `while` fait 0 tour, tandis que le `do-while` s’exécute une fois avant de tester `10 < 5`.',
          explanation:
            '`essai < 5` étant faux, `while` n’affiche rien et `do-while` affiche une seule fois `Dans do-while`.',
          lessonRef: 'Leçon 4.2 · Définitions while et do-while',
        },
        {
          id: '4.2-ex3',
          type: 'fill_blank',
          prompt: 'Complète ce `while` qui double `montant` tant qu’il reste inférieur à `5000` :',
          template: 'int montant = 1000;\n___1___ (montant < 5000) {\n    montant = montant * 2;\n}',
          blanks: [{ id: '1', accepted: ['while'], placeholder: 'mot-clé' }],
          hint1: 'En anglais, « tant que » se dit `while`.',
          hint2: 'Il n’y a qu’un seul mot-clé avant la parenthèse.',
          explanation: 'La syntaxe exacte est `while (montant < 5000)`.',
          lessonRef: 'Leçon 4.2 · Définition Boucle while',
        },
        {
          id: '4.2-ex4',
          type: 'find_error',
          prompt: 'Ce `do-while` ne compile pas. Repère la ligne fautive et choisis la correction :',
          lines: [
            'public class Pin {',
            '    public static void main(String[] args) {',
            '        int code = 1234;',
            '        do {',
            '            System.out.println("Vérification...");',
            '        } while (code != 1234)',
            '    }',
            '}',
          ],
          errorLineIndex: 5,
          fixOptions: [
            '        } while (code != 1234);',
            '        } while (code != 1234) {',
            '        } do (code != 1234);',
          ],
          correctFixIndex: 0,
          hint1: 'Regarde la toute fin de la ligne 6.',
          hint2: 'Contrairement à `while (...) { ... }`, la fin d’un `do-while` demande un point-virgule `;`.',
          explanation:
            'Un `do { ... } while (...);` se termine obligatoirement par `;`.',
          lessonRef: 'Leçon 4.2 · Définition do-while et ligne 14 de ValidationNote.java',
        },
        {
          id: '4.2-ex5',
          type: 'predict_output',
          prompt: 'Combien affiche `System.out.println(x);` à la fin ?',
          code: `public class Doubler {
    public static void main(String[] args) {
        int x = 1;
        while (x < 10) {
            x = x * 2;
        }
        System.out.println(x);
    }
}`,
          acceptedOutputs: ['16'],
          hint1: 'Suis la valeur de `x` tour par tour : 1 → 2 → 4 → 8 → ...',
          hint2: 'Quand `x` vaut 8, `8 < 10` est encore vrai ! Il refait donc `8 * 2 = 16`, puis `16 < 10` devient faux.',
          explanation:
            '`x` prend les valeurs 1, 2, 4, 8 puis 16. À 16, la condition `x < 10` est fausse : la boucle s’arrête et affiche `16`.',
          lessonRef: 'Leçon 4.2 · Définition Boucle while',
        },
        {
          id: '4.2-ex6',
          type: 'qcm',
          prompt: 'Pourquoi la variable `note` de `ValidationNote.java` est-elle déclarée AVANT le bloc `do { ... }` ?',
          options: [
            'Parce qu’une variable créée à l’intérieur des accolades `{ ... }` n’existe plus au moment du `while (...)` dehors.',
            'Parce que Java interdit de déclarer des `double` dans une boucle.',
            'Uniquement pour faire joli.',
          ],
          correctIndex: 0,
          hint1: 'Relis l’explication de la ligne 8 dans `ValidationNote.java`.',
          hint2: 'La condition `while (...)` se trouve à l’extérieur du bloc `{ ... }`.',
          explanation:
            'Une variable déclarée à l’intérieur d’un bloc `{ ... }` n’est visible qu’à l’intérieur : pour la tester dans `while (...)`, elle doit être déclarée avant le `do`.',
          lessonRef: 'Leçon 4.2 · Ligne par ligne de ValidationNote.java (ligne 8)',
        },
      ],
    },
    {
      id: '4.3',
      number: '4.3',
      title: 'break et continue dans une boucle',
      mainConcept: 'Sortir prématurément d’une boucle avec break ou sauter au tour suivant avec continue',
      why: 'Parfois tu trouves ce que tu cherches dès le 2e tour (inutile de continuer les 100 autres), ou tu veux ignorer une saisie négative sans casser toute la boucle : `break` et `continue` te donnent ce contrôle fin.',
      explanation: [
        {
          kind: 'definition',
          term: 'break (dans une boucle)',
          definition:
            'Interrompt immédiatement et définitivement la boucle en cours : Java sort de la boucle et passe directement à l’instruction qui suit l’accolade fermante `}`.',
        },
        {
          kind: 'definition',
          term: 'continue',
          definition:
            'Interrompt uniquement le tour actuel et saute immédiatement au tour suivant de la boucle (sans exécuter les lignes qui restent en dessous dans ce tour).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `break` appuie sur « Stop définitif » (tu sors de la boucle), alors que `continue` appuie sur « Passer au suivant » (tu restes dans la boucle pour les tours d’après).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que dans une boucle `for`, `continue` exécute bien l’incrémentation (`i++`) avant de tester le tour suivant ; dans une boucle `while`, pense à bien modifier ton compteur AVANT le `continue` pour éviter une boucle infinie !',
        },
      ],
      codeExample: {
        title: 'Ignorer les prix invalides (continue) et arrêter sur 0 (break)',
        filename: 'BreakContinueDemo.java',
        language: 'java',
        code: `public class BreakContinueDemo {
    public static void main(String[] args) {
        // On parcourt les numéros de 1 à 6
        for (int i = 1; i <= 6; i++) {
            if (i == 3) {
                continue; // On saute le numéro 3
            }
            if (i == 5) {
                break; // On s'arrête complètement au 5
            }
            System.out.println("Ticket #" + i);
        }
        System.out.println("Fin du contrôle");
    }
}`,
        lineByLine: [
          {
            lines: 'Tours i = 1 et i = 2',
            explanation:
              'Ni i == 3 ni i == 5 n’est vrai : affiche Ticket #1 puis Ticket #2.',
          },
          {
            lines: 'Tour i = 3 : continue;',
            explanation:
              'Saute le println de la ligne 11 et passe directement à i++ (i devient 4).',
          },
          {
            lines: 'Tour i = 4',
            explanation: 'Affiche Ticket #4.',
          },
          {
            lines: 'Tour i = 5 : break;',
            explanation:
              'Sort immédiatement de la boucle for : ni 5 ni 6 ne seront affichés, on passe à la ligne 13 ("Fin du contrôle").',
          },
        ],
      },
      exercises: [
        {
          id: '4.3-ex1',
          type: 'predict_output',
          prompt: 'Qu’affiche exactement l’exemple `BreakContinueDemo` ci-dessus ?',
          code: `for (int i = 1; i <= 6; i++) {
    if (i == 3) continue;
    if (i == 5) break;
    System.out.println("Ticket #" + i);
}
System.out.println("Fin");`,
          acceptedOutputs: ['Ticket #1\nTicket #2\nTicket #4\nFin'],
          hint1: '3 est sauté (`continue`), et 5 arrête la boucle (`break`).',
          hint2: 'Après le `break`, la ligne après la boucle (`"Fin"`) s’exécute.',
          explanation:
            '1 et 2 s’affichent, 3 est sauté par `continue`, 4 s’affiche, 5 déclenche `break`, puis `Fin` s’affiche.',
          lessonRef: 'Leçon 4.3 · Ligne par ligne de BreakContinueDemo.java',
        },
        {
          id: '4.3-ex2',
          type: 'qcm',
          prompt: 'Dans une recherche de nom parmi 500 élèves, tu trouves l’élève à la position 4. Quel mot-clé utilises-tu pour stopper immédiatement la boucle sans parcourir les 496 autres ?',
          options: ['continue', 'break', 'else'],
          correctIndex: 1,
          hint1: 'Tu veux sortir définitivement de la boucle.',
          hint2: '« Casser » la boucle se dit `break`.',
          explanation:
            '`break` sort immédiatement de la boucle dès que la valeur recherchée est trouvée.',
          lessonRef: 'Leçon 4.3 · Définition break et premier « C’est-à-dire »',
        },
        {
          id: '4.3-ex3',
          type: 'fill_blank',
          prompt: 'Complète pour sauter l’affichage quand `i == 2` tout en continuant la boucle jusqu’à 4 :',
          template: 'for (int i = 1; i <= 4; i++) {\n    if (i == 2) {\n        ___1___;\n    }\n    System.out.println(i);\n}',
          blanks: [{ id: '1', accepted: ['continue'], placeholder: 'mot-clé' }],
          hint1: 'On ne veut pas casser la boucle, juste passer au tour suivant.',
          hint2: 'C’est le mot-clé `continue`.',
          explanation: '`continue;` saute la fin du tour 2 et passe à `i = 3`.',
          lessonRef: 'Leçon 4.3 · Définition continue',
        },
        {
          id: '4.3-ex4',
          type: 'qcm',
          prompt: 'Pourquoi ce `while` tourne-t-il à l’infini quand `i` vaut 3 ?\n`int i = 0; while (i < 5) { if (i == 3) continue; System.out.println(i); i++; }`',
          options: [
            'Parce que `i++` est placé APRÈS le `continue`, donc quand `i == 3`, `i++` est sauté à chaque tour !',
            'Parce que `continue` est interdit dans un `while`.',
            'Parce que 5 est trop grand.',
          ],
          correctIndex: 0,
          hint1: 'Relis le deuxième « C’est-à-dire » de la leçon.',
          hint2: 'Lorsque `i == 3`, `continue` remonte au `while (i < 5)` sans jamais augmenter `i` : `i` reste bloqué à 3 pour toujours.',
          explanation:
            'Dans un `while`, il faut incrémenter `i` AVANT le `continue` (ou utiliser un `for`), sinon `i` reste figé à 3.',
          lessonRef: 'Leçon 4.3 · Deuxième « C’est-à-dire »',
        },
        {
          id: '4.3-ex5',
          type: 'predict_output',
          prompt: 'Qu’affiche ce code ?',
          code: `public class PairSeul {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            if (i % 2 != 0) {
                continue;
            }
            System.out.println(i);
        }
    }
}`,
          acceptedOutputs: ['2\n4'],
          hint1: '`i % 2 != 0` est vrai pour les nombres impairs (1, 3, 5).',
          hint2: 'Tous les nombres impairs déclenchent `continue` et sautent le `println`.',
          explanation:
            'Les tours impairs (1, 3, 5) sont sautés : seuls les pairs `2` et `4` sont affichés.',
          lessonRef: 'Leçon 4.3 · Définition continue',
        },
        {
          id: '4.3-ex6',
          type: 'qcm',
          prompt: 'Après un `break;` à l’intérieur d’une boucle `for`, où reprend l’exécution ?',
          options: [
            'À la toute fin du programme (`main` s’arrête).',
            'Juste après l’accolade fermante `}` de la boucle `for`.',
            'Au tout début du `for`.',
          ],
          correctIndex: 1,
          hint1: 'Relis la définition de `break` et regarde la ligne 13 de `BreakContinueDemo.java`.',
          hint2: '`break` sort de la boucle, pas du programme entier.',
          explanation:
            '`break` quitte uniquement la boucle qui le contient et poursuit avec les instructions situées après `}`.',
          lessonRef: 'Leçon 4.3 · Définition break',
        },
      ],
    },
    {
      id: '4.4',
      number: '4.4',
      title: 'Compteurs et accumulateurs',
      mainConcept: 'Compter des événements (compteur++) et additionner des valeurs (somme += x) dans une boucle',
      why: 'Savoir combien d’élèves ont la moyenne dans une classe ou calculer le total d’un panier au marché repose sur deux motifs simples que tu vas réutiliser partout : le compteur et l’accumulateur.',
      explanation: [
        {
          kind: 'definition',
          term: 'Compteur',
          definition:
            'Une variable entière initialisée à `0` AVANT la boucle (par exemple `int nbAdmis = 0;`) que l’on augmente de `1` (`nbAdmis++;`) chaque fois qu’une condition est remplie.',
        },
        {
          kind: 'definition',
          term: 'Accumulateur',
          definition:
            'Une variable initialisée à `0` (ou `0.0`) AVANT la boucle (par exemple `int somme = 0;`) à laquelle on ajoute chaque nouvelle valeur au fil des tours (`somme += prix;`, qui signifie `somme = somme + prix`).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire qu’un compteur compte « combien de fois » (+1 à chaque fois), tandis qu’un accumulateur additionne « combien au total » (+ la valeur à chaque fois).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que tu dois TOUJOURS initialiser ton compteur et ton accumulateur AVANT d’entrer dans la boucle ! Si tu écris `int somme = 0;` à l’intérieur du `for`, la somme repart à zéro à chaque tour.',
        },
      ],
      codeExample: {
        title: 'Calculer la recette du jour et compter les ventes >= 5000 FCFA',
        filename: 'CaisseBoutique.java',
        language: 'java',
        code: `import java.util.Scanner;

public class CaisseBoutique {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int recetteTotale = 0; // Accumulateur
        int grossesVentes = 0; // Compteur

        System.out.print("Nombre de clients : ");
        int nbClients = sc.nextInt();

        for (int i = 1; i <= nbClients; i++) {
            System.out.print("Montant client " + i + " (FCFA) : ");
            int montant = sc.nextInt();

            recetteTotale += montant; // Ajoute le montant au total
            if (montant >= 5000) {
                grossesVentes++; // Compte +1 si >= 5000
            }
        }

        System.out.println("Recette totale : " + recetteTotale + " FCFA");
        System.out.println("Ventes >= 5000 FCFA : " + grossesVentes);
        sc.close();
    }
}`,
        lineByLine: [
          {
            lines: 'Lignes 7 et 8 : recetteTotale = 0; grossesVentes = 0;',
            explanation:
              'On initialise l’accumulateur et le compteur à 0 AVANT le début de la boucle.',
          },
          {
            lines: 'Ligne 17 : recetteTotale += montant;',
            explanation:
              'Accumule chaque montant saisi : équivaut à recetteTotale = recetteTotale + montant.',
          },
          {
            lines: 'Lignes 18 à 20 : if (montant >= 5000) { grossesVentes++; }',
            explanation:
              'N’augmente le compteur de 1 que pour les achats d’au moins 5000 FCFA.',
          },
        ],
      },
      exercises: [
        {
          id: '4.4-ex1',
          type: 'predict_output',
          prompt: 'Que va afficher ce programme ?',
          code: `public class Somme1a4 {
    public static void main(String[] args) {
        int somme = 0;
        for (int i = 1; i <= 4; i++) {
            somme += i;
        }
        System.out.println(somme);
    }
}`,
          acceptedOutputs: ['10'],
          hint1: 'À chaque tour, on ajoute `i` à `somme`.',
          hint2: '0 + 1 + 2 + 3 + 4 = ?',
          explanation:
            '`somme` accumule 1, puis +2 (3), puis +3 (6), puis +4 (`10`).',
          lessonRef: 'Leçon 4.4 · Définition Accumulateur',
        },
        {
          id: '4.4-ex2',
          type: 'find_error',
          prompt: 'Ce code affiche toujours le dernier montant au lieu de la somme ! Repère la ligne fautive et corrige-la :',
          lines: [
            'public class Total {',
            '    public static void main(String[] args) {',
            '        int total = 0;',
            '        for (int i = 1; i <= 3; i++) {',
            '            int prix = i * 1000;',
            '            total = prix;',
            '        }',
            '        System.out.println(total);',
            '    }',
            '}',
          ],
          errorLineIndex: 5,
          fixOptions: [
            '            total += prix;',
            '            total++;',
            '            int total = total + prix;',
          ],
          correctFixIndex: 0,
          hint1: 'Regarde la ligne 6 : `total = prix;` écrase l’ancienne valeur au lieu de l’additionner.',
          hint2: 'Pour accumuler, il faut ajouter `prix` à `total` (`total += prix;`).',
          explanation:
            '`total = prix` remplace l’ancien total ; il faut `total += prix;` (ou `total = total + prix;`).',
          lessonRef: 'Leçon 4.4 · Définition Accumulateur',
        },
        {
          id: '4.4-ex3',
          type: 'fill_blank',
          prompt: 'Complète ce code pour compter combien de multiples de 3 se trouvent entre 1 et 10 inclus :',
          template: 'int nb = ___1___;\nfor (int i = 1; i <= 10; i++) {\n    if (i % 3 == 0) {\n        nb___2___;\n    }\n}',
          blanks: [
            { id: '1', accepted: ['0'], placeholder: 'départ' },
            { id: '2', accepted: ['++', '+=1'], placeholder: 'incrément' },
          ],
          hint1: 'Un compteur commence toujours à `0` avant la boucle.',
          hint2: 'Pour ajouter 1 à `nb`, utilise `nb++`.',
          explanation:
            'On initialise `nb = 0` puis on fait `nb++` à chaque multiple de 3 trouvé (3, 6, 9 → 3 au total).',
          lessonRef: 'Leçon 4.4 · Définition Compteur',
        },
        {
          id: '4.4-ex4',
          type: 'qcm',
          prompt: 'Que se passe-t-il si tu écris `int total = 0;` À L’INTÉRIEUR de la boucle `for` au lieu d’avant ?',
          options: [
            '`total` est remis à 0 à chaque tour, et en plus n’est plus accessible après le `}` de la boucle.',
            'La somme est multipliée par le nombre de tours.',
            'Cela fonctionne exactement pareil.',
          ],
          correctIndex: 0,
          hint1: 'Relis le deuxième « C’est-à-dire » de la leçon.',
          hint2: 'Tout ce qui est déclaré dans `{ ... }` est recréé à chaque tour et détruit à la sortie.',
          explanation:
            'Initialiser un accumulateur dans la boucle l’efface à chaque tour et l’empêche d’exister après la boucle.',
          lessonRef: 'Leçon 4.4 · Deuxième « C’est-à-dire »',
        },
        {
          id: '4.4-ex5',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `public class CompteMultiples {
    public static void main(String[] args) {
        int c = 0;
        for (int i = 1; i <= 6; i++) {
            if (i % 2 == 0) {
                c++;
            }
        }
        System.out.println(c);
    }
}`,
          acceptedOutputs: ['3'],
          hint1: 'Quels nombres entre 1 et 6 vérifient `i % 2 == 0` (sont pairs) ?',
          hint2: '2, 4 et 6 : cela fait 3 nombres.',
          explanation:
            'Le compteur `c` s’incrémente pour `i = 2`, `i = 4` et `i = 6`, donc affiche `3`.',
          lessonRef: 'Leçon 4.4 · Définition Compteur',
        },
        {
          id: '4.4-ex6',
          type: 'order_lines',
          prompt: 'Remets ces 4 lignes dans l’ordre pour calculer la somme des entiers de 1 à 5 :',
          lines: [
            '    somme += i;',
            'int somme = 0;',
            '}',
            'for (int i = 1; i <= 5; i++) {',
          ],
          correctOrder: [1, 3, 0, 2],
          hint1: 'L’accumulateur `somme` doit être initialisé AVANT le `for`.',
          hint2: 'Ensuite ouvre `for`, ajoute `i` à `somme`, puis ferme `}`.',
          explanation:
            '`int somme = 0;` précède la boucle `for`, qui contient `somme += i;`.',
          lessonRef: 'Leçon 4.4 · Exemple CaisseBoutique.java',
        },
      ],
    },
    {
      id: '4.5',
      number: '4.5',
      title: 'Minimum, maximum et moyenne d’une série',
      mainConcept: 'Initialiser min et max avec la 1re valeur saisie puis mettre à jour à chaque tour',
      why: 'Savoir trouver automatiquement la meilleure note, la pire note et la moyenne d’une série saisie au clavier est la brique de base de tout algorithme d’analyse ou de classement.',
      explanation: [
        {
          kind: 'paragraph',
          text: 'Pour calculer la moyenne d’une série de `n` valeurs, tu combines un accumulateur (`somme += valeur`) et tu divises à la fin par `(double) n` (ou `somme` déjà en `double`).',
        },
        {
          kind: 'definition',
          term: 'Initialisation sur le premier élément',
          definition:
            'La méthode la plus sûre pour trouver le minimum et le maximum d’une série : lire la 1re valeur avant la boucle, poser `min = premiere` et `max = premiere`, puis boucler sur les `n - 1` valeurs suivantes.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que tu ne dois PAS initialiser `min = 0` ! Si toutes les températures ou notes saisies valent `12, 14, 15`, alors `0` resterait plus petit que tout et ton programme répondrait à tort que le minimum est `0`.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire qu’à chaque nouvelle valeur `val` lue dans la boucle, on fait deux `if` indépendants : `if (val < min) min = val;` et `if (val > max) max = val;`.',
        },
      ],
      codeExample: {
        title: 'Min, max et moyenne de N notes sur 20',
        filename: 'StatsSerie.java',
        language: 'java',
        code: `import java.util.Locale;
import java.util.Scanner;

public class StatsSerie {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        int n = sc.nextInt(); // On suppose n >= 1
        double premiere = sc.nextDouble();

        double min = premiere;
        double max = premiere;
        double somme = premiere;

        // Il reste n - 1 notes à lire (de i = 2 jusqu'à n)
        for (int i = 2; i <= n; i++) {
            double note = sc.nextDouble();
            somme += note;
            if (note < min) {
                min = note;
            }
            if (note > max) {
                max = note;
            }
        }

        double moyenne = somme / n;
        System.out.printf(Locale.US, "Min : %.2f | Max : %.2f | Moyenne : %.2f%n", min, max, moyenne);
        sc.close();
    }
}`,
        lineByLine: [
          {
            lines: 'Lignes 10 à 14 : premiere, min, max, somme',
            explanation:
              'La toute première note sert de point de départ à min, max et somme. Aucune valeur arbitraire (comme 0) ne vient fausser le minimum.',
          },
          {
            lines: 'Ligne 17 : for (int i = 2; i <= n; i++)',
            explanation:
              'Comme la note 1 a déjà été lue, la boucle lit les notes 2 à n (s’il n’y a qu’une note n = 1, la boucle fait 0 tour et tout reste juste).',
          },
          {
            lines: 'Lignes 20 à 25 : if (note < min) ... if (note > max)',
            explanation:
              'Met à jour min si une note encore plus petite arrive, et max si une note encore plus grande arrive.',
          },
          {
            lines: 'Ligne 28 : double moyenne = somme / n;',
            explanation:
              'Comme somme est de type double, somme / n effectue une division décimale exacte.',
          },
        ],
      },
      exercises: [
        {
          id: '4.5-ex1',
          type: 'qcm',
          prompt: 'Pourquoi est-ce une erreur d’initialiser `double min = 0;` avant de lire des notes comprises entre 10 et 18 ?',
          options: [
            'Parce qu’aucune note n’est inférieure à 0, donc `min` restera bloqué à `0` au lieu de renvoyer `10`.',
            'Parce que `0` est interdit dans un `double`.',
            'Ce n’est pas une erreur.',
          ],
          correctIndex: 0,
          hint1: 'Relis le premier « C’est-à-dire » de la leçon.',
          hint2: '10 < 0 est faux, 12 < 0 est faux... `min` ne changera jamais !',
          explanation:
            'Initialiser `min` à 0 échoue dès que toutes les valeurs saisies sont positives : il faut initialiser `min` avec le premier élément saisi.',
          lessonRef: 'Leçon 4.5 · Premier « C’est-à-dire »',
        },
        {
          id: '4.5-ex2',
          type: 'fill_blank',
          prompt: 'Complète la mise à jour de `min` et `max` quand on lit une nouvelle `valeur` :',
          template: 'if (valeur ___1___ min) {\n    min = valeur;\n}\nif (valeur ___2___ max) {\n    max = valeur;\n}',
          blanks: [
            { id: '1', accepted: ['<'], placeholder: 'op' },
            { id: '2', accepted: ['>'], placeholder: 'op' },
          ],
          hint1: 'On remplace `min` si la nouvelle valeur est plus petite (`<`).',
          hint2: 'On remplace `max` si la nouvelle valeur est plus grande (`>`).',
          explanation:
            '`valeur < min` met à jour le minimum et `valeur > max` met à jour le maximum.',
          lessonRef: 'Leçon 4.5 · Deuxième « C’est-à-dire »',
        },
        {
          id: '4.5-ex3',
          type: 'predict_output',
          prompt: 'Si l’utilisateur entre `n = 1` puis `13.5` dans `StatsSerie.java`, qu’affiche la ligne 29 ?',
          code: `// n = 1, premiere = 13.5
// La boucle for (int i = 2; i <= 1; i++) fait 0 tour
// min = 13.5, max = 13.5, moyenne = 13.5 / 1
System.out.printf(Locale.US, "Min : %.2f | Max : %.2f | Moyenne : %.2f%n", min, max, moyenne);`,
          acceptedOutputs: ['Min : 13.50 | Max : 13.50 | Moyenne : 13.50'],
          hint1: 'Avec une seule note `13.5`, le min, le max et la moyenne valent tous 13.5.',
          hint2: '`%.2f` affiche 2 décimales avec un point grâce à `Locale.US`.',
          explanation:
            'Grâce à l’initialisation sur le 1er élément, le cas `n = 1` fonctionne sans cas particulier : tout vaut `13.50`.',
          lessonRef: 'Leçon 4.5 · Ligne par ligne de StatsSerie.java',
        },
        {
          id: '4.5-ex4',
          type: 'find_error',
          prompt: 'Ce calcul de moyenne sur une série d’entiers perd les décimales. Repère la ligne fautive et corrige-la :',
          lines: [
            'public class MoyEntiers {',
            '    public static void main(String[] args) {',
            '        int somme = 43;',
            '        int n = 4;',
            '        double moyenne = somme / n;',
            '        System.out.println(moyenne);',
            '    }',
            '}',
          ],
          errorLineIndex: 4,
          fixOptions: [
            '        double moyenne = (double) somme / n;',
            '        double moyenne = (double) (somme / n);',
            '        int moyenne = somme / n;',
          ],
          correctFixIndex: 0,
          hint1: '`somme` et `n` sont tous les deux des `int` !',
          hint2: 'Il faut caster `somme` en `(double)` AVANT la division.',
          explanation:
            'Avec `(double) somme / n`, on obtient `10.75` au lieu de `10.0`.',
          lessonRef: 'Leçon 2.4 et 4.5 · Division décimale',
        },
        {
          id: '4.5-ex5',
          type: 'qcm',
          prompt: 'Si tu as déjà lu le premier élément avant la boucle, de combien à combien doit aller le compteur `i` du `for` pour lire `n` valeurs au total ?',
          options: [
            'De `i = 1` à `i <= n` (ça lirait `n + 1` valeurs !)',
            'De `i = 2` à `i <= n` (soit `n - 1` valeurs dans la boucle)',
            'De `i = 0` à `i <= n`',
          ],
          correctIndex: 1,
          hint1: '1 valeur avant la boucle + `(n - 1)` valeurs dans la boucle = `n` valeurs.',
          hint2: 'Regarde la ligne 17 de `StatsSerie.java`.',
          explanation:
            'La 1re valeur étant lue avant le `for`, la boucle va de `i = 2` jusqu’à `i <= n`.',
          lessonRef: 'Leçon 4.5 · Ligne 17 de StatsSerie.java',
        },
        {
          id: '4.5-ex6',
          type: 'order_lines',
          prompt: 'Remets ces instructions dans l’ordre pour lire 1 note de départ, puis mettre à jour `somme` et `max` sur les suivantes :',
          lines: [
            'double max = premiere;',
            'for (int i = 2; i <= n; i++) { double note = sc.nextDouble(); somme += note; if (note > max) max = note; }',
            'double premiere = sc.nextDouble();',
            'double somme = premiere;',
          ],
          correctOrder: [2, 0, 3, 1],
          hint1: 'On lit d’abord `premiere` avant de pouvoir initialiser `max` et `somme`.',
          hint2: 'La boucle `for` vient en dernier.',
          explanation:
            'Lire `premiere` → initialiser `max` et `somme` → boucler sur les notes suivantes.',
          lessonRef: 'Leçon 4.5 · Exemple StatsSerie.java',
        },
      ],
    },
  ],
  miniProjects: [
    {
      id: 'mp-4.1',
      number: '4.1',
      title: 'Table de multiplication',
      summary:
        'Écris un programme qui lit un entier `n` et affiche sa table de multiplication de `1` à `10`.',
      competencies: [
        'Utiliser une boucle for de 1 à 10',
        'Formater chaque ligne avec printf ou println',
      ],
      challenge: {
        id: 'mp-4.1-challenge',
        type: 'vscode_challenge',
        title: 'Défi VS Code : Table de multiplication',
        prompt:
          'Crée `TableMultiplication.java` dans VS Code. Le programme lit un entier `n` puis affiche 10 lignes au format `n x i = resultat` pour `i` de 1 à 10.',
        filename: 'TableMultiplication.java',
        skeletonCode: `import java.util.Scanner;

public class TableMultiplication {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        // Boucle for de 1 à 10 affichant "n x i = resultat"

        sc.close();
    }
}`,
        tests: [
          {
            id: 't1',
            label: 'Table de 7',
            input: '7',
            expectedOutput:
              '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70',
          },
        ],
        hint1: 'Utilise `for (int i = 1; i <= 10; i++)`.',
        hint2: 'Dans la boucle, affiche `n + " x " + i + " = " + (n * i)`.',
        explanation:
          'Une boucle `for` de 1 à 10 calcule et affiche chaque produit `n * i` sur une ligne.',
        solutionCode: `import java.util.Scanner;

public class TableMultiplication {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        for (int i = 1; i <= 10; i++) {
            System.out.println(n + " x " + i + " = " + (n * i));
        }

        sc.close();
    }
}`,
        solutionExplanation:
          'La boucle `for` parcourt `i` de 1 à 10 inclus et affiche chaque multiplication exacte.',
        lessonRef: 'Leçon 4.1 · La boucle for',
      },
    },
    {
      id: 'mp-4.2',
      number: '4.2',
      title: 'Moyenne d’une classe',
      summary:
        'Lis l’effectif `n` d’une classe puis les `n` notes sur 20, et affiche le nombre d’admis (>= 10), la meilleure note, la pire note et la moyenne générale.',
      competencies: [
        'Combiner compteur, accumulateur, min et max dans une seule boucle',
        'Formater des résultats décimaux avec Locale.US',
      ],
      challenge: {
        id: 'mp-4.2-challenge',
        type: 'vscode_challenge',
        title: 'Défi VS Code : Moyenne d’une classe',
        prompt:
          'Crée `MoyenneClasse.java`. Lis un entier `n` (`>= 1`), puis `n` notes (`double`). Affiche exactement 4 lignes : `Admis : <count>`, `Meilleure : <max>`, `Pire : <min>`, `Moyenne : <moy>` (les 3 décimaux à 2 chiffres avec `Locale.US`).',
        filename: 'MoyenneClasse.java',
        skeletonCode: `import java.util.Locale;
import java.util.Scanner;

public class MoyenneClasse {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        int n = sc.nextInt();

        // Lis les n notes, compte les >= 10, trouve min, max et moyenne

        sc.close();
    }
}`,
        tests: [
          {
            id: 't1',
            label: 'Classe de 4 élèves (12.5, 8.0, 16.5, 11.0)',
            input: '4\n12.5\n8.0\n16.5\n11.0',
            expectedOutput:
              'Admis : 3\nMeilleure : 16.50\nPire : 8.00\nMoyenne : 12.00',
          },
          {
            id: 't2',
            label: 'Classe de 3 élèves (9.5, 10.0, 14.5)',
            input: '3\n9.5\n10.0\n14.5',
            expectedOutput:
              'Admis : 2\nMeilleure : 14.50\nPire : 9.50\nMoyenne : 11.33',
          },
        ],
        hint1:
          'Lis la première note avant la boucle pour initialiser `min`, `max`, `somme`, et teste `if (premiere >= 10) admis++;` !',
        hint2:
          'N’oublie pas de tester `note >= 10` aussi bien pour la 1re note que pour les notes lues dans la boucle `for (int i = 2; i <= n; i++)`.',
        explanation:
          'En initialisant sur la 1re note (y compris pour le compteur `admis`), puis en bouclant de `2` à `n`, on évite tout cas particulier.',
        solutionCode: `import java.util.Locale;
import java.util.Scanner;

public class MoyenneClasse {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        int n = sc.nextInt();
        double premiere = sc.nextDouble();

        double min = premiere;
        double max = premiere;
        double somme = premiere;
        int admis = (premiere >= 10.0) ? 1 : 0;

        for (int i = 2; i <= n; i++) {
            double note = sc.nextDouble();
            somme += note;
            if (note >= 10.0) admis++;
            if (note < min) min = note;
            if (note > max) max = note;
        }

        System.out.println("Admis : " + admis);
        System.out.printf(Locale.US, "Meilleure : %.2f%n", max);
        System.out.printf(Locale.US, "Pire : %.2f%n", min);
        System.out.printf(Locale.US, "Moyenne : %.2f%n", somme / n);

        sc.close();
    }
}`,
        solutionExplanation:
          'Un seul passage sur les `n` notes suffit pour calculer simultanément `admis`, `max`, `min` et `somme / n`.',
        lessonRef: 'Leçons 4.4 et 4.5',
      },
    },
    {
      id: 'mp-4.3',
      number: '4.3',
      title: 'Somme des chiffres d’un nombre',
      summary:
        'Décompose un entier positif saisi au clavier chiffre par chiffre avec `% 10` et `/ 10` dans une boucle `while`.',
      competencies: [
        'Extraire le dernier chiffre d’un entier avec % 10',
        'Réduire un entier avec /= 10 jusqu’à 0 dans un while',
      ],
      challenge: {
        id: 'mp-4.3-challenge',
        type: 'vscode_challenge',
        title: 'Défi VS Code : Somme des chiffres',
        prompt:
          'Crée `SommeChiffres.java`. Lis un entier positif `n`. Tant que `n > 0`, récupère son dernier chiffre (`n % 10`), ajoute-le à `somme`, puis divise `n` par `10` (`n /= 10`). Affiche `Somme des chiffres : <somme>`.',
        filename: 'SommeChiffres.java',
        skeletonCode: `import java.util.Scanner;

public class SommeChiffres {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        int somme = 0;
        // Boucle while (n > 0) avec % 10 et /= 10

        System.out.println("Somme des chiffres : " + somme);
        sc.close();
    }
}`,
        tests: [
          {
            id: 't1',
            label: 'Test 1 : 2374 (2+3+7+4)',
            input: '2374',
            expectedOutput: 'Somme des chiffres : 16',
          },
          {
            id: 't2',
            label: 'Test 2 : 905 (9+0+5)',
            input: '905',
            expectedOutput: 'Somme des chiffres : 14',
          },
        ],
        hint1:
          '`2374 % 10` vaut `4`, puis `2374 / 10` (division entière !) vaut `237`.',
        hint2:
          'Dans la boucle `while (n > 0)`, écris `somme += n % 10;` puis `n = n / 10;`.',
        explanation:
          'La division entière par 10 retire le dernier chiffre à droite, tandis que `% 10` le récupère avant qu’il disparaisse.',
        solutionCode: `import java.util.Scanner;

public class SommeChiffres {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        int somme = 0;
        while (n > 0) {
            somme += n % 10;
            n /= 10;
        }

        System.out.println("Somme des chiffres : " + somme);
        sc.close();
    }
}`,
        solutionExplanation:
          'Pour `2374`, la boucle extrait `4` (reste `237`), `7` (reste `23`), `3` (reste `2`), `2` (reste `0`), puis s’arrête et affiche `16`.',
        lessonRef: 'Leçons 2.2, 4.2 et 4.4',
      },
    },
  ],
};
