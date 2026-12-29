export interface Stats {
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  attack: number;
  speed: number;
}

export interface FloorData {
  name: string;
  enemies: { x: number; y: number }[];
}
