// Páginas por rubro (/software-para-...), para quien busca "sistema para inmobiliaria Córdoba".
// La prueba de cada una tiene que ser real: si todavía no trabajamos con ese rubro, se dice.
import type { Pagina } from "./servicios";

export const RUBROS: (Pagina & { corto: string })[] = [
  {
    slug: "software-para-inmobiliarias",
    corto: "Inmobiliarias",
    t: "Software para inmobiliarias",
    tipo: "Sitio y sistema para inmobiliarias",
    tono: "Sitio con buscador y panel para publicar propiedades, hecho en Córdoba.",
    pantalla: {
      titulo: "Propiedades",
      filas: [
        ["Casa 3 dorm., Villa Belgrano", "USD 145.000", "Publicada"],
        ["Depto. 2 amb., Nueva Córdoba", "$ 450.000", "Borrador"],
        ["Lote 600 m², Mendiolaza", "USD 38.000", "Publicada"],
      ],
      aviso: "2 consultas nuevas desde el sitio",
      cambio: { fila: 1, chip: "Publicada", aviso: "Publicada en el sitio hace un instante" },
    },
    pruebaImg: "propier",
    seo: {
      title: "Sitio web y sistema para inmobiliarias en Córdoba | Gavia",
      description:
        "Sitio con buscador, fichas de propiedades y panel para publicar, a medida para inmobiliarias de Córdoba. Precio cerrado por etapa y el código es tuyo.",
    },
    intro:
      "Una inmobiliaria vive de que la encuentren y de responder rápido. Si las propiedades están en un Excel, las fotos en el celular y las consultas en WhatsApp, cada publicación lleva el triple de tiempo. Armamos el sitio con buscador y el panel para publicar, conectados entre sí.",
    senales: [
      "Publicar una propiedad lleva más tiempo que mostrarla.",
      "Las consultas llegan por cinco lados y alguna se pierde.",
      "Dependés de los portales para que te encuentren.",
    ],
    ejemplos: [
      {
        t: "Sitio con buscador",
        d: "Filtros por zona, precio y tipo, y una ficha por propiedad con fotos y botón de WhatsApp.",
      },
      { t: "Panel para publicar", d: "Cargás la propiedad una vez y aparece en el sitio, sin tocar código." },
      { t: "Consultas ordenadas", d: "Cada consulta llega con la propiedad que la persona estaba mirando." },
      { t: "Fichas para compartir", d: "El link de cada ficha, listo para mandar por WhatsApp." },
    ],
    prueba:
      "Estamos construyendo el sitio y el panel de Propier Inmuebles, una inmobiliaria de Córdoba. Antes de programar estudiamos 21 sitios inmobiliarios para ver qué funciona y qué no.",
    faq: [
      {
        q: "¿Puedo seguir publicando en los portales?",
        a: "Sí. Tu sitio no reemplaza a los portales: suma un lugar propio donde te encuentran sin la competencia al lado.",
      },
      {
        q: "¿Cuánto cuesta tenerlo online?",
        a: "Con el tráfico de una inmobiliaria chica o mediana suele alcanzar con planes de hosting gratuitos o muy baratos. Te pasamos el costo antes de empezar.",
      },
    ],
  },
  {
    slug: "software-para-consultorios",
    corto: "Consultorios",
    t: "Software para consultorios",
    tipo: "Turnos y gestión para consultorios",
    tono: "Turnos online, recordatorios y fichas de pacientes, a la medida de tu consultorio.",
    pantalla: {
      titulo: "Agenda de mañana",
      filas: [
        ["09:00", "Martina G.", "Confirmado"],
        ["10:30", "Lucas P.", "Sin confirmar"],
        ["12:00", "Libre", "Disponible"],
      ],
      aviso: "Recordatorios enviados a las 8:00",
      cambio: { fila: 1, chip: "Confirmado", aviso: "Lucas confirmó por el recordatorio" },
    },
    seo: {
      title: "Sistema de turnos y gestión para consultorios en Córdoba | Gavia",
      description:
        "Turnos online, recordatorios automáticos y fichas de pacientes para consultorios, sin costo por profesional. Estudio de software de Córdoba.",
    },
    intro:
      "En un consultorio, cada turno perdido es una hora que no se cobra. Si la agenda está en un cuaderno o en el WhatsApp de la secretaria, los turnos se pisan, los pacientes se olvidan y nadie sabe bien qué pasó con el de ayer.",
    senales: [
      "Los turnos se dan por WhatsApp y a veces se pisan.",
      "Hay pacientes que no vienen y no avisan.",
      "Los datos de cada paciente están repartidos entre papel y planillas.",
    ],
    ejemplos: [
      { t: "Turnos online", d: "El paciente elige un horario libre y el sistema no deja reservarlo dos veces." },
      { t: "Recordatorios", d: "Un aviso automático el día anterior, para que vengan o avisen." },
      { t: "Ficha del paciente", d: "Historial de turnos y notas, con lo que puede ver cada persona del equipo." },
      { t: "Resumen del mes", d: "Turnos atendidos, ausencias y cobros, sin armar nada a mano." },
    ],
    prueba:
      "Todavía no tenemos un consultorio como cliente, y preferimos decirlo. Lo más cercano: un consultorio nos escribió con preguntas sobre precio, usuarios y planillas, y esas respuestas hoy están en nuestras preguntas frecuentes.",
    faq: [
      {
        q: "¿Cobran por profesional?",
        a: "No. Lo usan todos los profesionales y secretarias que necesites, cada persona con sus permisos.",
      },
      {
        q: "¿Puedo pasar mis planillas de pacientes?",
        a: "Sí. Lo que tenés en Excel lo migramos nosotros y está dentro del precio. Lo que está en papel lo carga tu equipo desde el sistema, cuando quiera.",
      },
      {
        q: "¿Los datos de mis pacientes quedan protegidos?",
        a: "Cada persona entra con su usuario y ve solo lo que le corresponde, y los datos tienen copia de seguridad. Quién ve qué lo dejamos por escrito en los requerimientos.",
      },
    ],
  },
  {
    slug: "software-para-distribuidoras",
    corto: "Distribuidoras y comercios",
    t: "Software para distribuidoras",
    tipo: "Pedidos, stock y repartos",
    tono: "Pedidos, stock, cobros y repartos en un solo sistema, para distribuidoras y comercios.",
    pantalla: {
      titulo: "Repartos de hoy",
      filas: [
        ["#1042 Almacén Sur", "3 bultos", "Entregado"],
        ["#1043 Kiosco Centro", "1 bulto", "En camino"],
        ["#1044 Dietética Norte", "5 bultos", "Pendiente"],
      ],
      aviso: "4 de 9 entregas hechas",
      cambio: { fila: 1, chip: "Entregado", aviso: "5 de 9 entregas hechas" },
    },
    seo: {
      title: "Sistema de pedidos y stock para distribuidoras en Córdoba | Gavia",
      description:
        "Pedidos online, stock con alertas, cobros de Mercado Pago conciliados y hoja de ruta para el chofer. Software a medida para distribuidoras y comercios.",
    },
    intro:
      "Una distribuidora mueve mucho y deja rastro en todos lados: pedidos por WhatsApp, stock en una planilla, cobros en Mercado Pago y la hoja de ruta en papel. Lo unimos en un sistema para que sepas qué salió, qué falta y qué cobraste.",
    senales: [
      "Los pedidos llegan por mensaje y alguien los pasa a mano.",
      "El stock real no coincide con la planilla.",
      "Cruzás los cobros con las ventas a fin de mes, a mano.",
    ],
    ejemplos: [
      { t: "Portal de pedidos", d: "Tus clientes arman el pedido solos y ven en qué estado está." },
      { t: "Stock con alertas", d: "Cada venta descuenta del stock y el sistema avisa cuándo reponer." },
      { t: "Cobros conciliados", d: "Cada cobro de Mercado Pago o transferencia cruzado con su venta." },
      { t: "Hoja de ruta", d: "El chofer ve sus entregas en orden en el celular y marca cada una." },
    ],
    prueba:
      "Todavía no trabajamos con una distribuidora. Lo que sí hicimos: UTN Hub, un sistema en uso con un robot que trabaja solo, y el panel de Propier. En la portada podés ver cómo se verían los pedidos, el stock y los repartos.",
    faq: [
      {
        q: "¿Se conecta con Mercado Pago?",
        a: "Mercado Pago permite consultar los cobros desde otros sistemas, así que en general sí. Lo confirmamos en el relevamiento, antes de cotizar.",
      },
      {
        q: "¿El chofer tiene que instalar algo?",
        a: "No. Es una app web: se abre desde el celular con un link, sin pasar por la tienda.",
      },
    ],
  },
];
