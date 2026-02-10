import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.safeArea}>
        <View style={styles.content}>
          <Text style={styles.title}>Games</Text>

          <TouchableOpacity
            style={styles.gameCard}
            onPress={() => router.push("/game")}
          >
            <Text style={styles.gameTitle}>Tic Tac Toe</Text>
            <Text style={styles.gameDescription}>Play against AI</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  safeArea: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
    color: "#1a1a1a",
  },
  gameCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  gameTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#007AFF",
  },
  gameDescription: {
    fontSize: 14,
    color: "#666",
  },
});
