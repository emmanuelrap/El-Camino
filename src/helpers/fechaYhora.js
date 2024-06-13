export function sumarMinutosAHora(horaString, minutosAgregar) {
  // Convertir minutosAgregar a número entero si es una cadena
  minutosAgregar = parseInt(minutosAgregar, 10);

  // Dividir la hora y los minutos
  const [hora, minutos] = horaString.split(':').map(Number);

  // Calcular la nueva hora y minutos
  let nuevaHora = hora + Math.floor((minutos + minutosAgregar) / 60);
  let nuevosMinutos = (minutos + minutosAgregar) % 60;

  // Ajustar la nueva hora si excede 24 horas
  nuevaHora = nuevaHora % 24;

  // Formatear la nueva hora
  const nuevaHoraString = `${nuevaHora < 10 ? '0' : ''}${nuevaHora}:${nuevosMinutos < 10 ? '0' : ''}${nuevosMinutos}`;

  return nuevaHoraString;
  // Ejemplo de uso con argumento de minutos como número entero
console.log(sumarMinutosAHora("6:40", 50)); // Output: "07:30"
console.log(sumarMinutosAHora("6:40", "50")); // Output: "07:30"
}


export function formatDate(dateString) {
  const months = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
  ];

  const date = new Date(dateString);
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}


export function formateDateDDMMAAAA(dateString) {
  // Crear un objeto Date a partir de la cadena de fecha
  const date = new Date(dateString);

  // Obtener los componentes de la fecha
  const day = date.getUTCDate();
  const month = date.toLocaleString('es-ES', { month: 'long' });
  const year = date.getUTCFullYear();

  // Formatear la fecha
  const formattedDate = `${day}/${month}/${year}`;
  
  return formattedDate;
}

// Ejemplo de uso
const dateStr = "2024-12-21T08:00:00Z";
const formattedDate = formatDate(dateStr);
console.log(formattedDate); // 21/diciembre/2024
