import { NavigationContainer } from "@react-navigation/native";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import AppNavigator from "./src/navigation/AppNavigator";
import { getSavedGameFromStorage } from "./src/storage/gameStorage";
import { useGameStore } from "./src/store/gameStore";

export default function App() {
  const hydrateGame = useGameStore((state) => state.hydrateGame);
  const setHasSavedGame = useGameStore((state) => state.setHasSavedGame);

  useEffect(() => {
    const loadSavedGame = async () => {
      const savedGame = await getSavedGameFromStorage();

      if (
        savedGame &&
        (savedGame.phase === "playing" || savedGame.phase === "paused") &&
        savedGame.teams.length > 0
      ) {
        hydrateGame(savedGame);
        setHasSavedGame(true);
      } else {
        setHasSavedGame(false);
      }
    };

    loadSavedGame();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
