# 📦 Local Data Architecture

This document explains how Campus Navigator uses local data storage for all campus information.

## Overview

Campus Navigator stores all campus data locally in `src/data/campusLocations.ts`. This approach provides:

✅ **Instant access** - No network delays  
✅ **Reliability** - Always available, no dependencies  
✅ **Simplicity** - Easy to understand and modify  
✅ **Performance** - Fast data retrieval  
✅ **Offline-capable** - Works without internet  

## Data Storage

All campus data is stored in a single TypeScript file:

```
src/data/campusLocations.ts
```

This file contains:
- **CAMPUS_BUILDINGS** - Array of all campus buildings
- **CAMPUS_BOUNDARY** - Campus perimeter polygon
- **PEDESTRIAN_PATHS** - Routes between buildings

## Data Structure

### Buildings Array

Each building has:
- `id` - Unique identifier (number)
- `name` - Building name (string)
- `description` - Brief description (string)
- `latitude` - GPS latitude (number)
- `longitude` - GPS longitude (number)

```typescript
export const CAMPUS_BUILDINGS: Building[] = [
  {
    id: 1,
    name: "Main Library",
    description: "Central library for study and research",
    latitude: -6.8866,
    longitude: 39.1561,
  },
  {
    id: 2,
    name: "Science Block",
    description: "Science labs and classrooms",
    latitude: -6.8870,
    longitude: 39.1550,
  },
  // ... more buildings
];
```

### Campus Boundary

Defines the campus perimeter as a polygon:

```typescript
export const CAMPUS_BOUNDARY: Coordinate[] = [
  { latitude: -6.8850, longitude: 39.1550 },
  { latitude: -6.8850, longitude: 39.1580 },
  { latitude: -6.8900, longitude: 39.1580 },
  { latitude: -6.8900, longitude: 39.1550 },
  // ... closes the polygon
];
```

### Pedestrian Paths

Routes between buildings using waypoints:

```typescript
export const PEDESTRIAN_PATHS: Record<string, Coordinate[]> = {
  "1-2": [
    { latitude: -6.8866, longitude: 39.1561 },
    { latitude: -6.8868, longitude: 39.1560 },
    { latitude: -6.8870, longitude: 39.1550 },
  ],
  "2-3": [
    // ... waypoints
  ],
};
```

**Key Format**: `"buildingId1-buildingId2"`

## Service Layer

Three services provide access to the local data:

### buildingService.ts

```typescript
// Get all buildings
export async function getBuildings(): Promise<Building[]>

// Get specific building by ID
export async function getBuilding(id: number): Promise<Building | null>

// Search buildings by name or description
export async function searchBuildings(query: string): Promise<Building[]>
```

### boundaryService.ts

```typescript
// Get campus boundary polygon
export async function getCampusBoundary(): Promise<CampusBoundary>
```

### pathService.ts

```typescript
// Get route between two buildings
export async function getPathBetweenBuildings(
  buildingId1: string,
  buildingId2: string
): Promise<Coordinate[] | null>

// Get all available pedestrian paths
export async function getAllPedestrianPaths(): Promise<PedestrianPath[]>
```

## How Data Flows

```
campusLocations.ts (Raw Data)
        ↓
buildingService.ts
boundaryService.ts
pathService.ts (Services)
        ↓
React Components
(home.tsx, etc.)
        ↓
User Interface
```

## Using the Services

### In Components

```typescript
import { getBuildings } from "../services/buildingService";

export default function HomeScreen() {
  const [buildings, setBuildings] = useState([]);

  useEffect(() => {
    async function loadData() {
      const data = await getBuildings();
      setBuildings(data);
    }
    loadData();
  }, []);

  // Use buildings data
}
```

### Displaying on Map

```typescript
// Display buildings as markers
const buildings = await getBuildings();
buildings.forEach(building => {
  addMarker({
    latitude: building.latitude,
    longitude: building.longitude,
    title: building.name,
  });
});
```

## Customization

### Add a New Building

1. Open `src/data/campusLocations.ts`
2. Add object to `CAMPUS_BUILDINGS`:

```typescript
{
  id: 5,  // New unique ID
  name: "New Building Name",
  description: "Building description",
  latitude: -6.xxxx,
  longitude: 39.xxxx,
}
```

3. Restart the app (hot reload should work)

### Add a New Route

1. Open `src/data/campusLocations.ts`
2. Add entry to `PEDESTRIAN_PATHS`:

