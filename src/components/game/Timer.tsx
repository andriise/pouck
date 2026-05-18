import { Text, StyleSheet, View } from "react-native";
import { formatTime } from "../../utils/formatTime";
import { colors } from "../../theme/colors";

type Props = {
  time: number;
};

export default function Timer({ time }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Час</Text>
      <Text style={styles.timer}>{formatTime(time)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 20,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 6,
  },
  timer: {
    color: colors.text,
    fontSize: 42,
    fontWeight: "900",
  },
});
