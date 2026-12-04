# Prompts

## Prueba 1 — Explicación técnica.
- **IA´s:** ChatGPT y Claude.
- **Prompt utilizado para la prueba:** "Explícame paso a paso cómo funciona este fragmento de JavaScript de mi aplicación web TaskFlow, qué papel cumple cada línea (`localStorage`, `JSON.parse`, `JSON.stringify` y el `try...catch`) y qué pasa si el navegador no tiene tareas guardadas todavía: [código de app.js]"
- **Conclusión:** ChatGPT ofrece una explicación más dinámica y visual, mientras que Claude aporta mayor profundidad técnica sobre casos límite y posibles fallos silenciosos en JavaScript.

## Prueba 2 — Detección de error.
- **IA´s:** ChatGPT y Claude.
- **Prompt utilizado para la prueba:** "Revisa este fragmento de JavaScript de mi gestor de tareas TaskFlow. Tiene varios fallos intencionados que provocan errores o hacen que las tareas no se guarden ni se lean bien. Identifica todos los errores, explica por qué ocurren y muestra el código corregido: [fragmento con fallos]"
- **Conclusión:** Ambos detectaron los errores de `localStorage` y llamadas a funciones; ChatGPT destacó por su amplia estructura y tabla comparativa, y Claude por su brevedad y sugerencias de seguridad como `crypto.randomUUID()` (validación de datos y contexto seguro).

## Prueba 3 — Generación desde lenguaje natural
- **IA´s:** ChatGPT y Claude.
- **Prompt utilizado para la prueba:** "Escribe una función en JavaScript puro para mi aplicación TaskFlow que elimine del array `tareas` todas las tareas que tengan `completada === true`, guarde el resultado actualizado en `localStorage` usando `guardarTareas()` y devuelva cuántas tareas se han eliminado. Asegúrate de que no falle si `tareas` está vacío o si no hay tareas completadas."
- **Conclusión:** Ambos entregaron funciones correctas basadas en `.filter()`; ChatGPT priorizó la simplicidad y los ejemplos, mientras que Claude añadió guardia inicial, guardado condicional (`eliminadas > 0`) y notas de arquitectura.