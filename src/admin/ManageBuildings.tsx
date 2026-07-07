import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Building, getBuildings } from "../services/buildingService";

// Admin auth has been removed - Firebase is no longer used in this project
const adminLogout = async () => {
  throw new Error("Admin functionality requires Firebase backend setup");
};

const getCurrentUser = () => {
  return null; // No user in local data mode
};

const deleteBuilding = async (id: string) => {
  throw new Error("Delete operation not available in local data mode");
};

export default function ManageBuildingsScreen() {
  const router = useRouter();
  const [buildings, setBuildings] = useState<Building[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    checkAuth();
    loadBuildings();
  }, []);

  const checkAuth = () => {
    const user = getCurrentUser();
    if (!user) {
      router.replace("/admin/login");
    }
  };

  const loadBuildings = async () => {
    try {
      setLoading(true);
      const data = await getBuildings();
      setBuildings(data);
    } catch (error) {
      Alert.alert("Error", "Failed to load buildings");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadBuildings();
    setRefreshing(false);
  };

  const handleDelete = (buildingId: string, buildingName: string) => {
    Alert.alert(
      "Delete Building",
      `Are you sure you want to delete "${buildingName}"?`,
      [
        { text: "Cancel", onPress: () => {} },
        {
          text: "Delete",
          onPress: async () => {
            try {
              await deleteBuilding(buildingId);
              setBuildings(buildings.filter((b) => b.id !== buildingId));
              Alert.alert("Success", "Building deleted successfully");
            } catch (error) {
              Alert.alert("Error", "Failed to delete building");
            }
          },
          style: "destructive",
        },
      ]
    );
  };

  const handleLogout = async () => {
    try {
      await adminLogout();
      router.replace("/admin/login");
    } catch (error) {
      Alert.alert("Error", "Failed to logout");
    }
  };

  const renderBuilding = ({ item }: { item: Building }) => (
    <View style={styles.buildingCard}>
      <View style={styles.buildingInfo}>
        <Text style={styles.buildingName}>{item.name}</Text>
        <Text style={styles.buildingDescription}>{item.description}</Text>
        <View style={styles.buildingDetails}>
          <Text style={styles.detailText}>📍 {item.category}</Text>
          <Text style={styles.detailText}>
            📌 {item.latitude.toFixed(4)}, {item.longitude.toFixed(4)}
          </Text>
        </View>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.actionButton, styles.editButton]}
          onPress={() => router.push(`/admin/edit-building/${item.id}`)}
        >
          <Text style={styles.actionButtonText}>✏️ Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => handleDelete(item.id!, item.name)}
        >
          <Text style={styles.actionButtonText}>🗑️ Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color="#166534" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Manage Buildings</Text>
          <Text style={styles.subtitle}>Total: {buildings.length}</Text>
        </View>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutButtonText}>🚪 Logout</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/admin/add-building")}
      >
        <Text style={styles.addButtonText}>+ Add New Building</Text>
      </TouchableOpacity>

      <FlatList
        data={buildings}
        renderItem={renderBuilding}
        keyExtractor={(item) => item.id!}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#166534"
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContent}>
            <Text style={styles.emptyText}>No buildings found</Text>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => router.push("/admin/add-building")}
            >
              <Text style={styles.addButtonText}>+ Add First Building</Text>
            </TouchableOpacity>
          </View>
        }
      />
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

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
  },

  logoutButton: {
    backgroundColor: "#FEE2E2",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },

  logoutButtonText: {
    color: "#DC2626",
    fontWeight: "600",
    fontSize: 14,
  },

  addButton: {
    backgroundColor: "#166534",
    marginHorizontal: 20,
    marginVertical: 16,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },

  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },

  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  buildingCard: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#166534",
  },

  buildingInfo: {
    marginBottom: 12,
  },

  buildingName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },

  buildingDescription: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
  },

  buildingDetails: {
    marginTop: 8,
    flexDirection: "column",
    gap: 4,
  },

  detailText: {
    fontSize: 12,
    color: "#374151",
  },

  actions: {
    flexDirection: "row",
    gap: 8,
  },

  actionButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  editButton: {
    backgroundColor: "#DBEAFE",
  },

  deleteButton: {
    backgroundColor: "#FEE2E2",
  },

  actionButtonText: {
    fontWeight: "600",
    fontSize: 14,
  },

  emptyContent: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },

  emptyText: {
    fontSize: 16,
    color: "#9CA3AF",
    marginBottom: 20,
  },
});
