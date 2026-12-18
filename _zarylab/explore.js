(() => {
 const byId = id => document.getElementById(id)
 const data = JSON.parse(byId('skills-data').textContent)
 const choices = [...document.querySelectorAll('[data-comp]')]
 const levels = [...document.querySelectorAll('[data-lvl]')]
 const copy = document.querySelector('.copy-link')
 const caption = document.querySelector('.wheel-caption')
 const prompt = caption.textContent
 let component, skill, level, timer
 const toggle = (button, selected) => button.setAttribute('aria-pressed',String(selected))
 function locationForView() {
   const url = new URL(location.href)
   url.searchParams.set('skill',skill.id)
   url.searchParams.set('level',level + 1)
   url.hash = 'competencies'
   return url
 }
 function read(update) {
   for(const btn of byId('skills').children) toggle(btn, btn.dataset.skill === skill.id)
   levels.forEach((btn,i) => toggle(btn, i===level))
   byId('skill-name').textContent = skill.title
   byId('descriptor').textContent = skill.levels[level]
   byId('source-link').href = component.path + '#' + skill.id
   copy.textContent = 'Copy this view'
   if(update) history.replaceState(null,'',locationForView())
 }
 function choose(next,selected=next.skills[0],update=true) {
   component = next
   skill = selected
   choices.forEach(a => {
     if(a.dataset.comp === next.code) a.setAttribute('aria-current','true')
     else a.removeAttribute('aria-current')
   })
   byId('comp-info').textContent = component.summary
   byId('skills').replaceChildren(...component.skills.map(s => {
     const b = document.createElement('button')
     b.type = 'button'
     b.dataset.skill = s.id
     b.textContent = s.title
     b.addEventListener('click', () => {skill = s; read(true)})
     return b
   }))
   read(update)
 }
 function restore() {
   const q = new URLSearchParams(location.search)
   const selected = q.get('skill')
   const next = data.find(c => c.skills.some(s => s.id === selected)) || data[0]
   level = ['1','2','3'].includes(q.get('level')) ? Number(q.get('level'))-1 : 0
   choose(next,next.skills.find(s => s.id === selected),false)
 }
 choices.forEach((a,i) => {
   a.addEventListener('click',event => {
     if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
     event.preventDefault()
     choose(data[i])
   })
 })
 document.querySelectorAll('[data-petal]').forEach((a,i) => {
   const show = () => { caption.textContent = data[i].title }
   const reset = () => { caption.textContent = prompt }
   a.addEventListener('pointerenter',show)
   a.addEventListener('focus',show)
   a.addEventListener('pointerleave',reset)
   a.addEventListener('blur',reset)
   a.addEventListener('click',event => {
     event.preventDefault()
     choose(data[i])
     choices[i].focus({preventScroll:true})
     byId('competencies').scrollIntoView()
   })
 })
 levels.forEach((btn,i) => btn.addEventListener('click', () => {level = i;read(true)}))
 copy.setAttribute('aria-live','polite')
 copy.addEventListener('click',async () => {
   const url = locationForView()
   url.search = new URLSearchParams({skill:skill.id,level:level+1}).toString()
   try {
     await navigator.clipboard.writeText(url.href)
     copy.textContent = 'Link copied'
     clearTimeout(timer)
     timer = setTimeout(() => {copy.textContent = 'Copy this view'},2600)
   } catch {window.prompt('Copy this link',url.href)}
 })
 window.addEventListener('popstate',restore)
 restore()
})()
