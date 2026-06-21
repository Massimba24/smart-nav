# Quick Reference - Campus Navigator Firebase Backend

## 🔗 Important Links

- [Firebase Console](https://console.firebase.google.com)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Authentication Guide](https://firebase.google.com/docs/auth)

---

## 📋 Files Created

| File | Purpose |
|------|---------|
| `src/services/firebase.ts` | Firebase initialization |
| `src/services/authService.ts` | Admin login/logout |
| `src/services/buildingService.ts` | Building operations |
| `src/services/boundaryService.ts` | Campus boundary |
| `src/services/pathService.ts` | Pedestrian paths |
| `src/admin/AdminLogin.tsx` | Admin login screen |
| `src/admin/ManageBuildings.tsx` | Manage buildings |
| `src/admin/AddBuilding.tsx` | Add building form |
| `src/admin/EditBuilding.tsx` | Edit building form |

---

## 🚀 Setup Steps (5 minutes)

### 1. Get Firebase Config
```
Firebase Console → Project Settings → Your apps → Copy config
```

### 2. Update Config
```typescript
// src/services/firebase.ts
const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_PROJECT",
  // ... rest
};
```

### 3. Install Firebase
```bash
npm install firebase
```

### 4. Create Firestore Collections
- `buildings`
- `campusBoundary`
- `pedestrianPaths`

### 5. Add Admin User
```
Firebase Console → Authentication → Add user
Note the email/password
```

### 6. Apply Security Rules
```
Copy from FIREBASE_SECURITY_RULES.txt
Paste into Firestore Rules
Publish
```

---

## 🏗️ API Cheat Sheet

### Get Buildings
```typescript
import { getBuildings } from "../services/buildingService";

const buildings = await getBuildings();
```

### Add Building
```typescript
import { addBuilding } from "../services/buildingService";

const id = await addBuilding({
  name: "Library",
  description: "Main Library",
  latitude: -6.88610,
  longitude: 39.15610,
  category: "Library"
});
```

### Login Admin
```typescript
import { adminLogin } from "../services/authService";

const user = await adminLogin("admin@example.com", "password");
```

### Get Campus Boundary
```typescript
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
