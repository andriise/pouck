import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../theme/colors";

type Props = {
  visible: boolean;
  onResume: () => void;
  onRestart: () => void;
  onExit: () => void;
};

export default function PauseModal({
  visible,
  onResume,
  onRestart,
  onExit,
}: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>Гру поставлено на паузу</Text>
          <Text style={styles.subtitle}>Що хочеш зробити далі?</Text>

          <Pressable style={[styles.button, styles.primary]} onPress={onResume}>
            <Text style={styles.buttonText}>▶ Продовжити</Text>
          </Pressable>

          <Pressable
            style={[styles.button, styles.secondary]}
            onPress={onRestart}
          >
            <Text style={styles.buttonText}>🔄 Почати заново</Text>
          </Pressable>

          <Pressable style={[styles.button, styles.danger]} onPress={onExit}>
            <Text style={styles.buttonText}>🏠 Вийти в меню</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 15,
    textAlign: "center",
    marginBottom: 24,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 12,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.surfaceLight,
    borderWidth: 1,
    borderColor: colors.border,
  },
  danger: {
    backgroundColor: colors.danger,
  },
  buttonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
});
