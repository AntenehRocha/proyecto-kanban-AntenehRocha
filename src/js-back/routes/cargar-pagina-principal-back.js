import { Router } from "express";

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

router.post("/cargarTablero", (req, res) => {
  if (req.session.usuarioId) {
    function generarTablero() {
      return `
          <section class="d-flex column rounded-5 border p-3">
          <p> Tablero </p>
          </section>
          `;
    }
    res.send(generarTablero());
  } else {
    res
      .status(409)
      .json({ mensaje: "no hay ninguna sesion para cargar el tablero" });
  }
});

export default router;
