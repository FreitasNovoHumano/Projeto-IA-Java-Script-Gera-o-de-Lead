// Este controller é responsável por inicializar e configurar o AdminJS

import AdminJS from "adminjs";
import AdminJSExpress from "@adminjs/express";
import AdminJSSequelize from "@adminjs/sequelize";
import { sequelize } from "../config/database.js";
import { User } from "../models/User.js";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

// Registra o adaptador Sequelize no AdminJS
AdminJS.registerAdapter(AdminJSSequelize);

// Função que inicializa o painel administrativo
export const setupAdminPanel = async (app) => {
  // Cria uma instância do AdminJS
  const admin = new AdminJS({
    databases: [sequelize], // Conecta o banco
    rootPath: "/admin", // URL base do painel
    branding: {
      companyName: "IncentivoFlow",
      logo: false,
      theme: {
        colors: { primary100: "#1E90FF" }
      }
    },
    resources: [
      {
        resource: User,
        options: {
          properties: {
            password: { isVisible: false }, // Oculta senha da listagem
          }
        }
      }
    ]
  });

  // Cria um router com autenticação básica
  const adminRouter = AdminJSExpress.buildAuthenticatedRouter(
    admin,
    {
      authenticate: async (email, password) => {
        // Autenticação com variáveis do .env
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
          return { email: process.env.ADMIN_EMAIL };
        }

        // Busca usuários cadastrados no banco
        const user = await User.findOne({ where: { email } });
        if (user && (await bcrypt.compare(password, user.password))) {
          return user;
        }

        return null; // Login inválido
      },
      cookiePassword: "cookie-chave-secreta" // Necessário para sessão
    },
    null,
    {
      resave: false,
      saveUninitialized: true
    }
  );

  // Usa o router dentro do app Express
  app.use(admin.options.rootPath, adminRouter);
};
