'use strict'
const express = require('express');
const argon2 = require('argon2');
const cors = require('cors');

const app = express();

app.use(express.json());

app.use(cors());


app.post('/registrarse', async (req, res) => {
    const correo = req.body.correo;
    const password = req.body.password;

    async function cifrarContraseña(password) {
        try {
            const contraseñaCifrada = await argon2.hash(password);
            console.log(contraseñaCifrada);

            return contraseñaCifrada;

        } catch {
            console.log('no se ha podido cifrar la contraseña');

        }
    }

    const contraseñaCifrada = await cifrarContraseña(password);

    console.log(contraseñaCifrada);

    return correo && contraseñaCifrada;
})


app.listen(3000, () => {
    console.log('el servidor esta escuchando en el puerto 3000');

})