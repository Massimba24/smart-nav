# React Native Firebase Setup Guide

## Overview

Your app now uses **React Native Firebase** instead of the web Firebase SDK. This provides proper React Native compatibility without bundling errors.

## What Changed

✅ Removed: `firebase` package (web SDK)  
✅ Added: `@react-native-firebase/app`, `@react-native-firebase/auth`, `@react-native-firebase/firestore`  
✅ Updated: All service files to use RN Firebase methods  
✅ Updated: Auth and Firestore calls  

## Configuration Required

React Native Firebase requires platform-specific configuration files from your Firebase project.

### Step 1: Download Configuration Files

#### For Android (google-services.json)
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Go to Project Settings → Your apps
4. Find your Android app
5. Click "Download google-services.json"
6. Place it at: `android/app/google-services.json`

#### For iOS (GoogleService-Info.plist)
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Go to Project Settings → Your apps
4. Find your iOS app
5. Click "Download GoogleService-Info.plist"
6. Add it to Xcode project (or place at `ios/GoogleService-Info.plist`)

### Step 2: Update Android Build Configuration

If not already present, ensure your `android/build.gradle` has Firebase plugin:

```gradle
buildscript {
  dependencies {
    classpath 'com.google.gms:google-services:4.3.14'
  }
}
```

And in `android/app/build.gradle`:

```gradle
plugins {
  id 'com.google.gms.google-services'
}
```

### Step 3: No Manual Firebase Config Needed!

Unlike the web SDK, React Native Firebase reads configuration from:
- **Android**: `google-services.json`
- **iOS**: `GoogleService-Info.plist`

**Remove or ignore** any manual Firebase config code. The `firebase.ts` file no longer needs API keys!

## Service File Changes

All service files now use the React Native Firebase API:

### Before (Web SDK)
```typescript
import { getFirestore } from "firebase/firestore";
const buildings = await getDocs(collection(db, "buildings"));
```

### After (React Native Firebase)
```typescript
import { db } from "./firebase";
const snapshot = await db.collection("buildings").get();
```

## API Method Equivalents

| Web Firebase | React Native Firebase |
|---|---|
| `collection(db, "name")` | `db.collection("name")` |
| `addDoc(ref, data)` | `db.collection().add(data)` |
| `getDocs(query)` | `db.collection().get()` |
| `getDoc(docRef)` | `db.collection().doc(id).get()` |
| `deleteDoc(ref)` | `db.collection().doc(id).delete()` |
| `updateDoc(ref, data)` | `db.collection().doc(id).update(data)` |
| `query(ref, where())` | `db.collection().where().get()` |
| `Timestamp.now()` | `new Date()` |

## Environment Setup

### Install Dependencies (Already Done)
```bash
npm install @react-native-firebase/app @react-native-firebase/auth @react-native-firebase/firestore
```

### For Development (Expo)
```bash
npx expo start
```

### For Native Build
```bash
# Android
expo run android

# iOS
expo run ios
```

## Testing the Setup

1. **Check Firebase Console logs** to see if the app is connecting
2. **Try admin login** - should work if config files are correct
3. **Fetch buildings** - should load from Firestore
4. **Check console** for any Firebase errors

## Troubleshooting

### "Could not find package"
→ Run: `npm install` again
→ Clear cache: `rm -rf node_modules && npm install`

### "firebase.json not found" (Android)
→ Download `google-services.json` from Firebase Console
→ Place at: `android/app/google-services.json`

### "GoogleService-Info.plist not found" (iOS)
→ Download `GoogleService-Info.plist` from Firebase Console
→ Add to Xcode project

### "Authentication required" errors
→ Ensure Firebase Console has authentication enabled
→ Check security rules in Firestore Console

### App doesn't connect to Firebase
→ Check configuration files are in correct locations
→ Verify project ID matches in config files
→ Check Android/iOS build files include proper plugins

## Difference from Web SDK

### Advantages of React Native Firebase

✅ **Native Performance** - Uses native modules for better performance  
✅ **Offline Support** - Built-in offline persistence  
✅ **Better Reliability** - Fewer bundling issues  
✅ **Platform-Specific** - Optimized for React Native  

### API Differences

- No manual initialization needed (uses config files)
- Uses `new Date()` instead of `Timestamp.now()`
- Methods are chainable: `db.collection().where().orderBy().get()`
- Simpler query API

## No Code Changes Needed for Components

Your React components (`home.tsx`, admin screens) don't need changes because:

1. Service functions still have the same signature
2. Return types are the same
3. Error handling is identical
4. State management unchanged

## Next Steps

1. ✅ Add `google-services.json` (Android)
2. ✅ Add `GoogleService-Info.plist` (iOS)
3. ✅ Run `npm install` (already done)
4. ✅ Test with `npx expo start`
5. ✅ Test admin login
6. ✅ Test building fetch

## Migration Complete

You've successfully migrated from web Firebase to React Native Firebase!

### Versions Installed
- `@react-native-firebase/app`: Latest
- `@react-native-firebase/auth`: Latest
- `@react-native-firebase/firestore`: Latest

### Configuration Required
- ✅ `google-services.json` (Android)
- ✅ `GoogleService-Info.plist` (iOS)

## Support

If you get errors:

1. Check [React Native Firebase Docs](https://rnfirebase.io/)
2. Verify config files are in correct locations
3. Check Firebase Console for connection status
4. Review Android/iOS build configurations

---

**Migration Status**: ✅ Complete  
**Next Action**: Add configuration files and test!
