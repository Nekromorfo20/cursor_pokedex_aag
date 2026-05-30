# Plan: Pokedex Lab — implementación completa según AGENTS.md

> Copia de referencia del plan generado por el agente en modo Plan.  
> Origen: `pokedex_react_completa` (Cursor).  
> Fecha de generación en el proyecto: mayo 2026.

**Nombre del plan:** Pokedex React completa  
**Resumen:** Crear desde cero una aplicación React (Vite) que consuma PokeAPI e implemente todas las funcionalidades de AGENTS.md, reutilizando el diseño BEM y los tokens CSS ya definidos en `design/`.

---

## Tareas del plan (estado al cerrar la implementación)

| ID | Tarea | Estado |
|----|--------|--------|
| scaffold | Crear proyecto Vite+React, package.json, index.html y migrar CSS design/ → src/styles/ | Completada |
| api-utils | pokeapi.js, constants.js, evolution.js, storage.js, contexts Theme + Favorites | Completada |
| router-layout | App.jsx con router History API, layout AppBar/SideNav/Footer/BottomNav | Completada |
| explorer | ExplorerPage: grid, PokemonCard, infinite scroll, loading/error, contador | Completada |
| detail | DetailPage: artwork, tipos, stats, habilidades, descripción species | Completada |
| search-filters | Búsqueda, filtros tipo/generación, Filtros avanzados | Completada |
| evolution | Cadena evolutiva + navegación | Completada |
| favorites-theme | FavoritesPage, localStorage, themes.css modo claro/oscuro | Completada |

---

## Estado inicial (al crear el plan)

- Existía solo la carpeta `design/` con maquetas HTML/CSS nativas (explorador + detalle), tokens y componentes compartidos.
- No había `package.json`, `src/` ni aplicación React: trabajo **greenfield**.

## Stack y restricciones

| Permitido | Excluido |
|-----------|----------|
| React + ReactDOM | Tailwind, MUI, axios, react-router |
| Vite + `@vitejs/plugin-react` (solo build) | `alert` / `confirm` / `prompt` |
| `fetch` nativo | `innerHTML` (en React se usa JSX) |
| CSS3 nativo + BEM estricto | Dependencias de UI adicionales |

**Nota sobre `innerHTML`:** En React el DOM se construye con JSX (`createElement`); se respeta el espíritu de AGENTS sin usar `dangerouslySetInnerHTML`.

**Enrutado sin react-router:** Navegación con `history.pushState` / `popstate`:

- `/` → Explorador
- `/pokemon/:idOrName` → Detalle
- `/favoritos` → Listado de favoritos (icono corazón del AppBar)

## Estructura de proyecto propuesta

```
05-pokedex/
├── design/                    # Referencia (sin tocar)
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx                # Router ligero + providers
    ├── api/
    │   └── pokeapi.js         # fetch, errores tipados
    ├── context/
    │   ├── ThemeContext.jsx
    │   └── FavoritesContext.jsx
    ├── hooks/
    │   ├── usePokemonList.js      # infinite scroll + filtros
    │   ├── usePokemonDetail.js
    │   └── useInfiniteScroll.js   # IntersectionObserver
    ├── pages/
    │   ├── ExplorerPage.jsx
    │   ├── DetailPage.jsx
    │   └── FavoritesPage.jsx
    ├── components/
    │   ├── layout/            # AppBar, SideNav, Footer, BottomNav
    │   ├── explorer/          # PokemonCard, Grid, Filters, Search
    │   ├── detail/            # ScannerCard, StatsPanel, EvolutionChain...
    │   └── shared/            # TypeBadge, StatBar, Spinner, ErrorMessage, Modal
    ├── utils/
    │   ├── constants.js       # tipos ES, stats ES, URLs artwork
    │   ├── evolution.js       # parseo árbol evolution-chain
    │   └── storage.js         # helpers localStorage
    └── styles/                # Copia/adaptación desde design/shared + páginas
        ├── index.css          # @import tokens, base, components, themes
        ├── explorer.css
        └── detail.css
```

Los CSS se migran desde `design/shared/`, `design/pok_dex_explorador_central/styles.css` y `design/detalle_de_pok_mon/styles.css`, añadiendo `themes.css` con overrides para **modo claro** (`[data-theme="light"]` en `<html>`).

---

## Mapeo funcionalidades AGENTS.md → implementación

### 1. Listado paginado + infinite scroll

