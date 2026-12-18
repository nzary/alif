import {readFileSync,writeFileSync,cpSync,mkdirSync,readdirSync,rmSync} from 'node:fs'
import {join,dirname,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {parse} from 'yaml'
import MarkdownIt from 'markdown-it'
import {load} from 'cheerio'
import {renderMap} from './map.mjs'
import {detail} from './reader.mjs'
import {home, layout, esc} from './page.mjs'

process.chdir(dirname(fileURLToPath(import.meta.url)))
const md=new MarkdownIt({html:true})
const src=resolve('..'), out=resolve('dist')
const root='https://alifstandard.zarylab.net'
const sections=['standard','adoption','companions','consultation','governance','instruments','programs','research','theory']
const pages=[]
function collect(dir){
 for(const file of readdirSync(join(src,dir),{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
  const p=dir+'/'+file.name
  if(file.isDirectory())collect(p)
  if(!file.name.endsWith('.md'))continue
  const data=readFileSync(join(src,p),'utf8').replace(/\r\n/g,'\n')
  const [,meta,raw]=data.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  const doc=parse(meta)
  doc.path='/'+p.replace(/(?:\/index)?\.md$/,'')+'/'
  let body=raw.replace(/\{\{\s*['"]([^'"]+)['"]\s*\|\s*relative_url\s*\}\}/g,'$1')
  if(doc.path==='/consultation/'){
   doc.summary='The proposed revision concerns both individual AI literacy and the conditions people need to learn.'
   doc.status_label='Consultation schedule'
   doc.version='2 November 2026 to 1 January 2027'
   body=body.replace(/## Is it safe[\s\S]+?(?=## What happens next)/,'## Consultation materials\n\nThe published timetable lists 2 November 2026 to 1 January 2027. This edition describes the proposal. It does not collect responses or provide a submission form.\n\n').replace('will be published with','are planned for publication with').replace('will then be open','would then be open')
  }
  body=body.replace('and open for comment in the','and described in the')
  if(doc.path==='/standard/v2/')doc.summary='A proposed revision of the AI Literacy Framework. The current standard remains v1.0r1.'
  const $=load(md.render(body),{},false)
  $('h2,h3').each((i,h)=>{if(!$(h).attr('id'))$(h).attr('id',$(h).text().trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')||'section-'+i)})
  $('table').each((i,t)=>{
   if(!$(t).parent().hasClass('table-wrap'))$(t).wrap('<div class="table-wrap"></div>')
   const name=$(t).find('caption').text()||doc.title+' table '+(i+1)
   $(t).parent().attr({'tabindex':'0',role:'region','aria-label':name})
  })
  doc.outline=$('h2').toArray().map(e=>({id:$(e).attr('id'),title:$(e).text()}))
  doc.body=$.html()
  pages.push(doc)
 }
}
sections.forEach(collect)
if(pages.length!==51)throw Error('Check source inventory '+pages.length)
const comps=['tec','eva','pra','eth','dat'].map(code=>{
 const doc=pages.find(p=>p.path==='/standard/components/'+code+'/')
 const $=load(doc.body,{},false)
 const skills=$('.subcomp').toArray().map(el=>({id:$(el).attr('id'),title:$(el).find('h3').first().text(),definition:$(el).find('p').first().text(),levels:$(el).find('tbody td').toArray().map(t=>$(t).text())}))
 return {code,title:doc.title.replace(/ \([A-Z]+\)$/,''),summary:doc.summary,path:doc.path,skills}
})
const skills=comps.flatMap(c=>c.skills)
if(skills.length!==16||skills.some(s=>s.levels.length!==3))throw Error('Expected sixteen competencies with three descriptors each')
rmSync(out,{recursive:true,force:true});mkdirSync(out)
const put=(f,v)=>{const p=join(out,f);mkdirSync(dirname(p),{recursive:true});writeFileSync(p,v)}
cpSync('assets',join(out,'assets'),{recursive:true})
for(const file of ['theme.js','style.css','reader.css','explore.js','map.css','map.js'])cpSync(file,join(out,'assets',file))
for(const p of pages)put(p.path+'index.html',layout(p,detail(p),root))
const main={title:'The ALiF Standard',path:'/',summary:'Explore the AI Literacy Framework for health care and higher education. Compare 16 sub-competencies at three levels and find guidance for adopting the Standard.'}
put('index.html',layout(main,home(comps,renderMap(pages)),root))
put('404.html',layout({path:'/404.html',title:'Page not found',summary:'Return to the ALiF Standard.'},'<section class="wrap miss"><h1>Page not found</h1><a class="line-link" href="/#layers">Browse the ecosystem map →</a></section>',root))
put('robots.txt','User-agent: *\nAllow: /\nSitemap: '+root+'/sitemap.xml\n')
put('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[main,...pages].map(p=>'<url><loc>'+esc(root+p.path)+'</loc></url>').join('\n')+'</urlset>')
put('_headers',`/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
https://:version.alifstandard-zarylab.pages.dev/*
  X-Robots-Tag: noindex
https://alifstandard-zarylab.pages.dev/*
  X-Robots-Tag: noindex
`)
console.log('Built 1 map, '+pages.length+' articles and '+skills.length*3+' level descriptors')
