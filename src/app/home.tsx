import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import * as Location from "expo-location";
import MapView, {
  Marker,
  Polygon,
  Polyline,
} from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import { CampusBoundary, getCampusBoundary } from "../services/boundaryService";
import { Building, getBuildings } from "../services/buildingService";

// Default campus region (fallback if not found in Firestore)
const DEFAULT_CAMPUS_REGION = {
  latitude: -6.88648,
  longitude: 39.15625,
  latitudeDelta: 0.002,
  longitudeDelta: 0.002,
};

// Fallback sample buildings (used if Firebase is not configured)
const FALLBACK_BUILDINGS: Building[] = [
  {
    id: "1",
    name: "Main Library",
    description: "Central library with study areas",
    latitude: -6.88648,
    longitude: 39.15625,
    category: "Library",
  },
  {
    id: "2",
    name: "Student Center",
    description: "Hub for student activities",
    latitude: -6.88620,
    longitude: 39.15650,
    category: "Center",
  },
  {
    id: "3",
    name: "Science Block",
    description: "Science laboratories and classrooms",
    latitude: -6.88670,
    longitude: 39.15600,
    category: "Academic",
  },
];

// Fallback campus boundary
const FALLBACK_BOUNDARY: CampusBoundary = {
  id: "boundary",
  coordinates: [
    { latitude: -6.88700, longitude: 39.15550 },
    { latitude: -6.88700, longitude: 39.15700 },
    { latitude: -6.88600, longitude: 39.15700 },
    { latitude: -6.88600, longitude: 39.15550 },
  ],
};

