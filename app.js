const STORAGE_KEY = "taskflow_tareas_v1";

const formTarea = document.getElementById("form-tarea");
const inputTarea = document.getElementById("input-tarea");
const selectPrioridad = document.getElementById("select-prioridad");
const listaTareas = document.getElementById("lista-tareas");
const plantillaTarea = document.getElementById("plantilla-tarea");
const botonesFiltro = document.querySelectorAll(".btn-filtro");

const statTotal = document.getElementById("stat-total");
const statCompletadas = document.getElementById("stat-completadas");
const statPendientes = document.getElementById("stat-pendientes");
const contadorPendientes = document.getElementById("contador-pendientes");

let tareas = cargarTareas();
let filtroActual = "todas";

function cargarTareas() {
  try {
    const guardadas = localStorage.getItem(STORAGE_KEY);
    return guardadas ? JSON.parse(guardadas) : [];
  } catch {
    return [];
  }
}

function guardarTareas() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
  } catch (error) {
    console.error("No se pudieron guardar las tareas en localStorage:", error);
  }
}

function crearObjetoTarea(texto, prioridad) {
  return {
    id: Date.now().toString() + "-" + Math.random().toString(36).slice(2, 6),
    texto: texto.trim(),
    prioridad,
    completada: false
  };
}

function obtenerTareasFiltradas() {
  if (filtroActual === "pendientes") {
    return tareas.filter((t) => !t.completada);
  }
  if (filtroActual === "completadas") {
    return tareas.filter((t) => t.completada);
  }
  return tareas;
}

function actualizarEstadisticas() {
  const total = tareas.length;
  const completadas = tareas.filter((t) => t.completada).length;
  const pendientes = total - completadas;

  statTotal.textContent = total;
  statCompletadas.textContent = completadas;
  statPendientes.textContent = pendientes;
  contadorPendientes.textContent =
    pendientes === 1 ? "1 pendiente" : `${pendientes} pendientes`;
}

function actualizarEstilosFiltros() {
  botonesFiltro.forEach((btn) => {
    const activo = btn.dataset.filtro === filtroActual;
    btn.className = activo
      ? "btn-filtro px-3 py-1.5 rounded-lg text-sm font-medium bg-indigo-600 text-white cursor-pointer"
      : "btn-filtro px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 cursor-pointer"; 
      btn.setAttribute("aria-pressed", activo ? "true" : "false");
  });
}

function renderizar() {
  listaTareas.innerHTML = "";
  const visibles = obtenerTareasFiltradas();

  if (visibles.length === 0) {
    const vacio = document.createElement("li");
    vacio.className = "text-sm text-gray-500 py-2";
    vacio.textContent = "No hay tareas para mostrar en esta vista.";
    listaTareas.appendChild(vacio);
  } else {
    visibles.forEach((tarea) => {
      const clon = plantillaTarea.content.cloneNode(true);
      const item = clon.querySelector(".item-tarea");
      const checkbox = clon.querySelector(".check-tarea");
      const textoSpan = clon.querySelector(".texto-tarea");
      const prioridadSpan = clon.querySelector(".prioridad-tarea");
      const btnEliminar = clon.querySelector(".btn-eliminar");

      item.dataset.id = tarea.id;
      checkbox.checked = tarea.completada;
      textoSpan.textContent = tarea.texto;
      const estilosPrioridad = {
  baja: "bg-emerald-100 text-emerald-800",
  media: "bg-amber-100 text-amber-800",
  alta: "bg-rose-100 text-rose-800"
};

const badgeClass = estilosPrioridad[tarea.prioridad] || "bg-gray-100 text-gray-800";
prioridadSpan.className = `prioridad-tarea text-xs font-semibold px-2.5 py-1 rounded-full ${badgeClass}`;
prioridadSpan.textContent = tarea.prioridad.charAt(0).toUpperCase() + tarea.prioridad.slice(1);;
      if (tarea.completada) {
        textoSpan.classList.add("line-through", "text-gray-400");
      }

      checkbox.addEventListener("change", () => {
        tarea.completada = checkbox.checked;
        guardarTareas();
        renderizar();
      });
btnEliminar.setAttribute("aria-label", `Eliminar tarea: ${tarea.texto}`);
      btnEliminar.addEventListener("click", () => {
        tareas = tareas.filter((t) => t.id !== tarea.id);
        guardarTareas();
        renderizar();
      });

      listaTareas.appendChild(clon);
    });
  }

  actualizarEstilosFiltros();
  actualizarEstadisticas();
}

formTarea.addEventListener("submit", (event) => {
  event.preventDefault();
  const texto = inputTarea.value.trim();
  if (!texto) return;

  const nueva = crearObjetoTarea(texto, selectPrioridad.value);
  tareas.unshift(nueva);
  guardarTareas();
  renderizar();

  formTarea.reset();
  selectPrioridad.value = "media";
  inputTarea.focus();
});

botonesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    filtroActual = btn.dataset.filtro;
    renderizar();
  });
});

renderizar();