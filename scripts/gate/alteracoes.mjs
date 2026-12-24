// O que mudou nesta branch, para o gate por impacto e para o hook Stop.
// Spec evolução v2.0, AUT-01: commits da branch, staged, não staged, não rastreados,
// exclusões e os dois lados de uma renomeação.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const gitEm = (raiz) => (...a) => {
  // quotePath=false: sem isso o Git devolve "p\303\241gina" para nomes com acento.
  const r = spawnSync('git', ['-c', 'core.quotePath=false', ...a], { cwd: raiz, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return { ok: !r.error && r.status === 0, saida: (r.stdout || '').trim(), erro: (r.error?.message || r.stderr || '').trim() };
};

/**
 * @returns {{arquivos: string[], base: string, semBase: boolean}}
 *   semBase = origin/main indisponível; a comparação caiu para HEAD (só o que não foi commitado).
 * @throws se o Git falhar: falha não pode ser lida como "nada mudou".
 */
export function listarAlteracoes(raiz = process.cwd()) {
  const git = gitEm(raiz);
  const exigir = (...a) => {
    const r = git(...a);
    if (!r.ok) throw new Error(`git ${a.join(' ')}: ${r.erro || 'falhou'}`);
    return r.saida.split('\n').filter(Boolean);
  };
  const mb = git('merge-base', 'HEAD', 'origin/main');
  const base = mb.ok ? mb.saida : 'HEAD';
  return {
    base,
    semBase: !mb.ok,
    arquivos: [...new Set([
      ...exigir('diff', '--name-only', '--no-renames', base),
      ...exigir('diff', '--name-only', '--no-renames', '--cached', base),
      ...exigir('ls-files', '--others', '--exclude-standard'),
    ])].sort(),
  };
}

/** Impressão digital do conteúdo alterado: igual → o último resultado do gate ainda vale. */
export function impressaoDigital(arquivos, base, raiz = process.cwd()) {
  const h = createHash('sha256').update(base);
  for (const a of arquivos) {
    h.update(`\0${a}\0`);
    try { h.update(readFileSync(join(raiz, a))); } catch { h.update('(removido)'); }
  }
  return h.digest('hex');
}

/** Arquivos sem nada para verificar num encerramento de turno. */
const DOCUMENTAL = [/^docs\//, /^knowledge\//, /^\.agents\//, /^\.claude\/(skills|agents)\//, /^[^/]+\.md$/];
export const documental = (f) => DOCUMENTAL.some((re) => re.test(f));
