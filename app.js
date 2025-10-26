// Arquivo principal da aplicação (ponto de entrada)

import express from "express";
import dotenv from "dotenv";
import { connectDB, sequelize } from "./config/database.js";
import { setupAdminPanel } from "./controllers/adminController.js";
import adminRoutes from "./routes/adminRoutes.js";
import path from "path";
import { fileURLToPath } from "url";

// Configurações iniciais
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Suporte a JSON
app.use(express.json());

// Serve arquivos estáticos da pasta "views"
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "views")));

// Conecta ao banco
connectDB();

// Sincroniza os modelos (cria tabelas se não existirem)
await sequelize.sync({ alter: true });

// Configura AdminJS
await setupAdminPanel(app);

// Rotas padrão
app.use("/api", adminRoutes);

// Inicia o servidor
app.listen(PORT, () => console.log(`🚀 Servidor rodando em http://localhost:${PORT}`));
