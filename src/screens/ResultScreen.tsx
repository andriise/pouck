import { StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import AppScreen from "../components/common/AppScreen";
import AppButton from "../components/common/AppButton";
import AppCard from "../components/common/AppCard";
import SectionTitle from "../components/common/SectionTitle";
import { RootStackParamList } from "../navigation/types";
import { useGameStore } from "../store/gameStore";
import { colors } from "../theme/colors";

type Props = NativeStackScreenProps<RootStackParamList, "Result">;

export default function ResultScreen({ navigation }: Props) {
  const { teams, resetGame } = useGameStore();

  const sortedTeams = [...teams].sort((a, b) => b.score - a.score);
  const winner = sortedTeams[0];

  const handleNewGame = async () => {
    await resetGame();
    navigation.replace("MainMenu");
  };

  return (
    <AppScreen>
      <SectionTitle
        title="Результати гри"
        subtitle="Фінальний рахунок команд"
      />

      <AppCard style={styles.winnerCard}>
        <Text style={styles.winnerLabel}>🏆 Переможець</Text>
        <Text style={styles.winnerName}>{winner?.name || "—"}</Text>
        <Text style={styles.winnerScore}>{winner?.score ?? 0} балів</Text>
      </AppCard>

      <View style={styles.list}>
        {sortedTeams.map((team, index) => (
          <AppCard key={team.id} style={styles.teamCard}>
            <View style={styles.row}>
              <Text style={styles.place}>{index + 1}.</Text>
              <Text style={styles.teamName}>{team.name}</Text>
              <Text style={styles.score}>{team.score}</Text>
            </View>
          </AppCard>
        ))}
      </View>

      <View style={styles.footer}>
        <AppButton title="🔄 Нова гра" onPress={handleNewGame} />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  winnerCard: {
    marginTop: 8,
    marginBottom: 18,
    alignItems: "center",
  },
  winnerLabel: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 8,
  },
  winnerName: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "900",
    marginBottom: 8,
  },
  winnerScore: {
    color: colors.secondary,
    fontSize: 18,
    fontWeight: "700",
  },
  list: {
    gap: 12,
  },
  teamCard: {
    paddingVertical: 18,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  place: {
    color: colors.textSecondary,
    fontSize: 18,
    width: 28,
  },
  teamName: {
    flex: 1,
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
  },
  score: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "900",
  },
  footer: {
    marginTop: "auto",
    paddingTop: 24,
  },
});
