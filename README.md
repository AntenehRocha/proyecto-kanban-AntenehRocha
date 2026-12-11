## Tablero Kanban (trabajo de servidor y cliente)

**Autor:** Anteneh Rocha

Esto es una web para entrar con tu cuenta, crear tableros y mover tareas entre columnas, muy parecido a Trello

## Como hice la práctica

1. Primero hice `tablas.sql` con usuarios, tableros y tareas. Así cada tarea queda en su tablero
2. Luego monté el registro y el login. De ahí pasé a cargar los tableros y a crear tareas, moverlas de columna y compartirlas
3. Para arrancarlo usé `docker compose up -d --build` y abrí `http://localhost:3000`
4. Lo que mas me costó fue limitar el acceso de archivos del servidor al cliente por que al final hay que exponer unicamente /public y luego costó tambien el apartado de generar los html desde el back ya que estes parten desde un conetendor vacio que se se rellena con un bucle

## Por que usé cada cosa

- **HTML, CSS y JavaScript** para hacer las pantallas, darles estilo y manejar los botones. **Axios** para mandar las peticiones al servidor
- **Node.js y Express** para montar el servidor y las rutas. **express-session** para mantener la sesión abierta y **Argon2** para guardar las contraseñas como hash
- **PostgreSQL y `pg`** para guardar los datos y consultarlos desde Node. **Docker Compose** para levantar la web y la base de datos juntas

## Diagrama de clases

```mermaid
classDiagram
    Usuario "1" --> "0..*" Tablero : tiene
    Tablero "1" --> "0..*" Tarea : contiene
    Usuario : correo
    Tablero : nombre
    Tarea : titulo
    Tarea : columna
```