import api from "./api";

export async function findEventos() {
  const { data } = await api.get("/eventos");
  return data;
}

export async function createEvento(evento) {
  const { data } = await api.post("/eventos", evento);
  return data;
}
