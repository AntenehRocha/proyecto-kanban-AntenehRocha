document.addEventListener("DOMContentLoaded", () => {
  axios
    .post("http://localhost:3000/tablero/cargarTablero", {})
    .then((respuesta) => {
      const htmlTablero = respuesta.data;

      const mainTablero = document.getElementById("mainTablero");

      mainTablero.innerHTML = htmlTablero;

      const columnasUsuario = document.querySelectorAll(".columnasUsario");
      const tareasUsuario = document.querySelectorAll(".card");

      let cardActual = null;

      for (const cada_tarea of tareasUsuario) {
        cada_tarea.addEventListener("dragstart", (e) => {
          cardActual = cada_tarea;
        });
      }

      for (const cada_columna of columnasUsuario) {
        cada_columna.addEventListener("dragover", (e) => {
          e.preventDefault();
        });

        cada_columna.addEventListener("drop", (e) => {
          cada_columna.appendChild(cardActual);
        });
      }
    });
});
