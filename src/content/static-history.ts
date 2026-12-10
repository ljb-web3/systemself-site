import type { Localized } from './schema'

type StaticHistoryEvent = { date: string; copy: Localized<{ dateLabel: string; title: string; image: string; paragraphs: string[] }> }
// The brief's italic conceptual descriptions are retained for dynamic root consultations.
export const staticHistory: StaticHistoryEvent[] = [
  { date: '1964-04', copy: {
    fr: { dateLabel: 'Avril 1964', title: 'Naissance de l’entité originelle du système (Magalie Bellevue) — Trésorière', image: 'Une entité (mère), un point isolé, point de départ. Un contour se constitue autour de lui qui est le système relationnel dont il fait partie, que sa propre existence a engendré.', paragraphs: [] },
    en: { dateLabel: 'April 1964', title: 'Birth of the system’s original entity (Magalie Bellevue) — Treasurer', image: 'An entity (mother), an isolated point, a starting point. An outline forms around it: the relational system to which it belongs, brought into being by its own existence.', paragraphs: [] },
  } },
  { date: '1997-05', copy: {
    fr: { dateLabel: 'Mai 1997', title: 'Diagnostic du cancer du sein de Magalie Bellevue', image: 'Des entités (cellules cancéreuses) dans un système biologique délimité se sont mises à se multiplier de façon incontrôlée et anormale, causant le dérèglement de celui-ci.', paragraphs: ['Cette période a été vécue de l’intérieur par les deux entités alors que les délimitations entre ces deux systèmes n’étaient pas définies. Cet événement a continué d’impacter le système relationnel et a posé les fondations de celui-ci.'] },
    en: { dateLabel: 'May 1997', title: 'Magalie Bellevue’s breast cancer diagnosis', image: 'Entities (cancer cells) within a bounded biological system begin multiplying uncontrollably and abnormally, disrupting the system.', paragraphs: ['Both entities experienced this period from within, before the boundaries between their two systems were defined. The event continued to affect the relational system and laid its foundations.'] },
  } },
  { date: '1997-11', copy: {
    fr: { dateLabel: 'Novembre 1997', title: 'Naissance de l’entité : Laure Johanna Bellevue — Présidente', image: 'Une petite entité (fille) qui se trouve dans une autre entité (mère) grandit puis en sort. C’est alors que les deux entités deviennent distinctes.', paragraphs: [] },
    en: { dateLabel: 'November 1997', title: 'Birth of the entity: Laure Johanna Bellevue — President', image: 'A small entity (daughter) inside another entity (mother) grows and emerges. The two entities become distinct.', paragraphs: [] },
  } },
  { date: '2018-03', copy: {
    fr: { dateLabel: 'Mars 2018', title: 'Initiation au vaudou ; décès dans le système familial', image: 'Une entité possède une forme. Puis, une onde se propage du centre à la périphérie, ce qui reconfigure ses contours.', paragraphs: ['L’entité (mère) du système (mère-fille) a été transformée par le décès de sa mère et l’expérience d’une possession rituelle. Le récit de cette expérience a affecté à son tour l’autre entité (fille) du système, chez laquelle a émergé un intérêt pour les états modifiés de conscience. Une expérience vécue engendre la fin d’une relation tandis que l’autre devient, par sa transmission, un facteur d’évolution.'] },
    en: { dateLabel: 'March 2018', title: 'Vodou initiation; a death in the family system', image: 'An entity has a shape. A wave spreads from its centre to its periphery, reconfiguring its outline.', paragraphs: ['The mother entity in the mother-daughter system was transformed by her mother’s death and an experience of ritual possession. The account of this experience then affected the daughter entity, awakening an interest in altered states of consciousness. One experience brings a relationship to an end, while the other becomes a factor in evolution through its transmission.'] },
  } },
  { date: '2020-05', copy: {
    fr: { dateLabel: 'Mai 2020', title: 'Obtention du certificat de praticienne en hypnothérapie (Laure Johanna Bellevue)', image: 'Une entité transmet un signal atteignant la seconde qui, en le recevant, altère sa forme, son contour.', paragraphs: ['Cette date marque le début de l’activité d’hypnothérapeute de l’entité fille. Un nouveau système relationnel professionnel émerge, au sein duquel elle évolue en tant que praticienne.'] },
    en: { dateLabel: 'May 2020', title: 'Hypnotherapy practitioner certification (Laure Johanna Bellevue)', image: 'One entity transmits a signal to the other, which changes its shape and outline upon receiving it.', paragraphs: ['This marks the beginning of the daughter entity’s hypnotherapy practice. A new professional relational system emerges, within which she works as a practitioner.'] },
  } },
  { date: '2021-08', copy: {
    fr: { dateLabel: 'Août 2021', title: 'Première prise de psilocybine encadrée (Laure Johanna Bellevue)', image: 'Une entité (fille) est définie par des contours avant que sa forme ne se fragmente, se disperse… et se reconfigure (ou pas ?)', paragraphs: ['L’exploration d’un état modifié de conscience par l’introduction d’un agent psychédélique a perturbé temporairement ses modalités de perception et surtout transformé durablement son organisation interne.'] },
    en: { dateLabel: 'August 2021', title: 'First supervised psilocybin experience (Laure Johanna Bellevue)', image: 'An entity (daughter) has defined outlines before its shape fragments, disperses… and reconfigures (or does it?).', paragraphs: ['Exploring an altered state of consciousness through a psychedelic agent temporarily disrupted its modes of perception and, above all, durably transformed its internal organisation.'] },
  } },
  { date: '2024-01', copy: {
    fr: { dateLabel: 'Janvier 2024', title: 'Accident vasculaire cérébral (Magalie Bellevue)', image: 'Une entité (mère) se déplace avec fluidité et rapidité avant que son mouvement ne s’interrompe brutalement. Puis, c’est l’immobilité totale.', paragraphs: ['Cet événement a fragilisé l’entité mère, altéré sa capacité à se mouvoir et à communiquer. Il a également impacté le système mère-fille, qui s’est reconfiguré alors que l’entité fille a dû prendre soin de l’entité mère. La relation mère-fille s’est à nouveau transformée. Une nouvelle forme de communication a dû être créée.'] },
    en: { dateLabel: 'January 2024', title: 'Stroke (Magalie Bellevue)', image: 'An entity (mother) moves fluidly and quickly before its movement suddenly stops. Then comes complete immobility.', paragraphs: ['The event weakened the mother entity and affected her ability to move and communicate. It also reconfigured the mother-daughter system as the daughter took care of the mother. Their relationship transformed once again. A new form of communication had to be created.'] },
  } },
  { date: '2024-05', copy: {
    fr: { dateLabel: 'Mai 2024', title: 'Création de l’EURL HYPNOTIK COACHING (Laure Johanna Bellevue)', image: 'Un point apparaît dans une entité initialement vide.', paragraphs: ['L’entité fille est devenue gérante d’une EURL dans le but d’occuper un local à Paris. Le bail est signé à la suite de la création de l’entité administrative.'] },
    en: { dateLabel: 'May 2024', title: 'Creation of EURL HYPNOTIK COACHING (Laure Johanna Bellevue)', image: 'A point appears within an initially empty entity.', paragraphs: ['The daughter entity became the manager of a single-member limited liability company in order to occupy premises in Paris. The lease was signed following the creation of the administrative entity.'] },
  } },
  { date: '2026-01', copy: {
    fr: { dateLabel: 'Janvier 2026', title: 'Fermeture de l’EURL HYPNOTIK COACHING (Laure Johanna Bellevue)', image: 'Un point est visible dans une entité, diminue puis disparaît.', paragraphs: ['L’entité (fille) arrête son activité d’hypnothérapeute après six ans.'] },
    en: { dateLabel: 'January 2026', title: 'Closure of EURL HYPNOTIK COACHING (Laure Johanna Bellevue)', image: 'A point within an entity shrinks and disappears.', paragraphs: ['The daughter entity ends her hypnotherapy practice after six years.'] },
  } },
  { date: '2026-12', copy: {
    fr: { dateLabel: 'Décembre 2026', title: 'Création de SYSTEM SELF', image: 'Deux entités se rapprochent, un rectangle se dessine autour d’elles.', paragraphs: ['Le système (mère-fille) crée ensemble un autre système administratif dont elles font partie en devenant respectivement trésorière et présidente de l’association SYSTEM SELF.'] },
    en: { dateLabel: 'December 2026', title: 'Creation of SYSTEM SELF', image: 'Two entities move closer; a rectangle forms around them.', paragraphs: ['Together, the mother-daughter system creates another administrative system, becoming respectively treasurer and president of the SYSTEM SELF association.'] },
  } },
]
