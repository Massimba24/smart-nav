# Sample Data for Campus Navigator

This document contains sample data that you can manually add to your Firestore collections.

## How to Add Data to Firestore

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Navigate to Firestore Database
3. Create collections as below
4. Add documents with the provided data

---

## Sample Buildings Collection

Add these documents to the **`buildings`** collection:

### Building 1: Main Library
```json
{
  "name": "Main Library",
  "description": "Campus Library with reading rooms and study areas",
  "latitude": -6.88610,
  "longitude": 39.15610,
  "category": "Library",
  "imageUrl": "https://example.com/library.jpg",
  "createdAt": "Timestamp (set to server timestamp)",
  "updatedAt": "Timestamp (set to server timestamp)"
}
```

### Building 2: Administration Block
```json
{
  "name": "Administration Block",
  "description": "Administrative offices and student services",
  "latitude": -6.886451117760613,
  "longitude": 39.15495562851689,
  "category": "Administration",
  "imageUrl": "https://example.com/admin.jpg",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### Building 3: Lecture Hall
```json
{
  "name": "Lecture Hall",
  "description": "Main lecture rooms and auditorium",
  "latitude": -6.88690,
  "longitude": 39.15600,
  "category": "Classroom",
  "imageUrl": "https://example.com/lecture.jpg",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### Building 4: Student Cafeteria
```json
{
  "name": "Student Cafeteria",
  "description": "Food court with dining area",
  "latitude": -6.88630,
  "longitude": 39.15570,
  "category": "Cafeteria",
  "imageUrl": "https://example.com/cafeteria.jpg",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### Building 5: Science Lab
```json
{
  "name": "Science Lab",
  "description": "Research and experimental facilities",
  "latitude": -6.88680,
  "longitude": 39.15640,
  "category": "Laboratory",
  "imageUrl": "https://example.com/lab.jpg",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

---

## Sample Campus Boundary Collection

Add this document to the **`campusBoundary`** collection:

```json
{
  "coordinates": [
    { "latitude": -6.88474310, "longitude": 39.1558910 },
    { "latitude": -6.8841370, "longitude": 39.1574983 },
    { "latitude": -6.886625, "longitude": 39.158524 },
    { "latitude": -6.888585, "longitude": 39.160568 },
    { "latitude": -6.889703, "longitude": 39.160434 },
    { "latitude": -6.891482, "longitude": 39.159565 },
    { "latitude": -6.891604, "longitude": 39.159007 },
    { "latitude": -6.889709, "longitude": 39.155458 },
    { "latitude": -6.887518, "longitude": 39.153656 },
    { "latitude": -6.886588, "longitude": 39.154771 },
    { "latitude": -6.886071, "longitude": 39.154989 }
  ],
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

---

## Sample Pedestrian Paths Collection

Add these documents to the **`pedestrianPaths`** collection:

### Path 1-2: Library to Administration
```json
{
  "from": "[Document ID of Main Library]",
  "to": "[Document ID of Administration Block]",
  "coordinates": [
    { "latitude": -6.88610, "longitude": 39.15610 },
    { "latitude": -6.88625, "longitude": 39.15590 },
    { "latitude": -6.88640, "longitude": 39.15560 },
    { "latitude": -6.886451117760613, "longitude": 39.15495562851689 }
  ],
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### Path 1-3: Library to Lecture Hall
```json
{
  "from": "[Document ID of Main Library]",
  "to": "[Document ID of Lecture Hall]",
  "coordinates": [
    { "latitude": -6.88610, "longitude": 39.15610 },
    { "latitude": -6.88640, "longitude": 39.15605 },
    { "latitude": -6.88690, "longitude": 39.15600 }
  ],
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### Path 1-4: Library to Cafeteria
```json
{
  "from": "[Document ID of Main Library]",
  "to": "[Document ID of Student Cafeteria]",
  "coordinates": [
    { "latitude": -6.88610, "longitude": 39.15610 },
    { "latitude": -6.88620, "longitude": 39.15590 },
    { "latitude": -6.88630, "longitude": 39.15570 }
  ],
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### Path 2-3: Administration to Lecture Hall
```json
{
  "from": "[Document ID of Administration Block]",
  "to": "[Document ID of Lecture Hall]",
  "coordinates": [
    { "latitude": -6.886451117760613, "longitude": 39.15495562851689 },
    { "latitude": -6.88670, "longitude": 39.15550 },
    { "latitude": -6.88690, "longitude": 39.15600 }
  ],
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

---

## Firebase Console UI Steps

### To add a Building:

1. **Create the collection** (if not exists)
   - Click "Create collection"
   - Name: `buildings`

2. **Add a document**
   - Click "Add document"
   - Set **Document ID** to auto (Firebase will generate)
   - Click "Add field" for each property:
     - Field: `name` | Type: `String` | Value: `Main Library`
     - Field: `description` | Type: `String` | Value: `Campus Library...`
     - Field: `latitude` | Type: `Number` | Value: `-6.88610`
     - Field: `longitude` | Type: `Number` | Value: `39.15610`
     - Field: `category` | Type: `String` | Value: `Library`
     - Field: `imageUrl` | Type: `String` | Value: `https://...`
     - Field: `createdAt` | Type: `Timestamp` | Value: (Server timestamp)
     - Field: `updatedAt` | Type: `Timestamp` | Value: (Server timestamp)
   - Click "Save"

### For Campus Boundary:

1. Create collection: `campusBoundary`
2. Add document (auto ID)
3. Field: `coordinates` | Type: `Array`
4. For each coordinate, add an object with:
   - Field: `latitude` | Type: `Number`
   - Field: `longitude` | Type: `Number`

---

## Tips

- **Auto IDs**: Let Firebase generate document IDs automatically
- **Timestamps**: Use Firebase "Server timestamp" for createdAt and updatedAt
- **Coordinates**: Make sure latitude and longitude are in the correct order
- **Image URLs**: Can be empty strings initially, filled via admin panel

---

## Verification

After adding data:

1. Go back to the app
2. The loading spinner should show while fetching
3. Buildings should appear on the map as green markers
4. Search functionality should work with the building names

If buildings don't appear:
- Check Firestore for documents
- Verify coordinates are valid
- Check browser console for errors
- Verify security rules allow read access
