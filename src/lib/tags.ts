/** Convierte un tag en un slug apto para URL: "Meditación Zen" -> "meditacion-zen" */
export function slugTag(tag: string): string {
  return tag
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
