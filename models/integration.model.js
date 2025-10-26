// src/models/integration.model.js

// Importa os tipos de dados do Sequelize, usados para definir as colunas da tabela.
import { DataTypes } from 'sequelize';

// Importa a instância de conexão com o banco de dados.
import { sequelize } from '../config/database.js';

// Importa o modelo Campaign para criar o relacionamento (cada integração pertence a uma campanha).
import { Campaign } from './campaign.model.js';

// Define o modelo 'Integration', que representa as integrações externas (como email marketing, redes sociais, CRM, etc.)
export const Integration = sequelize.define('Integration', {
  // Identificador único da integração (chave primária, incremento automático).
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  // Relacionamento opcional com uma campanha (caso a integração esteja vinculada a uma).
  campaignId: { type: DataTypes.INTEGER, allowNull: true },

  // Tipo de integração — define a categoria da integração, com opções predefinidas.
  // Pode ser email marketing, rede social, CRM ou outro tipo.
  integrationType: { 
    type: DataTypes.ENUM('email_marketing', 'social_media', 'crm', 'other'), 
    allowNull: false 
  },

  // Nome do provedor (exemplo: Mailchimp, HubSpot, Meta Ads, etc.).
  providerName: { type: DataTypes.STRING(100), allowNull: true },

  // Armazena dados de configuração específicos da integração em formato JSON.
  // Exemplo: { "apiKey": "...", "endpoint": "..." }
  configData: { type: DataTypes.JSONB, allowNull: true },

  // Status da integração, podendo estar ativa ou inativa.
  // Por padrão, toda nova integração é criada como “active”.
  status: { 
    type: DataTypes.ENUM('active', 'inactive'), 
    defaultValue: 'active' 
  }

}, {
  // Nome da tabela no banco de dados.
  tableName: 'integrations',

  // Adiciona automaticamente as colunas 'createdAt' e 'updatedAt'.
  timestamps: true
});

// Cria o relacionamento: uma integração pertence a uma campanha específica.
// Isso permite acessar dados da campanha relacionada via Integration.campaign.
Integration.belongsTo(Campaign, { foreignKey: 'campaignId', as: 'campaign' });
