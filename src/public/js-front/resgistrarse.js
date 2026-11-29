// import axios from "axios";

function EnviarDatos() {
  try {
    document.addEventListener("DOMContentLoaded", () => {
      const avisoLogin = document.getElementById("avisoLogin");
      const botonRegistro = document.getElementById("botonEnviarRegistro");

      botonRegistro.addEventListener("click", (e) => {
        e.preventDefault();

        const correoElectronico = document.getElementById("correoLogin").value;
        const password = document.getElementById("passwordLogin").value;

        axios
          .post("http://localhost:3000/registro", {
            correo: correoElectronico,
            password: password,
          })
          .then((respuesta) => {
            if (respuesta.status == 200) {
              console.log(respuesta.data.mensaje);
              console.log(respuesta.data);
              console.log(respuesta.data.usuarioCorreo.correo);

              avisoLogin.innerHTML = `<div class="alert alert-success text-center p-3"> Bienvenido ${respuesta.data.usuarioCorreo.correo} </div> `;
            }
          })
          .catch((error) => {
            console.dir(error.response.data.mensaje);

            avisoLogin.innerHTML = `<div class="alert alert-danger text-center p-3"> El correo ${error.response.data.mensaje} </div> `;
          });
      });
    });
  } catch {
    console.log("no se han podido recoger los datos de registro");
  }
}

EnviarDatos();
