// src/models/lead.model.js

// Importa os tipos de dados do Sequelize, usados para definir as colunas e restrições da tabela.
import { DataTypes } from 'sequelize';

// Importa a instância configurada do Sequelize (conexão com o banco de dados).
import { sequelize } from '../config/database.js';

// Importa o modelo Campaign para criar o relacionamento entre leads e campanhas.
import { Campaign } from './campaign.model.js';

// Define o modelo 'Lead', responsável por armazenar informações de leads captados nas campanhas.
export const Lead = sequelize.define('Lead', {
  // Identificador único do lead (chave primária, autoincrementável).
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  // ID da campanha associada — obrigatório, pois todo lead pertence a uma campanha.
  campaignId: { type: DataTypes.INTEGER, allowNull: false },

  // Nome do lead — opcional, pois alguns cadastros podem conter apenas o e-mail.
  name: { type: DataTypes.STRING(150), allowNull: true },

  // E-mail do lead — obrigatório, pois é a principal forma de contato e identificação.
  email: { type: DataTypes.STRING(150), allowNull: false },

  // Telefone de contato do lead — opcional.
  phone: { type: DataTypes.STRING(50), allowNull: true },

  // Origem do lead — pode armazenar de onde ele veio (ex: “Facebook Ads”, “Indicação”, “Landing Page”).
  source: { type: DataTypes.STRING(100), allowNull: true },

  // Status do lead — representa o estágio do lead no funil de conversão.
  // Opções: 
  //  - 'new': recém-cadastrado,
  //  - 'qualified': com potencial de conversão,
  //  - 'converted': convertido em cliente,
  //  - 'lost': perdido.
  status: { 
    type: DataTypes.ENUM('new', 'qualified', 'converted', 'lost'), 
    defaultValue: 'new' 
  }

}, {
  // Nome da tabela no banco de dados.
  tableName: 'leads',

  // Adiciona automaticamente as colunas 'createdAt' e 'updatedAt' ao modelo.
  timestamps: true
});

// Define o relacionamento: um lead pertence a uma campanha.
// Isso permite acessar a campanha associada através de 'lead.campaign'.
Lead.belongsTo(Campaign, { foreignKey: 'campaignId', as: 'campaign' });
