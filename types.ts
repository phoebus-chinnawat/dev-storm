
export enum GamePhase {
  LOBBY = 'LOBBY',
  GENERATING_PHASE_1 = 'GENERATING_PHASE_1',
  PHASE_1 = 'PHASE_1',
  PRESENTING_1 = 'PRESENTING_1',
  GENERATING_PHASE_2 = 'GENERATING_PHASE_2',
  PHASE_2 = 'PHASE_2',
  PRESENTING_2 = 'PRESENTING_2',
  SUMMARY = 'SUMMARY'
}

export enum GameMode {
  SINGLE = 'SINGLE',
  TWO_TEAMS = 'TWO_TEAMS'
}

export enum Difficulty {
  EASY = 'EASY',
  NORMAL = 'NORMAL',
  HARD = 'HARD'
}

export interface SWOTItem {
  title: string;
  description: string;
}

export interface Scenario {
  title: string;
  category: string;
  difficulty: Difficulty;
  description: string;
  strengths: SWOTItem[];
  weaknesses: SWOTItem[];
  opportunities: SWOTItem[];
  targets: SWOTItem[];
  isAiGenerated?: boolean;
}

export interface Threat {
  title: string;
  description: string;
  impact: string;
  isAiGenerated?: boolean;
}

export interface GameState {
  teamA: string;
  teamB: string;
  gameMode: GameMode;
  difficulty: Difficulty;
  currentPhase: GamePhase;
  scenario: Scenario | null;
  threats: Threat[];
  timerSeconds: number;
  aiEnabled: boolean;
}
