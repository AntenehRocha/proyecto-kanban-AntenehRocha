import { Router } from "express";
import { conectarDB } from "../db.js";

const router = Router();

router.post("/", async (req, res) => {
  const conexion = await conectarDB();

  const devolverColumnas = `SELECT tableros.columnas FROM tableros`;

  const obtenerColumnas = await conexion.query(devolverColumnas);

  console.log(obtenerColumnas.rows[0].columnas);

  res.json({ columnas: obtenerColumnas.rows[0].columnas });
});

export default router;
