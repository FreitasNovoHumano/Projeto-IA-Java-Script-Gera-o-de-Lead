// src/admin/admin.js
// Configuração do AdminJS com autenticação usando tabela users
import AdminJS from 'adminjs';
import AdminJSExpress from '@adminjs/express';
import AdminJSSequelize from '@adminjs/sequelize';
import session from 'express-session';
import connectSessionSequelize from 'connect-session-sequelize';
import dotenv from 'dotenv';
dotenv.config();

import { sequelize } from '../config/database.js';
import { User } from '../models/user.model.js';
import { Campaign } from '../models/campaign.model.js';
import { Lead } from '../models/lead.model.js';
import { Referral } from '../models/referral.model.js';
import { Reward } from '../models/reward.model.js';
import { Integration } from '../models/integration.model.js';
import { comparePassword } from '../utils/hash.js';

AdminJS.registerAdapter(AdminJSSequelize);

const {
  ADMINJS_COOKIE_NAME = 'adminjs',
  ADMINJS_COOKIE_PASSWORD = 'verysecretcookypassword',
  SESSION_SECRET = 'sessionsecret'
} = process.env;

const adminJs = new AdminJS({
  databases: [sequelize],
  rootPath: '/admin',
  resources: [
    {
      resource: User,
      options: {
        properties: {
          passwordHash: { isVisible: false }
        }
      }
    },
    { resource: Campaign },
    { resource: Lead },
    { resource: Referral },
    { resource: Reward },
    { resource: Integration }
  ],
  branding: {
    companyName: 'IncentivoFlow',
    softwareBrothers: false
  }
});

const SequelizeStore = connectSessionSequelize(session.Store);
const sessionStore = new SequelizeStore({ db: sequelize });

async function authenticateAdmin(email, password) {
  const user = await User.findOne({ where: { email } });
  if (!user) return null;
  if (user.role !== 'admin' || user.status !== 'active') return null;
  const matched = await comparePassword(password, user.passwordHash);
  if (!matched) return null;
  return { email: user.email, name: user.name, id: user.id };
}

export async function buildAdminRouter(app) {
  // session middleware (store em DB)
  app.use(session({
    store: sessionStore,
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 1 day
  }));

  await sessionStore.sync();

  const adminRouter = AdminJSExpress.buildAuthenticatedRouter(
    adminJs,
    {
      authenticate: async (email, password) => authenticateAdmin(email, password),
      cookieName: ADMINJS_COOKIE_NAME,
      cookiePassword: ADMINJS_COOKIE_PASSWORD
    },
    null,
    {
      resave: false,
      saveUninitialized: true
    }
  );

  return adminRouter;
}

export default adminJs;
