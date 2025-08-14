import React from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

import CadastroAviso from '@/components/CadastroAviso';
import BeautifulView from '@/components/layout/BeautifulView';
import LoadingView from '@/components/layout/LoadingView';

import useUser from '@/hooks/useUser';
import useWait from '@/hooks/useWait';
import { Aviso, findAllAvisos, marcarAvisoComoLido } from '@/services/avisos';

const AvisosScreen: React.FC = () => {
  const user = useUser();
  const { value: avisos, loading, error, setWith } = useWait(findAllAvisos);
  const panGesture = Gesture.Pan();

  if (loading) return <LoadingView />;
  if (error) {
    return (
      <BeautifulView style={{ flex: 1 }}>
        <Text style={styles.erro}>Não foi possível carregar os avisos.</Text>
      </BeautifulView>
    );
  }

  const marcarComoLido = async (id: number) => {
    if (!avisos) return;
    const finded = avisos.find(a => a.id === id);
    if (!finded || finded.lido) return;

    try {
      finded.lido = true; // otimista
      await marcarAvisoComoLido(id);
    } catch (e) {
      finded.lido = false;
      Alert.alert('Erro', 'Não foi possível marcar o aviso como lido.');
    } finally {
      setWith(prev => {
        if (!prev) return prev;
        const idx = prev.findIndex(a => a.id === id);
        if (idx < 0) return prev;
        const clone = [...prev];
        clone[idx] = { ...clone[idx], lido: finded!.lido };
        return clone;
      });
    }
  };

  const renderRightActions = () => (
    <View style={styles.actionContainer}>
      <Text style={styles.actionText}>Lido</Text>
    </View>
  );

  const data = (avisos ?? []).filter(a => !a.lido);

  return (
    <BeautifulView style={{ flex: 1 }}>
      {user?.tipo_user === 'conselho' && (
        <View style={{ marginBottom: 16, zIndex: 2 }}>
          <CadastroAviso
            onCreated={(novo: Aviso) =>
              setWith(prev => [novo, ...(prev ?? [])])
            }
          />
        </View>
      )}

      {/* GestureDetector apenas na lista, não no cadastro */}
      <GestureDetector gesture={panGesture}>
        <FlatList
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 16 }}
          data={data}
          keyExtractor={(item) => String(item.id)}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          renderItem={({ item }) => (
            <ReanimatedSwipeable
              simultaneousWithExternalGesture={panGesture}
              renderRightActions={renderRightActions}
              onSwipeableOpen={() => marcarComoLido(item.id)}
            >
              <View style={styles.aviso}>
                <Text style={styles.titulo}>{item.titulo}</Text>
                <Text style={styles.descricao}>{item.descricao}</Text>
              </View>
            </ReanimatedSwipeable>
          )}
          ListEmptyComponent={<Text style={styles.semAvisos}>Nenhum aviso novo</Text>}
        />
      </GestureDetector>
    </BeautifulView>
  );
};

const styles = StyleSheet.create({
  aviso: {
    backgroundColor: '#F1F1F1',
    padding: 12,
    borderRadius: 10,
  },
  titulo: { fontWeight: '700', fontSize: 16, marginBottom: 4, color: '#2A1847' },
  descricao: { color: '#333' },
  semAvisos: { textAlign: 'center', color: '#888', marginTop: 24 },
  actionContainer: {
    backgroundColor: 'green',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    borderRadius: 10,
    marginLeft: 8,
  },
  actionText: { color: '#fff', fontWeight: 'bold' },
  erro: { textAlign: 'center', marginTop: 24, color: '#b00020' },
});

export default AvisosScreen;
