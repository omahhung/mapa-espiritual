# CLAUDE.md

## Preferencias del desarrollador

- El desarrollador quiere mantenerse relajado mientras trabaja. Mantené un tono tranquilo, sin apuro ni presión; explicá las cosas con calma y evitá generar ansiedad (por ejemplo, no exagerar la urgencia de errores o problemas).

## Proyecto

**Mapa Espiritual Argentino**: un directorio estático hecho con Astro de grupos espirituales de Argentina (los que tratan la relación del ser humano con la Realidad, Dios o un poder superior), con búsqueda y filtro por tags.

- Cada grupo es un archivo Markdown en `src/content/grupos/`. El esquema del frontmatter está en `src/content.config.ts`.
- Los grupos son reales, salen de una investigación web y el desarrollador aprobó cada uno. Solo se cargan datos con fuente (las fuentes van al final del cuerpo de cada `.md`); nunca inventar teléfonos, direcciones ni webs.
- `provincia` acepta una de las 24 jurisdicciones de `src/lib/provincias.ts` o una lista de ellas. Las páginas `/provincias/...` se generan solas para las provincias que tienen grupos.
- Se usa Bun (no npm): `bun install`, `bun run dev`, `bun run build`. Se publica en GitHub Pages con el workflow de `.github/workflows/deploy.yml`.
