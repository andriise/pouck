import { create } from "zustand";
import {
  DEFAULT_ROUND_TIME,
  DEFAULT_SKIP_PENALTY,
  DEFAULT_TARGET_SCORE,
} from "../constants/game";
import { categories } from "../data/categories";
import { words as initialWords } from "../data/words";
import {
  clearSavedGameFromStorage,
  SavedGameData,
  saveGameToStorage,
} from "../storage/gameStorage";
import { GamePhase, GameSettings, Team } from "../types/game";
import { shuffleArray } from "../utils/shuffle";

type GameStore = {
  teams: Team[];
  currentTeamIndex: number;
  currentWordIndex: number;
  words: string[];
  selectedCategories: string[];
  roundTimeLeft: number;
  settings: GameSettings;
  phase: GamePhase;
  hasSavedGame: boolean;

  createGame: (
    teams: Team[],
    settings: GameSettings,
    selectedCategories: string[],
  ) => Promise<void>;
  hydrateGame: (data: SavedGameData) => void;
  saveGame: () => Promise<void>;
  setHasSavedGame: (value: boolean) => void;

  pauseGame: () => Promise<void>;
  resumeGame: () => Promise<void>;

  addPoint: () => void;
  skipWord: () => void;
  nextWord: () => void;
  nextTeam: () => void;
  setRoundTimeLeft: (time: number) => void;
  finishGame: () => Promise<void>;
  resetGame: () => Promise<void>;
  hasWinner: () => boolean;
};

export const useGameStore = create<GameStore>((set, get) => ({
  teams: [],
  currentTeamIndex: 0,
  currentWordIndex: 0,
  words: shuffleArray(initialWords),
  selectedCategories: [],
  roundTimeLeft: DEFAULT_ROUND_TIME,
  settings: {
    roundTime: DEFAULT_ROUND_TIME,
    skipPenalty: DEFAULT_SKIP_PENALTY,
    targetScore: DEFAULT_TARGET_SCORE,
  },
  phase: "idle",
  hasSavedGame: false,

  createGame: async (teams, settings, selectedCategories) => {
    const selectedWords = categories
      .filter((c) => selectedCategories.includes(c.id))
      .flatMap((c) => c.words);

    // fallback якщо нічого не вибрано
    if (selectedWords.length === 0) {
      const base = categories.find((c) => c.id === "base");
      if (base) selectedWords.push(...base.words);
    }

    const words = shuffleArray(selectedWords);

    set({
      teams,
      settings,
      currentTeamIndex: 0,
      currentWordIndex: 0,
      words,
      selectedCategories,
      roundTimeLeft: settings.roundTime,
      phase: "playing",
      hasSavedGame: true,
    });

    await get().saveGame();
  },

  hydrateGame: (data) =>
    set({
      teams: data.teams,
      currentTeamIndex: data.currentTeamIndex,
      currentWordIndex: data.currentWordIndex,
      words: data.words,
      roundTimeLeft: data.roundTimeLeft,
      settings: data.settings,
      phase: data.phase,
      hasSavedGame: true,
    }),

  saveGame: async () => {
    const state = get();

    const payload: SavedGameData = {
      teams: state.teams,
      currentTeamIndex: state.currentTeamIndex,
      currentWordIndex: state.currentWordIndex,
      words: state.words,
      roundTimeLeft: state.roundTimeLeft,
      settings: state.settings,
      phase: state.phase,
    };

    await saveGameToStorage(payload);
  },

  setHasSavedGame: (value) => set({ hasSavedGame: value }),

  pauseGame: async () => {
    set({ phase: "paused" });
    await get().saveGame();
  },

  resumeGame: async () => {
    set({ phase: "playing" });
    await get().saveGame();
  },

  addPoint: () => {
    set((state) => ({
      teams: state.teams.map((t, i) =>
        i === state.currentTeamIndex ? { ...t, score: t.score + 1 } : t,
      ),
    }));
  },

  skipWord: () => {
    const { teams, currentTeamIndex, settings } = get();
    const updatedTeams = [...teams];

    if (settings.skipPenalty) {
      updatedTeams[currentTeamIndex] = {
        ...updatedTeams[currentTeamIndex],
        score: Math.max(0, updatedTeams[currentTeamIndex].score - 1),
      };
    }

    set({ teams: updatedTeams });
    get().nextWord();
    void get().saveGame();
  },

  nextWord: () => {
    const { currentWordIndex, words } = get();

    if (currentWordIndex + 1 >= words.length) {
      set({
        words: shuffleArray(initialWords),
        currentWordIndex: 0,
      });
      void get().saveGame();
      return;
    }

    set({
      currentWordIndex: currentWordIndex + 1,
    });
  },

  nextTeam: () => {
    set((state) => ({
      currentTeamIndex: (state.currentTeamIndex + 1) % state.teams.length,
      roundTimeLeft: state.settings.roundTime,
      phase: "playing",
    }));
    void get().saveGame();
  },

  setRoundTimeLeft: (time) => {
    set({ roundTimeLeft: time });
    void get().saveGame();
  },

  finishGame: async () => {
    set({ phase: "finished", hasSavedGame: false });
    await clearSavedGameFromStorage();
  },

  resetGame: async () => {
    set({
      teams: [],
      currentTeamIndex: 0,
      currentWordIndex: 0,
      words: shuffleArray(initialWords),
      roundTimeLeft: DEFAULT_ROUND_TIME,
      settings: {
        roundTime: DEFAULT_ROUND_TIME,
        skipPenalty: DEFAULT_SKIP_PENALTY,
        targetScore: DEFAULT_TARGET_SCORE,
      },
      phase: "idle",
      hasSavedGame: false,
    });

    await clearSavedGameFromStorage();
  },

  hasWinner: () => {
    const { teams, settings } = get();
    return teams.some((team) => team.score >= settings.targetScore);
  },
}));
