#!/usr/bin/env node
// Aviso de falha depois da publicação (spec evolução v2.0, DEP-12).
// Roda em .github/workflows/aviso-falhas.yml, sem dependência de npm.
//
// Uma issue por workflow. Falha abre ou atualiza; sucesso de um commit mais novo fecha.
// Se o mesmo commit falha e depois passa, o teste é instável: a issue fica aberta até alguém analisar.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const FALHAS = new Set(['failure', 'timed_out', 'startup_failure']);
const ROBO = 'github-actions[bot]';
const DOC = 'docs/specs/CICD_OIDC.md';

/** O que muda entre os dois workflows. A chave é o arquivo, que não muda com o nome. */
export const TIPOS = {
  'deploy.yml': {
    id: 'deploy',
    titulo: 'Deploy da main falhou',
    impacto(jobs) {
      const publicar = jobs.find((j) => j.name === 'Publicar');
      const passou = (nome) => publicar?.steps?.some((s) => s.name === nome && s.conclusion === 'success');
      const comecou = publicar?.steps?.some((s) => s.name === 'Enviar ao S3 (sem apagar)' && s.conclusion !== 'skipped' && s.conclusion);
      if (!comecou) return 'Nada foi publicado. O site continua na release anterior.';
      if (passou('Smoke')) return 'A release está no ar e passou no smoke. Falhou uma etapa posterior.';
      if (passou('Marcar a release como publicada')) return 'A release foi publicada, mas a conferência depois dela não terminou bem. O site pode estar com problema.';
      return 'A publicação parou no meio. O site pode ter arquivos das duas versões.';
    },
    correcao: 'Leia a causa. Use **Re-run failed jobs** se foi uma falha passageira, corrija em um PR ou volte para a release anterior.',
  },
  'quality-gate.yml': {
    id: 'gate',
    titulo: 'Quality Gate da main falhou',
    impacto: () => 'O deploy não espera este teste. Se o deploy deste commit passou, a regressão está no ar.',
    correcao: 'Corrija em um PR novo. Se a falha impede o uso do site, volte antes para a release anterior.',
  },
};

