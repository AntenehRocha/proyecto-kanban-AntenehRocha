export function botonesLogin() {
  const botonModalFormulario = document.getElementById("botonModalLogin");
  const botonCerrarSesion = document.getElementById("cerrarSesion");

  botonModalFormulario.classList.add("d-none");
  botonCerrarSesion.classList.remove("d-none");
}

export function botonesCerrarSesion() {
  const botonModalFormulario = document.getElementById("botonModalLogin");
  const botonCerrarSesion = document.getElementById("cerrarSesion");

  botonModalFormulario.classList.remove("d-none");
  botonCerrarSesion.classList.add("d-none");
}
