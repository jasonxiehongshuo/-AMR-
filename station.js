/** @param {string} id */
function element(id) {
  const node = document.getElementById(id)
  if (!node) throw new Error('缺少界面元素 ' + id)
  return node
}

/** @param {boolean} sample */
function showScene(sample) {
  element('car').setAttribute('transform', sample ? 'translate(709 0)' : 'translate(131 0)')
  element('position').textContent = sample ? 'B 位已对接' : 'A 位已对接'
  element('count').textContent = sample ? '2 轮' : '0 轮'
  element('status').textContent = sample ? 'B 位样例 · 计数为演示数据' : '已重置到 A 位'
}
element('sample').addEventListener('click', () => showScene(true))
element('reset').addEventListener('click', () => showScene(false))
