import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ActivityIndicator,
  StyleSheet,
  Alert,
  FlatList,
  TouchableOpacity
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { ScrollView } from "react-native";
import * as Location from "expo-location";

export default function Localizar() {
  const [nome, setNome] = useState("");
  const [endereco, setEndereco] = useState("");
  const [usuarios, setUsuarios] = useState([]); // vários cadastros, arrays
  const [carregando, setCarregando] = useState(false);

  // Função para cadastrar e geocodificar
  const cadastrarUsuario = async () => {
    if (!nome || !endereco) {
      Alert.alert("Atenção", "Preencha todos os campos!");
      return;
    }

    setCarregando(true);

    try {
      // Pede permissão
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permissão negada para acessar localização!");
        setCarregando(false);
        return;
      }

      // Converte endereço -> coordenadas
      const resultado = await Location.geocodeAsync(endereco);

      if (resultado.length === 0) {
        Alert.alert("Endereço não encontrado!");
        setCarregando(false);
        return;
      }

      const { latitude, longitude } = resultado[0];

      // Cria objeto de usuário
      const novoUsuario = {
        id: Date.now().toString(),
        nome,
        endereco,
        coordenadas: { latitude, longitude },
      };

      // Adiciona à lista
      setUsuarios((prev) => [...prev, novoUsuario]);

      // Limpa campos
      setNome("");
      setEndereco("");

      Alert.alert(
        "Sucesso!",
        `Usuário cadastrado:\n${novoUsuario.nome}\n(${latitude.toFixed(
          4
        )}, ${longitude.toFixed(4)})`
      );
    } catch (erro) {
      console.log(erro);
      Alert.alert("Erro", "Não foi possível localizar o endereço!");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro com Múltiplos Usuários</Text>

      <TextInput
        placeholder="Nome completo"
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholderTextColor="#ddd"
      />

      <TextInput
        placeholder="Endereço (Rua, Número, Cidade, Estado)"
        style={styles.input}
        value={endereco}
        onChangeText={setEndereco}
        placeholderTextColor="#ddd"
      />

      <TouchableOpacity
        style={[styles.button, carregando && styles.buttonDisabled]}
        onPress={cadastrarUsuario}
        disabled={carregando}
      >
        <Text style={styles.buttonText}>
          {carregando ? "Cadastrando..." : "Cadastrar e Localizar"}
        </Text>
      </TouchableOpacity>


      {carregando && (
        <ActivityIndicator size="large" color="#fff" style={{ marginTop: 20 }} />
      )}

      {/* Mapa mostrando todos os marcadores/pins */}
      {usuarios.length > 0 && (
        <View style={{ flex: 1, width: "100%", marginTop: 20 }}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: usuarios[usuarios.length - 1].coordenadas.latitude,
              longitude: usuarios[usuarios.length - 1].coordenadas.longitude,
              latitudeDelta: 0.05,
              longitudeDelta: 0.05,
            }}
          >
            {usuarios.map((user) => (
              <Marker
                key={user.id}
                coordinate={user.coordenadas}
                title={user.nome}
                description={user.endereco}
                pinColor="#222"
              />
            ))}
          </MapView>
        </View>
      )}

      {/* Lista dos usuários cadastrados(ao final da página) */}
  {usuarios.length > 0 && (
  <View style={styles.listContainer}>
    <Text style={styles.listTitle}>📍 Usuários Cadastrados</Text>

    <FlatList
      data={usuarios}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ paddingBottom: 10 }}
      renderItem={({ item }) => (
        <View style={styles.userCard}>
          <Text style={styles.userName}>{item.nome}</Text>
          <Text style={styles.userAddress}>{item.endereco}</Text>
          <Text style={styles.userCoords}>
            ({item.coordenadas.latitude.toFixed(4)}, {item.coordenadas.longitude.toFixed(4)})
          </Text>
        </View>
      )}
    />
  </View>
  
)}
    </View>
  </ScrollView>);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#743838ff",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#fff",
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    color: "#fff",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#945858ff",
    color: "#fff",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  map: {
    width: "100%",
    height: 300,
    borderRadius: 8,
  },
  listItem: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 4,
  },
  button: {
  backgroundColor: "#222",
  paddingVertical: 14,
  borderRadius: 8,
  alignItems: "center",
  justifyContent: "center",
  marginTop: 10,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.3,
  shadowRadius: 3,
  elevation: 3, 
},
buttonDisabled: {
  backgroundColor: "#555",
},
buttonText: {
  color: "#fff",
  fontSize: 18,
  fontWeight: "bold",
  textTransform: "uppercase",
},
listContainer: {
  backgroundColor: "rgba(255, 255, 255, 0.1)",
  padding: 12,
  borderRadius: 10,
  marginTop: 20,
  borderWidth: 1,
  borderColor: "rgba(255, 255, 255, 0.2)",
  maxHeight: 220, 
},
listTitle: {
  fontSize: 20,
  fontWeight: "bold",
  color: "#fff",
  marginBottom: 10,
  textAlign: "center",
  borderBottomWidth: 1,
  borderColor: "rgba(255,255,255,0.3)",
  paddingBottom: 5,
},
userCard: {
  backgroundColor: "rgba(255, 255, 255, 0.15)",
  borderRadius: 8,
  padding: 10,
  marginBottom: 8,
},
userName: {
  color: "#fff",
  fontWeight: "bold",
  fontSize: 16,
  marginBottom: 3,
},
userAddress: {
  color: "#eee",
  fontSize: 14,
  marginBottom: 2,
},
userCoords: {
  color: "#ccc",
  fontSize: 12,
  fontStyle: "italic",
},

});
