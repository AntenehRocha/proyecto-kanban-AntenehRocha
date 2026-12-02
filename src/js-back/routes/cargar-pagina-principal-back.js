import { Router } from "express";
import { conectarDB } from "../db.js";

const router = Router();

router.get("/", (req, res) => {
  if (req.session.usuarioId) {
    res.status(200).sendFile("pagina-principal.html", {
      root: "./src/html-privado",
    });
  } else {
    res.redirect("/login.html");
  }
});

router.post("/cargarTablero", async (req, res) => {
  if (req.session.usuarioId) {
    try {
      const conexion = await conectarDB();

      const tableroUsuarioActual = await conexion.query(
        `SELECT tableros.id FROM tableros WHERE tableros.usuario_id = $1`,
        [req.session.usuarioId],
      );

      console.log(tableroUsuarioActual.rows[0].id);

      const columnasTablero = await conexion.query(
        `SELECT tableros.columnas FROM tableros WHERE tableros.id = $1`,
        [tableroUsuarioActual.rows[0].id],
      );

      function generarTablero(columnasTablero) {
        let columnasUsuario = "";
        for (const cada_columna of columnasTablero.rows[0].columnas) {
          columnasUsuario += `
          <section class="d-flex column rounded-5 border p-3">
          <p> ${cada_columna} </p>
          </section>
          `;
        }
        return columnasUsuario;
      }
      res.send(generarTablero(columnasTablero));
    } catch {
      console.log("no se ha encontrado el tablero del usuario");
    }
  } else {
    res
      .status(409)
      .json({ mensaje: "no hay ninguna sesion para cargar el tablero" });
  }
});

export default router;
