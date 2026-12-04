document.addEventListener("DOMContentLoaded", () => {
  const botonCerrarSesion = document.getElementById("cerrarSesion");

  botonCerrarSesion.addEventListener("click", (e) => {
    axios.post("/cerrarSesion", {}).then((respuesta) => {
      console.log(respuesta.data.mensaje);
      if (respuesta.data.status == 200) {
        window.location.href = "/login.html";
      }
    });
  });
});
