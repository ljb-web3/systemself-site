export const animationConfig = {
  width: 720, height: 420, radius: 78, pointRadius: 4, strokeWidth: 1,
  deformationStep: .32, fragmentWidth: 6, fragmentHeight: 2,
  matrixSpacing: 17, matrixPoint: 3,
  childRadius: 30, pairRadius: 55, pairOffset: 144,
  systemSquareRadius: 36, systemInitialOffset: 168, systemFinalOffset: 58,
  systemContainerRadius: 126, systemContainerHeight: 132,
  dispersionSegmentsPerSide: 12, dispersionHold: .2,
  initialHold: 1.2, transformation: 6, finalHold: 2.4, reset: .8, fps: 30,
} as const

export const historicalScenes = {
  '1964-subsystem-01-birth': { scene: 'constitution', fr: 'État initial : un point isolé. Transformation : un contour se constitue autour de lui. État final : le point est entouré d’une entité distincte.', en: 'Initial state: an isolated point. Transformation: a boundary forms around it. Final state: the point is enclosed by a distinct entity.' },
  '1997-system-cancer-diagnosis': { scene: 'multiplication', fr: 'État initial : quelques entités dans un système délimité. Transformation : les entités se multiplient. État final : elles occupent davantage d’espace, tandis que le contour du système reste visible.', en: 'Initial state: a few entities inside a bounded system. Transformation: the entities multiply. Final state: they occupy more space while the system boundary remains visible.' },
  '1997-subsystem-02-birth': { scene: 'birth', fr: 'État initial : une petite entité se trouve dans une autre. Transformation : elle grandit puis en sort. État final : les deux entités sont distinctes et visibles.', en: 'Initial state: a smaller entity is inside another. Transformation: it grows and moves outside. Final state: both entities are distinct and visible.' },
  '2018-subsystem-02-ritual-possession': { scene: 'transformation', fr: 'État initial : une entité possède un contour stable. Transformation : une onde se propage du centre à la périphérie. État final : le contour est reconfiguré.', en: 'Initial state: an entity has a stable boundary. Transformation: a wave spreads from the centre to the periphery. Final state: the boundary is reconfigured.' },
  '2020-subsystem-02-hypnotherapy': { scene: 'oscillation', fr: 'État initial : deux entités ont des rythmes distincts. Transformation : les oscillations de la première atteignent la seconde. État final : le rythme et le contour de la seconde ont changé.', en: 'Initial state: two entities have distinct rhythms. Transformation: oscillations from the first reach the second. Final state: the second entity’s rhythm and boundary have changed.' },
  '2021-subsystem-02-psilocybin': { scene: 'dispersion', fr: 'État initial : une entité est contenue par un contour. Transformation : ce contour se fragmente et se disperse. État final : la matière reste perceptible sans contenant.', en: 'Initial state: an entity is enclosed by a boundary. Transformation: that boundary fragments and disperses. Final state: matter remains visible without a container.' },
  '2024-subsystem-01-stroke': { scene: 'interruption', fr: 'État initial : une entité se déplace avec fluidité. Transformation : son mouvement s’interrompt brusquement. État final : elle reste immobile.', en: 'Initial state: an entity moves fluidly. Transformation: its movement stops abruptly. Final state: it remains still.' },
  '2024-hypnotik-creation': { scene: 'creation', fr: 'État initial : une entité ne contient aucun point. Transformation : un point apparaît en son sein. État final : ce point se stabilise à l’intérieur de l’entité.', en: 'Initial state: an entity contains no point. Transformation: a point appears inside it. Final state: the point stabilises within the entity.' },
  '2026-hypnotik-closure': { scene: 'closure', fr: 'État initial : un point est visible dans une entité. Transformation : il diminue puis disparaît. État final : seul le contour de l’entité demeure.', en: 'Initial state: a point is visible inside an entity. Transformation: it shrinks and disappears. Final state: only the entity boundary remains.' },
  '2026-system-self-creation': { scene: 'network', fr: 'État initial : deux carrés identiques sont séparés. Transformation : ils se rapprochent et un rectangle commun se dessine. État final : les deux carrés restent distincts dans ce rectangle.', en: 'Initial state: two identical squares are separate. Transformation: they move closer and a shared rectangle forms. Final state: both squares remain distinct within that rectangle.' },
} as const

export type HistoricalScene = (typeof historicalScenes)[keyof typeof historicalScenes]['scene']
export const clamp = (n: number) => Math.min(1, Math.max(0, n))
export const ease = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t) }
// Quantised geometry also keeps initial SVG attributes stable across JS engines.
export const precision = (n: number) => Math.round(n * 1000) / 1000
