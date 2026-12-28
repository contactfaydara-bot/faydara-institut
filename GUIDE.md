# Mettre Faydara en ligne

1. **Base de données** : créez un projet sur supabase.com, collez `base_de_donnees.sql` dans SQL Editor et exécutez-le.
2. **Votre compte** : Authentication > Users > Add user, puis exécutez la dernière ligne du fichier SQL avec votre e-mail. Désactivez les inscriptions publiques (Authentication > Sign In / Providers).
3. **Connexion** : dans `index.html`, remplissez `const CFG={url:"",key:""}` avec l’URL du projet et la clé publique (anon ou publishable). Ne mettez JAMAIS la clé secrète / service_role.
4. **Mise en ligne** : déposez le dossier sur Netlify (ou Cloudflare Pages).
5. **Domaine** : achetez par exemple faydara-institut.com (sous réserve de disponibilité) et reliez-le dans les réglages de l’hébergeur.
6. **Google** : ajoutez le domaine dans Google Search Console, validez-le, puis demandez l’indexation de la page d’accueil. L’apparition peut prendre des jours ou des semaines.

**Administration** : ajoutez `#admin` à la fin de l’adresse du site.
**Sauvegardes** : exportez régulièrement la table `inscriptions` (CSV).
**Suppression des données** : supprimez la ligne dans Table Editor.
