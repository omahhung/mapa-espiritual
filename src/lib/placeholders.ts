import type { ImageMetadata } from 'astro';
import general from '../assets/placeholders/general.svg';
import budismo from '../assets/placeholders/budismo.svg';
import islam from '../assets/placeholders/islam.svg';
import cristianismo from '../assets/placeholders/cristianismo.svg';
import hinduismo from '../assets/placeholders/hinduismo.svg';

/** Elige una imagen placeholder según la tradición del grupo (sin importar mayúsculas ni tildes). */
export function placeholderPara(tradicion: string): ImageMetadata {
  const t = tradicion.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  if (/budis|zen|vipassana|theravada|tibet/.test(t)) return budismo;
  if (/islam|sufi/.test(t)) return islam;
  if (/cristian|catolic|evangel/.test(t)) return cristianismo;
  if (/hindu|vedanta|krishna|vaishnav|yoga/.test(t)) return hinduismo;
  return general;
}
