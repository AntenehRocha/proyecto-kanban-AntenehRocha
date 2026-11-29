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

    if (usuarioActual.rows[0]) {
      console.log(usuarioActual.rows[0].password);

      if (await argon2.verify(usuarioActual.rows[0].password, password)) {
        console.log("la contraseña introducida es correcta");
        req.session.usuarioId = usuarioActual.rows[0].id;
        req.session.usuarioCorreo = usuarioActual.rows[0].correo;
        res.json({
          status: 200,
          mensaje: "Se ha iniciado sesion correctamente",
        });
      } else {
        console.log("contraseña incrorrecta");
        res.status(409).json({ mensaje: "contraseña incorrecta" });
      }
    } else {
      console.log("el usuario no existe");
      res.status(409).json({ mensaje: "el usuario no existe" });
    }
  }

  await compararContraseñas();
});

export default router;
