import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainMenuScreen from "../screens/MainMenuScreen";
import NewGameScreen from "../screens/NewGameScreen";
import GameScreen from "../screens/GameScreen";
import ResultScreen from "../screens/ResultScreen";
import { RootStackParamList } from "./types";
import RoundScreen from "../screens/RoundScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTitleAlign: "center",
      }}
    >
      <Stack.Screen
        name="MainMenu"
        component={MainMenuScreen}
        options={{ title: "Pouck" }}
      />
      <Stack.Screen
        name="NewGame"
        component={NewGameScreen}
        options={{ title: "Нова гра" }}
      />
      <Stack.Screen
        name="Game"
        component={GameScreen}
        options={{ title: "Гра" }}
      />
      <Stack.Screen
        name="Result"
        component={ResultScreen}
        options={{ title: "Результат" }}
      />
      <Stack.Screen name="Round" component={RoundScreen} />
    </Stack.Navigator>
  );
}
