#BethelApp

Aplicativo móvel para avisos, eventos e confirmação de presença, com perfis de usuário (ex.: conselho, ativo) e um painel com totais e últimos itens.
Acompanha uma API Node/Express + Sequelize + SQLite.

Tecnologias usadas
App (Mobile): React Native, Expo, expo-router, Axios, AsyncStorage
API (Backend): Node.js, Express, Sequelize, SQLite


Funcionalidades
Login (CPF/Senha) com JWT
Painel: totais de avisos/eventos e últimos registros
Avisos: listar, criar/editar/excluir (somente conselho), marcar como lido
Eventos: listar, criar/editar/excluir (podem ser restritos), confirmar presença
Usuários: listar e cadastrar (conforme permissões)


Como rodar o projeto
1) API (Node/Express)
Instalar dependências:
cd api
npm install
*Iniciar a API (SQLite já vem configurado)*
npm start

2) App (Expo)
Ajustar a URL da API
Edite Bethelapp/services/api.ts e troque baseURL para o IP/porta da sua API:
"const api = axios.create({ baseURL: 'http://SEU_IP:3000' });"

Instalar dependências
cd ../Bethelapp
npm install
Iniciar o app
npx expo start