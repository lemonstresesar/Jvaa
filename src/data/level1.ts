import type { Level } from '../types/curriculum';

export const level1: Level = {
  id: 'niveau-1',
  number: 1,
  title: 'L’atelier Java',
  subtitle: 'Outils, compilation et premier programme',
  objective:
    'Comprendre l’écosystème Java, installer le JDK Eclipse Temurin LTS et VS Code, écrire, compiler et exécuter ton premier programme en lisant les erreurs.',
  status: 'available',
  welcomeMessage: {
    title: 'Bienvenue dans Java pas à pas',
    paragraphs: [
      'Avant d’écrire ta première ligne de Java, il faut connaître et installer quelques outils sur ton ordinateur. Contrairement à d’autres langages qui tournent directement dans un navigateur web, Java a besoin d’un atelier installé localement pour transformer ton texte en programme exécutable.',
      'Dans ce premier niveau, tu vas comprendre le rôle de chaque outil, tout installer proprement sur Windows, Linux ou macOS, puis lancer ton tout premier programme Java dans VS Code.',
    ],
  },
  lessons: [
    {
      id: '1.1',
      number: '1.1',
      title: 'Java, JDK et JRE : c’est quoi ?',
      mainConcept: 'Distinguer le langage Java, le JRE (exécution) et le JDK (développement)',
      why: 'Avant d’installer des logiciels sur ton ordinateur, tu dois savoir à quoi sert chaque brique pour ne pas télécharger le mauvais outil ni confondre écrire du code et l’exécuter.',
      explanation: [
        {
          kind: 'definition',
          term: 'Langage Java',
          definition:
            'Un ensemble de mots-clés et de règles d’écriture que tu utilises dans un fichier texte (.java) pour donner des instructions précises à l’ordinateur.',
        },
        {
          kind: 'paragraph',
          text: 'Ton ordinateur ne comprend pas directement le texte français ni le Java que tu écris. Il a besoin d’un traducteur appelé compilateur et d’un moteur pour lancer le programme traduit.',
        },
        {
          kind: 'definition',
          term: 'Compilateur (javac)',
          definition:
            'Le programme qui lit ton fichier .java, vérifie qu’il n’y a pas d’erreur d’écriture, et le traduit en un fichier intermédiaire appelé bytecode (.class).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que tu écris une recette en Java compréhensible par un humain, puis le compilateur la traduit en instructions compactes prêtes pour la machine.',
        },
        {
          kind: 'definition',
          term: 'JVM (Java Virtual Machine)',
          definition:
            'La machine virtuelle Java : le moteur qui lit le bytecode (.class) et l’exécute concrètement sur ton processeur, que tu sois sur Windows, Linux ou macOS.',
        },
        {
          kind: 'definition',
          term: 'JRE (Java Runtime Environment)',
          definition:
            'L’environnement d’exécution Java : il contient la JVM et les bibliothèques de base nécessaires uniquement pour lancer un programme Java déjà compilé.',
        },
        {
          kind: 'definition',
          term: 'JDK (Java Development Kit)',
          definition:
            'La boîte à outils complète du développeur : elle contient tout le JRE (pour exécuter), plus le compilateur javac et les outils pour créer et tester tes propres programmes.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que le JRE sert seulement à utiliser un programme déjà prêt, alors que le JDK est indispensable dès que tu veux écrire et compiler ton propre code.',
        },
        {
          kind: 'comparison_table',
          headers: ['Outil', 'Contenu principal', 'Pour qui ?'],
          rows: [
            ['JVM', 'Moteur qui exécute le bytecode (.class)', 'Interne à Java'],
            ['JRE', 'JVM + bibliothèques standard', 'Utilisateur qui lance une appli'],
            ['JDK', 'JRE + compilateur javac + outils dev', 'Toi (programmeur Java)'],
          ],
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire qu’en installant le JDK, tu reçois automatiquement le JRE et la JVM à l’intérieur : tu n’as pas besoin d’installer trois logiciels séparés.',
        },
      ],
      codeExample: {
        title: 'Schéma du cycle de vie d’un fichier Java',
        filename: 'CycleJava.java',
        language: 'java',
        code: `// 1. Tu écris ce fichier texte : CycleJava.java
public class CycleJava {
    public static void main(String[] args) {
        // Instruction qui affiche un message dans la console
        System.out.println("Atelier pret pour coder !");
    }
}
// 2. Le JDK (javac) le traduit en CycleJava.class (bytecode)
// 3. Le JRE (JVM) lance CycleJava.class sur ton écran`,
        lineByLine: [
          {
            lines: 'Ligne 1',
            explanation:
              'Les deux barres // ouvrent un commentaire : le compilateur l’ignore, il sert uniquement à t’expliquer le fichier.',
          },
          {
            lines: 'Lignes 2 à 7',
            explanation:
              'Le code source Java écrit dans le fichier CycleJava.java.',
          },
          {
            lines: 'Lignes 8 à 9',
            explanation:
              'Rappel du rôle du JDK (compilation en .class) puis du JRE/JVM (exécution).',
          },
        ],
      },
      exercises: [
        {
          id: '1.1-ex1',
          type: 'qcm',
          prompt: 'Quel outil dois-tu installer sur ton ordinateur pour écrire, compiler et lancer tes programmes Java ?',
          options: [
            'Le JRE uniquement',
            'Le JDK (Java Development Kit)',
            'Uniquement la JVM sans rien d’autre',
            'Un navigateur web récent',
          ],
          correctIndex: 1,
          hint1: 'Pense à la différence entre utiliser un programme déjà prêt et le fabriquer toi-même.',
          hint2: 'Le mot « Development Kit » signifie trousse de développement : il inclut le compilateur javac.',
          explanation:
            'Il faut installer le JDK, car il contient le compilateur (javac) en plus du JRE et de la JVM.',
          lessonRef: 'Leçon 1.1 · Définition du JDK et tableau comparatif',
        },
        {
          id: '1.1-ex2',
          type: 'qcm',
          prompt: 'Que produit le compilateur javac lorsqu’il traduit ton fichier MonProgramme.java sans erreur ?',
          options: [
            'Un fichier vidéo .mp4',
            'Un fichier de bytecode .class',
            'Un document Word .docx',
            'Un second fichier .java vide',
          ],
          correctIndex: 1,
          hint1: 'Le compilateur crée un fichier intermédiaire lisible par la machine virtuelle Java.',
          hint2: 'Son extension commence par un point suivi du mot « class ».',
          explanation:
            'javac compile ton fichier source .java en un fichier bytecode d’extension .class.',
          lessonRef: 'Leçon 1.1 · Définition du Compilateur (javac)',
        },
        {
          id: '1.1-ex3',
          type: 'fill_blank',
          prompt: 'Complète les sigles correspondant à chaque rôle :',
          template:
            'Le moteur qui exécute le bytecode est la ___1___. La boîte à outils complète du développeur s’appelle le ___2___.',
          blanks: [
            { id: '1', accepted: ['JVM'], caseInsensitive: true, placeholder: '3 lettres' },
            { id: '2', accepted: ['JDK'], caseInsensitive: true, placeholder: '3 lettres' },
          ],
          hint1: 'Le moteur commence par J (Java Virtual Machine).',
          hint2: 'La trousse de développement commence par J et finit par K (Kit).',
          explanation:
            'La JVM (Java Virtual Machine) exécute le bytecode, et le JDK (Java Development Kit) contient tout pour développer.',
          lessonRef: 'Leçon 1.1 · Définitions JVM et JDK',
        },
        {
          id: '1.1-ex4',
          type: 'order_lines',
          prompt: 'Remets ces 4 étapes dans l’ordre chronologique pour faire tourner un programme Java :',
          lines: [
            'La JVM exécute le bytecode sur ton ordinateur.',
            'Tu écris ton code dans un fichier .java.',
            'Le compilateur javac vérifie le code et crée le fichier .class.',
            'Tu lances le programme avec la commande java.',
          ],
          correctOrder: [1, 2, 3, 0],
          hint1: 'Tout commence toujours par le fichier que tu écris toi-même.',
          hint2: 'On compile avec javac avant de lancer avec java, et c’est la JVM qui exécute à la fin.',
          explanation:
            'On écrit le fichier .java, on le compile avec javac en .class, on lance java, et la JVM l’exécute.',
          lessonRef: 'Leçon 1.1 · Exemple CycleJava.java',
        },
        {
          id: '1.1-ex5',
          type: 'qcm',
          prompt: 'Si tu installes le JDK sur ton ordinateur, dois-tu installer le JRE séparément juste après ?',
          options: [
            'Oui, sinon aucun programme ne peut démarrer.',
            'Non, le JDK contient déjà le JRE et la JVM.',
            'Oui, mais uniquement sur Linux.',
          ],
          correctIndex: 1,
          hint1: 'Relis la dernière phrase « C’est-à-dire » de l’explication.',
          hint2: 'Le JDK est la boîte complète : l’outil d’exécution est déjà fourni dedans.',
          explanation:
            'Le JDK inclut déjà le JRE et la JVM ; une seule installation suffit.',
          lessonRef: 'Leçon 1.1 · Tableau comparatif et dernier « C’est-à-dire »',
        },
        {
          id: '1.1-ex6',
          type: 'fill_blank',
          prompt: 'Indique l’extension (avec le point) de chaque type de fichier :',
          template:
            'Le fichier que tu écris se termine par ___1___ et le fichier compilé (bytecode) se termine par ___2___.',
          blanks: [
            { id: '1', accepted: ['.java', 'java'], caseInsensitive: true, placeholder: '.xxxx' },
            { id: '2', accepted: ['.class', 'class'], caseInsensitive: true, placeholder: '.xxxxx' },
          ],
          hint1: 'Le premier porte le nom du langage ; le second porte le mot anglais pour « classe ».',
          hint2: 'Respectivement .java et .class.',
          explanation:
            'Le code source est enregistré en .java et le bytecode généré par javac porte l’extension .class.',
          lessonRef: 'Leçon 1.1 · Définitions Langage Java et Compilateur',
        },
      ],
    },
    {
      id: '1.2',
      number: '1.2',
      title: 'Installer le JDK et vérifier avec java -version',
      mainConcept: 'Vérifier si Java est présent, installer Eclipse Temurin LTS et contrôler la configuration',
      why: 'Sans JDK fonctionnel et reconnu par ton terminal, impossible de compiler ou d’exécuter le moindre exercice sur ton ordinateur.',
      explanation: [
        {
          kind: 'definition',
          term: 'Terminal (ou invite de commandes)',
          definition:
            'Une fenêtre texte dans laquelle tu tapes des commandes au clavier pour dialoguer directement avec ton système d’exploitation.',
        },
        {
          kind: 'definition',
          term: 'LTS (Long Term Support)',
          definition:
            'Une version d’un logiciel soutenue et mise à jour pendant plusieurs années, idéale pour apprendre et travailler sans mauvaise surprise.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire qu’au lieu de prendre une version expérimentale qui change tous les six mois, on choisit le dernier JDK LTS d’Eclipse Temurin, stable et fiable.',
        },
        {
          kind: 'definition',
          term: 'Variable PATH',
          definition:
            'La liste des dossiers dans lesquels ton terminal cherche automatiquement une commande (comme java ou javac) quand tu la tapes.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que si le JDK est installé mais absent du PATH, le terminal dira « commande introuvable » tant que ce dossier n’y est pas ajouté. On vérifie toujours d’abord si c’est déjà fait par défaut avant de modifier quoi que ce soit.',
        },
      ],
      osInstallGuides: [
        {
          os: 'windows',
          label: 'Windows',
          checkFirstTitle: '1. Vérifie d’abord si un JDK est déjà installé',
          checkFirstSteps: [
            'Appuie sur la touche Windows, tape « PowerShell » et clique sur « Windows PowerShell ».',
            'Tape la commande ci-dessous puis appuie sur Entrée.',
            'Si deux numéros de version apparaissent pour java ET pour javac, le réglage du PATH est déjà fait par défaut : passe directement à la leçon 1.3.',
          ],
          checkCommand: 'java -version\njavac -version',
          installSteps: [
            'Ouvre ton navigateur et va sur adoptium.net.',
            'Au centre de la page, clique sur le gros bouton « Latest LTS Release » (assure-toi que Windows et x64 sont sélectionnés, format .msi).',
            'Ouvre le fichier .msi téléchargé dans ton dossier Téléchargements.',
            'Clique sur « Next » jusqu’à l’écran « Custom Setup » : vérifie que l’option « Set JAVA_HOME variable » et « Add to PATH » ont une icône de disque dur activée (sinon clique dessus et choisis « Will be installed on local hard drive »).',
            'Clique sur « Next », puis « Install », puis « Finish ».',
            'Ferme ton ancien PowerShell et ouvres-en un tout neuf pour qu’il recharge le PATH.',
          ],
          verifyCommand: 'java -version\njavac -version',
          verifyExpected: 'openjdk version "..." (Eclipse Temurin)\njavac ...',
        },
        {
          os: 'linux',
          label: 'Linux (Ubuntu / Debian)',
          checkFirstTitle: '1. Vérifie d’abord si un JDK est déjà installé',
          checkFirstSteps: [
            'Ouvre ton terminal (raccourci Ctrl + Alt + T sur Ubuntu).',
            'Tape les deux commandes ci-dessous et appuie sur Entrée.',
            'Si java et javac répondent tous les deux avec un numéro de version LTS (sans erreur « command not found »), tout est déjà prêt et le PATH est configuré par défaut.',
          ],
          checkCommand: 'java -version\njavac -version',
          installSteps: [
            'Sur Ubuntu/Debian, tu peux installer le JDK directement via le gestionnaire de paquets ou depuis adoptium.net (paquet Temurin LTS).',
            'Pour installer la version Temurin LTS ou OpenJDK LTS proprement depuis le terminal, mets d’abord à jour la liste des paquets.',
            'Installe ensuite le paquet JDK complet (attention : prends bien le paquet « jdk », pas seulement « jre »).',
            'Le paquet système place automatiquement java et javac dans /usr/bin, déjà présent dans ton PATH par défaut : aucun réglage manuel du PATH n’est nécessaire.',
          ],
          verifyCommand: 'sudo apt update\nsudo apt install -y default-jdk\njava -version\njavac -version',
          verifyExpected: 'openjdk version "..."\njavac ...',
        },
        {
          os: 'macos',
          label: 'macOS',
          checkFirstTitle: '1. Vérifie d’abord si un JDK est déjà installé',
          checkFirstSteps: [
            'Appuie sur Cmd + Espace, tape « Terminal » et appuie sur Entrée.',
            'Tape les commandes ci-dessous. Attention : macOS affiche parfois un faux message proposant d’installer Java si rien n’est installé.',
            'Si java -version ET javac -version affichent une version Eclipse Temurin / OpenJDK, c’est déjà configuré par défaut.',
          ],
          checkCommand: 'java -version\njavac -version',
          installSteps: [
            'Ouvre ton navigateur et va sur adoptium.net.',
            'Clique sur le bouton « Latest LTS Release ». Vérifie que « macOS » est sélectionné et choisis l’architecture de ton Mac (« aarch64 » pour Apple Silicon M1/M2/M3/M4, ou « x64 » pour un ancien Mac Intel), au format .pkg.',
            'Double-clique sur le fichier .pkg téléchargé dans Téléchargements.',
            'Clique sur « Continuer » puis « Installer » et saisis le mot de passe de ta session Mac.',
            'L’installeur .pkg configure le lien système automatiquement : ferme puis rouvre Terminal.',
          ],
          verifyCommand: 'java -version\njavac -version',
          verifyExpected: 'openjdk version "..." (Eclipse Temurin)\njavac ...',
        },
      ],
      codeExample: {
        title: 'Vérification dans le terminal',
        filename: 'verification-jdk.sh',
        language: 'bash',
        code: `# Vérifier le moteur d'exécution (JRE/JVM)
java -version

# Vérifier le compilateur (preuve que le JDK complet est présent)
javac -version`,
        lineByLine: [
          {
            lines: 'Ligne 2 : java -version',
            explanation:
              'Demande au lanceur Java d’afficher sa version. Si cela échoue, Java n’est pas installé ou absent du PATH.',
          },
          {
            lines: 'Ligne 5 : javac -version',
            explanation:
              'Vérifie que le compilateur est bien présent. C’est le test décisif qui prouve que tu as le JDK et pas seulement un JRE.',
          },
        ],
      },
      exercises: [
        {
          id: '1.2-ex1',
          type: 'qcm',
          prompt: 'Pourquoi doit-on tester à la fois `java -version` ET `javac -version` ?',
          options: [
            'Pour doubler la vitesse de l’ordinateur.',
            'Parce que `java` vérifie l’exécution, tandis que `javac` prouve que le compilateur du JDK est bien installé.',
            'Parce que `java -version` ne fonctionne que sur Windows.',
          ],
          correctIndex: 1,
          hint1: 'Souviens-toi de la différence entre JRE et JDK vue en 1.1.',
          hint2: 'Un ordinateur avec seulement un JRE connaît `java`, mais pas `javac`.',
          explanation:
            'Tester `javac -version` garantit que tu disposes bien du compilateur du JDK, et pas uniquement du JRE.',
          lessonRef: 'Leçon 1.2 · Vérification dans le terminal',
        },
        {
          id: '1.2-ex2',
          type: 'fill_blank',
          prompt: 'Complète la commande à taper dans le terminal pour afficher la version du compilateur Java :',
          template: '___1___ ___2___',
          blanks: [
            { id: '1', accepted: ['javac'], placeholder: 'outil' },
            { id: '2', accepted: ['-version'], placeholder: 'option' },
          ],
          hint1: 'Le nom du compilateur commence par java et se termine par c.',
          hint2: 'L’option commence par un seul tiret suivi du mot version.',
          explanation: 'La commande exacte est `javac -version`.',
          lessonRef: 'Leçon 1.2 · Vérification dans le terminal',
        },
        {
          id: '1.2-ex3',
          type: 'qcm',
          prompt: 'Que signifie le sigle LTS pour une version du JDK Eclipse Temurin ?',
          options: [
            'Logiciel Très Simple',
            'Long Term Support : une version stable maintenue pendant plusieurs années',
            'Linux Terminal System',
          ],
          correctIndex: 1,
          hint1: 'C’est un terme anglais qui parle de durée de soutien.',
          hint2: 'Long Term = long terme.',
          explanation:
            'LTS signifie Long Term Support : c’est une version de référence maintenue durablement.',
          lessonRef: 'Leçon 1.2 · Définition de LTS',
        },
        {
          id: '1.2-ex4',
          type: 'qcm',
          prompt: 'Après avoir installé le JDK sur Windows, ton ancien PowerShell dit encore « javac introuvable ». Que dois-tu faire en premier ?',
          options: [
            'Tout désinstaller immédiatement.',
            'Fermer cet ancien PowerShell et en ouvrir un nouveau pour qu’il recharge la variable PATH.',
            'Redémarrer la box internet.',
          ],
          correctIndex: 1,
          hint1: 'Un terminal déjà ouvert garde en mémoire l’ancienne liste de dossiers.',
          hint2: 'Ouvrir un terminal neuf charge les nouvelles variables système.',
          explanation:
            'Un terminal ouvert avant l’installation ne connaît pas encore le nouveau PATH : il faut le fermer et en ouvrir un nouveau.',
          lessonRef: 'Leçon 1.2 · Onglet Windows (dernière étape)',
        },
        {
          id: '1.2-ex5',
          type: 'qcm',
          prompt: 'À quoi sert la variable PATH de ton système ?',
          options: [
            'À stocker tes mots de passe Wi-Fi.',
            'À indiquer au terminal dans quels dossiers chercher des commandes comme java et javac.',
            'À augmenter la taille du disque dur.',
          ],
          correctIndex: 1,
          hint1: 'En anglais, « path » signifie chemin.',
          hint2: 'C’est la liste des chemins de dossiers où le terminal cherche les programmes.',
          explanation:
            'La variable PATH contient la liste des dossiers où le terminal cherche automatiquement les exécutables que tu tapes.',
          lessonRef: 'Leçon 1.2 · Définition de Variable PATH',
        },
        {
          id: '1.2-ex6',
          type: 'order_lines',
          prompt: 'Remets dans le bon ordre les étapes pour installer proprement le JDK :',
          lines: [
            'Télécharger et installer le JDK Eclipse Temurin LTS si besoin.',
            'Ouvrir un nouveau terminal et vérifier avec java -version et javac -version.',
            'Vérifier d’abord dans le terminal si java et javac répondent déjà.',
          ],
          correctOrder: [2, 0, 1],
          hint1: 'Avant de modifier ou installer quoi que ce soit, on vérifie toujours ce qui existe.',
          hint2: 'Vérifier d’abord → Installer → Rouvrir un terminal et revérifier.',
          explanation:
            'On vérifie d’abord si c’est déjà installé par défaut, puis on installe si nécessaire, puis on vérifie dans un nouveau terminal.',
          lessonRef: 'Leçon 1.2 · Onglets d’installation',
        },
      ],
    },
    {
      id: '1.3',
      number: '1.3',
      title: 'Installer VS Code et l’Extension Pack for Java',
      mainConcept: 'Installer l’éditeur Visual Studio Code et activer les outils Java',
      why: 'Écrire du code dans un simple bloc-notes ne signale pas les fautes et oblige à tout taper à la main ; un bon éditeur colore ton code, repère les erreurs avant même de compiler et te fait gagner un temps précieux.',
      explanation: [
        {
          kind: 'definition',
          term: 'IDE / Éditeur de code (VS Code)',
          definition:
            'Un logiciel spécialisé pour écrire des programmes : il numérote les lignes, colore les mots-clés, propose des complétions et intègre un terminal.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire qu’un bloc-notes ordinaire te laisse écrire sans rien vérifier, alors qu’un éditeur de code souligne les fautes en rouge dès que tu tapes et t’évite de passer du temps à les chercher.',
        },
        {
          kind: 'definition',
          term: 'Extension',
          definition:
            'Un module complémentaire gratuit que tu ajoutes à VS Code pour lui apprendre un langage précis (ici, Java).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que VS Code tout nu est un éditeur polyvalent ; en ajoutant le « Extension Pack for Java », il devient un véritable atelier Java avec bouton « Run » intégré.',
        },
        {
          kind: 'note',
          title: 'Règle d’or pour tes dossiers de travail',
          items: [
            'Crée un dossier dédié sur ton ordinateur (par exemple Documents/JavaPasAPas).',
            'Évite les espaces et les accents dans les noms de fichiers Java (préfère PremierProgramme.java plutôt que Mon premier programme.java).',
          ],
        },
      ],
      osInstallGuides: [
        {
          os: 'windows',
          label: 'Windows',
          checkFirstTitle: '1. Vérifie d’abord si VS Code et l’extension Java sont déjà là',
          checkFirstSteps: [
            'Ouvre le menu Démarrer et tape « Visual Studio Code ».',
            'Si VS Code est déjà installé, ouvre-le, clique sur l’icône des 4 carrés dans la barre verticale tout à gauche (Extensions, ou Ctrl + Shift + X).',
            'Tape « Extension Pack for Java » : si le bouton affiche « Uninstall / Désinstaller » à côté de l’éditeur Microsoft, tout est déjà installé par défaut.',
          ],
          checkCommand: 'code --version',
          installSteps: [
            'Va sur code.visualstudio.com et clique sur le bouton bleu « Download for Windows ».',
            'Lance l’installeur téléchargé et coche la case « Add to PATH » quand elle apparaît, puis termine l’installation.',
            'Ouvre VS Code. Dans la barre latérale tout à gauche, clique sur l’icône des 4 carrés (Extensions).',
            'Dans la barre de recherche en haut à gauche, tape « Extension Pack for Java ».',
            'Clique sur le résultat publié par « Microsoft », puis clique sur le bouton « Install ».',
            'Attends que les petites barres de progression disparaissent : VS Code détecte automatiquement le JDK installé à la leçon 1.2.',
          ],
          verifyCommand: 'code --version',
          verifyExpected: '1.xx.x (numéro de version de VS Code)',
        },
        {
          os: 'linux',
          label: 'Linux (Ubuntu / Debian)',
          checkFirstTitle: '1. Vérifie d’abord si VS Code est déjà installé',
          checkFirstSteps: [
            'Ouvre un terminal (Ctrl + Alt + T) et tape la commande ci-dessous.',
            'Si un numéro de version s’affiche, lance VS Code avec `code .` et vérifie dans l’onglet Extensions (4 carrés à gauche) si « Extension Pack for Java » de Microsoft est déjà installé.',
          ],
          checkCommand: 'code --version',
          installSteps: [
            'Va sur code.visualstudio.com et clique sur « .deb » (pour Ubuntu/Debian) ou « .rpm » selon ta distribution.',
            'Ouvre un terminal dans ton dossier Téléchargements et installe le paquet téléchargé (ou passe par le magasin d’applications « Ubuntu Software » en cherchant Visual Studio Code).',
            'Ouvre VS Code, puis clique sur l’icône des 4 carrés (Extensions) dans la barre verticale à gauche.',
            'Cherche « Extension Pack for Java » (publié par Microsoft) et clique sur « Install ».',
          ],
          verifyCommand: 'code --version',
          verifyExpected: '1.xx.x',
        },
        {
          os: 'macos',
          label: 'macOS',
          checkFirstTitle: '1. Vérifie d’abord si VS Code est déjà installé',
          checkFirstSteps: [
            'Ouvre le dossier Applications dans le Finder et regarde si « Visual Studio Code » y figure déjà.',
            'Si oui, ouvre-le et clique sur l’icône des 4 carrés à gauche (Extensions, Cmd + Shift + X) pour vérifier si « Extension Pack for Java » de Microsoft est présent.',
          ],
          checkCommand: 'ls /Applications | grep -i "Visual Studio Code"',
          installSteps: [
            'Va sur code.visualstudio.com et clique sur « Download for Mac » (Universal).',
            'Ouvre le fichier .zip téléchargé : tu obtiens l’application « Visual Studio Code ».',
            'Fais glisser « Visual Studio Code » dans ton dossier « Applications » (important pour qu’il reste installé proprement).',
            'Ouvre VS Code, clique sur l’icône des 4 carrés tout à gauche (Extensions), cherche « Extension Pack for Java » de Microsoft et clique sur « Install ».',
            'Optionnel : ouvre la palette de commandes (Cmd + Shift + P), tape « Shell Command: Install \'code\' command in PATH » et appuie sur Entrée.',
          ],
          verifyCommand: 'code --version',
          verifyExpected: '1.xx.x',
        },
      ],
      codeExample: {
        title: 'Ouvrir le terminal intégré dans VS Code',
        filename: 'terminal-vscode.sh',
        language: 'bash',
        code: `# Dans VS Code : menu Terminal -> New Terminal (ou Ctrl + ù / Ctrl + \`)
# Vérifie que VS Code voit le même JDK :
java -version
javac -version`,
        lineByLine: [
          {
            lines: 'Ligne 1',
            explanation:
              'VS Code possède un terminal intégré en bas de la fenêtre : tu n’as pas besoin de changer d’application.',
          },
          {
            lines: 'Lignes 3 et 4',
            explanation:
              'Les deux commandes fonctionnent à l’identique dans le terminal intégré de VS Code.',
          },
        ],
      },
      exercises: [
        {
          id: '1.3-ex1',
          type: 'qcm',
          prompt: 'À quoi sert « Extension Pack for Java » dans VS Code ?',
          options: [
            'À remplacer le JDK si tu ne l’as pas installé.',
            'À ajouter la compréhension de Java, l’aide à la saisie et le bouton d’exécution dans VS Code.',
            'À changer le fond d’écran de ton ordinateur.',
          ],
          correctIndex: 1,
          hint1: 'Une extension enrichit l’éditeur, elle ne remplace pas le JDK.',
          hint2: 'Elle apprend à VS Code comment lire, vérifier et lancer des fichiers Java.',
          explanation:
            'L’extension fournit l’assistance Java dans VS Code, en s’appuyant sur le JDK déjà installé.',
          lessonRef: 'Leçon 1.3 · Définition d’Extension et « C’est-à-dire »',
        },
        {
          id: '1.3-ex2',
          type: 'qcm',
          prompt: 'Parmi ces noms de fichiers Java, lequel respecte les bonnes pratiques ?',
          options: [
            'Mon premier programme.java',
            'CalculPrix.java',
            'Café_&_Thé.java',
          ],
          correctIndex: 1,
          hint1: 'Relis la règle d’or pour les noms de fichiers.',
          hint2: 'Pas d’espaces, pas d’accents ni de symboles spéciaux.',
          explanation:
            '`CalculPrix.java` ne contient ni espace, ni accent, ni caractère spécial.',
          lessonRef: 'Leçon 1.3 · Note « Règle d’or pour tes dossiers de travail »',
        },
        {
          id: '1.3-ex3',
          type: 'qcm',
          prompt: 'Dans VS Code, quelle icône dans la barre verticale tout à gauche permet d’installer des extensions ?',
          options: [
            'La loupe seule',
            'L’icône des 4 petits carrés (Extensions)',
            'La corbeille',
          ],
          correctIndex: 1,
          hint1: 'Regarde les repères visuels décrits dans la procédure d’installation.',
          hint2: 'C’est l’icône composée de 4 carrés.',
          explanation:
            'L’onglet Extensions est représenté par 4 petits carrés dans la barre latérale gauche.',
          lessonRef: 'Leçon 1.3 · Procédure d’installation',
        },
        {
          id: '1.3-ex4',
          type: 'fill_blank',
          prompt: 'Complète le nom exact du pack officiel publié par Microsoft à installer dans VS Code :',
          template: 'Extension ___1___ for ___2___',
          blanks: [
            { id: '1', accepted: ['Pack'], caseInsensitive: true, placeholder: 'mot 1' },
            { id: '2', accepted: ['Java'], caseInsensitive: true, placeholder: 'mot 2' },
          ],
          hint1: 'En anglais, « ensemble d’outils » se dit Pack.',
          hint2: 'Le langage ciblé est Java.',
          explanation: 'Le pack officiel s’appelle « Extension Pack for Java ».',
          lessonRef: 'Leçon 1.3 · Explication et procédure',
        },
        {
          id: '1.3-ex5',
          type: 'qcm',
          prompt: 'Pourquoi doit-on installer le JDK (leçon 1.2) AVANT ou EN PLUS de VS Code ?',
          options: [
            'Parce que VS Code est un éditeur de texte : il ne contient pas le compilateur javac ni la JVM.',
            'Parce que VS Code refuse de s’ouvrir sans Java.',
            'Uniquement pour avoir plus de couleurs.',
          ],
          correctIndex: 0,
          hint1: 'Distingue l’éditeur où tu tapes du compilateur qui traduit le code.',
          hint2: 'VS Code écrit le fichier, le JDK le compile et l’exécute.',
          explanation:
            'VS Code sert à écrire le code, mais c’est toujours le JDK qui le compile et la JVM qui l’exécute.',
          lessonRef: 'Leçon 1.3 · Définition d’IDE / Éditeur de code',
        },
        {
          id: '1.3-ex6',
          type: 'qcm',
          prompt: 'Sur macOS, que faut-il penser à faire après avoir décompressé le .zip de VS Code ?',
          options: [
            'Laisser l’application dans la corbeille.',
            'Glisser Visual Studio Code dans le dossier Applications.',
            'Renommer le fichier en .java.',
          ],
          correctIndex: 1,
          hint1: 'Regarde l’étape 3 de l’onglet macOS.',
          hint2: 'Les applications macOS doivent vivre dans le dossier Applications.',
          explanation:
            'Il faut glisser Visual Studio Code dans le dossier Applications pour qu’il soit installé durablement.',
          lessonRef: 'Leçon 1.3 · Onglet macOS',
        },
      ],
    },
    {
      id: '1.4',
      number: '1.4',
      title: 'Ton premier programme : class, main et println',
      mainConcept: 'Structure minimale d’un programme Java, compilation avec javac et exécution avec java',
      why: 'Chaque programme Java repose sur une ossature obligatoire ; une fois que tu la maîtrises, tu peux écrire n’importe quel algorithme à l’intérieur.',
      explanation: [
        {
          kind: 'definition',
          term: 'Classe (class)',
          definition:
            'Le conteneur principal de ton code en Java. Le nom de la classe publique doit être exactement identique au nom du fichier (sans .java).',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que si ton fichier s’appelle `BonjourDouala.java`, la première ligne doit obligatoirement contenir `public class BonjourDouala`, avec exactement les mêmes majuscules.',
        },
        {
          kind: 'definition',
          term: 'Méthode main',
          definition:
            'La porte d’entrée obligatoire (`public static void main(String[] args)`). Quand tu lances un programme, Java commence toujours par exécuter les lignes situées à l’intérieur de `main`.',
        },
        {
          kind: 'definition',
          term: 'Instruction et point-virgule (;)',
          definition:
            'Une action demandée à Java. Chaque instruction simple se termine obligatoirement par un point-virgule `;`, comme un point à la fin d’une phrase.',
        },
        {
          kind: 'definition',
          term: 'Accolades { }',
          definition:
            'Les parenthèses courbes qui délimitent le début `{` et la fin `}` d’un bloc (la classe ou la méthode `main`). Chaque accolade ouverte doit être refermée.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que les accolades servent de murs à tes blocs de code, tandis que le point-virgule marque la fin d’une instruction précise comme `System.out.println(...)`.',
        },
        {
          kind: 'terminal',
          title: 'Compiler puis lancer dans le terminal VS Code',
          commands: `javac BonjourDouala.java
java BonjourDouala`,
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire qu’avec `javac` tu passes le nom complet du fichier (avec `.java`) pour le compiler, puis avec `java` tu passes uniquement le nom de la classe (sans `.class` ni `.java`) pour le lancer.',
        },
      ],
      codeExample: {
        title: 'Premier programme complet et commenté',
        filename: 'BonjourDouala.java',
        language: 'java',
        code: `public class BonjourDouala {
    public static void main(String[] args) {
        // Affiche deux lignes de texte dans la console
        System.out.println("Mbote depuis Douala !");
        System.out.println("Prix du beignet : 50 FCFA");
    }
}`,
        lineByLine: [
          {
            lines: 'Ligne 1 : public class BonjourDouala {',
            explanation:
              'Déclare la classe BonjourDouala (même nom exact que BonjourDouala.java) et ouvre son bloc avec {.',
          },
          {
            lines: 'Ligne 2 : public static void main(String[] args) {',
            explanation:
              'Point de départ du programme. Java cherche toujours cette ligne exacte pour commencer.',
          },
          {
            lines: 'Ligne 3 : // Affiche...',
            explanation:
              'Commentaire ignoré par Java, utile pour expliquer ce que fait le code.',
          },
          {
            lines: 'Ligne 4 : System.out.println("Mbote depuis Douala !");',
            explanation:
              'Affiche le texte entre guillemets dans la console, puis passe automatiquement à la ligne suivante (ln = line).',
          },
          {
            lines: 'Ligne 5 : System.out.println("Prix du beignet : 50 FCFA");',
            explanation:
              'Affiche une deuxième ligne juste en dessous, terminée par un point-virgule ;.',
          },
          {
            lines: 'Lignes 6 et 7 : } et }',
            explanation:
              'La première } ferme la méthode main, la seconde } ferme la classe BonjourDouala.',
          },
        ],
      },
      exercises: [
        {
          id: '1.4-ex1',
          type: 'qcm',
          prompt: 'Si ta classe s’appelle `public class MarcheMokolo`, comment dois-tu nommer le fichier ?',
          options: [
            'marchemokolo.java',
            'MarcheMokolo.java',
            'MarcheMokolo.class',
          ],
          correctIndex: 1,
          hint1: 'Java tient compte des majuscules et des minuscules.',
          hint2: 'Le nom du fichier doit être exactement identique au nom de la classe, suivi de .java.',
          explanation:
            'Le fichier doit s’appeler `MarcheMokolo.java`, avec exactement les mêmes majuscules.',
          lessonRef: 'Leçon 1.4 · Définition de Classe (class)',
        },
        {
          id: '1.4-ex2',
          type: 'fill_blank',
          prompt: 'Complète les deux commandes pour compiler puis exécuter le fichier `Test.java` :',
          template: '___1___ Test.java\n___2___ Test',
          blanks: [
            { id: '1', accepted: ['javac'], placeholder: 'compiler' },
            { id: '2', accepted: ['java'], placeholder: 'lancer' },
          ],
          hint1: 'La première commande compile (avec un c à la fin) ; la seconde lance.',
          hint2: 'javac prend .java, java prend juste le nom de la classe.',
          explanation:
            'On compile avec `javac Test.java`, puis on exécute avec `java Test`.',
          lessonRef: 'Leçon 1.4 · Bloc terminal et « C’est-à-dire »',
        },
        {
          id: '1.4-ex3',
          type: 'order_lines',
          prompt: 'Remets ces 5 lignes dans le bon ordre pour former un programme Java valide :',
          lines: [
            '    }',
            '    public static void main(String[] args) {',
            'public class Salut {',
            '}',
            '        System.out.println("Bonjour Yaoundé");',
          ],
          correctOrder: [2, 1, 4, 0, 3],
          hint1: 'On ouvre d’abord la classe, puis la méthode main à l’intérieur.',
          hint2: 'L’instruction println est au milieu, puis on ferme main et enfin la classe.',
          explanation:
            'La classe englobe `main`, qui englobe `System.out.println(...)`, puis chaque accolade est refermée.',
          lessonRef: 'Leçon 1.4 · Exemple BonjourDouala.java',
        },
        {
          id: '1.4-ex4',
          type: 'predict_output',
          prompt: 'Qu’affichera exactement ce code dans la console ?',
          code: `public class Ticket {
    public static void main(String[] args) {
        System.out.println("Bus Douala - Bafoussam");
        System.out.println("Tarif : 4500 FCFA");
    }
}`,
          acceptedOutputs: ['Bus Douala - Bafoussam\nTarif : 4500 FCFA'],
          hint1: 'Chaque `System.out.println` affiche le texte entre guillemets et va à la ligne.',
          hint2: 'Il n’y a ni guillemets ni point-virgule affichés dans la console.',
          explanation:
            'Les deux `println` affichent deux lignes successives sans les guillemets.',
          lessonRef: 'Leçon 1.4 · Ligne par ligne de BonjourDouala.java',
        },
        {
          id: '1.4-ex5',
          type: 'find_error',
          prompt: 'Clique sur la ligne qui contient une erreur, puis choisis la bonne correction :',
          lines: [
            'public class Message {',
            '    public static void main(String[] args) {',
            '        System.out.println("Crédit envoyé")',
            '    }',
            '}',
          ],
          errorLineIndex: 2,
          fixOptions: [
            '        System.out.println("Crédit envoyé");',
            '        System.out.println(Crédit envoyé);',
            '        system.out.println("Crédit envoyé")',
          ],
          correctFixIndex: 0,
          hint1: 'Regarde la fin de chaque instruction à l’intérieur de main.',
          hint2: 'À la ligne 3, il manque le signe qui termine toute instruction simple en Java.',
          explanation:
            'La ligne 3 manque un point-virgule `;` à la fin de `System.out.println("Crédit envoyé");`.',
          lessonRef: 'Leçon 1.4 · Définition Instruction et point-virgule',
        },
        {
          id: '1.4-ex6',
          type: 'fill_blank',
          prompt: 'Complète cette instruction pour afficher `Bonjour` dans la console :',
          template: 'System.___1___.println(___2___)___3___',
          blanks: [
            { id: '1', accepted: ['out'], placeholder: 'flux' },
            { id: '2', accepted: ['"Bonjour"'], placeholder: '"..."' },
            { id: '3', accepted: [';'], placeholder: 'fin' },
          ],
          hint1: 'Le flux de sortie standard s’appelle `out`.',
          hint2: 'Le texte doit être entouré de guillemets doubles `"..."` et la ligne finit par `;`.',
          explanation:
            'L’écriture exacte est `System.out.println("Bonjour");`.',
          lessonRef: 'Leçon 1.4 · Exemple BonjourDouala.java',
        },
      ],
    },
    {
      id: '1.5',
      number: '1.5',
      title: 'Lire une erreur de compilation',
      mainConcept: 'Décoder les messages d’erreur de javac (fichier, numéro de ligne, cause, curseur ^)',
      why: 'Tous les programmeurs font des fautes de frappe ; savoir lire un message d’erreur te permet de corriger ton code en 10 secondes au lieu de paniquer.',
      explanation: [
        {
          kind: 'definition',
          term: 'Erreur de compilation',
          definition:
            'Un refus du compilateur `javac` de créer le fichier `.class` parce que ton code ne respecte pas les règles d’écriture de Java.',
        },
        {
          kind: 'paragraph',
          text: 'Quand `javac` bloque, il affiche toujours quatre informations précises dans cet ordre : le nom du fichier, le numéro de ligne après les deux-points, le message d’erreur (souvent en anglais), et un petit symbole `^` qui pointe vers l’endroit exact du problème.',
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que `Note.java:4: error: \';\' expected` se traduit mot pour mot par : « Dans le fichier Note.java, à la ligne 4, j’attendais un point-virgule ».',
        },
        {
          kind: 'comparison_table',
          headers: ['Message javac fréquent', 'Traduction simple', 'Correction'],
          rows: [
            ["error: ';' expected", 'Point-virgule oublié', 'Ajoute ; à la fin de la ligne indiquée (ou juste avant)'],
            ['error: unclosed string literal', 'Guillemet " non refermé', 'Ajoute le " manquant à la fin du texte'],
            ['cannot find symbol', 'Mot inconnu ou faute de majuscule', 'Vérifie l’orthographe (ex: System avec S majuscule)'],
            ['reached end of file while parsing', 'Accolade } oubliée', 'Compte tes { et referme avec }'],
          ],
        },
        {
          kind: 'c_est_a_dire',
          text: 'C’est-à-dire que le numéro de ligne te mène à l’endroit où Java s’est aperçu de la faute — parfois la faute est sur la ligne indiquée, parfois juste à la fin de la ligne précédente.',
        },
      ],
      codeExample: {
        title: 'Exemple de fichier avec faute et diagnostic javac',
        filename: 'ErreurDemo.java',
        language: 'java',
        code: `public class ErreurDemo {
    public static void main(String[] args) {
        System.out.println("Note en maths : 16/20)
    }
}
// Message affiché par javac :
// ErreurDemo.java:3: error: unclosed string literal
//         System.out.println("Note en maths : 16/20)
//                            ^`,
        lineByLine: [
          {
            lines: 'Ligne 3 : System.out.println("Note en maths : 16/20)',
            explanation:
              'Il manque le guillemet fermant " après 16/20, ainsi que le point-virgule ; à la fin.',
          },
          {
            lines: 'Ligne 7 : ErreurDemo.java:3: error: unclosed string literal',
            explanation:
              'javac indique le fichier (ErreurDemo.java), la ligne (3) et la cause (« chaîne de texte non fermée »).',
          },
          {
            lines: 'Lignes 8 et 9 : le curseur ^',
            explanation:
              'Le signe ^ montre exactement où le texte ouvert avec " aurait dû être refermé.',
          },
        ],
      },
      exercises: [
        {
          id: '1.5-ex1',
          type: 'qcm',
          prompt: 'Que signifie le message : `Recu.java:6: error: \';\' expected` ?',
          options: [
            'Le fichier s’est bien exécuté 6 fois.',
            'À la ligne 6 de Recu.java, il manque un point-virgule `;`.',
            'Tu dois supprimer la ligne 6.',
          ],
          correctIndex: 1,
          hint1: 'Regarde le chiffre après le nom de fichier et le mot « expected ».',
          hint2: '« expected » signifie « attendu ».',
          explanation:
            'Le compilateur indique qu’à la ligne 6 de `Recu.java`, il attendait un `;`.',
          lessonRef: 'Leçon 1.5 · Tableau des messages fréquents',
        },
        {
          id: '1.5-ex2',
          type: 'qcm',
          prompt: 'Quand `javac` affiche `cannot find symbol` sur `system.out.println("Ok");`, quelle est la cause la plus fréquente ?',
          options: [
            'Une erreur de majuscule/minuscule : `System` prend un `S` majuscule.',
            'L’ordinateur n’a plus de batterie.',
            'Il est interdit d’écrire `"Ok"`.',
          ],
          correctIndex: 0,
          hint1: 'Java distingue strictement `s` minuscule et `S` majuscule.',
          hint2: 'Compare `system` et `System`.',
          explanation:
            'Java est sensible à la casse : il connaît `System`, mais pas `system`.',
          lessonRef: 'Leçon 1.5 · Tableau des messages fréquents',
        },
        {
          id: '1.5-ex3',
          type: 'find_error',
          prompt: 'Trouve la ligne fautive dans ce code et choisis la correction exacte :',
          lines: [
            'public class Tarif {',
            '    public static void main(String[] args) {',
            '        System.out.println("Frais MoMo : 100 FCFA);',
            '    }',
            '}',
          ],
          errorLineIndex: 2,
          fixOptions: [
            '        System.out.println("Frais MoMo : 100 FCFA");',
            '        System.out.println(Frais MoMo : 100 FCFA);',
            '        System.out.println("Frais MoMo : 100 FCFA")',
          ],
          correctFixIndex: 0,
          hint1: 'Observe attentivement les guillemets à la ligne 3.',
          hint2: 'Le texte commence par `"` mais le guillemet fermant manque avant `)`.',
          explanation:
            'La ligne 3 avait un `unclosed string literal` : il fallait refermer le guillemet `"` avant `)`.',
          lessonRef: 'Leçon 1.5 · Exemple ErreurDemo.java',
        },
        {
          id: '1.5-ex4',
          type: 'qcm',
          prompt: 'Que révèle généralement l’erreur `reached end of file while parsing` ?',
          options: [
            'Tu as oublié de fermer une accolade `}`.',
            'Ton fichier est trop long pour Java.',
            'Tu as utilisé un mauvais navigateur.',
          ],
          correctIndex: 0,
          hint1: 'Java est arrivé tout en bas du fichier en cherchant encore quelque chose.',
          hint2: 'Il cherche la fermeture d’un bloc ouvert plus haut.',
          explanation:
            'Cela signifie qu’une accolade `{` ouverte n’a jamais été refermée avec `}` avant la fin du fichier.',
          lessonRef: 'Leçon 1.5 · Tableau des messages fréquents',
        },
        {
          id: '1.5-ex5',
          type: 'fill_blank',
          prompt: 'Lis ce message d’erreur : `Bilan.java:12: error: \';\' expected`. Remplis les deux informations :',
          template:
            'Le fichier concerné est ___1___ et la ligne pointée est la ligne ___2___.',
          blanks: [
            { id: '1', accepted: ['Bilan.java'], placeholder: 'nom du fichier' },
            { id: '2', accepted: ['12'], placeholder: 'numéro' },
          ],
          hint1: 'Le format est toujours `NomFichier.java:NumeroLigne:`.',
          hint2: 'Avant le premier `:`, c’est le fichier ; entre les deux `:`, c’est le numéro de ligne.',
          explanation:
            'Le message désigne le fichier `Bilan.java` à la ligne `12`.',
          lessonRef: 'Leçon 1.5 · Explication du format javac',
        },
        {
          id: '1.5-ex6',
          type: 'find_error',
          prompt: 'Repère la ligne responsable de l’erreur `cannot find symbol` et sélectionne la bonne correction :',
          lines: [
            'public class Appel {',
            '    public static void main(String[] args) {',
            '        System.out.printline("Allo !");',
            '    }',
            '}',
          ],
          errorLineIndex: 2,
          fixOptions: [
            '        System.out.println("Allo !");',
            '        System.out.printline("Allo !")',
            '        system.out.printline("Allo !");',
          ],
          correctFixIndex: 0,
          hint1: 'Regarde le nom de l’instruction d’affichage à la ligne 3.',
          hint2: 'En Java, ce n’est pas `printline`, mais son abréviation.',
          explanation:
            'L’instruction correcte est `println` et non `printline`.',
          lessonRef: 'Leçon 1.4 et 1.5 · System.out.println et cannot find symbol',
        },
      ],
    },
  ],
  miniProjects: [
    {
      id: 'mp-1.1',
      number: '1.1',
      title: 'Une carte de visite affichée en console',
      summary:
        'Crée ton premier programme complet dans VS Code pour afficher une carte de visite formatée proprement en console.',
      competencies: [
        'Créer un fichier .java portant le même nom que sa classe',
        'Compiler avec javac et exécuter avec java sans erreur',
        'Enchaîner plusieurs appels à System.out.println',
      ],
      challenge: {
        id: 'mp-1.1-challenge',
        type: 'vscode_challenge',
        title: 'Défi VS Code : Carte de visite',
        prompt:
          'Copie le squelette ci-dessous dans un fichier nommé `CarteVisite.java` dans VS Code. Complète la méthode `main` pour afficher exactement les 4 lignes du tableau de tests, compile-le, lance-le, puis colle la sortie de ta console ci-dessous.',
        filename: 'CarteVisite.java',
        skeletonCode: `public class CarteVisite {
    public static void main(String[] args) {
        // Écris ici tes 4 instructions System.out.println(...)
        
    }
}`,
        tests: [
          {
            id: 'test-1',
            label: 'Affichage complet de la carte',
            input: 'Aucune saisie clavier',
            expectedOutput:
              '==============================\nNom : Aminata Nguemo\nVille : Yaoundé - Cameroun\n==============================',
          },
        ],
        hint1: 'Tu as besoin de exactement 4 instructions `System.out.println("...");`, une par ligne à afficher.',
        hint2: 'Compte bien le nombre de signes `=` sur la première et la dernière ligne : il y en a 30.',
        explanation:
          'Chaque `System.out.println` affiche une ligne de ta carte dans l’ordre exact où tu les écris.',
        solutionCode: `public class CarteVisite {
    public static void main(String[] args) {
        System.out.println("==============================");
        System.out.println("Nom : Aminata Nguemo");
        System.out.println("Ville : Yaoundé - Cameroun");
        System.out.println("==============================");
    }
}`,
        solutionExplanation:
          'La classe s’appelle `CarteVisite` comme le fichier `CarteVisite.java`, et les 4 appels à `System.out.println` affichent chaque ligne avec le séparateur exact.',
        lessonRef: 'Leçon 1.4 · Premier programme Java',
      },
    },
  ],
};
