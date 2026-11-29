"use strict";
import express from "express";
import cors from "cors";
import { Router } from "express";

const app = express();

app.use(cors());

const router = Router();

router.get('/', (req, res) => {
    const usuarioId = req.session.usuarioId;
    const usuarioCorreo = req.session.usuarioCorreo;
})

export default router;