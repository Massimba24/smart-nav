import { router } from "expo-router";
import { useEffect } from "react";
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/onboarding");
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ImageBackground
      source={{
        uri: "assets/expo.icon/Assets/logo_no_bg.png"
      }}
      style={styles.background}
      imageStyle={styles.image}
    >
      <View style={styles.overlay}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require("../../assets/expo.icon/Assets/logo_no_bg.png")}
            style={styles.logoImage}
          />
        </View>

        {/* App Name */}
        <Text style={styles.title}>SMART</Text>
        <Text style={styles.subtitle}>NAVIGATOR</Text>

        {/* Tagline */}
        <Text style={styles.tagline}>
          Navigate. Explore. Discover.
        </Text>

        {/* Loader */}
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#22C55E" />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  image: {
    resizeMode: "cover",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 40, 20, 0.82)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  logoContainer: {
    width: 160,
    height: 160,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },

  logo: {
    fontSize: 70,
    color: "#fff",
  },

  logoImage: {
    width: 120,
    height: 120,
    resizeMode: "contain",
  },

  title: {
    fontSize: 42,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 3,
  },

  subtitle: {
    fontSize: 28,
    fontWeight: "600",
    color: "#E5E7EB",
    letterSpacing: 8,
    marginTop: 5,
  },

  tagline: {
    fontSize: 18,
    color: "#D1D5DB",
    marginTop: 25,
    letterSpacing: 1,
  },

  loaderContainer: {
    position: "absolute",
    bottom: 80,
    alignItems: "center",
  },

  loadingText: {
    color: "#fff",
    marginTop: 12,
    fontSize: 16,
  },
});