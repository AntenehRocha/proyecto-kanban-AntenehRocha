import { Router } from "express";
import { conectarDB } from "../db.js";

const router = Router();

router.get("/", (req, res) => {
  if (req.session.usuarioId) {
    res.status(200).sendFile("pagina-tableros.html", {
      root: "./src/html-privado",
    });
  } else {
    res.redirect("/login.html");
  }
});

router.post("/devolverTableros", async (req, res) => {
  if (req.session.usuarioId) {
    try {
      const conexion = await conectarDB();

      const obtenerTableros = `SELECT tableros.* FROM tableros WHERE tableros.usuario_id = $1`;

      const tableros = await conexion.query(obtenerTableros, [
        req.session.usuarioId,
      ]);

      res.json({ status: 200, tableros: tableros.rows });
    } catch {}
  } else {
  }
});

export default router;
