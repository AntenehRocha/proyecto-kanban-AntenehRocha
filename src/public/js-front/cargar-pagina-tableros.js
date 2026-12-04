document.addEventListener("DOMContentLoaded", () => {
  axios.post("/paginaTableros/devolverTableros", {}).then((respuesta) => {
    console.log(respuesta.data);
    const tableros = respuesta.data.tableros;

    const contenedorTableros = document.getElementById("contenedorTableros");

    contenedorTableros.innerHTML = "";

    for (const cada_tablero of tableros) {
      contenedorTableros.innerHTML += `
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">${cada_tablero.nombre}</h5>
                    </div>
                    <div class="card-footer">
                        <button class="btn btn-outline-dark" data-id="${cada_tablero.id}" id="abirTablero">Abrir Tablero</button>
                    </div>
                </div>
            `;
    }

    contenedorTableros.innerHTML += `
        <button class="btn btn-outline-dark mt-5" type="button" data-bs-target="#crearTablero" data-bs-toggle="modal"
      id="botonCrearTablero">
      Crear nuevo tablero
    </button>
    `;

    //const botonAbrirTablero = document.getElementById("abirTablero");

    const botonesAbrirTablero = document.querySelectorAll("#abirTablero");

    for (const botonAbrirTablero of botonesAbrirTablero) {
      botonAbrirTablero.addEventListener("click", (e) => {
        const idTableroClickado = botonAbrirTablero.getAttribute("data-id");
        console.log(idTableroClickado);

        axios
          .post("/elegirTablero", {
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

  const botonCrearTableroModal = document.getElementById(
    "botonCrearTableroModal",
  );

  botonCrearTableroModal.addEventListener("click", (e) => {
    e.preventDefault();
    const nombreTablero = document.getElementById("nombreTablero").value;

    axios
      .post("/paginaTableros/crearTablero", {
        nombre: nombreTablero,
      })
      .then((respuesta) => {
        if (respuesta.data.status === 200) {
          window.location.reload();
        }
      });
  });
});