```typescript
"4-5": [
  { latitude: -6.8875, longitude: 39.1565 },
  { latitude: -6.8878, longitude: 39.1560 },
  // ... waypoints to building 5
]
```

3. App automatically recognizes the new route

### Update Campus Boundary

1. Open `src/data/campusLocations.ts`
2. Modify `CAMPUS_BOUNDARY` array with new perimeter coordinates
3. App automatically updates the displayed boundary

## Data Validation

When adding data, ensure:

✅ **Building IDs are unique** - No duplicate IDs  
✅ **Coordinates are valid** - Valid latitude/longitude  
✅ **Path keys match building IDs** - Use correct ID format  
✅ **No circular references** - Paths should be valid routes  
✅ **Data is complete** - All required fields present  

## Type Safety

All data is fully typed with TypeScript:

```typescript
// Building type
interface Building {
  id: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
}

// Coordinate type
interface Coordinate {
  latitude: number;
  longitude: number;
}
```

## Performance

### Data Access Speed

| Operation | Time |
|-----------|------|
| Load all buildings | Instant |
| Get single building | Instant |
| Search buildings | Instant |
| Get boundary | Instant |
| Get route | Instant |

### Memory Usage

Typical campus data (50 buildings):
- ~5-10 KB of JSON data
- Negligible memory impact
- No network overhead

## Advantages

| Aspect | Local Data | Remote API |
|--------|-----------|-----------|
| Speed | Instant | Network dependent |
| Reliability | 100% | Network dependent |
| Setup | 0 minutes | Hours/Days |
| Offline | ✅ Works | ❌ Requires caching |
| Cost | Free | May have costs |
| Complexity | Simple | Complex |

## When to Use Local Data

✅ **Small to medium campuses** (< 100 buildings)  
✅ **Development and testing**  
✅ **Offline-first apps**  
✅ **Simple data structures**  
✅ **Rapid prototyping**  

## Scaling to Remote Data

If you outgrow local data storage:

1. **Create API endpoints** - Build a backend
2. **Update services** - Fetch from API instead of local data
3. **Keep the same interface** - No changes to UI components
4. **Add caching** - Cache API responses locally

Example migration:
```typescript
// Before (local)
export async function getBuildings() {
  return CAMPUS_BUILDINGS;
}

// After (API)
export async function getBuildings() {
  const response = await fetch('/api/buildings');
  return response.json();
}
```

The UI components don't need to change!

## File Organization

```
src/
├── data/
│   └── campusLocations.ts      # All raw data
│
├── services/
│   ├── buildingService.ts      # Building operations
│   ├── boundaryService.ts      # Boundary operations
│   └── pathService.ts          # Path operations
│
└── app/
    └── home.tsx                # Uses services
```

## Backup & Version Control

### Git

Local data is version-controlled:
```bash
git add src/data/campusLocations.ts
git commit -m "Updated campus data"
```

### Backup

Keep backups of your data:
```bash
cp src/data/campusLocations.ts src/data/campusLocations.backup.ts
```

## Debugging

### View All Data

```typescript
import * as data from "../data/campusLocations";

console.log("Buildings:", data.CAMPUS_BUILDINGS);
console.log("Boundary:", data.CAMPUS_BOUNDARY);
console.log("Paths:", data.PEDESTRIAN_PATHS);
```

### Test Services

```typescript
// In app console
const buildings = await getBuildings();
const found = await searchBuildings("Library");
const boundary = await getCampusBoundary();
```

## Best Practices

1. **Keep data organized** - Use clear naming
2. **Add comments** - Document campus sections
3. **Validate coordinates** - Check GPS values
4. **Version control** - Commit data changes
5. **Test changes** - Verify before committing

## Common Tasks

### Search Buildings
```typescript
const results = await searchBuildings("Science");
// Returns all buildings with "Science" in name/description
```

### Find Building
```typescript
const building = await getBuilding(3);
// Returns building with ID 3, or null
```

### Get Campus Area
```typescript
const boundary = await getCampusBoundary();
// Use boundary.coordinates to draw polygon on map
```

### Get Route
```typescript
const route = await getPathBetweenBuildings("1", "2");
// Returns array of coordinates for polyline on map
```

## Summary

Local data storage is:
- **Simple** - Easy to understand
- **Fast** - Instant access
- **Reliable** - Always available
- **Flexible** - Easy to modify
- **Perfect** - For campus navigator apps

Start with local data, migrate to API when needed!

---

**Last Updated**: 2026-07-04  
**Status**: ✅ Active  
**Data Source**: `src/data/campusLocations.ts`
