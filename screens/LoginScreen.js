import { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { AuthContext } from "../context/AuthContext";
import { isDemo } from "../api/client";
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from "../demo/seed";
import CustomAlert from "../components/atomos/Alertas/CustomAlert";

const LoginScreen = () => {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertProps, setAlertProps] = useState({
    title: "",
    message: "",
    buttons: [],
  });

  const showAlert = ({ title, message, buttons }) => {
    setAlertProps({ title, message, buttons });
    setAlertVisible(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <Image source={require("../assets/icon.png")} style={styles.logo} />
        <Text style={styles.title}>Rackly Móvil</Text>
        <Text style={styles.subtitle}>Inventario y surtido desde el piso del almacén</Text>

        <TextInput
          style={styles.input}
          placeholder="Correo electrónico"
          placeholderTextColor="#98A2B3"
          autoCapitalize="none"
          keyboardType="email-address"
          accessibilityLabel="Correo electrónico"
          onChangeText={setUsername}
        />
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.input, styles.passwordInput]}
            placeholder="Contraseña"
            placeholderTextColor="#98A2B3"
            secureTextEntry={!showPassword}
            accessibilityLabel="Contraseña"
            onChangeText={setPassword}
          />
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPassword(!showPassword)}
            accessibilityRole="button"
            accessibilityLabel={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            <Feather name={showPassword ? "eye-off" : "eye"} size={20} color="#667085" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.button}
          accessibilityRole="button"
          onPress={() =>
            login(username, password, (errorMessage) =>
              showAlert({
                title: "Error de inicio de sesión",
                // Supabase answers in English; show the common case in Spanish.
                message:
                  !errorMessage || /invalid login/i.test(errorMessage)
                    ? "Correo o contraseña incorrectos."
                    : errorMessage,
                buttons: [{ text: "OK", onPress: () => setAlertVisible(false) }],
              })
            )
          }
        >
          <Text style={styles.buttonText}>Iniciar sesión</Text>
        </TouchableOpacity>

        {isDemo && (
          <View style={styles.demoBox}>
            <Text style={styles.demoTitle}>Probar la demo como:</Text>
            <View style={styles.demoRow}>
              {DEMO_ACCOUNTS.map((acc) => (
                <TouchableOpacity
                  key={acc.email}
                  style={styles.demoChip}
                  onPress={() => login(acc.email, DEMO_PASSWORD)}
                >
                  <Text style={styles.demoChipText}>{acc.role}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </View>

      <CustomAlert
        visible={alertVisible}
        title={alertProps.title}
        message={alertProps.message}
        buttons={alertProps.buttons}
        onClose={() => setAlertVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 24,
  },
  form: {
    width: "100%",
    maxWidth: 360,
    alignItems: "center",
  },
  logo: { width: 80, height: 80, borderRadius: 20, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: "700", color: "#101828" },
  subtitle: {
    marginTop: 4,
    marginBottom: 24,
    fontSize: 14,
    color: "#667085",
    textAlign: "center",
  },
  input: {
    width: "100%",
    height: 48,
    borderWidth: 1,
    borderColor: "#D0D5DD",
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 12,
    backgroundColor: "#fff",
    fontSize: 16,
    color: "#101828",
  },
  passwordContainer: {
    width: "100%",
    justifyContent: "center",
  },
  passwordInput: {
    paddingRight: 48,
  },
  eyeButton: {
    position: "absolute",
    right: 4,
    top: 4,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    width: "100%",
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4F46E5",
    borderRadius: 12,
    marginTop: 4,
  },
  buttonText: { color: "white", fontSize: 16, fontWeight: "600" },
  demoBox: { marginTop: 28, alignItems: "center", gap: 10 },
  demoTitle: { color: "#64748b", fontSize: 13 },
  demoRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8 },
  demoChip: {
    borderWidth: 1,
    borderColor: "rgba(79,70,229,0.4)",
    backgroundColor: "rgba(79,70,229,0.08)",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
  },
  demoChipText: { color: "#4F46E5", fontWeight: "600" },
});

export default LoginScreen;
