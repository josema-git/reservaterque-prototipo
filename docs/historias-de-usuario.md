# Historias de usuario: mantenimiento de ReservaTerque

Cada historia se implementa en su propia rama `feature/hu0X-...` y se integra en `develop` mediante un pull request, después de que pasan las pruebas. `main` solo recibe `develop` cuando se decide publicar una versión. La columna de categoría sigue la clasificación de SWEBOK (Bourque y Fairley, 2014).

| ID | Categoría | Rama |
|---|---|---|
| HU-01 | Correctivo | `feature/hu01-validar-nombre-mascota` |
| HU-02 | Adaptativo | `feature/hu02-node22-ci` |
| HU-03 | Perfectivo | `feature/hu03-exportar-csv` |
| HU-04 | Perfectivo | `feature/hu04-filtro-precio` |
| HU-05 | Preventivo | `feature/hu05-pruebas-utilidades` |

## HU-01. Validar el nombre de la mascota en el servidor

**Como** administrador de Terque, **quiero** que el sistema rechace nombres de mascota de más de 40 caracteres aunque lleguen sin pasar por el formulario, **para** que un dato mal formado no rompa la agenda del cuidador ni el panel de reservas.

Criterios de aceptación:
- Un nombre vacío o solo con espacios se rechaza con el mensaje «Escribe el nombre de tu mascota.».
- Un nombre de más de 40 caracteres (sin contar espacios al inicio y al final) se rechaza con un mensaje claro.
- Un nombre válido se guarda sin espacios sobrantes.

## HU-02. Actualizar el entorno a Node.js 22 y ejecutar las pruebas en cada cambio

**Como** desarrollador, **quiero** que el proyecto declare Node.js 22 como versión mínima y que GitHub Actions corra las pruebas en cada push y pull request a `develop` y `main`, **para** no depender de una versión de Node sin parches de seguridad y detectar regresiones antes de integrar.

Criterios de aceptación:
- `package.json` exige `node >= 22` y el archivo `.nvmrc` indica la versión 22.
- Existe un flujo de GitHub Actions que ejecuta `npm test` en Node 22.
- El README menciona el nuevo requisito.

## HU-03. Exportar las reservas a CSV

**Como** administrador, **quiero** descargar todas las reservas en un archivo CSV desde el panel, **para** conciliar pagos y comisiones en una hoja de cálculo sin copiar datos a mano.

Criterios de aceptación:
- El panel administrativo tiene un botón «Descargar CSV».
- El archivo incluye id, servicio, mascota, cuidador, fecha, hora, valor, estado y reembolso.
- Los campos con comas, comillas o saltos de línea se escapan correctamente.

## HU-04. Filtrar la búsqueda por precio máximo

**Como** dueño de mascota, **quiero** limitar la búsqueda a cuidadores que cobren hasta cierto valor, **para** encontrar rápido un horario que se ajuste a mi presupuesto.

Criterios de aceptación:
- El formulario de búsqueda tiene el campo «Precio máximo» con la opción «Cualquier precio».
- Solo aparecen horarios cuyo precio sea menor o igual al valor elegido.
- Sin precio máximo, la búsqueda se comporta igual que antes.

## HU-05. Cubrir con pruebas las utilidades compartidas

**Como** equipo de mantenimiento, **quiero** pruebas automáticas para las utilidades de tiempo, formato y el candado por clave, **para** poder cambiarlas en el futuro sin romper en silencio el cálculo de reembolsos ni la protección contra reservas duplicadas.

Criterios de aceptación:
- Hay pruebas para `toMinutes`, `addDays` (cambio de mes y de año), `formatCOP` y `KeyedMutex`.
- El `.gitignore` excluye archivos de entorno, cobertura y configuración local del editor.
- `npm test` pasa completo.
