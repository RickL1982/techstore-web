function mostrarMensaje(nombreProducto) {
  const salida = document.getElementById("mensaje-consulta");
  salida.textContent =
    "Producto seleccionado para cotización: " +
    nombreProducto +
    ". Sitio publicado correctamente en producción.";
}