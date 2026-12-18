// Each source page appears once. A map category describes its place on the
// original ecosystem map, distinct from its publication or endorsement status.
const categories = {
  core: ['Core', 'Defines the framework or supplies a core program or platform.'],
  active: ['Active', 'In use or under way, including ongoing validation.'],
  companion: ['Companion', 'Supports interpretation or implementation.'],
  planned: ['Planned', 'A proposal, draft or future resource.'],
  review: ['Under review', 'The conceptual paper is in peer review.'],
  ref: ['Referenced', 'A published source or an external instrument.']
};

// Order within each group follows the reader’s task. The short notes disambiguate
// edition changes, research stages, and programs with very similar names.
const sections = [
  ['layer-1', 'The ALiF Standard', 'What should people know and be able to do?',
    'The Standard sets out five components and sixteen sub-competencies. Major revisions follow a three to five year cycle, with minor revisions each year.', [
    ['Published standard', [
      ['standard', 'core', 'Stable · v2.0'],
      ['standard/components', 'core', 'Five components · 16 sub-competencies'],
      ['standard/levels', 'core', 'Foundation · Intermediate · Advanced'],
      ['standard/conformance', 'core', 'Conforming and aligned implementations']
    ]],
    ['Five components', ['tec','eva','pra','eth','dat'].map(code => ['standard/components/' + code, 'core'])],
    ['What changed in 2.0', [
      ['standard/v2','core','Stable · Six broader definitions and four new conformance requirements'],
      ['standard/data-literacy-first','core','DAT.1 and DAT.2 before or alongside evaluation and ethics'],
      ['standard/learning-conditions-statement','core','Practice, supervision, learning time and voice']
    ]],
    ['Implementation', [
      ['companions/implementation-pathway-model','active','v1.0'],
      ['companions/institutional-adoption-guide','active','v1.0'],
      ['companions/competency-framework','companion','v2'],
      ['companions/concept-paper','companion','Preprint · v2'],
      ['companions/development-protocol','companion','Preprint · v1'],
      ['companions/standard-content-blocks','companion','Part of the current Standard'],
      ['companions/arabic-localisation-protocol','planned','Arabic and English practice example available'],
      ['companions/government-mandate-design-guide','planned','Draft · v1.0']
    ]]
  ]],
  ['layer-2', 'Measurement', 'What does each instrument measure?',
    'The registry records how directly an instrument addresses the Standard, how it measures and whose capabilities it describes. Instruments evolve with each validation cycle.', [
    ['Individual self-report', [
      ['instruments/alif-saq','active','v2 · Phase 1 validation'],
      ['instruments/saq-administrator-guide','companion','v2'],
      ['instruments/saq-respondent-form','companion','v2']
    ]],
    ['Organizational assessment', [
      ['instruments/old-maturity-assessment','planned','Draft · Direct, mixed methods'],
      ['instruments/old-infrastructure-culture-audit','planned','Draft · Adjacent, observational']
    ]],
    ['Readiness surveys', [
      ['instruments/hp-readiness-survey','ref','Complementary · Self-report'],
      ['instruments/he-readiness-assessment','ref','Complementary · Self-report']
    ]]
  ]],
  ['layer-3', 'Learning programs', 'Which learning experience fits the role?',
    'Programs specify the roles, components and progression levels they address. Teams can update a course as practice changes.', [
    ['Foundation', [
      ['programs/ai-launchpad-course','core','Orientation · 2–3 hours'],
      ['programs/ai-launchpad','active','Foundation program · 20–25 hours']
    ]],
    ['Professional pathways', [
      ['programs/faim','planned','In development for learners, educators, researchers, clinicians and administrators'],
      ['programs/sail','active','Leadership · L2–L3'],
      ['programs/prime','planned','Design plan · L3']
    ]],
    ['Practice', [['programs/practice-cases','companion','Three fictional tasks for supervised practice']]],
    ['Delivery', [['programs/alif-nexus-platform','core','Delivery, assessment and progression']]]
  ]],
  ['layer-4', 'Policy and adoption', 'What can an organization claim?',
    'Each adopter sets its own timetable and states which version of the Standard it uses. A claim of alignment requires a documented plan to reach full conformance within three years.', [
    ['Institutional toolkit', [
      ['pilot','companion','Interactive worksheet · Save or print locally'],
      ['adoption/pilot-guide','companion','From baseline to review'],
      ['adoption/adoption-charter-template','companion','Document scope and responsibilities'],
      ['adoption/learning-conditions-template','companion','Blank template and worked example'],
      ['adoption/evidence-checklist','companion','Prepare for human review']
    ]],
    ['Documentation', [
      ['adoption/adoption-register','companion','No registered claims of conformance']
    ]],
    ['Wider adoption', [
      ['adoption/framework-concordance-tables','companion','Illustrative mappings · Formal tables planned'],
      ['adoption/exchange','companion','CSV and JSON · 16 skill codes and 48 descriptors'],
      ['adoption/government-adoption-playbook','planned','Training provider comparison available'],
      ['adoption/governance-advisory-council','planned','Triggered by adoption in at least two jurisdictions']
    ]]
  ]],
  ['governance', 'Governance', 'Who reviews changes and alignment claims?',
    'Governance spans all four layers. It sets the rules for naming, endorsement, registration and revision.', [
    ['Rules and review', [
      ['governance/architecture-document','core','v1.2'],
      ['governance/versioning-policy','core','v2.0 · October 2026'],
      ['governance/endorsement-tiers','core','Core, Endorsed and Referenced']
    ]],
    ['Registration and publication', [
      ['governance/instrument-registry-template','companion','Choose a measure · Registry fields and example'],
      ['governance/publication-plan','planned']
    ]]
  ]],
  ['old-theory', 'Organizational learning debt', 'What happens when AI adoption outpaces learning?',
    'The theory examines gaps in capability, infrastructure, culture and governance across all four layers. It sets out six testable propositions and a 16-item diagnostic.', [
    ['Theory', [['theory/organizational-learning-debt','review','Conceptual framework']]]
  ]],
  ['pipeline', 'Research', 'How far does the evidence reach?',
    'Follow each study from its protocol to publication. Each record distinguishes plans, work in progress and published findings.', [
    ['Research and validation', [
      ['research','active','Overview of the research program'],
      ['research/alif-protocol-paper','ref','Preprint · November 2024'],
      ['research/old-concept-paper','review','Concept paper'],
      ['research/saq-validation','active','Phase 1 active · Phase 2 planned'],
      ['research/framework-introduction-paper','planned'],
      ['research/hc-he-concordance','planned','Health care and higher education']
    ]]
  ]]
];

