import { Router } from "express";
import { conectarDB } from "../db.js";

const router = Router();

router.get("/", (req, res) => {
  if (req.session.usuarioId) {
    res.status(200).sendFile("pagina-tableros.html", {
      root: "./src/html-privado",
    });
  } else {
    //res.json({ status: 401, mensaje: "debes iniciar sesion para acceder a tus tableros" });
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
    } catch { }
  } else {
  }
});

router.post("/crearTablero", async (req, res) => {
  if (req.session.usuarioId) {
    try {
      const nombreTablero = req.body.nombre;

      async function crearTablero(nombreTablero) {
        const conexion = await conectarDB();

        const crearTablero = `INSERT INTO tableros (nombre, usuario_id) VALUES ($1, $2)`;

        await conexion.query(crearTablero, [
          nombreTablero,
          req.session.usuarioId,
        ]);
      }

      await crearTablero(nombreTablero);

      res.json({
        status: 200,
        mensaje: "el tablero se ha creado correctamente",
      });
    } catch {
      console.log("no se ha podido crear el tablero");
    }
  } else {
    console.log("no estas logueado");
  }
});

export default router;
