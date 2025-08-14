import { UserResponse } from '@/services/auth';
import { StyleSheet, Text, View } from 'react-native';

export default function CardUser({ user }: { user: UserResponse }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{user?.nome}</Text>
      <Text style={styles.cargo}>{user?.cargo}</Text>
      <Text style={styles.data}>{user?.data_associacao}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 15, marginBottom: 15, width: '100%' },
  title: { fontWeight: 'bold', fontSize: 16, marginBottom: 10 },
  cargo: { fontWeight: 'bold', fontSize: 14 },
  data: { fontSize: 12, marginTop: 5, color: '#555' },
});
