(()=>{
"use strict";
const {groups,skills}=JSON.parse(document.getElementById('pilot-skills').textContent);
const levels={'':'Choose a target',L1:'L1 · Foundation',L2:'L2 · Intermediate',L3:'L3 · Advanced',gap:'Gap to address'};
const examples={
 'TEC.1':['L1','Brief A · Explain why fluent feedback can invent details.'],
 'TEC.2':['L1','Brief A · Repeat the task with a fixed prompt and a synthetic essay.'],
 'TEC.3':['L2','Plan B · Map the tutor’s first draft, AI suggestion and review.'],
 'DAT.1':['L1','Brief A · Explain which writing styles the fictional essays omit.'],
 'DAT.2':['L1','Brief A · Demonstrate the input check and deletion procedure.'],
 'DAT.3':['L1','Log C · Count unsupported comments across the six cases.'],
 'DAT.4':['gap','No summary for tutors yet. Create a chart with counts and limitations.'],
 'EVA.1':['L2','Log C · Trace each comment to an essay passage and a rubric criterion.'],
 'EVA.2':['L2','Log C · Compare equally strong essays in different writing styles for uneven feedback.'],
 'EVA.3':['gap','No follow-up on independent drafting. Repeat an unaided exercise next month.'],
 'ETH.1':['L1','Plan B · Mark AI contributions and record who approves the final draft by role.'],
 'ETH.2':['L1','Brief A · Check the course rules on data use before opening the tool.'],
 'ETH.3':['L2','Plan B · Check for overreliance and require an unaided draft first.'],
 'PRA.1':['L1','Plan B · Use the approved tool on the fictional cases under supervision.'],
 'PRA.2':['L2','Plan B · Redesign the sequence to protect practice when time runs short.'],
 'PRA.3':['gap','No test of conflicting advice. Prepare an ambiguous case and a manual fallback.']
};
const choices={'':'Choose a decision',stop:'Stop',pause:'Pause and investigate',revise:'Revise and repeat',continue:'Continue within scope',expand:'Request review for wider use'};
const chapters=[
 ['Scope','Pilot scope','Describe one task, who will use AI and where a human will make the final decision.',[
  ['task','Pilot title','Drafting formative feedback on synthetic student essays','text'],
  ['unit','Team and setting','University writing course · Tutorial team','short'],
  ['role','Role in scope','Course tutors, including new tutors','short'],
  ['from','Start date','2027-02-02','date'],
  ['to','End date','2027-02-16','date'],
  ['boundary','What will AI do? What stays with people?','Tutors write feedback first, then compare it with an AI draft on six fictional essays. A supervisor checks the final comments. No grades, real submissions or student contact.'],
  ['baseline','Baseline and review criteria','Compare unaided and assisted drafts against the same rubric. Keep the unaided practice period. Pause if any unsupported comment survives review.'],
  ['references','Evidence index','A · Facilitator brief and case list. B · Session plan and tutor workflow. C · Aggregate comparison log. D · Practice and feedback record.','area','Give short references for the records your team will keep separately.']
 ]],
 ['Skills & evidence','Skills and evidence','Set a target for each of the 16 sub-competencies or mark a gap. Record what the role should demonstrate and where a reviewer can check it.',[]],
 ['Learning conditions','Learning Conditions Statement','For the people this pilot covers, describe how work and learning will change. Explain any exclusions. Record delivery alongside each promise.',[
  ['statementOwner','Statement owner · role','Course director','short'],
  ['statementVersion','Statement version','Pilot draft 0.2','short'],
  ['statementDate','Statement date','2027-02-02','date'],
  ['reviewDate','Next statement review','2027-03-02','date'],
  ['share','Who receives it and how','Share the statement with tutors, supervisors and course administrators in the course handbook before the first workshop.'],
  ['tasks','Learning tasks at risk','New tutors learn to spot weak arguments while drafting feedback. Tutors and supervisors identified first drafts as the key practice task. No role will be automated.','area','If most tasks in a role will be automated, describe the alternative development pathway.'],
  ['#','Practice, time and supervision','Include new staff, trainees and people outside formal training. Record how supervisors prepare and how support changes with experience.'],
  ['timePromise','Protected time promised','Two 45-minute workshops during paid hours. Reserve 15 minutes per session for unaided practice.','pair'],
  ['timeActual','Time delivered and evidence','D · Both workshops ran. Only 10 minutes remained for unaided work in the second session.','pair'],
  ['feedbackPromise','Supervision and feedback promised','The supervisor gets 30 minutes to prepare. Observe new tutors in both sessions and discuss each draft before allowing independent comparison.','pair'],
  ['feedbackActual','Feedback delivered and evidence','D · Preparation took place. The supervisor observed both sessions but missed one debrief. Keep supervision in place.','pair'],
  ['voice','Who can raise concerns and how','Tutors, trainees, administrators and supervisors meet before any workflow change. The staff forum accepts confidential concerns without penalty. Its chair records the response.'],
  ['response','Concerns, responses and open issues','D · Tutors reported rushed practice. Start with a timed unaided block next time. The course director will arrange the missed debrief.'],
  ['commitments','Support behind decisions','No decisions about individuals use ALiF levels here. Everyone can repeat the practice with a supervisor. No safety-critical task is in scope.','area','If levels inform decisions, describe the support for reaching them. Include practice without AI in safety-critical roles.']
 ]],
 ['Safeguards','Safeguards','Check the sequence of learning and the limits on data use. Record a reference for each safeguard or describe the gap.',[
  ['#','Data Literacy First','Teach DAT.1 and DAT.2 at Foundation level or higher before or within the same module as the first evaluation or ethics activity.'],
  ['sequence','When and where the team learns data skills','A · Workshop 1 starts with the origin and limits of the synthetic examples, then input handling and deletion. Tutors practice both before evaluating any AI output.'],
  ['firstReview','First evaluation or ethics activity','B · Later in workshop 1, tutors trace a comment to the text and flag unsupported claims. The session plan documents this order.'],
  ['#','Decisions about individuals','Exclude self-assessment results, participation records beyond training completion and AI-use data from decisions about individuals.'],
  ['decisions','How those limits are enforced','The course director receives grouped findings only. No usage logs, participation details or reflections go into grading, progression, hiring, promotion, pay, discipline, privileges or placement decisions.'],
  ['retention','Permitted inputs, access and retention','Only invented essays and a generic rubric enter the sandbox. Tutors delete the session history at the end. The course director holds only aggregate logs for the review.'],
  ['stop','Stop rule and escalation','Stop the exercise if real work or personal details appear. Close the tool, notify the course director and follow the university incident process before restarting.'],
  ['#','Self-report instruments','Any self-report instrument must state that its results have not been validated for decisions about individuals.'],
  ['notice','Disclosure and evidence, or why it does not apply','No self-report instrument is used. The review compares drafts on fictional cases. If one is added, the reviewer must check its disclosure before use.']
 ]],
 ['Decision','Review and decision','Compare the pilot with its baseline. Record unresolved issues, who will act and when an independent reviewer will look again.',[
  ['results','What happened and what remains unknown','C · Two AI drafts cited details absent from the fictional essays. Tutors removed both. D · The second workshop cut practice short. Six fictional cases cannot establish effects on student learning.'],
  ['plan','Gaps and follow-up','The course designer will prepare a chart for tutors (DAT.4) and a conflicting feedback case (PRA.3). The supervisor will repeat the unaided task next month (EVA.3).'],
  ['decision','Next decision','revise','select'],
  ['reason','Rationale and limits','Repeat with synthetic work only after restoring protected time and completing the missed debrief. Wider use requires a separate review.'],
  ['owner','Action owner · role','Course designer','short'],
  ['reviewer','Reviewer · role','Teaching quality lead','short'],
  ['due','Action due','2027-02-26','date'],
  ['review','Decision review','2027-03-02','date'],
  ['verify','Evidence required for the next decision','The reviewer will check the revised plan, the chart and the aggregate practice record. Defer any change if protected practice is still missing.']
 ]]
];
const $=id=>document.getElementById(id);
const controls=new Map();
let sample=true, dirty=false, version=0, pending=null;
function el(tag,parent,text,cls){
 const node=document.createElement(tag);
 if(text!==undefined) node.textContent=text;
 if(cls)node.className=cls;
 parent.append(node);
 return node;
}
function button(parent,label,fn,cls){
 const b=el('button',parent,label,cls); b.type='button'; b.addEventListener('click',fn); return b;
}
function input(parent,key,label,initial,type='area',help='',options=null,context=''){
 const cap=el('label',parent,label); cap.htmlFor=key;
 if(help)el('small',cap,help);
 const multi=type==='area'||type==='pair';
 const box=el(options?'select':multi?'textarea':'input',parent);
 if(!options && type!=='date')box.dir='auto';
 box.id=key;box.autocomplete='off';box.spellcheck=false;
 if(context)box.setAttribute('aria-label',context+' · '+label);
 if(options)for(const [value,title] of Object.entries(options)) el('option',box,title).value=value;
 else if(multi){box.rows=2;box.maxLength=3200}
 else {box.type=type==='date'?'date':'text';box.maxLength=300}
 const print=el('div',parent,'','print');print.dir='auto';
 const field={box,print,type,initial,options,parent};
 controls.set(key,field);
 box.addEventListener('input',()=>{reflect(field); version++;dirty=true; status('Unsaved edits · Save JSON to keep your work.');$('example').hidden=false});
}
function reflect({box,print,options,parent}){
 const v=box.value;
 print.textContent=v?(options?options[v]:v):'—';
 const row=parent.closest('.skill');
 if(row&&options)row.classList.toggle('gap',v==='gap');
 if(box.tagName==='TEXTAREA'){
  (row||parent).classList.toggle('long',v.length>420||v.split('\n').length>10);
  fit(box);
 }
}
function fit(box){
 if(!box.offsetWidth || window.CSS?.supports('field-sizing','content'))return;
 box.rows=2;
 const style=getComputedStyle(box);
 const height=box.scrollHeight-parseFloat(style.paddingBlockStart)-parseFloat(style.paddingBlockEnd);
 box.rows=Math.max(2,Math.ceil((height-.5)/parseFloat(style.lineHeight)));
}
function fitAll(){document.querySelectorAll('#pilot section:not([hidden]) textarea').forEach(fit)}
function status(text,warn=false){$('status').textContent=text;$('status').classList.toggle('warn',warn)}
function mapSkills(page){
 const how=el('div',page,undefined,'how');
 for(const [k,v] of [['L1','Foundation'],['L2','Intermediate'],['L3','Advanced']]){const item=el('span',how);el('b',item,k);item.append(v)}
 el('p',page,'Choose the level the role needs. Targets describe the work and do not rate a person. Expand each skill’s level guide for examples. Record gap actions in the decision section.','guidance');
 for(const [id,name] of Object.entries(groups)){
  const group=el('div',page,undefined,'group');el('h3',group,name);
  for(const skill of skills.filter(s=>s.code.startsWith(id))){
   const {code,title,levels:examplesByLevel}=skill;
   const [target,pointer]=examples[code];
   const row=el('div',group,undefined,'skill');
   const name=el('div',row,undefined,'name');el('span',name,code,'code');name.append(title);
   input(el('div',row),code+'.target','Target',target,'select','',levels,code);
   input(el('div',row,undefined,'evidence'),code+'.evidence','Evidence or gap',pointer,'area','',null,code);
   const more=el('details',row,undefined,'guide');el('summary',more,code+' level guide');
   examplesByLevel.forEach((v,i)=>{const p=el('p',more);el('b',p,levels['L'+(i+1)]+' · ');p.append(v)});
  }
 }
}
function render(){
 chapters.forEach(([name,heading,desc,fields],i)=>{
  const nav=button(el('li',$('steps')),'',()=>show(i));
  el('span',nav,String(i+1));nav.append(name);nav.id='go'+i;nav.setAttribute('aria-controls','page'+i);
  const page=el('section',$('content'));page.id='page'+i;page.hidden=true;
  const h=el('h2',page,heading);h.id='head'+i;h.tabIndex=-1;page.setAttribute('aria-labelledby',h.id);
  el('p',page,desc,'lead');
  if(i===1)mapSkills(page);
  else {
   const grid=el('div',page,undefined,'grid');
   for(const [key,label,initial,type,help] of fields){
    if(key==='#'){const head=el('div',grid,undefined,'subhead');el('h3',head,label);el('p',head,initial);continue}
    input(el('div',grid,undefined,'field'+(['date','pair','short'].includes(type)?'':' wide')),key,label,initial,type,help,key==='decision'?choices:null);
   }
  }
  if(i===2)el('p',page,'Review the statement at least every 12 months and before deploying AI that changes a listed task. Use the organization’s existing approval process. Share the updated statement with everyone it covers.','guidance');
  if(i===4)el('p',page,'A pilot decision applies only to the stated scope. A claim of alignment needs documented coverage and gaps, with a plan to reach full conformance within three years.','guidance');
  const end=el('div',page,undefined,'foot');
  if(i)button(end,'← '+chapters[i-1][0],()=>show(i-1),'textbtn');
  if(i<chapters.length-1)button(end,chapters[i+1][0]+' →',()=>show(i+1),'btn');
  else button(end,'Print full record',()=>window.print(),'btn');
 });
}
function show(index,focus=true){
 chapters.forEach((_,i)=>{
  $('page'+i).hidden=i!==index;
  if(i===index)$('go'+i).setAttribute('aria-current','step');else $('go'+i).removeAttribute('aria-current');
 });
 fitAll();
 if(focus){
  const heading=$('head'+index);
  heading.focus({preventScroll:true});
  const target=matchMedia('(max-width: 860px)').matches?heading:$('pilot-tools');
  window.scrollTo(0,Math.max(0,target.getBoundingClientRect().top+window.scrollY-16));
 }
}
function loadRecord(isSample,data=null,focus=true){
 sample=isSample;
 for(const [key,field] of controls){
  field.box.value=data?data[key]:sample?field.initial:'';
  reflect(field);
 }
 document.querySelectorAll('#pilot details[open]').forEach(d=>d.open=false);
 dirty=false;version++;
 $('mode').textContent=sample?'Fictional example · University course team':'Working record · Private draft';
 $('example').hidden=sample&&!data;
 status(data?'Record opened locally.':sample?'Edits to this example remain illustrative. Choose Start blank for your own record.':'Enter your own pilot details.');
 show(0,focus);
}
function replaceRecord(fn){
 if(!dirty){fn();return}
 pending=fn;$('confirm').showModal();
}
function record(){
 return {format:'alif-pilot/1',standard:'ALiF 2.0',illustrative:sample,fields:Object.fromEntries([...controls].map(([k,c])=>[k,c.box.value]))};
}
function readRecord(text){
 const doc=JSON.parse(text);
 if(doc?.format!=='alif-pilot/1'||doc.standard!=='ALiF 2.0'||typeof doc.illustrative!=='boolean'||!doc.fields||Array.isArray(doc.fields)||Object.keys(doc.fields).length!==controls.size)throw Error();
 for(const [key,c] of controls){
  const v=doc.fields[key];
  if(typeof v!=='string'||v.includes('\0'))throw Error();
  if(c.options){if(!Object.hasOwn(c.options,v))throw Error()}
  else if(c.type==='date'){
   const probe=document.createElement('input');probe.type='date';probe.value=v;if(probe.value!==v)throw Error();
  }else if(v.length>c.box.maxLength||(c.box.tagName==='INPUT'&&/[\n\r]/.test(v)))throw Error();
 }
 return doc;
}
function save(){
 const json=JSON.stringify(record(),null,2);
 const url=URL.createObjectURL(new Blob([json],{type:'application/json'}));
 const a=el('a',$('pilot'));a.href=url;a.download='ALiF-pilot'+(sample?'-example':'')+'.json';a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),30000);
 status('Download requested. Check that the file was saved and keep it private.');
}
$('blank').onclick=()=>replaceRecord(()=>loadRecord(false));
$('example').onclick=()=>replaceRecord(()=>loadRecord(true));
$('cancel').onclick=()=>$('confirm').close();
$('replace').onclick=()=>{const op=pending;pending=null;$('confirm').close();if(op)op()};
$('save').onclick=save;
$('print').onclick=()=>window.print();
$('open').onclick=()=>$('source').click();
$('source').onchange=async()=>{
 const file=$('source').files[0];$('source').value='';if(!file)return;
 const when=version;
 try{
  if(file.size>2000000)throw Error();
  const doc=readRecord(await file.text());
  if(version!==when){status('Record changed while opening the file. Try again.',true);return}
  replaceRecord(()=>loadRecord(doc.illustrative,doc.fields));
 }catch{status('Cannot open that file. Choose a JSON record saved here. Your edits are unchanged.',true)}
};
window.addEventListener('resize',fitAll);
window.addEventListener('beforeprint',()=>controls.forEach(reflect));
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});
render();loadRecord(true,null,false);
if(document.fonts)document.fonts.ready.then(fitAll);
})();
