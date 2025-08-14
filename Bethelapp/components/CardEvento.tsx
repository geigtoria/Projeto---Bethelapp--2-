import { Evento } from '@/services/eventos';
import dayjs from 'dayjs';
import 'dayjs/locale/pt-br';
import RelativeTime from 'dayjs/plugin/relativeTime';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import api from '../services/api';

dayjs.locale('pt-br');
dayjs.extend(RelativeTime);


export default function CardEvento({ evento, global }: { evento: Evento, global?: boolean }) {
  const [confirmado, setConfirmado] = useState(evento.confirmado || false);
  const [totalConfirmados, setTotalConfirmados] = useState(evento.totalConfirmados || 0);

  const confirmarPresenca = async () => {
    if (confirmado) return;

    try {
      const res = await api.post(`/eventos/${evento.id}/confirmar`);

      setConfirmado(true);
      setTotalConfirmados(prev => prev + 1);

      Alert.alert('Sucesso', res.data.mensagem || 'Presença confirmada com sucesso!');
    } catch (error) {
      setTotalConfirmados(prev => prev - 1);
      setConfirmado(false);

      if (error instanceof Error) {
        Alert.alert('Erro', error.message);
      } else {
        Alert.alert('Erro', 'Não foi possível confirmar a presença. Tente novamente mais tarde.');
      }
    }
  };

  const verTodosEventos = () => {
    router.replace('/eventos');
  };

  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>{evento.titulo}</Text>
      <Text style={styles.descricao}>📅 Começa em {dayjs(new Date(evento.data)).fromNow(true)}!</Text>
      <Text style={styles.descricao}>⏰ {evento.horario}</Text>
      <Text style={styles.descricao}>📍 Local: {evento.local}</Text>
      <Text style={styles.traje}>👗 Traje: {evento.traje}</Text>

      <TouchableOpacity
        style={[styles.botao, confirmado ? styles.botaoConfirmado : styles.botaoRoxo]}
        onPress={confirmarPresenca}
        disabled={confirmado}
      >
        <Text style={styles.textoBotao}>
          {confirmado ? 'Presença Confirmada' : 'Confirmar Presença'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.contador}>{totalConfirmados} confirmado(s)</Text>

      {global && (
        <TouchableOpacity onPress={verTodosEventos}>
          <Text style={styles.verTodosTexto}>Ver Todos</Text>
        </TouchableOpacity>)}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    width: '100%',
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  descricao: {
    fontSize: 14,
    color: '#555',
    marginBottom: 6,
  },
  traje: {
    fontSize: 14,
    color: '#5D3C9C',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  botao: {
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoRoxo: {
    backgroundColor: '#5D3C9C',
  },
  botaoConfirmado: {
    backgroundColor: '#4CAF50',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'right'
  },
  contador: {
    marginTop: 10,
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  verTodosTexto: {
    marginTop: 12,
    textAlign: 'center',
    color: '#5D3C9C',
    fontWeight: 'bold',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});
