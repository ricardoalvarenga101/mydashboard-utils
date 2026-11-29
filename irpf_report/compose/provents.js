import _lodash from 'lodash'
import {
  CLASS,
  CLASS_EXTERNAL_LIST,
  CLASS_ACOES,
  TRANSACTIONS
} from '../../constants.js'
import { composeNode, indexDataBase } from '../utils.js'
const { map, sumBy } = _lodash

/**
 * Compoe os atributos incluindo os exterior
 * @param {*} isExternal
 * @param {*} tickers
 * @param {*} tckr
 * @param {*} pvt
 * @param {*} _month
 * @param {*} nodeKey
 * @param {*} nodeAmount
 */
const composeAttrWithExternal = (
  isExternal,
  tickers,
  tckr,
  pvt,
  _month,
  nodeKey,
  nodeAmount
) => {
  if (!isExternal) {
    tickers[tckr][nodeKey].push(pvt.totalLiquid)
    tickers[tckr][nodeAmount] += pvt.totalLiquid
  } else {
    tickers.external[tckr][nodeKey].push(pvt.totalAmountWithCambio)
    tickers.external[tckr][nodeAmount] += pvt.totalAmountWithCambio
    tickers.external[tckr].amountTax +=
      ((pvt.taxes || 0) + (pvt.irrf || 0)) * (pvt.ptax || 1)
    tickers.external[tckr].dividendPerMonth = composeNode(
      tickers.external[tckr].dividendPerMonth,
      _month,
      pvt.amount * (pvt.ptax || 1)
    )
    tickers.external[tckr].taxPerMonth = composeNode(
      tickers.external[tckr].taxPerMonth,
      _month,
      ((pvt.taxes || 0) + (pvt.irrf || 0)) * (pvt.ptax || 1)
    )
    tickers.external[tckr].cambioMonth = composeNode(
      tickers.external[tckr].cambioMonth,
      _month,
      pvt.ptax
    )
    tickers.external[tckr].amountMonth = composeNode(
      tickers.external[tckr].amountMonth,
      _month,
      pvt.amount * (pvt.ptax || 1)
    )
  }
}

/**
 * Compoe as proventos para irpf
 * @param {*} walletProvents
 * @param {*} dataBase
 * @returns
 */
