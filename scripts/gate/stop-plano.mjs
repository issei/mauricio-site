// Partes puras do hook Stop (scripts/stop-gate.mjs), separadas para teste.
import { selecionar } from './impacto.mjs';

/** Decide os argumentos do quality-gate para os arquivos alterados. */
export function planejar(arquivos, slugs) {
  const src = arquivos.filter((f) => f.startsWith('src/'));
  if (!src.length) return { args: ['--no-e2e'], perfil: 'estático, sem Playwright' };
  const s = selecionar(src, slugs, []);
  if (s.modo === 'tudo') return { args: ['--full', '--leve'], perfil: `Chromium inteiro: ${s.motivo}` };
  return { args: ['--paginas', s.paginas.join(',')], perfil: `páginas ${s.paginas.join(', ')}` };
}

const SEGREDO = /(AKIA|ASIA)[0-9A-Z]{16}|gh[pousr]_\w{20,}|github_pat_\w{20,}|sk-[\w-]{20,}|AIza[\w-]{30,}|(?<=(?:token|secret|password|senha)["']?\s*[:=]\s*["']?)[^\s"']{8,}/gi;

/** Causa legível: a etapa que falhou e o fim da saída dela, sem segredos. */
export function diagnosticar(saida, linhas = 60) {
  const todas = saida.replace(/\u001b\[[0-9;]*m/g, '').split('\n');
  const falha = todas.find((l) => l.includes('[gate] FALHOU em:')) || 'o gate terminou sem dizer a etapa';
  const etapa = falha.match(/FALHOU em: (.+?) \(exit/)?.[1];
  const ini = etapa ? todas.findIndex((l) => l.startsWith(`── ${etapa} ──`)) : -1;
  let corpo = todas;
  if (ini !== -1) {
    const resto = todas.slice(ini + 1);
    const fim = resto.findIndex((l) => /^── .+ ──$|^=== tempos ===$/.test(l));
    corpo = fim === -1 ? resto : resto.slice(0, fim);
  }
  return [falha.trim(), ...corpo.filter((l) => l.trim() && l !== falha).slice(-linhas)].join('\n').replace(SEGREDO, '[oculto]');
}
