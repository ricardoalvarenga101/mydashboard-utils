import { test } from 'node:test'
import assert from 'node:assert/strict'
import { irpfComposeItemsToYear } from '../irpf_report/compose/index.js'
import { composeTableOperationsCriptos } from '../irpf_report/composers.js'

/**
 * Testes de unidade cobrindo as correções de bugs latentes do compositor IRPF:
 * 1. document_number_principal/admin por classe de ativo (condição antes sempre
 *    truthy, pois comparava as constantes em vez do tipo do ativo).
 * 2. limite de isenção de cripto (deveria usar R$ 35.000, usava R$ 20.000).
 */

test('document_number_principal usa o CNPJ do ativo para Ação (não o exchange)', () => {
  const userData = [
    { settings: { exchangeDocumentNumber: '99.999.999/0001-99' } }
  ]
  const database = [
    {
      symbol: 'PETR4',
      documentNumber: '33.000.167/0001-01',
      adminDocumentNumber: '33.000.167/0001-01'
    }
  ]
  const items = {
    PETR4: {
      type: 'Ação',
      ticker: 'PETR4',
      totalQtd: 10,
      totalAmountWithCambio: 100,
      ptaxAverage: 0,
      name: 'Petrobras',
      pm: 10,
      totalAmount: 100,
      totalAmountBonification: 0
    }
  }
  const walletIRPF = { itensWalletFiltered: {} }

  irpfComposeItemsToYear(items, walletIRPF, '2024', database, userData)

  const [item] = walletIRPF.itensWalletFiltered['2024']
  assert.equal(item.ticker, 'PETR4')
  assert.equal(item.document_number_principal, '33.000.167/0001-01')
})

test('document_number_principal usa o exchangeDocumentNumber para BDR', () => {
  const userData = [
    { settings: { exchangeDocumentNumber: '99.999.999/0001-99' } }
  ]
  const database = [
    {
      symbol: 'AAPL34',
      documentNumber: '00.000.000/0001-00',
      adminDocumentNumber: '11.111.111/0001-11'
    }
  ]
  const items = {
    AAPL34: {
      type: 'BDR',
      ticker: 'AAPL34',
      totalQtd: 5,
      totalAmountWithCambio: 200,
      ptaxAverage: 0,
      name: 'Apple',
      pm: 40,
      totalAmount: 200,
      totalAmountBonification: 0
    }
  }
  const walletIRPF = { itensWalletFiltered: {} }

  irpfComposeItemsToYear(items, walletIRPF, '2024', database, userData)

  const [item] = walletIRPF.itensWalletFiltered['2024']
  assert.equal(item.ticker, 'AAPL34')
  assert.equal(item.document_number_principal, '99.999.999/0001-99')
})

test('venda de cripto entre 20k e 35k é tratada como isenta (commonList)', () => {
  const operations = {
    2024: {
      1: {
        'VENDA DE CRIPTOMOEDA': {
          amountTransaction: 30000,
          amountValues: 5000,
          transaction: 30000,
          value: 5000
        }
      }
    }
  }

  const result = composeTableOperationsCriptos(operations)

  const month = result['2024']['1']
  assert.equal(month.commonList.length, 1)
  assert.equal(month.dayTradeList.length, 0)
})

test('venda de cripto acima de 35k é tributável (dayTradeList)', () => {
  const operations = {
    2024: {
      1: {
        'VENDA DE CRIPTOMOEDA': {
          amountTransaction: 40000,
          amountValues: 5000,
          transaction: 40000,
          value: 5000
        }
      }
    }
  }

  const result = composeTableOperationsCriptos(operations)

  const month = result['2024']['1']
  assert.equal(month.commonList.length, 0)
  assert.equal(month.dayTradeList.length, 1)
})
