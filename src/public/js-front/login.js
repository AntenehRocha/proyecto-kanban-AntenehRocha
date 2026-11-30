// import axios from "axios";

import { botonesLogin } from "./funciones-comunes.js";

document.addEventListener("DOMContentLoaded", () => {
  axios
    .get("http://localhost:3000/session", {})
    .then((respuesta) => {
      if (respuesta.status == 200) {
        botonesLogin();
      }
    })
    .catch((error) => {
      console.log(error.status);
      console.log(error.data.mensaje);
    });
});

function EnviarDatos() {
  try {
    document.addEventListener("DOMContentLoaded", () => {
      const avisoLogin = document.getElementById("avisoLogin");
      const botonLogin = document.getElementById("botonEnviarLogueo");

      botonLogin.addEventListener("click", (e) => {
        e.preventDefault();

        const correoElectronico = document.getElementById("correoLogin").value;
        const password = document.getElementById("passwordLogin").value;

        axios
          .post(
            "http://localhost:3000/login",
            {
              correo: correoElectronico,
              password: password,
            },
            {
              withCredentials: true,
            },
          )
          .then((respuesta) => {
            console.log(respuesta.data.status);
            console.log(respuesta.data.mensaje);

            if (respuesta.data.status == 200) {
              avisoLogin.innerHTML = `<div class="alert alert-success text-center"> ${respuesta.data.mensaje} </div>`;
              botonesLogin();
            }
          })
          .catch((error) => {
            console.dir(error.response.data.mensaje);
            avisoLogin.innerHTML = `<div class="alert alert-danger text-center"> ${error.response.data.mensaje} </div>`;
          });
      });
    });
  } catch {
    console.log("no se han podido recoger los datos de registro");
  }
}

EnviarDatos();
