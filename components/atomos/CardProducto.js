import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import {
  FontAwesome,
  FontAwesome6,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

const CardProducto = ({
  producto,
  onHistorialPress,
  onPisoPress,
  onSueltoPress,
}) => {
  const cajasEsArray = Array.isArray(producto.cajas);
  const cantidadPiso = Array.isArray(producto.piso)
    ? producto.piso.reduce((total, item) => total + (item.cantidad || 0), 0)
    : 0;

  const cantidadSuelto = Array.isArray(producto.suelto)
    ? producto.suelto.reduce((total, item) => total + (item.cantidad || 0), 0)
    : 0;

  const cantidadTarimas = cajasEsArray
    ? producto.cajas.filter((caja) => caja.cantidad > 0).length
    : 0;

  const registrosSuelto = Array.isArray(producto.suelto)
    ? producto.suelto.length
    : 0;

  const registrosPiso = Array.isArray(producto.piso) ? producto.piso.length : 0;

  const totalTarimasConSuelto = cantidadTarimas + registrosSuelto;

  const cantidadRack = cajasEsArray
    ? producto.cajas.reduce((total, item) => total + (item.cantidad || 0), 0)
    : 0;

  const total = cantidadPiso + cantidadSuelto + cantidadRack;

  const racks =
    producto.cajas && producto.cajas.length > 0
      ? [
          ...new Set(
            producto.cajas
              .filter((caja) => caja.cantidad > 0)
              .map((caja) => caja.racks?.codigo_rack)
              .filter(Boolean)
          ),
        ].join(", ") || "Sin rack"
      : "Sin rack";

  const cifras = [
    { etiqueta: "Total", valor: total || 0, destacada: true },
    { etiqueta: "Tarimas", valor: totalTarimasConSuelto || 0 },
    { etiqueta: "En rack", valor: cantidadRack || 0 },
    { etiqueta: "Piso", valor: cantidadPiso },
    { etiqueta: "Sueltos", valor: cantidadSuelto },
  ];

  // Same names as the screens they open (Tarimas, Suelto, Piso).
  const acciones = [
    { etiqueta: "Tarimas", icono: <FontAwesome name="cube" size={14} color="#4338CA" />, onPress: onHistorialPress },
    { etiqueta: "Suelto", icono: <MaterialCommunityIcons name="elevator-up" size={16} color="#4338CA" />, onPress: onSueltoPress },
    { etiqueta: "Piso", icono: <FontAwesome6 name="truck-ramp-box" size={14} color="#4338CA" />, onPress: onPisoPress },
  ];

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.codigo}>#{producto.codigo}</Text>
        <Text style={styles.rack} numberOfLines={1}>
          {racks}
        </Text>
      </View>

      <Text style={styles.nombre} numberOfLines={2}>
        {producto.nombre}
      </Text>

      <View style={styles.cifras}>
        {cifras.map((c) => (
          <View key={c.etiqueta} style={styles.cifra}>
            <Text style={styles.cifraEtiqueta}>{c.etiqueta}</Text>
            <Text style={[styles.cifraValor, c.destacada && styles.cifraDestacada]}>
              {c.valor}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.acciones}>
        {acciones.map((a) => (
          <TouchableOpacity
            key={a.etiqueta}
            style={styles.accion}
            onPress={() => a.onPress(producto)}
            accessibilityRole="button"
            accessibilityLabel={`Ver ${a.etiqueta.toLowerCase()} de ${producto.nombre}`}
          >
            {a.icono}
            <Text style={styles.accionTexto}>{a.etiqueta}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 16,
    marginVertical: 6,
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: "#EAECF0",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 6,
  },
  codigo: {
    fontSize: 13,
    fontWeight: "700",
    color: "#4338CA",
  },
  rack: {
    flexShrink: 1,
    fontSize: 12,
    fontWeight: "600",
    color: "#475467",
    backgroundColor: "#F2F4F7",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: "hidden",
  },
  nombre: {
    fontSize: 16,
    fontWeight: "600",
    color: "#101828",
    marginBottom: 12,
    lineHeight: 21,
  },
  cifras: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cifra: {
    alignItems: "center",
    minWidth: 52,
  },
  cifraEtiqueta: {
    fontSize: 11,
    color: "#667085",
    marginBottom: 2,
  },
  cifraValor: {
    fontSize: 17,
    fontWeight: "700",
    color: "#344054",
  },
  cifraDestacada: {
    color: "#4338CA",
  },
  acciones: {
    flexDirection: "row",
    gap: 8,
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#F2F4F7",
  },
  accion: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#EEF2FF",
  },
  accionTexto: {
    fontSize: 13,
    fontWeight: "600",
    color: "#4338CA",
  },
});

export default CardProducto;
