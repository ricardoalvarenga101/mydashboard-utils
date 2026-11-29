/**
 * Valida se possui um nó no objeto e o retorna
 * @param {*} key
 * @param {*} node
 * @param {any}
 * @returns
 */
function irpfCheckNode (key, node = {}, defu = {}) {
  try {
    if (key in node) {
      return node[key]
    }
    return defu
  } catch (error) {
    console.error('error', error)
  }
}

/**
 * Formata o json do relatorio de ir
 * @param {*} _reportJSON
 * @returns
 */
function irpfFormatReportJSON (_reportJSON) {
  if (!Object.keys(_reportJSON.sells).length) {
    delete _reportJSON.sells
  }
  if (!Object.keys(_reportJSON.rentals).length) {
    delete _reportJSON.rentals
  }
  if (!Object.keys(_reportJSON.reembolso).length) {
    delete _reportJSON.reembolso
  }
  if (!Object.keys(_reportJSON.bonifications).length) {
    delete _reportJSON.bonifications
  }
  if (!Object.keys(_reportJSON.bonificationsWithFractions).length) {
    delete _reportJSON.bonificationsWithFractions
  }
  return _reportJSON
}

export { irpfCheckNode, irpfFormatReportJSON }
