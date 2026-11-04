// Todo lo editable del tier list está acá.

export const FPS = 30;
export const DURATION_SECONDS = 72;
export const VIDEO = 'video-base.mp4';

export type Tier = 'S' | 'A' | 'B' | 'C';

export const TIERS: {id: Tier; color: string}[] = [
  {id: 'S', color: '#FF7F7F'},
  {id: 'A', color: '#FFBF7F'},
  {id: 'B', color: '#FFDF7F'},
  {id: 'C', color: '#FFFF7F'},
];

// Posición y tamaño de la tabla (en píxeles del video 1080x1920).
export const BOARD = {
  x: 60,
  y: 1010,
  width: 960,
  rowHeight: 160,
  labelWidth: 160,
  gap: 4, // línea separadora entre filas
  thumbPadding: 8,
  appearAt: 0.2, // segundo en que entra la tabla
};

// Foto grande cuando se nombra el destino.
export const BIG = {
  width: 440,
  centerX: 540 + BOARD.labelWidth / 2, // centro del área negra
  centerY: BOARD.y + (BOARD.rowHeight * 4 + BOARD.gap * 3) / 2 - 20,
};

// Tamaño original de las fotos (404x433), para mantener la proporción.
export const IMAGE_RATIO = 404 / 433;

// nameAt: cuando lo nombra (aparece grande).
// tierAt: cuando dice el nivel (la foto vuela a su fila).
// Tiempos sacados de la transcripción del audio.
export const DESTINATIONS: {
  name: string;
  image: string;
  tier: Tier;
  nameAt: number;
  tierAt: number;
}[] = [
  {name: 'Punta Cana', image: 'destinos/punta-cana.png', tier: 'A', nameAt: 3.2, tierAt: 5.3},
  {name: 'Río de Janeiro', image: 'destinos/rio-de-janeiro.png', tier: 'A', nameAt: 14.1, tierAt: 16.2},
  {name: 'Ibiza', image: 'destinos/ibiza.png', tier: 'B', nameAt: 27.4, tierAt: 33.5},
  {name: 'Playa del Carmen y Cancún', image: 'destinos/playa-del-carmen.png', tier: 'S', nameAt: 43.1, tierAt: 45.3},
  {name: 'Pipa', image: 'destinos/pipa.png', tier: 'S', nameAt: 55.6, tierAt: 57.0},
];

// "Y en la C ninguno": la fila C hace un pulso en este segundo.
export const EMPTY_TIER_PULSE: {tier: Tier; at: number} = {tier: 'C', at: 68.1};

export const FLY_DURATION = 0.6; // segundos que tarda en volar a la fila
