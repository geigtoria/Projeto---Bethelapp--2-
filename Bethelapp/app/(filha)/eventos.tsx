import CadastroEvento from "@/components/CadastroEvento";
import CardEvento from "@/components/CardEvento";
import BeautifulView from "@/components/layout/BeautifulView";
import LoadingView from "@/components/layout/LoadingView";
import useUser from "@/hooks/useUser";
import useWait from "@/hooks/useWait";
import { findEventos } from "@/services/eventos";
import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Eventos() {
  const user = useUser();
  const { value, loading, error, setWith } = useWait(findEventos);

  if (loading || error) {
    return <LoadingView />;
  }

  const eventos = value ?? [];

  return (
    <BeautifulView>
      <FlatList
        data={eventos}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        
        ListHeaderComponent={
          user?.tipo_user === "conselho" ? (
            <View style={styles.headerWrap}>
              <CadastroEvento
                onCreated={(novoEvento) =>
                  setWith(prev => [novoEvento, ...(prev ?? [])])
                }
              />
            </View>
          ) : null
        }

        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum evento disponível</Text>
        }
        ListFooterComponent={<View style={{ height: 16 }} />}

        renderItem={({ item }) => <CardEvento evento={item} />}
      />
    </BeautifulView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 12,
  },
  headerWrap: {
    marginBottom: 8,
  },
  empty: {
    textAlign: "center",
    marginTop: 8,
    opacity: 0.8,
  },
});
