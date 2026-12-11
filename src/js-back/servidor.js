"use strict";
import express from "express";
import cors from "cors";
import registroRouter from "./routes/registro-back.js";
import loginRouter from "./routes/login-back.js";
import sessionUsuario from "./routes/session-usuario.js";
import cerrarSesion from "./routes/cerrar-sesion-back.js";
import cargarPaginaPrincipal from "./routes/cargar-pagina-principal-back.js";
import crearTarea from "./routes/crear-tareas.js";
import devolverColumnas from "./routes/devolver-columnas.js";
import paginaTableros from "./routes/cargar-pagina-tableros-back.js";
import elegirTablero from "./routes/tablero-elegido.js";
import compartirTarea from "./routes/compartir-tarea.js";
import obtenerCorreos from "./routes/devolver-correos.js";
import session from "express-session";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);
app.use(
  session({
    secret: "123456789",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60,
      secure: false,
      httpOnly: true,
    },
  }),
);

app.get("/", (req, res) => {
  res.redirect("/login.html");
});

app.use(express.static("./src/public"));

app.use("/registro", registroRouter);
app.use("/login", loginRouter);
app.use("/session", sessionUsuario);
app.use("/cerrarSesion", cerrarSesion);
app.use("/tablero", cargarPaginaPrincipal);
//app.use('/cargarTablero', cargarPaginaPrincipal);
app.use("/crearTarea", crearTarea);
app.use("/devolverColumnas", devolverColumnas);
app.use("/paginaTableros", paginaTableros);
app.use("/elegirTablero", elegirTablero);
app.use("/compartirTarea", compartirTarea);
app.use("/obtenerCorreos", obtenerCorreos);

app.listen(3000, () => {
  console.log("el servidor esta escuchando en el puerto 3000");
});
