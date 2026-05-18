export type Team = {
  id: string;
  name: string;
  score: number;
};

export type GameSettings = {
  roundTime: number;
  skipPenalty: boolean;
  targetScore: number;
};

export type GamePhase = "idle" | "playing" | "paused" | "finished";
