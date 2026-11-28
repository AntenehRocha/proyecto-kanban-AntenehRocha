"use strict";
import express from "express";
import cors from "cors";
import registroRouter from "./routes/registro-back.js";
import loginRouter from "./routes/login-back.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/registro", registroRouter);
app.use("/login", loginRouter);

app.listen(3000, () => {
  console.log("el servidor esta escuchando en el puerto 3000");
});
