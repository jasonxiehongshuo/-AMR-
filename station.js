/** @param {string} id */
function element(id) {
  const node = document.getElementById(id)
  if (!node) throw new Error('缺少界面元素 ' + id)
  return node
}

const initialScene = { x: 131, position: 'A 位已对接', cycles: 0 }
const sampleScene = { x: 709, position: 'B 位已对接', cycles: 2 }

/** @param {typeof initialScene} scene @param {string} message */
function showScene(scene, message) {
  element('car').setAttribute('transform', 'translate(' + scene.x + ' 0)')
  element('position').textContent = scene.position
  element('count').textContent = scene.cycles + ' 轮'
  element('status').textContent = message
  element('summary').textContent = 'AMR-01 · ' + scene.position + ' · 托盘有件 · 输送线空闲 · 双臂退出'
}
element('sample').addEventListener('click', () => showScene(sampleScene, 'B 位样例 · 计数为演示数据'))
element('reset').addEventListener('click', () => showScene(initialScene, '已重置到 A 位'))
showScene(initialScene, '初始场景 · A 位待取')
