// Functional + accessibility checks (Playwright, Chromium). Run: npm run build && npm run preview, then npm test.
// Fallback for axe-core (not installed — needs operator approval): scripted contrast, label, name and keyboard checks.
import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'
const { chromium } = createRequire(import.meta.url)('playwright') // uses the preinstalled Playwright (NODE_PATH)

const URL = process.env.URL || 'http://localhost:4173/'
const results = []
const check = (name, ok, detail = '') => results.push({ name, ok, detail })

const browser = await chromium.launch()

// 1. Render at every width: console errors, horizontal overflow, broken images
for (const width of [390, 768, 1440, 1920]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } })
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  const external = []
  page.on('request', (r) => !r.url().startsWith(URL) && !r.url().startsWith('data:') && external.push(r.url()))
  await page.goto(URL, { waitUntil: 'networkidle' })
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  check(`${width}px: no console errors`, errors.length === 0, errors.join(' | '))
  check(`${width}px: no horizontal overflow`, overflow <= 0, `overflow ${overflow}px`)
  check(`${width}px: no third-party requests on load`, external.length === 0, external.join(', '))
  await page.close()
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(URL, { waitUntil: 'networkidle' })

// 2. Metadata, honesty labels
check('noindex meta present', (await page.locator('meta[name=robots]').getAttribute('content'))?.includes('noindex'))
check('meta description present', ((await page.locator('meta[name=description]').getAttribute('content')) || '').length > 50)
check('unofficial concept banner visible', await page.getByText('Unofficial design concept', { exact: false }).first().isVisible())
const jsonld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())
check('JSON-LD has no unverified address', !('address' in jsonld) && jsonld.telephone === '+1-800-499-4169')
check('one h1', (await page.locator('h1').count()) === 1)

