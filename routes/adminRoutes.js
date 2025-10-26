// Este arquivo define rotas adicionais para administração (fora do AdminJS)
import express from "express";
import { User } from "../models/User.js";

const router = express.Router();

// Rota para listar usuários (exemplo adicional)
router.get("/users", async (req, res) => {
  const users = await User.findAll();
  res.json(users);
});

export default router;
