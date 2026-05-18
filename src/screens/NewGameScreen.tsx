import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import AppButton from "../components/common/AppButton";
import AppCard from "../components/common/AppCard";
import AppInput from "../components/common/AppInput";
import AppScreen from "../components/common/AppScreen";
import SectionTitle from "../components/common/SectionTitle";
import { DEFAULT_TARGET_SCORE } from "../constants/game";
import { categories } from "../data/categories";
import { RootStackParamList } from "../navigation/types";
import { useGameStore } from "../store/gameStore";
import { colors } from "../theme/colors";

type Props = NativeStackScreenProps<RootStackParamList, "NewGame">;

export default function NewGameScreen({ navigation }: Props) {
  const { createGame } = useGameStore();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    "base",
  ]);
  const [teamCount, setTeamCount] = useState(2);
  const [teamNames, setTeamNames] = useState([
    "Команда 1",
    "Команда 2",
    "Команда 3",
    "Команда 4",
  ]);
  const [roundTime, setRoundTime] = useState("60");
  const [targetScore, setTargetScore] = useState(String(DEFAULT_TARGET_SCORE));
  const [skipPenalty, setSkipPenalty] = useState(true);

  const handleTeamNameChange = (index: number, value: string) => {
    const updated = [...teamNames];
    updated[index] = value;
    setTeamNames(updated);
  };

  const startGame = async () => {
    Keyboard.dismiss();

    const parsedTime = Math.max(10, Number(roundTime) || 60);
    const parsedTargetScore = Math.max(
      5,
      Number(targetScore) || DEFAULT_TARGET_SCORE,
    );

    const teams = Array.from({ length: teamCount }, (_, index) => ({
      id: String(index + 1),
      name: teamNames[index].trim() || `Команда ${index + 1}`,
      score: 0,
    }));

    await createGame(
      teams,
      {
        roundTime: parsedTime,
        skipPenalty,
        targetScore: parsedTargetScore,
      },
      selectedCategories,
    );

    navigation.replace("Game");
  };

  return (
    <AppScreen>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          keyboardDismissMode="on-drag"
        >
          <SectionTitle
            title="Нова гра"
            subtitle="Налаштуй матч під свою компанію"
          />

          <AppCard style={styles.card}>
            <Text style={styles.label}>Кількість команд</Text>

            <View style={styles.teamCountRow}>
              {[2, 3, 4].map((count) => {
                const active = teamCount === count;

                return (
                  <Pressable
                    key={count}
                    onPress={() => setTeamCount(count)}
                    style={[
                      styles.teamCountButton,
                      active && styles.teamCountButtonActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.teamCountText,
                        active && styles.teamCountTextActive,
                      ]}
                    >
                      {count}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.label}>Назви команд</Text>

            {Array.from({ length: teamCount }).map((_, index) => (
              <AppInput
                key={index}
                value={teamNames[index]}
                onChangeText={(value) => handleTeamNameChange(index, value)}
                placeholder={`Команда ${index + 1}`}
                returnKeyType="done"
                onSubmitEditing={Keyboard.dismiss}
              />
            ))}

            <Text style={styles.label}>Час раунду (секунди)</Text>
            <AppInput
              value={roundTime}
              onChangeText={setRoundTime}
              keyboardType="number-pad"
              maxLength={3}
              returnKeyType="done"
              onSubmitEditing={Keyboard.dismiss}
            />

            <Text style={styles.label}>Цільовий рахунок</Text>
            <AppInput
              value={targetScore}
              onChangeText={setTargetScore}
              keyboardType="number-pad"
              maxLength={3}
              returnKeyType="done"
              onSubmitEditing={Keyboard.dismiss}
            />

            <View style={styles.switchRow}>
              <View style={styles.switchTextWrap}>
                <Text style={styles.switchTitle}>Мінус бал за пропуск</Text>
                <Text style={styles.switchSubtitle}>
                  Якщо ввімкнено — за пропуск знімається 1 бал
                </Text>
              </View>

              <Switch value={skipPenalty} onValueChange={setSkipPenalty} />
            </View>
          </AppCard>
          <View style={{ marginVertical: 16 }}>
            <Text style={{ color: "white", marginBottom: 8 }}>Категорії:</Text>

            {categories.map((cat) => {
              const isSelected = selectedCategories.includes(cat.id);

              return (
                <AppButton
                  key={cat.id}
                  title={cat.title}
                  variant={isSelected ? "primary" : "secondary"}
                  onPress={() => {
                    setSelectedCategories((prev) =>
                      prev.includes(cat.id)
                        ? prev.filter((id) => id !== cat.id)
                        : [...prev, cat.id],
                    );
                  }}
                />
              );
            })}
          </View>
          <View style={styles.footer}>
            <AppButton title="🚀 Почати гру" onPress={startGame} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  card: {
    marginTop: 8,
  },
  label: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 10,
  },
  teamCountRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  teamCountButton: {
    flex: 1,
    backgroundColor: colors.input,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  teamCountButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  teamCountText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800",
  },
  teamCountTextActive: {
    color: "#fff",
  },
  switchRow: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  switchTextWrap: {
    flex: 1,
    paddingRight: 12,
  },
  switchTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 4,
  },
  switchSubtitle: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  footer: {
    marginTop: 20,
    paddingBottom: 40,
  },
});
