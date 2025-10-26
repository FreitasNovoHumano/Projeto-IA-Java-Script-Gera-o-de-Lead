// src/config/database.js
// Configuração e exportação da instância Sequelize
import dotenv from 'dotenv';
dotenv.config();

import { Sequelize } from 'sequelize';

const {
  DB_HOST = 'localhost',
  DB_PORT = 5432,
  DB_NAME = 'incentivoflow_db',
  DB_USER = 'postgres',
  DB_PASSWORD = ''
} = process.env;

export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: 'postgres',
  logging: false,
  pool: { max: 10, min: 0, idle: 10000 }
});

export async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established.');
  } catch (err) {
    console.error('❌ Unable to connect to DB:', err);
    throw err;
  }
}
