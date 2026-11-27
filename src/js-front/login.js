// import axios from "axios";

function obtenerDatos() {
    try {
        document.addEventListener("DOMContentLoaded", () => {
            const botonLogin = document.getElementById('botonEnviar');

            botonLogin.addEventListener('click', (e) => {
                e.preventDefault();

                const correoElectronico = document.getElementById('correoLogin').value;
                const password = document.getElementById('passwordLogin').value;

                if (correoElectronico.length < 1) {
                    return;
                }

                if (password.length < 1) {
                    return;
                }

                function validarEmail(correoElectronico) {
                    const input = document.createElement('input');
                    input.type = 'email';
                    input.value = correoElectronico;

                    const resultado = input.validity.valid;

                    return resultado;
                }

                const resultado = validarEmail(correoElectronico);

                if (resultado == false) {
                    return;
                } else if (resultado == true) {
                    console.log('el email es valido');

                }

                let usuarioDatos = [];

                usuarioDatos.push('correo', correoElectronico);
                usuarioDatos.push('password', password);

                axios.post('http://localhost:3000/registrarse', {
                    correo: correoElectronico,
                    password: password
                })

            })
        })
    } catch {
        console.log('no se han podido recoger los datos de login');
    }
}

obtenerDatos();