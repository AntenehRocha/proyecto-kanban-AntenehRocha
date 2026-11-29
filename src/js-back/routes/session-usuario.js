"use strict";
import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  const usuarioId = req.session.usuarioId;
  const usuarioCorreo = req.session.usuarioCorreo;

  if (usuarioId !== undefined) {
    res
      .status(200)
      .json({ usuarioId: `${usuarioId}`, usuarioCorreo: `${usuarioCorreo}` });
  } else {
    res.status(401).json({ mensaje: "no hay ninguna sesion ahora" });
    return;
  }
});

export default router;
