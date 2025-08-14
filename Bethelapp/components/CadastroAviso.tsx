import useUser from '@/hooks/useUser';
import { Aviso, createAviso } from '@/services/avisos';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

type Props = {
  onCreated?: (novo: Aviso) => void; // para avisar a tela e atualizar a lista
};

export default function CadastroAviso({ onCreated }: Props) {
  const user = useUser();
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit() {
    const t = titulo.trim();
    const d = descricao.trim();

    if (!t || !d) {
      Alert.alert('Campos obrigatórios', 'Preencha título e descrição.');
      return;
    }

    if (!user?.id) {
      Alert.alert('Erro', 'Usuário não identificado. Faça login novamente.');
      return;
    }

    setSaving(true);
    try {
      console.log('📤 Enviando aviso:', { titulo: t, descricao: d, usuario_id: user.id });

      const novo = await createAviso({
        titulo: t,
        descricao: d,
        usuario_id: user.id,
      });

      console.log('📥 Resposta da API:', novo);

      // Limpar campos somente após sucesso
      setTitulo('');
      setDescricao('');

      onCreated?.(novo);
      Alert.alert('Sucesso', 'Aviso cadastrado!');
    } catch (e: any) {
      console.error('❌ Erro ao cadastrar aviso:', e);
      Alert.alert('Erro', e?.response?.data?.message ?? 'Não foi possível cadastrar o aviso.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Novo aviso</Text>

      <TextInput
        value={titulo}
        onChangeText={setTitulo}
        placeholder="Título"
        style={styles.input}
        editable={!saving}
      />

      <TextInput
        value={descricao}
        onChangeText={setDescricao}
        placeholder="Descrição"
        style={[styles.input, { height: 90 }]}
        multiline
        editable={!saving}
      />

      <Pressable onPress={handleSubmit} style={styles.button} disabled={saving}>
        {saving ? <ActivityIndicator /> : <Text style={styles.buttonText}>Enviar</Text>}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    gap: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 2,
  },
  title: { fontWeight: '700', fontSize: 16 },
  input: {
    backgroundColor: '#F3F3F3',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
  },
  button: {
    backgroundColor: '#5a35b5',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700' },
});
