# ASDRICK CALL — guide rapide

## Ce que contient cette version

- Interface de composition Android inspirée des trois captures fournies : suggestions, pavés numériques arrondis, bouton vert « Appeler », puis écran d’appel sombre avec haut-parleur, micro et raccrochage.
- Console magicien avec sélection de carte parmi les 52 cartes, choix manuel, mode automatique sans doublon, réglages d’identité, numéro, voix et suspense.
- Le contact **Prediction** est cliquable. Il affiche le numéro **06 23 67 93 48** et lance l'appel simulé. Trois sonneries retentissent ; le robot décroche juste après et commence par « Bonjour. Je vous attendais. » Aucun numéro n'est réellement composé et ton téléphone ne recevra pas d'appel. La synthèse vocale utilise les voix françaises installées sur le téléphone ; la voix disponible dépend du navigateur et du système.
- L'écran pendant l'appel reprend aussi la disposition de ta capture : numéro au centre, pays, quatre commandes en bas et large bouton rouge.
- Sur téléphone, les faux indicateurs d'heure, de batterie et de réseau dans l'interface ont été retirés. L'application occupe la hauteur disponible et garde seulement les vrais indicateurs système du téléphone.
- Démo PWA installable et mise en cache des fichiers.

## Tester

Ouvre `index.html` dans un navigateur. Appuie sur **Espace magicien**, choisis une carte puis **Armer la prédiction**. Reviens à **Écran spectateur** et appuie sur **Appeler**. Le navigateur peut demander une première autorisation audio : c’est normal, la lecture doit commencer après un geste de l’utilisateur.

Dans cette démo, la console et l’écran spectateur partagent le stockage du navigateur sur le même appareil. Le mode automatique garde un paquet mélangé de 52 cartes et ne retire la carte qu’après la révélation complète. Si l’appel est raccroché avant la fin, l’ordre ne progresse pas.

## Déployer sur Netlify

Glisse le dossier du projet dans Netlify Drop, ou pousse son contenu dans un dépôt Git puis relie ce dépôt à Netlify. Aucune commande de build n’est nécessaire. GitHub Pages fonctionne aussi. L’adresse HTTPS obtenue peut être inscrite dans une puce NTAG215. La même adresse ouvrira l’écran public ; pour accéder à la régie sur ce téléphone, toucher **Espace magicien**.

Pour installer l’application Android : déploie d’abord le dossier sur une adresse HTTPS. Ouvre cette adresse dans Chrome, touche **Installer l’application** (ou menu ⋮ → **Installer l’application** / **Ajouter à l’écran d’accueil**). Une fois installée, ASDRICK CALL s’ouvre dans sa propre fenêtre sans barre d’adresse. Le bouton d’installation intégré s’affiche quand Chrome propose l’installation. Sur iPhone : Safari → Partager → **Sur l’écran d’accueil**.

## Programmer la puce avec NFC Tools

La puce doit contenir l’adresse HTTPS du site ; elle ne peut pas contenir le site lui-même. Dans **NFC Tools → Écrire**, ajoute un enregistrement **URL/URI** avec l’adresse HTTPS publiée, puis touche **Écrire** et approche la NTAG215. Sur ton téléphone Android, installe d’abord ASDRICK CALL depuis Chrome. Si tu veux une tâche qui lance l’application installée, ouvre **Tâches → Applications → Lancer une application**, sélectionne ASDRICK CALL si elle apparaît, puis écris cette tâche sur la puce. L’exécution de tâches NFC Tools nécessite son compagnon **NFC Tasks**. La tâche de lancement concerne le téléphone qui lit la puce ; pour le téléphone d’un spectateur, écris l’adresse URL et il devra ouvrir le site ou installer la PWA lui-même.

## Utiliser deux téléphones

La version fournie ne synchronise pas encore la carte entre appareils : le stockage local n’est pas partagé par Internet. Pour le vrai parcours de spectacle, il faut brancher un projet Supabase (ou Firebase), protéger l’accès magicien avec authentification, puis faire récupérer au téléphone spectateur un identifiant d’appel et une prédiction figée côté serveur. Un simple PIN dans le JavaScript public ne serait pas une protection, et aucune clé secrète ne doit être publiée dans le site.

Le site ne contient donc pas de faux PIN ni de faux bouton « synchronisé ». La téléphonie réelle est également hors service : l’interface simule l’appel dans le navigateur tant qu’un opérateur téléphonique et son serveur vocal n’ont pas été configurés.

## Fichiers

- `index.html` : écrans spectateur et magicien.
- `style.css`, `android.css` : design général et interface Android.
- `app.js` : sélection, appel, synthèse vocale, historique local et modes.
- `ring.js` : sonnerie de raccordement et affichage du numéro pendant l'appel.
- `manifest.webmanifest`, `sw.js`, `icon.svg` : PWA.
