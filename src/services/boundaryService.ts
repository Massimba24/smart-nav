import { db } from "./firebase";

export interface Coordinate {
  latitude: number;
  longitude: number;
}

export interface CampusBoundary {
  id?: string;
  coordinates: Coordinate[];
  createdAt?: any;
  updatedAt?: any;
}

const BOUNDARY_COLLECTION = "campusBoundary";

/**
 * Get the campus boundary
 */
export const getCampusBoundary = async (): Promise<CampusBoundary | null> => {
  try {
    const snapshot = await db.collection(BOUNDARY_COLLECTION).get();

    if (!snapshot.empty) {
      const doc = snapshot.docs[0];
      return {
        id: doc.id,
        ...doc.data(),
      } as CampusBoundary;
    }

    return null;
  } catch (error) {
    console.error("Error fetching campus boundary:", error);
    throw error;
  }
};

/**
 * Create or update the campus boundary
 */
export const setCampusBoundary = async (
  coordinates: Coordinate[]
): Promise<string> => {
  try {
    const snapshot = await db.collection(BOUNDARY_COLLECTION).get();

    if (!snapshot.empty) {
      // Update existing boundary
      const docId = snapshot.docs[0].id;
      await db.collection(BOUNDARY_COLLECTION).doc(docId).update({
        coordinates,
        updatedAt: new Date(),
      });
      return docId;
    } else {
      // Create new boundary
      const docRef = await db.collection(BOUNDARY_COLLECTION).add({
        coordinates,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      return docRef.id;
    }
  } catch (error) {
    console.error("Error setting campus boundary:", error);
    throw error;
  }
};
