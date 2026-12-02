import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useContext } from "react";
import { Feather } from "@expo/vector-icons";
import { AuthContext } from "../context/AuthContext";
import { useUsuarios } from "../hooks/useUsuarios";

// "Martín Ochoa" -> "MO"
const iniciales = (nombre = "") =>
  nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();

const UserHomeScreen = () => {
  const { logout, user } = useContext(AuthContext);
  const { usuarioActual } = useUsuarios();

  const nombre =
    usuarioActual?.nombres ||
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Usuario";
  const correo = usuarioActual?.correo || user?.email || "";
  const rol = usuarioActual?.roles?.nombre;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarTexto}>{iniciales(nombre) || "U"}</Text>
        </View>
        <Text style={styles.nombre}>{nombre}</Text>
        {rol && (
          <View style={styles.rol}>
            <Text style={styles.rolTexto}>{rol}</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.tarjeta}>
          <View style={styles.fila}>
            <Feather name="mail" size={18} color="#667085" />
            <View style={styles.filaTextos}>
              <Text style={styles.etiqueta}>Correo</Text>
              <Text style={styles.valor}>{correo || "—"}</Text>
            </View>
          </View>
          {usuarioActual?.telefono ? (
            <View style={[styles.fila, styles.filaBorde]}>
              <Feather name="phone" size={18} color="#667085" />
              <View style={styles.filaTextos}>
                <Text style={styles.etiqueta}>Teléfono</Text>
                <Text style={styles.valor}>{usuarioActual.telefono}</Text>
              </View>
            </View>
          ) : null}
        </View>

        <TouchableOpacity
          style={styles.salir}
          onPress={logout}
          accessibilityRole="button"
        >
          <Feather name="log-out" size={18} color="#B42318" />
          <Text style={styles.salirTexto}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    backgroundColor: "#4338CA",
    alignItems: "center",
    paddingTop: 48,
    paddingBottom: 28,
    paddingHorizontal: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255, 255, 255, 0.18)",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.5)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  avatarTexto: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  nombre: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  rol: {
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.18)",
  },
  rolTexto: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  content: {
    padding: 16,
    gap: 16,
  },
  tarjeta: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#EAECF0",
    paddingHorizontal: 16,
  },
  fila: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
  },
  filaBorde: {
    borderTopWidth: 1,
    borderTopColor: "#EAECF0",
  },
  filaTextos: {
    flex: 1,
  },
  etiqueta: {
    fontSize: 12,
    color: "#667085",
  },
  valor: {
    marginTop: 2,
    fontSize: 15,
    color: "#101828",
  },
  salir: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FDA29B",
    backgroundColor: "#FFFFFF",
  },
  salirTexto: {
    fontSize: 15,
    fontWeight: "600",
    color: "#B42318",
  },
});

export default UserHomeScreen;
