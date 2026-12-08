// Chequeo de plazoRespuesta: node src/respuesta.check.ts
import assert from "node:assert/strict";
import { plazoRespuesta as p, ahoraEnCordoba } from "./respuesta.ts";

assert.equal(p(1, 10, 5), "mañana antes de las 10:05"); // lunes en horario
assert.equal(p(5, 15, 30), "el lunes antes de las 15:30"); // viernes en horario
assert.equal(p(2, 7, 0), "hoy antes de las 18"); // martes temprano
assert.equal(p(3, 20, 0), "mañana antes de las 18"); // miércoles a la noche
assert.equal(p(5, 19, 0), "el lunes antes de las 18"); // viernes a la noche
assert.equal(p(6, 12, 0), "el lunes antes de las 18"); // sábado
assert.equal(p(0, 12, 0), "mañana antes de las 18"); // domingo
assert.equal(p(5, 15, 30, "en"), "on Monday before 15:30");
assert.equal(p(3, 20, 0, "en"), "tomorrow before 6 pm");
// 2026-12-08 13:00 UTC es martes 10:00 en Córdoba (UTC-3).
assert.deepEqual(ahoraEnCordoba(new Date("2026-12-08T13:00:00Z")), { dia: 2, hora: 10, min: 0 });
console.log("respuesta: ok");
