document.addEventListener("DOMContentLoaded", () => {
  axios.post("/tablero/cargarTablero", {}).then((respuesta) => {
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

        const tareaId = cardActual.getAttribute("data-tarea-id");
        const columnaNueva = cada_columna.querySelector("h2").textContent;

        console.log(columnaNueva);

        axios
          .post("/tablero/actualizarColumna", {
            tareaId: tareaId,
            columnaNueva: columnaNueva,
          })
          .then((respuesta) => {
            console.log(respuesta.data.mensaje);

            if (respuesta.status === 200) {
              console.log(
                `la tarea con ID ${tareaId} se ha movido a la columna ${columnaNueva}`,
              );
            }
          });
      });
    }
  });

  const modalCrearTarea = document.getElementById("formularioCrearTarea");

  modalCrearTarea.addEventListener("show.bs.modal", (e) => {
    const selectDelFormulario = document.getElementById("columnaTareaCrear");

    selectDelFormulario.innerHTML = "";

    axios.post("/devolverColumnas", {}).then((respuesta) => {
      console.log(respuesta.data.columnas);

      for (const cada_columna of respuesta.data.columnas) {
        selectDelFormulario.innerHTML += `
        <option> ${cada_columna} </option>
        `;
      }
    });
  });

  const botonCreartarea = document.getElementById("botonTareaCrear");

  botonCreartarea.addEventListener("click", (e) => {
    e.preventDefault();

    const nombreTarea = document.getElementById("nombreTareaCrear").value;
    const columnaTarea = document.getElementById("columnaTareaCrear").value;
    const descripcionTarea = document.getElementById(
      "descripcionTareaCrear",
    ).value;

    axios
      .post("/crearTarea", {
        nombreTarea: nombreTarea,
        columnaTarea: columnaTarea,
        descripcionTarea: descripcionTarea,
      })
      .then((respuesta) => {
        console.log(respuesta.data.mensaje);

        if (respuesta.status === 200) {
          window.location.href = "/tablero";
        }
      });
  });

  axios.get("/obtenerCorreos", {}).then((respuesta) => {
    console.log(respuesta.data.correos);

    const selectCompartirTarea = document.getElementById(
      "correoUsuarioCompartir",
    );

    selectCompartirTarea.innerHTML = "";

    for (const cada_correo of respuesta.data.correos) {
      selectCompartirTarea.innerHTML += `
      <option> ${cada_correo.correo} </option>
      `;
    }
  });

  const botonCompartirTarea = document.getElementById("botonCompartirTarea");

  botonCompartirTarea.addEventListener("click", (e) => {
    e.preventDefault();

    const idTareaClickada = botonCompartirTarea.getAttribute("data-tarea-id");
    const correoUsuarioElegido = document.getElementById(
      "correoUsuarioCompartir",
    ).value;

    console.log(idTareaClickada);
    console.log(correoUsuarioElegido);

    axios.post("/compartirTarea", {
      idTarea: idTareaClickada,
      correoUsuarioElegido: correoUsuarioElegido,
    });
  });
});
