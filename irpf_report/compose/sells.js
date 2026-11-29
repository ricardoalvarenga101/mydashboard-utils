import _lodash from 'lodash'
import { CLASS, OPERATIONS_SALES } from '../../constants.js'
import { composeOperationSalesDefault } from '../../wallet/index.js'
import { indexDataBase } from '../utils.js'
const { groupBy, map } = _lodash

/**
 * Calcula o lucro/prejuizo da venda
 * @param {*} salesItem
 * @returns
 */
const calculateProfit = (salesItem) => {
  const _pmBefore = Number((salesItem.pmBefore || 0).toFixed(4))
  const _amount = (salesItem.unitPrice - _pmBefore) * salesItem.quantity
  const _profit =
    Number(_amount.toFixed(4)) - (salesItem.taxes + (salesItem.irrf || 0))
  return _profit
}

/**
 * Compoe as vendas para irpf
 * @param {*} walletSales
 */
const irpfComposeSells = (walletSales, dataBase) => {
  const _walletSalesTreat = {}
  const _walletSalesGroupMonth = groupBy(walletSales, 'month')
  const dataBaseMap = indexDataBase(dataBase)
  map(_walletSalesGroupMonth, (ops, month) => {
    const _operations = []
    ops.forEach((op) => {
      const databaseItem = dataBaseMap.get(op.ticker)
      if (databaseItem) {
        _operations.push({
          classe: op.type,
          ticker: op.ticker,
          name: op.name,
          type: [CLASS.RENDA_FIXA, CLASS.RENDA_FIXA_OUTROS].includes(op.type)
            ? 'Renda Fixa'
            : 'Renda Variável',
          value: calculateProfit(op),
          operation: Object.values(OPERATIONS_SALES).includes(
            'movimentationSales' in op
              ? op.movimentationSales
              : op.movimentation
          )
            ? op.movimentationSales
            : composeOperationSalesDefault(op.type),
          transaction: op.amount,
          document_number_principal: databaseItem.documentNumber,
          document_number_admin: databaseItem.adminDocumentNumber
        })
      }
    })
    _walletSalesTreat[month] = { operations: _operations }
  })
  return _walletSalesTreat
}

export { calculateProfit, irpfComposeSells }
