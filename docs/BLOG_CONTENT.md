# Articles du BLOG

Ajouter les articles dans `src/content/blog.ts`. Chaque entrée possède un `id` stable, un `slug` pour l'URL `/blog/[slug]`, un `status`, une date ISO `publicationDate`, les titres `titleFR` et `titleEN`, et les blocs `contentFR` et `contentEN`. Les champs `updatedDate`, `author`, `summary`, `media`, `references` et `links` complètent la page de lecture.

Seuls les articles avec `status: 'published'` apparaissent dans les deux vues et sont consultables par URL. `publishedArticles()` les classe par date décroissante. Les blocs de contenu acceptent les titres de niveau 2 ou 3, les paragraphes et les citations ; les médias utilisent le modèle accessible de `src/content/schema.ts`.

La date est affichée au format « mois année » selon la langue. Les deux modes utilisent le même `slug` et la même page d'article.
