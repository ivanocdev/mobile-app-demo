import { Platform, StyleSheet, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AuthProvider } from "./context/AuthContext";
import MainNavigator from "./navigation/AppNavigator";

// The web build is a demo of a phone app: on wide screens keep it in a
// phone-sized column instead of stretching inputs and cards edge to edge.
const esWeb = Platform.OS === "web";

export default function App() {
  return (
    <GestureHandlerRootView style={styles.full}>
      <View style={esWeb ? styles.fondoWeb : styles.full}>
        <View style={esWeb ? styles.telefono : styles.full}>
          <AuthProvider>
            <MainNavigator />
          </AuthProvider>
        </View>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  full: { flex: 1 },
  fondoWeb: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#E9EBF0",
  },
  telefono: {
    flex: 1,
    width: "100%",
    maxWidth: 480,
    backgroundColor: "#F5F5F5",
    overflow: "hidden",
    shadowColor: "#101828",
    shadowOpacity: 0.12,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 0 },
  },
});
