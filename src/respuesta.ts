// Cuándo respondemos, según la hora de Córdoba. Prometemos "menos de un día hábil":
// lunes a viernes de 9 a 18. Escribís en horario: antes de la misma hora del día hábil siguiente.
// Fuera de horario: antes de las 18 del próximo día hábil.
// ponytail: no conoce feriados; sumar una lista de fechas si un feriado deja mal parada la promesa.

const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const habil = (dia: number) => dia >= 1 && dia <= 5;

/** dia: 0 = domingo … 6 = sábado; hora y min en la hora de Córdoba. */
export function plazoRespuesta(dia: number, hora: number, min: number): string {
  const enHorario = habil(dia) && hora >= 9 && hora < 18;
  if (habil(dia) && hora < 9) return "hoy antes de las 18";
  // Próximo día hábil: si es el de mañana se dice "mañana"; si no, su nombre.
  let siguiente = (dia + 1) % 7;
  while (!habil(siguiente)) siguiente = (siguiente + 1) % 7;
  const cuando = siguiente === (dia + 1) % 7 ? "mañana" : `el ${DIAS[siguiente]}`;
  if (!enHorario) return `${cuando} antes de las 18`;
  return `${cuando} antes de las ${hora}:${String(min).padStart(2, "0")}`;
}

/** Hora actual en Córdoba, sin depender de la zona horaria de quien mira. */
export function ahoraEnCordoba(fecha = new Date()) {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Argentina/Cordoba",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(fecha);
  const v = (t: string) => partes.find((p) => p.type === t)!.value;
  return { dia: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(v("weekday")), hora: Number(v("hour")), min: Number(v("minute")) };
}
