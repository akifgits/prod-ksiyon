import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const BASE = process.env.AAS_URL || 'http://localhost:5173/'

const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--no-sandbox'],
})

try {
  const page = await browser.newPage()
  const failures = []
  page.on('pageerror', (error) => failures.push(error.message))

  await page.route('**/api/agent/status', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{"configured":true}' }),
  )
  await page.route('**/api/agent', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: '{"reply":"TEST yanıtı: görev alındı."}',
    }),
  )

  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.getByRole('tab', { name: 'Dönüştür' }).click()
  await page.waitForSelector('.dropzone', { timeout: 20000 })

  await page.locator('#dosya-sec').setInputFiles({
    name: 'test.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from('a;b\n1;2\n'),
  })

  await page.waitForSelector('.result-panel', { timeout: 15000 })
  const markdown = await page.locator('.result-code').innerText()
  assert.match(markdown, /a \| b/)
  assert.match(markdown, /1 \| 2/)

  const notices = await page.locator('.notice').allInnerTexts()
  assert.deepEqual(notices, [], `Beklenmeyen hata: ${notices.join(' | ')}`)

  await page.getByRole('tab', { name: 'Araçlarım' }).click()
  await page.waitForSelector('.tools-grid')
  const toolText = await page.locator('.tools-grid').innerText()
  assert.match(toolText, /ECC/)
  assert.match(toolText, /anydoc/)
  assert.match(toolText, /HyperFrames/)
  assert.match(toolText, /Marketing Skills/)
  assert.equal(await page.locator('.tool-card').count(), 4)
  await page.waitForSelector('.mcp-grid')
  const mcpText = await page.locator('.mcp-grid').innerText()
  assert.match(mcpText, /Context7/)
  assert.match(mcpText, /Playwright/)
  assert.match(mcpText, /Memory/)
  assert.match(mcpText, /Sequential Thinking/)
  assert.match(mcpText, /GitHub/)
  assert.equal(await page.locator('.mcp-card').count(), 5)

  await page.getByRole('tab', { name: 'Ofis' }).click()
  await page.waitForSelector('.office-desks')
  assert.equal(await page.locator('.desk').count(), 6)
  await page.locator('.desk').nth(4).click()
  const officeName = await page.locator('.agent-detail h3').innerText()
  assert.equal(officeName, 'ARAŞTIRMACI')
  assert.equal(await page.locator('.agent-section h4').count(), 2)
  assert.equal(await page.locator('.agent-abilities li').count(), 5)
  assert.equal(await page.locator('.agent-examples li').count(), 2)

  await page.locator('.desk').nth(5).click()
  assert.equal(await page.locator('.agent-detail h3').innerText(), 'KOD')
  assert.match(await page.locator('.agent-role').innerText(), /uzman kodlamacı/i)

  await page.locator('#agent-gorev').fill('Test görevi')
  await page.getByRole('button', { name: 'Gönder' }).click()
  await page.waitForSelector('.agent-reply')
  assert.match(await page.locator('.agent-reply').innerText(), /TEST yanıtı/)

  await page.getByRole('tab', { name: 'Yapılan araştırmalar' }).click()
  await page.waitForSelector('.research-entry')
  assert.equal(await page.locator('.research-entry').count(), 1)
  await page.locator('.research-entry-head').click()
  const researchText = await page.locator('.research-body').innerText()
  assert.match(researchText, /SalonAppy/)
  assert.match(researchText, /OpenBarber/)

  await page.getByRole('tab', { name: 'Yapılacaklar' }).click()
  await page.waitForSelector('.task-item')
  assert.equal(await page.locator('.task-item').count(), 7)
  const todoText = await page.locator('.task-list').innerText()
  assert.match(todoText, /Merkez güncellemesi onayı/)
  assert.match(todoText, /Tanıtım paketinde doldurulacak alanlar/)

  await page.getByRole('tab', { name: 'Çıktılar' }).click()
  await page.waitForSelector('.output-entry')
  assert.equal(await page.locator('.output-entry').count(), 4)
  const outputText = await page.locator('.output-list').innerText()
  assert.match(outputText, /Kurban tanıtım videosu — sesli/)
  assert.match(outputText, /AAS tanıtım paketi/)
  assert.match(outputText, /23 Kasım 2026/)
  await page.locator('.output-entry .research-entry-head').nth(2).click()
  const outputDetail = await page.locator('.output-entry[open] .research-body').innerText()
  assert.match(outputDetail, /Ana sayfa metni, 4 haftalık içerik planı/)
  assert.match(outputDetail, /2026-11-23_reklam_aas-liveblog365-tanitim\.md/)
  const htmlLink = page.locator('.output-entry[open] .output-html-link')
  assert.equal(await htmlLink.count(), 1)
  assert.equal(await htmlLink.getAttribute('href'), '/reklam-tanitim-paketi.html')
  const htmlResponse = await page.request.get(`${BASE}reklam-tanitim-paketi.html`)
  assert.equal(htmlResponse.status(), 200)

  assert.deepEqual(failures, [], `Sayfa hatası: ${failures.join(' | ')}`)
  console.log('PASS: Dönüştür, Araçlarım, Ofis, Araştırmalar, Yapılacaklar, Çıktılar ve ajan çağrısı çalışıyor.')
} finally {
  await browser.close()
}
