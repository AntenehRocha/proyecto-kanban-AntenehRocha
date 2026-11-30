document.addEventListener("DOMContentLoaded", () => {
  const botonCerrarSesion = document.getElementById("cerrarSesion");

  botonCerrarSesion.addEventListener("click", (e) => {
    axios.post("http://localhost:3000/cerrarSesion", {}).then((respuesta) => {
      console.log(respuesta.data.mensaje);
      if (respuesta.data.status == 200) {
        window.location.href = "/login.html";
      }
    });
  });
});
