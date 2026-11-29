/**
 * Contrato do relatório IRPF.
 *
 * Documenta os shapes de entrada (reportJSON) e de saída (docDefinition) e
 * fornece validação leve e tolerante, sem dependência externa. O objetivo é
 * tornar explícita a fronteira entre quem monta os dados (worker) e quem compõe
 * o relatório (este pacote).
 */

/**
 * @typedef {Object} OperationSell
 * @property {string} [classe] Classe do ativo (ex.: 'Ação', 'FII', 'BDR').
 * @property {string} [ticker] Código de negociação.
 * @property {string} [name] Nome do ativo.
 * @property {string} [type] 'Renda Fixa' | 'Renda Variável'.
 * @property {number} [value] Resultado (lucro/prejuízo) da operação.
 * @property {string} [operation] Operação (ex.: 'SWING TRADE DE AÇÃO').
 * @property {number} [transaction] Valor transacionado no mês.
 * @property {string} [document_number_principal] CNPJ/CPF principal.
 * @property {string} [document_number_admin] CNPJ/CPF da administradora.
 */

/**
 * @typedef {Object} ReportJSON
 * @property {Object<string, Object<string, { operations: OperationSell[] }>>} [sells]
 *   Vendas por ano → mês → operações.
 * @property {Array<Object>} [itensWalletFiltered] Bens e direitos (posição).
 * @property {Object<string, Object>} [provents] Proventos por ticker (pode ter a
 *   chave especial `external`).
 * @property {Object<string, Object>} [cdbs] Resgates de renda fixa (CDB).
 * @property {Object<string, Object>} [tds] Resgates de tesouro direto.
 * @property {Object<string, Object>} [bonifications] Bonificações.
 * @property {Object<string, Object>} [bonificationsWithFractions] Bonificações em frações.
 * @property {Object<string, Object>} [rentals] Aluguéis.
 * @property {Object<string, Object>} [reembolso] Reembolsos de proventos.
 */

/**
 * @typedef {Object} DocDefinition
 * @property {Array<Object>} content Seções do relatório (pdfmake).
 * @property {Object<string, string>} [images] Imagens referenciadas.
 * @property {Object<string, Object>} [styles] Estilos nomeados.
 * @property {Array<Object>} [operations] Operações consolidadas.
 * @property {Array<Object>} [amountTransactions] Totais transacionados por mês.
 * @property {Array<Object>} [bens] Bens e direitos (tabela).
 */

const isObject = (value) =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/**
 * Campos do reportJSON e seus defaults (objetos) quando ausentes/inválidos.
 * `itensWalletFiltered` é a única lista.
 */
const REPORT_JSON_DEFAULTS = {
  sells: {},
  provents: {},
  cdbs: {},
  tds: {},
  bonifications: {},
  bonificationsWithFractions: {},
  rentals: {},
  reembolso: {}
}

/**
 * Valida e normaliza o reportJSON de entrada de forma tolerante.
 *
 * - Campos ausentes ou não-objeto recebem o default (`{}`).
 * - `itensWalletFiltered` ausente ou não-lista vira `[]`.
 * - Nenhuma exceção é lançada; avisos são coletados para log opcional.
 *
 * @param {ReportJSON} [data] Entrada possivelmente incompleta.
 * @returns {{ value: ReportJSON, warnings: string[] }}
 */
function validateReportJSON (data) {
  const warnings = []
  const source = isObject(data) ? data : {}
  const value = {}

  Object.keys(REPORT_JSON_DEFAULTS).forEach((key) => {
    value[key] = isObject(source[key]) ? source[key] : REPORT_JSON_DEFAULTS[key]
  })

  value.itensWalletFiltered = Array.isArray(source.itensWalletFiltered)
    ? source.itensWalletFiltered
    : []

  if (!isObject(data)) {
    warnings.push('reportJSON ausente ou não-objeto; usando vazio')
  }
  Object.keys(REPORT_JSON_DEFAULTS).forEach((key) => {
    if (!isObject(source[key])) {
      warnings.push(`reportJSON.${key} ausente/inválido; usando default`)
    }
  })

  return { value, warnings }
}

/**
 * Valida o docDefinition de saída de forma tolerante.
 *
 * @param {DocDefinition} [doc] Definição gerada.
 * @returns {string[]} Avisos (vazio quando o shape mínimo está correto).
 */
function validateDocDefinition (doc) {
  const warnings = []
  if (!isObject(doc)) {
    return ['docDefinition ausente ou não-objeto']
  }
  if (!Array.isArray(doc.content)) {
    warnings.push('docDefinition.content não é uma lista')
  }
  return warnings
}

export {
  validateReportJSON,
  validateDocDefinition,
  REPORT_JSON_DEFAULTS
}
