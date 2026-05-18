import { NativeStackScreenProps } from "@react-navigation/native-stack";
import * as Haptics from "expo-haptics";
import { useEffect, useRef } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import AppButton from "../components/common/AppButton";
import AppScreen from "../components/common/AppScreen";
import ScoreBoard from "../components/game/ScoreBoard";
import SwipeCard from "../components/game/SwipeCard";
import Timer from "../components/game/Timer";
import PauseModal from "../components/game/pauseModal";
import { RootStackParamList } from "../navigation/types";
import { useGameStore } from "../store/gameStore";
import { colors } from "../theme/colors";

type Props = NativeStackScreenProps<RootStackParamList, "Game">;

export default function GameScreen({ navigation }: Props) {
  const {
    teams,
    currentTeamIndex,
    currentWordIndex,
    words,
    roundTimeLeft,
    addPoint,
    skipWord,
    phase,
    pauseGame,
    resumeGame,
    resetGame,
    nextWord,
  } = useGameStore();

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentTeam = teams[currentTeamIndex];
  const currentWord = words[currentWordIndex];
  const nextCardScale = useSharedValue(0.95);
  const nextCardOpacity = useSharedValue(0.5);
  // const nextCardIndex = (currentWordIndex + 1)  % words.length;
  // const nextWord = words[nextCardIndex];

  useEffect(() => {
    if (!teams.length) {
      navigation.replace("MainMenu");
    }
  }, [navigation, teams.length]);

  useEffect(() => {
    void useGameStore.getState().saveGame();
  }, [teams, currentTeamIndex, currentWordIndex, roundTimeLeft, phase]);

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    if (phase !== "playing") return;

    intervalRef.current = setInterval(() => {
      const state = useGameStore.getState();
      const currentTime = state.roundTimeLeft;

      if (currentTime <= 1) {
        clearInterval(intervalRef.current!);

        if (state.hasWinner()) {
          void state.finishGame();
          navigation.replace("Result");
        } else {
          navigation.replace("Round");
        }
        state.setRoundTimeLeft(0);
        return;
      }

      state.setRoundTimeLeft(currentTime - 1);
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [currentTeamIndex, navigation, phase]);

  const animateNextCard = () => {
    nextCardScale.value = withTiming(1, { duration: 200 });
    nextCardOpacity.value = withTiming(1, { duration: 200 });

    nextCardScale.value = withTiming(0.95, { duration: 200 });
    nextCardOpacity.value = withTiming(0.5, { duration: 200 });
  };
  const nextCardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: nextCardScale.value }],
    opacity: nextCardOpacity.value,
  }));

  const handleCorrect = () => {
    animateNextCard();
    addPoint();
    nextWord();
  };

  const handleSkip = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    animateNextCard();
    skipWord();
  };

  const handlePause = async () => {
    await pauseGame();
  };

  const handleResume = async () => {
    await resumeGame();
  };

  const handleRestart = async () => {
    await resetGame();
    navigation.replace("NewGame");
  };

  const handleExit = async () => {
    navigation.replace("MainMenu");
  };

  return (
    <AppScreen>
      <View style={styles.topBar}>
        <View style={styles.header}>
          <Text style={styles.turnLabel}>Хід команди</Text>
          <Text style={styles.teamName}>{currentTeam?.name}</Text>
        </View>

        <AppButton title="⏸ Пауза" onPress={handlePause} variant="secondary" />
      </View>

      <ScoreBoard teams={teams} currentTeamIndex={currentTeamIndex} />
      <Timer time={roundTimeLeft} />
      {/* <View style={{ flex: 1, justifyContent: "center" }}> */}
      {/* наступна карточка */}
      <View style={styles.cardsContainer}>
        {/* BACK CARD */}
        <Animated.View style={[styles.backCard, nextCardStyle]}>
          <Text style={styles.fakeWord}>{words[currentWordIndex]}</Text>
        </Animated.View>

        {/* FRONT CARD */}
        <SwipeCard
          word={currentWord ?? ""}
          onSwipeUp={handleCorrect}
          onSwipeDown={handleSkip}
        />
      </View>
      {/* </View> */}

      <PauseModal
        visible={phase === "paused"}
        onResume={handleResume}
        onRestart={handleRestart}
        onExit={handleExit}
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  cardsContainer: {
    flex: 1,
    justifyContent: "center",
  },

  backCard: {
    position: "absolute",
    width: "100%",
    height: 220,
    borderRadius: 24,
  },

  fakeWord: {
    color: "transparent", // 🔥 ВАЖЛИВО
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
  },

  innerBackCard: {
    flex: 1,
    backgroundColor: "#111827",
    borderRadius: 24,
  },

  topBar: {
    marginBottom: 12,
  },
  header: {
    alignItems: "center",
    marginBottom: 12,
  },
  turnLabel: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 4,
  },
  teamName: {
    color: colors.text,
    fontSize: 30,
    fontWeight: "900",
  },
  actions: {
    paddingBottom: 8,
  },
});
