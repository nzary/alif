function mountMap(map) {
  const input = map.querySelector('input[type=search]')
  const reset = map.querySelector('.atlas-reset')
  const expand = map.querySelector('.atlas-expand')
  const empty = map.querySelector('.atlas-empty')
  const results = map.querySelector('.atlas-results')
  const filters = [...map.querySelectorAll('.atlas-facets button')]
  const sections = [...map.querySelectorAll('.atlas-section')]
  const normalize = s => s.toLowerCase().normalize('NFKD').replace(/\b(dat|eth|pra|tec|eva)[. -]?(\d)\b/g, '$1$2').replace(/[^a-z0-9]+/g, ' ').trim()
  const count = n => n + (n === 1 ? ' resource' : ' resources')
  const rows = [...map.querySelectorAll('.atlas-row')].map(el => {
    const title = el.closest('details').querySelector('summary .atlas-title').firstChild.textContent
    const group = el.closest('.atlas-group').querySelector('h3').textContent
    const label = el.querySelector('.atlas-name').firstChild.textContent
    const note = el.querySelector('.atlas-note')?.textContent
    const type = el.querySelector('.atlas-type').textContent
    return {el, text:normalize([label, note, type, el.dataset.search, group, title].join(' '))}
  })
  let category = 'all', saved = null

  function updateExpand() {
    const visible = sections.filter(s => !s.hidden)
    expand.hidden = visible.length === 0
    expand.textContent = visible.every(s => s.open) ? 'Collapse all' : 'Expand all'
  }

  function apply() {
    const query = normalize(input.value).split(' ').filter(Boolean)
    const active = category !== 'all' || query.length > 0
    if (active && !saved) saved = sections.map(s => s.open)
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.kind === category))
    let matches = 0
    for (const {el, text} of rows) {
      el.hidden = (category !== 'all' && el.dataset.kind !== category) || query.some(term => !text.includes(term))
      if (!el.hidden) matches++
    }
    for (const group of map.querySelectorAll('.atlas-group')) group.hidden = !group.querySelector('.atlas-row:not([hidden])')
    sections.forEach((section, i) => {
      const n = section.querySelectorAll('.atlas-row:not([hidden])').length
      section.hidden = !n
      if (active) section.open = !!n
      else if (saved) section.open = saved[i]
      section.querySelector('.atlas-count').textContent = count(n)
    })
    if (!active) saved = null
    results.textContent = active ? matches + ' of ' + count(rows.length) : count(rows.length)
    empty.hidden = matches !== 0
    reset.hidden = !active && !input.value
    updateExpand()
  }

  function clear() {
    category = 'all'
    input.value = ''
    apply()
  }
  input.addEventListener('input', apply)
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !reset.hidden) {
      e.preventDefault()
      clear()
    }
  })
  reset.addEventListener('click', () => { clear(); input.focus() })
  for (const button of filters) button.addEventListener('click', () => {
    category = button.dataset.kind
    apply()
  })
  for (const section of sections) section.addEventListener('toggle', updateExpand)
  expand.addEventListener('click', () => {
    const open = sections.some(s => !s.hidden && !s.open)
    for (const section of sections) if (!section.hidden) section.open = open
    updateExpand()
  })

  // Retain the original map's section links, even after filtering or closing a branch.
  function reveal(hash) {
    const el = document.getElementById(hash.slice(1))
    if (!el || !map.contains(el)) return
    const branch = el.closest('details')
    if (!branch) return
    if (branch.hidden) clear()
    branch.open = true
  }
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href]')
    if (link?.hash && link.origin === location.origin && link.pathname === location.pathname &&
        !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) reveal(link.hash)
  })
  window.addEventListener('hashchange', () => reveal(location.hash))
  map.querySelector('.atlas-find').hidden = false
  map.querySelector('.atlas-tools').hidden = false
  apply()
  reveal(location.hash)

  let beforePrint
  window.addEventListener('beforeprint', () => {
    beforePrint = [...map.querySelectorAll('details:not([open]):not([hidden])')]
    for (const section of beforePrint) section.open = true
  })
  window.addEventListener('afterprint', () => {
    for (const section of beforePrint || []) section.open = false
    beforePrint = null
  })
}
const directory = document.querySelector('.atlas-map')
if (directory) mountMap(directory)
