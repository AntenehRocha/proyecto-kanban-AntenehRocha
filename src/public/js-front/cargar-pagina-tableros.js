document.addEventListener("DOMContentLoaded", () => {
  axios
    .post("http://localhost:3000/paginaTableros/devolverTableros", {})
    .then((respuesta) => {
      console.log(respuesta.data);
      const tableros = respuesta.data.tableros;

      const contenedorTableros = document.getElementById("contenedorTableros");

      contenedorTableros.innerHTML = "";

      for (const cada_tablero of tableros) {
        contenedorTableros.innerHTML += `
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">${cada_tablero.nombre}</h5>
                        <p class="card-text">${cada_tablero.descripcion}</p>
                    </div>
                    <div class="card-footer">
                        <button class="btn btn-outline-dark" data-id="${cada_tablero.id}" id="abirTablero">Abrir Tablero</button>
                    </div>
                </div>
            `;
      }

      //const botonAbrirTablero = document.getElementById("abirTablero");

      const botonesAbrirTablero = document.querySelectorAll("#abirTablero");

      for (const botonAbrirTablero of botonesAbrirTablero) {
        botonAbrirTablero.addEventListener("click", (e) => {
          const idTableroClickado = botonAbrirTablero.getAttribute("data-id");
          console.log(idTableroClickado);

          axios
            .post("http://localhost:3000/elegirTablero", {
              idTablero: idTableroClickado,
            })
            .then((respuesta) => {
              console.log(respuesta.data);
              if (respuesta.data.status === 200) {
                window.location.href = "/tablero";
              }
            });
        });
      }
    });
});
