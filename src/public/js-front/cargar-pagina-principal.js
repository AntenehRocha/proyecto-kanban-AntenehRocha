document.addEventListener("DOMContentLoaded", () => {
  axios
    .post("http://localhost:3000/tablero/cargarTablero", {})
    .then((respuesta) => {
      const htmlTablero = respuesta.data;

      const mainTablero = document.getElementById("mainTablero");

      mainTablero.innerHTML = htmlTablero;
    });
});
