import type { Level } from '../types/curriculum';

export const level2: Level = {
  id: 'niveau-2',
  number: 2,
  title: 'Variables, types et conversions',
  subtitle: 'Mémoire, calculs, saisie clavier et formatage',
  objective:
    'Stocker des nombres, du texte et des booléens, éviter les pièges de la division entière, lire une saisie clavier avec Scanner, convertir d’un type à un autre et formater avec printf.',
  status: 'available',
  lessons: [
    {
      id: '2.1',
      number: '2.1',
      title: 'Variables et types (int, double, boolean, char, String)',
      mainConcept: 'Déclarer une variable avec un type précis et lui affecter une valeur',
      why: 'Un programme utile ne se contente pas d’afficher du texte figé : il doit garder en mémoire des prix en FCFA, des moyennes sur 20 ou le nom d’un élève pour pouvoir travailler dessus.',
      explanation: [
        {
          kind: 'definition',
          term: 'Variable',
          definition:
            'Une boîte rangée dans la mémoire de l’ordinateur, qui porte un nom et contient une valeur pouvant changer pendant l’exécution.',
        },
        {
          kind: 'definition',
          term: 'Type de donnée',
          definition:
            'L’étiquette collée sur la boîte qui indique à Java quelle sorte d’information la variable peut contenir (entier, nombre à virgule, texte, etc.).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire qu’en Java, tu dois toujours annoncer le type avant le nom de la variable (par exemple `int prix = 1500;`), et tu ne peux pas ensuite mettre une phrase dans une boîte prévue pour un entier.',
        },
        {
          kind: 'definition',
          term: 'Affectation (=)',
          definition:
            'L’action de ranger une valeur dans une variable à l’aide du signe `=`. Attention : `=` signifie « reçoit la valeur », et non « est égal à ».',
        },
        {
          kind: 'comparison_table',
          headers: ['Type', 'Ce qu’il stocke', 'Exemple concret'],
          rows: [
            ['int', 'Nombre entier (sans virgule)', 'int prix = 2500;'],
            ['double', 'Nombre décimal (avec un point .)', 'double moyenne = 14.75;'],
            ['boolean', 'Vrai ou faux uniquement (true / false)', 'boolean admis = true;'],
            ['char', 'Un seul caractère entre apostrophes simples', "char serie = 'C';"],
            ['String', 'Une chaîne de texte entre guillemets doubles', 'String ville = "Garoua";'],
          ],
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire qu’on utilise des apostrophes simples `\'A\'` pour un seul caractère (`char`), des guillemets doubles `"Bonjour"` pour du texte (`String` avec un S majuscule), et un point `14.5` (jamais une virgule) pour un `double`.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que si tu colles du texte et une variable avec `+` (la concaténation), par exemple `"Prix : " + prix`, Java fabrique une nouvelle phrase complète.',
        },
      ],
      codeExample: {
        title: 'Fiche d’un élève stockée dans des variables',
        filename: 'FicheEleve.java',
        language: 'java',
        code: `public class FicheEleve {
    public static void main(String[] args) {
        String nom = "Brice Kamga";
        int fraisInscription = 25000;
        double moyenne = 15.25;
        char mention = 'B';
        boolean aReussi = true;

        System.out.println("Élève : " + nom);
        System.out.println("Frais : " + fraisInscription + " FCFA");
        System.out.println("Moyenne : " + moyenne + "/20 (" + mention + ")");
        System.out.println("Admis : " + aReussi);
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 3 : String nom = "Brice Kamga";',
            explanation:
              'Crée une variable texte (String) nommée nom et y range "Brice Kamga".',
          },
          {
            lines: 'Ligne 4 : int fraisInscription = 25000;',
            explanation:
              'Crée un entier (int). En Java, on écrit les nombres sans espace ni séparateur de milliers.',
          },
          {
            lines: 'Ligne 5 : double moyenne = 15.25;',
            explanation:
              'Crée un nombre décimal (double) en utilisant un point pour la virgule.',
          },
          {
            lines: "Ligne 6 : char mention = 'B';",
            explanation:
              'Crée un caractère unique (char) entouré d’apostrophes simples.',
          },
          {
            lines: 'Ligne 7 : boolean aReussi = true;',
            explanation:
              'Crée un booléen qui vaut soit true (vrai), soit false (faux), sans guillemets.',
          },
          {
            lines: 'Lignes 9 à 12 : System.out.println(...)',
            explanation:
              'Assemble le texte et les valeurs des variables grâce à l’opérateur + et affiche le résultat.',
          },
        ],
      },
      exercises: [
        {
          id: '2.1-ex1',
          type: 'qcm',
          prompt: 'Quel type dois-tu choisir pour stocker le solde exact d’un compte Mobile Money en FCFA sans centimes, par exemple `18500` ?',
          options: ['boolean', 'int', 'char', 'String'],
          correctIndex: 1,
          hint1: 'C’est un nombre entier sans partie décimale.',
          hint2: 'Regarde la première ligne du tableau des types.',
          explanation:
            'Le type `int` est conçu pour stocker les nombres entiers comme 18500.',
          lessonRef: 'Leçon 2.1 · Tableau des types',
        },
        {
          id: '2.1-ex2',
          type: 'find_error',
          prompt: 'Trouve la ligne qui contient une erreur de syntaxe Java et choisis la correction exacte :',
          lines: [
            'public class Marche {',
            '    public static void main(String[] args) {',
            '        double poidsManioc = 3,5;',
            '        System.out.println(poidsManioc);',
            '    }',
            '}',
          ],
          errorLineIndex: 2,
          fixOptions: [
            '        double poidsManioc = 3.5;',
            '        int poidsManioc = 3,5;',
            '        double poidsManioc = "3,5";',
          ],
          correctFixIndex: 0,
          hint1: 'Regarde comment on écrit les nombres décimaux en Java.',
          hint2: 'Java utilise le point anglophone `.` et non la virgule `,`.',
          explanation:
            'En Java, un nombre décimal (`double`) s’écrit toujours avec un point : `3.5`.',
          lessonRef: 'Leçon 2.1 · Tableau et deuxième « C’est-à-dire »',
        },
        {
          id: '2.1-ex3',
          type: 'fill_blank',
          prompt: 'Déclare une variable `classe` contenant le caractère `T` (pour Terminale) :',
          template: '___1___ classe = ___2___;',
          blanks: [
            { id: '1', accepted: ['char'], placeholder: 'type' },
            { id: '2', accepted: ["'T'"], placeholder: 'valeur' },
          ],
          hint1: 'Un seul caractère utilise le type `char`.',
          hint2: 'Un `char` s’entoure d’apostrophes simples `\'...\'`.',
          explanation:
            "On écrit `char classe = 'T';` avec des apostrophes simples.",
          lessonRef: 'Leçon 2.1 · Tableau et exemple FicheEleve.java',
        },
        {
          id: '2.1-ex4',
          type: 'predict_output',
          prompt: 'Qu’affichera ce petit programme ?',
          code: `public class Prix {
    public static void main(String[] args) {
        int prixPlantain = 2000;
        prixPlantain = 2500;
        System.out.println("Nouveau prix : " + prixPlantain + " FCFA");
    }
}`,
          acceptedOutputs: ['Nouveau prix : 2500 FCFA'],
          hint1: 'Une variable peut changer de valeur : la deuxième affectation remplace la première.',
          hint2: 'Lorsqu’on réaffecte une variable déjà déclarée, l’ancienne valeur 2000 est écrasée par 2500.',
          explanation:
            'La variable `prixPlantain` reçoit 2000 puis 2500. Au moment du `println`, elle vaut 2500.',
          lessonRef: 'Leçon 2.1 · Définition de Variable et Affectation',
        },
        {
          id: '2.1-ex5',
          type: 'qcm',
          prompt: 'Pourquoi `String estValide = "true";` et `boolean estValide = true;` ne sont-ils pas pareils ?',
          options: [
            'Le premier contient du texte (un mot de 4 lettres), le second contient une vraie valeur booléenne.',
            'Le premier est plus rapide.',
            'Ils sont strictement identiques pour Java.',
          ],
          correctIndex: 0,
          hint1: 'Regarde la présence ou l’absence de guillemets doubles.',
          hint2: 'Tout ce qui est entre guillemets `"` est toujours du texte (`String`).',
          explanation:
            'Avec guillemets `"true"` est une chaîne de texte `String` ; sans guillemets `true` est une valeur booléenne `boolean`.',
          lessonRef: 'Leçon 2.1 · Tableau des types',
        },
        {
          id: '2.1-ex6',
          type: 'order_lines',
          prompt: 'Remets ces instructions dans le bon ordre pour déclarer un prix puis l’afficher :',
          lines: [
            'System.out.println("Total : " + total);',
            'int total = 3500;',
            'int transport = 500;',
          ],
          correctOrder: [1, 2, 0],
          hint1: 'On doit toujours déclarer une variable avant de pouvoir l’afficher avec `println`.',
          hint2: 'Commence par déclarer `total`, puis `transport`, et affiche `total` à la fin.',
          explanation:
            'En Java, les instructions s’exécutent de haut en bas : la variable `total` doit exister avant d’être affichée.',
          lessonRef: 'Leçon 2.1 · Exemple FicheEleve.java',
        },
      ],
    },
    {
      id: '2.2',
      number: '2.2',
      title: 'Opérateurs arithmétiques (division entière et %)',
      mainConcept: 'Calculer avec +, -, *, / et % et comprendre la division entière entre deux int',
      why: 'En Java, diviser `5 / 2` ne donne pas `2.5` mais `2` : si tu ne connais pas cette règle, tes calculs de moyennes ou de conversions seront faux sans même afficher d’erreur.',
      explanation: [
        {
          kind: 'paragraph',
          text: 'Java dispose de cinq opérateurs de calcul de base : addition (`+`), soustraction (`-`), multiplication (`*`), division (`/`) et modulo (`%`).',
        },
        {
          kind: 'definition',
          term: 'Division entière',
          definition:
            'Lorsqu’on divise deux nombres de type `int` avec `/`, Java garde uniquement le quotient entier et jette toute la partie après la virgule (sans arrondir).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `7 / 2` donne `3` (et non `3.5`), et `19 / 20` donne `0`. Pour obtenir une vraie division décimale, il suffit qu’au moins un des deux nombres soit un `double` (par exemple `7.0 / 2` donne `3.5`).',
        },
        {
          kind: 'definition',
          term: 'Modulo (%)',
          definition:
            'L’opérateur `%` calcule le reste de la division entière entre deux entiers.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que si tu as 1250 FCFA et que tu fais des billets de 500 FCFA, `1250 / 500` donne `2` billets, et `1250 % 500` donne les `250` FCFA qui restent.',
        },
        {
          kind: 'note',
          title: 'Priorités des opérations',
          items: [
            'Comme en mathématiques, `*`, `/` et `%` passent avant `+` et `-`.',
            'Utilise des parenthèses `(...)` dès qu’un calcul combine plusieurs opérations, par exemple `(note1 + note2) / 2.0`.',
          ],
        },
      ],
      codeExample: {
        title: 'Calcul de monnaie et de moyenne sans piège',
        filename: 'CalculsMarche.java',
        language: 'java',
        code: `public class CalculsMarche {
    public static void main(String[] args) {
        int montant = 1350;
        int nbBillets500 = montant / 500;
        int reste = montant % 500;

        int note1 = 15;
        int note2 = 14;
        // On divise par 2.0 (double) pour éviter la division entière !
        double moyenne = (note1 + note2) / 2.0;

        System.out.println("Billets de 500 : " + nbBillets500);
        System.out.println("Reste : " + reste + " FCFA");
        System.out.println("Moyenne : " + moyenne);
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 4 : int nbBillets500 = montant / 500;',
            explanation:
              '1350 / 500 entre deux entiers vaut 2 (la partie décimale 0.7 est coupée).',
          },
          {
            lines: 'Ligne 5 : int reste = montant % 500;',
            explanation:
              '1350 = 2 * 500 + 350, donc le reste (%) vaut 350.',
          },
          {
            lines: 'Ligne 10 : double moyenne = (note1 + note2) / 2.0;',
            explanation:
              'Les parenthèses additionnent 15 + 14 = 29, puis 29 / 2.0 donne 14.5 grâce au .0 sur 2.0.',
          },
        ],
      },
      exercises: [
        {
          id: '2.2-ex1',
          type: 'predict_output',
          prompt: 'Que va afficher ce code ?',
          code: `public class Div {
    public static void main(String[] args) {
        int a = 9;
        int b = 2;
        System.out.println(a / b);
    }
}`,
          acceptedOutputs: ['4'],
          hint1: '`a` et `b` sont tous les deux des `int`.',
          hint2: 'En division entière, Java coupe tout ce qui vient après la virgule (il n’arrondit pas à 5).',
          explanation:
            '`9 / 2` entre deux entiers effectue une division entière et renvoie `4`.',
          lessonRef: 'Leçon 2.2 · Définition Division entière',
        },
        {
          id: '2.2-ex2',
          type: 'predict_output',
          prompt: 'Que va afficher ce calcul avec le modulo `%` ?',
          code: `public class Reste {
    public static void main(String[] args) {
        System.out.println(23 % 5);
    }
}`,
          acceptedOutputs: ['3'],
          hint1: 'Combien de fois 5 rentre-t-il entièrement dans 23 ?',
          hint2: '4 × 5 = 20. Quel est le reste pour aller jusqu’à 23 ?',
          explanation:
            '23 divisé par 5 donne 4 et il reste `3` : `23 % 5` vaut `3`.',
          lessonRef: 'Leçon 2.2 · Définition Modulo (%)',
        },
        {
          id: '2.2-ex3',
          type: 'find_error',
          prompt: 'Ce code affiche `14.0` au lieu de `14.5`. Repère la ligne responsable et choisis la correction :',
          lines: [
            'public class Moyenne {',
            '    public static void main(String[] args) {',
            '        int n1 = 15;',
            '        int n2 = 14;',
            '        double moy = (n1 + n2) / 2;',
            '        System.out.println(moy);',
            '    }',
            '}',
          ],
          errorLineIndex: 4,
          fixOptions: [
            '        double moy = (n1 + n2) / 2.0;',
            '        int moy = (n1 + n2) / 2;',
            '        double moy = n1 + n2 / 2;',
          ],
          correctFixIndex: 0,
          hint1: 'Observe l’opération effectuée avant le rangement dans `moy`.',
          hint2: '`(n1 + n2)` est un `int` (29) et `2` est un `int` : Java fait d’abord `29 / 2 = 14`, puis le met dans le `double`.',
          explanation:
            'En écrivant `/ 2.0`, l’un des deux opérandes devient un `double`, ce qui donne `14.5`.',
          lessonRef: 'Leçon 2.2 · Premier « C’est-à-dire » et CalculsMarche.java',
        },
        {
          id: '2.2-ex4',
          type: 'fill_blank',
          prompt: 'Un vendeur partage 17 mangues en tas de 4 mangues. Complète les opérateurs pour trouver le nombre de tas complets et le reste :',
          template: 'int tas = 17 ___1___ 4;\nint manguesRestantes = 17 ___2___ 4;',
          blanks: [
            { id: '1', accepted: ['/'], placeholder: 'op' },
            { id: '2', accepted: ['%'], placeholder: 'op' },
          ],
          hint1: 'Le quotient entier s’obtient avec `/` ; le reste avec le symbole de pourcentage.',
          hint2: '17 / 4 = 4 tas, et 17 % 4 = 1 mangue restante.',
          explanation:
            'On utilise `/` pour le nombre de tas complets et `%` pour les mangues restantes.',
          lessonRef: 'Leçon 2.2 · Deuxième « C’est-à-dire »',
        },
        {
          id: '2.2-ex5',
          type: 'qcm',
          prompt: 'Combien vaut `10 + 4 * 2` en Java ?',
          options: ['28', '18', '16'],
          correctIndex: 1,
          hint1: 'Regarde les règles de priorité entre `*` et `+`.',
          hint2: 'La multiplication s’exécute avant l’addition : `4 * 2 = 8`, puis `10 + 8`.',
          explanation:
            'La multiplication est prioritaire sur l’addition : `10 + (4 * 2) = 18`.',
          lessonRef: 'Leçon 2.2 · Note Priorités des opérations',
        },
        {
          id: '2.2-ex6',
          type: 'qcm',
          prompt: 'Si `int n = 18;`, que vaut `n % 2` ?',
          options: ['9', '0', '1'],
          correctIndex: 1,
          hint1: '18 est un nombre pair.',
          hint2: 'Quel reste obtient-on quand on divise un nombre pair par 2 ?',
          explanation:
            '18 est divisible exactement par 2 (9 × 2 = 18), donc le reste `% 2` vaut `0`. C’est l’astuce classique pour savoir si un nombre est pair !',
          lessonRef: 'Leçon 2.2 · Définition Modulo (%)',
        },
      ],
    },
    {
      id: '2.3',
      number: '2.3',
      title: 'Lire au clavier avec Scanner',
      mainConcept: 'Importer Scanner, lire des nombres et du texte saisis par l’utilisateur',
      why: 'Jusqu’ici tu devais écrire les valeurs directement dans le code ; avec `Scanner`, ton programme devient interactif et réagit à ce que l’utilisateur tape dans la console.',
      explanation: [
        {
          kind: 'definition',
          term: 'Import (import)',
          definition:
            'Une ligne placée tout en haut du fichier (avant `public class`) pour aller chercher un outil prêt à l’emploi dans la bibliothèque standard de Java.',
        },
        {
          kind: 'definition',
          term: 'Scanner',
          definition:
            'Un outil de Java (`java.util.Scanner`) branché sur le flux d’entrée clavier (`System.in`) qui sait lire les nombres et les mots tapés par l’utilisateur.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `System.out` sert à sortir du texte vers l’écran, tandis que `System.in` sert à faire entrer ce que tu tapes au clavier dans ton programme.',
        },
        {
          kind: 'comparison_table',
          headers: ['Méthode du Scanner', 'Ce qu’elle lit', 'Type renvoyé'],
          rows: [
            ['clavier.nextInt()', 'Un nombre entier', 'int'],
            ['clavier.nextDouble()', 'Un nombre décimal', 'double'],
            ['clavier.nextLine()', 'Toute une ligne de texte', 'String'],
          ],
        },
        {
          kind: 'note',
          title: 'Deux pièges fréquents à connaître avec Scanner',
          items: [
            'Piège de la virgule/point : sur un système réglé en français, `nextDouble()` attend parfois une virgule, ou un point selon la configuration. Pour rester fiable partout, utilise `clavier.useLocale(Locale.US)` (avec `import java.util.Locale;`) si tu veux toujours taper un point comme `14.5`.',
            'Piège du `nextInt()` suivi de `nextLine()` : quand l’utilisateur appuie sur Entrée après un nombre, `nextInt()` lit le nombre mais laisse le retour à la ligne en attente. Ajoute un `clavier.nextLine();` vide juste après `nextInt()` avant de lire une phrase avec `nextLine()`.',
          ],
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que si tu penses fermer le `Scanner` avec `clavier.close()` à la toute fin de `main`, tu libères proprement la ressource une fois tes saisies terminées.',
        },
      ],
      codeExample: {
        title: 'Calcul de transfert Mobile Money saisi au clavier',
        filename: 'TransfertMoMo.java',
        language: 'java',
        code: `import java.util.Scanner;
import java.util.Locale;

public class TransfertMoMo {
    public static void main(String[] args) {
        // On crée le lecteur branché sur le clavier (System.in)
        Scanner clavier = new Scanner(System.in);
        clavier.useLocale(Locale.US);

        System.out.print("Nom du bénéficiaire : ");
        String nom = clavier.nextLine();

        System.out.print("Montant à envoyer (FCFA) : ");
        int montant = clavier.nextInt();

        int frais = 100;
        int total = montant + frais;

        System.out.println("Envoi de " + total + " FCFA à " + nom + " (frais inclus).");
        clavier.close();
    }
}`,
        lineByLine: [
          {
            lines: 'Lignes 1 et 2 : import java.util.Scanner; / Locale;',
            explanation:
              'Indispensable tout en haut du fichier : sans ces imports, Java ne connaît pas Scanner.',
          },
          {
            lines: 'Ligne 7 : Scanner clavier = new Scanner(System.in);',
            explanation:
              'Crée un objet Scanner nommé clavier relié à l’entrée standard System.in.',
          },
          {
            lines: 'Ligne 10 : System.out.print("Nom du bénéficiaire : ");',
            explanation:
              'print (sans ln) affiche la question sans passer à la ligne : l’utilisateur tape juste à côté.',
          },
          {
            lines: 'Ligne 11 : String nom = clavier.nextLine();',
            explanation:
              'Met le programme en pause jusqu’à ce que l’utilisateur tape un nom et appuie sur Entrée.',
          },
          {
            lines: 'Ligne 14 : int montant = clavier.nextInt();',
            explanation:
              'Lit le nombre entier tapé au clavier et le range dans la variable montant.',
          },
          {
            lines: 'Ligne 20 : clavier.close();',
            explanation:
              'Ferme proprement le Scanner à la fin du programme.',
          },
        ],
      },
      exercises: [
        {
          id: '2.3-ex1',
          type: 'fill_blank',
          prompt: 'Écris la ligne d’import placée tout en haut du fichier pour utiliser `Scanner` :',
          template: '___1___ java.util.___2___;',
          blanks: [
            { id: '1', accepted: ['import'], placeholder: 'mot-clé' },
            { id: '2', accepted: ['Scanner'], placeholder: 'classe' },
          ],
          hint1: 'On utilise le mot-clé anglais qui signifie « importer ».',
          hint2: 'Le nom de la classe commence par un `S` majuscule.',
          explanation: 'La ligne exacte est `import java.util.Scanner;`.',
          lessonRef: 'Leçon 2.3 · Définition Import et ligne 1 de TransfertMoMo.java',
        },
        {
          id: '2.3-ex2',
          type: 'qcm',
          prompt: 'À quoi sert `System.in` dans `new Scanner(System.in)` ?',
          options: [
            'À afficher du texte à l’écran.',
            'À désigner le flux d’entrée du clavier.',
            'À sauvegarder un fichier sur Internet.',
          ],
          correctIndex: 1,
          hint1: 'Compare `System.out` (sortie) et `System.in` (entrée).',
          hint2: 'En anglais, « in » signifie « dedans / entrée ».',
          explanation:
            '`System.in` représente le flux d’entrée standard relié au clavier.',
          lessonRef: 'Leçon 2.3 · Définition Scanner et « C’est-à-dire »',
        },
        {
          id: '2.3-ex3',
          type: 'qcm',
          prompt: 'Quelle méthode de `Scanner` appelles-tu pour lire un prix avec virgule (de type `double`) ?',
          options: ['clavier.nextInt()', 'clavier.nextDouble()', 'clavier.nextLine()'],
          correctIndex: 1,
          hint1: 'Chaque méthode porte le nom du type qu’elle renvoie.',
          hint2: 'Pour un `double`, c’est `nextDouble()`.',
          explanation:
            '`clavier.nextDouble()` lit un nombre décimal et renvoie un `double`.',
          lessonRef: 'Leçon 2.3 · Tableau des méthodes du Scanner',
        },
        {
          id: '2.3-ex4',
          type: 'find_error',
          prompt: 'Ce fichier refuse de compiler. Repère la ligne fautive et choisis la bonne correction :',
          lines: [
            'import java.util.Scanner;',
            'public class SaisieNote {',
            '    public static void main(String[] args) {',
            '        Scanner sc = new Scanner(System.out);',
            '        int note = sc.nextInt();',
            '    }',
            '}',
          ],
          errorLineIndex: 3,
          fixOptions: [
            '        Scanner sc = new Scanner(System.in);',
            '        Scanner sc = new Scanner("System.in");',
            '        Scanner sc = Scanner(System.in);',
          ],
          correctFixIndex: 0,
          hint1: 'Regarde ce qui a été passé entre parenthèses à `new Scanner(...)`.',
          hint2: 'Un Scanner lit l’entrée (`in`), pas la sortie (`out`).',
          explanation:
            'On branche un `Scanner` sur `System.in`, jamais sur `System.out`.',
          lessonRef: 'Leçon 2.3 · Définition Scanner',
        },
        {
          id: '2.3-ex5',
          type: 'order_lines',
          prompt: 'Remets ces lignes dans l’ordre pour demander puis lire l’âge d’un élève :',
          lines: [
            'int age = sc.nextInt();',
            'Scanner sc = new Scanner(System.in);',
            'System.out.print("Ton âge : ");',
            'System.out.println("Tu as " + age + " ans.");',
          ],
          correctOrder: [1, 2, 0, 3],
          hint1: 'On crée d’abord le Scanner avant de l’utiliser.',
          hint2: 'On affiche la question avant de lire la réponse avec `nextInt()`, puis on affiche le résultat.',
          explanation:
            'Créer le Scanner → poser la question → lire avec `nextInt()` → afficher la réponse.',
          lessonRef: 'Leçon 2.3 · Exemple TransfertMoMo.java',
        },
        {
          id: '2.3-ex6',
          type: 'qcm',
          prompt: 'Pourquoi met-on souvent un `clavier.nextLine();` vide juste après `clavier.nextInt();` si on veut ensuite lire une phrase ?',
          options: [
            'Pour effacer tout l’écran de la console.',
            'Pour consommer le retour à la ligne laissé en attente par nextInt().',
            'Pour multiplier le nombre saisi par 2.',
          ],
          correctIndex: 1,
          hint1: 'Relis la note sur les deux pièges fréquents de `Scanner`.',
          hint2: 'Quand tu appuies sur Entrée après un chiffre, `nextInt()` lit le chiffre mais laisse le caractère Entrée dans le tampon.',
          explanation:
            '`nextInt()` ne consomme pas la touche Entrée : un `nextLine()` vide nettoie ce reste avant la prochaine lecture de texte.',
          lessonRef: 'Leçon 2.3 · Note « Deux pièges fréquents »',
        },
      ],
    },
    {
      id: '2.4',
      number: '2.4',
      title: 'Conversions de types (cast, parseInt, valueOf)',
      mainConcept: 'Convertir entre int, double et String volontairement et sans perte cachée',
      why: 'Tes programmes reçoivent souvent du texte depuis un fichier ou le clavier alors qu’ils ont besoin de nombres pour calculer — et inversement, tu as besoin de convertir pour afficher ou comparer.',
      explanation: [
        {
          kind: 'definition',
          term: 'Conversion implicite (élargissement)',
          definition:
            'Quand Java transforme automatiquement un petit type vers un type plus grand sans risque de perte, par exemple ranger un `int` dans un `double` (`double x = 5;` devient `5.0`).',
        },
        {
          kind: 'definition',
          term: 'Cast (conversion explicite)',
          definition:
            'Forcer Java à convertir une valeur vers un autre type en plaçant le type voulu entre parenthèses juste devant, par exemple `(int) 14.9` qui donne `14`.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que le cast `(int)` coupe brutalement tout ce qui suit la virgule (14.9 devient 14, pas 15), tandis que le cast `(double) a / b` transforme `a` en décimal avant la division pour éviter la division entière.',
        },
        {
          kind: 'definition',
          term: 'Parsing (Integer.parseInt / Double.parseDouble)',
          definition:
            'Analyser une chaîne de texte `String` contenant des chiffres (comme `"2500"`) pour en extraire un vrai nombre utilisable dans des calculs.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que tu ne peux pas faire `"2500" + 500` pour obtenir `3000` (cela donnerait le texte `"2500500"`), donc tu convertis d’abord `"2500"` avec `Integer.parseInt("2500")`.',
        },
        {
          kind: 'comparison_table',
          headers: ['Conversion voulue', 'Syntaxe Java', 'Résultat'],
          rows: [
            ['double → int (coupe la virgule)', '(int) 14.8', '14'],
            ['int → double (évite div. entière)', '(double) 5 / 2', '2.5'],
            ['String → int', 'Integer.parseInt("450")', '450'],
            ['String → double', 'Double.parseDouble("12.5")', '12.5'],
            ['Nombre → String', 'String.valueOf(1500)', '"1500"'],
          ],
        },
      ],
      codeExample: {
        title: 'Convertir des saisies texte et calculer un pourcentage exact',
        filename: 'ConversionsDemo.java',
        language: 'java',
        code: `public class ConversionsDemo {
    public static void main(String[] args) {
        String prixTexte = "1500";
        String tauxTexte = "19.25";

        // 1. Texte -> Nombres
        int prix = Integer.parseInt(prixTexte);
        double tva = Double.parseDouble(tauxTexte);

        // 2. Calcul décimal exact puis cast en entier (FCFA entiers)
        double montantTTC = prix * (1 + tva / 100);
        int aPayer = (int) montantTTC;

        // 3. Cast avant division de deux entiers
        int presents = 38;
        int totalClasse = 45;
        double pourcentage = (double) presents / totalClasse * 100;

        // 4. Nombre -> Texte
        String recu = String.valueOf(aPayer) + " FCFA";

        System.out.println("À payer (entier) : " + recu);
        System.out.println("Présence : " + pourcentage + "%");
    }
}`,
        lineByLine: [
          {
            lines: 'Lignes 7 et 8 : parseInt / parseDouble',
            explanation:
              'Transforment les textes "1500" et "19.25" en vrais nombres int et double.',
          },
          {
            lines: 'Lignes 11 et 12 : int aPayer = (int) montantTTC;',
            explanation:
              'Le cast (int) retire la partie après la virgule de montantTTC (1788.75 devient 1788).',
          },
          {
            lines: 'Ligne 17 : (double) presents / totalClasse * 100',
            explanation:
              'Convertit presents en double AVANT de diviser par totalClasse, évitant ainsi 38 / 45 = 0.',
          },
          {
            lines: 'Ligne 20 : String.valueOf(aPayer)',
            explanation:
              'Transforme l’entier aPayer en chaîne de texte String.',
          },
        ],
      },
      exercises: [
        {
          id: '2.4-ex1',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `public class CastTest {
    public static void main(String[] args) {
        double note = 16.95;
        int partieEntiere = (int) note;
        System.out.println(partieEntiere);
    }
}`,
          acceptedOutputs: ['16'],
          hint1: 'Le cast `(int)` n’arrondit pas au plus proche.',
          hint2: 'Il supprime simplement tout ce qui est après le point.',
          explanation:
            'Le cast `(int) 16.95` coupe la partie décimale et renvoie `16`.',
          lessonRef: 'Leçon 2.4 · Définition Cast et premier « C’est-à-dire »',
        },
        {
          id: '2.4-ex2',
          type: 'fill_blank',
          prompt: 'Convertis la chaîne `"2500"` en `int` puis ajoute `500` :',
          template: 'String texte = "2500";\nint total = ___1___.___2___(texte) + 500;',
          blanks: [
            { id: '1', accepted: ['Integer'], placeholder: 'classe' },
            { id: '2', accepted: ['parseInt'], placeholder: 'méthode' },
          ],
          hint1: 'La classe enveloppante de `int` s’appelle `Integer` (avec une majuscule).',
          hint2: 'La méthode est `parseInt`.',
          explanation:
            'On utilise `Integer.parseInt(texte)` pour convertir une `String` en `int`.',
          lessonRef: 'Leçon 2.4 · Tableau des conversions',
        },
        {
          id: '2.4-ex3',
          type: 'qcm',
          prompt: 'Que vaut `(double) 5 / 2` par opposition à `(double) (5 / 2)` ?',
          options: [
            'Les deux donnent 2.5.',
            '`(double) 5 / 2` donne 2.5, mais `(double) (5 / 2)` donne 2.0.',
            '`(double) 5 / 2` donne 2.0, mais `(double) (5 / 2)` donne 2.5.',
          ],
          correctIndex: 1,
          hint1: 'Dans `(double) (5 / 2)`, les parenthèses forcent Java à faire `5 / 2` en premier.',
          hint2: '5 / 2 entre deux `int` vaut 2, qui devient ensuite 2.0. Sans parenthèses autour de `5 / 2`, 5 devient 5.0 avant la division.',
          explanation:
            'Pour éviter la division entière, il faut convertir l’un des opérandes AVANT de diviser : `(double) 5 / 2` = 2.5.',
          lessonRef: 'Leçon 2.4 · Exemple ConversionsDemo.java (ligne 17)',
        },
        {
          id: '2.4-ex4',
          type: 'fill_blank',
          prompt: 'Convertis le texte `"14.75"` en nombre décimal `double` :',
          template: 'double moy = ___1___.___2___("14.75");',
          blanks: [
            { id: '1', accepted: ['Double'], placeholder: 'classe' },
            { id: '2', accepted: ['parseDouble'], placeholder: 'méthode' },
          ],
          hint1: 'C’est le même principe que `Integer.parseInt`, mais pour `Double`.',
          hint2: 'Écris `Double.parseDouble("14.75")`.',
          explanation: 'La méthode exacte est `Double.parseDouble("14.75")`.',
          lessonRef: 'Leçon 2.4 · Tableau des conversions',
        },
        {
          id: '2.4-ex5',
          type: 'predict_output',
          prompt: 'Attention au piège ! Qu’affiche ce code ?',
          code: `public class PiegeTexte {
    public static void main(String[] args) {
        String a = "100";
        int b = 50;
        System.out.println(a + b);
    }
}`,
          acceptedOutputs: ['10050'],
          hint1: '`a` est un texte (`String`), pas un nombre !',
          hint2: 'Quand on utilise `+` entre une `String` et un `int`, Java colle les deux bouts ensemble.',
          explanation:
            'Comme `a` est une `String`, `+` fait une concaténation : `"100" + 50` donne `"10050"`.',
          lessonRef: 'Leçon 2.4 · Deuxième « C’est-à-dire »',
        },
        {
          id: '2.4-ex6',
          type: 'qcm',
          prompt: 'Quelle instruction transforme l’entier `int code = 237;` en chaîne de texte `String` ?',
          options: [
            'String.valueOf(code)',
            'Integer.parseInt(code)',
            '(String) code',
          ],
          correctIndex: 0,
          hint1: 'On ne peut pas faire `(String)` sur un `int` en Java.',
          hint2: 'Regarde la dernière ligne du tableau des conversions.',
          explanation:
            '`String.valueOf(code)` convertit proprement un nombre en `String`.',
          lessonRef: 'Leçon 2.4 · Tableau des conversions',
        },
      ],
    },
    {
      id: '2.5',
      number: '2.5',
      title: 'Afficher proprement avec printf',
      mainConcept: 'Formater des nombres décimaux (%.2f) et des colonnes avec System.out.printf',
      why: 'Quand tu calcules une conversion en euros ou une moyenne sur 20, Java affiche souvent `15.24390243902439` ; `printf` te permet d’afficher exactement 2 chiffres après la virgule, comme sur un vrai ticket.',
      explanation: [
        {
          kind: 'definition',
          term: 'Formatage (printf)',
          definition:
            'Une méthode d’affichage (`System.out.printf`) qui prend un modèle de phrase contenant des marqueurs (`%d`, `%.2f`, `%s`) puis les remplace dans l’ordre par tes variables.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire qu’au lieu de couper ta phrase avec plein de `+`, tu écris un texte à trous avec des `%`, et tu donnes ensuite les valeurs séparées par des virgules.',
        },
        {
          kind: 'comparison_table',
          headers: ['Marqueur', 'Pour quel type ?', 'Exemple'],
          rows: [
            ['%d', 'Entier (int)', 'printf("Prix : %d FCFA", 1500)'],
            ['%f', 'Décimal (double)', 'printf("Note : %f", 14.5)'],
            ['%.2f', 'Décimal arrondi à 2 chiffres', 'printf("%.2f EUR", 15.2439) → 15.24 EUR'],
            ['%s', 'Texte (String)', 'printf("Nom : %s", "Sonia")'],
            ['%n', 'Retour à la ligne propre', 'printf("Ligne 1%nLigne 2%n")'],
          ],
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `printf` ne passe PAS à la ligne tout seul (contrairement à `println`) : tu dois ajouter `%n` à la fin du modèle quand tu veux sauter une ligne.',
        },
        {
          kind: 'note',
          title: 'Virgule ou point à l’affichage ?',
          items: [
            'Selon la langue de ton ordinateur, `%.2f` affiche parfois `15,24` (français) ou `15.24` (anglais).',
            'Pour être sûr d’avoir toujours un point `15.24` quel que soit le PC, passe `Locale.US` en premier argument : `System.out.printf(Locale.US, "%.2f%n", valeur);`.',
          ],
        },
      ],
      codeExample: {
        title: 'Ticket de caisse aligné et arrondi à 2 décimales',
        filename: 'TicketPrintf.java',
        language: 'java',
        code: `import java.util.Locale;

public class TicketPrintf {
    public static void main(String[] args) {
        String article = "Riz 5kg";
        int prixFCFA = 4500;
        double prixEUR = prixFCFA / 655.957;

        System.out.printf(Locale.US, "Article : %s%n", article);
        System.out.printf(Locale.US, "Prix    : %d FCFA (soit %.2f EUR)%n", prixFCFA, prixEUR);
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 1 : import java.util.Locale;',
            explanation:
              'Permet d’utiliser Locale.US pour garantir un point décimal à l’affichage.',
          },
          {
            lines: 'Ligne 7 : double prixEUR = prixFCFA / 655.957;',
            explanation:
              'Calcule la valeur en euros (environ 6.860205...).',
          },
          {
            lines: 'Ligne 9 : System.out.printf(Locale.US, "Article : %s%n", article);',
            explanation:
              '%s est remplacé par la String article ("Riz 5kg") et %n va à la ligne.',
          },
          {
            lines: 'Ligne 10 : "... %d FCFA (soit %.2f EUR)%n", prixFCFA, prixEUR',
            explanation:
              '%d reçoit prixFCFA (4500) et %.2f affiche prixEUR arrondi à 2 chiffres après le point (6.86).',
          },
        ],
      },
      exercises: [
        {
          id: '2.5-ex1',
          type: 'qcm',
          prompt: 'Quel marqueur utilises-tu dans `printf` pour afficher un `double` avec exactement 2 chiffres après la virgule ?',
          options: ['%2d', '%.2f', '%2s'],
          correctIndex: 1,
          hint1: 'Les décimaux utilisent la lettre `f` (floating point).',
          hint2: 'Le point suivi du nombre indique combien de décimales afficher : `.2`.',
          explanation:
            '`%.2f` formate un nombre décimal avec exactement 2 chiffres après le séparateur.',
          lessonRef: 'Leçon 2.5 · Tableau des marqueurs',
        },
        {
          id: '2.5-ex2',
          type: 'fill_blank',
          prompt: 'Complète ce `printf` pour afficher un nom (`String`), une note arrondie à 1 décimale (`double`), puis passer à la ligne :',
          template: 'System.out.printf("Élève : ___1___ - Note : ___2___/20___3___", nom, note);',
          blanks: [
            { id: '1', accepted: ['%s'], placeholder: 'texte' },
            { id: '2', accepted: ['%.1f'], placeholder: '1 décimale' },
            { id: '3', accepted: ['%n', '\\n'], placeholder: 'saut ligne' },
          ],
          hint1: 'Pour une `String`, utilise `%s`. Pour 1 décimale, adapte `%.2f` en remplaçant 2 par 1.',
          hint2: 'Le retour à la ligne dans `printf` s’écrit `%n`.',
          explanation:
            'On écrit `"Élève : %s - Note : %.1f/20%n"`.',
          lessonRef: 'Leçon 2.5 · Tableau des marqueurs',
        },
        {
          id: '2.5-ex3',
          type: 'predict_output',
          prompt: 'Qu’affiche exactement ce code (avec `Locale.US`, donc un point) ?',
          code: `import java.util.Locale;

public class MoyPrint {
    public static void main(String[] args) {
        double m = 13.456;
        System.out.printf(Locale.US, "Moyenne = %.2f%n", m);
    }
}`,
          acceptedOutputs: ['Moyenne = 13.46'],
          hint1: '`%.2f` arrondit au centième le plus proche (ici le 3e chiffre est 6).',
          hint2: '13.456 arrondi à 2 décimales donne 13.46.',
          explanation:
            '`printf` arrondit `13.456` à `13.46` et `%n` passe à la ligne.',
          lessonRef: 'Leçon 2.5 · Tableau et exemple TicketPrintf.java',
        },
        {
          id: '2.5-ex4',
          type: 'qcm',
          prompt: 'Que se passe-t-il si tu écris deux `printf` à la suite sans mettre `%n` ?',
          options: [
            'Les deux textes s’affichent collés sur la même ligne.',
            'Java refuse de compiler.',
            'Java saute deux lignes automatiquement.',
          ],
          correctIndex: 0,
          hint1: 'Relis le deuxième « C’est-à-dire » de la leçon.',
          hint2: '`printf` ne fait aucun retour à la ligne automatique.',
          explanation:
            'Sans `%n`, le curseur reste sur la même ligne, donc le second `printf` s’affiche juste à la suite.',
          lessonRef: 'Leçon 2.5 · Deuxième « C’est-à-dire »',
        },
        {
          id: '2.5-ex5',
          type: 'find_error',
          prompt: 'Ce programme plante à l’exécution à cause d’un mauvais marqueur. Trouve la ligne et sa correction :',
          lines: [
            'public class Bilan {',
            '    public static void main(String[] args) {',
            '        int sacs = 3;',
            '        System.out.printf("Nombre : %.2f%n", sacs);',
            '    }',
            '}',
          ],
          errorLineIndex: 3,
          fixOptions: [
            '        System.out.printf("Nombre : %d%n", sacs);',
            '        System.out.printf("Nombre : %s%n", sacs);',
            '        System.out.printf("Nombre : %f%n", sacs);',
          ],
          correctFixIndex: 0,
          hint1: '`sacs` est de type `int` (entier), mais quel marqueur a été mis dans la chaîne ?',
          hint2: '`%.2f` attend un `double`, alors qu’un `int` demande `%d`.',
          explanation:
            'On ne peut pas passer un `int` à `%.2f` : il faut utiliser `%d` pour un entier.',
          lessonRef: 'Leçon 2.5 · Tableau des marqueurs',
        },
        {
          id: '2.5-ex6',
          type: 'qcm',
          prompt: 'Dans `System.out.printf("%s coûte %d FCFA%n", produit, prix);`, dans quel ordre faut-il placer les variables ?',
          options: [
            'Peu importe l’ordre, Java devine tout seul.',
            'D’abord `produit` (pour `%s`), puis `prix` (pour `%d`), dans l’ordre exact des marqueurs.',
            'Toujours les nombres avant le texte.',
          ],
          correctIndex: 1,
          hint1: 'Chaque `%` prend la variable située à la même position après la virgule.',
          hint2: '1er `%` → 1re variable (`produit`), 2e `%` → 2e variable (`prix`).',
          explanation:
            'Les variables doivent être passées exactement dans l’ordre d’apparition des marqueurs `%`.',
          lessonRef: 'Leçon 2.5 · Définition Formatage (printf)',
        },
      ],
    },
  ],
  miniProjects: [
    {
      id: 'mp-2.1',
      number: '2.1',
      title: 'Convertisseur FCFA ↔ EUR',
      summary:
        'Écris un convertisseur qui lit un montant en FCFA et un montant en EUR, applique le taux fixe officiel (1 EUR = 655.957 FCFA) et affiche les résultats formatés proprement.',
      competencies: [
        'Lire des saisies clavier avec Scanner et Locale.US',
        'Convertir entre int et double sans perte par division entière',
        'Formater des devises avec printf et %.2f',
      ],
      challenge: {
        id: 'mp-2.1-challenge',
        type: 'vscode_challenge',
        title: 'Défi VS Code : Convertisseur FCFA ↔ EUR',
        prompt:
          'Crée `ConvertisseurDevise.java` dans VS Code à partir du squelette. Le programme lit d’abord un entier `montantFCFA`, puis un décimal `montantEUR` (sans afficher de texte avant la saisie, ou en respectant exactement les 2 lignes de sortie attendues). Utilise le taux `655.957` et `Locale.US`, puis colle la sortie pour chaque jeu d’essai.',
        filename: 'ConvertisseurDevise.java',
        skeletonCode: `import java.util.Locale;
import java.util.Scanner;

public class ConvertisseurDevise {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        // 1. Lis un entier montantFCFA et un décimal montantEUR
        int montantFCFA = sc.nextInt();
        double montantEUR = sc.nextDouble();

        // 2. Calcule les deux conversions avec le taux 655.957
        // 3. Affiche exactement les deux lignes demandées avec printf(Locale.US, ...)

        sc.close();
    }
}`,
        tests: [
          {
            id: 't1',
            label: 'Test 1 : 655957 FCFA et 10 EUR',
            input: '655957\n10',
            expectedOutput:
              '655957 FCFA = 1000.00 EUR\n10.00 EUR = 6559.57 FCFA',
          },
          {
            id: 't2',
            label: 'Test 2 : 5000 FCFA et 25.5 EUR',
            input: '5000\n25.5',
            expectedOutput:
              '5000 FCFA = 7.62 EUR\n25.50 EUR = 16726.90 FCFA',
          },
        ],
        hint1:
          'Pour passer de FCFA à EUR, divise par `655.957`. Pour passer de EUR à FCFA, multiplie par `655.957`.',
        hint2:
          'Utilise `System.out.printf(Locale.US, "%d FCFA = %.2f EUR%n", montantFCFA, enEur);` pour la ligne 1 et `"%.2f EUR = %.2f FCFA%n"` pour la ligne 2.',
        explanation:
          'Le taux 655.957 étant un `double`, la division et la multiplication produisent automatiquement des `double` que `%.2f` arrondit à 2 décimales.',
        solutionCode: `import java.util.Locale;
import java.util.Scanner;

public class ConvertisseurDevise {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        int montantFCFA = sc.nextInt();
        double montantEUR = sc.nextDouble();

        double enEur = montantFCFA / 655.957;
        double enFcfa = montantEUR * 655.957;

        System.out.printf(Locale.US, "%d FCFA = %.2f EUR%n", montantFCFA, enEur);
        System.out.printf(Locale.US, "%.2f EUR = %.2f FCFA%n", montantEUR, enFcfa);

        sc.close();
    }
}`,
        solutionExplanation:
          'On lit les deux saisies avec `Locale.US`, on effectue les deux conversions avec le taux `655.957`, puis on formate avec `%d` et `%.2f`.',
        lessonRef: 'Leçons 2.3, 2.4 et 2.5',
      },
    },
    {
      id: 'mp-2.2',
      number: '2.2',
      title: 'Convertisseur °C ↔ °F',
      summary:
        'Écris un programme qui convertit une température Celsius en Fahrenheit puis une température Fahrenheit en Celsius sans tomber dans le piège de la division entière.',
      competencies: [
        'Traduire une formule mathématique en Java sans division entière (9.0 / 5.0)',
        'Utiliser les parenthèses de priorité sur (f - 32)',
        'Formater deux températures avec %.1f',
      ],
      challenge: {
        id: 'mp-2.2-challenge',
        type: 'vscode_challenge',
        title: 'Défi VS Code : Convertisseur °C ↔ °F',
        prompt:
          'Crée `ConvertisseurTemperature.java` dans VS Code. Le programme lit deux `double` : d’abord `celsius`, puis `fahrenheit`. Il affiche la conversion en °F (`c * 9.0 / 5.0 + 32`) puis en °C (`(f - 32) * 5.0 / 9.0`) avec 1 décimale (`%.1f`).',
        filename: 'ConvertisseurTemperature.java',
        skeletonCode: `import java.util.Locale;
import java.util.Scanner;

public class ConvertisseurTemperature {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        double celsius = sc.nextDouble();
        double fahrenheit = sc.nextDouble();

        // Calcule puis affiche avec printf(Locale.US, ...) à 1 décimale

        sc.close();
    }
}`,
        tests: [
          {
            id: 't1',
            label: 'Test 1 : Douala 32.0 °C et 98.6 °F',
            input: '32.0\n98.6',
            expectedOutput: '32.0 C = 89.6 F\n98.6 F = 37.0 C',
          },
          {
            id: 't2',
            label: 'Test 2 : 0.0 °C et 212.0 °F',
            input: '0.0\n212.0',
            expectedOutput: '0.0 C = 32.0 F\n212.0 F = 100.0 C',
          },
        ],
        hint1:
          'Attention : écris bien `9.0 / 5.0` et `5.0 / 9.0` (avec `.0`), sinon `5 / 9` vaut `0` en Java !',
        hint2:
          'Pour le formatage, utilise `"%.1f C = %.1f F%n"` puis `"%.1f F = %.1f C%n"`.',
        explanation:
          'Éviter `5 / 9` (qui vaut 0) grâce à `5.0 / 9.0` et entourer `(fahrenheit - 32)` de parenthèses sont les deux clés de cet exercice.',
        solutionCode: `import java.util.Locale;
import java.util.Scanner;

public class ConvertisseurTemperature {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        double celsius = sc.nextDouble();
        double fahrenheit = sc.nextDouble();

        double versF = celsius * 9.0 / 5.0 + 32;
        double versC = (fahrenheit - 32) * 5.0 / 9.0;

        System.out.printf(Locale.US, "%.1f C = %.1f F%n", celsius, versF);
        System.out.printf(Locale.US, "%.1f F = %.1f C%n", fahrenheit, versC);

        sc.close();
    }
}`,
        solutionExplanation:
          'Les fractions `9.0 / 5.0` et `5.0 / 9.0` évitent la division entière, et `%.1f` garantit un affichage à 1 chiffre après le point.',
        lessonRef: 'Leçons 2.2, 2.4 et 2.5',
      },
    },
  ],
};
