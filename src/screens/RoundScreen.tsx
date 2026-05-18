import { StyleSheet, Text, View } from "react-native";
import AppButton from "../components/common/AppButton";
import { useGameStore } from "../store/gameStore";
import Animated, { FadeIn } from "react-native-reanimated";

export default function RoundScreen({ navigation }: any) {
  const { teams, currentTeamIndex, nextTeam } = useGameStore();

  if (!teams.length) return null;

  const nextTeamIndex = (currentTeamIndex + 1) % teams.length;
  const upcomingTeam = teams[nextTeamIndex];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Наступний хід</Text>

      <Animated.Text entering={FadeIn.duration(400)} style={styles.team}>
        {upcomingTeam?.name}
      </Animated.Text>
      <Animated.Text
        entering={FadeIn.duration(400)}
        style={{ color: "#22c55e", fontSize: 18 }}
      >
        Готуйтесь 👀
      </Animated.Text>
      <Text style={styles.subtitle}>Передай телефон 👇</Text>

      <AppButton
        title="Почати"
        onPress={() => {
          nextTeam();
          navigation.replace("Game");
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "white",
    fontSize: 24,
    marginBottom: 20,
  },
  team: {
    color: "#6366f1",
    fontSize: 36,
    fontWeight: "900",
  },
  subtitle: {
    color: "#9ca3af",
    marginVertical: 20,
  },
});
