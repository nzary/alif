import {load} from 'cheerio'

const esc = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const link = item => `<a href="${esc(item.url)}">${esc(item.title)}</a>`
const divider = '<span aria-hidden="true">/</span>'

// Keep links to renamed sections from both Jekyll and the earlier Zary Lab edition.
const previousAnchors = {
  '/standard/conformance/': ['additional-requirements-in-alif-2-0', 'proposed-for-alif-2-0', 'proposed-for-alif-20'],
  '/standard/data-literacy-first/': ['the-requirement', 'the-proposed-requirement']
}

function editionNote(doc) {
  if (!doc.v2_note) return ''
  return `<aside class="rd-note" aria-label="ALiF Standard v2.0">
    <strong>ALiF Standard v2.0</strong>
    <p>${esc(doc.v2_note)}</p>
    <a href="/standard/v2/">See what changed in 2.0 →</a>
  </aside>`
}

function formatBody(doc) {
  const $ = load(doc.body, {}, false)
  const [heading, ...anchors] = previousAnchors[doc.path] || []
  for (const id of anchors) {
    $('#'+heading).prepend(`<span class="rd-anchor" id="${id}" aria-hidden="true"></span>`)
  }
  const skills = []
  $('.subcomp').each((_, el) => {
    const part = $(el)
    const id = part.attr('id')
    const title = part.find('h3').first().text()
    skills.push({id,title})
    // Preserve table semantics when descriptors stack on a narrow screen.
    part.find('table').attr('role','table')
    part.find('thead, tbody').attr('role','rowgroup')
    part.find('tr').attr('role','row')
    const levels = part.find('th').attr('role','columnheader')
    part.find('td').attr('role','cell').each((index, td) => {
      $(td).prepend($('<span class="rd-level" aria-hidden="true"></span>').attr('data-level',levels.eq(index).text()))
    })
    part.append(`<a class="rd-explore" href="/?skill=${encodeURIComponent(id)}&amp;level=1#competencies">Explore ${esc(title.split(' ')[0])} by level →</a>`)
  })
  const sections = [...doc.outline, ...skills, {id:'rd-related', title:'Related reading'}]
  const outline = sections.map(s=>`<li>${link({url:'#'+s.id, title:s.title})}</li>`).join('')
  return {body: $.html(), outline}
}

function resourceActions(doc) {
 const labels={
  '/adoption/adoption-charter-template/':'Copy charter',
  '/adoption/learning-conditions-template/':'Copy blank statement',
  '/governance/instrument-registry-template/':'Copy registry fields',
  '/adoption/evidence-checklist/':'Copy checklist'
 }
 const label=labels[doc.path]
 if(!label) return ''
 return `<div class="rd-actions js" aria-label="Use this resource" role="group">
   <button type="button" id="copy-resource">${label}</button>
   <button type="button" id="print-resource">Print page</button>
   <span role="status"></span>
 </div><script src="/assets/templates.js" defer></script>`
}
export function detail(doc) {
  const {body, outline} = formatBody(doc)
  const facts = [
    ['Status',doc.status_label],
    ['Version',doc.version],
    ['Audience',doc.audience],
    ['Source updated',doc.updated]
  ].filter(([,value])=>value).map(([term,value])=>`<div><dt>${term}</dt><dd>${esc(value)}</dd></div>`).join('')
  const reflection = doc.path === '/instruments/alif-saq/' ? `
    <aside class="rd-note" aria-label="Self-assessment tool">
      <strong>Reflect on your own practice</strong>
      <p>The separate Zary Lab self-assessment explores perceived ability. It does not certify performance.</p>
      <a href="https://alifsaq.zarylab.net/">Open the self-assessment ↗</a>
    </aside>` : ''
  return `<article class="rd">
    <header class="rd-head">
      <div class="wrap">
        <nav class="rd-trail" aria-label="Breadcrumb">
          <a href="/#layers">Ecosystem map</a>
          ${doc.parent ? divider+link(doc.parent) : ''}
          ${divider}<span aria-current="page">${esc(doc.title)}</span>
        </nav>
        <div class="rd-intro">
          <div>
            <div class="eyebrow">${esc(doc.layer_label)}</div>
            <h1>${esc(doc.title)}</h1>
            <p>${esc(doc.summary)}</p>
          </div>
          <dl class="rd-facts">${facts}</dl>
        </div>
      </div>
    </header>
    <div class="wrap rd-grid">
      <nav class="rd-contents" aria-label="On this page">
        <div class="eyebrow">On this page</div>
        <ol>${outline}</ol>
      </nav>
      <div class="rd-body">
        ${resourceActions(doc)}
        ${editionNote(doc)}
        ${body}
        ${reflection}
        <section class="rd-related" aria-labelledby="rd-related">
          <h2 id="rd-related">Related reading</h2>
          <ul>${doc.related.map(item=>`<li>${link(item)}</li>`).join('')}</ul>
          <a href="/#layers">Return to the ecosystem map ↑</a>
        </section>
      </div>
    </div>
  </article>`
}
