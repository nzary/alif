// Use the published headings and level descriptions in the worksheet’s reading guides.
function worksheetSkills(comps) {
 const byCode = new Map(comps.map(c => [c.code.toUpperCase(), c]))
 const groups = {}
 const skills = []
 for (const key of ['TEC', 'DAT', 'EVA', 'ETH', 'PRA']) {
  const group = byCode.get(key)
  groups[key] = group.title
  for (const skill of group.skills) {
   const [code, ...name] = skill.title.split(' ')
   skills.push({code, title:name.join(' '), levels:skill.levels})
  }
 }
 return JSON.stringify({groups, skills}).replaceAll('<','\\u003c')
}

function folds() {
 const paths = Array.from({length:36}, (_,i) => {
  const color = ['#9de9be','#f3cf96','#b7dbed'][Math.floor(i/12)]
  const xy = (x,y) => x.toFixed(2)+' '+y.toFixed(2)
  const d = `M${xy(12+i*1.05,121-i*2.5)} C${xy(112-i,-91+i*7.8)} ${xy(152+i*1.4,238-i*5.5)} ${xy(204+i*.3,75+i*.28)} S${xy(320+i*.8,6+i*7.1)} ${xy(376-i*1.2,114-i*1.95)}`
  return `<path d="${d}" stroke="${color}"/>`
 })
 return `<svg class="folds" viewBox="0 0 395 164" fill="none" stroke-width=".94" stroke-opacity=".69" aria-hidden="true">${paths.join('')}</svg>`
}

export function pilot(comps) {
 return `<div id="pilot">
<div class="banner"><div class="intro wrap">
 <div><div class="eyebrow">ALiF Standard v2.0 · Adoption worksheet</div>
 <h1>Pilot record</h1><p>Choose one task for your team. Map the skills it needs and decide what evidence would justify a change in practice.</p></div>
 ${folds()}
</div></div>
<div id="pilot-tools"><div class="wrap">
 <nav aria-label="Pilot resources"><a href="/adoption/pilot-guide/">Pilot guide</a><a href="/adoption/evidence-checklist/">Evidence checklist</a></nav>
 <div class="pilot-actions js" role="group" aria-label="Record actions">
  <input type="file" id="source" accept=".json,application/json" hidden aria-label="Choose a pilot record">
  <button id="open"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18V5h6l3 3h8v4M3 19l3-7h16l-3 7Z"/></svg>Open JSON</button>
  <button id="print"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8V3h12v5M6 17H3V8h18v9h-3m-12-3h12v7H6zM17 11h1"/></svg>Print</button>
  <button class="btn" id="save"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>Save JSON</button>
 </div>
</div></div>
<noscript><p class="wrap fallback">Enable JavaScript to edit, save or print a record. You can also use the pilot guide and evidence checklist above.</p></noscript>
<div class="record js"><div class="wrap">
 <div class="badge"><strong id="mode"></strong><span role="status" id="status"></span></div>
 <div class="start"><button id="blank">Start blank</button><button id="example">Restore example</button></div>
</div></div>
<div class="wrap worksheet js">
 <aside><nav aria-label="Worksheet sections"><ol id="steps"></ol></nav>
  <div class="privacy">
   <strong><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>Private worksheet</strong>
   <p>Use roles and evidence references only. Leave out names, personal data and student work.</p>
   <p>Your entries stay in this tab. Save a JSON file to keep edits and reopen it here to continue. Printing includes all five sections.</p>
  </div>
 </aside>
 <div id="content" tabindex="-1"></div>
</div>
<div class="pilot-note"><div class="wrap"><span>For planning only. This record grants no certification or conformance status.</span><a href="/standard/">ALiF Standard v2.0 →</a></div></div>
<dialog class="dialogue" id="confirm" aria-labelledby="confirm-title"><h2 id="confirm-title">Replace this record?</h2><p>This will remove your edits from the page. Check your saved copy or cancel to save one first.</p><div class="foot"><button class="textbtn" id="cancel" autofocus>Cancel</button><button class="btn" id="replace">Replace record</button></div></dialog>
<script type="application/json" id="pilot-skills">${worksheetSkills(comps)}</script>
</div>`
}
