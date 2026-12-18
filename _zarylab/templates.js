// Produce plain text from the same published prompts that appear on the page.
(() => {
 const actions=document.querySelector('.rd-actions')
 const status=actions.querySelector('[role="status"]')
 const body=document.querySelector('.rd-body')
 const fieldsOnly=location.pathname==='/governance/instrument-registry-template/'
 function text(){
  const lines=[document.querySelector('.rd-intro h1').textContent,'ALiF Standard v2.0']
  let inRegistry=false
  for(const child of body.children){
   if(child.id==='what-a-registry-entry-records')inRegistry=true
   if(fieldsOnly&&!inRegistry)continue
   if(child.id==='example-from-a-writing-course'||child.matches('.rd-related'))break
   if(child.matches('.table-wrap')){
    for(const row of child.querySelectorAll('tbody tr')){
     lines.push([...row.cells].map(c=>c.textContent.trim()).join('\n'))
    }
    if(fieldsOnly)break
   }else if(!fieldsOnly&&child.matches('p,h2,h3')){
    lines.push(child.textContent.trim())
   }else if(!fieldsOnly&&child.matches('ul,ol')){
    for(const item of child.children)lines.push('– '+item.textContent.trim())
   }
  }
  lines.push('Adapted from ALiF Standard v2.0, Zary Lab\n'+document.querySelector('link[rel="canonical"]').href)
  return lines.join('\n\n')
 }
 document.getElementById('print-resource').onclick=()=>window.print()
 document.getElementById('copy-resource').onclick=async()=>{
  const value=text()
  try{
   await navigator.clipboard.writeText(value)
   status.textContent='Copied to clipboard.'
  }catch{
   let box=actions.querySelector('textarea')
   if(!box){
    box=document.createElement('textarea')
    box.readOnly=true
    box.rows=6
    box.setAttribute('aria-label','Text to copy')
    actions.append(box)
   }
   box.value=value
   box.focus()
   box.select()
   status.textContent='Copy the selected text.'
  }
 }
})()
