# USMA Clone — React + Node/Express

Reproduction fidèle (frontend) du site https://usmamedic-i3vt4ccy.manus.space/ (USMA — Union des
Services Médicaux et d'Assistance), construite en React (Vite) pour le client et Node/Express
pour le serveur.

## Contenu reproduit

- Header / navigation ("Qui sommes-nous", "Nos services", "Nos valeurs", "Actualités", "Contact")
- Hero "Se soigner en Tunisie" avec badges et CTA
- Section "Qui sommes-nous" (histoire, fondateur M. Fethi Bourguiba, points clés)
- 6 prestations (Assistance administrative, Accueil & transfert, Hébergement, Transport médical,
  Accompagnement médical, Suivi post-opératoire)
- Bandeau "Pourquoi choisir USMA" + statistiques (20+, 10K+, 100%)
- 3 valeurs fondamentales (Qualité des soins, Sécurité garantie, Respect & compassion)
- Bandeau "Notre engagement envers vous" + statistiques répétées
- Section partenariats Afrique (Ghana, Cameroun, carte des pays partenaires, statistiques réseau)
- Spécialités médicales avec onglets (Chirurgie / Médecine / Esthétique / Biologie)
- **Formulaire de demande de devis** (POST vers `/api/devis`, envoi par email) + envoi alternatif pré-rempli via WhatsApp
- **Bouton WhatsApp flottant** (+216 25 423 800) avec bulle d'invitation
- Formulaire de contact fonctionnel (POST vers `/api/contact`) + carte Google Maps intégrée
- Footer avec liens et coordonnées

**Note sur les images** : les photos (médecins, cliniques, équipes) sont des images libres de
droit (Unsplash) utilisées comme substituts, car je n'ai pas eu accès aux fichiers originaux du
site (photos et infographies propriétaires USMA). Remplacez les URLs dans les composants
`Hero.jsx`, `About.jsx` et `Africa.jsx` par vos propres visuels si besoin.

## Tableau de bord admin

Adresse : **`/admin`** (ex. `https://votre-site.com/admin`).

- Vue d'ensemble : nouveaux devis, messages non lus, devis sur 30 jours, taux de confirmation,
  graphique des 14 derniers jours, interventions et pays les plus demandés, activité récente
- Demandes de devis et messages : recherche, filtres par statut, export CSV (Excel)
- Fiche détaillée : WhatsApp / email / appel en un clic, changement de statut, notes internes, suppression
- Statuts devis : Nouveau → En cours → Devis envoyé → Confirmé / Annulé
- **Avis clients** : les patients laissent un avis (note 1–5 + texte) depuis la section « Avis » du site.
  Chaque avis arrive « À valider » dans `/admin` → Avis clients, et n'apparaît sur le site qu'après
  avoir cliqué sur **Publier**. L'email du patient n'est jamais publié. Anti-spam : champ piège +
  3 avis maximum par heure et par adresse IP.
- **Suivi clients** : une fiche par patient pris en charge, avec nom, prénom, nationalité, un champ
  libre « État de suivi » et un statut (**En cours** par défaut → En attente / Terminé / Annulé).
  Recherche, filtres par statut, export CSV. Depuis une demande de devis, le bouton **Fiche client**
  crée la fiche pré-remplie (nom, pays, téléphone, email, intervention).

- **Pays partenaires** : liste des pays de la section « Réseau international » du site. L'admin
  ajoute, renomme, masque, supprime, change la photo et **trie** les pays (flèches ↑ ↓) ; le site suit
  cet ordre. Liste initiale : Guinée, Côte d'Ivoire, Gabon, Nigeria, Burkina Faso, Tchad, Mauritanie,
  Mali, Cameroun. Un pays sans photo s'affiche sur un fond aux couleurs USMA.

## Base de données (MongoDB)

Toutes les données (devis, messages, avis, spécialités, suivi clients) sont enregistrées dans
**MongoDB**. Par défaut, le serveur se connecte à une base locale : `mongodb://127.0.0.1:27017/usma`.

1. Installez **MongoDB Community Server** : https://www.mongodb.com/try/download/community
   (Windows/macOS : installeur ; Ubuntu : paquet `mongodb-org`), et laissez le service démarré.
2. (Optionnel) Installez **MongoDB Compass** pour consulter et modifier les données visuellement.
3. Démarrez le serveur (`npm run dev` ou `npm start`) : la base `usma` et ses collections
   (`quotes`, `messages`, `reviews`, `specialties`, `clients`, `countries`) sont créées automatiquement.

Si MongoDB n'est pas joignable, le serveur s'arrête avec un message clair.

**Migration automatique** : si un ancien fichier `DATA_DIR/db.json` existe, son contenu est importé
une seule fois dans MongoDB au démarrage, puis le fichier est renommé `db.json.importe-AAAA-MM-JJ`
(conservé comme copie de sécurité).

**Sauvegarde / restauration** (outils « MongoDB Database Tools ») :

```bash
mongodump --uri="mongodb://127.0.0.1:27017/usma" --out=sauvegarde-$(date +%F)
mongorestore --uri="mongodb://127.0.0.1:27017/usma" sauvegarde-AAAA-MM-JJ/usma
```

Pour une base hébergée (ex. MongoDB Atlas), mettez son adresse dans `MONGODB_URI`.

