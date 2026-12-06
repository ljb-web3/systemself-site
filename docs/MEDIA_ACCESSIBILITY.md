# Médias accessibles

Les archives historiques et les expérimentations utilisent `ExperimentMedia` dans `src/content/schema.ts`. Le composant `MediaFigure` affiche les images, vidéos et enregistrements audio sans créer de lecteur différent pour chaque rubrique. Les catégories `experiment`, `interview`, `performance` et `archive` servent au classement éditorial.

Pour chaque vidéo ou audio, renseigner un titre et une description en français et en anglais, la langue parlée et la durée en secondes. Fournir une transcription dans chaque langue publiée. La transcription distingue les intervenants avec `speaker`, les sons nécessaires à la compréhension avec `sound`, et peut indiquer `at` en secondes. Décrire les actions, textes à l’écran et autres informations visuelles dans `visualDescription`. Pour une vidéo, ajouter une version audiodécrite ou une piste audio séparée dans `audioDescription` lorsque l’image porte une information que la bande sonore ne transmet pas.

Les sous-titres et sous-titres pour sourds et malentendants sont des fichiers WebVTT référencés par `tracks`. Renseigner une piste par langue disponible, avec `kind: 'captions'` si la piste décrit aussi les sons significatifs. Identifier les intervenants dans les répliques ; par exemple :

```vtt
WEBVTT

00:00:01.000 --> 00:00:03.500
<v Laure>Nous commençons l'expérience.</v>

00:00:03.500 --> 00:00:05.000
[Une porte se ferme.]
```

Publier les fichiers `.vtt` avec un type MIME `text/vtt`. Vérifier que les repères temporels suivent effectivement la parole et les sons du média. Ne pas renseigner une piste vide ou automatique non relue. Les pistes WebVTT sont attachées aux vidéos avec `<track>` ; pour un enregistrement audio, la transcription HTML reste disponible sur la page.

`MediaFigure` affiche la transcription dans un élément `<details>` avec une liste ordonnée de passages, puis les descriptions visuelles et les versions audiodécrites disponibles. Les lecteurs natifs gardent les commandes clavier et tactiles du navigateur. Les médias actuels ne contiennent encore aucun enregistrement publié ; ce document définit le contrat à suivre lors de leur ajout.
