# Expo Router Configuration for Admin Panel

This document explains how to set up the router for the admin screens in your Expo app.

## Router Structure

Your app should have the following folder structure for routing:

```
app/
├── _layout.tsx          # Root layout
├── (tabs)/
│   ├── _layout.tsx      # Tabs layout
│   ├── index.tsx        # Home tab
│   ├── home.tsx         # Campus map
│   └── ...
├── admin/
│   ├── _layout.tsx      # Admin layout (NEW)
│   ├── login.tsx        # Admin login screen (rename from AdminLogin.tsx)
│   ├── manage-buildings.tsx  # Manage buildings (rename from ManageBuildings.tsx)
│   ├── add-building.tsx      # Add building (rename from AddBuilding.tsx)
│   └── [id]/
│       └── edit-building.tsx # Edit building (rename from EditBuilding.tsx)
```

## File Setup Instructions

### 1. Rename Admin Files

Move and rename the admin screen files:

- `src/admin/AdminLogin.tsx` → `app/admin/login.tsx`
- `src/admin/ManageBuildings.tsx` → `app/admin/manage-buildings.tsx`
- `src/admin/AddBuilding.tsx` → `app/admin/add-building.tsx`
- `src/admin/EditBuilding.tsx` → `app/admin/[id]/edit-building.tsx`

### 2. Create Admin Layout File

Create `app/admin/_layout.tsx`:

```typescript
import { Stack } from "expo-router";
import { useEffect } from "react";
import { useRouter } from "expo-router";
import { getCurrentUser, subscribeToAuthChanges } from "../../src/services/authService";

export default function AdminLayout() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is authenticated
    const unsubscribe = subscribeToAuthChanges((user) => {
      if (!user) {
        router.replace("/admin/login");
      }
    });

    return unsubscribe;
  }, []);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="login" />
      <Stack.Screen name="manage-buildings" />
      <Stack.Screen name="add-building" />
      <Stack.Screen name="[id]/edit-building" />
    </Stack>
  );
}
```

### 3. Create Edit Building Folder Layout

Create `app/admin/[id]/_layout.tsx`:

```typescript
import { Stack } from "expo-router";

export default function EditBuildingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="edit-building" />
    </Stack>
  );
}
```

### 4. Update Root Layout

If using tabs, update `app/(tabs)/_layout.tsx` to include a link to admin:

```typescript
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        // ... your tab options
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="home" options={{ title: "Map" }} />
      {/* Add admin link */}
      <Tabs.Screen 
        name="admin-link" 
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate("admin/login");
          },
        })}
        options={{ title: "Admin" }} 
      />
    </Tabs>
  );
}
```

## Routing Examples

### Navigate to Admin Login
```typescript
router.push("/admin/login");
```

### Navigate to Manage Buildings (after login)
```typescript
router.replace("/admin/manage-buildings");
```

### Navigate to Add Building
```typescript
router.push("/admin/add-building");
```

### Navigate to Edit Building
```typescript
router.push(`/admin/${buildingId}/edit-building`);
```

### Logout and Return to Login
```typescript
await adminLogout();
router.replace("/admin/login");
```

## Deep Linking

You can also use deep links to directly access admin screens:

```typescript
// From anywhere in your app
import * as Linking from "expo-linking";

// Open admin login
Linking.openURL("campus-navigator://admin/login");

// Open specific building edit
Linking.openURL("campus-navigator://admin/${buildingId}/edit-building");
```

## Authentication Guard

To protect admin routes, the admin layout already checks authentication. However, you can add extra protection by creating a custom hook:

```typescript
// src/hooks/useAdminAuth.ts
import { useEffect } from "react";
import { useRouter } from "expo-router";
import { getCurrentUser } from "../services/authService";
import { Alert } from "react-native";

export function useAdminAuth() {
  const router = useRouter();

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      Alert.alert("Access Denied", "Please login to access admin panel");
      router.replace("/admin/login");
    }
  }, []);

  return getCurrentUser();
}
```

Then use in your screens:

```typescript
import { useAdminAuth } from "../../hooks/useAdminAuth";

export default function ManageBuildingsScreen() {
  const user = useAdminAuth(); // Will redirect if not authenticated

  // ... rest of component
}
```

## Route Priority

With Expo Router, routes are matched in this priority:

1. **Static routes** - `/admin/login`, `/admin/add-building`
2. **Dynamic routes** - `/admin/[id]/edit-building`
3. **Catch-all routes** - `[...missing]` (optional)

## Testing Routes

To test your routes:

1. **Test Admin Login**
   ```bash
   # In your app, navigate to admin
   # Should show login screen
   ```

2. **Test Navigation Flow**
   - Login → Should navigate to manage-buildings
   - Click Add → Should navigate to add-building
   - Submit → Should navigate back to manage-buildings
   - Click Edit → Should navigate to edit-building with [id]

3. **Test Authentication Guard**
   - Try accessing `/admin/manage-buildings` directly without logging in
   - Should redirect to `/admin/login`

## Common Issues

### "Cannot find module" error

**Solution:** Make sure files are in the correct location:
```
app/admin/login.tsx (not src/admin/AdminLogin.tsx)
app/admin/manage-buildings.tsx
app/admin/add-building.tsx
app/admin/[id]/edit-building.tsx
```

### Routes not showing up

**Solution:** 
1. Clear Expo cache: `expo start --clear`
2. Restart the development server
3. Check for typos in file names (should be kebab-case)

### Screen not rendering

**Solution:**
1. Check if layout file exists (`_layout.tsx`)
2. Verify `headerShown: false` in Stack options
3. Check console for TypeScript errors

### Authentication not working

**Solution:**
1. Verify `subscribeToAuthChanges` is called in admin layout
2. Check if `authService.ts` is properly exported
3. Ensure Firebase is initialized in `firebase.ts`

## Production Considerations

For production, consider:

1. **Role-based access control** - Store admin roles in Firestore
2. **Session management** - Add timeout for inactive sessions
3. **Audit logging** - Log all admin actions
4. **Two-factor authentication** - Add 2FA for extra security
5. **Rate limiting** - Limit API calls to prevent abuse

Example 2FA setup:
```typescript
// In authService.ts
export const enableTwoFactorAuth = async (user: User) => {
  // Implementation for 2FA
};
```

## Resources

- [Expo Router Docs](https://expo.github.io/router/)
- [Dynamic Routes](https://expo.github.io/router/dynamic-routes/)
- [Layouts](https://expo.github.io/router/layouts/)
- [Authentication Pattern](https://expo.github.io/router/authentication/)
