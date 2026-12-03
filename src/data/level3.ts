import type { Level } from '../types/curriculum';

export const level3: Level = {
  id: 'niveau-3',
  number: 3,
  title: 'Comparer et décider',
  subtitle: 'Conditions, logique booléenne et comparaisons fiables',
  objective:
    'Comparer des entiers, des textes et des nombres décimaux sans erreur, combiner plusieurs critères avec &&, || et !, et prendre des décisions avec if, switch et l’opérateur ternaire.',
  status: 'available',
  lessons: [
    {
      id: '3.1',
      number: '3.1',
      title: 'Opérateurs de comparaison et boolean',
      mainConcept: 'Comparer deux valeurs numériques avec ==, !=, <, <=, >, >= pour produire un boolean',
      why: 'Pour trier des notes, repérer le vendeur le moins cher ou savoir si un élève a la moyenne, ton programme doit d’abord savoir comparer deux nombres et répondre par vrai ou faux.',
      explanation: [
        {
          kind: 'definition',
          term: 'Opérateur de comparaison',
          definition:
            'Un symbole qui compare deux valeurs et renvoie obligatoirement un résultat de type `boolean` : `true` (vrai) ou `false` (faux).',
        },
        {
          kind: 'comparison_table',
          headers: ['Opérateur', 'Signification', 'Exemple et résultat'],
          rows: [
            ['==', 'Est égal à', '500 == 500 → true'],
            ['!=', 'Est différent de', '10 != 12 → true'],
            ['>', 'Est strictement supérieur à', '14 > 14 → false'],
            ['>=', 'Est supérieur ou égal à', '14 >= 14 → true'],
            ['<', 'Est strictement inférieur à', '8 < 10 → true'],
            ['<=', 'Est inférieur ou égal à', '10 <= 10 → true'],
          ],
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `=` (un seul égal) sert à ranger une valeur dans une boîte, alors que `==` (deux égaux) pose une question : « est-ce que ces deux valeurs sont égales ? ».',
        },
        {
          kind: 'definition',
          term: 'Expression booléenne',
          definition:
            'Une comparaison ou une combinaison dont le résultat final vaut `true` ou `false`, que tu peux directement stocker dans une variable `boolean`.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `boolean estAdmis = moyenne >= 10;` enregistre `true` si la moyenne vaut 10 ou plus, et `false` sinon.',
        },
      ],
      codeExample: {
        title: 'Comparer un solde Mobile Money et une moyenne sur 20',
        filename: 'ComparaisonsBase.java',
        language: 'java',
        code: `public class ComparaisonsBase {
    public static void main(String[] args) {
        int soldeMoMo = 4500;
        int prixSac = 5000;
        double moyenne = 10.0;

        boolean assezArgent = soldeMoMo >= prixSac;
        boolean admis = moyenne >= 10.0;
        boolean exactementDix = moyenne == 10.0;

        System.out.println("Peut acheter le sac : " + assezArgent);
        System.out.println("Élève admis : " + admis);
        System.out.println("Moyenne pile 10 : " + exactementDix);
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 7 : boolean assezArgent = soldeMoMo >= prixSac;',
            explanation:
              'Compare 4500 >= 5000, ce qui est faux : assezArgent reçoit false.',
          },
          {
            lines: 'Ligne 8 : boolean admis = moyenne >= 10.0;',
            explanation:
              '10.0 >= 10.0 est vrai grâce au signe « ou égal » : admis reçoit true.',
          },
          {
            lines: 'Ligne 9 : boolean exactementDix = moyenne == 10.0;',
            explanation:
              'Vérifie l’égalité exacte avec deux signes == : résultat true.',
          },
        ],
      },
      exercises: [
        {
          id: '3.1-ex1',
          type: 'qcm',
          prompt: 'Quelle est la différence entre `=` et `==` en Java ?',
          options: [
            'Il n’y en a aucune, les deux font la même chose.',
            '`=` range une valeur dans une variable ; `==` compare deux valeurs et donne true ou false.',
            '`==` sert uniquement pour le texte.',
          ],
          correctIndex: 1,
          hint1: 'Souviens-toi de l’affectation vue au niveau 2.',
          hint2: 'Un seul `=` modifie la variable, deux `==` posent une question.',
          explanation:
            '`=` est l’opérateur d’affectation et `==` est l’opérateur de comparaison d’égalité.',
          lessonRef: 'Leçon 3.1 · Premier « C’est-à-dire »',
        },
        {
          id: '3.1-ex2',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `public class TestComp {
    public static void main(String[] args) {
        int note = 12;
        boolean bonus = note > 12;
        boolean valide = note >= 12;
        System.out.println(bonus);
        System.out.println(valide);
    }
}`,
          acceptedOutputs: ['false\ntrue'],
          hint1: '`>` signifie strictement supérieur (12 n’est pas strictement plus grand que 12).',
          hint2: '`>=` signifie supérieur OU égal.',
          explanation:
            '12 > 12 vaut `false`, tandis que 12 >= 12 vaut `true`.',
          lessonRef: 'Leçon 3.1 · Tableau des opérateurs',
        },
        {
          id: '3.1-ex3',
          type: 'fill_blank',
          prompt: 'Écris l’expression qui teste si `prixA` est différent de `prixB` :',
          template: 'boolean sontDifferents = prixA ___1___ prixB;',
          blanks: [{ id: '1', accepted: ['!='], placeholder: 'op' }],
          hint1: 'En Java, la négation s’écrit avec un point d’exclamation `!`.',
          hint2: '« Différent de » s’écrit `!=`.',
          explanation: 'L’opérateur « différent de » est `!=`.',
          lessonRef: 'Leçon 3.1 · Tableau des opérateurs',
        },
        {
          id: '3.1-ex4',
          type: 'find_error',
          prompt: 'Ce code ne compile pas à cause d’un mauvais opérateur inversé. Trouve la ligne et sa correction :',
          lines: [
            'public class Tarif {',
            '    public static void main(String[] args) {',
            '        int age = 18;',
            '        boolean majeur = age => 18;',
            '        System.out.println(majeur);',
            '    }',
            '}',
          ],
          errorLineIndex: 3,
          fixOptions: [
            '        boolean majeur = age >= 18;',
            '        boolean majeur = age = 18;',
            '        boolean majeur == age >= 18;',
          ],
          correctFixIndex: 0,
          hint1: 'Regarde le sens de `=>` à la ligne 4.',
          hint2: 'En Java, le signe `>` ou `<` vient toujours AVANT le `=` (`>=` ou `<=`).',
          explanation:
            'On écrit `>=` (et jamais `=>`) pour « supérieur ou égal ».',
          lessonRef: 'Leçon 3.1 · Tableau des opérateurs',
        },
        {
          id: '3.1-ex5',
          type: 'qcm',
          prompt: 'Quel type de résultat produit toujours l’expression `1500 <= 2000` ?',
          options: ['int', 'double', 'boolean'],
          correctIndex: 2,
          hint1: 'Une comparaison répond par vrai ou faux.',
          hint2: 'Le type qui stocke `true` ou `false` s’appelle `boolean`.',
          explanation:
            'Toute comparaison renvoie une valeur de type `boolean`.',
          lessonRef: 'Leçon 3.1 · Définition Opérateur de comparaison',
        },
        {
          id: '3.1-ex6',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `public class ResteZero {
    public static void main(String[] args) {
        int nombre = 14;
        System.out.println(nombre % 2 == 0);
    }
}`,
          acceptedOutputs: ['true'],
          hint1: 'Calcule d’abord `14 % 2`, puis compare le résultat avec `== 0`.',
          hint2: '14 est pair, donc `14 % 2` vaut 0.',
          explanation:
            '`14 % 2` vaut `0`, et `0 == 0` vaut `true`.',
          lessonRef: 'Leçon 2.2 et 3.1',
        },
      ],
    },
    {
      id: '3.2',
      number: '3.2',
      title: 'if, else if et else',
      mainConcept: 'Exécuter différents blocs de code selon une ou plusieurs conditions exclusives',
      why: 'Comparer deux valeurs ne sert à rien si le programme fait toujours les mêmes actions ensuite ; `if`, `else if` et `else` permettent de choisir un chemin plutôt qu’un autre.',
      explanation: [
        {
          kind: 'definition',
          term: 'Instruction conditionnelle (if / else)',
          definition:
            'Une structure qui teste une condition entre parenthèses `( ... )` : si elle est `true`, Java exécute le bloc `{ ... }` du `if` ; sinon, il exécute le bloc du `else`.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que le bloc `if` est comme un aiguillage de route : Java choisit une seule voie et ignore l’autre.',
        },
        {
          kind: 'definition',
          term: 'Chaîne else if',
          definition:
            'Une suite de conditions testées de haut en bas. Dès qu’une seule condition est vraie, Java exécute son bloc et saute tout le reste de la chaîne.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que pour calculer une mention sur 20, tu testes d’abord `>= 16` (Très Bien), puis `else if (note >= 14)` (Bien), sans avoir besoin de réécrire `< 16` car les cas `>= 16` ont déjà été attrapés au-dessus !',
        },
        {
          kind: 'note',
          title: 'Attention au point-virgule interdit après if (...)',
          items: [
            'Ne mets JAMAIS de `;` juste après `if (condition)` ! Un `;` ferme immédiatement la condition et rend le bloc `{ ... }` toujours exécuté.',
          ],
        },
      ],
      codeExample: {
        title: 'Attribuer un tarif de transport selon l’âge',
        filename: 'TarifBus.java',
        language: 'java',
        code: `public class TarifBus {
    public static void main(String[] args) {
        int age = 15;
        int tarif;

        if (age < 5) {
            tarif = 0; // Gratuit pour les tout-petits
        } else if (age < 18) {
            tarif = 1500; // Demi-tarif scolaire
        } else {
            tarif = 3000; // Tarif adulte
        }

        System.out.println("Tarif à payer : " + tarif + " FCFA");
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 6 : if (age < 5) {',
            explanation:
              'Teste 15 < 5 → faux. Java saute donc le bloc de la ligne 7.',
          },
          {
            lines: 'Ligne 8 : } else if (age < 18) {',
            explanation:
              'Teste 15 < 18 → vrai ! tarif reçoit 1500 et Java ignore le bloc else qui suit.',
          },
          {
            lines: 'Ligne 10 : } else {',
            explanation:
              'Bloc par défaut exécuté uniquement si aucune des conditions précédentes n’était vraie.',
          },
        ],
      },
      exercises: [
        {
          id: '3.2-ex1',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `public class Mention {
    public static void main(String[] args) {
        double moy = 14.5;
        if (moy >= 16) {
            System.out.println("Très Bien");
        } else if (moy >= 14) {
            System.out.println("Bien");
        } else if (moy >= 12) {
            System.out.println("Assez Bien");
        } else {
            System.out.println("Passable");
        }
    }
}`,
          acceptedOutputs: ['Bien'],
          hint1: 'Java teste les conditions de haut en bas et s’arrête dès la première vraie.',
          hint2: '14.5 >= 16 est faux, puis 14.5 >= 14 est vrai : il affiche « Bien » et saute les `else if` suivants.',
          explanation:
            'La première condition vraie est `moy >= 14`, donc seul `Bien` est affiché.',
          lessonRef: 'Leçon 3.2 · Définition Chaîne else if',
        },
        {
          id: '3.2-ex2',
          type: 'find_error',
          prompt: 'Repère la ligne fautive (piège classique du point-virgule) et choisis la correction :',
          lines: [
            'public class Solde {',
            '    public static void main(String[] args) {',
            '        int solde = 200;',
            '        if (solde >= 1000); {',
            '            System.out.println("Achat validé");',
            '        }',
            '    }',
            '}',
          ],
          errorLineIndex: 3,
          fixOptions: [
            '        if (solde >= 1000) {',
            '        if solde >= 1000 {',
            '        if (solde >= 1000) ;',
          ],
          correctFixIndex: 0,
          hint1: 'Relis la note sur le point-virgule après `if (...)`.',
          hint2: 'À la ligne 4, il y a un `;` entre `)` et `{` qui casse le `if`.',
          explanation:
            'Le `;` après `if (solde >= 1000)` termine la condition vide et fait que « Achat validé » s’affiche même avec 200 FCFA.',
          lessonRef: 'Leçon 3.2 · Note Point-virgule interdit après if',
        },
        {
          id: '3.2-ex3',
          type: 'fill_blank',
          prompt: 'Complète ce test pour afficher `Pair` si `n % 2 == 0`, sinon `Impair` :',
          template: '___1___ (n % 2 == 0) {\n    System.out.println("Pair");\n} ___2___ {\n    System.out.println("Impair");\n}',
          blanks: [
            { id: '1', accepted: ['if'], placeholder: 'si' },
            { id: '2', accepted: ['else'], placeholder: 'sinon' },
          ],
          hint1: 'En anglais, « si » se dit `if` et « sinon » se dit `else`.',
          hint2: 'Attention aux minuscules : Java écrit `if` et `else`.',
          explanation: 'On utilise `if (...) { ... } else { ... }`.',
          lessonRef: 'Leçon 3.2 · Définition Instruction conditionnelle',
        },
        {
          id: '3.2-ex4',
          type: 'qcm',
          prompt: 'Pourquoi l’ordre des conditions dans un `if / else if` est-il crucial pour les mentions sur 20 ?',
          options: [
            'Parce que si tu mets `if (moy >= 10)` tout en haut, un élève qui a 18/20 sera bloqué dès la première ligne et n’atteindra jamais `>= 16`.',
            'Parce que Java interdit de mettre plus de 2 `else if`.',
            'L’ordre n’a aucune importance.',
          ],
          correctIndex: 0,
          hint1: 'Java s’arrête à la TOUTE PREMIÈRE condition vraie.',
          hint2: '18 est aussi `>= 10` ! Si `>= 10` est testé en premier, il attrape 18.',
          explanation:
            'Dans un `if / else if` par seuils décroissants, il faut toujours tester le seuil le plus élevé en premier.',
          lessonRef: 'Leçon 3.2 · Deuxième « C’est-à-dire »',
        },
        {
          id: '3.2-ex5',
          type: 'order_lines',
          prompt: 'Remets ces lignes dans le bon ordre pour tester si un prix dépasse 10000 FCFA :',
          lines: [
            '} else {',
            '    System.out.println("Prix élevé");',
            'if (prix > 10000) {',
            '    System.out.println("Prix abordable");',
            '}',
          ],
          correctOrder: [2, 1, 0, 3, 4],
          hint1: 'Commence par `if (prix > 10000) {`.',
          hint2: 'Si `prix > 10000` est vrai, le message est « Prix élevé », sinon « Prix abordable ».',
          explanation:
            'Le bloc `if` affiche « Prix élevé », puis `} else {` affiche « Prix abordable ».',
          lessonRef: 'Leçon 3.2 · Exemple TarifBus.java',
        },
        {
          id: '3.2-ex6',
          type: 'predict_output',
          prompt: 'Attention : ici il y a DEUX `if` séparés (sans `else`). Qu’affiche ce code pour `x = 18` ?',
          code: `public class DeuxIf {
    public static void main(String[] args) {
        int x = 18;
        if (x >= 10) {
            System.out.println("Admis");
        }
        if (x >= 16) {
            System.out.println("Félicitations");
        }
    }
}`,
          acceptedOutputs: ['Admis\nFélicitations'],
          hint1: 'Contrairement à `else if`, un deuxième `if` indépendant est TOUJOURS testé.',
          hint2: '18 >= 10 est vrai, ET 18 >= 16 est aussi vrai.',
          explanation:
            'Comme il n’y a pas de `else`, les deux `if` sont évalués séparément et les deux lignes s’affichent.',
          lessonRef: 'Leçon 3.2 · Définition Chaîne else if',
        },
      ],
    },
    {
      id: '3.3',
      number: '3.3',
      title: 'Opérateurs logiques : &&, || et !',
      mainConcept: 'Combiner ou inverser plusieurs conditions booléennes',
      why: 'Dans la vraie vie, une décision dépend souvent de plusieurs critères à la fois : par exemple, vérifier qu’une note est comprise entre 0 et 20, ou accorder une réduction aux étudiants OU aux seniors.',
      explanation: [
        {
          kind: 'definition',
          term: 'ET logique (&&)',
          definition:
            'Renvoie `true` uniquement si les DEUX conditions (gauche ET droite) sont vraies en même temps.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que pour tester si une note est valide entre 0 et 20, on écrit `note >= 0 && note <= 20` — jamais `0 <= note <= 20` qui est interdit en Java !',
        },
        {
          kind: 'definition',
          term: 'OU logique (||)',
          definition:
            'Renvoie `true` dès qu’AU MOINS UNE des deux conditions est vraie (l’une, l’autre, ou les deux).',
        },
        {
          kind: 'definition',
          term: 'NON logique (!)',
          definition:
            'Inverse un booléen : `!true` devient `false`, et `!false` devient `true`.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que si `boolean estFerme = false;`, alors `!estFerme` se lit « n’est PAS fermé » et vaut `true`.',
        },
        {
          kind: 'comparison_table',
          headers: ['Expression', 'Résultat si A=true, B=false', 'Condition pour être true'],
          rows: [
            ['A && B', 'false', 'A et B doivent être true tous les deux'],
            ['A || B', 'true', 'Il suffit qu’un seul des deux soit true'],
            ['!A', 'false', 'A doit être false'],
          ],
        },
      ],
      codeExample: {
        title: 'Valider un retrait Mobile Money avec plusieurs conditions',
        filename: 'ValidationRetrait.java',
        language: 'java',
        code: `public class ValidationRetrait {
    public static void main(String[] args) {
        int solde = 12000;
        int montant = 5000;
        boolean compteBloque = false;

        // Le montant doit être positif ET <= solde ET le compte non bloqué
        boolean peutRetirer = (montant > 0) && (montant <= solde) && (!compteBloque);

        // Réduction si montant >= 10000 OU jour de promo
        boolean promo = true;
        boolean fraisOfferts = (montant >= 10000) || promo;

        System.out.println("Retrait autorisé : " + peutRetirer);
        System.out.println("Frais offerts : " + fraisOfferts);
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 8 : (montant > 0) && (montant <= solde) && (!compteBloque)',
            explanation:
              '5000 > 0 (true), 5000 <= 12000 (true), !false (true). Les trois étant vrais, && renvoie true.',
          },
          {
            lines: 'Ligne 12 : (montant >= 10000) || promo',
            explanation:
              '5000 >= 10000 est false, mais promo est true. Avec ||, un seul côté vrai suffit : fraisOfferts vaut true.',
          },
        ],
      },
      exercises: [
        {
          id: '3.3-ex1',
          type: 'find_error',
          prompt: 'Ce test mathématique `0 <= note <= 20` est invalide en Java. Repère la ligne et choisis la bonne écriture Java :',
          lines: [
            'public class ControleNote {',
            '    public static void main(String[] args) {',
            '        double note = 14.0;',
            '        if (0 <= note <= 20) {',
            '            System.out.println("Note valide");',
            '        }',
            '    }',
            '}',
          ],
          errorLineIndex: 3,
          fixOptions: [
            '        if (note >= 0 && note <= 20) {',
            '        if (note >= 0 || note <= 20) {',
            '        if (0 <= note && <= 20) {',
          ],
          correctFixIndex: 0,
          hint1: 'En Java, il faut répéter la variable `note` de chaque côté de l’opérateur logique.',
          hint2: 'La note doit être `>= 0` ET `<= 20` en même temps.',
          explanation:
            'En Java on sépare toujours les deux comparaisons avec `&&` : `note >= 0 && note <= 20`.',
          lessonRef: 'Leçon 3.3 · Premier « C’est-à-dire »',
        },
        {
          id: '3.3-ex2',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `public class Logique {
    public static void main(String[] args) {
        boolean aPlu = false;
        boolean aParapluie = true;
        System.out.println(!aPlu && aParapluie);
        System.out.println(aPlu || aParapluie);
    }
}`,
          acceptedOutputs: ['true\ntrue'],
          hint1: '`!aPlu` inverse `false`, donc devient `true`.',
          hint2: '`true && true` vaut `true`, et `false || true` vaut aussi `true`.',
          explanation:
            '`!false` donne `true`, donc les deux lignes affichent `true`.',
          lessonRef: 'Leçon 3.3 · Tableau récapitulatif',
        },
        {
          id: '3.3-ex3',
          type: 'fill_blank',
          prompt: 'Complète la condition : un passager a droit à une réduction s’il est étudiant OU s’il a moins de 12 ans :',
          template: 'boolean reduction = estEtudiant ___1___ (age < 12);',
          blanks: [{ id: '1', accepted: ['||'], placeholder: 'op' }],
          hint1: 'Le mot clé de la phrase est « OU ».',
          hint2: 'Le « OU logique » s’écrit avec deux barres verticales `||`.',
          explanation: 'On utilise `||` pour exprimer un OU logique.',
          lessonRef: 'Leçon 3.3 · Définition OU logique (||)',
        },
        {
          id: '3.3-ex4',
          type: 'qcm',
          prompt: 'Pourquoi `if (note >= 0 || note <= 20)` est-il une erreur de logique si tu veux vérifier qu’une note est entre 0 et 20 ?',
          options: [
            'Parce que même `-5` est `<= 20` et `50` est `>= 0`, donc `||` serait vrai pour absolument tous les nombres !',
            'Parce que `||` est réservé aux textes.',
            'Ce n’est pas une erreur, ça marche très bien.',
          ],
          correctIndex: 0,
          hint1: 'Teste mentalement `note = 50` avec `||`.',
          hint2: '50 >= 0 est `true`, donc avec `||` toute l’expression devient `true`.',
          explanation:
            'Avec `||`, tout nombre est soit >= 0 soit <= 20 ! Pour un intervalle, il faut obligatoirement `&&`.',
          lessonRef: 'Leçon 3.3 · Définitions ET (&&) vs OU (||)',
        },
        {
          id: '3.3-ex5',
          type: 'fill_blank',
          prompt: 'Écris l’expression qui vaut `true` uniquement quand `estEnLigne` est faux :',
          template: 'boolean horsLigne = ___1___estEnLigne;',
          blanks: [{ id: '1', accepted: ['!'], placeholder: 'op' }],
          hint1: 'Quel opérateur inverse un booléen ?',
          hint2: 'C’est le point d’exclamation `!`.',
          explanation: '`!estEnLigne` vaut `true` quand `estEnLigne` vaut `false`.',
          lessonRef: 'Leçon 3.3 · Définition NON logique (!)',
        },
        {
          id: '3.3-ex6',
          type: 'qcm',
          prompt: 'Si `int prix = 2500;` et `boolean carteFidelite = false;`, que vaut `(prix >= 3000) && carteFidelite` ?',
          options: ['true', 'false', '2500'],
          correctIndex: 1,
          hint1: 'Avec `&&`, il faut que les deux côtés soient vrais.',
          hint2: 'Ici les deux côtés sont même faux.',
          explanation: 'Les deux conditions sont fausses, donc `&&` renvoie `false`.',
          lessonRef: 'Leçon 3.3 · Définition ET logique (&&)',
        },
      ],
    },
    {
      id: '3.4',
      number: '3.4',
      title: 'switch et opérateur ternaire',
      mainConcept: 'Choisir parmi des cas fixes avec switch et écrire un choix court avec ? :',
      why: 'Quand tu compares une même variable à 5 ou 6 valeurs précises (comme un numéro de menu USSD `*126#`) ou que tu choisis entre deux valeurs sur une seule ligne, `switch` et l’opérateur ternaire rendent ton code beaucoup plus lisible.',
      explanation: [
        {
          kind: 'definition',
          term: 'switch (aiguillage par cas)',
          definition:
            'Une structure qui inspecte la valeur exacte d’une variable (`int`, `char` ou `String`) et saute directement vers le `case` correspondant, avec un `default` si aucun cas ne correspond.',
        },
        {
          kind: 'definition',
          term: 'break dans un switch',
          definition:
            'Le mot-clé placé à la fin d’un `case` pour sortir immédiatement du `switch`. Sans `break`, Java continue d’exécuter les `case` suivants !',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `switch` est plus clair que dix `else if (choix == 1)`, `else if (choix == 2)` à la suite, à condition de bien penser au `break;` à la fin de chaque cas.',
        },
        {
          kind: 'definition',
          term: 'Opérateur ternaire (? :)',
          definition:
            'Un raccourci d’écriture sur une seule ligne qui choisit entre deux valeurs selon une condition : `condition ? valeurSiVrai : valeurSiFaux`.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `String statut = (moy >= 10) ? "Admis" : "Ajourné";` remplace 5 lignes de `if / else` pour une affectation simple entre deux valeurs.',
        },
      ],
      codeExample: {
        title: 'Menu Mobile Money (switch) et statut (opérateur ternaire)',
        filename: 'MenuSwitchTernaire.java',
        language: 'java',
        code: `public class MenuSwitchTernaire {
    public static void main(String[] args) {
        int choix = 2;

        switch (choix) {
            case 1:
                System.out.println("Consulter le solde");
                break;
            case 2:
                System.out.println("Envoyer de l'argent");
                break;
            case 3:
                System.out.println("Acheter du crédit");
                break;
            default:
                System.out.println("Option inconnue");
        }

        double moyenne = 11.5;
        String resultat = (moyenne >= 10) ? "Admis" : "Ajourné";
        System.out.println("Décision : " + resultat);
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 5 : switch (choix) {',
            explanation: 'Inspecte la valeur de choix (qui vaut 2).',
          },
          {
            lines: 'Lignes 9 à 11 : case 2: ... break;',
            explanation:
              'Comme choix vaut 2, Java exécute ce bloc, affiche « Envoyer de l’argent », puis sort grâce à break.',
          },
          {
            lines: 'Ligne 15 : default:',
            explanation:
              'Équivalent du else : exécuté uniquement si choix ne vaut ni 1, ni 2, ni 3.',
          },
          {
            lines: 'Ligne 20 : (moyenne >= 10) ? "Admis" : "Ajourné";',
            explanation:
              '11.5 >= 10 étant vrai, l’opérateur ternaire renvoie la première valeur ("Admis").',
          },
        ],
      },
      exercises: [
        {
          id: '3.4-ex1',
          type: 'predict_output',
          prompt: 'Attention, il manque un `break;` après le `case 1` ! Qu’affiche ce programme ?',
          code: `public class SansBreak {
    public static void main(String[] args) {
        int code = 1;
        switch (code) {
            case 1:
                System.out.println("Un");
            case 2:
                System.out.println("Deux");
                break;
            default:
                System.out.println("Autre");
        }
    }
}`,
          acceptedOutputs: ['Un\nDeux'],
          hint1: 'Relis la définition de `break` dans un `switch`.',
          hint2: 'Sans `break;` à la fin de `case 1`, Java continue tout droit dans `case 2` jusqu’au prochain `break;`.',
          explanation:
            'Sans `break` après `case 1`, Java exécute `case 1` puis tombe dans `case 2` et s’arrête au `break;` de `case 2`.',
          lessonRef: 'Leçon 3.4 · Définition break dans un switch',
        },
        {
          id: '3.4-ex2',
          type: 'fill_blank',
          prompt: 'Réécris ce choix court avec l’opérateur ternaire : si `age >= 18`, `"Majeur"`, sinon `"Mineur"` :',
          template: 'String statut = (age >= 18) ___1___ "Majeur" ___2___ "Mineur";',
          blanks: [
            { id: '1', accepted: ['?'], placeholder: '?' },
            { id: '2', accepted: [':'], placeholder: ':' },
          ],
          hint1: 'Le format est `condition ? siVrai : siFaux`.',
          hint2: 'D’abord le point d’interrogation `?`, puis les deux-points `:`.',
          explanation:
            'L’opérateur ternaire utilise `?` après la condition et `:` entre les deux résultats possibles.',
          lessonRef: 'Leçon 3.4 · Définition Opérateur ternaire',
        },
        {
          id: '3.4-ex3',
          type: 'qcm',
          prompt: 'Dans un `switch`, à quoi sert la section `default:` ?',
          options: [
            'À gérer tous les cas qui ne correspondent à aucun `case` prévu.',
            'À redémarrer le programme au début.',
            'Elle est obligatoire même si tous les cas sont couverts.',
          ],
          correctIndex: 0,
          hint1: 'Compare `default:` avec le `else` d’une chaîne `if / else if`.',
          hint2: 'Si la variable ne vaut aucun des `case` listés, Java va dans `default:`.',
          explanation:
            '`default:` joue le rôle du `else` final pour les valeurs imprévues.',
          lessonRef: 'Leçon 3.4 · Exemple MenuSwitchTernaire.java (ligne 15)',
        },
        {
          id: '3.4-ex4',
          type: 'predict_output',
          prompt: 'Qu’affiche cet opérateur ternaire ?',
          code: `public class FraisTernaire {
    public static void main(String[] args) {
        int montant = 800;
        int frais = (montant >= 5000) ? 100 : 50;
        System.out.println(frais);
    }
}`,
          acceptedOutputs: ['50'],
          hint1: 'Teste d’abord la condition `800 >= 5000`.',
          hint2: 'La condition est fausse, donc Java choisit la valeur située après `:`.',
          explanation:
            '`800 >= 5000` est faux, donc l’opérateur ternaire renvoie `50`.',
          lessonRef: 'Leçon 3.4 · Définition Opérateur ternaire',
        },
        {
          id: '3.4-ex5',
          type: 'qcm',
          prompt: 'Quand faut-il préférer `if / else if` plutôt que `switch` ?',
          options: [
            'Quand tu compares des intervalles (`moyenne >= 14.5`) ou des plages de nombres décimaux.',
            'Quand tu compares un entier à 1, 2 ou 3.',
            'Jamais, `switch` remplace tous les `if`.',
          ],
          correctIndex: 0,
          hint1: 'Un `switch` ne teste que des égalités exactes sur des valeurs précises (pas `>=` ni des `double`).',
          hint2: 'Pour tester `>= 16`, `>= 14`, on utilise `if / else if`.',
          explanation:
            '`switch` ne fonctionne pas sur des intervalles (`>=`, `<`) ni sur des `double` : on garde `if / else if` pour les plages de notes.',
          lessonRef: 'Leçon 3.4 · Définition switch',
        },
        {
          id: '3.4-ex6',
          type: 'order_lines',
          prompt: 'Remets dans le bon ordre ce `switch` qui traduit le code devise `"XAF"` :',
          lines: [
            '        break;',
            '    case "XAF":',
            'switch (devise) {',
            '        System.out.println("Franc CFA");',
            '}',
          ],
          correctOrder: [2, 1, 3, 0, 4],
          hint1: 'On ouvre `switch (devise) {` puis le `case`.',
          hint2: 'À l’intérieur du `case`, on met le `println` puis le `break;`, et on referme `}`.',
          explanation:
            'Structure d’un `switch` : `switch (...) { case ...: action; break; }`.',
          lessonRef: 'Leçon 3.4 · Exemple MenuSwitchTernaire.java',
        },
      ],
    },
    {
      id: '3.5',
      number: '3.5',
      title: 'Comparer des chaînes (equals, compareTo ; pas ==)',
      mainConcept: 'Utiliser equals, equalsIgnoreCase et compareTo sur les String au lieu de ==',
      why: 'En Java, écrire `nom == "Douala"` pour comparer deux textes est l’un des pièges les plus célèbres : cela échoue souvent sur des saisies clavier même quand les mots sont identiques !',
      explanation: [
        {
          kind: 'definition',
          term: 'Type référence (String)',
          definition:
            'Contrairement à `int` ou `double` qui contiennent directement un nombre, une variable `String` stocke l’adresse (la référence) de l’endroit en mémoire où le texte est rangé.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `==` sur deux `String` compare leurs adresses en mémoire (est-ce le même objet ?) et NON les lettres qu’elles contiennent ! Quand un mot vient du clavier via `Scanner`, il a une nouvelle adresse, donc `==` renvoie `false` même si les deux textes sont `"Douala"`.',
        },
        {
          kind: 'comparison_table',
          headers: ['Méthode sur String', 'Ce qu’elle fait', 'Résultat'],
          rows: [
            ['a.equals(b)', 'Vérifie si les lettres sont identiques (majuscules comptées)', 'boolean (true/false)'],
            ['a.equalsIgnoreCase(b)', 'Vérifie l’égalité sans tenir compte des majuscules/minuscules', 'boolean (true/false)'],
            ['a.compareTo(b)', 'Compare dans l’ordre alphabétique (dictionnaire)', 'int (< 0, 0 ou > 0)'],
          ],
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que pour `a.compareTo(b)` : si `a` vient AVANT `b` dans le dictionnaire (ex: `"Bafoussam"` avant `"Douala"`), le résultat est négatif (`< 0`) ; s’ils sont identiques, il vaut `0` ; si `a` vient APRÈS, il est positif (`> 0`).',
        },
      ],
      codeExample: {
        title: 'Comparer des villes et trier alphabétiquement deux noms',
        filename: 'ComparerChaines.java',
        language: 'java',
        code: `public class ComparerChaines {
    public static void main(String[] args) {
        String saisie = new String("yaounde");
        String cible = "Yaounde";

        // Mauvais : saisie == cible serait false ici !
        boolean exact = saisie.equals(cible);
        boolean sansCasse = saisie.equalsIgnoreCase(cible);

        String nom1 = "Abanda";
        String nom2 = "Mbarga";
        int ordre = nom1.compareTo(nom2); // négatif car A < M

        System.out.println("Égalité exacte : " + exact);
        System.out.println("Sans casse : " + sansCasse);
        System.out.println("Abanda avant Mbarga : " + (ordre < 0));
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 3 : String saisie = new String("yaounde");',
            explanation:
              'Crée un nouvel objet String en mémoire (comme le fait Scanner quand l’utilisateur tape un mot).',
          },
          {
            lines: 'Ligne 7 : saisie.equals(cible)',
            explanation:
              'Compare les caractères : "y" minuscule ≠ "Y" majuscule, donc exact vaut false.',
          },
          {
            lines: 'Ligne 8 : saisie.equalsIgnoreCase(cible)',
            explanation:
              'Ignore la différence minuscule/majuscule : sansCasse vaut true.',
          },
          {
            lines: 'Ligne 12 : int ordre = nom1.compareTo(nom2);',
            explanation:
              'Compare alphabétiquement "Abanda" et "Mbarga" : ordre est négatif (< 0).',
          },
        ],
      },
      exercises: [
        {
          id: '3.5-ex1',
          type: 'qcm',
          prompt: 'Pourquoi ne doit-on JAMAIS comparer deux `String` avec `==` ?',
          options: [
            'Parce que `==` compare les adresses en mémoire des objets, et non le texte à l’intérieur.',
            'Parce que `==` provoque toujours une erreur de compilation sur les `String`.',
            'Parce que `==` ne marche que pour les mots de moins de 3 lettres.',
          ],
          correctIndex: 0,
          hint1: 'Relis la définition de Type référence (String) et le premier « C’est-à-dire ».',
          hint2: 'Deux objets créés séparément avec les mêmes lettres ont deux adresses différentes.',
          explanation:
            '`==` compare les références (adresses mémoire) ; pour comparer le contenu textuel, on utilise `.equals(...)`.',
          lessonRef: 'Leçon 3.5 · Premier « C’est-à-dire »',
        },
        {
          id: '3.5-ex2',
          type: 'fill_blank',
          prompt: 'Complète la condition pour vérifier si `devise` vaut `"EUR"` ou `"eur"` sans tenir compte des majuscules :',
          template: 'if (devise.___1___("EUR")) {',
          blanks: [{ id: '1', accepted: ['equalsIgnoreCase'], placeholder: 'méthode' }],
          hint1: 'Il existe une méthode qui ignore la casse (majuscules/minuscules).',
          hint2: 'C’est `equals` suivi de `IgnoreCase`.',
          explanation:
            '`equalsIgnoreCase` compare deux chaînes en ignorant les majuscules/minuscules.',
          lessonRef: 'Leçon 3.5 · Tableau des méthodes sur String',
        },
        {
          id: '3.5-ex3',
          type: 'find_error',
          prompt: 'Ce code risque d’échouer avec une saisie clavier. Trouve la ligne fautive et sa correction :',
          lines: [
            'public class Connexion {',
            '    public static void main(String[] args) {',
            '        String ville = new String("Kribi");',
            '        if (ville == "Kribi") {',
            '            System.out.println("Bienvenue au bord de la mer !");',
            '        }',
            '    }',
            '}',
          ],
          errorLineIndex: 3,
          fixOptions: [
            '        if (ville.equals("Kribi")) {',
            '        if (ville = "Kribi") {',
            '        if (ville.compareTo("Kribi")) {',
          ],
          correctFixIndex: 0,
          hint1: 'Regarde comment la variable `ville` est comparée à `"Kribi"` à la ligne 4.',
          hint2: 'Remplace `==` par `.equals(...)`. Note que `compareTo` renvoie un `int`, pas un `boolean`.',
          explanation:
            'Il faut utiliser `ville.equals("Kribi")` pour comparer deux chaînes de caractères.',
          lessonRef: 'Leçon 3.5 · Tableau et exemple ComparerChaines.java',
        },
        {
          id: '3.5-ex4',
          type: 'qcm',
          prompt: 'Si `"Douala".compareTo("Garoua")` renvoie un nombre NÉGATIF (`< 0`), qu’est-ce que cela signifie ?',
          options: [
            'Que "Douala" vient avant "Garoua" dans l’ordre alphabétique.',
            'Que "Douala" est plus court en nombre de lettres.',
            'Qu’il y a une erreur dans les mots.',
          ],
          correctIndex: 0,
          hint1: 'D vient avant G dans l’alphabet.',
          hint2: '`a.compareTo(b) < 0` signifie toujours que `a` se classe avant `b`.',
          explanation:
            '`compareTo` retourne un entier négatif lorsque la première chaîne précède la seconde dans l’ordre alphabétique.',
          lessonRef: 'Leçon 3.5 · Deuxième « C’est-à-dire »',
        },
        {
          id: '3.5-ex5',
          type: 'predict_output',
          prompt: 'Qu’affiche ce programme ?',
          code: `public class TestEquals {
    public static void main(String[] args) {
        String a = "Maroua";
        String b = "maroua";
        System.out.println(a.equals(b));
        System.out.println(a.equalsIgnoreCase(b));
    }
}`,
          acceptedOutputs: ['false\ntrue'],
          hint1: '`equals` tient compte des majuscules (`M` ≠ `m`).',
          hint2: '`equalsIgnoreCase` les ignore.',
          explanation:
            '`equals` renvoie `false` à cause du `M` majuscule, et `equalsIgnoreCase` renvoie `true`.',
          lessonRef: 'Leçon 3.5 · Exemple ComparerChaines.java',
        },
        {
          id: '3.5-ex6',
          type: 'fill_blank',
          prompt: 'Complète pour vérifier si `mot1` et `mot2` sont identiques selon `compareTo` :',
          template: 'boolean identiques = (mot1.compareTo(mot2) ___1___ 0);',
          blanks: [{ id: '1', accepted: ['=='], placeholder: 'op' }],
          hint1: 'Que renvoie `compareTo` quand les deux textes sont exactement égaux ?',
          hint2: 'Il renvoie l’entier `0`, et pour un `int` on compare bien avec `==`.',
          explanation:
            '`compareTo` renvoie un `int` égal à `0` lorsque les deux chaînes sont identiques.',
          lessonRef: 'Leçon 3.5 · Deuxième « C’est-à-dire »',
        },
      ],
    },
    {
      id: '3.6',
      number: '3.6',
      title: 'Comparer des nombres décimaux (tolérance)',
      mainConcept: 'Comparer deux double avec Math.abs(a - b) < epsilon au lieu de ==',
      why: 'En informatique, certains calculs avec des nombres décimaux comme `0.1 + 0.2` donnent `0.30000000000000004` : comparer deux `double` avec `==` peut donc répondre `false` alors qu’ils sont mathématiquement égaux !',
      explanation: [
        {
          kind: 'definition',
          term: 'Imprécision des virgules flottantes (double)',
          definition:
            'La minuscule erreur d’arrondi (de l’ordre du milliardième de milliardième) qui apparaît quand l’ordinateur stocke certains nombres décimaux en binaire.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `0.1 + 0.2 == 0.3` vaut `false` en Java ! L’écart est minuscule (`0.00000000000000004`), mais `==` exige une égalité au dernier bit près.',
        },
        {
          kind: 'definition',
          term: 'Tolérance (epsilon) et Math.abs',
          definition:
            'On considère deux décimaux égaux si leur écart absolu `Math.abs(a - b)` est plus petit qu’un tout petit seuil de tolérance (appelé epsilon, par exemple `0.0001` ou `1e-9`).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `Math.abs(a - b)` calcule la distance positive entre `a` et `b` (que `a` soit un peu plus grand ou un peu plus petit que `b`), et si cette distance est inférieure à `0.0001`, on accepte qu’ils soient égaux.',
        },
      ],
      codeExample: {
        title: 'Comparer deux montants calculés en double avec tolérance',
        filename: 'ComparaisonDecimaux.java',
        language: 'java',
        code: `public class ComparaisonDecimaux {
    public static void main(String[] args) {
        double somme = 0.1 + 0.2;
        double attendu = 0.3;

        // Comparaison directe risquée :
        System.out.println("Avec == : " + (somme == attendu));

        // Comparaison fiable avec une tolérance (epsilon) :
        double epsilon = 0.0001;
        boolean sontEgaux = Math.abs(somme - attendu) < epsilon;
        System.out.println("Avec tolérance : " + sontEgaux);
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 3 : double somme = 0.1 + 0.2;',
            explanation:
              'En mémoire binaire, 0.1 + 0.2 vaut environ 0.30000000000000004.',
          },
          {
            lines: 'Ligne 7 : somme == attendu',
            explanation:
              'Renvoie false à cause du 4 tout au bout de la 17e décimale.',
          },
          {
            lines: 'Lignes 10 et 11 : Math.abs(somme - attendu) < epsilon',
            explanation:
              'L’écart vaut 0.00000000000000004, qui est bien plus petit que 0.0001 : sontEgaux vaut true !',
          },
        ],
      },
      exercises: [
        {
          id: '3.6-ex1',
          type: 'predict_output',
          prompt: 'Que va afficher `System.out.println(0.1 + 0.2 == 0.3);` en Java ?',
          code: `public class Flottant {
    public static void main(String[] args) {
        System.out.println(0.1 + 0.2 == 0.3);
    }
}`,
          acceptedOutputs: ['false'],
          hint1: 'C’est l’exemple exact vu dans la leçon !',
          hint2: 'À cause de l’arrondi binaire, `0.1 + 0.2` vaut `0.30000000000000004`.',
          explanation:
            'L’égalité stricte `==` échoue sur certains calculs décimaux et affiche `false`.',
          lessonRef: 'Leçon 3.6 · Premier « C’est-à-dire »',
        },
        {
          id: '3.6-ex2',
          type: 'qcm',
          prompt: 'À quoi sert `Math.abs(a - b)` dans la comparaison de deux `double` ?',
          options: [
            'À supprimer le signe moins pour obtenir toujours une distance positive entre `a` et `b`.',
            'À convertir un `double` en `String`.',
            'À multiplier `a` par `b`.',
          ],
          correctIndex: 0,
          hint1: '`abs` est l’abréviation de « valeur absolue ».',
          hint2: 'Si `a < b`, `a - b` serait négatif, donc toujours `< 0.0001` même si l’écart est énorme ! `Math.abs` évite cette erreur.',
          explanation:
            '`Math.abs` garantit que la différence mesurée est toujours positive, que `a` soit plus grand ou plus petit que `b`.',
          lessonRef: 'Leçon 3.6 · Deuxième « C’est-à-dire »',
        },
        {
          id: '3.6-ex3',
          type: 'fill_blank',
          prompt: 'Complète la comparaison fiable entre `prix1` et `prix2` avec une tolérance `epsilon = 0.01` :',
          template: 'boolean egaux = Math.___1___(prix1 - prix2) ___2___ 0.01;',
          blanks: [
            { id: '1', accepted: ['abs'], placeholder: 'méthode' },
            { id: '2', accepted: ['<', '<='], placeholder: 'op' },
          ],
          hint1: 'La méthode pour la valeur absolue dans `Math` a 3 lettres.',
          hint2: 'L’écart doit être inférieur (`<`) à la tolérance `0.01`.',
          explanation:
            'On écrit `Math.abs(prix1 - prix2) < 0.01`.',
          lessonRef: 'Leçon 3.6 · Définition Tolérance et exemple ComparaisonDecimaux.java',
        },
        {
          id: '3.6-ex4',
          type: 'find_error',
          prompt: 'Ce code prétend que `10.0` et `50.0` sont égaux parce qu’il oublie la valeur absolue ! Repère la ligne fautive et corrige-la :',
          lines: [
            'public class PiegeDiff {',
            '    public static void main(String[] args) {',
            '        double a = 10.0;',
            '        double b = 50.0;',
            '        boolean egaux = (a - b) < 0.001;',
            '        System.out.println(egaux);',
            '    }',
            '}',
          ],
          errorLineIndex: 4,
          fixOptions: [
            '        boolean egaux = Math.abs(a - b) < 0.001;',
            '        boolean egaux = (a - b) > 0.001;',
            '        boolean egaux = (a + b) < 0.001;',
          ],
          correctFixIndex: 0,
          hint1: 'Calcule `10.0 - 50.0` : cela donne `-40.0`, qui est bien plus petit que `0.001` !',
          hint2: 'Il faut entourer `(a - b)` avec `Math.abs(...)`.',
          explanation:
            'Sans `Math.abs`, un écart négatif (`-40.0`) est toujours `< 0.001` et fausse le test !',
          lessonRef: 'Leçon 3.6 · Deuxième « C’est-à-dire »',
        },
        {
          id: '3.6-ex5',
          type: 'qcm',
          prompt: 'Faut-il aussi utiliser une tolérance pour comparer deux `int` (entiers), par exemple deux montants exacts en FCFA ?',
          options: [
            'Non, les `int` sont stockés de manière 100 % exacte : `==` est toujours fiable sur les `int`.',
            'Oui, même `5 == 5` peut échouer sur des `int`.',
            'Uniquement le lundi.',
          ],
          correctIndex: 0,
          hint1: 'L’imprécision vient de la virgule flottante (`double`).',
          hint2: 'Les entiers (`int`) n’ont pas de virgule et sont exacts.',
          explanation:
            'Les entiers (`int`) sont exacts en binaire : `==` fonctionne toujours parfaitement sur les `int`. La tolérance sert uniquement aux décimaux (`double`).',
          lessonRef: 'Leçon 3.6 · Définition Imprécision des virgules flottantes',
        },
        {
          id: '3.6-ex6',
          type: 'qcm',
          prompt: 'Avec `double epsilon = 0.01;`, si `a = 12.504` et `b = 12.501`, que vaut `Math.abs(a - b) < epsilon` ?',
          options: ['true', 'false', '0.003'],
          correctIndex: 0,
          hint1: 'Calcule `12.504 - 12.501`.',
          hint2: 'L’écart vaut `0.003`, qui est bien inférieur à `0.01`.',
          explanation:
            '`0.003 < 0.01` est vrai, donc le test renvoie `true`.',
          lessonRef: 'Leçon 3.6 · Exemple ComparaisonDecimaux.java',
        },
      ],
    },
  ],
  miniProjects: [
    {
      id: 'mp-3.1',
      number: '3.1',
      title: 'Plus grand de trois nombres',
      summary:
        'Écris un algorithme qui lit trois nombres entiers saisis au clavier et détermine lequel est le plus grand (même en cas d’égalité entre deux nombres).',
      competencies: [
        'Comparer plusieurs nombres avec >= et && ou une variable max',
        'Gérer les égalités sans erreur',
      ],
      challenge: {
        id: 'mp-3.1-challenge',
        type: 'vscode_challenge',
        title: 'Défi VS Code : Plus grand de trois nombres',
        prompt:
          'Crée `PlusGrandDesTrois.java` dans VS Code. Le programme lit 3 entiers `a`, `b`, `c` au clavier et affiche exactement `Max : <valeur>`. Teste les deux cas ci-dessous et colle les sorties.',
        filename: 'PlusGrandDesTrois.java',
        skeletonCode: `import java.util.Scanner;

public class PlusGrandDesTrois {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int a = sc.nextInt();
        int b = sc.nextInt();
        int c = sc.nextInt();

        // Trouve le plus grand parmi a, b, c et affiche "Max : " + max

        sc.close();
    }
}`,
        tests: [
          {
            id: 't1',
            label: 'Test 1 : trois valeurs distinctes (12, 45, 29)',
            input: '12\n45\n29',
            expectedOutput: 'Max : 45',
          },
          {
            id: 't2',
            label: 'Test 2 : ex æquo sur le maximum (30, 18, 30)',
            input: '30\n18\n30',
            expectedOutput: 'Max : 30',
          },
        ],
        hint1:
          'Astuce très propre : pose `int max = a;`, puis teste `if (b > max) { max = b; }` et `if (c > max) { max = c; }`.',
        hint2:
          'Si tu utilises `if / else if`, utilise bien `>=` (et pas `>`) pour gérer le cas où deux nombres sont égaux.',
        explanation:
          'Mettre `max = a` puis comparer successivement `b` et `c` à `max` fonctionne dans tous les cas, y compris les égalités.',
        solutionCode: `import java.util.Scanner;

public class PlusGrandDesTrois {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int a = sc.nextInt();
        int b = sc.nextInt();
        int c = sc.nextInt();

        int max = a;
        if (b > max) {
            max = b;
        }
        if (c > max) {
            max = c;
        }

        System.out.println("Max : " + max);
        sc.close();
    }
}`,
        solutionExplanation:
          'En initialisant `max` avec `a` puis en mettant à jour `max` avec deux `if` indépendants, on trouve toujours la plus grande valeur en 4 lignes.',
        lessonRef: 'Leçons 3.1 et 3.2',
      },
    },
    {
      id: 'mp-3.2',
      number: '3.2',
      title: 'Mention selon la moyenne sur 20',
      summary:
        'Écris un programme qui vérifie d’abord qu’une moyenne saisie est valide (entre 0 et 20), puis affiche le verdict et la mention scolaire correspondante.',
      competencies: [
        'Valider un intervalle [0, 20] avec &&',
        'Ordonner une chaîne if / else if par seuils décroissants',
      ],
      challenge: {
        id: 'mp-3.2-challenge',
        type: 'vscode_challenge',
        title: 'Défi VS Code : Mention sur 20',
        prompt:
          'Crée `MentionMoyenne.java`. Le programme lit un `double moyenne`. Si la moyenne n’est pas dans `[0, 20]`, affiche `Moyenne invalide`. Sinon affiche : `Très Bien` (>= 16), `Bien` (>= 14), `Assez Bien` (>= 12), `Passable` (>= 10), ou `Ajourné` (< 10).',
        filename: 'MentionMoyenne.java',
        skeletonCode: `import java.util.Locale;
import java.util.Scanner;

public class MentionMoyenne {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        double moyenne = sc.nextDouble();

        // 1. Vérifie si moyenne < 0 || moyenne > 20 -> "Moyenne invalide"
        // 2. Sinon teste >= 16, >= 14, >= 12, >= 10, sinon "Ajourné"

        sc.close();
    }
}`,
        tests: [
          {
            id: 't1',
            label: 'Test 1 : moyenne de 14.5',
            input: '14.5',
            expectedOutput: 'Bien',
          },
          {
            id: 't2',
            label: 'Test 2 : moyenne hors barème (22.0)',
            input: '22.0',
            expectedOutput: 'Moyenne invalide',
          },
          {
            id: 't3',
            label: 'Test 3 : moyenne de 9.75',
            input: '9.75',
            expectedOutput: 'Ajourné',
          },
        ],
        hint1:
          'Commence par éliminer les valeurs hors barème avec `if (moyenne < 0 || moyenne > 20)`.',
        hint2:
          'Enchaîne ensuite avec `else if (moyenne >= 16)` puis `14`, `12`, `10`, et termine par `else`.',
        explanation:
          'On valide d’abord l’intervalle [0, 20], puis on classe la moyenne du plus grand seuil au plus petit.',
        solutionCode: `import java.util.Locale;
import java.util.Scanner;

public class MentionMoyenne {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        double moyenne = sc.nextDouble();

        if (moyenne < 0 || moyenne > 20) {
            System.out.println("Moyenne invalide");
        } else if (moyenne >= 16) {
            System.out.println("Très Bien");
        } else if (moyenne >= 14) {
            System.out.println("Bien");
        } else if (moyenne >= 12) {
            System.out.println("Assez Bien");
        } else if (moyenne >= 10) {
            System.out.println("Passable");
        } else {
            System.out.println("Ajourné");
        }

        sc.close();
    }
}`,
        solutionExplanation:
          'La condition d’entrée rejette toute note négative ou supérieure à 20, et les seuils décroissants garantissent une unique mention exacte.',
        lessonRef: 'Leçons 3.2 et 3.3',
      },
    },
    {
      id: 'mp-3.3',
      number: '3.3',
      title: 'Comparateur de deux prix au marché',
      summary:
        'Compare les prix unitaires de deux vendeurs (saisis en décimaux, par exemple au kilo) en utilisant une tolérance pour détecter les prix égaux et afficher l’économie réalisée.',
      competencies: [
        'Comparer deux nombres décimaux avec une tolérance epsilon',
        'Calculer et formater la différence de prix avec printf',
      ],
      challenge: {
        id: 'mp-3.3-challenge',
        type: 'vscode_challenge',
        title: 'Défi VS Code : Comparateur de deux prix',
        prompt:
          'Crée `ComparateurPrix.java`. Le programme lit deux `double` : `prixA` puis `prixB`. Avec une tolérance `epsilon = 0.01` : si `Math.abs(prixA - prixB) < 0.01`, affiche `Même prix` ; sinon si `prixA < prixB`, affiche `Vendeur A moins cher (économie : %.2f)` ; sinon affiche `Vendeur B moins cher (économie : %.2f)`.',
        filename: 'ComparateurPrix.java',
        skeletonCode: `import java.util.Locale;
import java.util.Scanner;

public class ComparateurPrix {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        double prixA = sc.nextDouble();
        double prixB = sc.nextDouble();

        // Compare avec tolérance 0.01 et affiche le vendeur le moins cher

        sc.close();
    }
}`,
        tests: [
          {
            id: 't1',
            label: 'Test 1 : Vendeur A moins cher (1250.00 vs 1400.50)',
            input: '1250.00\n1400.50',
            expectedOutput: 'Vendeur A moins cher (économie : 150.50)',
          },
          {
            id: 't2',
            label: 'Test 2 : Prix quasi égaux (750.004 vs 750.001)',
            input: '750.004\n750.001',
            expectedOutput: 'Même prix',
          },
        ],
        hint1:
          'Teste d’abord l’égalité avec tolérance : `if (Math.abs(prixA - prixB) < 0.01)`.',
        hint2:
          'Pour calculer l’économie dans le cas A < B, fais `prixB - prixA`, et dans l’autre cas `prixA - prixB` (ou `Math.abs(prixA - prixB)`).',
        explanation:
          'En testant d’abord l’égalité avec tolérance avant `<`, on évite qu’un micro-écart binaire désigne un faux gagnant.',
        solutionCode: `import java.util.Locale;
import java.util.Scanner;

public class ComparateurPrix {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        double prixA = sc.nextDouble();
        double prixB = sc.nextDouble();
        double diff = Math.abs(prixA - prixB);

        if (diff < 0.01) {
            System.out.println("Même prix");
        } else if (prixA < prixB) {
            System.out.printf(Locale.US, "Vendeur A moins cher (économie : %.2f)%n", diff);
        } else {
            System.out.printf(Locale.US, "Vendeur B moins cher (économie : %.2f)%n", diff);
        }

        sc.close();
    }
}`,
        solutionExplanation:
          '`Math.abs(prixA - prixB)` sert à la fois pour tester la tolérance `< 0.01` et pour afficher l’économie positive avec `%.2f`.',
        lessonRef: 'Leçons 2.5, 3.2 et 3.6',
      },
    },
  ],
};
