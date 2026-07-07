import { CAMPUS_BOUNDARY } from "../data/campusLocations";

export interface Coordinate {
  latitude: number;
  longitude: number;
}

export interface CampusBoundary {
  coordinates: Coordinate[];
}

/**
 * Get the campus boundary from local data
 */
export async function getCampusBoundary(): Promise<CampusBoundary> {
  return {
    coordinates: CAMPUS_BOUNDARY,
  };
}






