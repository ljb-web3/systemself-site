import type { EditorialCopy, Language, Localized } from './schema'

// Editorial source: systemself-site-statique.pdf. Kept separate from the dynamic tree.
export type StaticContentId = 'introduction' | 'history' | 'concept' | 'mission' | 'fields' | 'actions' | 'experiments' | 'descriptions' | 'ongoing' | 'hacking-connection'
export const staticGroups: { root: StaticContentId; children: StaticContentId[] }[] = [
  { root: 'introduction', children: [] },
  { root: 'concept', children: ['mission'] },
  { root: 'fields', children: ['actions'] },
  { root: 'experiments', children: ['ongoing', 'descriptions'] },
]
export const staticPaths: Record<StaticContentId, Localized<string>> = {
  introduction: { fr: '/introduction', en: '/introduction' },
  history: { fr: '/introduction/histoire', en: '/introduction/history' },
  concept: { fr: '/concept', en: '/concept' },
  mission: { fr: '/concept/mission', en: '/concept/mission' },
  fields: { fr: '/approches', en: '/approaches' },
  actions: { fr: '/approches/actions', en: '/approaches/actions' },
  experiments: { fr: '/experimentations', en: '/experiments' },
  descriptions: { fr: '/experimentations/terminees', en: '/experiments/completed' },
  ongoing: { fr: '/experimentations/en-cours', en: '/experiments/ongoing' },
  'hacking-connection': { fr: '/experimentations/en-cours/hacking-connection', en: '/experiments/ongoing/hacking-connection' },
}
export const staticHref = (id: StaticContentId, language: Language) => staticPaths[id][language]
export const staticContent: Record<StaticContentId, Localized<EditorialCopy>> = {
  introduction: {
    fr: { title: 'QUI DONC EST DERRIÈRE SYSTEM SELF ?', navigationLabel: 'Introduction', paragraphs: [
      "Le système est né et composé à sa création de deux entités, aussi différentes qu’elles sont similaires. Deux entités physiques qui autrefois n’en furent qu’une. Une seule entité physique qui, en se dédoublant de l’intérieur, a mis au monde une partie du système dont elles ont toutes deux fait partie pendant 29 ans (et neuf mois !).",
      "SYSTEM SELF n'aurait pu pourrait exister en tant qu’entité administrative sans ces deux systèmes. En tant qu’entité idéologique, SYSTEM SELF a progressivement émergé au fil d’expériences, de lectures qui ont muté en réflexions pour que SYSTEM SELF puisse exister en tant que projet. Et plus spécifiquement, SYSTEM SELF en tant que laboratoire d'expérimentation. SYSTEM SELF doit maintenant s’élargir afin de prospérer en tant qu’entité communautaire.",
      "Loin d’être un aboutissement ou une concrétisation, SYSTEM SELF est le début d'une exploration.",
      "L'histoire de SYSTEM SELF reste à écrire ensemble."
    ] },
    en: { title: 'WHO IS BEHIND SYSTEM SELF?', navigationLabel: 'Introduction', paragraphs: [
      'The system is made up of two entities, as different as they are similar. Two physical entities that were once one. A single physical entity that, by dividing from within, brought into the world a part of the system to which they have both belonged for 29 years (and nine months!).',
      'SYSTEM SELF could not exist as an administrative entity without these two systems. As an ideological entity, it gradually emerged through experiences and readings that turned into reflections, allowing SYSTEM SELF to become an initiative and a project. More specifically, SYSTEM SELF as experiments. It must now expand to flourish as a community and a collective.',
      'Far from an endpoint or a completed achievement, SYSTEM SELF is closer to a process already at work long before the association itself began to take shape.',
    ] },
  },
  history: { fr: { title: 'Chronologie du système', navigationLabel: 'Histoire' }, en: { title: 'Timeline of the system', navigationLabel: 'History' } },
  concept: {
    fr: { title: 'D’INDIVIDUS À RELATIONS', navigationLabel: 'Concept', paragraphs: [
      'SYSTEM SELF explore d’autres manières d’être en relation les un·e·s avec les autres, avec le monde, avec le vivant tout aussi bien que le non-vivant, nous qui sommes êtres humains, êtres hybrides, êtres cybernétiques, êtres-cyborgs.',
      'L’Homo sapiens, tel qu’il est pensé dans la tradition philosophique humaniste, est un être vivant à part par sa façon d’être au monde, par sa capacité à façonner celui-ci, à s’y nicher sans s’y fondre, faisant du monde plus que simple habitat, un terrain d’investigation et d’action.',
      'Le courant posthumaniste s’inscrit en rupture avec cette conception de l’être humain caractérisée avant tout par son exceptionnalité et sa supériorité. Une conception qui relégua d’abord ce qui fut « Autre » (non blanc, non homme) au rang de sous/non-humain.',
      'En réalité, si exceptionnalité il y a, celle-ci résiderait dans la singularité de sa manière de prendre part au vivant, c’est-à-dire jamais de façon figée. Les cellules qui le composent étant en perpétuelle mutation, l’être humain est un processus tirant avant tout son avantage de sa capacité à s’hybrider. Cette hybridation s’opère de l’intérieur et de l’extérieur, aussi bien à travers les pensées, idées, concepts qui le traversent que les dispositifs techniques qu’il développe, participant mutuellement au prolongement de ses capacités. L’être humain est ainsi constamment transformé au contact de ce qu’il produit, matériellement comme intellectuellement.',
      'C’est la cybernétique, en étudiant les relations plutôt que l’essence, qui a ébranlé la conception libérale du sujet, théorisant l’être humain comme un système organique, une membrane perméable à travers laquelle circule de l’information. S’inspirant de cette tradition théorique et d’autres qui y sont affiliées, SYSTEM SELF cherche à transcender la notion d’individu en ce qu’elle implique séparation plutôt qu’interconnexion et continuité.',
      'L’individu ne pourrait être extrait des relations dont il dépend pour exister et se penser en tant que tel. Car ce n’est pas l’individu qui fait la relation, mais la relation qui permet à un individu — identifié comme composite plutôt qu’unitaire — d’émerger.',
      'Le système est premier, le self en est une émergence.',
      'Et c’est parce que l’individu s’incarne de différentes façons selon le contexte qu’il peut être pensé en tant que (sous-)système. Cette entité, qui évolue au sein d’un système relationnel plus vaste, peut alors former autant de systèmes que sa capacité à entrer en liaison ET en opposition le lui permet.',
      'Lors des expériences créées par SYSTEM SELF, l’autre cesse d’être représentation, fonction. L’autre apparaît comme une entité reconnaissable dans sa totalité plutôt qu’à travers ses particularités. Plus que cela, comme une autre composante d’un tout dont nous faisons partie. L’autre cesse également d’être appréhendé à travers le prisme de son identité pour être reconnu dans sa présence irréductible dont nous faisons l’expérience à travers notre propre corporéité et affectivité.',
      'Les sensations, les émotions, les sentiments, le ressenti ont un rôle clé comme modalités de liaison entre deux êtres qui, sans se connaître, s’aimer ou s’apprécier, peuvent former un système, s’affecter mutuellement et transformer ainsi l’état du système qu’ils constituent ensemble.',
    ] },
    en: { title: 'FROM INDIVIDUALS TO RELATIONSHIPS', navigationLabel: 'Concept', paragraphs: [
      'SYSTEM SELF explores other ways of relating to one another, to the world, to living and non-living things, as human, hybrid, cybernetic beings and cyborgs.',
      '(There are so many alternative ways of coexisting with the living whole yet to invent.)',
      'In the humanist philosophical tradition, Homo sapiens is conceived as a living being set apart by its way of inhabiting and shaping the world, making a home within it without merging into it: the world becomes an extension of human will, a field of investigation and action rather than simply a habitat.',
      'Posthumanism breaks with this conception of humanity defined above all by exceptionalism and superiority. This conception first relegated those deemed “Other” (non-white, non-male) to the status of subhuman or non-human.',
      'If there is anything exceptional about humans, it may lie in their singular, ever-changing way of participating in life. With their cells constantly changing, humans are a process whose strength lies above all in the capacity to hybridise. This happens from within and without, through thoughts, ideas and concepts as well as technical devices, which together extend human capacities. Humans are constantly transformed by what they produce, materially and intellectually.',
      'By studying relationships rather than essence, cybernetics challenged the liberal conception of the subject, describing humans as organic systems: permeable membranes through which information circulates. Drawing on this and related theoretical traditions, SYSTEM SELF seeks to move beyond the notion of the individual insofar as it implies separation rather than interconnection and continuity.',
      'An individual cannot be extracted from the relationships on which their existence and self-understanding depend. It is not the individual who creates the relationship, but the relationship that allows an individual, understood as composite rather than unitary, to emerge.',
      'The system comes first; the self emerges from it.',
      'Because individuals take different forms according to context, they can be understood as (sub)systems. An entity within a larger relational system can form as many systems as its capacity for connection AND opposition allows.',
      'In experiences created by SYSTEM SELF, the other ceases to be a representation or a function. They become recognisable in their entirety rather than through particular traits: another component of a whole to which we belong. Beyond identity, the other is recognised in their irreducible presence, experienced through our own embodiment and affectivity.',
      'Sensations, emotions, feelings and felt experience play a key role in connecting two beings who, without knowing, loving or liking each other, can form a system, affect each other and transform the state of the system they constitute together.',
    ] },
  },
  mission: {
    fr: { title: 'PLUS DE COMMUNICATION, MOINSSu DE CONNEXION ?', navigationLabel: 'Mission', paragraphs: [
      'L’humanité fut autrefois un réseau de réseaux interconnectés mais hétéroclites et disparates. Un réseau composé de réseaux géographiques et culturels se considérant mutuellement comme terrains d’exploration, de domination et de conquête. Un immense réseau de réseaux sans langue commune. Si la punition divine de la tour de Babel a réellement eu lieu, elle n’a visiblement pas su entraver les Homo sapiens dans leur volonté d’échanger, de communiquer et de se relier entre réseaux toujours plus éloignés les uns des autres. À l’ère d’Internet et du « World Wide Web », l’humanité est aujourd’hui un réseau de milliards d’appareils reliés par le protocole IP, communiquant en langage binaire. Et s’il est évident que les usages technologiques ont multiplié par au moins mille les possibilités d’échange et de circulation de l’information, ce qui est de plus en plus l’objet de débats, de réflexions, de recherche, c’est la façon dont ils favorisent et empêchent la connexion.',
      'Alors que l’humanité n’a jamais été aussi connectée, de nombreuses statistiques laissent entrevoir qu’enchaînés au désir d’envoyer et de recevoir des chaînes de caractères, des réseaux formés sur les mêmes plateformes s’isolent davantage les uns des autres tandis que la solitude s’empare de plus en plus d’utilisateur·ices. Vivre ensemble, encore possible à l’ère des bulles algorithmiques ? Pas sûr du tout. Quant à se comprendre les uns les autres, cela n’a jamais semblé aussi opposé au fait de parler la même langue.',
      'SYSTEM SELF a pour mission de développer d’autres modalités de communication, d’explorer ce qui peut se transmettre et se comprendre au-delà du langage, des représentations et des identités sociales.',
      'SYSTEM SELF cherche à créer les conditions d’émergence de connexions qui ne reposent pas sur l’affinité ou la similitude, mais sur l’expérience sensible.',
      'SYSTEM SELF propose de multiplier et d’élargir les possibilités de liaison entre êtres humains en faisant de la relation un mode de connaissance et d’expansion de nos potentialités.',
    ] },
    en: { title: 'MORE COMMUNICATION, MORE CONNECTION?', navigationLabel: 'Mission', paragraphs: [
      'Humanity was once a network of interconnected yet disparate networks: geographical and cultural networks that saw each other as territories for exploration, domination and conquest. An immense network without a shared language. If the divine punishment of the Tower of Babel ever happened, it clearly failed to stop humans exchanging, communicating and connecting across increasingly distant networks. In the age of the Internet and the World Wide Web, humanity is now a network of billions of devices linked by the IP protocol, communicating in binary. While technology has multiplied the possibilities for exchanging and circulating information at least a thousandfold, the ways it enables and prevents connection increasingly prompt debate, reflection and research.',
      'Humanity has never been so connected, yet many statistics suggest that, bound to the desire to send and receive strings of characters, networks on the same platforms become increasingly isolated while more and more users experience loneliness. Is living together still possible in the age of algorithmic bubbles? Far from certain. Understanding one another has never seemed so at odds with speaking the same language.',
      'SYSTEM SELF’s mission is to develop other forms of communication and explore what can be transmitted and understood beyond language, representations and social identities.',
      'SYSTEM SELF seeks to create the conditions for connections based on sensory experience rather than affinity or similarity.',
      'SYSTEM SELF proposes to multiply and broaden the possibilities for human connection, making relationships a way of knowing and expanding our potential.',
    ] },
  },
  fields: {
    fr: { title: 'LES TERRITOIRES EXPLORATOIRES', navigationLabel: 'Approches', paragraphs: ['Entre ces trois façons de se sentir connecté·e toujours plus expansivement et toujours plus profondément en relation avec le monde, les connexions sont déjà toutes faites. Ces trois terrains sont le cadre d’expérimentation et de recherche principal.'] },
    en: { title: 'EXPLORATORY TERRITORIES', navigationLabel: 'Approaches', paragraphs: ['These three ways of feeling connected to the world, ever more expansively and deeply, are already interconnected. Being in relation to the world, and therefore simply being, is transformed a little more each day by our use of technology, our interaction with artworks and our fleeting journeys into the depths of our subconscious. These three territories form the principal framework for experimentation and research.'] },
  },
  actions: {
    fr: { title: 'LA RELATION COMME ACTION', navigationLabel: 'Actions', paragraphs: [
      'SYSTEM SELF conçoit et conduit des expérimentations visant à transcender nos façons de communiquer et d’entrer en relation.',
      'Protocoles de recherche, expériences sensorielles, installations artistiques sont autant de manières qui permettent à SYSTEM SELF d’explorer les conditions dans lesquelles des êtres humains peuvent faire système, indépendamment de leurs affinités, de leurs identités.',
      'SYSTEM SELF intervient à différentes échelles relationnelles, de l’intimité du couple à celle des organisations et des collectifs, en passant par la rencontre entre inconnus.',
      'Dans la sphère privée, SYSTEM SELF explore les possibilités de rendre les relations interpersonnelles beaucoup plus profondes. Dans la sphère publique, SYSTEM SELF cherche à créer des espaces de rencontre au sein desquels peuvent se former des systèmes relationnels et même (parfois) de véritables connexions.',
      'SYSTEM SELF initie et accepte un éventail de collaborations avec des associations, des institutions culturelles, des chercheurs, des artistes et des technologistes.',
    ] },
    en: { title: 'RELATIONSHIP AS ACTION', navigationLabel: 'Actions', paragraphs: [
      'SYSTEM SELF designs and conducts experiments that seek to transcend our ways of communicating and relating.',
      'Research protocols, sensory experiences and artistic installations allow SYSTEM SELF to explore the conditions in which human beings can form a system, independently of their affinities and identities.',
      'SYSTEM SELF works across relational scales, from the intimacy of couples to organisations and collectives, including encounters between strangers.',
      'In the private sphere, SYSTEM SELF explores how to deepen interpersonal relationships. In the public sphere, it seeks to create spaces for encounters where relational systems and sometimes real connections can form.',
      'SYSTEM SELF initiates and welcomes collaborations with associations, cultural institutions, researchers, artists and technologists.',
    ] },
  },
  experiments: { fr: { title: 'Liste non exhaustive', navigationLabel: 'Expérimentations' }, en: { title: 'A non-exhaustive list', navigationLabel: 'Experiments' } },
  descriptions: { fr: { title: 'Expérimentations terminées', navigationLabel: 'Terminées' }, en: { title: 'Completed experiments', navigationLabel: 'Completed' } },
  ongoing: {
    fr: { title: 'Expérimentations en cours', navigationLabel: 'En cours' },
    en: { title: 'Ongoing experiments', navigationLabel: 'Ongoing' },
  },
  'hacking-connection': {
    fr: { title: 'HACKING CONNECTION', navigationLabel: 'HACKING CONNECTION', paragraphs: [
      "HACKING CONNECTION propose une séance en binôme où les participant.e.s sont invité.e.s à faire l’expérience de l’autre, laisser leurs états (émotions, sensations, sentiments) être modifiés et leur relation être transformée.",
      'La séance est gratuite, privée, confidentielle et accessible sur réservation. Chaque séance s’inscrit dans une démarche expérimentale et non thérapeutique.\nIl est possible de participer seul ou à deux. Les personnes s’inscrivant seules seront, si possible, mises en relation avec un.e autre participant.e.',
    ] },
    en: { title: 'HACKING CONNECTION', navigationLabel: 'HACKING CONNECTION', paragraphs: [
      'HACKING CONNECTION offers a session in pairs, inviting participants to experience the other, allow their states (emotions, sensations, feelings) to change and their relationship to transform.',
      'Sessions are free, private, confidential and available by reservation.',
      'Each session is experimental and non-therapeutic.',
      'You can participate alone or as a pair. Where possible, people registering alone will be paired with another participant.',
    ] },
  },
}

