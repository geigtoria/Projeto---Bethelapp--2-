import CadastroUsuarioCard from "@/components/CadastroUser";
import BeautifulView from "@/components/layout/BeautifulView";
import LoadingView from "@/components/layout/LoadingView";
import useUser from "@/hooks/useUser";
import useWait from "@/hooks/useWait";
import { findAllUsers } from "@/services/users";
import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Usuarios() {
  const user = useUser();
  const { value: usuarios, loading, error, setWith } = useWait(findAllUsers);

  if (loading) return <LoadingView />;
  if (error) {
    return (
      <BeautifulView>
        <Text style={styles.error}>Erro ao carregar usuários</Text>
      </BeautifulView>
    );
  }

  return (
    <BeautifulView>
      <FlatList
        data={usuarios ?? []}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        
        ListHeaderComponent={
          user?.tipo_user === "conselho" ? (
            <View style={styles.headerWrap}>
              <CadastroUsuarioCard
                onCreated={async () => {
                  try {
                    const novosUsuarios = await findAllUsers();
                    setWith(() => novosUsuarios); // atualiza sem apagar antes
                  } catch (err) {
                    console.error("Erro ao recarregar usuários:", err);
                  }
                }}
              />
            </View>
          ) : null
        }

        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.nome}</Text>
            <Text style={styles.cargo}>{item.cargo}</Text>
            <Text style={styles.tipo}>{item.tipo_user}</Text>
          </View>
        )}

        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum usuário encontrado</Text>
        }
        ListFooterComponent={<View style={{ height: 16 }} />}
      />
    </BeautifulView>
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 12 },
  headerWrap: { marginBottom: 8 },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  name: { fontWeight: "bold", fontSize: 16, marginBottom: 4, color: "#222" },
  cargo: { color: "#666" },
  tipo: { marginTop: 4, fontSize: 12, color: "#888" },
  empty: { textAlign: "center", marginTop: 20, color: "#888" },
  error: { textAlign: "center", marginTop: 20, color: "red" },
});
