/**
 * Antepone la ruta base del sitio (por ejemplo `/mapa-espiritual` en GitHub Pages)
 * a un enlace interno: url('/tags/zen/') -> '/mapa-espiritual/tags/zen/'.
 */
export const url = (ruta: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + ruta;
