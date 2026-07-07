import { CAMPUS_BUILDINGS } from "../data/campusLocations";

export interface Building {
  id: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
}

/**
 * Get all buildings from local data
 */
export async function getBuildings(): Promise<Building[]> {
  return CAMPUS_BUILDINGS;
}

/**
 * Get a single building by ID
 */
export async function getBuilding(id: number): Promise<Building | null> {
  return CAMPUS_BUILDINGS.find((b) => b.id === id) || null;
}

/**
 * Search buildings by name or description
 */
export async function searchBuildings(query: string): Promise<Building[]> {
  const lowerQuery = query.toLowerCase();
  return CAMPUS_BUILDINGS.filter(
    (b) =>
      b.name.toLowerCase().includes(lowerQuery) ||
      b.description.toLowerCase().includes(lowerQuery)
  );
}