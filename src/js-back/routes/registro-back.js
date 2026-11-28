"use strict";
import { conectarDB } from "../db.js";
import express from "express";
import argon2 from "argon2";
import cors from "cors";
import { Router } from "express";

const app = express();

app.use(express.json());

app.use(cors());

const router = Router();

router.post("/", async (req, res) => {
  const correo = req.body.correo;
  const password = req.body.password;

  const conexion = await conectarDB();

  async function cifrarContraseña(password) {
    try {
      const contraseñaCifrada = await argon2.hash(password);
      console.log(contraseñaCifrada);

      return contraseñaCifrada;
    } catch {
      console.log("no se ha podido cifrar la contraseña");
    }
  }

  const contraseñaCifrada = await cifrarContraseña(password);

  console.log(contraseñaCifrada);

  const insertarUsuario = `insert into usuarios (correo, password)
        values($1,$2)`;

  const { filaUsuario } = await conexion.query(insertarUsuario, [
    correo,
    contraseñaCifrada,
  ]);

  console.log(`el usuario "${correo}" ha sido registrado con exito`);
  res.status(200).json({
    mensaje: "usuario registrado correctamente",
    usuarioCorreo: { correo },
  });
});

export default router;
