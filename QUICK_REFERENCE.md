# Quick Reference - Campus Navigator

## 🔗 Important Links

- [React Native Docs](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

---

## 📋 Files Created

| File | Purpose |
|------|---------|
| `src/services/buildingService.ts` | Building operations |
| `src/services/boundaryService.ts` | Campus boundary |
| `src/services/pathService.ts` | Pedestrian paths |
| `src/admin/AdminLogin.tsx` | Admin login screen |
| `src/admin/ManageBuildings.tsx` | Manage buildings |
| `src/admin/AddBuilding.tsx` | Add building form |
| `src/admin/EditBuilding.tsx` | Edit building form |
| `src/data/campusLocations.ts` | Local campus data |

---

## 🚀 Quick Start (3 commands)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start App
```bash
npx expo start
```

### 3. View in Emulator/Device
- Scan QR code with Expo Go app, or
- Press 'a' for Android, 'i' for iOS

---

## 🏗️ API Cheat Sheet

### Get Buildings
```typescript
import { getBuildings } from "../services/buildingService";

const buildings = await getBuildings();
```

### Get Specific Building
```typescript
import { getBuilding } from "../services/buildingService";

const building = await getBuilding(1);
```

### Search Buildings
```typescript
import { searchBuildings } from "../services/buildingService";

const results = await searchBuildings("Library");
```

### Get Campus Boundary
```typescript
import { getCampusBoundary } from "../services/boundaryService";

const boundary = await getCampusBoundary();
// boundary.coordinates is an array of {latitude, longitude}
```

### Get Path Between Buildings
```typescript
import { getPathBetweenBuildings } from "../services/pathService";

const path = await getPathBetweenBuildings("building1", "building2");
// path is an array of {latitude, longitude} waypoints
```

### Get All Pedestrian Paths
```typescript
import { getAllPedestrianPaths } from "../services/pathService";

const paths = await getAllPedestrianPaths();
```

---

## 📁 Project Structure

```
src/
├── services/
│   ├── buildingService.ts
│   ├── boundaryService.ts
│   └── pathService.ts
├── admin/
│   ├── AdminLogin.tsx
│   ├── ManageBuildings.tsx
│   ├── AddBuilding.tsx
│   └── EditBuilding.tsx
├── app/
│   └── home.tsx
└── data/
    └── campusLocations.ts
```

---

## 🔑 Data Interfaces

### Building
```typescript
interface Building {
  id: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
}
```

### Coordinate
```typescript
interface Coordinate {
  latitude: number;
  longitude: number;
}
```

### Campus Boundary
```typescript
interface CampusBoundary {
  coordinates: Coordinate[];
}
```

### Pedestrian Path
```typescript
interface PedestrianPath {
  from: string;
  to: string;
  coordinates: Coordinate[];
}
```

---

## 🗺️ Using Data in Maps

### Display Buildings
```typescript
const buildings = await getBuildings();

buildings.forEach(building => {
  addMarkerToMap({
    latitude: building.latitude,
    longitude: building.longitude,
    title: building.name,
  });
});
```

### Display Campus Boundary
```typescript
const boundary = await getCampusBoundary();

addPolygonToMap({
  coordinates: boundary.coordinates,
  fillColor: "rgba(0, 0, 255, 0.2)",
  strokeColor: "blue",
});
```

### Display Route
```typescript
const path = await getPathBetweenBuildings("id1", "id2");

addPolylineToMap({
  coordinates: path,
  color: "green",
  width: 2,
});
```

---

## 🛠️ Common Tasks

### Add a Building
1. Update `src/data/campusLocations.ts`
2. Add to `CAMPUS_BUILDINGS` array
3. Restart app

### Add a Pedestrian Path
1. Update `src/data/campusLocations.ts`
2. Add to `PEDESTRIAN_PATHS` object
3. Use key format: "buildingId1-buildingId2"

### Update Campus Boundary
1. Update `src/data/campusLocations.ts`
2. Modify `CAMPUS_BOUNDARY` array
3. Ensure coordinates are valid

### Debug Data
```typescript
import { getBuildings, getCampusBoundary, getAllPedestrianPaths } from "../services";

const buildings = await getBuildings();
const boundary = await getCampusBoundary();
const paths = await getAllPedestrianPaths();

console.log("Buildings:", buildings);
console.log("Boundary:", boundary);
console.log("Paths:", paths);
```

---

## ⚙️ Configuration

### Update Map Center
Edit `src/app/home.tsx`:
```typescript
const DEFAULT_REGION = {
  latitude: -6.8866,    // Change this
  longitude: 39.1561,   // Change this
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};
```

### Change App Colors
Edit `src/constants/theme.ts`:
```typescript
export const colors = {
  primary: "#2A9D8F",
  secondary: "#E76F51",
  // ... more colors
};
```

---

## 📊 Types Used

| Type | Source | Purpose |
|------|--------|---------|
| `Building` | buildingService | Building data structure |
| `Coordinate` | boundaryService | GPS coordinates |
| `CampusBoundary` | boundaryService | Campus boundary polygon |
| `PedestrianPath` | pathService | Route between buildings |

---

## 🐛 Common Errors & Fixes

### "Cannot find module"
```
✗ Check import paths are correct
✗ Check file names match exactly
✗ Make sure file exists in src/
```

### "Buildings is undefined"
```
✗ Verify buildingService.ts exports getBuildings
✗ Check src/data/campusLocations.ts has CAMPUS_BUILDINGS
✗ Make sure data is properly formatted
```

### "Map won't display"
```
✗ Check latitude/longitude are valid
✗ Verify map is initialized in home.tsx
✗ Check location permissions on device
```

### "Routes not showing"
```
✗ Verify pedestrian paths exist in data
✗ Check building IDs match exactly
✗ Ensure path coordinates are valid
```

---

## 📚 File Locations

| Item | Location |
|------|----------|
| Building data | `src/data/campusLocations.ts` |
| Building service | `src/services/buildingService.ts` |
| Boundary service | `src/services/boundaryService.ts` |
| Path service | `src/services/pathService.ts` |
| Main map | `src/app/home.tsx` |
| Admin login | `src/admin/AdminLogin.tsx` |
| Theme colors | `src/constants/theme.ts` |

---

## 🚀 Useful Commands

```bash
# Start development server
npx expo start

# Clear Expo cache
npx expo start --clear

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios

# Run on web
npx expo start --web

# Check TypeScript errors
npx tsc --noEmit

# Lint code
npm run lint
```

---

## 🎓 Tips & Tricks

1. **Hot Reload** - Save file and changes appear instantly
2. **Debugging** - Open browser DevTools to see console logs
3. **Testing** - Always test on physical device before deploying
4. **Data** - Keep data in JSON format for easy modification
5. **Performance** - Minimize re-renders of heavy components

---

## 📞 Getting Help

- Check **README.md** for project overview
- Review **ROUTER_CONFIGURATION.md** for routing setup
- See **SAMPLE_DATA.md** for data examples
- Check console logs for errors

---

## ✅ Before Deploying

- [ ] All features working locally
- [ ] No console errors
- [ ] Tested on physical device
- [ ] Data is correct and complete
- [ ] Performance is acceptable
- [ ] Type safety verified with TypeScript

---

**Last Updated**: 2026-07-04
import { getCampusBoundary } from "../services/boundaryService";

const boundary = await getCampusBoundary();
```

---

## 🔐 Security Rules Summary

```firestore
✅ Anyone can READ: buildings, campusBoundary, pedestrianPaths
🔒 Only ADMIN can WRITE: everything
```

To set admin claim:
```
Firebase Console → Authentication → User → Custom Claims
Add: {"admin": true}
```

---

## ❌ Common Errors & Fixes

### "Firebase is not defined"
→ Check `firebase.ts` is properly initialized

### "Permission denied"
→ Ensure user has `admin: true` custom claim

### "Collection not found"
→ Create collections in Firestore Console

### Buildings don't show
→ Verify coordinates are valid numbers

---

## 📊 Data Structure

### Building Document
```json
{
  "id": "auto",
  "name": "Building Name",
  "description": "Description",
  "latitude": -6.88610,
  "longitude": 39.15610,
  "category": "Library",
  "imageUrl": "https://...",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### Boundary Document
```json
{
  "coordinates": [
    { "latitude": -6.884, "longitude": 39.155 },
    ...
  ]
}
```

### Path Document
```json
{
  "from": "building_id_1",
  "to": "building_id_2",
  "coordinates": [...]
}
```

---

## 🧪 Testing Checklist

- [ ] App loads without errors
- [ ] Buildings appear on map
- [ ] Search functionality works
- [ ] Admin can login
- [ ] Admin can add building
- [ ] Admin can edit building
- [ ] Admin can delete building
- [ ] New building appears on map immediately

---

## 📱 Navigation Routes

```
/ 
├── /home (Campus Map)
└── /admin
    ├── /admin/login (Admin Login)
    ├── /admin/manage-buildings (View Buildings)
    ├── /admin/add-building (Add Building)
    └── /admin/[id]/edit-building (Edit Building)
```

---

## 💡 Pro Tips

1. **Test without Firebase first**
   - Use hardcoded data to verify UI
   - Then connect to Firestore

2. **Use Firebase Console**
   - Easy to add/edit test data
   - View real-time updates
   - Check security rules

3. **Enable Offline**
   ```typescript
   enableIndexedDbPersistence(db);
   ```

4. **Monitor Costs**
   - Set budget alerts
   - Check usage dashboard regularly
   - Free tier: 50K reads/day

5. **Backup Data**
   - Regular Firestore exports
   - Scheduled backups recommended

---

## 🆘 Need Help?

1. Check `FIREBASE_SETUP_GUIDE.md` (detailed)
2. Check `IMPLEMENTATION_CHECKLIST.md` (step-by-step)
3. Review code comments in service files
4. Check Firebase Console logs
5. Inspect browser console for errors

---

## 📈 Next Steps

- [ ] Complete setup
- [ ] Add sample data
- [ ] Test features
- [ ] Deploy to production
- [ ] Monitor Firebase usage
- [ ] Collect user feedback

---

## 🔄 Useful Commands

```bash
# Install Firebase
npm install firebase

# Start development server
npx expo start

# Clear Expo cache
expo start --clear

# Build for production
eas build --platform ios
eas build --platform android
```

---

## 📞 Firebase URLs

```
Project: https://console.firebase.google.com
Docs: https://firebase.google.com/docs
Community: https://discord.gg/firebase
```

---

## ⏱️ Estimated Times

| Task | Time |
|------|------|
| Firebase Setup | 10 min |
| Update Config | 5 min |
| Add Firestore Data | 10 min |
| Apply Security Rules | 5 min |
| Test Features | 15 min |
| **Total** | **45 min** |

---

## 🎯 Success Indicators

✅ Firestore initialized  
✅ Buildings load from Firestore  
✅ Admin can manage buildings  
✅ Map displays all data  
✅ No console errors  
✅ Security rules active  

---

**You're all set! Happy building! 🚀**
