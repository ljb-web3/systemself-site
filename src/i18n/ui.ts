import type { Language } from '@/content/schema'

export const ui = {
  fr: {
    static: 'STATIQUE', dynamic: 'DYNAMIQUE', white: 'BLANC', black: 'NOIR',
    treeCommunication: 'COMMUNICATION', treeConnection: 'CONNEXION', treeArt: 'ART', treeEmc: 'EMC', treeTechnology: 'IHM',
    back: 'Retour', backToTree: 'Retour', pending: 'Contenu à venir',
    selectMode: 'Choisir un mode de navigation',
    contactPending: 'Le formulaire de contact sera disponible après configuration.',
    timeline: 'CHRONOLOGIE', eventPending: 'Événement à documenter', datePending: 'Date à préciser.',
    textPending: 'Texte à venir.', experimentsPending: 'Les fiches d’expérimentation seront publiées ici.',
    related: 'Voir aussi', experiments: 'EXPÉRIMENTATIONS',
    status: 'STATUT', active: 'En cours / à venir', completed: 'Terminée', period: 'DATE / PÉRIODE',
    presentation: 'PRÉSENTATION', protocol: 'PROTOCOLE', results: 'RÉSULTATS ET OBSERVATIONS',
    associatedFields: 'CHAMPS ASSOCIÉS', media: 'IMAGES ET VIDÉOS', externalLinks: 'LIENS EXTERNES',
    articles: 'Articles', blogPending: 'Les articles seront publiés ici.', articlePending: 'Article à venir.',
  },
  en: {
    static: 'STATIC', dynamic: 'DYNAMIC', white: 'WHITE', black: 'BLACK',
    treeCommunication: 'COMMUNICATION', treeConnection: 'CONNECTION', treeArt: 'ART', treeEmc: 'ASC', treeTechnology: 'HMI',
    back: 'Back', backToTree: 'Back', pending: 'Content forthcoming',
    selectMode: 'Choose a navigation mode',
    contactPending: 'The contact form will be available after configuration.',
    timeline: 'TIMELINE', eventPending: 'Event to be documented', datePending: 'Date to be confirmed.',
    textPending: 'Text forthcoming.', experimentsPending: 'Experiment records will appear here.',
    related: 'Related pages', experiments: 'EXPERIMENTS',
    status: 'STATUS', active: 'Ongoing / upcoming', completed: 'Completed', period: 'DATE / PERIOD',
    presentation: 'PRESENTATION', protocol: 'PROTOCOL', results: 'RESULTS AND OBSERVATIONS',
    associatedFields: 'RELATED FIELDS', media: 'IMAGES AND VIDEOS', externalLinks: 'EXTERNAL LINKS',
    articles: 'Articles', blogPending: 'Articles will be published here.', articlePending: 'Article forthcoming.',
  },
} satisfies Record<Language, Record<string, string>>
