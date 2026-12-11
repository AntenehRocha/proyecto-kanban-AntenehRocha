import { conectarDB } from "../db.js";
import { Router } from "express";

const router = Router();

router.get("/", async (req, res) => {
  const conexion = await conectarDB();

  const correos = await conexion.query(`SELECT correo FROM usuarios`);

  console.log(correos.rows);

  res.status(200).json({ correos: correos.rows });
});

export default router;
