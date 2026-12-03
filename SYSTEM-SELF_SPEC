# SYSTEM SELF — identité actuelle

Référence établie à partir du code et des ressources présents dans `C:\system-self` le 2 décembre 2026. **Observé** désigne un texte, un comportement ou une règle effectivement présents dans le dépôt. **Interprétation** désigne une lecture de ces éléments, sans valeur de nouvelle exigence. Les chemins ci-dessous sont relatifs à la racine du dépôt.

## 1. Identité conceptuelle

**Observé.** La page « À propos » décrit SYSTEM SELF comme un espace d'expérimentation où deux « SELF » entrent en relation sans connaître leur identité, se voir, s'entendre ou se parler. Elle présente la connexion comme une suite d'exercices de présence, respiration et transmission, puis comme une trace laissée dans l'histoire du système. Deux SELF forment temporairement un « sous-système » qui contribue à son évolution (`src/copy.ts`, `aboutText`). L'avertissement d'entrée précise que la connexion peut réunir des personnes aux convictions opposées et qu'elle ne requiert pas l'accord (`src/EntranceWarning.tsx`).

**Observé.** Vocabulaire récurrent : `SYSTEM`, `SELF`, `CONNEXION`, « autre SELF », `PRESENCE`, `RESPIRATION`, `NOMBRES`, `COULEURS`, `MESSAGE`, `TRANSMISSION`, `MATCH`, `SYSTEM LOG`, `OBSERVER`, `EXPLORER`, `PROTOCOLES`. Les identifiants publics prennent la forme `SELF` suivi de six chiffres ; le journal affiche notamment les entrées, connexions, refus et inscriptions à la prochaine connexion (`src/copy.ts`, `src/SystemLog.tsx`, `src/lib/publicSystemLog.ts`). Le site emploie les notions de signal, circuit, synchronisation, présence et trace dans ses textes ou composants (`src/ElectricWire.tsx`, `src/copy.ts`).

**Interprétation.** Le langage associe une expérience relationnelle et corporelle à un système qui en conserve les événements. L'anonymat et la rencontre malgré le désaccord sont des principes éditoriaux explicites ; aucun résultat de transmission extrasensorielle n'est établi par le code.

## 2. Identité visuelle

**Observé.** L'interface principale est typographique, dépouillée et à fort contraste : grandes capitales, grandes zones vides, textes secondaires gris, contours fins, angles droits et très peu d'ornements (`src/globals.css`). Le mot-symbole `SYSTEM SELF` est du texte composé, non un fichier image (`src/SystemSelfLogo.tsx`). Sur l'accueil, il occupe une position absolue à `top: 19.4%`, `left: 10.5%`, avec une taille `clamp(88px, 7.8vw, 180px)` ; son interlettrage est `-.065em`. Les boutons de mots ouvrent des explications (`src/App.tsx`).

**Observé.** Polices réellement chargées : **Geist** pour les grands titres et le corps, **Geist Mono** pour navigation, commandes, données et terminal, via Google Fonts dans `src/globals.css`. Les variables `--font-geist-sans` et `--font-geist-mono` alimentent `--font-sans` et `--font-mono`. Il n'y a pas de fichiers de fonte locaux recensés. `src/index.css` contient une ancienne feuille de style de gabarit Vite avec `system-ui` et un accent violet ; `src/main.tsx` importe `globals.css`, pas `index.css` : cette palette de gabarit ne doit pas être assimilée à la palette de l'interface actuelle.

**Observé.** Thème blanc : fond `#fff`, premier plan `#000`, texte atténué `#8a8a8a`, bordure `#e2e2e2`. Thème noir des pages principales : fond `#000`, premier plan `#fff`, gris `#aaa`, bordure `#555`. Le terminal d'avertissement emploie son propre noir `#050505`, texte `#ececec`, bordure `#666` (`src/globals.css`, `src/EntranceWarning.css`). Les couleurs de certains exercices et le favicon violet sont des traitements locaux, pas une troisième palette globale (`public/favicon.svg`, `src/ColorChoiceExercise.css`).

