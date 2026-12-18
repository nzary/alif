import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { load } from 'cheerio'
import assert from 'node:assert/strict'

process.chdir(dirname(fileURLToPath(import.meta.url)))
const origin = 'https://alifstandard.zarylab.net'
const read = path => readFileSync(path, 'utf8')
const attrs = (nodes, attr) => nodes.toArray().map(el => el.attribs[attr])
const documents = new Map()
const assets = new Set()
const errors = []
let checked = 0

for (const name of readdirSync('dist', { recursive: true })) {
  const file = join('dist', name)
  if (!statSync(file).isFile()) continue
  const path = '/' + relative('dist', file).replaceAll('\\','/')
  if (!name.endsWith('.html')) {
    assets.add(path)
    continue
  }
  const route = path.replace(/\/index\.html$/, '/')
  const html = read(file)
  const $ = load(html)
  const idList = attrs($('[id]'), 'id')
  const ids = new Set(idList)
  documents.set(route, { $, ids })
  if (ids.size !== idList.length || idList.some(id => !id || /\s/.test(id))) errors.push(route + ' has duplicate or invalid IDs')
  if ($('main h1').length !== 1 || !$('title').text().trim() || !$('meta[name="description"]').attr('content')) errors.push(route + ' missing page metadata or unique heading')
  if ($('link[rel=canonical]').length !== 1 || $('link[rel=canonical]').attr('href') !== origin + route) errors.push(route + ' wrong canonical URL')
  if (!$('link[rel=stylesheet][href="/assets/style.css"]').length) errors.push(route + ' missing base CSS')
  if (/(?:\{\{|\{%|\b(?:TODO|FIXME|relative_url|MBRU)\b|Dubai Health|Institute of Learning|Mohammed Bin Rashid|alif\.university|ecosystem\.alif\.nexus)/i.test(html) || /\bundefined\b/.test(html)) errors.push(route + ' contains a template fragment, institution or former domain')
  if ($('[download]').length && route!=='/adoption/exchange/') errors.push(route + ' has unexpected downloads')
  if ($('form,script:not([src]):not([type="application/json"])').length) errors.push(route + ' check for unreleased downloads, forms or inline scripts')
  for (const id of attrs($('[aria-labelledby]'), 'aria-labelledby').concat(attrs($('[aria-controls]'), 'aria-controls'))) {
    for (const part of id.split(/\s+/)) if (!ids.has(part)) errors.push(route + ' refers to missing ID ' + part)
  }
}

function verifyURL(from, value) {
  const url = new URL(value, origin + from)
  if (!value || url.protocol !== 'https:') errors.push(from + ' invalid or insecure URL ' + value)
  if (url.origin !== origin) return
  checked++
  const path = decodeURIComponent(url.pathname)
  if (assets.has(path)) return
  const doc = documents.get(path)
  if (!doc || (url.hash && !doc.ids.has(decodeURIComponent(url.hash.slice(1))))) errors.push(from + ' broken link ' + value)
}
for (const [route, { $ }] of documents) {
  for (const attr of ['href', 'src']) for (const url of attrs($('[' + attr + ']'), attr)) verifyURL(route, url)
}
for (const path of assets) {
  if (/\.(pdf|docx?|pptx?|zip)$/i.test(path)) errors.push('Unexpected download ' + path)
  if (!path.endsWith('.css')) continue
  for (const [,url] of read('dist' + path).matchAll(/url\(\s*['"]?([^'")\s]+)['"]?\s*\)/g)) if (!url.startsWith('data:')) verifyURL(path, url)
}
assert.equal(errors.length, 0, errors.join('\n'))
assert.equal(documents.size, 58)
assert.ok(documents.has('/404.html'))
const published = [...documents.keys()].filter(p => p !== '/404.html')
const xml = load(read('dist/sitemap.xml'), { xml: true })
assert.deepEqual(xml('loc').toArray().map(node => xml(node).text()).sort(), published.map(p => origin + p).sort())

const home = documents.get('/').$
assert.deepEqual(attrs(home('.atlas-row > a'), 'href').sort(), published.filter(p => p !== '/').sort())
assert.equal(home('.atlas-section').length, 7)
// Public fragments from the two previous landing pages should survive redirects.
for (const id of ['layers','layer-1','layer-2','layer-3','layer-4','governance','old-theory','pipeline','entry-points','legend-section','changelog-body']) {
  assert.ok(documents.get('/').ids.has(id), 'Missing map section #' + id)
}
assert.equal(home('#entry-points details').length, 7)
assert.match(home('.hero h1').text(),/A global standard\s*for AI literacy/)
assert.equal(home('.hero .primary').attr('href'),'/pilot/')
assert.deepEqual(attrs(home('#adoption .kit a'),'href'), ['pilot-guide','adoption-charter-template','learning-conditions-template','evidence-checklist'].map(p=>'/adoption/'+p+'/'))
const exchange=documents.get('/adoption/exchange/').$
const sources=['/data/v2.0/competencies.csv','/data/v2.0/competencies.json']
assert.deepEqual(attrs(exchange('[download]'),'href'),sources)
assert.deepEqual([...assets].filter(p=>p.startsWith('/data/')).sort(),sources)
const recordPage=documents.get('/pilot/').$
assert.ok(recordPage('script[src="/assets/pilot.js"][defer]').length)
assert.equal(recordPage('input[type="file"]').attr('accept'),'.json,application/json')
const pilotData=JSON.parse(recordPage('#pilot-skills').text()).skills
assert.equal(pilotData.length,16)
const data=JSON.parse(read('dist'+sources[1]))
assert.equal(data.length,16)
const asLine=row=>row.map(v=>'"'+v.replaceAll('"','""')+'"').join(',')
const expected=[asLine(Object.keys(data[0])),...data.map(r=>asLine(Object.values(r)))]
assert.equal(read('dist'+sources[0]),'\uFEFF'+expected.join('\r\n')+'\r\n')
assert.match(home('.hero .eyebrow').text(), /v2\.0/)
assert.match(home('.release').text(), /Current edition\s+v2\.0 · Stable/)
assert.equal(home('.release a').attr('href'), '/standard/v2/')
assert.equal(documents.get('/standard/v2/').$('main h1').text(), 'ALiF Standard v2.0')
assert.ok(!documents.has('/consultation/'))
const redirects = read('dist/_redirects').trim().split('\n')
for (const oldPath of ['/consultation', '/consultation/', '/consultation/index.html']) {
  assert.ok(redirects.includes(oldPath + ' /standard/v2/ 302'), 'Missing redirect for ' + oldPath)
}
for (const fragment of [
  '/standard/conformance/#proposed-for-alif-2-0', '/standard/conformance/#proposed-for-alif-20',
  '/standard/data-literacy-first/#the-proposed-requirement'
]) verifyURL('/', fragment)
for (const [route, { $ }] of documents) {
  assert.match($('footer p').text(), /ALiF Standard v2\.0/, route)
  const text = [$('body').text(), $('title').text(), $('meta[name="description"]').attr('content')].join(' ')
  assert.doesNotMatch(text, /public consultation|consultation schedule|2 November 2026 to 1 January 2027/i, route)
  const stale = text.match(/ALiF (?:Standard )?v?2\.0 (?:is a proposal|\(proposed\)|proposal|draft)|proposed (?:for |in )?ALiF (?:Standard )?v?2\.0|current (?:standard )?(?:remains )?\(?v1\.0r1/i)
  if (stale) errors.push(route + ' contains an obsolete release label: ' + stale[0])
  if (!route.startsWith('/standard/')) continue
  assert.equal($('.rd-facts dd').eq(0).text(), 'Stable', route)
  assert.match($('.rd-facts dd').eq(1).text(), /ALiF Standard v2\.0/, route)
  assert.equal(home(`.atlas-row > a[href="${route}"]`).parent().attr('data-kind'), 'core', route)
}
assert.equal(home('[data-lvl]').length, 3)
const components = JSON.parse(home('#skills-data').text())
const codes = ['tec','eva','pra','eth','dat']
assert.deepEqual(components.map(c => c.code), codes)
assert.deepEqual(attrs(home('[data-comp]'), 'data-comp'), codes)
assert.deepEqual(attrs(home('[data-petal]'), 'data-petal'), codes)
const skillIds = new Set()
let levels = 0
for (const { code, path, skills } of components) {
  assert.equal(path, '/standard/components/' + code + '/')
  const source = load(read('..' + path.slice(0,-1) + '.md'), {}, false)
  const doc = documents.get(path).$
  assert.equal(skills.length, source('.subcomp').length)
  for (const { id, title, definition, levels: descriptions } of skills) {
    assert.match(id, new RegExp('^' + code + '-[0-9]+$'))
    skillIds.add(id)
    const [key,...words]=title.split(' ')
    const row=data.find(r=>r.code===key)
    assert.ok(row,key)
    assert.deepEqual(pilotData.find(r=>r.code===key),{code:key,title:words.join(' '),levels:descriptions})
    assert.equal(row.edition,'2.0')
    assert.equal(row.component_code,code.toUpperCase())
    assert.equal(row.name,words.join(' '))
    assert.equal(row.definition,definition)
    assert.equal(row.source,origin+path+'#'+id)
    assert.equal(row.license,'https://creativecommons.org/licenses/by-sa/4.0/')
    assert.deepEqual([row.illustrative_L1_foundation,row.illustrative_L2_intermediate,row.illustrative_L3_advanced],descriptions)
    verifyURL('/', path + '#' + id)
    assert.equal(doc('#' + id + ' .rd-explore').attr('href'), '/?skill=' + id + '&level=1#competencies')
    assert.equal(descriptions.length, 3)
    for (const $ of [source, doc]) {
      const section = $('.subcomp#' + id)
      assert.equal(title, section.find('h3').first().text())
      assert.equal(definition, section.find('p').first().text())
      assert.deepEqual(descriptions, section.find('tbody td').toArray().map(cell => $(cell).text()))
    }
    assert.ok(descriptions.every(s => s.trim()))
    levels += descriptions.length
  }
}
assert.equal(errors.length, 0, errors.join('\n'))
assert.equal(skillIds.size, 16)
assert.equal(levels, 48)
console.log('Verified ' + documents.size + ' pages including 404, ' + (published.length - 1) + ' directory entries, 16 skills, 48 source descriptors and ' + checked + ' internal references.')
