import _lodash from 'lodash'
import { CLASS, CLASS_EXTERNAL_LIST } from '../../constants.js'
import { convertCurrencyReal, getCodesCDB } from '../../functions/index.js'
import { getCodes, indexDataBase } from '../utils.js'
import { irpfComposeDescription } from './description.js'
const { map, groupBy, sumBy, sortBy } = _lodash

/**
 * Compor os ativos CDBS do ano e sua descrição
 * @param {*} items
 * @param {*} walletIRPF
 * @param {*} year
 * @param {*} database
 */
const irpfComposeItemsCDBToYear = (
  items,
  walletIRPF,
  year,
  cdbs,
  finishPositions = []
) => {
  const walletIPRFList = []
  const oldYear = Number(year) - 1
  const finishPositionList = finishPositions.filter((f) => f.year === year)
  map(items, (active, ticker) => {
    let pastYear = 0
    const databaseItem = cdbs.filter((d) => d.ticker === ticker)
    if (!['cdbResume', 'cdbSales', 'finishPosition'].includes(ticker)) {
      // posicoes encerradas
      if (finishPositionList.length) {
        if (!(year - 1 in walletIRPF.itensWalletFiltered)) {
          return null // se não existia posição no ano passado
        }
        finishPositionList.forEach((f) => {
          const bensHistoryPast = walletIRPF.itensWalletFiltered[
            year - 1
          ].filter((w) => w.ticker === f.ticker)
          const _databaseHist = cdbs.filter((d) => d.ticker === f.ticker)
          if (bensHistoryPast.length) {
            const oldHistory = bensHistoryPast[0]
            const docNumber = oldHistory.document_number_principal

            const hasExist = walletIPRFList.filter(
              (w) => w.ticker === oldHistory.ticker
            )
            if (!hasExist.length) {
              walletIPRFList.push({
                qtd: 1,
                classe: oldHistory.classe,
                ticker: f.ticker,
                investiment: oldHistory.investiment,
                averageCambio: 0,
                name: oldHistory.name,
                description: irpfComposeDescription(
                  oldHistory.classe,
                  f.ticker,
                  oldHistory.qtd,
                  oldHistory.name,
                  docNumber,
                  oldHistory.pm,
                  oldHistory.investiment,
                  0,
                  0,
                  true,
                  _databaseHist[0]
                ),
                document_number_principal: oldHistory.document_number_principal,
                document_number_admin: oldHistory.document_number_principal,
                pm: 0,
                this_year: 0,
                past_year: oldHistory.this_year,
                type: databaseItem[0].typeTitle,
                uniqueCode: `${databaseItem[0].typeTitle}-${databaseItem[0].emissor}-${databaseItem[0].documentNumber}-${databaseItem[0].formaTitle}--${databaseItem[0].indexadorTitle}`
              })
            }
          }
        })
      }

      // existe posição no ano anterior
      if (oldYear in walletIRPF.itensWalletFiltered) {
        const _hasExistTicker = walletIRPF.itensWalletFiltered[oldYear].filter(
          (t) => t.ticker === ticker
        )
        if (_hasExistTicker.length) {
          pastYear = _hasExistTicker[0].this_year || 0
        }
      }
      let _documentNumberActive = ''
      try {
        _documentNumberActive = databaseItem[0].documentNumber
      } catch (error) {
        console.log(error)
      }
      if ([0].includes(pastYear) && !active.totalAmount) {
        return null
      }
      const hasFinishPosition = finishPositionList.filter(
        (f) => f.ticker === ticker
      )
      if (hasFinishPosition.length) {
        return null
      }
      const selectedItemCdb = databaseItem[0]
      walletIPRFList.push({
        qtd: 1,
        classe: databaseItem[0].type,
        ticker,
        investiment: active.totalAmount,
        averageCambio: 0,
        name: databaseItem[0].emissor,
        description: irpfComposeDescription(
          databaseItem[0].type,
          ticker,
          1,
          databaseItem[0].emissor,
          _documentNumberActive,
          0,
          active.totalAmount,
          0,
          0,
          false,
          databaseItem[0]
        ),
        document_number_principal: _documentNumberActive,
        document_number_admin: _documentNumberActive,
        pm: 0,
        this_year: active.totalAmount,
        past_year: pastYear,
        type: databaseItem[0].typeTitle,
        uniqueCode: `${selectedItemCdb.typeTitle}-${selectedItemCdb.emissor}-${selectedItemCdb.documentNumber}-${selectedItemCdb.formaTitle}--${selectedItemCdb.indexadorTitle}`
      })
    }
  })

  // Agrupa cdbs de mesmo tipo e cnpj
  const walletIRPFObjectGrouped = groupBy(walletIPRFList, 'uniqueCode')
  const walletIPRFListGrouped = []
  map(walletIRPFObjectGrouped, (itemsGrouped) => {
    const investimentSum = sumBy(itemsGrouped, 'investiment')
    const pastYearSum = sumBy(itemsGrouped, 'past_year')
    const thisYearSum = sumBy(itemsGrouped, 'this_year')
    const newObjectCdb = {
      ...itemsGrouped[0],
      investiment: convertCurrencyReal(investimentSum),
      past_year: convertCurrencyReal(pastYearSum),
      this_year: convertCurrencyReal(thisYearSum)
    }
    delete newObjectCdb.uniqueCode
    newObjectCdb.description = newObjectCdb.description.replace(
      '##SALDO##',
      convertCurrencyReal(thisYearSum)
    )
    walletIPRFListGrouped.push(newObjectCdb)
  })

  walletIPRFListGrouped.forEach((item) => {
    item.group = getCodes(item.classe).group
    item.code = getCodesCDB(item.type)
  })

  if ('itensWalletFiltered' in walletIRPF && year in walletIRPF.itensWalletFiltered) {
    walletIRPF.itensWalletFiltered[year] = [
      ...walletIRPF.itensWalletFiltered[year],
      ...sortBy(walletIPRFListGrouped, ['group', 'classe'])
    ]
  } else {
    walletIRPF.itensWalletFiltered[year] = [
      ...sortBy(walletIPRFListGrouped, ['group', 'classe'])
    ]
  }
}

