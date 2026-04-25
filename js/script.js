AOS.init();

let citas = [];

// Inicializar datepicker
$("#fecha").datepicker({
  dateFormat: "yy-mm-dd",
  minDate: 0,
  onSelect: function(dateText) {
    cargarHoras(dateText);
  }
});

// Horarios base
const horasBase = [
    "07:00", "08:00", "09:00", "10:00",
  "11:00", "12:00", "13:00",
  "14:00", "15:00", "16:00",
  "17:00", "18:00"
];

// Cargar horas disponibles
function cargarHoras(fecha) {
  $("#hora").empty().append('<option value="">Selecciona hora</option>');
  $("#horasDisponibles").empty();

  let ocupadas = citas
    .filter(c => c.fecha === fecha)
    .map(c => c.hora);

  horasBase.forEach(hora => {
    if (!ocupadas.includes(hora)) {

      //agregar al select
      $("#hora").append(`<option value="${hora}">${hora}</option>`);

      //mostrar visualmente
      $("#horasDisponibles").append(
        `<div class="hora">${hora}</div>`
      );

    }
  });

  // Si no hay horas disponibles
  if ($("#horasDisponibles").children().length === 0) {
    $("#horasDisponibles").html("<p>No hay horarios disponibles</p>");
  }
}
// Registrar cita
$("#reservar").click(function() {
  let nombre = $("#nombre").val();
  let fecha = $("#fecha").val();
  let hora = $("#hora").val();
  let servicio = $("#servicio").val();

  if (!nombre || !fecha || !hora || !servicio) {
    Swal.fire("Error", "Completa todos los campos", "warning");
    return;
  }

  let nuevaCita = { nombre, fecha, hora, servicio };
  citas.push(nuevaCita);

  Swal.fire("Éxito", "Cita registrada", "success");

  mostrarCitas();
  cargarHoras(fecha);

  $("input, select").val("");
});

// Mostrar citas
function mostrarCitas() {
  $("#listaCitas").empty();

  citas.forEach((cita, index) => {
    $("#listaCitas").append(`
      <div class="cita">
        <b>${cita.nombre}</b><br>
        ${cita.fecha} - ${cita.hora}<br>
        ${cita.servicio}<br>
        <button class="eliminar" onclick="eliminarCita(${index})">Eliminar</button>
      </div>
    `);
  });
}

// Eliminar cita
function eliminarCita(index) {
  Swal.fire({
    title: "¿Eliminar cita?",
    showCancelButton: true,
    confirmButtonText: "Sí"
  }).then((result) => {
    if (result.isConfirmed) {
      citas.splice(index, 1);
      mostrarCitas();
      Swal.fire("Eliminada", "", "success");
    }
  });
}
