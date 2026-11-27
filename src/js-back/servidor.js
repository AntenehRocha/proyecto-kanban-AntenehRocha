'use strict'
import { conectarDB } from './db.js';
import express from 'express';
import argon2 from 'argon2';
import cors from 'cors';

const app = express();

app.use(express.json());

app.use(cors());


app.post('/registrarse', async (req, res) => {
    const correo = req.body.correo;
    const password = req.body.password;

    const conexion = await conectarDB();

    const correoEncontrado = await conexion.query(`SELECT usuarios.correo FROM usuarios WHERE correo = $1`, [correo]);

    console.log(correoEncontrado.Result.rows);
    
    if (correoEncontrado === correo) {
        console.log('el usuario ya estaba registrado');
        return;
    } else if (correoEncontrado !== correo) {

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

        const insertarUsuario = `insert into usuarios (correo, password)
        values($1,$2)`;

        const { filaUsuario } = await conexion.query(insertarUsuario, [correo, contraseñaCifrada])

        console.log(`el usuario "${correo}" ha sido registrado con exito`);

    }

})


app.listen(3000, () => {
    console.log('el servidor esta escuchando en el puerto 3000');

})