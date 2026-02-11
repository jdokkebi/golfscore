
export interface GolfScore {
  date: string;
  course: string;
  score: number;
  putts: number;
  fairwaysHit: number;
  notes: string;
}

export enum Screen {
  HOME = 'HOME',
  SCORE = 'SCORE',
  STATS = 'STATS',
  PROFILE = 'PROFILE'
}

export interface StatsData {
  date: string;
  score: number;
}
