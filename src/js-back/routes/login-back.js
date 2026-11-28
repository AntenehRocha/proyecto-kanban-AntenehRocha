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

  async function compararContraseñas() {
    const usuarioActual = await conexion.query(
      `SELECT usuarios.* FROM usuarios WHERE usuarios.correo = $1`,
      [correo],
    );

    console.log(usuarioActual);

    if (argon2.verify(usuarioActual.password, password)) {
      console.log("la contraseña introducida es correcta");
    } else {
      console.log("contraseña incrorrecta");
    }
  }
});

export default router;
