const { test } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright-core')
const { pathToFileURL } = require('node:url')
const { resolve } = require('node:path')
const url = pathToFileURL(resolve('index.html')).href
async function open(t, observe) {
  const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'chrome'})
  t.after(()=>browser.close())
  const page = await browser.newPage()
  page.setDefaultTimeout(2000)
  if (observe) await observe(page)
  await page.goto(url)
  return page
}
async function initial(page) {
  const text = await page.locator('body').innerText()
  for(const value of ['仿真模式','AMR-01','A 位已对接','托盘有件','输送线空闲','已完成循环','0 轮']) assert.ok(text.includes(value), value)
  assert.equal(text.match(/已退出/g)?.length,2)
  assert.equal(await page.getByRole('img',{name:'60 mm 方块'}).count(),1)
}
test('离线打开显示单件待取场景',async t=>initial(await open(t)))
test('载入样例后重置且保持仿真标识',async t=>{
  const page=await open(t)
  await page.getByRole('button',{name:'载入 B 位样例'}).click()
  const text=await page.locator('body').innerText()
  for(const value of ['仿真模式','AMR-01','B 位已对接','2 轮']) assert.ok(text.includes(value),value)
  await page.getByRole('button',{name:'重置场景'}).click()
  await initial(page)
  assert.ok(await page.getByText('已重置到 A 位').isVisible())
})

test('启动、切换和重置仅访问允许的本地资源',async t=>{
  const events=[]
  const page=await open(t,async p=>{
    p.on('request',req=>events.push(req.url()))
    p.on('websocket',ws=>events.push(ws.url()))
    p.on('pageerror',e=>events.push(e.message))
    await p.exposeFunction('reportDevice',name=>events.push(name))
    await p.addInitScript(()=>{
      for(const name of ['serial','usb','hid','bluetooth','requestMIDIAccess']){
        Object.defineProperty(navigator,name,{get(){
          window.reportDevice(name)
          throw Error('禁止设备访问')
        }})
      }
    })
  })
  for(const name of ['载入 B 位样例','重置场景']) {
    await page.getByRole('button',{name}).click()
  }
  await initial(page)
  await page.waitForLoadState('networkidle')
  assert.deepEqual(events.sort(),[url,new URL('station.css',url).href,new URL('station.js',url).href].sort())
  t.diagnostic('仅 index.html、station.css、station.js。外部请求、WebSocket、设备访问、脚本异常均为 0')
})
