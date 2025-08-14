import BeautifulView from '@/components/layout/BeautifulView';
import LoadingView from '@/components/layout/LoadingView';
import useUser from '@/hooks/useUser';
import { fetchPainelInfo, PainelInfo } from '@/services/painel';
import { saveUser } from '@/storage/user';
import { getInitialsName } from '@/utils/tools';
import { router, useNavigation } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';
import { PressableEvent } from 'react-native-gesture-handler/lib/typescript/components/Pressable/PressableProps';
import CardAviso from '../../components/CardAviso';
import CardEvento from '../../components/CardEvento';
import CardResumo from '../../components/CardResumo';

export default function HomeFilha() {
  const navigation = useNavigation();

  const user = useUser();
  const [painelInfo, setPainelInfo] = useState<PainelInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDados() {
      try {
        setPainelInfo(await fetchPainelInfo());
      } catch (error) {
        if (error instanceof Error) {
          Alert.alert('Erro', error.message);
        } else {
          Alert.alert('Erro', 'Erro desconhecido ao carregar dados.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchDados();
  }, []);

  if (loading) {
    return <LoadingView />
  }

  function onLoggoff(event: PressableEvent): void {
    console.log('Try out');
    router.replace("/(public)")
    saveUser(null);
  }

  return (
    <BeautifulView>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
          <View style={styles.headerTextContainer}>
            <Text style={styles.appName}>BethelApp</Text>
            <Pressable style={styles.profileCircle} onPress={onLoggoff}>
              <Text style={styles.profileInitial}>{getInitialsName(user?.nome)}</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.welcome}>Bem-vinda, {user?.nome} </Text>

        <CardResumo
          eventosTotal={painelInfo?.totais.eventos}
          avisosTotal={painelInfo?.totais.avisos}
        />

        {painelInfo?.ultimoEvento ? (
          <CardEvento evento={painelInfo.ultimoEvento} global />
        ) : (
          <Text style={{ color: '#fff', marginBottom: 10 }}>Nenhum evento disponível</Text>
        )}

        {painelInfo?.ultimoAviso ? (
          <CardAviso aviso={painelInfo.ultimoAviso} />
        ) : (
          <Text style={{ color: '#fff' }}>Nenhum aviso disponível</Text>
        )}
        
      </ScrollView>
    </BeautifulView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 40,
    height: 40,
    marginRight: 10,
  },
  headerTextContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appName: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
  },
  profileCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#5D3C9C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitial: {
    color: '#fff',
    fontWeight: 'bold',
  },
  welcome: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 20,
    fontWeight: 'bold',
  },
});
