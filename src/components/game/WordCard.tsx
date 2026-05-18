import { Text, View, StyleSheet } from "react-native";
import { colors } from "../../theme/colors";

type Props = {
  word: string;
};

export default function WordCard({ word }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.word}>{word}</Text>
      <Text style={styles.hint}>Поясни слово команді</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: "center",
    alignItems: "center",
    padding: 28,
    marginVertical: 18,
  },
  word: {
    color: colors.text,
    fontSize: 34,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 16,
  },
  hint: {
    color: colors.textSecondary,
    fontSize: 15,
    textAlign: "center",
  },
});
