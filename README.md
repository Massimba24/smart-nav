# Campus Navigator 🗺️

Campus Navigator is a React Native mobile app that helps users navigate campus buildings with interactive maps, directions, and real-time location tracking.

## Features

✨ **Campus Map** - Interactive map with building markers
🔍 **Building Search** - Find buildings by name or category
🧭 **Directions** - Visual routes between buildings
👤 **Admin Panel** - Manage campus data
📱 **Cross-Platform** - iOS and Android support

## Technology Stack

- **React Native** + Expo
- **TypeScript** - Full type safety
- **Expo Router** - File-based routing
- **React Native Maps** - Interactive mapping

## Quick Start

### Prerequisites
- Node.js 16+
- Expo CLI (`npm install -g expo-cli`)
- iOS/Android emulator or Expo Go app

### Installation & Running

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the app**
   ```bash
   npx expo start
   ```

3. **Open on device/emulator**
   - Android: Press `a`
   - iOS: Press `i`
   - Web: Press `w`
   - Or scan QR code with Expo Go app

## Project Structure

```
src/
├── app/              # Main app screens
├── admin/            # Admin management screens
├── services/         # Service layer
├── data/            # Local campus data
├── constants/       # Theme and configuration
├── components/      # Reusable components
└── hooks/           # Custom React hooks
```

## Services

### buildingService.ts
- `getBuildings()` - Get all campus buildings
- `getBuilding(id)` - Get specific building
- `searchBuildings(query)` - Search buildings by name/description

### boundaryService.ts
- `getCampusBoundary()` - Get campus boundary polygon

### pathService.ts
- `getPathBetweenBuildings(id1, id2)` - Get route between buildings
- `getAllPedestrianPaths()` - Get all available paths

## Data Management

Campus data is stored in `src/data/campusLocations.ts`:
- `CAMPUS_BUILDINGS` - Array of building objects
- `CAMPUS_BOUNDARY` - Campus perimeter coordinates
- `PEDESTRIAN_PATHS` - Routes between buildings

## Admin Panel

Access admin features to manage campus data:
- Add new buildings
- Edit building information
- Delete buildings
- Manage campus boundaries and paths

## Development

### Run Development Server
```bash
npx expo start
```

### Clear Cache
```bash
npx expo start --clear
```

### Check TypeScript
```bash
npx tsc --noEmit
```

### Lint Code
```bash
npm run lint
```

## Building for Production

### iOS
```bash
eas build --platform ios
```

### Android
```bash
eas build --platform android
```

## Documentation

- [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) - API quick reference
- [ROUTER_CONFIGURATION.md](./ROUTER_CONFIGURATION.md) - Navigation setup
- [SAMPLE_DATA.md](./SAMPLE_DATA.md) - Data structure examples
- [IMPLEMENTATION_CHECKLIST.md](./IMPLEMENTATION_CHECKLIST.md) - Setup checklist

## Directory Structure

```
smart-navagation/
├── src/
│   ├── admin/               # Admin screens
│   │   ├── AdminLogin.tsx
│   │   ├── ManageBuildings.tsx
│   │   ├── AddBuilding.tsx
│   │   └── EditBuilding.tsx
│   ├── app/                 # Main app
│   │   ├── _layout.tsx
│   │   ├── home.tsx
│   │   ├── index.tsx
│   │   ├── onboarding.tsx
│   │   └── splash.tsx
│   ├── services/            # Business logic
│   │   ├── buildingService.ts
│   │   ├── boundaryService.ts
│   │   └── pathService.ts
│   ├── data/               # Local data
│   │   └── campusLocations.ts
│   ├── constants/          # Configuration
│   │   └── theme.ts
│   ├── components/         # UI components
│   ├── hooks/             # Custom hooks
│   └── global.css
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
└── README.md             # This file
```

## Key Files

| File | Purpose |
|------|---------|
| `src/data/campusLocations.ts` | All campus data |
| `src/services/buildingService.ts` | Building operations |
| `src/services/boundaryService.ts` | Boundary operations |
| `src/services/pathService.ts` | Path operations |
| `src/app/home.tsx` | Main map screen |
| `src/admin/AdminLogin.tsx` | Admin authentication |

## Configuration

### Update Campus Data
Edit `src/data/campusLocations.ts`:
```typescript
export const CAMPUS_BUILDINGS = [
  {
    id: 1,
    name: "Building Name",
    description: "Description",
    latitude: -6.8866,
    longitude: 39.1561,
  },
  // ... more buildings
];
```

### Update Map Center
Edit `src/app/home.tsx`:
```typescript
const DEFAULT_REGION = {
  latitude: -6.8866,
  longitude: 39.1561,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};
```

## Customization

### Add a Building
1. Open `src/data/campusLocations.ts`
2. Add object to `CAMPUS_BUILDINGS` array
3. Increment the `id` field
4. Restart the app

### Add a Route
1. Open `src/data/campusLocations.ts`
2. Add entry to `PEDESTRIAN_PATHS` object
3. Use format: `"buildingId1-buildingId2": [coordinates]`
4. Restart the app

### Change Colors
1. Open `src/constants/theme.ts`
2. Update color values
3. Changes apply automatically (hot reload)

## Troubleshooting

### App won't start
```bash
# Clear cache and restart
npx expo start --clear
```

### Module not found
```
Check that imports match file names exactly
Make sure all files are in correct directories
```

### Map not displaying
```
Verify latitude/longitude values are valid
Check that map library is installed
Test on physical device or simulator
```

### Types missing
```bash
# Regenerate types
npx tsc --noEmit
```

## Learning Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)

## Scripts

```bash
# Development
npm install              # Install dependencies
npx expo start          # Start development server

# Building
eas build --platform ios      # Build for iOS
eas build --platform android  # Build for Android

# Quality
npm run lint            # Check code style
npx tsc --noEmit       # Check TypeScript

# Cleanup
npm run reset-project   # Reset to blank project
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT License - See LICENSE file for details

## Support

For issues and questions:
- Check existing documentation
- Review code comments
- Create an issue in GitHub

---

**Version**: 1.0.0
**Last Updated**: 2026-07-04
**Status**: ✅ Ready for Production
