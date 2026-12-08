import type { DatosPantalla } from "./components/Pantalla.astro";

// Lo que vendemos, en un solo lugar: la lista de la portada, las páginas /servicios/[slug] y el pie.
// Cada servicio se nombra por lo que le resuelve al dueño (t) y por cómo se lo busca en Google (tipo).
// Lo que dice cada página es un compromiso: no sumar nada que el equipo no vaya a cumplir.

/** Lo que necesita una página de servicio o de rubro (ver components/Landing.astro). */
export type Pagina = {
  slug: string;
  t: string;
  tipo: string;
  /** Segunda línea del título; si falta, "{tipo} a medida, para pymes…". */
  tono?: string;
  /** Título y descripción para Google. */
  seo: { title: string; description: string };
  /** Primer párrafo de la página. */
  intro: string;
  /** "Te sirve si…": señales de que es lo que necesitás. */
  senales: string[];
  /** Cosas concretas que se pueden construir. */
  ejemplos: { t: string; d: string }[];
  /** Ventana de ejemplo de la cabecera (datos inventados, marcada "Ejemplo"). */
  pantalla: DatosPantalla;
  /** Prueba: lo que ya hicimos que se parece. Si no hay, se dice. */
  prueba: string;
  /** Captura real que acompaña la prueba; solo si la prueba es ese proyecto. */
  pruebaImg?: "propier" | "utnhub";
  faq: { q: string; a: string }[];
};

export type Servicio = Pagina & { d: string };

