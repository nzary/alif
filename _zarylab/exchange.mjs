// The article text, level explorer, pilot and data files share one source.
// Keep the edition in the URL and data so integrators can pin their imports.
const license='https://creativecommons.org/licenses/by-sa/4.0/'
export function records(comps, root) {
 return comps.flatMap(c=>c.skills.map(skill=>{
  const [code,...words]=skill.title.split(' ')
  if(code.toLowerCase().replace('.', '-')!==skill.id) throw Error('Check skill identifier '+code)
  return {
   standard:'ALiF',edition:'2.0',language:'en',component_code:c.code.toUpperCase(),component:c.title,
   code,name:words.join(' '),definition:skill.definition,
   illustrative_L1_foundation:skill.levels[0],illustrative_L2_intermediate:skill.levels[1],illustrative_L3_advanced:skill.levels[2],
   source:root+c.path+'#'+skill.id,descriptor_source:'v1.0r1 illustrative guidance',
   attribution:'ALiF Standard v2.0, Zary Lab', license
  }
 }))
}
export function csv(rows) {
 const keys=Object.keys(rows[0])
 const field=s=>'"'+String(s).replaceAll('"','""')+'"'
 return '\uFEFF'+[keys,...rows.map(r=>keys.map(k=>r[k]))].map(row=>row.map(field).join(',')).join('\r\n')+'\r\n'
}
