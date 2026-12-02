import React from "react";
import { TextInput, StyleSheet, View } from "react-native";
import { Feather } from "@expo/vector-icons";

const InputSearch = ({ value, onChangeText, placeholder }) => {
  return (
    <View style={styles.campo}>
      <Feather name="search" size={18} color="#98A2B3" style={styles.icono} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        // Gray placeholder: a dark one reads like text the user already typed.
        placeholderTextColor="#98A2B3"
        accessibilityLabel={placeholder}
        returnKeyType="search"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  campo: {
    justifyContent: "center",
  },
  icono: {
    position: "absolute",
    left: 14,
    zIndex: 1,
  },
  input: {
    height: 46,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingLeft: 42,
    paddingRight: 16,
    fontSize: 16,
    color: "#101828",
    borderWidth: 1,
    borderColor: "#D0D5DD",
  },
});

export default InputSearch;
