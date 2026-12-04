import { Router } from "express";
import session from "express-session";

const router = Router();

router.post("/", (req, res) => {
  const idTablero = req.body.idTablero;
  req.session.idTablero = idTablero;
  res.json({ status: 200 });
});

export default router;