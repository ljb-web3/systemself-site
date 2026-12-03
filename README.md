# SYSTEM SELF — site institutionnel

Next.js, TypeScript et Tailwind CSS. La racine de l'application et du dépôt est `C:\systemself-site`. Projet indépendant de `C:\system-self`.

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000. `npm run build` valide la compilation et les types.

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

## Audit du projet source

`C:\system-self\src\globals.css` charge Geist et Geist Mono en graisses variables 100–900 depuis Google Fonts. Aucun fichier de police local n'existe dans le source ; le paquet officiel `geist` fournit maintenant les fichiers locaux dans `node_modules/geist/dist/fonts`. Geist Sans sert aux titres et au corps ; Geist Mono sert à la navigation, aux commandes, aux données et au terminal. `SystemSelfLogo.tsx` compose le mot-symbole en texte. `EntranceWarning.tsx` et `EntranceWarning.css` fournissent le modèle du composant `Terminal` partagé. `Typewriter.tsx` et `ElectricWire.tsx` restent des pistes d'animation. `public/icons.svg` et les PDF restent dans le projet source ; aucun service Supabase ni ressource audio n'est requis.