**Observé.** L'accueil occupe au moins `640px` et `100svh`. Son en-tête, ses informations de connexion, ses deux appels à l'action et ses métadonnées sont placés par coordonnées relatives. Les boutons d'action ont un contour de `1px`, une hauteur minimale de `68px`, une police mono de `13px` et un interlettrage de `.14em` ; ceux de l'accueil mesurent `76px` de haut (`src/globals.css`). **Interprétation.** Le contraste entre titre monumental et légendes techniques installe un registre à la fois institutionnel et expérimental.

## 3. Composants graphiques

**Observé.** Le « terminal desktop » identifiable dans le code est le dialogue d'avertissement d'entrée : panneau noir rectangulaire à bordure grise, texte mono, titre `WARNING_` / `AVERTISSEMENT_`, commande d'acceptation avec curseur clignotant. À partir de `1101px`, sa largeur est plafonnée à `410px` ; sous `700px`, sa taille et ses espacements s'adaptent. Il piège le focus sur l'action d'acceptation (`src/EntranceWarning.tsx`, `src/EntranceWarning.css`). Ce terminal est un composant précis, pas le conteneur de toutes les pages desktop.

**Observé.** Éléments récurrents : mot-symbole interactif ; liens discrets à soulignement animé (`.quiet-link`) ; boutons rectangulaires (`.action-button`) ; symbole d'angle `+`/commandes de fermeture selon les pages (`.corner-symbol`) ; identifiant `SELF` ; lignes et colonnes du journal ; bouton de recherche « fil électrique » dessiné par SVG et animé sur les petits écrans (`src/SystemSelfLogo.tsx`, `src/globals.css`, `src/SystemLog.tsx`, `src/ElectricWire.tsx`, `src/ElectricWire.css`). `public/icons.svg` contient des symboles sociaux et documentaires ; `public/favicon.svg` et `public/pwa/icon-*.png` sont des ressources d'identification distinctes du mot-symbole.

**Observé.** Animations : apparition verticale du titre en `1.4s`, révélation caractère par caractère avec curseur (`src/Typewriter.tsx`, `src/Typewriter.css`), panneau de langue déployé avec opacité et translation, flou de texte lors de l'ouverture de certaines couches, fil SVG parcouru en `3s` (`src/globals.css`, `src/ElectricWire.css`). Les styles suppriment animations et transitions quand `prefers-reduced-motion: reduce` est actif. Les autres pages et exercices ont des animations propres dans leurs feuilles dédiées.

## 4. Structure des interfaces

**Observé.** L'accueil `/` articule navigation « à propos / confidentialité / contact », choix de langue et de thème, titre cliquable, prochaine connexion, actions « chercher » et « rejoindre », puis accès à `OBSERVER` et `EXPLORER` (`src/App.tsx`, `src/globals.css`). Des pages distinctes couvrent le guide, la connexion et ses exercices, le journal public, les classements, les protocoles, les événements, les retours et invitations (`src/App.tsx`, `src/main.tsx`, `src/GuideExperience.tsx`, `src/EventsPage.tsx`, `src/protocols/ProtocolsPage.tsx`). Le guide propose successivement voir/connecter, puis observer/explorer.

**Observé.** La navigation est gérée dans `src/App.tsx` avec des chemins publics localisés par `src/siteRoutes.ts` : `/about` ↔ `/a-propos`, `/privacy` ↔ `/confidentialite`, `/observe` ↔ `/observer`, `/connect` ↔ `/connecte`. D'autres chemins, notamment `/explore`, `/events` et `/protocols`, restent communs. `src/main.tsx` dirige certains parcours mobiles, PWA, retour de session et `/together` vers des composants dédiés. `src/GuideExperience.tsx` expose une navigation à deux étapes ; les pages de contenu ont des retours contextuels.

