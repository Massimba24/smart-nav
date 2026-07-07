# 📚 Campus Navigator - Documentation Index

**Campus Navigator Mobile App - Local Data Backend**

---

## 🎯 Start Here

**New to this project?** Start with these files in order:

1. **[README.md](./README.md)** ⭐
   - Project overview
   - Features and capabilities
   - Getting started guide

2. **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)**
   - API cheat sheet
   - Service functions reference
   - Common commands

3. **[ROUTER_CONFIGURATION.md](./ROUTER_CONFIGURATION.md)**
   - Expo Router setup guide
   - Admin panel routes
   - Navigation structure

---

## 📖 Available Documentation

### [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)
**Quick lookup guide for services and APIs**
- Service functions reference
- Component structure
- Common patterns
- Quick troubleshooting

**Read this for**: API reference and quick lookups

---

### [ROUTER_CONFIGURATION.md](./ROUTER_CONFIGURATION.md)
**Expo Router setup guide**
- Router structure
- File setup instructions
- Route examples
- Navigation patterns

**Read this for**: Understanding app navigation

---

### [SAMPLE_DATA.md](./SAMPLE_DATA.md)
**Reference data for the application**
- Example buildings (5 samples)
- Campus boundary coordinates
- Pedestrian paths

**Read this for**: Understanding the data structure

---

## 🗂️ Code Files

### Backend Services (src/services/)

#### buildingService.ts
- Building data operations
- Functions: getBuildings, searchBuildings, getBuilding
- Type-safe Building interface

```typescript
getBuildings() // Get all buildings
getBuilding(id) // Get specific building
searchBuildings(query) // Search by name/description
```

#### boundaryService.ts
- Campus boundary management
- Functions: getCampusBoundary
- Polygon coordinates storage

```typescript
getCampusBoundary() // Get boundary polygon coordinates
```

#### pathService.ts
- Pedestrian paths between buildings
- Functions: getPathBetweenBuildings, getAllPedestrianPaths
- Waypoint management

```typescript
getPathBetweenBuildings(id1, id2) // Get specific path
getAllPedestrianPaths() // Get all paths
```

### Admin Screens (src/admin/)

#### AdminLogin.tsx
- Admin authentication screen
- Email/password login
- Navigation to management screen

#### ManageBuildings.tsx
- View all buildings
- Delete buildings
- Edit and add buildings
- Logout functionality

#### AddBuilding.tsx
- Form to create new building
- Input validation
- Multiple input types

#### EditBuilding.tsx
- Edit existing building information
- Pre-populated form
- Save changes

### Updated Components (src/app/)

#### home.tsx
- Displays campus map
- Shows buildings and campus boundary
- Pedestrian path visualization
- Real-time updates

---

## 🚀 Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the app**
   ```bash
   npx expo start
   ```

3. **View features**
   - Campus map with buildings
   - Building search functionality
   - Interactive routes between buildings

---

## 🎯 Project Structure
