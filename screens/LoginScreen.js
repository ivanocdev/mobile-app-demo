import { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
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
      <Image source={require("../assets/icon.png")} style={styles.logo} />
      <Text style={styles.title}>Rackly Móvil</Text>
      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        placeholderTextColor={"#000"}
        autoCapitalize="none"
        onChangeText={setUsername}
      />

      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Contraseña"
          placeholderTextColor={"#000"}
          secureTextEntry={!showPassword}
          onChangeText={setPassword}
        />
        <TouchableOpacity
          style={styles.eyeButton}
          onPress={() => setShowPassword(!showPassword)}
        >
          <Text style={styles.eyeText}>{showPassword ? "👁️" : "👁️‍🗨️"}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          login(username, password, (errorMessage) =>
            showAlert({
              title: "Error de inicio de sesión",
              message: errorMessage || "Usuario o contraseña incorrectos",
              buttons: [{ text: "OK", onPress: () => setAlertVisible(false) }],
            })
          )
        }
      >
        <Text style={styles.buttonText}>Iniciar Sesión</Text>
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
  },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  logo: { width: 88, height: 88, borderRadius: 20, marginBottom: 16 },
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
  input: {
    width: "80%",
    height: 40,
    borderWidth: 1,
    marginVertical: 10,
    padding: 8,
    backgroundColor: "#fff",
    borderRadius: 8,
    color: "#000",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "80%",
    marginVertical: 10,
    color: "#000",
  },
  passwordInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    padding: 8,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    color: "#000",
  },
  eyeButton: {
    height: 40,
    width: 40,
    borderWidth: 1,
    borderLeftWidth: 0,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  eyeText: {
    fontSize: 18,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: { color: "white", fontSize: 16, fontWeight: "bold" },
});

export default LoginScreen;