/** Texto que veio do log: sem crase, sem marcação HTML e sem menção que notifique alguém. */
const limpa = (t, max) => {
  const s = String(t ?? '').replace(/\u001b\[[0-9;]*m/g, '').replace(/[`<>]/g, '').replace(/@/g, '@\u200b').replace(/\s+/g, ' ').trim();
  return s.length > max ? `${s.slice(0, max)}…` : s;
};
const curto = (sha) => sha.slice(0, 7);

const marca = (id, d) => `<!-- aviso-falha:${id} ${JSON.stringify(d)} -->`;
export function lerMarca(corpo, id) {
  const m = (corpo || '').match(new RegExp(`<!-- aviso-falha:${id} (\\{.*?\\}) -->`));
  try { return m && JSON.parse(m[1]); } catch { return null; }
}

/** Jobs que falharam, com etapa e causa. O job que só resume os outros sai quando há outro. */
export function resumirFalhas(jobs, anotacoes) {
  const falhos = jobs.filter((j) => FALHAS.has(j.conclusion));
  const causas = falhos.filter((j) => j.name !== 'Quality Gate');
  return (causas.length ? causas : falhos).map((j) => {
    const vistas = new Set();
    for (const a of anotacoes[j.id] || []) {
      if (a.annotation_level !== 'failure') continue;
      const texto = limpa(a.title || a.message, 200);
      if (texto && !/^Process completed with exit code/.test(texto)) vistas.add(texto); // repetições do mesmo teste contam uma vez
    }
    return {
      nome: limpa(j.name, 80),
      url: j.html_url,
      etapa: limpa((j.steps || []).find((s) => FALHAS.has(s.conclusion))?.name || 'não identificada', 80),
      causas: [...vistas],
    };
  });
}

export function montarCorpo(tipo, run, jobs, anotacoes, repo, instavel = false) {
  const falhas = resumirFalhas(jobs, anotacoes);
  const linhas = falhas.slice(0, 8).flatMap((f) => [
    `- [${f.nome}](${f.url}), etapa \`${f.etapa}\``,
    ...(f.causas.length ? f.causas.slice(0, 5).map((c) => `  - \`${c}\``) : ['  - Causa não identificada automaticamente. Veja o log.']),
    ...(f.causas.length > 5 ? [`  - e mais ${f.causas.length - 5}`] : []),
  ]);
  if (falhas.length > 8) linhas.push(`- e mais ${falhas.length - 8} jobs`);
  return [
    marca(tipo.id, { sha: run.head_sha, run: run.run_number, ...(instavel && { instavel }) }),
    `**Commit:** ${run.head_sha}`,
    `**Relatório:** [run ${run.run_number}](${run.html_url})`,
    `**Impacto:** ${tipo.impacto(jobs)}`,
    '',
    '### Etapa e causa',
    '',
    ...(linhas.length ? linhas : ['- Nenhum job informou a falha. Veja o relatório.']),
    '',
    '### Como corrigir',
    '',
    tipo.correcao,
    `Passo a passo: [CICD_OIDC.md](https://github.com/${repo}/blob/main/${DOC}#voltar-para-uma-release-anterior).`,
    '',
    '_Issue automática. Ela fecha quando um commit mais novo passa. Se o mesmo commit falhar e depois passar, ela fica aberta para análise._',
  ].join('\n');
}

/**
 * Decide o que fazer. `api(metodo, caminho, corpo?)` devolve o JSON da resposta.
 * @returns {Promise<string>} o que foi feito, para o log.
 */
export async function avisar(run, repo, api) {
  const tipo = TIPOS[(run.path || '').split('/').pop().split('@')[0]];
  if (!tipo) return `workflow fora da lista: ${run.path}`;
  const falhou = FALHAS.has(run.conclusion);
  if (!falhou && run.conclusion !== 'success') return `nada a fazer: ${run.conclusion}`;

  const base = `/repos/${repo}`;
  // Só vale a issue que o próprio robô abriu: a marca no texto de outra pessoa não conta.
  const abertas = await api('GET', `${base}/issues?state=open&creator=${encodeURIComponent(ROBO)}&per_page=100`);
  const issue = abertas.find((i) => !i.pull_request && i.user?.login === ROBO && lerMarca(i.body, tipo.id));
  const antes = issue && lerMarca(issue.body, tipo.id);
  if (antes && run.run_number < antes.run) return `run ${run.run_number} é mais velho que o avisado (${antes.run})`;
  const comentar = (body) => api('POST', `${base}/issues/${issue.number}/comments`, { body });
  const onde = `[run ${run.run_number}](${run.html_url}), commit ${run.head_sha}`;

  if (!falhou) {
    if (!issue) return 'passou, sem issue aberta';
    // O deploy depende de serviço externo: passar na repetição resolve. No teste, repetir não prova correção.
    if (tipo.id === 'gate' && (antes.instavel || antes.sha === run.head_sha)) {
      if (antes.instavel) return `issue ${issue.number} continua aberta: teste instável`;
      await api('PATCH', `${base}/issues/${issue.number}`, { body: issue.body.replace(marca(tipo.id, antes), marca(tipo.id, { ...antes, instavel: true })) });
      await comentar(`O mesmo commit passou na repetição: ${onde}. O teste é instável, e a causa não foi corrigida. Esta issue fica aberta. Feche depois de analisar.`);
      return `issue ${issue.number} mantida: passou na repetição`;
    }
    await comentar(`Voltou a passar: ${onde}.`);
    await api('PATCH', `${base}/issues/${issue.number}`, { state: 'closed', state_reason: 'completed' });
    return `issue ${issue.number} fechada`;
  }

  const jobs = [];
  for (let page = 1; page <= 3; page++) {
    const r = await api('GET', `${base}/actions/runs/${run.id}/jobs?filter=latest&per_page=100&page=${page}`);
    jobs.push(...r.jobs);
    if (r.jobs.length < 100) break;
  }
  const anotacoes = {};
  for (const j of jobs.filter((x) => FALHAS.has(x.conclusion)).slice(0, 8)) {
    // Sem as anotações o aviso ainda vale: a causa sai como "não identificada".
    anotacoes[j.id] = await api('GET', `${base}/check-runs/${j.id}/annotations?per_page=100`).catch(() => []);
  }
  const body = montarCorpo(tipo, run, jobs, anotacoes, repo, antes?.instavel);
  if (!issue) {
    const nova = await api('POST', `${base}/issues`, { title: `${tipo.titulo} (${curto(run.head_sha)})`, body, assignees: [repo.split('/')[0]] });
    return `issue ${nova.number} aberta`;
  }
  await api('PATCH', `${base}/issues/${issue.number}`, { title: `${tipo.titulo} (${curto(run.head_sha)})`, body });
  if (antes.sha !== run.head_sha) await comentar(`Falhou de novo: ${onde}. A descrição acima mostra a falha mais recente.`);
  return `issue ${issue.number} atualizada`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { workflow_run: run } = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
  const api = async (method, caminho, corpo) => {
    const r = await fetch(`${process.env.GITHUB_API_URL || 'https://api.github.com'}${caminho}`, {
      method,
      headers: { authorization: `Bearer ${process.env.GH_TOKEN}`, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28' },
      body: corpo && JSON.stringify(corpo),
    });
    if (!r.ok) throw new Error(`${method} ${caminho.split('?')[0]}: HTTP ${r.status}`);
    return r.json();
  };
  console.log(`[aviso-falha] ${await avisar(run, process.env.GITHUB_REPOSITORY, api)}`);
}
