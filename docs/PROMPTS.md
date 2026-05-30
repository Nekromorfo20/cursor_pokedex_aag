# Prompts utilizados en el proyecto Pokedex Lab

Registro de las instrucciones enviadas al agente durante el desarrollo de este repositorio (curso Udemy / Cursor).

---

## 1. Traducción del diseño (HTML estático)

**Prompt:**

> Traduce todos los textos de ingles a español en los archivos @design/detalle_de_pok_mon/code.html y @design/pok_dex_explorador_central/code.html

**Resultado:** Textos de interfaz en español, `lang="es"`, tipos y estadísticas traducidos; nombres propios de Pokémon conservados.

---

## 2. Refactor CSS: eliminar Tailwind

**Prompt:**

> En la carpeta @design/ tienes varios archivos html que tienen los estilos hechos con Tailwindcss. Refactoriza el código y pasa esos estilos a estilos nativos en CSS en un fichero aparte. Tu objetivo es eliminar Tailwindcss de esos html y que el diseño y la maquetación no se rompa y se respeta al 100%, además el objetivo es tener un CSS limpio y escalable siguiendo las normas de estilos que indico en el fichero @AGENTS.md

**Resultado:** CSS BEM en `design/shared/` y estilos por página; sin CDN de Tailwind.

---

## 3. Implementación completa (modo plan)

**Prompt:**

> Haz todas las funcionalidades que tienes en el fichero @AGENTS.md teniendo en cuenta lo que pone ahí dentro. Todo lo necesario lo podras encontrar en el fichero @AGENTS.md.

**Resultado:** Plan generado: *Pokedex React completa* (ver `docs/PLAN-AGENTE.md`).

---

## 4. Ejecución del plan

**Prompt:**

> Implement the plan as specified, it is attached for your reference. Do NOT edit the plan file itself.
>
> To-do's from the plan have already been created. Do not create them again. Mark them as in_progress as you work, starting with the first one. Don't stop until you have completed all the to-dos.

**Resultado:** Aplicación React + Vite en `src/`, PokeAPI, favoritos, filtros, tema claro/oscuro, etc.

---

## 5. Documentación de prompts y plan (este archivo)

**Prompt:**

> Guarda el listado de prompts utilizados en este proyecto y el plan generado por el agente.

**Resultado:** `docs/PROMPTS.md` y `docs/PLAN-AGENTE.md`.

---

## Contexto implícito del proyecto

El agente dispone siempre de:

- [`AGENTS.md`](../AGENTS.md) — especificación funcional y técnica
- Carpeta [`design/`](../design/) — maquetas HTML/CSS de referencia (Kinetic Dex)

---

## Orden cronológico sugerido

| # | Fase | Archivos principales afectados |
|---|------|--------------------------------|
| 1 | Traducción ES | `design/**/code.html` |
| 2 | CSS nativo + BEM | `design/shared/*.css`, `design/**/styles.css` |
| 3 | Planificación | `.cursor/plans/pokedex_react_completa_*.plan.md` |
| 4 | App React | `src/`, `package.json`, `vite.config.js` |
| 5 | Documentación | `docs/PROMPTS.md`, `docs/PLAN-AGENTE.md` |
