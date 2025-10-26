// src/models/campaign.model.js

// Importa o tipo de dados (DataTypes) do Sequelize, que define os tipos de colunas no banco.
import { DataTypes } from 'sequelize';

// Importa a instância de conexão do banco de dados configurada no arquivo database.js.
import { sequelize } from '../config/database.js';

// Importa o modelo User, para criar o relacionamento entre Campanha e Usuário.
import { User } from './user.model.js';

// Define o modelo 'Campaign' usando a instância do Sequelize.
// Este modelo representa a tabela 'campaigns' no banco de dados.
export const Campaign = sequelize.define('Campaign', {
  // Campo ID principal (chave primária), com incremento automático.
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  // Relacionamento com o usuário que criou a campanha.
  userId: { type: DataTypes.INTEGER, allowNull: false },

  // Nome da campanha (obrigatório, até 150 caracteres).
  name: { type: DataTypes.STRING(150), allowNull: false },

  // Descrição detalhada da campanha (texto livre, opcional).
  description: { type: DataTypes.TEXT, allowNull: true },

  // Recompensa inicial para o usuário ao se cadastrar (opcional).
  rewardInitial: { type: DataTypes.STRING(150), allowNull: true },

  // Recompensa concedida quando um novo usuário é indicado (opcional).
  rewardReferral: { type: DataTypes.STRING(150), allowNull: true },

  // Status da campanha, que pode ser: rascunho, ativa, pausada ou encerrada.
  // O valor padrão é "draft".
  status: { 
    type: DataTypes.ENUM('draft', 'active', 'paused', 'ended'), 
    defaultValue: 'draft' 
  },

  // Data de início da campanha (opcional).
  startDate: { type: DataTypes.DATEONLY, allowNull: true },

  // Data de término da campanha (opcional).
  endDate: { type: DataTypes.DATEONLY, allowNull: true }

}, {
  // Define o nome exato da tabela no banco de dados.
  tableName: 'campaigns',

  // Adiciona automaticamente os campos createdAt e updatedAt.
  timestamps: true
});

// Define o relacionamento entre Campanha e Usuário.
// Uma campanha pertence a um usuário (o dono).
Campaign.belongsTo(User, { foreignKey: 'userId', as: 'owner' });
