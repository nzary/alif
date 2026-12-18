export const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const saq='https://alifsaq.zarylab.net/'
const link=(name,url)=>`<a class="line-link" href="${esc(url)}">${esc(name)} <span aria-hidden="true">→</span></a>`
const brand=`<a class="brand" href="https://zarylab.net/"><img src="/assets/mark.svg" width="34" height="34" alt="">Zary Lab</a>`
export function layout(doc,body,root){
 const start=doc.path==='/'
 const title=esc(doc.title)+(start?' · Zary Lab':' · ALiF · Zary Lab')
 return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${esc(doc.summary)}">
<meta name="theme-color" content="#112f2e"><link rel="icon" href="/assets/mark.svg">
<link rel="canonical" href="${root+doc.path}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${esc(doc.summary)}"><meta property="og:url" content="${root+doc.path}">
<script src="/assets/theme.js"></script>
<link rel="preload" href="/assets/news-regular.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="/assets/style.css"><link rel="stylesheet" href="/assets/reader.css">
${doc.path==='/pilot/'?'<link rel="stylesheet" href="/assets/pilot.css"><script src="/assets/pilot.js" defer></script>':''}
${start?'<link rel="stylesheet" href="/assets/map.css"><script src="/assets/explore.js" defer></script><script src="/assets/map.js" type="module"></script>':''}
</head><body id="top"><a class="skip" href="#main-content">Skip to content</a>
<header class="mast"><div class="wrap mast-row">${brand}<a class="edition" href="/">ALiF Standard</a>
<nav aria-label="Main"><a href="/#adoption">Adopt ALiF</a><a href="/#competencies">Competencies</a><a href="/#entry-points">By role</a><a href="/#layers">Ecosystem map</a></nav>
<button class="theme js" type="button" aria-label="Switch to dark mode" title="Switch theme"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 14.1A9.3 9.3 0 0 1 9.9 3a9.25 9.25 0 1 0 11.1 11.1Z"/></svg></button>
<a class="author" href="https://nabilzary.com/">Nabil Zary <span>↗</span></a>
</div></header><main id="main-content">${body}</main>
<footer><div class="wrap"><div>${brand}<p>ALiF Standard v2.0 · AI literacy for professional practice</p></div>
<nav aria-label="Explore further"><a href="/standard/">The Standard</a><a href="/pilot/">Run a pilot</a><a href="/adoption/exchange/">Data files</a><a href="/#layers">Ecosystem map</a><a href="${saq}">Self-assessment ↗</a><a href="#top">Back to top ↑</a></nav></div></footer></body></html>`
}
const roles=[
 ['Institutional lead','What would adoption require?','Define who is covered, how practice is protected and what evidence supports a claim.',['Pilot guide','adoption/pilot-guide'],['Charter','adoption/adoption-charter-template'],['Evidence checklist','adoption/evidence-checklist']],
 ['Educator or supervisor','How can I protect independent judgment?','Rehearse a task with and without AI, then compare how people reached their decisions.',['Practice cases','programs/practice-cases'],['Learning conditions','adoption/learning-conditions-template'],['Run a pilot','pilot']],
 ['Researcher','Which claims can I test?','Trace the construct to the studies behind it.',['Standard','standard'],['Concept paper','companions/concept-paper'],['Research pipeline','research']],
 ['Training manager','What should we teach first?','Choose a starting level and match practice to the people using AI.',['Implementation pathway','companions/implementation-pathway-model'],['Compare measures','governance/instrument-registry-template'],['Evidence checklist','adoption/evidence-checklist']],
 ['Platform developer','How do I use ALiF in my system?','Import the codes and descriptors. Keep local examples connected to the source edition.',['CSV and JSON','adoption/exchange'],['Framework mappings','adoption/framework-concordance-tables'],['Adaptation rules','governance/architecture-document']],
 ['Instrument developer','What does my instrument measure?','Check the construct, method and endorsement tier separately.',['Architecture','governance/architecture-document'],['Registry template','governance/instrument-registry-template'],['Endorsement tiers','governance/endorsement-tiers']],
 ['Policy maker','What belongs in a mandate?','Examine requirements, capacity and alignment with other frameworks.',['Government playbook','adoption/government-adoption-playbook'],['Adoption register','adoption/adoption-register'],['Governance','adoption/governance-advisory-council']]
]
const palette=['#a3dfb6','#96d5de','#e2c4ec','#ffcb90','#f1e397']
function rosette(comps){
 const labels=['Technical understanding','Critical evaluation','Practical application','Ethical considerations','Data literacy']
 const petals=comps.map(({code,title},i)=>{
  const angle=i*72
  const r=Math.PI*angle/180
  const x=260+173*Math.sin(r),y=226-173*Math.cos(r)
  return `<a href="#competencies" data-petal="${code}" aria-label="Explore ${title}"><g transform="rotate(${angle} 260 226)" fill="none" stroke="${palette[i]}">
  <path class="petal" d="M260 226Q116 151 260 65Q404 151 260 226Z" fill="${palette[i]}" fill-opacity=".045"/>
  ${Array.from({length:11},(_,j)=>`<ellipse cx="260" cy="149" rx="${49-j*1.7}" ry="${90-j*1.25}" transform="rotate(${(j-5)*3.5} 260 217)" stroke-width="${j===5?1.55:.9}" opacity="${.38+(.11*(j%4))}"/>`).join('')}
  <path d="M260 57V193" stroke-dasharray="2 4" opacity=".58"/>
  <circle cx="260" cy="57" r="3.5" stroke="none" fill="${palette[i]}"/></g>
  <g fill="${palette[i]}"><rect x="${x-27}" y="${y-17}" width="54" height="32" rx="12" fill="#112f2e"/>
  <text x="${x}" y="${y+4}" text-anchor="middle">${code.toUpperCase()}</text></g><title>${labels[i]}</title></a>`
 }).join('')
 return `<div class="figure"><svg class="wheel" viewBox="46 18 428 408" role="group" aria-label="Select a component of the framework">
 <g fill="none" stroke="#d2eedc"><circle cx="260" cy="226" r="125" opacity=".24" stroke-dasharray="1 5"/><circle cx="260" cy="226" r="182" opacity=".13"/>
 ${Array.from({length:120},(_,j)=>`<path d="M260 34v${j%6?4:9}" transform="rotate(${j*3} 260 226)" stroke-opacity="${j%6?.21:.56}"/>`).join('')}</g>
 ${petals}<circle cx="260" cy="226" r="36" fill="#112f2e" stroke="#c6e2d1"/><text class="centre" x="260" y="235" text-anchor="middle" fill="#faf9f5">ALiF</text></svg>
 <div class="wheel-caption" aria-hidden="true">Select a component to explore</div></div>`
}
export function home(comps,map){
 return `<section class="hero"><div class="wrap opening">
 <div><div class="eyebrow">The ALiF Standard <span>·</span> v2.0</div>
 <h1>A global standard<br>for <em>AI literacy</em></h1>
 <p>ALiF defines the skills people need to use AI with sound judgment. It asks institutions to show how they provide supervision, feedback and time to practice as work changes.</p>
 <div class="actions"><a class="primary" href="/pilot/">Run a pilot <span aria-hidden="true">→</span></a>${link('Read the Standard','/standard/')}</div>
 </div>${rosette(comps)}</div></section>
 <div class="release"><div class="wrap"><span><strong>Current edition</strong> v2.0 · Stable</span><span>Six broader definitions and four new requirements. ${link('See what changed','/standard/v2/')}</span></div></div>
 <section class="wrap adoption block" id="adoption" aria-labelledby="adopt-title">
 <div class="adopt-intro"><div class="eyebrow">Adopt ALiF</div>
 <h2 id="adopt-title">When AI takes over a task, where do people learn?</h2>
 <p>Take a tutor who uses AI to draft feedback. Can they still spot a mistake on their own? Does their course team set aside time to practice and get feedback from a supervisor?</p>
 <p>Start with one task. Record what people can do, what their institution promised and what actually happened.</p>
 ${link('Explore three practice cases','/programs/practice-cases/')}</div>
 <div><div class="eyebrow">Institutional toolkit</div><ol class="kit">
 ${[
 ['Plan a pilot','Choose a task, a team and a baseline.','pilot-guide'],
 ['Record a commitment','Agree on scope, decision rights and resources.','adoption-charter-template'],
 ['Protect learning time','Compare the support promised with what people received.','learning-conditions-template'],
 ['Review the evidence','Check which requirements apply to your claim.','evidence-checklist']
 ].map(([name,desc,path],i)=>`<li><a href="/adoption/${path}/"><span aria-hidden="true">0${i+1}</span><div><h3>${name}</h3><p>${desc}</p></div><span aria-hidden="true">→</span></a></li>`).join('')}
 </ol></div></section>
 <section class="international" aria-labelledby="use-title"><div class="wrap"><div><div class="eyebrow">Across borders</div><h2 id="use-title">Use ALiF in your setting</h2></div>
 <div class="localize"><p>Developed in health care and higher education, ALiF uses the same skill codes across roles. Compare them with local expectations, adapt examples for your language or import the data into a learning platform.</p>
 <nav aria-label="International adoption">${link('Compare frameworks','/adoption/framework-concordance-tables/')}${link('Adapt a task','/companions/arabic-localisation-protocol/')}${link('Get CSV and JSON','/adoption/exchange/')}</nav></div></div></section>
 <section id="competencies" class="wrap explorer block"><div class="section-top"><div><div class="eyebrow">Five components · Sixteen sub-competencies · Three levels</div><h2>What can people do with AI?</h2></div>${link('All level descriptors','/standard/components/')}</div>
 <p class="dek">Choose a component and a skill. Compare what it looks like at each level of practice.</p>
 <div class="selectors" aria-label="Choose a component">${comps.map(c=>`<a href="${c.path}" data-comp="${c.code}"><small>${c.code.toUpperCase()}</small>${c.title}</a>`).join('')}</div>
 <div class="studio js"><div class="choices"><p id="comp-info"></p><div id="skills" aria-label="Sub-competencies"></div></div>
 <div class="reading"><div id="skill-name"></div>
 <div class="levels" aria-label="Choose a level">${['Foundation','Intermediate','Advanced'].map((l,i)=>`<button type="button" data-lvl="${i}">${l}</button>`).join('')}</div>
 <div id="descriptor" aria-live="polite" aria-atomic="true"></div><div class="read-links"><a class="line-link" id="source-link">Compare all levels →</a><button class="quiet copy-link" type="button">Copy this view</button></div>
 </div></div><div class="saq"><div><h3>How do you see your own practice?</h3><p>Use the separate ALiF self-assessment for reflection. It measures perceived ability and does not certify performance.</p></div>${link('Open self-assessment',saq)}</div>
 <script type="application/json" id="skills-data">${JSON.stringify(comps).replace(/</g,'\\u003c')}</script></section>
 <section id="entry-points" class="paths"><div class="wrap block"><div class="eyebrow">Find your starting point</div><h2>What brings you here?</h2>
 <div class="routes">${roles.map(([role,q,desc,...hrefs],i)=>`<details name="roles"${i===0?' open':''}><summary><span>${role}</span><strong>${q}</strong></summary><div><p>${desc}</p><ol>${hrefs.map(([t,p])=>`<li>${link(t,'/'+p+'/')}</li>`).join('')}</ol></div></details>`).join('')}</div></div></section>
 ${map}`
}
