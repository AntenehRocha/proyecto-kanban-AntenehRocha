import { Router } from "express";

const router = Router();

router.post("/", (req, res) => {
  req.session.destroy();
  res
    .clearCookie("connect.sid")
    .json({ status: 200, mensaje: "sesion cerrada correctamente" });
});

export default router;
