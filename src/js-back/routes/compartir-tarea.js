import { Router } from "express";

const router = Router();

router.post("/", async (req, res) => {
  const tareaId = req.body.tareaId;
  const usuarioElegido = req.body.correoUsuarioElegido;
});

export default router;
