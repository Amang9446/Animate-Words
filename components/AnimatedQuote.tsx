import { useEffect, useState } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const AnimatedQuote = ({ quote }: { quote: string[] }) => {
  const [currentQuote, setCurrentQuote] = useState(quote[0]);
  const [quotePosition, setQuotePostion] = useState(0);
  const valueToAnimate: Animated.Value[] = [];
  const textArr = currentQuote.trim().split(" ");

  textArr.forEach((_, i) => {
    valueToAnimate[i] = new Animated.Value(0);
  });

  useEffect(() => {
    animate();
  }, [currentQuote]);

  const animate = (toValue = 1) => {
    const animation = textArr.map((_, index) => {
      return Animated.timing(valueToAnimate[index], {
        toValue,
        duration: 500,
        useNativeDriver: true,
      });
    });
    Animated.stagger(100, animation).start();
  };

  const handleNext = () => {
    if (quotePosition >= quote.length - 1) return;
    setQuotePostion((quotePosition) => quotePosition + 1);
    setCurrentQuote(quote[quotePosition + 1]);
  };

  const handlePrev = () => {
    if (quotePosition === 0) return;
    setQuotePostion((quotePosition) => quotePosition - 1);
    setCurrentQuote(quote[quotePosition - 1]);
  };

  return (
    <View style={styles.textContainer}>
      <View style={styles.textContainerInner}>
        {textArr.map((item, index) => {
          return (
            <Animated.Text
              key={index}
              style={[
                styles.text,
                {
                  opacity: valueToAnimate[index],
                  transform: [
                    {
                      translateY: valueToAnimate[index].interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, -5],
                      }),
                    },
                  ],
                },
              ]}
            >
              {item}
            </Animated.Text>
          );
        })}
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>Next </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handlePrev}>
          <Text style={styles.buttonText}>Previous</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AnimatedQuote;

const styles = StyleSheet.create({
  textContainer: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: 100,
  },
  textContainerInner: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    marginBottom: 40,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 20,
  },
  text: {
    fontSize: 28,
    fontFamily: "IBMPlexMono-Regular",
    color: "#ffffff",
    marginRight: 8,
    marginBottom: 4,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 25,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    alignItems: "center",
  },
  buttonText: {
    color: "#1a1a1a",
    fontSize: 16,
    fontFamily: "IBMPlexMono-Regular",
    fontWeight: "500",
    letterSpacing: 0.5,
  },
});