const irpfComposeProvents = (
  walletProvents,
  dataBase,
  userData = [],
  externalSells = {}
) => {
  try {
    const tickers = {}
    const rentals = {}
    const bonificationWithFractions = {}
    const reembolso = {}
    const dataBaseMap = indexDataBase(dataBase)

    map(walletProvents, (pvts, tckr) => {
      pvts.forEach((pvt) => {
        const _month = pvt.month
        const isExternal = [...CLASS_EXTERNAL_LIST, CLASS.BDR].includes(
          pvt.type
        )
        const databaseItem = dataBaseMap.get(tckr)
        if (!databaseItem) {
          return tickers
        }
        if (!(tckr in tickers)) {
          if (!isExternal) {
            const docNumber =
              userData[0]?.settings?.exchangeDocumentNumber ||
              '(não informado)'
            tickers[tckr] = {
              amountBuy: 0,
              rentals: [],
              amountRental: 0,
              reembolso: [],
              amountReembolso: 0,
              bonification: [],
              amountBonification: 0,
              dividends: [],
              amountDividend: 0,
              jcp: [],
              amountJcp: 0,
              rendiments: [],
              amountRendiment: 0,
              rendimentJCP: [],
              amountRendimentJCP: 0,
              name: pvt.name,
              document_number_principal:
                pvt.type === CLASS.RENDA_FIXA
                  ? docNumber
                  : databaseItem.documentNumber,
              document_number_admin:
                pvt.type === CLASS.RENDA_FIXA
                  ? docNumber
                  : databaseItem.adminDocumentNumber
            }
          } else {
            if ('external' in tickers) {
              if (!(tckr in tickers.external)) {
                tickers.external[tckr] = {
                  amountBuy: sumBy(externalSells[tckr], 'amountProfitSales'),
                  rentals: [],
                  amountRental: 0,
                  bonification: [],
                  amountBonification: 0,
                  dividends: [],
                  amountDividend: 0,
                  jcp: [],
                  amountJcp: 0,
                  rendiments: [],
                  amountRendiment: 0,
                  rendimentJCP: [],
                  amountRendimentJCP: 0,
                  name: pvt.name,
                  document_number_principal: databaseItem.documentNumber,
                  document_number_admin: databaseItem.adminDocumentNumber,
                  amountTax: 0,
                  dividendPerMonth: {},
                  taxPerMonth: {},
                  cambioMonth: {},
                  amountMonth: {}
                }
              }
            } else {
              tickers.external = {
                [tckr]: {
                  amountBuy: sumBy(externalSells[tckr], 'amountProfitSales'),
                  rentals: [],
                  amountRental: 0,
                  bonification: [],
                  amountBonification: 0,
                  dividends: [],
                  amountDividend: 0,
                  jcp: [],
                  amountJcp: 0,
                  rendiments: [],
                  amountRendiment: 0,
                  rendimentJCP: [],
                  amountRendimentJCP: 0,
                  name: pvt.name,
                  document_number_principal: databaseItem.documentNumber,
                  document_number_admin: databaseItem.adminDocumentNumber,
                  amountTax: 0,
                  dividendPerMonth: {},
                  taxPerMonth: {},
                  cambioMonth: {},
                  amountMonth: {}
                }
              }
            }
          }
        }

        switch (pvt.movimentation) {
          case TRANSACTIONS.PROVENTS_OPERATIONS[2]: // Dividendo
            composeAttrWithExternal(
              isExternal,
              tickers,
              tckr,
              pvt,
              _month,
              'dividends',
              'amountDividend'
            )
            break
          case TRANSACTIONS.PROVENTS_OPERATIONS[4]: // Rendimento":
            if (CLASS_ACOES.includes(pvt.type)) {
              tickers[tckr].rendimentJCP.push(pvt.totalLiquid)
              tickers[tckr].amountRendimentJCP += pvt.totalLiquid
            } else {
              composeAttrWithExternal(
                isExternal,
                tickers,
                tckr,
                pvt,
                _month,
                'rendiments',
                'amountRendiment'
              )
            }
            break
          case TRANSACTIONS.PROVENTS_OPERATIONS[3]: // JCP:
            composeAttrWithExternal(
              isExternal,
              tickers,
              tckr,
              pvt,
              _month,
              'jcp',
              'amountJcp'
            )
            break
          case TRANSACTIONS.PROVENTS_OPERATIONS[1]: // "Bonificação em Frações":
            composeAttrWithExternal(
              isExternal,
              tickers,
              tckr,
              pvt,
              _month,
              'bonification',
              'amountBonification'
            )
            bonificationWithFractions[tckr] = {
              name: pvt.name,
              amount: tickers[tckr].amountBonification,
              cnpj: tickers[tckr].document_number_admin
                ? tickers[tckr].document_number_admin
                : tickers[tckr].document_number_principal
            }
            break
          case TRANSACTIONS.PROVENTS_OPERATIONS[0]: // "Aluguel":
            composeAttrWithExternal(
              isExternal,
              tickers,
              tckr,
              pvt,
              _month,
              'rentals',
              'amountRental'
            )
            rentals[tckr] = {
              name: pvt.name,
              amount: tickers[tckr].amountRental,
              cnpj: tickers[tckr].document_number_admin
                ? tickers[tckr].document_number_admin
                : tickers[tckr].document_number_principal
            }
            break
          case TRANSACTIONS.PROVENTS_OPERATIONS[5]: // "Reembolso":
            composeAttrWithExternal(
              isExternal,
              tickers,
              tckr,
              pvt,
              _month,
              'reembolso',
              'amountReembolso'
            )
            reembolso[tckr] = {
              name: pvt.name,
              amount: tickers[tckr].amountReembolso,
              cnpj: tickers[tckr].document_number_admin
                ? tickers[tckr].document_number_admin
                : tickers[tckr].document_number_principal
            }
            break
        }
      })
    })

    // Garante que vendas de ativos do exterior sem provento no ano
    // também sejam incluídas na seção "exterior" do relatório IRPF.
    map(externalSells, (sales, tckr) => {
      if (tickers.external && tckr in tickers.external) {
        return tickers
      }
      const databaseItem = dataBaseMap.get(tckr)
      if (!databaseItem) {
        return tickers
      }
      if (!tickers.external) {
        tickers.external = {}
      }
      tickers.external[tckr] = {
        amountBuy: sumBy(sales, 'amountProfitSales'),
        rentals: [],
        amountRental: 0,
        bonification: [],
        amountBonification: 0,
        dividends: [],
        amountDividend: 0,
        jcp: [],
        amountJcp: 0,
        rendiments: [],
        amountRendiment: 0,
        rendimentJCP: [],
        amountRendimentJCP: 0,
        name: sales[0]?.name || databaseItem?.longName,
        document_number_principal: databaseItem.documentNumber,
        document_number_admin: databaseItem.adminDocumentNumber,
        amountTax: 0,
        dividendPerMonth: {},
        taxPerMonth: {},
        cambioMonth: {},
        amountMonth: {}
      }
    })

    return { ...tickers, rentals, bonificationWithFractions, reembolso }
  } catch (error) {
    return error
  }
}

export { irpfComposeProvents, composeAttrWithExternal }
