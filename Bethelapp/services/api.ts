import { getCached, registerCallback, saveUser } from '@/storage/user';
import axios, { AxiosError } from 'axios';
import { router } from 'expo-router';
import { Alert } from 'react-native';

const api = axios.create({
  baseURL: 'http://192.168.7.10:3000',
});


api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expirado ou inválido
      await saveUser(null); // Limpa os dados do usuário
      router.replace('/'); // Redireciona para a tela de login
      Alert.alert('Sessão expirada', 'Por favor, faça login novamente.');
      console.warn('Sessão expirada. Redirecionando para login.');
    }
    return Promise.reject(error);
  }
);

registerCallback(() => {
  const cached = getCached()?.token;
  if (!cached) {
    delete api.defaults.headers.common['Authorization'];
    return;
  }

  api.defaults.headers.common['Authorization'] = `Bearer ${cached}`;
});

export default api;
