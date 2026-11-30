// import axios from "axios";

import { botonesCerrarSesion } from "./funciones-comunes.js";

document.addEventListener("DOMContentLoaded", () => {
  const botonCerrarSesion = document.getElementById("cerrarSesion");

  botonCerrarSesion.addEventListener("click", (e) => {
    axios.post("http://localhost:3000/cerrarSesion", {}).then((respuesta) => {
      console.log(respuesta.data.mensaje);
      botonesCerrarSesion();
    });
  });
});
