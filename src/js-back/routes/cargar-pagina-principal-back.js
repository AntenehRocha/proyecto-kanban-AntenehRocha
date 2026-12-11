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
    //const idTableroElegido = req.body.idTablero;

    const idTableroElegido = req.session.idTablero;
    try {
      const conexion = await conectarDB();

      const tableroUsuarioActual = await conexion.query(
        `SELECT tableros.id FROM tableros WHERE tableros.usuario_id = $1`,
        [req.session.usuarioId],
      );

      const tableroElegido = await conexion.query(
        `SELECT tableros.id FROM tableros WHERE tableros.id = $1`,
        [idTableroElegido],
      );

      console.log(tableroUsuarioActual.rows[0].id);

      const columnasTablero = await conexion.query(
        `SELECT tableros.columnas FROM tableros WHERE tableros.id = $1`,
        [tableroUsuarioActual.rows[0].id],
      );

      const columnasTableroElegido = await conexion.query(
        `SELECT tableros.columnas FROM tableros WHERE tableros.id = $1`,
        [tableroElegido.rows[0].id],
      );

      console.log(columnasTablero.rows[0].columnas);
      console.log(columnasTableroElegido.rows[0].columnas);

      const tareasTablero = await conexion.query(
        `SELECT tareas.* FROM tareas WHERE tareas.tablero_id = $1`,
        [tableroUsuarioActual.rows[0].id],
      );

      const tareasTableroElegido = await conexion.query(
        `SELECT tareas.* FROM tareas WHERE tareas.tablero_id = $1`,
        [tableroElegido.rows[0].id],
      );

      console.log(tareasTablero.rows);
      console.log(tareasTableroElegido.rows);

      function generarTablero(columnasTableroElegido, tareasTableroElegido) {
        let columnasUsuario = "";
        for (const cada_columna of columnasTableroElegido.rows[0].columnas) {
          columnasUsuario += `
              <section class="d-flex flex-column bg-light border rounded-4 p-3 columnasUsario" style="width: 18rem;">
          <h2 class="h6 fw-bold text-uppercase text-secondary mb-3">${cada_columna}</h2>
          `;
          for (let i = 0; i < tareasTableroElegido.rows.length; i++) {
            if (tareasTableroElegido.rows[i].columna === cada_columna) {
              columnasUsuario += `
          <div class="card shadow-sm mb-2" draggable="true" data-tarea-id="${tareasTableroElegido.rows[i].id}">
          <div class="card-body">
          <h5 class="card-title">${tareasTableroElegido.rows[i].titulo}</h5>
          <p class="card-text text-muted small">${tareasTableroElegido.rows[i].descripcion}</p>
          </div>
          <div class="card-footer bg-transparent border-0 text-end">
          <button class="btn btn-sm btn-outline-dark" id="botonCompartirTarea" data-tarea-id="${tareasTableroElegido.rows[i].id}" data-bs-toggle="modal" data-bs-target="#formularioCompartirTarea">Compartir</button>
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
      res.send(generarTablero(columnasTableroElegido, tareasTableroElegido));
    } catch {
      console.log("no se ha encontrado el tablero del usuario");
    }
  } else {
    res
      .status(409)
      .json({ mensaje: "no hay ninguna sesion para cargar el tablero" });
  }
});

router.post("/actualizarColumna", async (req, res) => {
  if (req.session.usuarioId) {
    const tareaId = req.body.tareaId;
    const columnaNueva = req.body.columnaNueva;

    async function actualizarColumnaTarea(tareaId, columnaNueva) {
      try {
        const conexion = await conectarDB();

        const actualizarColumna = `UPDATE tareas SET columna = $1 WHERE id = $2`;

        await conexion.query(actualizarColumna, [columnaNueva, tareaId]);
      } catch {
        console.log("no se ha podido actualizar la columna de la tarea");
      }
    }

    await actualizarColumnaTarea(tareaId, columnaNueva);

    res.status(200).json({
      mensaje: "La columna de la tarea se ha actualizado satisfactoriamente",
    });
  } else {
    res.status(401).json({ mensaje: "No se ha iniciado sesion" });
  }
});

export default router;
