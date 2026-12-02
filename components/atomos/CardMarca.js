import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SvgUri } from "react-native-svg";
import { Feather } from "@expo/vector-icons";

// "HUERTA SOL" -> "HS", "ALVENTA" -> "AL"
const iniciales = (nombre = "") => {
  const palabras = nombre.trim().split(/\s+/);
  return (palabras.length > 1 ? palabras[0][0] + palabras[1][0] : nombre.slice(0, 2)).toUpperCase();
};

const CardMarca = ({ marca, onPress }) => {
  const [svgError, setSvgError] = useState(false);
  const mostrarLogo = Boolean(marca.logo) && marca.logo !== "-" && !svgError;
  // Brands may carry their own color; fall back to the app indigo.
  const color = marca.color || "#4338CA";

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(marca)}
      accessibilityRole="button"
      accessibilityLabel={`Ver productos de ${marca.nombre}`}
    >
      <View style={[styles.logo, { backgroundColor: `${color}1A` }]}>
        {mostrarLogo ? (
          <SvgUri
            uri={marca.logo}
            width="100%"
            height="100%"
            onError={() => setSvgError(true)}
          />
        ) : (
          <Text style={[styles.iniciales, { color }]}>{iniciales(marca.nombre)}</Text>
        )}
      </View>
      <View style={styles.textos}>
        <Text style={styles.nombre}>{marca.nombre}</Text>
        <Text style={styles.ayuda}>Ver productos e inventario</Text>
      </View>
      <Feather name="chevron-right" size={22} color="#98A2B3" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    width: "100%",
    backgroundColor: "white",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#EAECF0",
  },
  logo: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: "#EEF2FF",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  iniciales: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4338CA",
    letterSpacing: 0.5,
  },
  textos: {
    flex: 1,
  },
  nombre: {
    fontSize: 16,
    fontWeight: "700",
    color: "#101828",
  },
  ayuda: {
    marginTop: 2,
    fontSize: 13,
    color: "#667085",
  },
});

export default CardMarca;