- **API:** `GET https://pokeapi.co/api/v2/pokemon?offset={n}&limit=20`
- Hook `usePokemonList`: acumula resultados, expone `loadMore`, `hasMore`, `isLoading`, `error`.
- **Infinite scroll:** `IntersectionObserver` en sentinel bajo la grid.
- Al cambiar filtro/búsqueda: reset de offset y lista.

### 2. Buscar por nombre o ID

- Input en AppBar.
- **Submit / Enter:** `preventDefault`, `fetch` a `/pokemon/{query}`.
  - Éxito → `/pokemon/{id}`.
  - 404 → mensaje visual `.error-message`.

### 3. Detalle del Pokémon seleccionado

- Click en tarjeta → `/pokemon/{id}`.
- **API:** `GET /pokemon/{id}` + species para descripción en español.
- Maqueta: `design/detalle_de_pok_mon/code.html`.
- Botón atrás → `history.back()`.

### 4. Imagen oficial

`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{id}.png`

### 5. Tipos con colores

- Componente `TypeBadge` con modificadores BEM `--fire`, `--water`, etc.
- Mapa en `constants.js`: API → etiqueta ES.

### 6. Estadísticas base con barras

- Etiquetas ES (HP, Ataque, Defensa, At. Esp., Def. Esp., Velocidad).
- Ancho = `(valor / 255) * 100%`; stat máximo con `--primary`.
- Animación al montar con `requestAnimationFrame`.

### 7. Consumo PokeAPI + errores

- `fetchJson` con timeout.
- Errores: `NetworkError`, `NotFoundError`, `ApiError`.
- Componentes `Spinner` y `ErrorMessage`.

### 8. Filtros por tipo y generación

- **Tipo:** `GET /api/v2/type/{name}` → paginación cliente (chunks de 20).
- **Generación:** `GET /api/v2/generation/{id}` → `pokemon_species`.
- Chips en sidebar; generaciones en modal «Filtros avanzados».
- Contador: `ACTUALIZACIÓN EN VIVO: N ENTRADAS ENCONTRADAS`.

### 9. Cadena de evolución

- `species.url` → `evolution_chain.url` → `utils/evolution.js`.
- Componente `EvolutionChain`; nodos clicables.

### 10. Favoritos (Pokéball) + localStorage

- Clave: `pokedex-lab-favorites`.
- `FavoritesContext`: `toggleFavorite`, `isFavorite`, `favorites`.
- Página `/favoritos`.

### 11. Modo oscuro / claro

- Toggle en AppBar; persistencia `pokedex-lab-theme`.
- `themes.css` con variables para tema claro.

---

## Componentes UI clave (alineados al diseño)

| Componente | Origen diseño |
|------------|----------------|
| `AppBar` | `.app-bar` + búsqueda + tema + favoritos |
| `SideNav` | `.side-nav` + filtros |
| `PokemonCard` | `.pokemon-card` |
| `ScannerCard` | `.scanner-card` + `.reticle--hero` |
| `StatsPanel` | `.stats-panel` + `.stat-row` |
| `EvolutionChain` | `.evolution-panel` + `.evo-node` |
| `FooterBar` | `.footer-bar` |
| `BottomNav` | `.bottom-nav` (móvil en detalle) |

---

## Criterios de aceptación

- [ ] `npm run dev` arranca la app sin errores.
- [ ] Explorador carga 20 Pokémon e infinite scroll añade más.
- [ ] Búsqueda por nombre/ID abre detalle o muestra error en DOM.
- [ ] Detalle muestra artwork, tipos, stats, habilidades y evolución.
- [ ] Filtros por tipo y generación funcionan.
- [ ] Favoritos persisten; vista `/favoritos` operativa.
- [ ] Tema claro/oscuro persiste.
- [ ] Textos en español; sin `alert` ni deps de UI extra.
- [ ] CSS BEM + `rem` (base 10px) + responsive.

---

## Orden de implementación sugerido

1. Scaffold Vite + React y migración CSS a `src/styles/`.
2. Capa API + utilidades + contexts (tema, favoritos).
3. Layout compartido + `ExplorerPage` con listado e infinite scroll.
4. `DetailPage` con stats, tipos, artwork y descripción.
5. Búsqueda, errores y spinners integrados.
6. Filtros tipo/generación + contador dinámico.
7. Cadena de evolución + navegación entre nodos.
8. Página favoritos + toggles en cards/detalle.
9. Tema claro + pruebas responsive y pulido final.