export default function HomeScreen() {
  const [location, setLocation] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [buildings, setBuildings] = useState<Building[]>([]);
  const [campusBoundary, setCampusBoundary] = useState<CampusBoundary | null>(null);
  const [loading, setLoading] = useState(true);
  const [mapRegion, setMapRegion] = useState(DEFAULT_CAMPUS_REGION);

  const filteredBuildings = buildings.filter((building) =>
    building.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    building.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleGetDirections = () => {
    if (!location) {
      Alert.alert("Error", "Unable to get your current location");
      return;
    }

    if (!selectedBuilding) {
      Alert.alert("Error", "Please select a building first");
      return;
    }

    // Route is displayed via Polyline on the map
    Alert.alert("Route Displayed", `Showing route to ${selectedBuilding.name}`);
  };

  // Load campus data from Firestore
  useEffect(() => {
    loadCampusData();
    getCurrentLocation();
  }, []);

  const loadCampusData = async () => {
    try {
      setLoading(true);
      
      // Fetch buildings
      let buildingsData = FALLBACK_BUILDINGS;
      try {
        const fetchedBuildings = await getBuildings();
        if (fetchedBuildings && fetchedBuildings.length > 0) {
          buildingsData = fetchedBuildings;
        }
      } catch (firebaseError) {
        console.warn("Firebase not configured or unavailable, using sample data:", firebaseError);
      }
      setBuildings(buildingsData);

      // Fetch campus boundary
      let boundaryData = FALLBACK_BOUNDARY;
      try {
        const fetchedBoundary = await getCampusBoundary();
        if (fetchedBoundary) {
          boundaryData = fetchedBoundary;
        }
      } catch (firebaseError) {
        console.warn("Could not fetch boundary, using sample data");
      }
      setCampusBoundary(boundaryData);
    } catch (error) {
      console.error("Error loading campus data:", error);
      // Use fallback data on error
      setBuildings(FALLBACK_BUILDINGS);
      setCampusBoundary(FALLBACK_BOUNDARY);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        console.warn("Location permission not granted");
        return;
      }

      let currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation.coords);
    } catch (error) {
      console.warn("Could not get location:", error);
      // Don't block the screen if location fails
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {loading ? (
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color="#166534" />
          <Text style={styles.loadingText}>Loading Campus Data...</Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Hello,</Text>
              <Text style={styles.subGreeting}>
                What would you like to find?
              </Text>
            </View>

            <TouchableOpacity style={styles.notificationButton}>
              <Text style={styles.notificationIcon}>🔔</Text>
            </TouchableOpacity>
          </View>

          {/* Search */}
          <View style={styles.searchContainer}>
            <TextInput
              placeholder="Search for buildings, places..."
              placeholderTextColor="#9CA3AF"
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />

            <Text style={styles.searchIcon}>🔍</Text>
          </View>

          {/* Search Results */}
          {searchQuery.length > 0 && (
            <View style={styles.searchResultsContainer}>
              {filteredBuildings.length > 0 ? (
                filteredBuildings.map((building) => (
                  <TouchableOpacity
                    key={building.id}
                    style={[
                      styles.searchResultItem,
                      selectedBuilding?.id === building.id && styles.selectedResultItem,
                    ]}
                    onPress={() => setSelectedBuilding(building)}
                  >
                    <View>
                      <Text style={styles.resultName}>{building.name}</Text>
                      <Text style={styles.resultDescription}>
                        {building.description}
                      </Text>
                    </View>
                    {selectedBuilding?.id === building.id && (
                      <Text style={styles.checkmark}>✓</Text>
                    )}
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={styles.noResultsText}>
                  No buildings found matching "{searchQuery}"
                </Text>
              )}
            </View>
          )}

          {/* Directions Button */}
          {selectedBuilding && (
            <View style={styles.directionsButtonContainer}>
              <View style={styles.selectedBuildingInfo}>
                <Text style={styles.selectedBuildingText}>📍 {selectedBuilding.name}</Text>
              </View>
              <TouchableOpacity
                style={styles.directionsButton}
                onPress={handleGetDirections}
              >
                <Text style={styles.directionsButtonIcon}>🧭</Text>
                <Text style={styles.directionsButtonText}>Get Directions</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Map Preview */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Campus Map</Text>
          </View>

          <View style={styles.mapCard}>
            <MapView
              style={styles.map}
              mapType="hybrid"
              showsUserLocation
              showsMyLocationButton
              followsUserLocation
              minZoomLevel={12}
              maxZoomLevel={30}
              initialRegion={mapRegion}
            >
              {/* Campus Boundary Polygon */}
              {campusBoundary && campusBoundary.coordinates && (
                <Polygon
                  coordinates={campusBoundary.coordinates}
                  strokeColor="#ddff00"
                  fillColor="rgba(22, 101, 52, 0.2)"
                  strokeWidth={3}
                />
              )}

              {/* Route Polyline */}
              {selectedBuilding && location && (
                <Polyline
                  coordinates={[
                    {
                      latitude: location.latitude,
                      longitude: location.longitude,
                    },
                    {
                      latitude: selectedBuilding.latitude,
                      longitude: selectedBuilding.longitude,
                    },
                  ]}
                  strokeColor="#FF6B00"
                  strokeWidth={6}
                  lineDashPattern={[5, 5]}
                />
              )}

              {/* User Current Location */}
              {location && (
                <Marker
                  coordinate={{
                    latitude: location.latitude,
                    longitude: location.longitude,
                  }}
                  title="You are here"
                  description="Current Location"
                  pinColor="blue"
                />
              )}

              {/* Campus Buildings */}
              {(searchQuery.length > 0 ? filteredBuildings : buildings).map((building) => (
                <Marker
                  key={building.id}
                  coordinate={{
                    latitude: building.latitude,
                    longitude: building.longitude,
                  }}
                  title={building.name}
                  description={building.description}
                  pinColor={selectedBuilding?.id === building.id ? "red" : "green"}
                />
              ))}
            </MapView>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#6B7280",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  greeting: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
  },

  subGreeting: {
    fontSize: 15,
    color: "#6B7280",
    marginTop: 5,
  },

  notificationButton: {
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },

  notificationIcon: {
    fontSize: 20,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    marginHorizontal: 20,
    marginTop: 25,
    borderRadius: 18,
    paddingHorizontal: 18,
    height: 58,
  },

  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#111827",
  },

  searchIcon: {
    fontSize: 18,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 30,
    marginBottom: 16,
    paddingHorizontal: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },

  viewAll: {
    fontSize: 14,
    fontWeight: "600",
    color: "#166534",
  },

  quickAccessContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },

  quickCard: {
    width: 75,
    height: 90,
    backgroundColor: "#F9FAFB",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  quickIcon: {
    fontSize: 28,
    marginBottom: 8,
  },

  quickText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
  },

mapCard: {
  marginHorizontal: 20,
  borderRadius: 25,
  overflow: "hidden",
  height: 500,
},

  map: {
    flex: 1,
  },



  locationCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 18,
    borderRadius: 20,
  },

  locationInfo: {
    flexDirection: "row",
    alignItems: "center",
  },

  locationIcon: {
    fontSize: 24,
    marginRight: 14,
  },

  locationTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },

  locationSubtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 4,
  },

  arrow: {
    fontSize: 28,
    color: "#9CA3AF",
  },

  searchResultsContainer: {
    marginHorizontal: 20,
    marginTop: 12,
    backgroundColor: "#F9FAFB",
    borderRadius: 15,
    maxHeight: 300,
  },

  searchResultItem: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  resultName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  resultDescription: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 3,
  },

  noResultsText: {
    fontSize: 14,
    color: "#9CA3AF",
    paddingVertical: 16,
    paddingHorizontal: 16,
    textAlign: "center",
  },

  selectedResultItem: {
    backgroundColor: "#DBEAFE",
    borderLeftWidth: 4,
    borderLeftColor: "#166534",
  },

  checkmark: {
    fontSize: 18,
    color: "#166534",
    fontWeight: "bold",
    marginLeft: "auto",
  },

  directionsButtonContainer: {
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 16,
    backgroundColor: "#ECFDF5",
    borderRadius: 15,
    padding: 16,
    borderWidth: 2,
    borderColor: "#166534",
  },

  selectedBuildingInfo: {
    marginBottom: 12,
  },

  selectedBuildingText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#166534",
  },

  directionsButton: {
    backgroundColor: "#166534",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  directionsButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },

  directionsButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});