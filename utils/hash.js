// src/utils/hash.js

// Importa o módulo 'bcrypt', uma biblioteca usada para realizar
// operações de hash e verificação segura de senhas.
import bcrypt from 'bcrypt';

/**
 * Função responsável por gerar o hash (criptografia) de uma senha em texto puro.
 * Esse processo torna a senha ilegível para garantir segurança no banco de dados.
 *
 * @param {string} plain - Senha em texto puro (antes da criptografia).
 * @returns {Promise<string>} - Retorna a senha criptografada (hash).
 */
export async function hashPassword(plain) {
  // Define o número de "salt rounds", ou seja, quantas vezes o algoritmo
  // adiciona camadas de segurança. Quanto maior, mais seguro — mas também mais lento.
  const saltRounds = 10;

  // Gera o hash da senha com base no texto puro e nos rounds definidos.
  return bcrypt.hash(plain, saltRounds);
}

/**
 * Função responsável por comparar uma senha em texto puro com um hash armazenado.
 * Utilizada no momento do login para validar se a senha digitada está correta.
 *
 * @param {string} plain - Senha digitada pelo usuário.
 * @param {string} hash - Hash armazenado no banco de dados.
 * @returns {Promise<boolean>} - Retorna true se as senhas coincidirem, false caso contrário.
 */
export async function comparePassword(plain, hash) {
  // Realiza a comparação entre o texto original e o hash.
  return bcrypt.compare(plain, hash);
}
