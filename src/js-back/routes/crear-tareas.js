import { Router } from "express";
import { conectarDB } from "../db.js";

const router = Router();

router.post("/", async (req, res) => {
  if (req.session.usuarioId) {
    const nombreTarea = req.body.nombreTarea;
    const columnaTarea = req.body.columnaTarea;
    const descripcionTarea = req.body.descripcionTarea;

    async function crearTareaNueva(
      nombreTarea,
      columnaTarea,
      descripcionTarea,
    ) {
      try {
        const conexion = await conectarDB();

        const crearTarea = ` INSERT INTO tareas (titulo, columna, descripcion, tablero_id)
                values($1, $2, $3, $4)`;

        const { tareaNueva } = await conexion.query(crearTarea, [
          nombreTarea,
          columnaTarea,
          descripcionTarea,
          req.session.usuarioId,
        ]);
      } catch {
        console.log("no se ha podido crear la tarea");
      }
    }

    await crearTareaNueva(nombreTarea, columnaTarea, descripcionTarea);

    res
      .status(200)
      .json({ mensaje: "La tarea se ha creado satisfactoriamente" });
    res.redirect("/tablero/cargarTablero");
  } else {
    res.status(401).json({ mensaje: "No se ha iniciado sesion" });
  }
});

export default router;
