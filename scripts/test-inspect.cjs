// Run with Node. Pass a local Playwright package directory if it is not on NODE_PATH.
const {chromium} = require(process.argv[2] || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname,'inspect-ui.js'),'utf8');
const out = fs.mkdtempSync(path.join(require('node:os').tmpdir(),'studio-qa-'));
(async()=>{
 const browser = await chromium.launch({channel:process.env.STUDIO_BROWSER || 'chrome',headless:true});
 try {
  for(const width of [390,768,1440]) {
   const page=await browser.newPage({viewport:{width,height:900},offline:true});
   const inspect=()=>page.evaluate(`(${source})()`);
   const snap=stage=>page.screenshot({path:path.join(out,`${width}-${stage}.png`)});
   await page.setContent(`<!doctype html><html lang="zh-CN"><style>body{margin:16px;font:16px system-ui}button{padding:8px}table{width:100%;text-align:left}#orders{width:110vw}td{overflow-wrap:anywhere}#price{max-width:3em}</style>
   <h1>订单</h1><label>搜索订单 <input type=search></label><button id="clear">清空</button>
   <table id="orders"><thead><tr><th>订单编号</th><th>金额</th><th>操作</th></tr></thead><tbody><tr><td>PO-2026-1234567890123456</td><td id="price">¥1,234.89</td><td><button id="detail">详情</button></td></tr></tbody></table>
   <p hidden>没有匹配的订单</p><dialog><h2>订单详情</h2><button aria-label="关闭">×</button></dialog>
   <div id="cases"><span hidden id="label">保存</span><span id="blank"></span><button id="good" aria-labelledby="label"></button><button id="bad" aria-labelledby="absent"></button><button id="empty" aria-labelledby="blank"></button><button id="partial" aria-labelledby="label absent"></button><button id="icon"><svg width="16" height="16"><title>编辑</title></svg></button><img id="broken" src="data:,bad"></div>
   <script>const input=document.querySelector('input'),modal=document.querySelector('dialog');input.oninput=()=>{const match=document.querySelector('td').innerText.includes(input.value);document.querySelector('tbody').hidden=!match;document.querySelector('p').hidden=match};clear.onclick=()=>{input.value='';input.oninput()};detail.onclick=()=>modal.showModal();modal.querySelector('button').onclick=()=>modal.close()</script></html>`);
   const before=await inspect(); await snap('before');
   assert(before.overflowPx>0 && before.outside.includes('table#orders'));
   assert.deepEqual(before.brokenLabelRefs,['button#bad','button#partial']);
   assert.deepEqual(before.checkNames,['button#bad','button#empty']);
   assert.deepEqual(before.brokenImages,['img#broken']);
   await page.evaluate(()=>{document.querySelector('#orders').style.width='100%';document.querySelector('#cases').remove()});
   if(width===390)assert.deepEqual((await inspect()).wrappedAmounts,['td#price']);
   await page.evaluate(()=>{const price=document.querySelector('#price');price.style.maxWidth='none';price.style.whiteSpace='nowrap'});
   await snap('after');const after=await inspect();assert.equal(after.width,width);assert.equal(after.overflowPx,0);
   for(const value of Object.values(after)) if(Array.isArray(value))assert.deepEqual(value,[]);
   await page.getByRole('searchbox').fill('XXXXX');assert(await page.getByText('没有匹配的订单').isVisible());
   await page.getByRole('button',{name:'清空'}).click();const detail=page.getByRole('button',{name:'详情'});await detail.click({timeout:2000});
   assert(await page.getByRole('dialog').isVisible());await page.keyboard.press('Escape');assert(await page.getByRole('dialog').isHidden());assert(await detail.evaluate(el=>el===document.activeElement));
   await page.setContent('<!doctype html>'+ '<button></button>'.repeat(16));assert.deepEqual((await inspect()).truncated,['checkNames']);
   await page.close();console.log(width,'OK');
  }
 } finally {await browser.close();console.log(out)}
})().catch(error=>{console.error(error);process.exitCode=1});
