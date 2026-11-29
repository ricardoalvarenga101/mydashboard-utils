/**
 * ############### utils ###############
 */

import lodash from 'lodash'
import { convertCurrencyReal } from '../functions/index.js'
const { map } = lodash

// helper to avoid direct hasOwnProperty on target objects (fixes no-prototype-builtins)
const hasOwn = (obj, prop) => Object.prototype.hasOwnProperty.call(obj, prop)

/**
 * Retorna a outra ultima posição
 * @param {*} operations
 * @param {*} year
 * @param {*} initialPosition
 * @returns
 */
function getOtherLastPosition (operations, year, initialPosition) {
  const listMonths = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].reverse()
  let lastRegister = {}
  for (let i = 13 - initialPosition; i < listMonths.length; i++) {
    if (Object.keys(operations[year][listMonths[i]]).length > 0) {
      lastRegister = {
        op: operations[year][listMonths[i]],
        year,
        month: listMonths[i]
      }
      break
    }
  }
  return lastRegister
}

/**
 * Retorna a ultima posição do ano
 * @param {*} operations
 * @param {*} year
 * @param {*} sort
 * @returns
 */
function getLastOrFirstPositionYear (operations, year, sort = 1) {
  const listMonths = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  if (sort === -1) {
    listMonths.reverse()
  }
  let lastRegister = {}
  for (let i = 0; i < listMonths.length; i++) {
    if (Object.keys(operations[year][listMonths[i]]).length > 0) {
      lastRegister = {
        op: operations[year][listMonths[i]],
        year,
        month: listMonths[i]
      }
      break
    }
  }
  return lastRegister
}

/**
 * Soma o acumulado das operações
 * @param {*} operations
 * @param {*} year
 * @param {*} keySum
 * @param {*} breakMonth
 * @returns
 */
function sumAccumulator (operations, year, keySum, breakMonth = false) {
  let acc = 0
  const op = operations[year]
  map(op, (month, indexMonth) => {
    if (Object.keys(month).length > 0) {
      if (breakMonth && breakMonth <= indexMonth) {
        acc += month[keySum]
      } else {
        acc += month[keySum]
      }
    }
  })
  return acc
}
/**
 * Subtrai as perdas
 * @param {*} valueA
 * @param {*} valueB
 * @returns
 */
function subtractionLosses (valueA, valueB) {
  if (valueA >= valueB) {
    return 0
  }
  return valueB - valueA
}

/**
 * Retorna um nó
 * @param {*} object
 * @param {*} key
 * @returns
 */
function getNode (object, key) {
  if (hasOwn(object, key)) {
    return object[key]
  } else {
    return 0
  }
}
/**
 * Calcula a taxa
 * @param {*} value
 * @param {*} percent
 * @returns
 */
function taxCal (value, percent) {
  if (value > 0) {
    return convertCurrencyReal(value * percent)
  }
  return convertCurrencyReal(0)
}
/**
 * Adiciona/acumula um valor num nó (chave), criando a chave quando ausente.
 * @param {Object} node
 * @param {string} property
 * @param {number} value
 * @returns {Object}
 */
function composeNode (node, property, value) {
  if (property in node) {
    node[property] += value
  } else {
    node = { ...node, [property]: value }
  }
  return node
}

function convertCurrencyRealWithoutCoin (value) {
  return value.toLocaleString('pt-br', { minimumFractionDigits: 2 })
}

/**
 * Indexa uma lista de ativos (dataBase) num Map por `symbol`, mantendo a
 * primeira ocorrência (equivalente ao `[0]` do `.filter` anterior). Substitui
 * os `dataBase.filter((d) => d.symbol === ticker)` em loops aninhados (O(n²))
 * por acesso O(1).
 * @param {Array<Object>} dataBase
 * @returns {Map<string, Object>}
 */
function indexDataBase (dataBase) {
  const map = new Map()
  if (Array.isArray(dataBase)) {
    dataBase.forEach((item) => {
      if (item && item.symbol !== undefined && !map.has(item.symbol)) {
        map.set(item.symbol, item)
      }
    })
  }
  return map
}

/**
 * Retorna código das operações junto a receita federal
 * @param {*} classe
 * @returns
 */
function getCodes (classe) {
  let group = '-'
  let cod = '-'
  let locale = '105 - Brasil'

  switch (classe) {
    case 'ETF':
      group = '07'
      cod = '06'
      break
    case 'BDR':
      group = '04'
      cod = '04'
      break
    case 'Criptomoeda':
      group = '08'
      cod = '99'
      break
    case 'Ação':
      group = '03'
      cod = '01'
      break
    case 'FI-INFRA':
      group = '07'
      cod = '99'
      break
    case 'FII':
      group = '07'
      cod = '03'
      break
    case 'Fiagro':
      group = '07'
      cod = '02'
      break
    case 'STOCK':
      group = '03'
      cod = '01'
      locale = '249 - Estados Unidos'
      break
    case 'REIT':
      group = '03'
      cod = '01'
      locale = '249 - Estados Unidos'
      break
    case 'ETF-EXTERIOR':
      group = '07'
      cod = '09'
      locale = '249 - Estados Unidos'
      break
    case 'Renda Fixa':
      group = '04'
      cod = '02'
      break
    case 'Renda Fixa - Outros':
      group = '04'
      cod = '02'
      break
  }
  return {
    group,
    cod,
    locale
  }
}

/**
 * Verifica se um ticker (string) termina com '11', padrão de mercado para Units.
 * @param {string} ticker - O código do ativo (ex: 'KLBN11', 'PETR4', 'WEGE3').
 * @returns {boolean} - Retorna true se for uma Unit.
 */
function isUnit (ticker, classe, classeCompare = 'Ação') {
  if (classe !== classeCompare) {
    return false
  }
  if (typeof ticker !== 'string' || ticker.length < 3) {
    return false // Garante que o input seja uma string válida
  }

  // Converte para maiúsculas para garantir que a comparação seja case-insensitive
  const upperTicker = ticker.toUpperCase()

  return upperTicker.endsWith('11')
}

export {
  convertCurrencyReal,
  composeNode,
  indexDataBase,
  getCodes,
  sumAccumulator,
  getLastOrFirstPositionYear,
  getOtherLastPosition,
  taxCal,
  getNode,
  subtractionLosses,
  convertCurrencyRealWithoutCoin,
  hasOwn,
  isUnit
}
