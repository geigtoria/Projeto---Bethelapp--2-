import { createUser } from "@/services/users"; // <-- novo import
import { MaterialIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, View } from "react-native";
import { Pressable } from "react-native-gesture-handler";

type Props = {
  onCreated?: (user: any) => void;
};

const TIPO_OPTIONS = [
  { key: "conselho", label: "Conselho" },
  { key: "ativo", label: "Ativo" },
  { key: "inativo", label: "Inativo" },
] as const;

export default function CadastroUsuarioCard({ onCreated }: Props) {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [cargo, setCargo] = useState("");
  const [senha, setSenha] = useState("");
  const [tipoUser, setTipoUser] = useState<typeof TIPO_OPTIONS[number]["key"]>("ativo");
  const [loading, setLoading] = useState(false);

  const validar = () => {
    if (!nome.trim() || !cpf.trim() || !cargo.trim() || !senha.trim() || !tipoUser) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return false;
    }
    if (!/^\d{11}$/.test(cpf)) {
      Alert.alert("Erro", "CPF deve ter 11 dígitos numéricos.");
      return false;
    }
    return true;
  };

  const salvar = async () => {
    if (!validar()) return;
    try {
      setLoading(true);
      const json = await createUser({
        nome,
        cpf,
        cargo,
        senha,
        tipo_user: tipoUser,
      });
      Alert.alert("Sucesso", "Usuário cadastrado!");
      setNome(""); setCpf(""); setCargo(""); setSenha(""); setTipoUser("ativo");
      onCreated?.(json);
    } catch (e: any) {
      Alert.alert("Erro", e.message ?? "Falha ao cadastrar usuário");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.card}>
      {/* Nome */}
      <View style={styles.inputContainer}>
        <MaterialIcons name="person" size={22} color="#6B6B6B" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Nome"
          value={nome}
          onChangeText={setNome}
          placeholderTextColor="#9A9A9A"
          autoCapitalize="words"
        />
      </View>

      {/* CPF */}
      <View style={styles.inputContainer}>
        <MaterialIcons name="badge" size={22} color="#6B6B6B" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="CPF (11 dígitos)"
          value={cpf}
          onChangeText={setCpf}
          placeholderTextColor="#9A9A9A"
          keyboardType="number-pad"
          maxLength={11}
        />
      </View>

      {/* Cargo */}
      <View style={styles.inputContainer}>
        <MaterialIcons name="work" size={22} color="#6B6B6B" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Cargo"
          value={cargo}
          onChangeText={setCargo}
          placeholderTextColor="#9A9A9A"
        />
      </View>

      {/* Senha */}
      <View style={styles.inputContainer}>
        <MaterialIcons name="lock" size={22} color="#6B6B6B" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          value={senha}
          onChangeText={setSenha}
          placeholderTextColor="#9A9A9A"
          secureTextEntry
        />
      </View>

      {/* Tipo de usuário */}
      <Text style={styles.label}>Tipo de Usuário</Text>
      <View style={styles.segment}>
        {TIPO_OPTIONS.map(opt => {
          const active = tipoUser === opt.key;
          return (
            <Pressable
              key={opt.key}
              onPress={() => setTipoUser(opt.key)}
              style={[styles.segmentBtn, active && styles.segmentBtnActive]}
            >
              <Text style={[styles.segmentText, active && styles.segmentTextActive]}>
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Botão salvar */}
      <Pressable style={[styles.button, loading && { opacity: 0.7 }]} onPress={salvar} disabled={loading}>
        {loading ? (
          <ActivityIndicator />
        ) : (
          <>
            <MaterialIcons name="save" size={20} color="#fff" />
            <Text style={styles.buttonText}>Salvar Usuário</Text>
          </>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", borderRadius: 16, padding: 16, elevation: 3 },
  inputContainer: {
    flexDirection: "row", alignItems: "flex-start", borderWidth: 1,
    borderColor: "#E6E6E6", borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10,
    marginBottom: 12, backgroundColor: "#FAFAFA",
  },
  icon: { marginRight: 8, marginTop: 2 },
  input: { flex: 1, fontSize: 16, color: "#222" },
  label: { marginBottom: 8, marginTop: 4, fontWeight: "600", color: "#333" },
  segment: { flexDirection: "row", gap: 8, marginBottom: 12 },
  segmentBtn: {
    flex: 1, paddingVertical: 10, borderRadius: 12, borderWidth: 1,
    borderColor: "#E0D6EE", alignItems: "center", backgroundColor: "#F6F1FF",
  },
  segmentBtnActive: { backgroundColor: "#4c075aff", borderColor: "#4c075aff" },
  segmentText: { color: "#5D3C9C", fontWeight: "600" },
  segmentTextActive: { color: "#fff" },
  button: {
    marginTop: 6, flexDirection: "row", gap: 8, alignItems: "center",
    justifyContent: "center", backgroundColor: "#4c075aff",
    paddingVertical: 14, borderRadius: 12,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
