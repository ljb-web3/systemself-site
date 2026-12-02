# SYSTEM SELF — site institutionnel

Next.js, TypeScript et Tailwind CSS. Projet indépendant de `C:\system-self`.

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000. `npm run build` valide la compilation et les types.

## Structure

- `src/app` : routes d'entrée, modes et contenus.
- `src/components` : interface partagée et vues de navigation.
- `src/content` : source éditoriale FR/EN, chronologie et expérimentations.
- `src/i18n` : traductions d'interface.
- `src/lib` : routes et préférences persistées.
- `src/assets` : ressources graphiques futures.
- `src/app/globals.css` : bases visuelles et responsive.

Les textes et fiches non fournis restent volontairement vides. L'arbre dynamique interactif, son terminal et le formulaire connecté relèvent des étapes ultérieures de `WEBSITE_SPEC`.

## Audit du projet source

`C:\system-self\src\globals.css` charge Geist et Geist Mono et définit les thèmes noir/blanc, liens discrets et commandes mono. `SystemSelfLogo.tsx` compose le mot-symbole en texte. `EntranceWarning.tsx` et `EntranceWarning.css` contiennent le terminal existant à reprendre lors de l'étape d'interaction dynamique. `Typewriter.tsx` et `ElectricWire.tsx` sont des pistes d'animation. `public/icons.svg` et les documents PDF restent dans le projet source ; aucune dépendance Supabase ni ressource audio n'est requise pour le site institutionnel.
