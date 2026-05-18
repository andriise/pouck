import AsyncStorage from "@react-native-async-storage/async-storage";
import { GameSettings, GamePhase, Team } from "../types/game";

export const GAME_STORAGE_KEY = "alias_saved_game";

export type SavedGameData = {
  teams: Team[];
  currentTeamIndex: number;
  currentWordIndex: number;
  words: string[];
  roundTimeLeft: number;
  settings: GameSettings;
  phase: GamePhase;
};

export const saveGameToStorage = async (data: SavedGameData) => {
  try {
    await AsyncStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.log("Помилка збереження гри:", error);
  }
};

export const getSavedGameFromStorage =
  async (): Promise<SavedGameData | null> => {
    try {
      const raw = await AsyncStorage.getItem(GAME_STORAGE_KEY);

      if (!raw) return null;

      return JSON.parse(raw);
    } catch (error) {
      console.log("Помилка читання гри:", error);
      return null;
    }
  };

export const clearSavedGameFromStorage = async () => {
  try {
    await AsyncStorage.removeItem(GAME_STORAGE_KEY);
  } catch (error) {
    console.log("Помилка очищення гри:", error);
  }
};
