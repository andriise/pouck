import { StyleSheet, TextInput, TextInputProps } from "react-native";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";

export default function AppInput(props: TextInputProps) {
  return (
    <TextInput
      placeholderTextColor={colors.textSecondary}
      style={styles.input}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.input,
    color: colors.text,
    borderRadius: 18,
    paddingHorizontal: spacing.md,
    paddingVertical: 16,
    fontSize: 17,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
});