export const staticApproaches: Localized<{ title: string; paragraphs: string[] }[]> = {
  fr: [
    { title: 'EMC', paragraphs: ['L’exploration des états de conscience modifiés définit l’activité de recherche de SYSTEM SELF. Ce n’est pas la réflexivité, la logique, la rationalité qui sont au premier plan mais bien la sensation, l’émotion, l’intuition, en bref l’expérience, exacerbées par l’état de transe comme modes alternatifs de savoir et de connaissance.'] },
    { title: 'ART', paragraphs: ['La démarche de SYSTEM SELF est enracinée dans un terreau théorique fertile qui alimente la recherche via la conception artistique. La théorie s’incarne dans des expériences esthétiques collectives où l’engagement perceptif est crucial et où la participation commune remplace l’observation et la contemplation.'] },
    { title: 'IHM', paragraphs: ['L’interaction humain-machine offre des paradigmes d’interaction entre êtres humains inaccessibles via une communication directe. SYSTEM SELF propose un usage alternatif des technologies qui aligne ces interfaces à de nouvelles pratiques relationnelles. Les systèmes d’information ont ainsi un rôle clé dans l’approfondissement de nos communications interpersonnelles.'] },
  ],
  en: [
    { title: 'ASC', paragraphs: ['Exploring altered states of consciousness defines SYSTEM SELF’s research. Rather than reflexivity, logic or rationality, sensation, emotion, intuition and experience take centre stage, heightened by trance as alternative ways of knowing.'] },
    { title: 'ART', paragraphs: ['SYSTEM SELF’s approach is rooted in fertile theoretical ground that feeds research through artistic creation. Theory takes shape in collective aesthetic experiences where perceptual engagement is crucial and shared participation replaces observation and contemplation.'] },
    { title: 'HMI', paragraphs: ['Human-machine interaction offers paradigms for human interaction inaccessible through direct communication. SYSTEM SELF proposes alternative uses of technology that align interfaces with new relational practices. Information systems play a key role in deepening interpersonal communication.'] },
  ],
}
export const staticApproachesConclusion: Localized<string> = {
  fr: 'Chaque expérimentation créée par SYSTEM SELF s’inscrit dans un cadre défini mais fluide, dans une tension entre imprévisibilité et contrôle, entre organisation et entropie. À l’image des systèmes vivants qui reposent sur des mécanismes de régulation et de rétroaction permettant à un système de se transformer au gré des interactions.',
  en: 'Each experiment created by SYSTEM SELF operates within a defined yet fluid framework, in tension between unpredictability and control, organisation and entropy. Like living systems, it relies on regulation and feedback that allow a system to transform through interactions.',
}

