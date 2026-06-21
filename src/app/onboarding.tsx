import { router } from "expo-router";
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OnboardingScreen() {
  const handleGetStarted = () => {
    router.replace("/home");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Top Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200",
          }}
          style={styles.image}
        />
      </View>

      {/* Bottom Content */}
      <View style={styles.bottomContainer}>

        {/* Title */}
        <Text style={styles.title}>
          Explore Your {"\n"}
          Campus Easily
        </Text>

        {/* Description */}
        <Text style={styles.description}>
          Navigate buildings, lecture halls, hostels, and important campus
          locations without getting lost.
        </Text>

        

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleGetStarted}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  imageContainer: {
    flex: 1.1,
  },

  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },

  bottomContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
    paddingTop: 25,
    paddingBottom: 30,
  },

  indicatorWrapper: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 25,
  },

  indicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#D1D5DB",
    marginHorizontal: 5,
  },

  activeIndicator: {
    width: 28,
    backgroundColor: "#166534",
  },

  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#111827",
    lineHeight: 42,
    textAlign: "center",
  },

  description: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 25,
    marginTop: 18,
    paddingHorizontal: 10,
  },

  featuresContainer: {
    marginTop: 30,
    gap: 15,
  },

  featureCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 18,
  },

  featureIcon: {
    fontSize: 24,
    marginRight: 14,
  },

  featureText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  button: {
    backgroundColor: "#166534",
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 35,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 5,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
});