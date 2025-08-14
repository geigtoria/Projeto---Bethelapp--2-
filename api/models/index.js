import { AvisoModel, AvisoLidoModel } from "./aviso.js";
import Confirmacao from "./confirmacao.js";
import Evento from "./evento.js";
import Usuario from "./user.js";

const Modelos = [AvisoModel, AvisoLidoModel, Confirmacao, Evento, Usuario];

export default function initModels(sequelize) {
  Modelos.forEach((model) => {
    if (model.associate) {
      model.associate(sequelize.models);
    }
  });
  return sequelize.models;
}