// 3. Internal anchors resolve
const hrefs = await page.$$eval('a[href^="#"]', (as) => as.map((a) => a.getAttribute('href')))
const missing = []
for (const h of new Set(hrefs)) if (h !== '#' && !(await page.locator(h).count())) missing.push(h)
check('all in-page links resolve', missing.length === 0, missing.join(', '))
const tels = await page.$$eval('a[href^="tel:"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))])
check('tel links use the verified number only', tels.length === 1 && tels[0] === 'tel:+18004994169', tels.join(','))

// 4. External links reachable (business store pages, Facebook)
const ext = await page.$$eval('a[href^="http"]', (as) => [...new Set(as.map((a) => a.href))])
for (const u of ext) {
  // curl honours the environment's HTTPS proxy; Node's fetch does not
  let status = Number(execFileSync('curl', ['-s', '-o', '/dev/null', '-w', '%{http_code}', '-m', '20', '-A', 'Mozilla/5.0', u]).toString()) || 'unreachable'
  const ok = typeof status === 'number' && status < 400
  check(`link ${u}`, ok || u.includes('facebook.com'), `status ${status}${u.includes('facebook.com') ? ' (login-walled; not counted)' : ''}`)
}

// 5. Picker: keyboard + live wheel
await page.getByRole('radio', { name: 'Red' }).focus()
await page.keyboard.press('ArrowRight')
const afterArrow = await page.evaluate(() => document.querySelector('input[name=color]:checked')?.value)
check('arrow key moves color selection', afterArrow === 'White', afterArrow)
const label = await page.locator('figure:visible svg[role=img]').getAttribute('aria-label')
check('wheel label follows selection', /white/i.test(label), label)
const stripeVar = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--stripe').trim())
check('page accent follows selection', stripeVar.toUpperCase() === '#FFFFFF', stripeVar)
await page.getByRole('radio', { name: 'Enlarged whitewall' }).check({ force: true })
check('color group disabled for enlarged whitewall', await page.locator('fieldset:has(input[name=color])').evaluate((f) => f.disabled))
await page.getByRole('radio', { name: 'Whitewall with stripe' }).check({ force: true })
await page.getByRole('radio', { name: 'Green' }).check({ force: true })

// 6. "Request this combo" pre-fills and focuses the form
await page.getByRole('button', { name: 'Request this combo' }).click()
await page.waitForTimeout(300)
check('request prefilled with picked combo', (await page.locator('input[name=combo]').inputValue()) === 'Whitewall with stripe, Green')
await page.locator('textarea[name=notes]').fill('my own note')
await page.getByRole('radio', { name: 'Blue' }).check({ force: true })
await page.getByRole('button', { name: 'Request this combo' }).click()
await page.waitForTimeout(300)
check('request again keeps user notes (K-03)', (await page.locator('textarea[name=notes]').inputValue()) === 'my own note')
check('combo field follows new pick', (await page.locator('input[name=combo]').inputValue()) === 'Whitewall with stripe, Blue')
check('focus moved to name field', await page.evaluate(() => document.activeElement?.getAttribute('name') === 'name'))

// 7. Simulated form: validation, nothing sent
const posts = []
page.on('request', (r) => r.method() !== 'GET' && posts.push(r.url()))
await page.getByRole('button', { name: 'Send request' }).click()
await page.waitForTimeout(150)
check('empty submit shows 3 errors', (await page.locator('[aria-invalid=true]').count()) >= 3)
check('first invalid field focused', await page.evaluate(() => document.activeElement?.getAttribute('aria-invalid') === 'true'))
await page.getByLabel('Name').fill('Test Person')
await page.getByLabel('E-mail').fill('not-an-email')
await page.getByLabel('Tire size').selectOption('155/80R13')
await page.getByLabel('Name').fill('Test Person')
await page.getByRole('button', { name: 'Send request' }).click()
check('invalid e-mail rejected (K-05)', await page.getByText('Check the e-mail address').isVisible())
await page.waitForTimeout(150)
check('invalid e-mail focuses E-mail only (K-20)', await page.evaluate(() => document.activeElement?.getAttribute('name') === 'email' && document.querySelector('input[name=phone]').getAttribute('aria-invalid') === 'false'))
await page.getByLabel('E-mail').fill('')
await page.getByLabel('Phone').fill('555 0100')
await page.getByLabel('Tire size').selectOption('155/80R13')
await page.getByRole('button', { name: 'Send request' }).click()
check('success state says nothing was sent', await page.getByText('nothing was sent').isVisible())
check('no network submission', posts.length === 0, posts.join(','))

// 7b. Combo field follows the picker without the button (K-17) and respects typed text (K-18)
await page.reload({ waitUntil: 'networkidle' })
await page.getByRole('radio', { name: 'Purple' }).check({ force: true })
check('combo follows picker without button (K-17)', (await page.locator('input[name=combo]').inputValue()) === 'Whitewall with stripe, Purple')
await page.locator('input[name=combo]').fill('Purple and gold, two colors')
await page.getByRole('radio', { name: 'Orange' }).check({ force: true })
check('typed combo not overwritten by picker (K-18)', (await page.locator('input[name=combo]').inputValue()) === 'Purple and gold, two colors')
await page.getByRole('button', { name: 'Use my current pick' }).click()
await page.waitForTimeout(100)
check('focus returns to combo field after "Use my current pick" (K-22)', await page.evaluate(() => document.activeElement?.getAttribute('name') === 'combo'))
check('"Use my current pick" restores picker value', (await page.locator('input[name=combo]').inputValue()) === 'Whitewall with stripe, Orange')

// 7c. Mobile: keyboard focus in the picker is never hidden behind the sticky wheel (K-19, WCAG 2.4.11)
{
  const m = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await m.goto(URL, { waitUntil: 'networkidle' })
  await m.locator('#faq').scrollIntoViewIfNeeded()
  const hidden = []
  for (const name of ['Whitewall with stripe', 'Solid color band', 'Mustard', 'Pink', 'White']) {
    await m.getByRole('radio', { name, exact: true }).focus()
    await m.waitForTimeout(1000) // html uses smooth scrolling; let the focus scroll settle
    const r = await m.evaluate((n) => {
      const input = [...document.querySelectorAll('input[type=radio]')].find((i) => i.closest('label').textContent.trim() === n)
      const box = input.closest('label').getBoundingClientRect()
      const sticky = document.querySelector('.sticky.lg\\:hidden').getBoundingClientRect()
      return { top: box.top, bottom: box.bottom, stickyBottom: sticky.bottom, vh: innerHeight }
    }, name)
    if (r.top < r.stickyBottom - 1 || r.bottom > r.vh - 70) hidden.push(`${name} ${Math.round(r.top)}<${Math.round(r.stickyBottom)}`)
  }
  check('mobile picker focus not obscured (K-19)', hidden.length === 0, hidden.join(', '))
  await m.close()
}

// 7d. Full keyboard sweep at 390px: no focused element entirely hidden by sticky/fixed UI (WCAG 2.4.11)
{
  const m = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
  await m.goto(URL, { waitUntil: 'networkidle' })
  await m.addStyleTag({ content: 'html{scroll-behavior:auto!important}' })
  const hidden = []
  let count = 0
  for (let i = 0; i < 80; i++) {
    await m.keyboard.press('Tab')
    const r = await m.evaluate(() => {
      const a = document.activeElement
      if (!a || a === document.body) return null
      const t = a.matches('input[type=radio]') ? a.closest('label') : a
      const b = t.getBoundingClientRect()
      const covers = [...document.querySelectorAll('header, .sticky, .fixed')]
        .filter((c) => !c.contains(a) && getComputedStyle(c).display !== 'none')
        .map((c) => c.getBoundingClientRect())
      const fullyCovered = covers.some((c) => b.top >= c.top - 1 && b.bottom <= c.bottom + 1 && c.height > 0)
      const off = b.bottom <= 0 || b.top >= innerHeight
      return { label: (a.getAttribute('aria-label') || a.textContent || a.name || a.tagName).trim().slice(0, 30), bad: fullyCovered || off }
    })
    if (!r) break
    count++
    if (r.bad) hidden.push(r.label)
  }
  check(`390px keyboard sweep (${count} stops): focus never fully hidden`, hidden.length === 0, hidden.join(', '))
  await m.close()
}

// 7e. Reverse-Tab sweeps (K-23): every focus stop must be at least partly visible (elementFromPoint at 5 points)
for (const [w, h] of [[390, 844], [390, 667], [768, 1024]]) {
  const m = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })
  await m.goto(URL, { waitUntil: 'networkidle' })
  await m.addStyleTag({ content: 'html{scroll-behavior:auto!important}' })
  await m.locator('#sets a[href*="kustomtires.com/products"]').first().focus()
  const hidden = []
  for (let i = 0; i < 12; i++) {
    await m.keyboard.press('Shift+Tab')
    const r = await m.evaluate(() => {
      const a = document.activeElement
      if (!a || a === document.body) return null
      const t = a.matches('input[type=radio]') ? a.closest('label') : a
      const b = t.getBoundingClientRect()
      const pts = [[0.5, 0.5], [0.1, 0.1], [0.9, 0.1], [0.1, 0.9], [0.9, 0.9]].map(([x, y]) => [b.left + b.width * x, b.top + b.height * y])
      const visible = pts.filter(([x, y]) => { const e = document.elementFromPoint(x, y); return e && (t.contains(e) || e.contains(t)) }).length
      return { label: (a.textContent || a.value || a.tagName).trim().slice(0, 24), visible }
    })
    if (!r) break
    if (r.visible === 0) hidden.push(r.label)
  }
  check(`${w}x${h} reverse Tab: no focus stop fully hidden (K-23)`, hidden.length === 0, hidden.join(', '))
  await m.close()
}

