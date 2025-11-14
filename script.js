// archivo: script.js
document.getElementById("formulario").addEventListener("submit", function(e) {
  e.preventDefault(); // evita que se recargue la página

  const nombre = document.getElementById("nombre").value;
  const correo = document.getElementById("correo").value;
  const fecha = document.getElementById("fecha").value; 
  const motivo = document.getElementById("motivo").value;

  // --- AQUI INSERTAMOS EL CODIGO DE ENVÍO ---
  fetch("guardar.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: "nombre=" + encodeURIComponent(nombre) +
          "&correo=" + encodeURIComponent(correo) +
          "&fecha=" + encodeURIComponent(fecha) +
          "&motivo=" + encodeURIComponent(motivo)
  })
  .then(response => response.text())
  .then(data => {
    console.log("Respuesta del servidor:", data);

    // Mostrar confirmación al usuario
    alert("Gracias " + nombre + ", tu cita ha sido registrada para el día " + fecha);
    
    // Opcional: limpiar formulario
    document.getElementById("formulario").reset();
  })
  .catch(error => {
    console.error("Error:", error);
    alert("Ocurrió un error al guardar los datos.");
  });
  // --- HASTA AQUI EL CODIGO NUEVO ---
});