export const staticExperiments = [
  { id: '00', name: 'SYSTEM SELF.XYZ', year: 2026, href: 'https://systemself.xyz', copy: {
    fr: { format: 'Site internet, expérience relationnelle', audience: 'Privée, particuliers', paragraphs: [
      'SYSTEMSELF.XYZ invite des personnes anonymes à faire l’expérience d’une relation à travers une succession de protocoles interactifs alternatifs sans se voir ou se parler.',
      'L’interface numérique est envisagée comme un système permettant la réduction totale d’informations sensorielles émanant de signaux produits par l’autre, permettant de révéler ce qui peut apparaître et se développer dans la relation en l’absence de (re)connaissance de l’autre.',
      'L’expérimentation explore le potentiel de la technologie non seulement comme outil de communication, mais comme médiateur d’une expérience sensible et relationnelle.',
    ] },
    en: { format: 'Website, relational experience', audience: 'Private, individuals', paragraphs: [
      'SYSTEMSELF.XYZ invites anonymous participants to experience a relationship through a succession of alternative interactive protocols without seeing or speaking to each other.',
      'The digital interface is conceived as a system that completely eliminates sensory information conveyed by signals produced by the other person, revealing what can emerge and develop in a relationship without knowing or recognising the other.',
      'The experiment explores technology’s potential not only as a communication tool, but as a mediator of sensory and relational experience.',
    ] },
  } },
  { id: '01', name: 'SYSTEM SELF.ART', year: 2026, href: 'https://systemself.art', copy: {
    fr: { format: 'Site internet, œuvre artistique sociale interactive, performance', audience: 'Publique/privée, particuliers', paragraphs: [
      'EXPÉRIMENTATION 01 est composée de quatre interactions filmées. Des personnes appariées complètement au hasard ont été invitées à partager un moment de présence, sans échange verbal ni contact physique.',
      'Dans cette expérimentation, le spectateur, loin d’être simple observateur, devient à son tour participant en évaluant les personnes observées et la connexion qui semble ou non émerger. Ses réponses sont ensuite confrontées à celles des sujets filmés.',
      'Dissimulation progressive des informations identitaires, modification des conditions d’observation et multiplication des points de vue font de cette expérimentation artistique une expérience sociale ainsi qu’un objet alternatif de recherche en sciences sociales. Cette expérimentation révèle la faillibilité de notre compréhension des autres et de leurs relations, et surtout en quoi celle-ci est extrêmement conditionnée et biaisée.',
      'Le dispositif existe sous plusieurs formes : sous une forme complètement numérique, constamment ouverte à la participation, et sous la forme d’une série de questions posées de façon interactive à plusieurs personnes dans un espace physique.',
    ] },
    en: { format: 'Website, interactive social artwork, performance', audience: 'Public/private, individuals', paragraphs: [
      'EXPERIMENT 01 consists of four filmed interactions. Randomly paired people were invited to share a moment of presence without verbal exchange or physical contact.',
      'In this experiment, viewers, far from being mere observers, become participants themselves by assessing the people they observe and the connection that may or may not emerge. Their responses are then compared with those of the people filmed.',
      'The progressive concealment of identifying information, changes in observation conditions and multiplication of perspectives make this artistic experiment both a social experience and an alternative subject of social science research. It reveals the fallibility of our understanding of others and their relationships, and, above all, how deeply conditioned and biased that understanding is.',
      'The project exists in several forms: a fully digital version that is continually open to participation, and a series of questions presented interactively to several people in a shared physical space.',
    ] },
  } },
]
