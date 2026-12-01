export const EXCHANGE_JOBS = 'prdal.jobs';
export const CHAVE_JOBS = 'prdal.jobs';
export const FILA_JOBS = 'prdal.jobs';
export const FILA_JOBS_DLQ = 'prdal.jobs.dlq';
export const EXCHANGE_EVENTOS = 'prdal.eventos';
export const FILA_EVENTOS_CONVERSA = 'prdal.eventos.conversa';
export const FILA_EVENTOS_WEBHOOK = 'prdal.eventos.webhook';
export const EXCHANGE_DEMO_SINAIS = 'prdal.demo.sinais';

export const TIPOS_JOB = [
  'gerar_curriculo',
  'extrair_keywords',
  'importar_lote',
  'reindexar_contexto',
  'empacotar_curriculo',
  'exportar_dados',
  'excluir_conta',
  'sincronizar_lembrete',
] as const;
export type TipoJob = (typeof TIPOS_JOB)[number];

export const EVENTOS = ['curriculo.gerado', 'curriculo.falhou', 'oportunidade.registrada'] as const;
export type NomeEvento = (typeof EVENTOS)[number];

export interface CabecalhosMensagem {
  mensagemId: string;
  correlacaoId: string;
  ocorridoEm: string;
}

export interface MensagemJob {
  jobId: string;
  tipo: TipoJob;
}

export interface CurriculoGerado {
  jobId: string;
  geracaoId: string;
  usuarioId: string;
  vagaId: string;
  curriculoId: string;
  scoreInicial: number;
  scoreFinal: number;
  degradacao?: string[];
}

export interface CurriculoFalhou {
  jobId: string;
  geracaoId: string;
  usuarioId: string;
  vagaId: string;
  codigo: string;
  tentativas: number;
}

export type OrigemOportunidade = 'manual' | 'importacao' | 'copiloto';

export interface OportunidadeRegistrada {
  oportunidadeId: string;
  usuarioId: string;
  vagaId: string;
  origem: OrigemOportunidade;
}

export interface PayloadsEvento {
  'curriculo.gerado': CurriculoGerado;
  'curriculo.falhou': CurriculoFalhou;
  'oportunidade.registrada': OportunidadeRegistrada;
}

export type TipoSinal = 'http' | 'mensagem' | 'llm' | 'interno';
export type StatusSinal = number | 'ok' | 'erro' | 'dlq' | 'circuito_aberto';
export type EstadoJobSinal = 'na_fila' | 'executando' | 'concluido' | 'falhou';

export interface JobSinal {
  id: string;
  tipo: string;
  estado: EstadoJobSinal;
  etapa?: number;
  totalEtapas?: number;
}

export interface Sinal {
  id: string;
  ocorridoEm: string;
  correlacaoId: string;
  origem: string;
  destino: string;
  tipo: TipoSinal;
  rota?: string;
  status?: StatusSinal;
  duracaoMs?: number;
  job?: JobSinal;
  tokens?: number;
}
