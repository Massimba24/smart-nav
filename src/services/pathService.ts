import { PEDESTRIAN_PATHS } from "../data/campusLocations";

export interface Coordinate {
  latitude: number;
  longitude: number;
}

export interface PedestrianPath {
  from: string;
  to: string;
  coordinates: Coordinate[];
}

/**
 * Get path between two buildings from local data
 */
export async function getPathBetweenBuildings(
  buildingId1: string,
  buildingId2: string
): Promise<Coordinate[] | null> {
  const pathKey = `${buildingId1}-${buildingId2}`;
  
  // Check both directions
  if (PEDESTRIAN_PATHS[pathKey as keyof typeof PEDESTRIAN_PATHS]) {
    return PEDESTRIAN_PATHS[pathKey as keyof typeof PEDESTRIAN_PATHS];
  }
  
  const reversePath = `${buildingId2}-${buildingId1}`;
  if (PEDESTRIAN_PATHS[reversePath as keyof typeof PEDESTRIAN_PATHS]) {
    return PEDESTRIAN_PATHS[reversePath as keyof typeof PEDESTRIAN_PATHS];
  }

  return null;
}

/**
 * Get all pedestrian paths from local data
 */
export async function getAllPedestrianPaths(): Promise<PedestrianPath[]> {
  const paths: PedestrianPath[] = [];
  
  for (const [key, coordinates] of Object.entries(PEDESTRIAN_PATHS)) {
    const [from, to] = key.split("-");
    paths.push({
      from,
      to,
      coordinates: coordinates as Coordinate[],
    });
  }

  return paths;
}
