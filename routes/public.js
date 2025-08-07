import express from "express";
import Database from "better-sqlite3";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken'
import db from "../database/connection.js";
import dotenv from 'dotenv'


dotenv.config()


const roteamento = express.Router();

const JWT_SECRET = process.env.JWT_SECRET;


// cadatro de usuario

roteamento.post("/cadastrar", async (req, res) => {
  try {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({
        erro: "Todos os campos devem ser preenchidos",
      });
    }

    const salt = await bcrypt.genSalt(12);
    const hashPass = await bcrypt.hash(senha, salt);

    const addUser = db.prepare(`
            INSERT INTO usuarios (nome, email, hashPass)
            VALUES (?, ?, ?)
            `);

    const result = addUser.run(nome, email, hashPass);

    res.status(201).json(nome);
  } catch (error) {
    console.error("Erro no cadastro:", error);
    res.status(500).json({
      erro: "Erro interno do servidor",
    });
  }
});

// login de usuario

roteamento.post("/login", async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({
        erro: "Email e senha são obrigatórios",
      });
    }

    const usuario = db
      .prepare(
        `
            SELECT id, nome, email, hashPass 
            FROM usuarios 
            WHERE email = ?
        `
      )
      .get(email);

    if (!usuario) {
      return res.status(401).json({
        erro: "Email ou senha incorretos",
      });
    }

    const samePass = await bcrypt.compare(senha, usuario.hashPass);

    if (!samePass) {
      return res.status(401).json({
        erro: "Email ou senha incorretos",
      });
    }

    const token = jwt.sign({ nome: usuario.nome}, JWT_SECRET, { expiresIn: '1d' })

    res.status(200).json({
      mensagem: "Login realizado com sucesso!",
      token: token
    });
  } catch (error) {
    res.status(500).json({
      erro: "Erro interno do servidor",
    });
  }
});

export default roteamento;
