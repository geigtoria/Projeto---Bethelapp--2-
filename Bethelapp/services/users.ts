// services/users.js
import api from "./api"; // garante que você já tem o api.js configurado com axios e baseURL

export async function createUser(data) {
  const res = await api.post("/users", data);
  return res.data;
}

export async function findAllUsers() {
  const res = await api.get("/users");
  return res.data;
}
