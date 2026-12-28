# Faydara Institut : déploiement sur Vercel

## Architecture
HTML, CSS et JavaScript sans framework (`index.html`). Backend et base : Supabase (API REST, Auth, PostgreSQL avec RLS). `build.js` injecte les variables dans `dist/`. Aucune dépendance npm.

Disponible : vitrine, catalogue, formules, demandes d’inscription, connexion administratrice, suivi des statuts.
Pas encore développé : espaces élève et enseignante, groupes, cours, paiements, gestion des ateliers, attestations PDF, notifications, pages légales.

**Avant de commencer** : l’offre gratuite Vercel (Hobby) est réservée à un usage non commercial. Un institut payant doit prendre l’offre Pro.

## Contenu du projet
`index.html` (site et administration), `build.js`, `package.json`, `vercel.json`, `supabase/schema.sql`, `.env.example`, `.gitignore`, `README.md`.

## Installation locale (facultatif)
Prérequis : Node.js 20.6 ou plus récent.
1. Copiez `.env.example` en `.env` et remplissez les valeurs.
2. `npm run build:local`
3. `npx serve dist`, puis ouvrez l’adresse affichée.

Sans base : ouvrez `index.html` (les demandes passent par WhatsApp).

## 1. Supabase
1. Créez un projet sur supabase.com.
2. SQL Editor : collez tout `supabase/schema.sql`, puis Run (une seule fois).
3. Authentication > Users > Add user (cochez la confirmation automatique).
4. SQL Editor : `insert into public.admins select id from auth.users where email='VOTRE_EMAIL';`
5. Authentication : désactivez « Allow new users to sign up ».
6. Copiez l’URL du projet et la clé **publishable** (Settings > API Keys).

## 2. Variables d’environnement (dans Vercel, jamais dans GitHub)
Vercel : Project > Settings > Environment Variables.

| Nom exact | Où la trouver | Forme | Obligatoire |
|---|---|---|---|
| `SUPABASE_URL` | Supabase : bouton Connect, « Project URL » | `https://xxxx.supabase.co` | oui |
| `SUPABASE_PUBLISHABLE_KEY` | Supabase : Settings > API Keys | `sb_publishable_…` | oui |
| `SITE_URL` | votre domaine | `https://…` | non |

- `VERCEL_ENV` et `VERCEL_PROJECT_PRODUCTION_URL` sont fournies par Vercel : ne les créez pas.
- Le mot de passe administratrice se crée uniquement dans Supabase.
- N’utilisez jamais la clé `sb_secret_…` ou `service_role`, ni le mot de passe de la base.
- La clé publishable est visible dans le site publié : c’est prévu, les règles de `schema.sql` protègent les données.

## 3. Mettre le projet sur GitHub
Créez un dépôt **privé** et vide.

Par le site : « uploading an existing file », puis déposez le **contenu** du dossier `faydara-institut` (`package.json` à la racine), pas le ZIP. Sur Mac, affichez les fichiers masqués avec Cmd+Maj+point. Ne déposez jamais de fichier `.env`.

Ou avec Git :
```
git init
git add .
git commit -m "Faydara Institut"
git branch -M main
git remote add origin https://github.com/VOTRE_COMPTE/faydara-institut.git
git push -u origin main
```

## 4A. Déployer depuis GitHub (conseillé)
1. vercel.com > Add New > Project > importez le dépôt.
2. Framework Preset : **Other**. Gardez les réglages de `vercel.json`.
3. Ajoutez les variables, puis Deploy.

## 4B. Ou en ligne de commande (Node.js installé)
```
npm i -g vercel
cd faydara-institut
vercel login
vercel link
vercel env add SUPABASE_URL production
vercel env add SUPABASE_PUBLISHABLE_KEY production
vercel --prod
```

## 5. Domaine et Google
Project > Settings > Domains > Add, puis recopiez chez votre registraire les DNS affichés. Ajoutez `SITE_URL` et **redéployez** (obligatoire après tout changement de variable). Dans Google Search Console, validez le domaine et envoyez `sitemap.xml`.

## 6. Vérification après mise en ligne
1. Envoyez une demande test : un numéro `FAY-…` doit s’afficher.
2. Ouvrez `/#admin`, connectez-vous, changez le statut, actualisez.
3. Supprimez la demande test dans Table Editor.

## À savoir
- Protection anti-spam minimale (champ piège) : pas de limite de débit ni de captcha.
- La session administratrice se termine au rechargement de la page.
- Offre gratuite Supabase : projet mis en pause en cas d’inactivité ; exportez régulièrement vos données.
