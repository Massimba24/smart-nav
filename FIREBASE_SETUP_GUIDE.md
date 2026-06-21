# Firebase Backend Setup Guide - Campus Navigator Mobile App

This document explains how to set up Firebase for the Campus Navigator app and integrate it with your React Native Expo frontend.

---

## 📋 Table of Contents

1. [Firebase Project Setup](#firebase-project-setup)
2. [Database Structure](#database-structure)
3. [File Locations](#file-locations)
4. [Environment Configuration](#environment-configuration)
5. [Firebase Initialization](#firebase-initialization)
6. [Running the App](#running-the-app)
7. [Admin Features](#admin-features)
8. [API Reference](#api-reference)
9. [Troubleshooting](#troubleshooting)

---

## 🔥 Firebase Project Setup

### Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create project" or "Add project"
3. Enter project name: `campus-navigator`
4. Continue through the setup wizard
5. Select or create a Google Cloud project

### Step 2: Enable Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click **Create database**
3. Choose **Start in production mode** (we'll add security rules)
4. Select a location closest to your users
5. Click **Create**

### Step 3: Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click **Get started**
3. Go to **Sign-in method**
4. Enable **Email/Password** provider
5. Save

### Step 4: Get Your Firebase Config

1. In Firebase Console, go to **Project Settings** (⚙️ icon)
2. Scroll down to **Your apps** section
3. Click on the app (or create one if not exists)
4. Copy the config object:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

---

## 📁 Database Structure

### Collections to Create:

#### 1. **buildings**
```json
{
  "id": "auto-generated",
  "name": "Main Library",
  "description": "Campus Library",
  "latitude": -6.88610,
  "longitude": 39.15610,
  "category": "Library",
  "imageUrl": "https://example.com/library.jpg",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

#### 2. **campusBoundary**
```json
{
  "id": "auto-generated",
  "coordinates": [
    { "latitude": -6.88474310, "longitude": 39.1558910 },
    { "latitude": -6.8841370, "longitude": 39.1574983 },
    ...
  ],
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

#### 3. **pedestrianPaths**
```json
{
  "id": "auto-generated",
  "from": "building_id_1",
  "to": "building_id_2",
  "coordinates": [
    { "latitude": -6.88610, "longitude": 39.15610 },
    { "latitude": -6.88625, "longitude": 39.15590 },
    ...
  ],
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

---

## 📂 File Locations

```
src/
├── services/
│   ├── firebase.ts              # Firebase initialization
│   ├── authService.ts           # Authentication functions
│   ├── buildingService.ts       # Building CRUD operations
│   ├── boundaryService.ts       # Campus boundary operations
│   └── pathService.ts           # Pedestrian paths operations
│
├── admin/
│   ├── AdminLogin.tsx           # Admin login screen
│   ├── ManageBuildings.tsx      # View/manage buildings
│   ├── AddBuilding.tsx          # Add new building form
│   └── EditBuilding.tsx         # Edit building form
│
├── app/
│   ├── home.tsx                 # Main map screen (updated)
│   ├── index.tsx
│   ├── _layout.tsx
│   └── ...
│
└── data/
    └── campusLocations.ts       # (Can keep for reference)
```

---

## ⚙️ Environment Configuration

### Step 1: Update Firebase Config

1. Open `src/services/firebase.ts`
2. Replace the `firebaseConfig` object with your actual Firebase credentials:

```typescript
const firebaseConfig = {
  apiKey: "AIzaSyDxxxxx...",
  authDomain: "campus-navigator-xxxxx.firebaseapp.com",
  projectId: "campus-navigator-xxxxx",
  storageBucket: "campus-navigator-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890",
};
```

### Step 2: Add Security Rules

1. Go to Firebase Console > Firestore Database > Rules
2. Copy the content from `FIREBASE_SECURITY_RULES.txt`
3. Paste it into the Rules editor
4. Click **Publish**

---

## 🚀 Firebase Initialization

### File: `src/services/firebase.ts`

This file initializes Firebase and exports the necessary services:

```typescript
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = { /* your config */ };

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
```

### Services Overview

#### **buildingService.ts**
- `getBuildings()` - Fetch all buildings
- `getBuildingById(id)` - Get specific building
- `addBuilding(data)` - Create new building
- `updateBuilding(id, data)` - Update building
- `deleteBuilding(id)` - Delete building

#### **boundaryService.ts**
- `getCampusBoundary()` - Fetch campus boundary polygon
- `setCampusBoundary(coordinates)` - Create/update boundary

#### **pathService.ts**
- `getPedestrianPaths()` - Get all pedestrian paths
- `getPathBetweenBuildings(id1, id2)` - Get path between two buildings
- `addPedestrianPath(data)` - Create new path
- `updatePedestrianPath(id, data)` - Update path
- `deletePedestrianPath(id)` - Delete path

#### **authService.ts**
- `adminLogin(email, password)` - Sign in admin
- `createAdminAccount(email, password)` - Create admin account
- `adminLogout()` - Sign out
- `getCurrentUser()` - Get current authenticated user
- `subscribeToAuthChanges(callback)` - Listen to auth state

---

## 🎯 Running the App

### 1. Install Dependencies

```bash
npm install firebase
# or
yarn add firebase
```

### 2. Update Firebase Config

Edit `src/services/firebase.ts` with your Firebase credentials.

### 3. Run the App

```bash
npx expo start
```

### 4. Initial Setup

When you first run the app:
- The map will show a loading indicator
- It will fetch buildings from Firestore
- If Firestore is empty, the map will show default region

### 5. Add Sample Data

You can add data through:
- Firebase Console (manual entry)
- Admin panel (recommended)
- Direct API calls

---

## 👨‍💼 Admin Features

### Accessing Admin Panel

1. Create an admin account first through Firebase Console:
   - Go to Authentication > Users
   - Add Email/Password user
   - Note the email

2. Navigate to `/admin/login`
3. Enter admin credentials
4. Access management screens

### Admin Screens

#### **AdminLogin.tsx**
- Email/password authentication
- Error handling
- Redirects to ManageBuildings on success

#### **ManageBuildings.tsx**
- List all buildings
- Delete buildings
- Edit buildings
- Add new buildings
- Logout

#### **AddBuilding.tsx**
- Form to create new building
- Fields: name, description, category, latitude, longitude, imageUrl
- Validation

#### **EditBuilding.tsx**
- Pre-populated form with building data
- Edit all fields
- Save changes

---

## 📚 API Reference

### Building Service

```typescript
// Get all buildings
const buildings = await getBuildings();

// Get specific building
const building = await getBuildingById("building_id");

// Add building
const buildingId = await addBuilding({
  name: "Library",
  description: "Main Library",
  latitude: -6.88610,
  longitude: 39.15610,
  category: "Library",
  imageUrl: "https://example.com/image.jpg"
});

// Update building
await updateBuilding("building_id", {
  name: "Updated Name",
  latitude: -6.88620
});

// Delete building
await deleteBuilding("building_id");
```

### Boundary Service

```typescript
// Get campus boundary
const boundary = await getCampusBoundary();

// Set/update boundary
const boundaryId = await setCampusBoundary([
  { latitude: -6.88474310, longitude: 39.1558910 },
  { latitude: -6.8841370, longitude: 39.1574983 },
  // ... more coordinates
]);
```

### Path Service

```typescript
// Get all paths
const paths = await getPedestrianPaths();

// Get path between buildings
const path = await getPathBetweenBuildings("building_1", "building_2");

// Add new path
const pathId = await addPedestrianPath({
  from: "building_1",
  to: "building_2",
  coordinates: [
    { latitude: -6.88610, longitude: 39.15610 },
    // ... waypoints
  ]
});

// Update path
await updatePedestrianPath("path_id", {
  coordinates: [/* updated coords */]
});

// Delete path
await deletePedestrianPath("path_id");
```

### Auth Service

```typescript
// Login
const user = await adminLogin("admin@example.com", "password");

// Create admin account
const newAdmin = await createAdminAccount("newadmin@example.com", "password");

// Logout
await adminLogout();

// Get current user
const currentUser = getCurrentUser();

// Listen to auth changes
const unsubscribe = subscribeToAuthChanges((user) => {
  if (user) console.log("Logged in:", user.email);
  else console.log("Logged out");
});
```

---

## 🔐 Security & Best Practices

### Firebase Rules

The security rules are configured to:
- Allow **public read** access to buildings, boundary, and paths
- Require **authentication** and **admin** claim to create/update/delete

### Setting Admin Claims

To make a user an admin:

1. Firebase Console > Authentication > Users
2. Click on the user
3. Scroll to "Custom Claims" (if not visible, use Firebase CLI)
4. Add: `{"admin": true}`

Alternatively, use Firebase CLI:

```bash
firebase auth:set-custom-claims user@example.com --admin --claims admin=true
```

### Never Share Config

- Keep `firebaseConfig` values secret
- Never commit them to public repositories
- Use environment variables for production

---

## 🐛 Troubleshooting

### "Failed to load buildings"

**Solution:**
1. Check if Firestore is initialized in Firebase Console
2. Verify Firebase config in `src/services/firebase.ts`
3. Check security rules allow read access
4. Look at browser console for specific errors

### "Permission denied" error

**Solution:**
1. Check Firestore security rules
2. Ensure user is authenticated for write operations
3. Verify custom claims for admin operations

### Admin login not working

**Solution:**
1. Ensure Authentication is enabled in Firebase
2. Check if user exists in Authentication > Users
3. Verify email/password are correct
4. Check custom claims are set for admin

### Map not showing buildings

**Solution:**
1. Verify buildings collection has documents
2. Check if buildings have valid latitude/longitude
3. Ensure app fetches successfully (check console)
4. Fallback to default region will be used if error

### Slow data loading

**Solution:**
1. Add indexes to Firestore
2. Use pagination for large datasets
3. Consider caching data locally
4. Optimize query filters

---

## 📈 Scaling Considerations

### For Production:

1. **Enable Offline Persistence**
   ```typescript
   enableIndexedDbPersistence(db);
   ```

2. **Add Pagination**
   ```typescript
   const q = query(
     collection(db, "buildings"),
     limit(10),
     orderBy("createdAt", "desc")
   );
   ```

3. **Add Search Indexes**
   - Go to Firestore > Indexes
   - Create composite indexes for filtered queries

4. **Monitor Usage**
   - Firebase Console > Usage
   - Set up budget alerts

---

## 📞 Support

For issues or questions:
1. Check Firebase Documentation: https://firebase.google.com/docs
2. Review error logs in Firebase Console
3. Check React Native/Expo documentation
4. Consult Firebase community forums

---

## 🎉 Next Steps

1. ✅ Set up Firebase project
2. ✅ Add Firebase config
3. ✅ Create collections in Firestore
4. ✅ Add security rules
5. ✅ Create admin account
6. ✅ Add sample buildings and boundary
7. ✅ Test admin features
8. ✅ Deploy to production

Good luck with your Campus Navigator app! 🚀
