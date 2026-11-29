import lodash from 'lodash'
import {
  composeProvents,
  composeRendimentsCdbs,
  composeRendimentsTds,
  composeOperations,
  composeSwingTradeFree,
  unionSwingTradeUnit,
  sanitizeDescriptionBens,
  getCodesCDB
} from './composers.js'
import { generatePdf } from './docGenerate.js'
import { validateReportJSON } from './schema.js'
const { map, groupBy } = lodash

/**
 * Gerar relatório irpf
 * @param {Object} context
 * @param {number} [context.year] Ano-calendário do relatório.
 * @param {string} [context.name] Nome do declarante.
 * @param {string} [context.documentNumber] CPF do declarante.
 * @param {ReportJSON} [context.data] Dados de entrada (reportJSON).
 * @returns
 */
function generateIRPF ({
  year: yearChosen = 2022,
  name: nameChosen = '',
  documentNumber: documentNumberChosen = '',
  data = {}
} = {}) {
  const { value: reportData } = validateReportJSON(data)
  const operationsFull = {}
  let itensWalletFiltered = []
  let provents = {}
  const year = yearChosen
  const name = nameChosen.toUpperCase()
  const documentNumber = documentNumberChosen
  const operationsFII = {}
  const tableOperationsFII = {}
  const lossesSalesFii = {}
  const SUM_SWING_TRADE_FREE = {}
  const SUM_SWING_TRADE_CRIPTO_FREE = {}
  const SUM_SWING_TRADE_FREE_99 = {}
  const SUM_SWING_TRADE_UNIT = {}
  let bonifications = {}
  let bonificationsWithFractions = {}
  let rentals = {}
  let reembolso = {}

  itensWalletFiltered = reportData?.itensWalletFiltered
  provents = composeProvents(reportData?.provents)
  const rendimentsTD = composeRendimentsTds(reportData?.tds || {})
  const rendimentsCDB = composeRendimentsCdbs(
    reportData?.cdbs || {},
    rendimentsTD.rendiments
  )
  bonifications = reportData?.bonifications || {}
  bonificationsWithFractions = reportData?.bonificationsWithFractions || {}
  rentals = reportData?.rentals || {}
  reembolso = reportData?.reembolso || {}

  // console.log("Provents", provents);
  // console.log("Bonificaçoes + fraçõe", bonificationsWithFractions);
  // console.log("Aluguel", rentals);

  map(reportData.sells, (year, indexYear) =>
    map(year, (month, indexMonth) => {
      const filterOperations = groupBy(month.operations, (x) => x.operation)
      map(filterOperations, (ops) => {
        map(ops, (op) => {
          composeOperations(
            operationsFull,
            indexMonth,
            indexYear,
            op,
            SUM_SWING_TRADE_FREE_99,
            SUM_SWING_TRADE_UNIT
          )
        })
      })
    })
  )
  unionSwingTradeUnit(operationsFull, SUM_SWING_TRADE_UNIT)
  composeSwingTradeFree(operationsFull, SUM_SWING_TRADE_FREE)
  const pdfDefinition = generatePdf(
    name,
    documentNumber,
    year,
    itensWalletFiltered,
    provents,
    bonifications,
    bonificationsWithFractions,
    SUM_SWING_TRADE_FREE_99,
    SUM_SWING_TRADE_FREE,
    operationsFull,
    SUM_SWING_TRADE_CRIPTO_FREE,
    rentals,
    operationsFII,
    lossesSalesFii,
    tableOperationsFII,
    reembolso,
    rendimentsCDB
  )
  return pdfDefinition
}

export { generateIRPF, sanitizeDescriptionBens, getCodesCDB }
export * from './compose/index.js'
