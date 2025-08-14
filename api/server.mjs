import express, { json } from 'express';
import cors from 'cors';
import { getLocalIp } from './utils/tools.js';

// Banco de Dados
import database from './config/database.js';
import initModels from './models/index.js';

// Rotas
import ConfirmacaoRouter from './routes/confirmacao.js';
import PainelRouter from './routes/painel.js';
import AuthRouter from './routes/auth.js';
import EventosRouter from './routes/eventos.js';
import AvisoRouter from './routes/avisos.js';
import UsersRouter from './routes/users.js'; // <- ADICIONE ESTA LINHA

// Middleware
import LogMiddleware from './middleware/log-middleware.js';
import ErrorMiddleware from './middleware/error-middleware.js';
import AuthMiddleware from './middleware/auth-middleware.js';

const app = express();

app.use(cors());
app.use(json());

// Logs primeiro (útil para debugar)
app.use(LogMiddleware);

// Rotas públicas (ex.: login/refresh)
app.use(AuthRouter);

// Autenticação a partir daqui
app.use(AuthMiddleware);

// Monte suas rotas autenticadas
app.use(PainelRouter);
app.use(ConfirmacaoRouter);
app.use(EventosRouter);
app.use(AvisoRouter);
app.use('/users', UsersRouter); // <- AQUI MONTAMOS /users

// 404 JSON (evita HTML “Cannot DELETE ...” do Express)
app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada', method: req.method, path: req.path });
});

// Error handler POR ÚLTIMO
app.use(ErrorMiddleware);

// --- Inicialização ---
// Inicie o DB, depois suba o servidor (apenas UMA vez)
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

initModels(database);

database.sync()
  .then(() => {
    console.log('📦 Banco de dados sincronizado!');
    app.listen(PORT, HOST, () => {
      const ip = getLocalIp();
      console.log(`🚀 Servidor rodando na rede: http://${ip}:${PORT}`);
      console.log(`💻 Servidor rodando localmente: http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ Erro ao sincronizar banco de dados:', error);
    process.exit(1);
  });
