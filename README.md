# SYSTEM SELF — site institutionnel

Next.js, TypeScript et Tailwind CSS. La racine de l'application et du dépôt est `C:\systemself-site`. Projet indépendant de `C:\system-self`.

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000. `npm run build` valide la compilation et les types.

## Stockage des demandes de contact dans Supabase

Migration : `supabase/migrations/20261209000000_create_contact_submissions.sql`.
Sur le projet Supabase concerné, exécuter ce fichier dans le SQL Editor, ou utiliser
`supabase link --project-ref <reference>` puis `supabase db push` avec la CLI Supabase.
La migration doit être appliquée avant d'activer le stockage dans l'application.

Configurer ces variables côté serveur, dans `.env.local` et dans l'environnement de déploiement :

```dotenv
SUPABASE_URL=https://<reference>.supabase.co
SUPABASE_SECRET_KEY=<cle-secrete-serveur>
```

Une ancienne clé `SUPABASE_SERVICE_ROLE_KEY` est également acceptée si
`SUPABASE_SECRET_KEY` est absente. Ne pas utiliser de préfixe `NEXT_PUBLIC_` pour ces clés.
Voir la [documentation des clés Supabase](https://supabase.com/docs/guides/getting-started/api-keys).

La table `public.contact_submissions` contient une ligne par demande : identifiant,
date de réception, `status` (profil), `wishes` (tableau de tous les souhaits cochés),
email, message, mode statique/dynamique, expérimentation, participation Couple/Solo
et source. Les valeurs sont les identifiants stables du formulaire ;
`hacking-connection` désigne HACKING CONNECTION. Les deux champs d'expérimentation
sont obligatoires pour ce souhait et nuls pour les autres demandes.
Des contraintes vérifient les profils, les souhaits compatibles et les formats.
RLS est activée sans politique publique ; `anon` et `authenticated` n'ont aucun accès.
La lecture administrative se fait depuis le tableau de bord Supabase.

Avec Supabase configuré, `/api/contact` confirme uniquement les demandes enregistrées
en base et n'appelle plus le webhook. Sans configuration Supabase, l'ancien
`CONTACT_WEBHOOK_URL` reste utilisable. Une configuration partielle ou un échec
d'enregistrement produit une erreur et conserve le formulaire pour réessayer.
Cette migration ne reprend pas les anciens messages du webhook.

Validation de la route sans envoi réel : `node --test scripts/test-contact.cjs`.

Sous Windows, le script `dev` charge `scripts/watchpack-root-fix.cjs`. Next.js 16.4.6 transmet le dossier du projet comme chemin « missing » à Watchpack, ce qui lui fait analyser le parent `C:\`. Le correctif retire cette seule entrée redondante ; les fichiers de configuration et le projet restent surveillés. `turbopack.root` est fixé au dossier contenant `next.config.ts`, sans chemin absolu propre à une machine.

## Structure

- `src/app` : routes d'entrée, modes et contenus.
- `src/components` : interface partagée et vues de navigation.
- `src/content` : source éditoriale FR/EN, chronologie et expérimentations.
- `src/components/EditorialContent.tsx` : affichage réutilisable des textes, neuf événements, matières et fiches d'expérimentation.
- `src/i18n` : traductions d'interface.
- `src/lib` : routes et préférences persistées.
- `src/assets` : ressources graphiques futures.
- `src/app/globals.css` : bases visuelles et responsive.

Les neuf événements sont ordonnés de 1964 à 2026 ; chaque événement possède un identifiant unique. Les récits historiques non fournis restent signalés comme à rédiger. Le modèle `Experiment` prévoit plusieurs champs simultanés ainsi que période, protocole, médias, résultats et liens facultatifs ; aucune fiche fictive n'est publiée. L'arbre dynamique interactif, son terminal et le formulaire connecté relèvent des étapes ultérieures de `WEBSITE_SPEC`.

## Contenus du mode statique

Le document `systemself-site-statique.pdf` définit le contenu et la navigation du mode statique :

- Introduction → Histoire (`/introduction/histoire`).
- Concept → Mission (`/concept/mission`).
- Approches → Actions (`/approches/actions` ; `/approche/actions` est également reconnu).
- Expérimentations → Descriptions (`/experimentations/descriptions`).

Les textes FR/EN sont conservés dans `src/content/static.ts` et `src/content/static-history.ts`, affichés par `StaticContentView`. Les anciennes listes « En cours / à venir » et « Terminées » ne figurent plus dans l’arborescence statique ; leurs anciennes adresses redirigent vers la page de descriptions commune en mode statique.

Le mode dynamique réutilise ces textes : les branches présentent uniquement leur approche ; les racines affichent les dix récits avec leur passage en italique ; Mission, Actions et Concept ouvrent les textes complets. Le lien Concept est placé au-dessus de Mission, aligné avec Actions. La tour se construit du bas vers le haut lorsqu’elle entre dans la zone visible. La silhouette de Concept comporte un oiseau, un téléphone et des signaux animés avec une commande de pause. Les deux feuilles tombantes correspondent aux expérimentations 00 et 01 et présentent leur description, leur année, leur public et leur format. `src/content/dynamic.ts` associe ces contenus aux identifiants stables de l’arbre. Les animations respectent la préférence de réduction des mouvements ; les illustrations statiques restent fixes.

Les fautes de frappe du document sont corrigées ; le doublon de la mission est fusionné. Les noms laissés « XX » dans le jalon de mars 2018 sont omis du titre public. Le lien de SYSTEMSELF.ART reprend `systemself.xyz`, comme indiqué dans le document source.

## Audit du projet source (polices)

`C:\system-self\src\globals.css` charge Geist et Geist Mono en graisses variables 100–900 depuis Google Fonts. Aucun fichier de police local n'existe dans le source ; le paquet officiel `geist` fournit maintenant les fichiers locaux dans `node_modules/geist/dist/fonts`. Geist Sans sert aux titres et au corps ; Geist Mono sert à la navigation, aux commandes, aux données et au terminal. `SystemSelfLogo.tsx` compose le mot-symbole en texte. `EntranceWarning.tsx` et `EntranceWarning.css` fournissent le modèle du composant `Terminal` partagé. `Typewriter.tsx` et `ElectricWire.tsx` restent des pistes d'animation. `public/icons.svg` et les PDF restent dans le projet source ; aucun service Supabase ni ressource audio n'est requis.