const escape = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const marker = (kind) => `<span aria-hidden="true" class="atlas-symbol atlas-${kind}"></span>`;
const toggle = '<span class="atlas-toggle" aria-hidden="true"></span>';

export function renderMap(pages) {
  const byRoute = new Map(pages.map(p => [p.path.replace(/^\/+|\/+$/g, ''), p]));
  const row = ([route, kind, note]) => {
    const p = byRoute.get(route);
    if (!p) throw Error('Missing or duplicate ALiF directory route: ' + route);
    byRoute.delete(route);
    const aliases = route.startsWith('standard/components/') ?
      Array.from(p.body.matchAll(/id=["']([a-z]{3}-\d+)["']/gi), m=>m[1]).join(' ') : '';
    const search = [p.summary, p.audience, aliases].filter(Boolean).join(' ');
    return `<li class="atlas-row" data-kind="${kind}" data-search="${escape(search)}">
      <a href="/${route}/">
        <span class="atlas-name">${escape(p.title)}${note ? `<span class="atlas-note">${escape(note)}</span>` : ''}</span>
        <span class="atlas-type">${marker(kind)}${categories[kind][0]}</span>
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 10h15m-6-6 6 6-6 6"/></svg>
      </a>
    </li>`;
  };
  const directory = sections.map(([id, title, subtitle, description, groups], index) => {
    const count = groups.reduce((n,[,items])=>n+items.length,0);
    const layer = id.startsWith('layer-');
    return `<details class="atlas-section" id="${id}"${index===0?' open':''}>
      <summary>
        <span class="atlas-number">${layer ? `<span class="atlas-sr">Layer </span>0${index+1}` : '<span class="atlas-cross" aria-hidden="true"></span>'}</span>
        <span class="atlas-title">${title}<span>${subtitle}</span></span>
        <span class="atlas-count">${count} ${count===1?'resource':'resources'}</span>${toggle}
      </summary>
      <div id="${id}-content" class="atlas-content">
        <p class="atlas-about">${description}</p>
        ${groups.map(([name,items])=>`<div class="atlas-group"><h3>${name}</h3><ul>${items.map(row).join('')}</ul></div>`).join('')}
      </div>
    </details>`;
  }).join('');
  if (byRoute.size) throw Error('Unlisted ALiF resources: ' + [...byRoute.keys()].join(', '));
  return `<section id="layers" class="wrap atlas-map" aria-labelledby="atlas-heading">
    <div class="atlas-intro">
      <div><h2 id="atlas-heading">Ecosystem map</h2>
      <p>Four layers connect the Standard to assessment, learning and adoption. Governance, learning debt and research span the layers.</p></div>
      <label class="atlas-find" hidden>
        <span class="atlas-sr">Search the ecosystem map</span>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input type="search" placeholder="Search the map" maxlength="120" autocomplete="off">
      </label>
    </div>
    <div class="atlas-tools" hidden>
      <div class="atlas-facets" role="group" aria-label="Filter by category">
        ${Object.entries({all:['All'],...categories}).map(([key,[title]])=>`<button type="button" data-kind="${key}" aria-pressed="${key==='all'}">${key==='all'?'':marker(key)}${title}</button>`).join('')}
      </div>
      <div class="atlas-actions">
        <span role="status" aria-atomic="true" class="atlas-results">${pages.length} resources</span>
        <button type="button" class="atlas-reset" hidden>Reset</button>
        <button type="button" class="atlas-expand">Expand all</button>
      </div>
    </div>
    <p class="atlas-empty" hidden>No resources match. Try a shorter search or reset the filters.</p>
    ${directory}
    <aside class="atlas-key" aria-label="Map reference">
      <details id="legend-section">
        <summary>Map legend${toggle}</summary>
        <dl>${Object.entries(categories).map(([key,[title,text]])=>`<div><dt>${marker(key)}${title}</dt><dd>${text}</dd></div>`).join('')}</dl>
        <p>For instruments, the registry records alignment (direct, complementary or adjacent), method (self-report, mixed or observation) and unit of analysis (individual, team or organization).</p>
        <p>The <a href="/governance/endorsement-tiers/">endorsement tiers</a> describe who reviewed an instrument or program. The core team develops Core items, formally reviews Endorsed items and records self-declared alignment for Referenced items.</p>
      </details>
      <details id="changelog-body">
        <summary>Map history${toggle}</summary>
        <ul>
          <li>The adoption toolkit adds a pilot worksheet, practice cases, templates, an evidence checklist and data files for ALiF 2.0.</li>
          <li>ALiF Standard v2.0 replaces v1.0r1 as the stable edition. Data Literacy First and the Learning Conditions Statement are now core requirements.</li>
          <li>In October 2026, every map entry gained a detail page and the map began using the Standard’s version.</li>
          <li>The maturity assessment and infrastructure audit are drafts, as is the mandate design guide. PRIME remains a design plan. FAIM is in development for ALiF 2.0.</li>
          <li>The map removed named adoptions and past targets. The Adoption Register lists no conformance claims.</li>
          <li>The Versioning and Review Policy moved to v2.0 on 1 October 2026.</li>
        </ul>
      </details>
    </aside>
  </section>`;
}
