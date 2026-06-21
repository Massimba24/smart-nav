import { db } from "./firebase";

export interface Building {
  id?: string;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  category: string;
  imageUrl?: string;
  createdAt?: any;
  updatedAt?: any;
}

const BUILDINGS_COLLECTION = "buildings";

/**
 * Get all buildings from Firestore
 */
export const getBuildings = async (): Promise<Building[]> => {
  try {
    const snapshot = await db
      .collection(BUILDINGS_COLLECTION)
      .orderBy("createdAt", "desc")
      .get();

    const buildings: Building[] = [];
    snapshot.forEach((doc) => {
      buildings.push({
        id: doc.id,
        ...doc.data(),
      } as Building);
    });

    return buildings;
  } catch (error) {
    console.error("Error fetching buildings:", error);
    throw error;
  }
};

/**
 * Get a single building by ID
 */
export const getBuildingById = async (id: string): Promise<Building | null> => {
  try {
    const doc = await db.collection(BUILDINGS_COLLECTION).doc(id).get();

    if (doc.exists) {
      return {
        id: doc.id,
        ...doc.data(),
      } as Building;
    }
    return null;
  } catch (error) {
    console.error("Error fetching building:", error);
    throw error;
  }
};

/**
 * Add a new building to Firestore
 */
export const addBuilding = async (
  building: Omit<Building, "id" | "createdAt" | "updatedAt">
): Promise<string> => {
  try {
    const docRef = await db.collection(BUILDINGS_COLLECTION).add({
      ...building,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding building:", error);
    throw error;
  }
};

/**
 * Update an existing building
 */
export const updateBuilding = async (
  id: string,
  updates: Partial<Building>
): Promise<void> => {
  try {
    await db.collection(BUILDINGS_COLLECTION).doc(id).update({
      ...updates,
      updatedAt: new Date(),
    });
  } catch (error) {
    console.error("Error updating building:", error);
    throw error;
  }
};

/**
 * Delete a building from Firestore
 */
export const deleteBuilding = async (id: string): Promise<void> => {
  try {
    await db.collection(BUILDINGS_COLLECTION).doc(id).delete();
  } catch (error) {
    console.error("Error deleting building:", error);
    throw error;
  }
};
