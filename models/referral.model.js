// src/models/referral.model.js

// Importa os tipos de dados do Sequelize, usados para definir colunas e seus tipos no banco.
import { DataTypes } from 'sequelize';

// Importa a instância configurada da conexão com o banco de dados.
import { sequelize } from '../config/database.js';

// Importa o modelo de Campanha, pois cada indicação está vinculada a uma campanha.
import { Campaign } from './campaign.model.js';

// Importa o modelo de Usuário, já que a indicação é feita por um usuário existente.
import { User } from './user.model.js';

// Define o modelo 'Referral', que representa uma indicação (referral) feita por um usuário dentro de uma campanha.
export const Referral = sequelize.define('Referral', {
  // Identificador único da indicação (chave primária com incremento automático).
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  // ID da campanha à qual a indicação pertence.
  campaignId: { type: DataTypes.INTEGER, allowNull: false },

  // ID do usuário que fez a indicação (quem está convidando).
  referrerId: { type: DataTypes.INTEGER, allowNull: false },

  // E-mail da pessoa convidada (ainda não cadastrada no sistema).
  referralEmail: { type: DataTypes.STRING(150), allowNull: false },

  // Status da indicação:
  // - 'pending': convite enviado, aguardando cadastro;
  // - 'registered': convidado se cadastrou, mas ainda não completou os requisitos;
  // - 'completed': o indicado completou o processo (ex: cadastro validado);
  // - 'declined': convite recusado ou inválido.
  status: { 
    type: DataTypes.ENUM('pending', 'registered', 'completed', 'declined'), 
    defaultValue: 'pending' 
  },

  // ID do usuário que foi indicado, após ele se cadastrar (pode ser nulo até o cadastro ocorrer).
  registeredUserId: { type: DataTypes.INTEGER, allowNull: true }

}, {
  // Define o nome da tabela no banco de dados.
  tableName: 'referrals',

  // Cria automaticamente as colunas 'createdAt' e 'updatedAt' para controle de auditoria.
  timestamps: true
});

// Define o relacionamento entre os modelos:

// Cada indicação pertence a uma campanha (ligação com Campaign).
Referral.belongsTo(Campaign, { foreignKey: 'campaignId', as: 'campaign' });

// Cada indicação pertence a um usuário que a fez (ligação com User).
Referral.belongsTo(User, { foreignKey: 'referrerId', as: 'referrer' });