export const SERVICIOS: Servicio[] = [
  {
    slug: "sistemas-de-gestion-a-medida",
    t: "Ordenar tu negocio",
    tipo: "Sistemas de gestión",
    d: "Stock, pedidos, turnos, clientes o facturación en un solo lugar, con lo que necesita ver cada persona de tu equipo.",
    pantalla: {
      titulo: "Panel del día",
      filas: [
        ["Pedidos nuevos", "14", "Al día"],
        ["Stock bajo el mínimo", "3 productos", "Reponer"],
        ["Turnos de mañana", "9", "Confirmados"],
      ],
      aviso: "Actualizado hace un minuto",
      cambio: { fila: 1, chip: "Pedido hecho", aviso: "Pedido al proveedor enviado solo" },
    },
    pruebaImg: "propier",
    seo: {
      title: "Sistema de gestión a medida para pymes en Córdoba | Gavia",
      description:
        "Sistemas de gestión a medida para pymes: stock, pedidos, turnos y clientes en un solo lugar. Sin costo por usuario, precio cerrado por etapa y el código es tuyo.",
    },
    intro:
      "Si tu empresa funciona con planillas de Excel, cuadernos y mensajes de WhatsApp, cada dato vive en un lugar distinto y depende de que alguien se acuerde de pasarlo. Un sistema de gestión pone todo en un solo lugar, armado según cómo trabaja tu equipo, no al revés.",
    senales: [
      "Hay una planilla que solo entiende una persona.",
      "Para saber cuánto stock queda o cómo viene un pedido, hay que preguntar.",
      "Probaste un sistema genérico y terminaste haciendo todo por fuera.",
    ],
    ejemplos: [
      { t: "Stock con alertas", d: "Cada venta descuenta del stock y el sistema avisa cuándo reponer." },
      { t: "Pedidos y clientes", d: "Cada pedido con su estado, su historial y quién lo está atendiendo." },
      { t: "Turnos y agenda", d: "Reservas online sin turnos pisados y con recordatorio automático." },
      { t: "Reportes al día", d: "Los números del negocio salen solos de lo que ya se carga." },
    ],
    prueba:
      "Para Propier Inmuebles, una inmobiliaria de Córdoba, estamos construyendo el panel donde publican y administran cada propiedad.",
    faq: [
      {
        q: "¿Me sirve si hoy uso Excel?",
        a: "Sí, es el caso más común. Tus planillas las migramos nosotros y está dentro del precio, así arrancás con tus datos cargados.",
      },
      {
        q: "¿Cobran por usuario?",
        a: "No. El sistema es tuyo: lo usa toda la gente que necesites, cada persona con sus permisos.",
      },
      {
        q: "¿Y si mañana cambia cómo trabajamos?",
        a: "Se adapta el sistema. Cada cambio lo cotizamos y lo aprobás antes de hacerlo, con el mismo precio cerrado por etapa.",
      },
    ],
  },
  {
    slug: "desarrollo-web-y-apps",
    t: "Atender mejor a tus clientes",
    tipo: "Sitios, apps web y móviles",
    d: "Un sitio, un portal o una app para que te encuentren, pidan o reserven sin tener que llamarte.",
    pantalla: {
      titulo: "Consultas de hoy",
      filas: [
        ["Casa en Cerro de las Rosas", "WhatsApp", "Respondida"],
        ["Depto. en Nueva Córdoba", "Formulario", "Nueva"],
        ["Reserva sábado 10:30", "Online", "Confirmada"],
      ],
      aviso: "3 consultas, ninguna por teléfono",
      cambio: { fila: 1, chip: "Respondida", aviso: "Todas las consultas respondidas" },
    },
    pruebaImg: "propier",
    seo: {
      title: "Desarrollo de sitios web y apps a medida en Córdoba | Gavia",
      description:
        "Sitios, portales y apps web y móviles a medida para pymes de Córdoba y Argentina: que tus clientes te encuentren, pidan y reserven sin llamarte.",
    },
    intro:
      "Tus clientes te buscan en el celular. Un sitio o una app bien hecha hace que te encuentren, entiendan qué ofrecés y puedan pedir, reservar o seguir su pedido solos, sin esperar a que alguien conteste un mensaje.",
    senales: [
      "Respondés las mismas preguntas por WhatsApp todos los días.",
      "Tu sitio no existe, está desactualizado o no se ve bien en el celular.",
      "Tus clientes llaman para saber en qué estado está su pedido.",
    ],
    ejemplos: [
      { t: "Sitio con catálogo", d: "Tus productos o propiedades con buscador y una ficha para cada uno." },
      { t: "Portal de clientes", d: "El cliente arma su pedido y ve en qué estado está sin preguntar." },
      { t: "Reservas online", d: "Tus clientes eligen un horario libre desde el celular." },
      { t: "App para tu equipo", d: "Por ejemplo, la hoja de ruta del chofer, que marca cada entrega." },
    ],
    prueba:
      "Para Propier Inmuebles estamos construyendo su sitio con buscador y fichas de cada propiedad. Antes de programar estudiamos 21 sitios inmobiliarios.",
    faq: [
      {
        q: "¿Cuánto me cuesta mantenerlo online?",
        a: "Depende del tráfico. Te pasamos el costo del hosting antes de empezar; muchos sitios chicos corren en planes gratuitos.",
      },
      {
        q: "¿Lo puedo actualizar yo?",
        a: "Sí. Si tu sitio tiene contenido que cambia, como productos o precios, te armamos un panel para cargarlo sin depender de nosotros.",
      },
      {
        q: "¿App o sitio web?",
        a: "Casi siempre alcanza con un sitio o una app web que funciona en el celular, sin pasar por las tiendas. Si de verdad hace falta una app instalable, te lo decimos y por qué.",
      },
    ],
  },
  {
    slug: "automatizacion-e-integraciones",
    t: "Sacarte tareas de encima",
    tipo: "Integraciones y automatización",
    d: "Conectamos los programas que ya usás, como Mercado Pago con tus ventas, y hacemos solos los trámites que hoy alguien repite a mano.",
    pantalla: {
      titulo: "Tareas automáticas",
      filas: [
        ["Cobros conciliados", "32 de 32", "Listo"],
        ["Reporte mensual", "08:00", "Enviado"],
        ["Facturas de proveedores", "4 nuevas", "Pendiente"],
      ],
      aviso: "Corriendo solas desde las 07:00",
      cambio: { fila: 2, chip: "Cargadas", aviso: "4 facturas cargadas sin tocar nada" },
    },
    pruebaImg: "utnhub",
    seo: {
      title: "Automatización de procesos e integraciones para pymes | Gavia",
      description:
        "Automatizamos las tareas que tu equipo repite a mano y conectamos los programas que ya usás. Estudio de software de Córdoba, precio cerrado por etapa.",
    },
    intro:
      "Muchas veces no hace falta un sistema nuevo: hace falta que los que ya tenés se hablen entre sí. Copiar datos de un lado a otro, armar el mismo reporte cada mes o revisar una página hasta que aparezca algo son tareas que una computadora hace sola y sin errores.",
    senales: [
      "Alguien pasa datos a mano de un programa a otro.",
      "Cada mes se arma el mismo reporte copiando y pegando.",
      "Hay que revisar algo todo el tiempo para enterarse cuando cambia.",
    ],
    ejemplos: [
      { t: "Cobros conciliados", d: "Cada cobro de Mercado Pago o transferencia cruzado con su venta y su comisión." },
      { t: "Programas conectados", d: "Lo que se carga en uno aparece en el otro, sin pasarlo a mano." },
      { t: "Avisos automáticos", d: "Un mail o un mensaje cuando pasa algo que te importa." },
      { t: "Reportes que se arman solos", d: "Los números del mes listos, sin copiar y pegar." },
      { t: "Robots que vigilan", d: "Un programa que revisa por vos y actúa cuando aparece lo que esperás." },
    ],
    prueba:
      "En UTN Hub hicimos un robot que vigila el sistema de la facultad, anota al estudiante cuando se libera un cupo y le avisa al celular.",
    faq: [
      {
        q: "¿Tengo que cambiar los programas que uso?",
        a: "No. La idea es trabajar con lo que ya tenés. Si algún programa no permite conectarse, te lo decimos antes de cotizar.",
      },
      {
        q: "¿Qué pasa si algo falla?",
        a: "Lo armamos para que avise cuando no puede hacer su trabajo, así nadie se entera tarde. Con el abono de mantenimiento lo revisamos nosotros.",
      },
    ],
  },
  {
    slug: "iot-dispositivos-conectados",
    t: "Saber qué pasa en tu planta",
    tipo: "Dispositivos conectados (IoT)",
    d: "Sensores y equipos conectados a tu sistema, para medir y controlar lo que hoy se anota a mano. Ya armamos paneles con ESP32 y equipos con Raspberry Pi.",
    pantalla: {
      titulo: "Cámara de frío",
      filas: [
        ["Sensor 1", "3,8 °C", "Normal"],
        ["Sensor 2", "7,4 °C", "Alerta"],
        ["Puerta", "Cerrada", "Normal"],
      ],
      aviso: "Aviso enviado al encargado",
      cambio: { fila: 1, chip: "Normal", aviso: "Temperatura otra vez en rango", b: "4,1 °C" },
    },
    seo: {
      title: "IoT y dispositivos conectados para empresas en Córdoba | Gavia",
      description:
        "Sensores y equipos conectados a tu sistema para medir y controlar tu planta, depósito o local. Hardware y software del mismo equipo, en Córdoba.",
    },
    intro:
      "Temperaturas, niveles, consumos o máquinas encendidas: lo que hoy alguien anota en un cuaderno puede medirse solo y verse en el celular. Armamos el dispositivo y el software que muestra los datos, así no tenés que coordinar a dos proveedores.",
    senales: [
      "Alguien anota a mano lecturas de equipos o sensores.",
      "Te enterás tarde cuando una máquina se para o algo se sale de rango.",
      "Querés ver qué pasa en el local o la planta sin estar ahí.",
    ],
    ejemplos: [
      { t: "Panel de sensores", d: "Las mediciones de tu planta en vivo, en la computadora o el celular." },
      { t: "Alertas fuera de rango", d: "Un aviso apenas una temperatura o un nivel se pasa del límite." },
      { t: "Historial de mediciones", d: "Lo medido queda guardado para ver tendencias y comparar." },
    ],
    prueba:
      "Armamos SenseBoard, un panel de sensores con ESP32, y equipos con Arduino y Raspberry Pi. Benjamín, del equipo, viene de Ingeniería en Computación.",
    faq: [
      {
        q: "¿Se puede conectar a las máquinas que ya tengo?",
        a: "Muchas veces sí, sumando un sensor o leyendo la señal que ya dan. Lo vemos en el relevamiento, antes de cotizar.",
      },
      {
        q: "¿Necesito internet en la planta?",
        a: "Para ver los datos desde afuera, sí. Si la conexión se corta, el equipo puede guardar las mediciones y mandarlas cuando vuelve.",
      },
    ],
  },
  {
    slug: "mantenimiento-de-software",
    t: "Que todo siga andando",
    tipo: "Mantenimiento",
    d: "Después de la entrega seguimos: soporte, mejoras y copias de seguridad con un abono mensual.",
    pantalla: {
      titulo: "Reporte de noviembre",
      filas: [
        ["Copias de seguridad", "30 de 30", "Verificadas"],
        ["Actualizaciones", "2 aplicadas", "Al día"],
        ["Exportar pedidos a Excel", "Pedido", "Pendiente"],
      ],
      aviso: "Reporte mensual listo para leer",
      cambio: { fila: 2, chip: "Entregado", aviso: "Pedido del mes entregado" },
    },
    pruebaImg: "utnhub",
    seo: {
      title: "Mantenimiento y soporte de software para pymes | Gavia",
      description:
        "Soporte, mejoras y copias de seguridad para el software de tu empresa con un abono mensual opcional. Reporte de lo que se hizo cada mes.",
    },
    intro:
      "Un sistema necesita cuidado después de la entrega: copias de seguridad, actualizaciones y los ajustes que aparecen cuando el equipo lo usa todos los días. El abono de mantenimiento es opcional y lo cancelás cuando quieras.",
    senales: [
      "Tenés un sistema andando y nadie que lo cuide.",
      "No sabés si tus datos tienen copia de seguridad.",
      "Querés sumar mejoras de a poco, sin armar un proyecto nuevo cada vez.",
    ],
    ejemplos: [
      { t: "Soporte", d: "Si algo no anda, nos escribís y lo resolvemos." },
      { t: "Copias de seguridad", d: "Tus datos guardados y probados, por si alguna vez hacen falta." },
      { t: "Mejoras de a poco", d: "Los ajustes que van surgiendo con el uso, sin un proyecto nuevo." },
      { t: "Reporte mensual", d: "Qué se hizo cada mes, por escrito." },
    ],
    prueba:
      "UTN Hub está en uso y lo mantenemos nosotros: cada cambio se prueba solo antes de publicarse, para no romper lo que ya anda.",
    faq: [
      {
        q: "¿Mantienen sistemas que no hicieron ustedes?",
        a: "Depende de cómo esté hecho. Lo revisamos primero y te decimos con honestidad si conviene mantenerlo o rehacer alguna parte.",
      },
      {
        q: "¿Es obligatorio?",
        a: "No. El código es tuyo y lo puede seguir cualquier programador. El abono es para quien prefiere no ocuparse.",
      },
    ],
  },
];
