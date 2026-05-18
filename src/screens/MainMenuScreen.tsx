import { StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import AppScreen from "../components/common/AppScreen";
import AppButton from "../components/common/AppButton";
import { RootStackParamList } from "../navigation/types";
import { colors } from "../theme/colors";
import { useGameStore } from "../store/gameStore";

type Props = NativeStackScreenProps<RootStackParamList, "MainMenu">;

export default function MainMenuScreen({ navigation }: Props) {
  const hasSavedGame = useGameStore((state) => state.hasSavedGame);

  return (
    <AppScreen>
      <View style={styles.container}>
        <View>
          <Text style={styles.logo}>Pouck</Text>
          <Text style={styles.subtitle}>Пояснюй. Відгадуй. Перемагай.</Text>
        </View>

        <View style={styles.buttons}>
          <AppButton
            title="🎮 Грати"
            onPress={() => navigation.navigate("NewGame")}
          />
          <AppButton
            title={hasSavedGame ? "▶️ Продовжити" : "⏸️ Немає гри"}
            onPress={() => {
              if (hasSavedGame) {
                navigation.navigate("Game");
              }
            }}
            variant="secondary"
            disabled={!hasSavedGame}
          />
          <AppButton
            title="⚙️ Налаштування (скоро)"
            onPress={() => {}}
            variant="secondary"
          />
        </View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    paddingVertical: 20,
  },
  logo: {
    color: colors.text,
    fontSize: 54,
    fontWeight: "900",
    textAlign: "center",
    // marginTop: 80,
    letterSpacing: 1.5,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 16,
    textAlign: "center",
    marginTop: 12,
  },
  buttons: {
    marginBottom: 20,
  },
});
