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

export default router;
