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

      const tareasTablero = await conexion.query(
        `SELECT tareas.* FROM tareas WHERE tareas.tablero_id = $1`,
        [tableroUsuarioActual.rows[0].id],
      );

      function generarTablero(columnasTablero, tareasTablero) {
        let columnasUsuario = "";
        for (const cada_columna of columnasTablero.rows[0].columnas) {
          columnasUsuario += `
              <section class="d-flex flex-column bg-light border rounded-4 p-3 columnasUsario" style="width: 18rem;">
          <h2 class="h6 fw-bold text-uppercase text-secondary mb-3">${cada_columna}</h2>
          `;
          for (let i = 0; i < tareasTablero.rows.length; i++) {
            if (tareasTablero.rows[i].columna === cada_columna) {
              columnasUsuario += `
          <div class="card shadow-sm mb-2" draggable="true">
          <div class="card-body">
          <h5 class="card-title">${tareasTablero.rows[i].titulo}</h5>
          <p class="card-text text-muted small">${tareasTablero.rows[i].descripcion}</p>
          </div>
          <div class="card-footer bg-transparent border-0 text-end">
          <button class="btn btn-sm btn-outline-dark">Compartir</button>
          </div>
          </div>
          `;
            }
          }
          columnasUsuario += `
          </section>
          `;
        }
        return columnasUsuario;
      }
      res.send(generarTablero(columnasTablero, tareasTablero));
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
