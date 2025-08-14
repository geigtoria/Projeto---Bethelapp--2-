import LoadingView from '@/components/layout/LoadingView';
import useWait from '@/hooks/useWait';
import requestLogin, { UserResponse } from '@/services/auth';
import { LinearGradient } from 'expo-linear-gradient';
import { Redirect, Router, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { InputField } from '../../components/FormComponents';
import { getUser, saveUser } from '../../storage/user';

export default function LoginScreen() {
  const router = useRouter();
  const { value: user, loading: userLoading } = useWait(getUser);

  const [cpf, setCpf] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  if (userLoading)
    return <LoadingView />;
  else if (user) {
    console.log('Redirecionando usuário logado para ' + user.tipo_user);
    return <Redirect href={`../${user.tipo_user === 'conselho' ? '(conselho)' : '(filha)'}`} />;
  }

  const handleLogin = async () => {
    if (loading) return; // Evita múltiplos cliques enquanto já está carregando

    setLoading(true);

    try {
      var response = await requestLogin({ cpf, senha });

      if (!response)
        throw new Error('Usuário não encontrado ou inválido.');

      await saveUser(response);
      redirecionaUsuario(response.usuario, router);
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert('Erro', error.message);
      } else {
        Alert.alert('Erro', 'Não foi possível reconhecer o erro.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#C8AEEB', '#5D3C9C']} style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('../../assets/images/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.welcome}>
          <Text style={{ fontWeight: 'bold' }}>BethelApp</Text>
        </Text>

        <InputField
          label="CPF"
          placeholder="Digite seu CPF"
          value={cpf}
          onChangeText={setCpf}
          keyboardType="numeric"
          editable={!loading}
        />
        <InputField
          label="Senha"
          placeholder="Digite sua senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          editable={!loading}
        />

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.7 }]}
          onPress={handleLogin}
          activeOpacity={0.8}
          disabled={loading}
          accessibilityRole="button"
        >
          {loading ? (
            <ActivityIndicator size="small" color="#FFF" />
          ) : (
            <Text style={styles.buttonText}>Entrar</Text>
          )}
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

function redirecionaUsuario(usuario: UserResponse, router: Router) {
  if (usuario.tipo_user === 'conselho' || "ativo") {
    router.replace('/(filha)');
  } else if (usuario.tipo_user === 'inativa') {
    Alert.alert('Atenção', 'Usuário inativo. Entre em contato com o suporte.');
  } else {
    Alert.alert('Erro', 'Tipo de usuário não permitido.');
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'flex-start', alignItems: 'center' },
  header: { alignItems: 'center', justifyContent: 'center', height: '35%' },
  logo: { width: 160, height: 160, marginBottom: 50 },
  formContainer: {
    width: '100%',
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 200,
    borderTopRightRadius: 200,
    paddingHorizontal: 30,
    paddingTop: 40,
    alignItems: 'center',
    marginTop: -50,
  },
  welcome: { fontSize: 30, color: '#5D3C9C', textAlign: 'center', marginBottom: 60 },
  button: {
    backgroundColor: '#5D3C9C',
    width: '100%',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: { color: '#FFF', fontSize: 18, fontWeight: '600' },
});
