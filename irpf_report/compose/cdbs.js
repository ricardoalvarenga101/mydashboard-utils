import _lodash from 'lodash'
import { OPERATIONS, CLASS_EXTERNAL_LIST } from '../../constants.js'
import { indexDataBase } from '../utils.js'
const { map } = _lodash

/**
 * Compoe as bonificacoes em ativos
 * @param {*} walletSales
 */
const irpfComposeBonifications = (walletTransactions, dataBase) => {
  const _transactionsTreat = {}
  const dataBaseMap = indexDataBase(dataBase)
  map(walletTransactions, (ts) => {
    if (ts.movimentation === OPERATIONS.BONIFICACAO) {
      const databaseItem = dataBaseMap.get(ts.ticker)
      if (!databaseItem) {
        return _transactionsTreat
      }
      if (CLASS_EXTERNAL_LIST.includes(ts.type)) {
        // se external
        if (ts.ticker in _transactionsTreat) {
          // se tem o nó
          const _amount =
            _transactionsTreat[ts.ticker].amount + ts.amount * (ts.ptax || 1)
          _transactionsTreat[ts.ticker] = {
            ..._transactionsTreat[ts.ticker],
            amount: _amount
          }
        } else {
          // se nao tem o nó
          _transactionsTreat[ts.ticker] = {
            name: ts.name,
            amount: ts.amount * (ts.ptax || 1),
            cnpj: databaseItem.documentNumber
              ? databaseItem.documentNumber
              : databaseItem.adminDocumentNumber
          }
        }
      } else {
        // se nacional
        if (ts.ticker in _transactionsTreat) {
          // se tem o nó
          const _amount = _transactionsTreat[ts.ticker].amount + ts.amount
          _transactionsTreat[ts.ticker] = {
            ..._transactionsTreat[ts.ticker],
            amount: _amount
          }
        } else {
          // se nao tem o nó
          _transactionsTreat[ts.ticker] = {
            name: ts.name,
            amount: ts.amount,
            cnpj: databaseItem.documentNumber
              ? databaseItem.documentNumber
              : databaseItem.adminDocumentNumber
          }
        }
      }
    }
  })
  return _transactionsTreat
}

/**
 * Compoe os resgates de renda fixa outros
 * @param {*} cdbs
 * @param {*} dataBase
 * @returns
 */
const irpfComposeCdbs = (cdbs) => {
  try {
    const tickers = {}

    map(cdbs, (pvts, tckr) => {
      pvts.forEach((pvt) => {
        if (!(tckr in tickers)) {
          tickers[tckr] = {
            rendiments: [],
            amountRendiment: 0,
            name: pvt.emissor,
            document_number_principal: pvt?.documentNumber || 'não informado',
            document_number_admin: pvt?.documentNumber || 'não informado'
          }
        }

        tickers[tckr].rendiments.push(pvt.jurosTitle)
        tickers[tckr].amountRendiment += pvt.jurosTitle
      })
    })
    return { ...tickers }
  } catch (error) {
    return error
  }
}

/**
 * Compoe os resgates de renda fixa tesouro direto
 * @param {*} tds
 * @param {*} dataBase
 * @param {*} userData
 * @returns
 */
const irpfComposeTds = (tds, dataBase, userData) => {
  try {
    const tickers = {}
    const dataBaseMap = indexDataBase(dataBase)

    map(tds, (pvts, tckr) => {
      pvts.forEach((pvt) => {
        const databaseItem = dataBaseMap.get(tckr)
        if (!databaseItem) {
          return tickers
        }
        if (pvt.amountProfitSales <= 0) {
          return tickers
        }
        if (!(tckr in tickers)) {
          tickers[tckr] = {
            rendiments: [],
            amountRendiment: 0,
            name: pvt.name,
            document_number_principal:
              userData[0]?.settings?.exchangeDocumentNumber || 'Não informado',
            document_number_admin:
              userData[0]?.settings?.exchangeDocumentNumber || 'Não informado'
          }
        }
        const sumRendiments =
          pvt.amountProfitSales + pvt?.taxes ||
          0 + pvt?.irrf ||
          0 + pvt?.emolumentos ||
          0
        tickers[tckr].rendiments.push(sumRendiments)
        tickers[tckr].amountRendiment += sumRendiments
      })
    })
    return { ...tickers }
  } catch (error) {
    return error
  }
}

export { irpfComposeCdbs, irpfComposeTds, irpfComposeBonifications }