### Variables d'environnement du serveur

Copiez `server/.env.example` en `server/.env` et remplissez les valeurs (le fichier `.env` est
ignoré par Git et ne doit jamais être publié). Chez un hébergeur, renseignez plutôt ces variables
dans ses réglages « Environment variables ».

```bash
cp server/.env.example server/.env
```

| Variable | Rôle |
| --- | --- |
| `ADMIN_PASSWORD` | **Obligatoire** pour activer `/admin` (choisissez un mot de passe long) |
| `ADMIN_SECRET` | Optionnel : clé de signature des sessions (sinon dérivée du mot de passe) |
| `MONGODB_URI` | Adresse MongoDB (défaut `mongodb://127.0.0.1:27017/usma`) |
| `DATA_DIR` | Optionnel : dossier des photos envoyées depuis l'admin (défaut `server/data/`) |
| `EMAIL_USER` / `EMAIL_PASSWORD` | Compte Gmail + mot de passe d'application pour les notifications |
| `NOTIFY_EMAIL` | Optionnel : adresse qui reçoit les notifications (défaut usmaennasr@gmail.com) |

Les demandes sont enregistrées dans MongoDB **avant** l'envoi de l'email : même si l'email
échoue, rien n'est perdu. ⚠️ Sur un hébergement dont le disque est effacé à chaque redéploiement,
faites pointer `DATA_DIR` (photos) vers un disque persistant.

## Spécialités (gérées depuis l'admin)

`/admin` → **Spécialités** : créer, modifier, masquer, mettre en avant, réordonner et supprimer les
spécialités, sans toucher au code.

- **Photo** : cliquer ou glisser une image (JPG, PNG, WebP, AVIF, 10 Mo max, 1600 px de large conseillé).
  Elle est recadrée et convertie automatiquement en WebP (grande image + vignette).
- **Textes** : nom, catégorie, accroche, description, liste des interventions, icône.
- Chaque spécialité visible a sa page **`/specialites/<slug>`** (photo, description, interventions,
  parcours, témoignages validés de la spécialité, devis pré-rempli).
- Renommer une spécialité garde l'ancien nom en mémoire : les avis déjà liés restent associés.
- Au premier démarrage, la base est remplie avec les 31 spécialités d'origine
  (`server/seed/specialties.json`, photos dans `client/public/images/specialites/`).
- Les photos envoyées depuis l'admin sont stockées dans `DATA_DIR/uploads/` (à sauvegarder avec
  la base MongoDB, sur un disque permanent).

## Pixel Meta (Facebook / Instagram)

Le pixel USMA (**2508303909700391**) est déjà configuré dans `client/src/lib/metaPixel.js` : rien à faire
chez l'hébergeur. Pour utiliser un autre pixel, définissez `VITE_META_PIXEL_ID` (voir `client/.env.example`)
avant `npm run build`. Vérification : extension Chrome « Meta Pixel Helper » ou « Tester les événements » de Meta.

Événements envoyés (site public uniquement, jamais dans `/admin`) :

| Événement | Quand |
| --- | --- |
| `PageView` | à chaque page |
| `ViewContent` | ouverture d'une page spécialité |
| `Lead` | demande de devis envoyée avec succès |
| `Contact` | message de contact envoyé, clic sur WhatsApp ou sur le téléphone |

Aucune donnée médicale (spécialité, intervention) ni personnelle (nom, email, téléphone) n'est transmise
à Meta, conformément à ses règles sur les données de santé.

## Personnalisation rapide

- Coordonnées (téléphone, numéro WhatsApp, email, adresse) : `client/src/lib/config.js`
- Liens des réseaux sociaux : tableau `socials` dans `client/src/components/Footer.jsx`
- Couleurs (alignées sur le logo) : `client/tailwind.config.js`
- Logo : `client/public/logo-usma.png` (favicon : `favicon.png`, `apple-touch-icon.png`)

## Stack

- **Client** : React 18 + Vite + Tailwind CSS + icônes lucide-react
- **Serveur** : Node.js + Express (sert le build du client + l'API) + **MongoDB** (pilote officiel)

## Installation

```bash
# à la racine du projet
npm run install:all
```

Ou manuellement :

```bash
cd client && npm install
cd ../server && npm install
```

## Développement

Dans deux terminaux séparés :

```bash
# terminal 1 — API Express sur le port 4000
cd server && npm run dev

# terminal 2 — client React sur le port 5173 (proxy /api vers le port 4000)
cd client && npm run dev
```

Ouvrez http://localhost:5173

## Build & production

```bash
# depuis la racine
npm run build      # build du client dans client/dist
cd server && npm start   # sert le site sur http://localhost:4000
```

## Structure

```
usma-clone/
├── client/               # App React (Vite + Tailwind)
│   └── src/
│       ├── components/   # Navbar, Hero, About, Services, WhyChooseUs,
│       │                 # Values, Africa, Specialties, Contact, Footer
│       ├── App.jsx
│       └── main.jsx
└── server/                # API Express + service du build client
    └── index.js
```

## Important

Ce projet a été généré sans accès réseau npm dans l'environnement de génération : les
`node_modules` ne sont pas installés. Lancez `npm run install:all` en premier sur votre machine
avant tout `dev`/`build`.
