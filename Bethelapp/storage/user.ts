import type { UserLoginResponse } from "@/services/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const USER_STORAGE_KEY = "@bethelapp:user";

const callbacks = new Set<() => void>();
const cachedUser: { cached: UserLoginResponse | null } = { cached: null };

export async function saveUser(user: UserLoginResponse | null) {
  console.debug("Saving user:", user);

  try {
    if (!user) { // Se o usuário for nulo, remove o item do armazenamento
      cachedUser.cached = null;

      await AsyncStorage.removeItem(USER_STORAGE_KEY);
      notifyUserChange();

      return;
    }

    cachedUser.cached = user;

    const userJson = JSON.stringify(user);
    await AsyncStorage.setItem(USER_STORAGE_KEY, userJson);

    notifyUserChange();
  } catch (error) {
    console.error("Erro ao salvar usuário:", error);
  }
}

async function getUserFromStorage(): Promise<UserLoginResponse | null> {
  try {
    const userJson = await AsyncStorage.getItem(USER_STORAGE_KEY);

    if (!userJson)
      return null; // Retorna null se não houver usuário salvo

    var parsedUser = JSON.parse(userJson) as UserLoginResponse;
    if (!parsedUser || typeof parsedUser !== 'object') {
      return null; // Retorna null se o JSON não for válido
    }

    cachedUser.cached = parsedUser;

    return parsedUser;
  } catch (error) {
    console.error('Erro ao obter usuário:', error);
    return null;
  }
}

export async function getToken() {
  return getUserFromStorage().then(x => x?.token || null);
}

export async function getUser() {
  return getUserFromStorage().then(user => user?.usuario || null)
}

export function getCached() {
  return cachedUser.cached || null;
}
export function getCachedUser() {
  return cachedUser.cached?.usuario || null;
}

function notifyUserChange() {
  console.debug("Notifying user change, callbacks count:", callbacks.size);
  if (callbacks.size === 0) return;
  callbacks.forEach(callback => callback());
}

export function registerCallback(callback: () => void) {
  callbacks.add(callback);

  return () => {
    callbacks.delete(callback);
  }
}

getUserFromStorage().then(user => {
  if (user) {
    cachedUser.cached = {
      token: user.token,
      usuario: user.usuario
    };
  } else {
    cachedUser.cached = null;
  }
  notifyUserChange();

}).catch(error => {
  console.error("Erro ao inicializar usuário:", error);
  cachedUser.cached = null;
  notifyUserChange();
});