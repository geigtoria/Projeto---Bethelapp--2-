import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function CardResumo({ eventosTotal, avisosTotal }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Resumo</Text>
      <Text style={styles.item}>
        Eventos esse mês <Text style={styles.numberBlue}>{eventosTotal}</Text>
      </Text>
      <Text style={styles.item}>
        Avisos publicados <Text style={styles.numberBlue}>{avisosTotal}</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 15, marginBottom: 15, width: '100%' },
  title: { fontWeight: 'bold', fontSize: 16, marginBottom: 10 },
  item: { fontSize: 14, marginVertical: 3 },
  numberBlue: { color: '#5D3C9C' },
  numberGreen: { color: 'green' },
  numberRed: { color: 'red' },
});
