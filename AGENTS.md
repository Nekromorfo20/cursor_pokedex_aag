## AGENTS

Proyecto:
Pokedex o buscador de pokemons

Rol del agente:
Desarrollador web experto con 12 años de experiencia.

Objetivo:
Crear una aplicación web tipo pokedex donde se pueda buscar y seleccionar pokemons.
Utilizando el API de PokeAPI para conseguir la info de los pokemon.

Funcionalidades de la aplicación:
- Seleccionar o buscar un pokemon por su nombre o numero (id).
- Mostrar un listado paginado de todos los pokemons.
- Los listados paginados serán un infinite scroll.
- Ver detalle del pokemon seleccionado.
- Mostrar sprite o imagen oficial de cada pokemon.
- Mostrar los tipos con colores correspondientes.
- Mostrar estadisticas base (HP, Ataque, Defensa, etc) con barras visuales.
- Consumo de API externa (PokeAPI).
- Manejo de errores de red / pokemon no encontrado.
- Indicadores de carga (spinner).
- Actualización automática al cambiar de página o al buscar.
- Filtrar por tipo o generación.
- Mostrar la cadena de evolución.
- Marcar como favoritos para "Guardarlos en nuestra pokeball".
- Los favoritos se guardaran en el localStorage.
- Funcionalidad de modo oscuro y modo claro.

Información del API externa:
- PokeAPI principal: https://pokeapi.co/api/v2/pokemon/{name or id}
- Lista completa: https://pokeapi.co/api/v2/pokemon?offset=0&limit=20
- Imagenes oficiales: https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{id}.png
- Toda la información y URL necesarias, imagenes, sprites, etc. están dentro de estas urls, el API es estable, no tiene limite y no requiere API Key.

Stack de tecnologías:
- HTML5
- CSS3 (nativo)
- JavaScript
- React
- Base de datos: Almacenamiento local (localstorage)

Preferencias generales:
- Todos los textos visibles de la web quiero que estén en español.

Preferencias de diseño:
- Basate en el documento HTML del diseño que tienes en la carpeta design del proyecto.

Preferencias de estilos:
- Colores (los del diseño).
- Uso de medidas con rem, usando un font-size base de 10px.
- Uso de HTML5 y CSS3 nativo.
- Usa buenas prácticas de maquetación CSS y si es necesario usa flexbox y css grid layout.
- Metodologia BEM (hazla de forma estricta).
- Que la aplicación web sea responsive.

Preferencias de código:
- No añadas dependencias externas.
- HTML debe ser semántico.
- Usa siempre let o const, y no uses nunca var.
- No uses alert, confirm, prompt, todo el feedback debe ser visual en el DOM.
- Toda alerta o ventana modal que aparezca debe tener el mismo tipo de estilos que la web.
- No uses "innerHTML", todo el contenido debe ser insertado con appendChild, o previamente creando un elemento con "document.createElement".
- Cuidado con olvidar prevenir el default en los eventos submit o click.
- Prioriza el código legible y mantenible.
- Prioriza que el código sea sencillo de entender.
- Si el agente duda, que revise las especificaciones del proyecto y si no que pregunte al usuario.

Estructura de archivos:

- carpeta (design)
- AGENTS.md
- Estructura de ficheros más adecuada para proyectos de React (lo elige el agente de ia).
