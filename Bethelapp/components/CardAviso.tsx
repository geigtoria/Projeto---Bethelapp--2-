import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CardAviso({ aviso }) {
  function verTodosAvisos(): void {
    router.replace('/avisos');
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Último Aviso</Text>
      <Text style={styles.subtitle}>{aviso.titulo}</Text>
      <Text style={styles.info}>{aviso.descricao}</Text>
      {/* Se tiver autor, coloque aqui, senão remova */}
      {/* <Text style={styles.autor}>{aviso.autor}</Text> */}
      <TouchableOpacity onPress={verTodosAvisos}>
                <Text style={styles.verTodos}>Ver todos</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 15, marginBottom: 15, width: '100%' },
  title: { fontWeight: 'bold', fontSize: 16, marginBottom: 10 },
  subtitle: { fontWeight: 'bold', fontSize: 14 },
  info: { fontSize: 12, marginTop: 5, color: '#555' },
  autor: { fontSize: 12, marginTop: 5, fontStyle: 'italic', color: '#555' },
  verTodos: { marginTop: 10, fontSize: 12, textAlign: 'right', color: '#5D3C9C' },
});
