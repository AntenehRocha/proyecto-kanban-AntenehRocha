"use strict";
import { conectarDB } from "../db.js";
import argon2 from "argon2";
import { Router } from "express";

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

  const idUsuarioRegistrado = await conexion.query(
    `SELECT usuarios.id FROM usuarios WHERE usuarios.correo = $1`,
    [correo],
  );

  /**
   * 

  const crearTablero = await conexion.query(
    `INSERT INTO tableros (nombre, usuario_id)
    values($1, $2)`,
    ["Tablero Predeterminado", idUsuarioRegistrado.rows[0].id],
  );

  const buscarTablero = await conexion.query(
    `SELECT tableros.id FROM tableros WHERE tableros.usuario_id = $1`,
    [idUsuarioRegistrado.rows[0].id],
  );

  const crearTarea = await conexion.query(
    `INSERT INTO tareas (titulo, descripcion, tablero_id)
    values($1, $2, $3)`,
    [
      "Tarea Predeterminada",
      "Aqui va la descripcion",
      buscarTablero.rows[0].id,
    ],
  );

  */

  console.log(`el usuario "${correo}" ha sido registrado con exito`);
  res.status(200).json({
    mensaje: "usuario registrado correctamente",
    usuarioCorreo: { correo },
  });
});

export default router;
