import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

const MapsButton = () => {
  const navigation = useNavigation();

    const handleCad = () => {
    navigation.navigate("Localizar");
  };

  const handleMaps = () => {
    navigation.navigate("Maps");
  };

  const handleCamera = () => {
    navigation.navigate("Camera");
  }
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={handleCad}>
        <Text style={styles.buttonText}>Localize um Endereço</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={handleMaps}>
        <Text style={styles.buttonText}>Acesse sua Localização Atual</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={handleCamera}>
        <Text style={styles.buttonText}>Ir para a Câmera</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MapsButton;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#743838ff",
  },
  button: {
    padding: 10,
    backgroundColor: "#0d040fff",
    borderRadius: 10,
    width: "70%",
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});