/**
 * Compor os ativos do ano e sua descrição
 * @param {*} items
 * @param {*} walletIRPF
 * @param {*} year
 * @param {*} database
 */
const irpfComposeItemsToYear = (
  items,
  walletIRPF,
  year,
  database,
  userData = []
) => {
  const walletIPRFList = []
  const oldYear = Number(year) - 1
  let finishPositionList = []
  const dataBaseMap = indexDataBase(database)
  map(items, (active, ticker) => {
    let pastYear = convertCurrencyReal(0)
    const databaseItem = dataBaseMap.get(ticker)
    if (ticker === 'finishPosition') {
      finishPositionList = [...items[ticker]]
    }
    const hasFinishPositionInThisYear = finishPositionList.filter(
      (f) => f.year === year
    )
    if (hasFinishPositionInThisYear.length) {
      if (!(year - 1 in walletIRPF.itensWalletFiltered)) {
        return null
      }
      hasFinishPositionInThisYear.forEach((f) => {
        const bensHistoryPast = walletIRPF.itensWalletFiltered[
          year - 1
        ].filter((w) => w.ticker === f.ticker)
        if (bensHistoryPast.length) {
          const oldHistory = bensHistoryPast[0]
          const docNumber =
            oldHistory.classe === CLASS.RENDA_FIXA ||
            oldHistory.classe === CLASS.BDR ||
            oldHistory.classe === CLASS.ETF
              ? userData[0]?.settings?.exchangeDocumentNumber ||
                '(não informado)'
              : oldHistory.document_number_admin
                ? oldHistory.document_number_admin
                : oldHistory.document_number_principal

          const hasExist = walletIPRFList.filter(
            (w) => w.ticker === oldHistory.ticker
          )
          if (!hasExist.length) {
            walletIPRFList.push({
              qtd: oldHistory.qtd,
              classe: oldHistory.classe,
              ticker: oldHistory.ticker,
              investiment: oldHistory.investiment,
              averageCambio: oldHistory.averageCambio,
              name: oldHistory.name,
              description: irpfComposeDescription(
                oldHistory.classe,
                oldHistory.ticker,
                oldHistory.qtd,
                oldHistory.name,
                docNumber,
                oldHistory.pm,
                oldHistory.investiment,
                0,
                0,
                true
              ),
              document_number_principal:
                oldHistory.classe === CLASS.RENDA_FIXA ||
                oldHistory.classe === CLASS.BDR
                  ? docNumber
                  : oldHistory.document_number_principal,
              document_number_admin:
                oldHistory.classe === CLASS.RENDA_FIXA ||
                oldHistory.classe === CLASS.BDR
                  ? docNumber
                  : oldHistory.document_number_admin,
              pm: oldHistory.pm,
              this_year: 'R$0,00',
              past_year: oldHistory.this_year
            })
          }
        }
      })
    }
    if (!databaseItem) {
      return null
    }
    if (oldYear in walletIRPF.itensWalletFiltered) {
      const _hasExistTicker = walletIRPF.itensWalletFiltered[oldYear].filter(
        (t) => t.ticker === ticker
      )
      if (_hasExistTicker.length) {
        pastYear = _hasExistTicker[0].this_year || 'R$ 0,00'
      }
    }
    const _documentNumberActive =
      active.type === CLASS.RENDA_FIXA ||
      active.type === CLASS.BDR ||
      active.type === CLASS.ETF
        ? userData[0]?.settings?.exchangeDocumentNumber || '(não informado)'
        : databaseItem.adminDocumentNumber
          ? databaseItem.adminDocumentNumber
          : databaseItem.documentNumber
    if (ticker !== 'walletResume' && ticker !== 'finishPosition') {
      walletIPRFList.push({
        qtd: active.totalQtd,
        classe: active.type,
        ticker: active.ticker,
        investiment: convertCurrencyReal(active.totalAmountWithCambio),
        averageCambio: convertCurrencyReal(active.ptaxAverage),
        name: active.name,
        description: irpfComposeDescription(
          active.type,
          ticker,
          active.totalQtd,
          active.name,
          _documentNumberActive,
          active.pm,
          CLASS_EXTERNAL_LIST.includes(active.type)
            ? active.totalAmount
            : active.totalAmountWithCambio,
          active.ptaxAverage,
          active.totalAmountBonification
        ),
        document_number_principal:
          active.type === CLASS.RENDA_FIXA ||
          active.type === CLASS.BDR ||
          active.type === CLASS.ETF
            ? _documentNumberActive
            : databaseItem.documentNumber,
        document_number_admin:
          active.type === CLASS.RENDA_FIXA ||
          active.type === CLASS.BDR ||
          active.type === CLASS.ETF
            ? _documentNumberActive
            : databaseItem.adminDocumentNumber,
        pm: convertCurrencyReal(active.pm),
        this_year: convertCurrencyReal(active.totalAmountWithCambio),
        past_year: pastYear
      })
    }
  })

  walletIPRFList.forEach((item) => {
    item.group = getCodes(item.classe).group
    item.code = getCodes(item.classe).cod
  })

  walletIRPF.itensWalletFiltered[year] = sortBy(walletIPRFList, [
    'group',
    'ticker'
  ])
}

export { irpfComposeItemsToYear, irpfComposeItemsCDBToYear }
