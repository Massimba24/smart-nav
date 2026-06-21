import firebase from "@react-native-firebase/app";
import "@react-native-firebase/auth";
import "@react-native-firebase/firestore";

// Firebase is automatically initialized from google-services.json (Android)
// or GoogleService-Info.plist (iOS)

// Get Firebase Auth instance
export const auth = firebase.auth();

// Get Firebase Firestore instance
export const db = firebase.firestore();

export default firebase;
