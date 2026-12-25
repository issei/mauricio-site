import { join } from 'node:path';
import { ROOT, loadEcossistema } from '../catalogo/dados.mjs';
import { recentes } from '../catalogo/metadados.mjs';
import { loadContent } from '../gen-videos.mjs';

// Destaques da home (3 a 4; pelo menos um de natureza Experiência).
// Fonte única para scripts/gen-portfolio.mjs (cartões) e scripts/gen-imagens.mjs
// (capas derivadas do og:image de cada página). SDD-elementos-visuais §4.7.
export const DESTAQUES = ['agent-ready', 'engenharia-agentes-ia', 'knowledge-os-presentation', 'acessibilidade'];

// Recentes da home nova (Sessão 03): as três unidades editoriais mais novas, por data
// (scripts/catalogo/metadados.mjs, evolução v2.0, NAV-04). O catálogo usa a mesma função.
// Também são destinos da família de transição `destinos` (SDD-destinos-da-home, RF-VT-38).
const { eco } = loadEcossistema();
export const RECENTES = recentes({ eco, videos: loadContent(join(ROOT, 'content')).videos }, 3);
