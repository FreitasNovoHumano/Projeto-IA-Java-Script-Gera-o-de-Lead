// src/models/reward.model.js

// Importa os tipos de dados do Sequelize (INTEGER, STRING, ENUM etc.)
import { DataTypes } from 'sequelize';

// Importa a instância de conexão configurada com o banco de dados.
import { sequelize } from '../config/database.js';

// Importa os modelos de Usuário e Campanha, que serão relacionados à recompensa.
import { User } from './user.model.js';
import { Campaign } from './campaign.model.js';

// Define o modelo 'Reward', responsável por armazenar as recompensas atribuídas aos usuários.
export const Reward = sequelize.define('Reward', {
  // Identificador único da recompensa (chave primária com incremento automático).
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  // ID do usuário que receberá a recompensa.
  userId: { type: DataTypes.INTEGER, allowNull: false },

  // ID da campanha à qual a recompensa está vinculada.
  campaignId: { type: DataTypes.INTEGER, allowNull: false },

  // Tipo de recompensa:
  // - 'initial': recompensa concedida ao se cadastrar ou iniciar a participação na campanha.
  // - 'referral': recompensa concedida ao indicar amigos ou gerar conversões.
  rewardType: { type: DataTypes.ENUM('initial', 'referral'), allowNull: false },

  // Descrição da recompensa (ex: “Desconto de 10%”, “Voucher de R$50”, “Acesso Premium por 30 dias”).
  rewardDescription: { type: DataTypes.STRING(255), allowNull: true },

  // Status da recompensa:
  // - 'pending': recompensa ainda não aprovada ou em análise.
  // - 'approved': recompensa validada e pronta para entrega.
  // - 'delivered': recompensa entregue ao usuário.
  status: { 
    type: DataTypes.ENUM('pending', 'approved', 'delivered'), 
    defaultValue: 'pending' 
  }

}, {
  // Nome da tabela no banco de dados.
  tableName: 'rewards',

  // Cria automaticamente os campos 'createdAt' e 'updatedAt'.
  timestamps: true
});

// Define os relacionamentos (associações):

// Cada recompensa pertence a um usuário específico (quem recebeu a recompensa).
Reward.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Cada recompensa pertence a uma campanha específica (de onde veio a premiação).
Reward.belongsTo(Campaign, { foreignKey: 'campaignId', as: 'campaign' });
