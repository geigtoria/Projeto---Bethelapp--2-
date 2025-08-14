import useUser from "@/hooks/useUser";
import { createEvento } from "@/services/eventos";
import { saveUser } from "@/storage/user";
import { getInitialsName } from "@/utils/tools";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TextInput, View } from "react-native";
import { Pressable } from "react-native-gesture-handler";

export default function CadastroEvento({ onCreated }) {
  const user = useUser();

  const [titulo, setTitulo] = useState("");
  const [local, setLocal] = useState("");
  const [horario, setHorario] = useState(""); // HH:mm
  const [data, setData] = useState("");       // dd/mm/aaaa
  const [traje, setTraje] = useState("");
  const [saving, setSaving] = useState(false);

  const validaData = (v) =>
    /^(0?[1-9]|[12][0-9]|3[01])\/(0?[1-9]|1[0-2])\/\d{4}$/.test(v);

  const validaHora = (v) =>
    /^([01]\d|2[0-3]):([0-5]\d)$/.test(v);

  const toIsoFromBRDateTime = (dataBR, horaHM) => {
    const [d, m, y] = dataBR.split("/").map(Number);
    const [hh, mm] = horaHM.split(":").map(Number);
    const dt = new Date(y, (m ?? 1) - 1, d, hh, mm, 0);
    return dt.toISOString();
  };

  const handleEnviar = async () => {
    if (!titulo.trim() || !local.trim() || !horario.trim() || !data.trim() || !traje.trim()) {
      return Alert.alert("Erro", "Preencha todos os campos.");
    }
    if (!validaData(data)) {
      return Alert.alert("Erro", "Data inválida. Use o formato dd/mm/aaaa.");
    }
    if (!validaHora(horario)) {
      return Alert.alert("Erro", "Horário inválido. Use o formato HH:mm.");
    }
    if (!user?.id) {
      return Alert.alert("Erro", "Usuário não identificado.");
    }

    const quando_iso = toIsoFromBRDateTime(data, horario);

    setSaving(true);
    try {
      console.log("📤 Enviando evento:", {
        titulo,
        local,
        horario,
        data: quando_iso,
        traje,
        usuario_id: user.id
      });

      const novo = await createEvento({
        titulo,
        local,
        horario,
        data: quando_iso,
        traje,
        usuario_id: user.id
      });

      console.log("📥 Resposta da API:", novo);

      setTitulo("");
      setLocal("");
      setHorario("");
      setData("");
      setTraje("");

      // Atualiza a lista na tela de Eventos
      onCreated?.(novo);

      Alert.alert("Sucesso", "Evento cadastrado!");
    } catch (e) {
      console.error("❌ Erro ao cadastrar evento:", e);
      Alert.alert("Erro", e?.response?.data?.message ?? "Não foi possível cadastrar o evento.");
    } finally {
      setSaving(false);
    }
  };

  const onLogoff = () => {
    saveUser(null);
    router.replace("/(public)");
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={require("@/assets/images/logo.png")} style={styles.logo} />
        <View style={styles.headerTextContainer}>
          <Text style={styles.appName}>BethelApp</Text>
          <Pressable style={styles.profileCircle} onPress={onLogoff}>
            <Text style={styles.profileInitial}>{getInitialsName(user?.nome)}</Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.title}>Novo Evento</Text>
      <Text style={styles.subtitle}>Informe os dados do evento</Text>

      <InputField icon="title" placeholder="Título do evento" value={titulo} setValue={setTitulo} />
      <InputField icon="place" placeholder="Local" value={local} setValue={setLocal} />
      <InputField icon="event" placeholder="Data (dd/mm/aaaa)" keyboardType="number-pad" maxLength={10} value={data} setValue={setData} />
      <InputField icon="schedule" placeholder="Horário (HH:mm)" keyboardType="number-pad" maxLength={5} value={horario} setValue={setHorario} />
      <InputField icon="label" placeholder="Traje (ex.: Esporte fino)" value={traje} setValue={setTraje} />

      <Pressable style={styles.button} onPress={handleEnviar} disabled={saving}>
        {saving ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <>
            <MaterialIcons name="send" size={22} color="#fff" />
            <Text style={styles.buttonText}>Publicar Evento</Text>
          </>
        )}
      </Pressable>
    </View>
  );
}

function InputField({ icon, placeholder, value, setValue, keyboardType = "default", maxLength }) {
  return (
    <View style={styles.inputContainer}>
      <MaterialIcons name={icon} size={22} color="#6B6B6B" style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={setValue}
        keyboardType={keyboardType}
        maxLength={maxLength}
        placeholderTextColor="#9A9A9A"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    marginBottom: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  logo: { width: 40, height: 40, marginRight: 10 },
  headerTextContainer: {
    flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center",
  },
  appName: { color: "#000", fontWeight: "bold", fontSize: 20 },
  profileCircle: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: "#5D3C9C",
    justifyContent: "center", alignItems: "center",
  },
  profileInitial: { color: "#fff", fontWeight: "bold" },
  title: { fontSize: 18, color: "#000", fontWeight: "bold", marginBottom: 6 },
  subtitle: { color: "#333", marginBottom: 16 },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: "#E6E6E6",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    backgroundColor: "#FAFAFA",
  },
  icon: { marginRight: 8, marginTop: 2 },
  input: { flex: 1, fontSize: 16, color: "#222" },
  button: {
    marginTop: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4c075aff",
    paddingVertical: 14,
    borderRadius: 12,
    gap: 6,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
