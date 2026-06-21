import { db } from "./firebase";

export interface Coordinate {
  latitude: number;
  longitude: number;
}

export interface PedestrianPath {
  id?: string;
  from: string; // Building ID
  to: string; // Building ID
  coordinates: Coordinate[];
  createdAt?: any;
  updatedAt?: any;
}

const PATHS_COLLECTION = "pedestrianPaths";

/**
 * Get all pedestrian paths
 */
export const getPedestrianPaths = async (): Promise<PedestrianPath[]> => {
  try {
    const snapshot = await db.collection(PATHS_COLLECTION).get();

    const paths: PedestrianPath[] = [];
    snapshot.forEach((doc) => {
      paths.push({
        id: doc.id,
        ...doc.data(),
      } as PedestrianPath);
    });

    return paths;
  } catch (error) {
    console.error("Error fetching pedestrian paths:", error);
    throw error;
  }
};

/**
 * Get path between two buildings
 */
export const getPathBetweenBuildings = async (
  buildingId1: string,
  buildingId2: string
): Promise<PedestrianPath | null> => {
  try {
    const snapshot = await db
      .collection(PATHS_COLLECTION)
      .where("from", "in", [buildingId1, buildingId2])
      .get();
    
    for (const doc of snapshot.docs) {
      const path = doc.data() as PedestrianPath;
      if (
        (path.from === buildingId1 && path.to === buildingId2) ||
        (path.from === buildingId2 && path.to === buildingId1)
      ) {
        return {
          id: doc.id,
          ...path,
        };
      }
    }
    
    return null;
  } catch (error) {
    console.error("Error fetching path between buildings:", error);
    throw error;
  }
};

/**
 * Add a new pedestrian path
 */
export const addPedestrianPath = async (
  path: Omit<PedestrianPath, "id" | "createdAt" | "updatedAt">
): Promise<string> => {
  try {
    const docRef = await db.collection(PATHS_COLLECTION).add({
      ...path,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding pedestrian path:", error);
    throw error;
  }
};

/**
 * Update a pedestrian path
 */
export const updatePedestrianPath = async (
  id: string,
  updates: Partial<PedestrianPath>
): Promise<void> => {
  try {
    await db.collection(PATHS_COLLECTION).doc(id).update({
      ...updates,
      updatedAt: new Date(),
    });
  } catch (error) {
    console.error("Error updating pedestrian path:", error);
    throw error;
  }
};

/**
 * Delete a pedestrian path
 */
export const deletePedestrianPath = async (id: string): Promise<void> => {
  try {
    await db.collection(PATHS_COLLECTION).doc(id).delete();
  } catch (error) {
    console.error("Error deleting pedestrian path:", error);
    throw error;
  }
};
