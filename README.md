# Corner-Estudios-Proyecto1
Repositorio de prácticas en Corner Estudios.

# TaskFlow

Aplicación web ligera para gestionar tareas diarias y hacer un seguimiento de progreso en tiempo real con guardado local en el navegador.

## Tecnologías utilizadas

- **HTML5**: estructura semántica y plantilla para tareas.
- **Tailwind CSS**: vía CDN, diseño *responsive* y badges de prioridad.
- **JavaScript (ES6+ vainilla)**: gestión de estado, filtros, estadísticas y renderizado.
- **Web Storage API (`localStorage`)**: guardado automático de tareas en el navegador.

## Funcionalidades

- Posibilidad de crear tareas indicando descripción y nivel de prioridad. (`Baja`, `Media`, `Alta`).
- Marcar y desmarcar tareas como completadas y con actualización automática de su estado. (`Total`, `Completadas`, `Pendientes`).
- Filtrar la lista de tareas entre `Todas`, `Pendientes` o `Completadas`.
- Eliminar tareas de forma individual.
- Asignación de un marcador visual con colores diferenciados según la prioridad de la tarea.
- Accesibilidad mejorada mediante navegación por teclado y atributos ARIA (`aria-label`, `aria-pressed`, `aria-live="polite"`).

## Estructura del proyecto

- `index.html`: interfaz principal y estructura semántica de la aplicación.
- `app.js`: lógica de aplicación, filtros, información actualizada y guardado en `localStorage`.
- `styles.css`: estilos visuales adicionales del proyecto.
- `README.md`: información general del proyecto.