// 8. Accessibility audit (fallback): form labels, accessible names, contrast of all visible text
await page.reload({ waitUntil: 'networkidle' })
const a11y = await page.evaluate(() => {
  const issues = []
  // Normalise any CSS colour (rgb, oklab, color-mix…) through a canvas pixel
  const cv = document.createElement('canvas'); cv.width = cv.height = 1
  const cx = cv.getContext('2d', { willReadFrequently: true })
  const parse = (c) => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255] }
  const lum = ([r, g, b]) => {
    const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
  }
  const blend = (fg, bg) => { const a = fg[3] ?? 1; return [0, 1, 2].map((i) => (a === 0 ? bg[i] : fg[i] * a + bg[i] * (1 - a))) }
  const bgOf = (el) => {
    const layers = []
    for (let n = el; n; n = n.parentElement) {
      const c = parse(getComputedStyle(n).backgroundColor)
      if (c[3] === 0) continue
      layers.push(c)
      if ((c[3] ?? 1) === 1) break
    }
    let bg = [255, 255, 255]
    for (const l of layers.reverse()) bg = blend(l, bg)
    return bg
  }
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }
  let textChecked = 0
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const seen = new Set()
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement
    if (!walker.currentNode.textContent.trim() || seen.has(el)) continue
    seen.add(el)
    const cs = getComputedStyle(el)
    const r = el.getBoundingClientRect()
    if (cs.visibility === 'hidden' || r.width === 0 || el.closest('.sr-only,[aria-hidden=true]')) continue
    if (el.closest('fieldset:disabled')) continue // disabled controls are exempt (WCAG 1.4.3)
    const bg = bgOf(el)
    const fg = blend(parse(cs.color), bg)
    const size = parseFloat(cs.fontSize)
    const large = size >= 24 || (size >= 18.66 && Number(cs.fontWeight) >= 700)
    const cr = ratio(fg, bg)
    textChecked++
    if (cr < (large ? 3 : 4.5)) issues.push(`contrast ${cr.toFixed(2)} "${el.textContent.trim().slice(0, 40)}"`)
  }
  for (const i of document.querySelectorAll('input:not([type=radio]),select,textarea'))
    if (!i.labels?.length) issues.push(`unlabelled ${i.name}`)
  for (const i of document.querySelectorAll('input[type=radio]'))
    if (!i.closest('label')?.textContent.trim()) issues.push(`radio without name ${i.value}`)
  for (const b of document.querySelectorAll('a,button'))
    if (!b.textContent.trim() && !b.getAttribute('aria-label')) issues.push('control without name')
  for (const s of document.querySelectorAll('svg[role=img]')) if (!s.getAttribute('aria-label')) issues.push('svg img unlabelled')
  for (const img of document.querySelectorAll('img')) if (!img.hasAttribute('alt')) issues.push('img without alt')
  const small = [...document.querySelectorAll('a,button,label:has(input)')].filter((e) => {
    const r = e.getBoundingClientRect(); return r.width > 0 && (r.height < 24 || r.width < 24) && !e.closest('p,dd,.sr-only')
  }).map((e) => e.textContent.trim().slice(0, 20))
  if (small.length) issues.push(`targets under 24px: ${small.join(', ')}`)
  return { issues, textChecked }
})
check(`a11y fallback audit (${a11y.textChecked} text nodes)`, a11y.issues.length === 0, a11y.issues.join(' | '))

// 9. Keyboard: skip link first, focus visible
await page.keyboard.press('Tab')
check('first Tab reaches skip link', await page.evaluate(() => document.activeElement?.textContent === 'Skip to content'))
const outline = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle)
check('focus indicator visible', outline !== 'none', outline)

// 10. Reduced motion
const rm = await browser.newPage({ reducedMotion: 'reduce' })
await rm.goto(URL)
check('reduced motion disables wheel roll', (await rm.locator('.wheel-roll').first().evaluate((g) => getComputedStyle(g).animationName)) === 'none')

// 11. Placeholders are marked
const ph = await page.locator('[data-placeholder]').count()
check(`placeholders marked (${ph})`, ph > 0)

await browser.close()
const failed = results.filter((r) => !r.ok)
for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.detail && !r.ok ? `  — ${r.detail}` : r.detail ? `  (${r.detail})` : ''}`)
console.log(`\n${results.length - failed.length}/${results.length} passed`)
process.exit(failed.length ? 1 : 0)
