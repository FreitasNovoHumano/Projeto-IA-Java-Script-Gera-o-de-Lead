// src/models/user.model.js

// Importa o módulo DataTypes do Sequelize, que fornece os tipos de dados usados na definição das colunas.
import { DataTypes } from 'sequelize';

// Importa a instância de conexão com o banco de dados configurada em config/database.js.
import { sequelize } from '../config/database.js';

// Define o modelo 'User', que representa os usuários da plataforma.
// Este modelo será responsável por armazenar as informações de autenticação e perfil dos usuários.
export const User = sequelize.define('User', {
  // Identificador único do usuário (chave primária com incremento automático).
  id: { 
    type: DataTypes.INTEGER, 
    primaryKey: true, 
    autoIncrement: true 
  },

  // Nome completo do usuário.
  name: { 
    type: DataTypes.STRING(150), 
    allowNull: false 
  },

  // Endereço de e-mail do usuário, obrigatório e único.
  // Inclui validação automática para garantir que o valor seja um e-mail válido.
  email: { 
    type: DataTypes.STRING(150), 
    allowNull: false, 
    unique: true, 
    validate: { isEmail: true } 
  },

  // Hash da senha do usuário (armazenada de forma segura após criptografia com bcrypt).
  passwordHash: { 
    type: DataTypes.STRING(255), 
    allowNull: false 
  },

  // Função do usuário no sistema:
  // - 'admin': possui acesso total à administração da plataforma.
  // - 'user': acesso comum, limitado às suas próprias campanhas e dados.
  role: { 
    type: DataTypes.ENUM('admin', 'user'), 
    allowNull: false, 
    defaultValue: 'user' 
  },

  // Status da conta do usuário:
  // - 'active': usuário ativo e com acesso normal.
  // - 'inactive': conta desativada temporariamente.
  // - 'banned': conta bloqueada por violação de políticas.
  status: { 
    type: DataTypes.ENUM('active', 'inactive', 'banned'), 
    allowNull: false, 
    defaultValue: 'active' 
  }

}, {
  // Nome da tabela no banco de dados.
  tableName: 'users',

  // Habilita a criação automática dos campos 'createdAt' e 'updatedAt'.
  timestamps: true,

  // Define nomes personalizados para os campos de auditoria.
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
});
