// import axios from "axios";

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
