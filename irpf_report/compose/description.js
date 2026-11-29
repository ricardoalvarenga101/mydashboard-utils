import {
  convertCurrencyReal,
  convertCurrencyDolar,
  mydash
} from '../../functions/index.js'
import {
  CLASS,
  CLASS_EXTERNAL_LIST,
  CLASS_FIXED_LIST,
  SUBSCRIBERS_IDS
} from '../../constants.js'

/**
 * Compoe a descrição
 * @param {*} classe
 * @param {*} ticker
 * @param {*} quantity
 * @param {*} name
 * @param {*} cnpj
 * @param {*} pm
 * @param {*} valueBuy
 * @param {*} cambio
 * @param {*} bonification
 * @returns
 */
function irpfComposeDescription (
  classe,
  ticker,
  quantity,
  name,
  cnpj,
  pm,
  valueBuy,
  cambio = 1,
  bonification = 0,
  finishPosition = false,
  extensions = {}
) {
  try {
    const composePm = pm // .split(" ")[1].replace(",",".");
    const composeValueBuy = valueBuy // .split(" ")[1].replace(",",".");
    const messageBonification = bonification
      ? `(SENDO QUE ${bonification} VIERAM DE BONIFICAÇÕES)`
      : ''
    if (CLASS_EXTERNAL_LIST.includes(classe)) {
      // exterior
      if (finishPosition) {
        return `(${ticker}) - ${quantity} ${getRenderType(classe, quantity)} DE ${name.toUpperCase()}, CÓDIGO DE NEGOCIAÇÃO: ${ticker}. CUSTO TOTAL DE AQUISIÇÃO DE R$0,00 (POSIÇÃO ENCERRADA)`
      }
      return `(${ticker}) - ${quantity} ${getRenderType(classe, quantity)} DE ${name.toUpperCase()}, CÓDIGO DE NEGOCIAÇÃO: ${ticker}. PREÇO MÉDIO DE ${convertCurrencyDolar(composePm)} E CUSTO TOTAL DE AQUISIÇÃO DE ${convertCurrencyDolar(composeValueBuy)} - (CÂMBIO DE ${convertCurrencyReal(cambio, true, false, 4)}) ${messageBonification}`
    } else if (CLASS_FIXED_LIST.includes(classe)) {
      if (classe === CLASS.RENDA_FIXA_OUTROS) {
        // cdbs
        if (finishPosition) {
          return `(${extensions.ticker}) APLICAÇÃO EM ${extensions.typeTitle.toUpperCase()}-${name.toUpperCase()} CNPJ: ${cnpj} COM SALDO DE R$0,00 (APLICAÇÃO RESGATADA)`
        }
        return `(${extensions.ticker}) APLICAÇÃO EM ${extensions.typeTitle.toUpperCase()}-${name.toUpperCase()} CNPJ: ${cnpj} COM SALDO DE ##SALDO##`
      }
      // renda fixa
      if (finishPosition) {
        return `APLICAÇÃO EM ${name.toUpperCase()} NO CNPJ: ${cnpj} TOTALIZANDO ${convertCurrencyReal(quantity, false, true)} ${getRenderType(classe, quantity)}, COM CUSTO TOTAL DE AQUISIÇÃO DE R$0,00 (POSIÇÃO ENCERRADA)`
      }
      return `APLICAÇÃO EM ${name.toUpperCase()} NO CNPJ: ${cnpj} TOTALIZANDO ${convertCurrencyReal(quantity, false, true)} ${getRenderType(classe, quantity)}, COM CUSTO TOTAL DE AQUISIÇÃO DE ${convertCurrencyReal(composeValueBuy)} ${messageBonification}`
    } else {
      // subscrições e outros tipos de renda variavel
      const number = parseInt(ticker.replace(/\D/g, ''))
      if (SUBSCRIBERS_IDS.includes(number)) {
        // subscrições
        if (quantity <= 1) {
          if (finishPosition) {
            return `(${ticker}) - ${quantity} RECIBO DE SUBSCRIÇÃO DE ${name.toUpperCase()}, CNPJ: ${cnpj}, CÓDIGO DE NEGOCIAÇÃO: ${ticker}. CUSTO TOTAL DE AQUISIÇÃO DE R$0,00`
          }
          return `(${ticker}) - ${quantity} RECIBO DE SUBSCRIÇÃO DE ${name.toUpperCase()}, CNPJ: ${cnpj}, CÓDIGO DE NEGOCIAÇÃO: ${ticker}. PREÇO MÉDIO DE ${convertCurrencyReal(composePm)} E CUSTO TOTAL DE AQUISIÇÃO DE ${convertCurrencyReal(composeValueBuy)}`
        } else {
          if (finishPosition) {
            return `(${ticker}) - ${quantity} RECIBOS DE SUBSCRIÇÕES DE ${name.toUpperCase()}, CNPJ: ${cnpj}, CÓDIGO DE NEGOCIAÇÃO: ${ticker}. CUSTO TOTAL DE AQUISIÇÃO DE R$0,00`
          }
          return `(${ticker}) - ${quantity} RECIBOS DE SUBSCRIÇÕES DE ${name.toUpperCase()}, CNPJ: ${cnpj}, CÓDIGO DE NEGOCIAÇÃO: ${ticker}. PREÇO MÉDIO DE ${convertCurrencyReal(composePm)} E CUSTO TOTAL DE AQUISIÇÃO DE ${convertCurrencyReal(composeValueBuy)}`
        }
      }
      if (classe === CLASS.CRIPTOMOEDA) {
        if (finishPosition) {
          return `(${mydash().sanitizeTickerName(ticker)}) - ${quantity} ${getRenderType(classe, quantity)} DE ${name.toUpperCase()}, CÓDIGO DE NEGOCIAÇÃO: ${mydash().sanitizeTickerName(ticker)}. CUSTO TOTAL DE AQUISIÇÃO DE R$0,00 (POSIÇÃO ENCERRADA)`
        }
        return `(${mydash().sanitizeTickerName(ticker)}) - ${quantity} ${getRenderType(classe, quantity)} DE ${name.toUpperCase()}, CÓDIGO DE NEGOCIAÇÃO: ${mydash().sanitizeTickerName(ticker)}. PREÇO MÉDIO DE ${convertCurrencyReal(composePm)} E CUSTO TOTAL DE AQUISIÇÃO DE ${convertCurrencyReal(composeValueBuy)} ${messageBonification}`
      }
      if (finishPosition) {
        return `(${ticker}) - ${quantity} ${getRenderType(classe, quantity)} DE ${name.toUpperCase()}, CNPJ: ${cnpj}, CÓDIGO DE NEGOCIAÇÃO: ${ticker}. CUSTO TOTAL DE AQUISIÇÃO DE R$0,00 (POSIÇÃO ENCERRADA)`
      }
      if (classe === CLASS.BDR) {
        return `(${ticker}) - ${quantity} ${getRenderType(classe, quantity)} DE ${name.toUpperCase()}, CÓDIGO DE NEGOCIAÇÃO: ${ticker}. PREÇO MÉDIO DE ${convertCurrencyReal(composePm)} E CUSTO TOTAL DE AQUISIÇÃO DE ${convertCurrencyReal(composeValueBuy)} ${messageBonification}`
      }

      return `(${ticker}) - ${quantity} ${getRenderType(classe, quantity)} DE ${name.toUpperCase()}, CNPJ: ${cnpj}, CÓDIGO DE NEGOCIAÇÃO: ${ticker}. PREÇO MÉDIO DE ${convertCurrencyReal(composePm)} E CUSTO TOTAL DE AQUISIÇÃO DE ${convertCurrencyReal(composeValueBuy)} ${messageBonification}`
    }
  } catch {
    return '-'
  }
}

/**
 * Retorna o tipo para descrição de ir
 * @param {*} classe
 * @param {*} qtd
 * @returns
 */
function getRenderType (classe, qtd) {
  switch (classe) {
    case 'Ação':
    case 'ETF':
    case 'ETF-EXTERIOR':
    case 'STOCK':
    case 'REIT':
      return isMany(qtd) ? 'AÇÕES' : 'AÇÃO'
    case 'FII':
    case 'FI-INFRA':
    case 'Fiagro':
      return isMany(qtd) ? 'COTAS' : 'COTA'
    default:
      return isMany(qtd) ? 'UNIDADES' : 'UNIDADE'
  }
}

function isMany (qtd) {
  return qtd > 1
}

export { irpfComposeDescription, getRenderType, isMany }
