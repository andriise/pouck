import { useState } from "react";
import { Dimensions, StyleSheet, Text } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const { height } = Dimensions.get("window");

type Props = {
  word: string;
  onSwipeUp: () => void;
  onSwipeDown: () => void;
};

export default function SwipeCard({ word, onSwipeUp, onSwipeDown }: Props) {
  const translateY = useSharedValue(0);
  const [labelColor, setLabelColor] = useState("#22c55e");
  const [label, setLabel] = useState("");
  const overlayOpacity = useSharedValue(0);

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value,
  }));

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      translateY.value = event.translationY;
    })
    .onEnd(() => {
      const y = translateY.value;

      if (y < -100) {
        runOnJS(setLabel)("+1");
        runOnJS(setLabelColor)("#22c55e");

        overlayOpacity.value = withTiming(1);
        translateY.value = withTiming(-height, { duration: 200 }, () => {
          runOnJS(onSwipeUp)();
          translateY.value = 0;
          overlayOpacity.value = 0;
        });

        return;
      }

      if (y > 100) {
        runOnJS(setLabel)("-1");
        runOnJS(setLabelColor)("#ef4444");

        overlayOpacity.value = withTiming(1);
        translateY.value = withTiming(height, { duration: 200 }, () => {
          runOnJS(onSwipeDown)();
          translateY.value = 0;
          overlayOpacity.value = 0;
        });

        return;
      }

      translateY.value = withTiming(0);
      overlayOpacity.value = withTiming(0);
    });

  const animatedStyle = useAnimatedStyle(() => {
    const rotate = interpolate(translateY.value, [-200, 0, 200], [-8, 0, 8]);

    return {
      transform: [{ translateY: translateY.value }, { rotate: `${rotate}deg` }],
    };
  });

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <Animated.View style={[styles.overlay, overlayStyle]}>
          <Text style={[styles.overlayText, { color: labelColor }]}>
            {label}
          </Text>
        </Animated.View>

        <Text style={styles.word}>{word}</Text>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: "#1f2937",
    borderRadius: 28,
    padding: 40,
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },

    elevation: 10,
  },
  word: {
    fontSize: 32,
    fontWeight: "900",
    color: "white",
    textAlign: "center",
  },
  overlay: {
    position: "absolute",
    top: 20,
    alignSelf: "center",
  },

  overlayText: {
    fontSize: 40,
    fontWeight: "900",
    color: "#22c55e",
  },
});
