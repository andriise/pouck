import { View, Text, StyleSheet } from "react-native";
import { Team } from "../../types/game";
import { colors } from "../../theme/colors";

type Props = {
  teams: Team[];
  currentTeamIndex: number;
};

export default function ScoreBoard({ teams, currentTeamIndex }: Props) {
  return (
    <View style={styles.container}>
      {teams.map((team, index) => {
        const isActive = index === currentTeamIndex;

        return (
          <View
            key={team.id}
            style={[styles.teamBox, isActive && styles.activeTeam]}
          >
            <Text style={styles.teamName}>{team.name}</Text>
            <Text style={styles.teamScore}>{team.score}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  teamBox: {
    flex: 1,
    backgroundColor: colors.surfaceLight,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  activeTeam: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  teamName: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 8,
  },
  teamScore: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "800",
  },
});
