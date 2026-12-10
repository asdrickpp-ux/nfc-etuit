# ASDRICK CALL — guide rapide

## Ce que contient cette version

- Interface de composition Android inspirée des trois captures fournies : suggestions, pavés numériques arrondis, bouton vert « Appeler », puis écran d’appel sombre avec haut-parleur, micro et raccrochage.
- Console magicien avec sélection de carte parmi les 52 cartes, choix manuel, mode automatique sans doublon, réglages d’identité, numéro, voix et suspense.
- Le contact Prediction est cliquable. Il affiche le numero 06 23 67 93 48 et lance l appel simule. Trois sonneries retentissent, puis le robot commence le texte fourni et revele la carte activee dans la console magicien. Aucun numero n est reellement compose.
- Dans la console magicien, le champ « Texte personnalise du robot » garde ton texte sur l appareil. La phrase « Votre carte est ... » est generee automatiquement selon la carte choisie et lue apres ton texte.
- Sur l ecran d accueil et dans la liste des applications Android, l application s affiche sous le nom « Telephone » avec une icone blanche et un combine bleu.
- Sur l ecran Telephone, le defilement est bloque pour garder le pave fixe. La console magicien peut defiler pour atteindre tous ses reglages.
- En saisissant le numero, les suggestions basculent vers « Tous les contacts » et affichent Prediction si les chiffres correspondent ; le numero reste separe au-dessus du pave.
- Le scénario vocal décrit dans le projet est lu phrase par phrase. La face de la carte choisie se dévoile progressivement à l'écran au moment où le robot la nomme, avec les images Bicycle et l'ordre personnalisé des 52 cartes de l'index source. Si les images source ne sont pas accessibles, une face graphique de secours est affichée. La révélation reste figée pendant l'appel.
- L'écran pendant l'appel reprend aussi la disposition de ta capture : numéro au centre, pays, quatre commandes en bas et large bouton rouge.
- Sur téléphone, les faux indicateurs d'heure, de batterie et de réseau dans l'interface ont été retirés. L'application occupe la hauteur disponible et garde seulement les vrais indicateurs système du téléphone.
- Démo PWA installable et mise en cache des fichiers.

## Tester

Ouvre le site. Sur le clavier numerique, tape 1234 pour ouvrir la console magicien ; touche Retour au composeur pour revenir au telephone. Pour tester la revelation, touche le contact Prediction ou Appeler.

Dans cette démo, la console et l’écran spectateur partagent le stockage du navigateur sur le même appareil. Le mode automatique garde un paquet mélangé de 52 cartes et ne retire la carte qu’après la révélation complète. Si l’appel est raccroché avant la fin, l’ordre ne progresse pas. Le code 1234 ouvre la console magicien ; il masque le panneau pour le tour, mais ne constitue pas une protection serveur.

## Déployer sur Netlify

Glisse le dossier du projet dans Netlify Drop, ou pousse son contenu dans un depot Git relie a Netlify ou GitHub Pages. Aucune commande de build n'est necessaire. L'adresse HTTPS obtenue peut etre inscrite sur la puce NTAG215. Pour ouvrir la console magicien, tape 1234 sur le clavier numerique.

Pour installer sur Android : publie le dossier sur HTTPS, ouvre le site dans Chrome, puis menu ⋮ > Installer l'application / Ajouter a l'ecran d'accueil. Sur iPhone : Safari > Partager > Sur l'ecran d'accueil.

## Programmer la puce avec NFC Tools

NFC Tools > Ecrire > URL/URI : inscris l'adresse HTTPS publique et ecris-la sur la NTAG215. Pour lancer la PWA sur ton telephone, installe-la d'abord depuis Chrome, puis cree une tache NFC Tools > Taches > Applications > Lancer une application et selectionne-la si elle apparait. NFC Tasks est requis pour executer les taches. Sur le telephone d'un spectateur, ecris une URL HTTPS : la tache locale de lancement ne sera pas transferee a son appareil.

## Utiliser deux téléphones

La version fournie ne synchronise pas encore la carte entre appareils : le stockage local n’est pas partagé par Internet. Pour le vrai parcours de spectacle, il faut brancher un projet Supabase (ou Firebase), protéger l’accès magicien avec authentification, puis faire récupérer au téléphone spectateur un identifiant d’appel et une prédiction figée côté serveur. Un simple PIN dans le JavaScript public ne serait pas une protection, et aucune clé secrète ne doit être publiée dans le site.

Le site ne contient donc pas de faux PIN ni de faux bouton « synchronisé ». La téléphonie réelle est également hors service : l’interface simule l’appel dans le navigateur tant qu’un opérateur téléphonique et son serveur vocal n’ont pas été configurés.

## Fichiers

- `index.html` : écrans spectateur et magicien.
- `style.css`, `android.css` : design général et interface Android.
- `app.js` : sélection, appel, révélation progressive, synthèse vocale, historique local et modes.
- Pour reprendre la même apparence dans GitHub, remplace `app.js`, `index.html`, `android.css` et `sw.js` par les versions de cette archive. Les faces exactes sont chargées depuis l'index public `asdrickpp-ux/prediction` quand une connexion est disponible.
- `ring.js` : sonnerie de raccordement et affichage du numéro pendant l'appel.
- `manifest.webmanifest`, `sw.js`, `icon.svg` : PWA.