**Observé.** Au seuil principal de `700px`, l'accueil réorganise le titre, la prochaine connexion et les actions, réduit la taille de la navigation et masque certaines métriques et liens du pied de page. Le mobile possède également des écrans d'entrée, d'identité, de jumelage et d'installation spécifiques (`src/globals.css`, `src/MobileEntry.tsx`, `src/MobileConnect.tsx`, `src/IdentityPairing.tsx`). L'expérience de connexion utilise des interactions distinctes selon le protocole : touche espace sur ordinateur, pression/relâchement tactile sur mobile (`src/App.tsx`, `src/BreathTouchSurface.tsx`). Les parcours ne sont donc pas seulement une mise en page responsive.

**Observé.** Les contenus français et anglais sont centralisés en grande partie dans `src/copy.ts`, avec des textes supplémentaires propres à certains composants. La langue est conservée sous `system-self-language` (`src/siteLanguage.ts`) ; le thème blanc/noir sous `system-self-protocols-theme` (`src/siteTheme.ts`). Les contrôles et les routes localisées appliquent ces choix dans `src/App.tsx`. Certains écrans, dont le terminal, choisissent la langue du parcours mobile (`src/EntranceWarning.tsx`, `src/mobileOnboarding.ts`).

## 5. Éléments réutilisables

| Élément | Fichiers exacts | Conditions de reprise |
| --- | --- | --- |
| Textes de référence FR/EN et terminologie | `src/copy.ts`, `src/protocols/protocolsCopy.ts`, `src/together/copy.ts` | Vérifier le contexte : ces corpus servent des parcours différents. |
| Typographie, variables, grille d'accueil, liens et boutons | `src/globals.css` | Charger Geist et Geist Mono ; extraire seulement les règles nécessaires au nouveau site. |
| Mot-symbole textuel | `src/SystemSelfLogo.tsx` | React ; styles `.system-self-logo` et `.title-word` dans `src/globals.css`. |
| Terminal d'avertissement | `src/EntranceWarning.tsx`, `src/EntranceWarning.css` | React, `react-dom` pour le portail, textes de `src/copy.ts` et langue mobile. |
| Effet de frappe | `src/Typewriter.tsx`, `src/Typewriter.css` | React ; respecte la préférence de mouvement réduit. |
| Fil animé de bouton | `src/ElectricWire.tsx`, `src/ElectricWire.css`, `src/ExploreSearchButton.tsx` | React, `ResizeObserver`, styles et variables de couleur du bouton parent. |
| Navigation, langue et thème | `src/siteRoutes.ts`, `src/siteLanguage.ts`, `src/siteTheme.ts`, `src/localStorage.ts` | Logique actuelle fondée sur URL et stockage local ; à adapter à la nouvelle architecture. |
| Identité graphique et audio | `public/favicon.svg`, `public/pwa/icon-180.png`, `public/pwa/icon-192.png`, `public/pwa/icon-512.png`, `public/audio/system-self-meditation.mp3` | Usage et droits à confirmer avant réemploi hors de l'application ; le favicon violet ne représente pas à lui seul la palette du site. |
| Documents artistiques existants | `public/SYSTEM_SELF_projet_artistique.pdf`, `public/SYSTEM_SELF_collaboration_artistique.pdf` | Sources documentaires à examiner séparément si leurs contenus doivent être repris. |

**Dépendances observées.** Le projet courant utilise React 19, React DOM, TypeScript, Vite et Tailwind CSS 4 (`package.json`, `vite.config.ts`, `src/globals.css`). Les fonctions de connexion, journal, classements et présence dépendent de Supabase (`@supabase/supabase-js`, `src/lib/supabase.ts`) et de code applicatif ; les éléments graphiques statiques et les textes peuvent être extraits sans reproduire ces services. Les PDF et captures à la racine sont des ressources ou références, sans preuve qu'ils soient tous rendus dans l'interface actuelle.

