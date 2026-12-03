export const soilConfig = {
  y: 650,
  thickness: 26,
  particleCount: 210,
  particleSize: 1.8,
  driftSeconds: 11,
  driftAmplitude: 3,
  dispersionAmplitude: 68,
  dispersionMs: 760,
  recompositionMs: 850,
  squareX: 470,
  squareSize: 9,
  labelX: 488,
  labelY: 689,
} as const

export type SoilPhase = 'idle' | 'opening' | 'open' | 'closing'
