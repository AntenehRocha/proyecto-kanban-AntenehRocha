import pg from 'pg';
const { Pool } = pg;


export function conectarDB() {
    try {
        const conexion = new Pool({
            host: "base-datos-postgres",
            user: 'root',
            password: 'root',
            database: 'proyecto-kanban',
            port: 5432
        })
        console.log('se ha conectado correctamente');
        return conexion;
    } catch {
        console.log('no se ha podido conectar a postgres');

    }

}

conectarDB();