/* EOR Case D: rubric-based navigation and traceability enhancement.
   Built on top of the existing verified calculation engine. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const TOPICS={
 oilConcept:{label:'Oil inventory and recovery',manual:'Oil inventory: initial oil, produced oil, contacted residual, bypassed oil, stock-tank conversion, E_D, E and closure.',defs:'Vₚ = 100,000 reservoir m³; Sₒᵢ = 0.70; Sₒᵣ = 0.25; Bₒ = 1.20 reservoir m³/stock-tank m³. Eᵥ is the contacted pore-volume fraction (editable). E_D = (Sₒᵢ − Sₒᵣ)/Sₒᵢ and E = Eᵥ E_D.',assume:'Uniform saturation states, current contacted region at Sₒᵣ, uncontacted region at Sₒᵢ; constant Bₒ. Viscosity screening does not alter the current oil inventory.',source:'Macroscopic_Displacement_Efficiency_V5.pdf — PDF viewer pages 5–11, especially pages 6 and 10.'},
 mobilityConcept:{label:'Mobility and fractional flow',manual:'Mobility: six endpoint M values (1, 2, 4, 6, 8, 10 cP); full substitutions at 1 and selected cP; continuous μmin; local f_w at both viscosities.',defs:'M = λinjectant,behind / λoil,ahead = (kᵣw,end/μinj)/(kᵣo,end/μo); endpoint kᵣw = 0.30 and kᵣo = 0.80. Local f_w uses kᵣw* = 0.10, kᵣo* = 0.30 at the same S_w* = 0.50; viscosities are in cP.',assume:'Endpoint M compares two different saturation states. Local f_w compares two phases at the SAME saturation, neglecting gravity and capillary-pressure gradients.',source:'4- Concept of Mobility Ratio_V03.pdf — PDF viewer pages 4, 6 and 8–10; 3- Displacement in Linear Systems_V8.pdf — PDF viewer page 16.'},
 pressureConcept:{label:'Injection pressure and feasibility',manual:'Pressure: six Δp values, full water/selected substitutions, μmax, intersection with μmin, recommended trial, sensitivity bounds and qmax at half k.',defs:'Δp = 0.50 MPa (μinj/1 cP)(100 mD/k)(q/100 reservoir m³/day). Constraint Δp ≤ 4 MPa. Mobility requires μinj ≥ μmin; pressure requires μinj ≤ μmax.',assume:'Calibrated, already aqueous-filled injection segment, fixed geometry and aqueous kᵣ; Newtonian comparison. Δp is NOT whole-reservoir, bottom-hole or fracture pressure.',source:'EOR_Bonus_Project_Student_Brief(1).pdf — PDF viewer pages 3–5; 4- Concept of Mobility Ratio_V03.pdf — PDF viewer page 19.'},
 capillaryConcept:{label:'Capillary trapping',manual:'Capillary: substitute the chosen positive fσ and calculate p_c,new / p_c,initial; explain what cannot be inferred for S_or, E_v or oil recovery.',defs:'p_c = 2σ cosθ/r, with σ in N/m, r in m and p_c in Pa. fσ = σnew/σinitial, so p_c,new/p_c,initial = fσ when θ and r are unchanged.',assume:'Initial capillary pressure scale is nonzero. This gives a RATIO, not a new S_or or predicted extra oil production.',source:'7- Miscible Displacement Processes_V4.pdf — PDF viewer pages 3–6, especially page 4.'}
};
let activeTopic=null;
function make(tag,cls,html){const n=document.createElement(tag);if(cls)n.className=cls;if(html!==undefined)n.innerHTML=html;return n;}
function switchTab(name){showTab(name);if(name==='concepts')backMap();}
function openTopic(id){
 const panel=$('concepts');if(!TOPICS[id])return;
 activeTopic=id;
 $('mapOverview').hidden=true;
 document.querySelectorAll('#concepts article.concept').forEach(a=>a.hidden=a.id!==id);
 $('conceptDetailHeader').hidden=false;
 $('conceptDetailHeader').querySelector('strong').textContent=TOPICS[id].label;
 refreshFigures();
 showTab('concepts');
 requestAnimationFrame(()=>panel.scrollIntoView({behavior:'smooth',block:'start'}));
}
function backMap(){activeTopic=null;$('mapOverview').hidden=false;$('conceptDetailHeader').hidden=true;document.querySelectorAll('#concepts article.concept').forEach(a=>a.hidden=true);refreshFigures();}
function addNavigation(){
 const tabs=[...document.querySelectorAll('.tab')];const overview=tabs.find(t=>t.dataset.tab==='concepts');const calc=tabs.find(t=>t.dataset.tab==='screen');
 overview.textContent='1. Overview & map';calc.textContent='2. Calculator';tabs.find(t=>t.dataset.tab==='studies').textContent='3. What-if studies';tabs.find(t=>t.dataset.tab==='evidence').textContent='4. Manual & checks';calc.before(overview);
 overview.addEventListener('click',backMap);
 const concepts=$('concepts');const title=concepts.querySelector('.section-title');const grid=concepts.querySelector('.topic-grid');const links=concepts.querySelector('.connections');const linkTitle=links.previousElementSibling;
 const map=make('div','map-overview');map.id='mapOverview';
 map.innerHTML=`<div class="map-intro"><span class="map-kicker">START HERE · CASE D</span><h2>How the EOR calculations connect</h2><p>Start with editable case inputs, choose any of the four topics, then compare evidence to make an engineering decision.</p></div>
 <button type="button" class="map-root">Home map & editable Case D inputs <small>μo 13 cP · k 110 mD · q 100 reservoir m³/day · Ev 0.62</small></button>
 <div class="map-down" aria-hidden="true">↓ &nbsp; Choose one calculation topic</div><div id="mapModules" class="map-modules"></div>
 <div class="map-down" aria-hidden="true">↓ &nbsp; Compare the results from all four modules</div>
 <button type="button" class="map-decision">Compare results & justify a decision <small>See baseline recommendation, sensitivities, limitations and evidence</small></button>
 <div id="mapQuick" class="map-quick" aria-live="polite"></div>`;
 title.replaceWith(map);map.querySelector('#mapModules').append(...grid.querySelectorAll('.topic'));grid.remove();
 map.querySelector('.map-root').addEventListener('click',()=>switchTab('screen'));
 map.querySelector('.map-decision').addEventListener('click',()=>switchTab('studies'));
 const sci=make('section','map-science');sci.innerHTML='<h3>Three labelled scientific connections</h3><p class="hint">These links join concepts scientifically, not just by topic name. Each opens a related result or calculation.</p>';
 sci.append(links);map.append(sci);linkTitle.remove();
 const hdr=make('div','concept-detail-header');hdr.id='conceptDetailHeader';hdr.hidden=true;
 hdr.innerHTML='<button type="button" class="minor" id="backToMap">← Back to concept map</button><strong></strong><div class="detail-shortcuts"><button type="button" class="minor" id="fromConceptCalc">Edit inputs & recalculate</button><button type="button" class="minor" id="fromConceptManual">Manual work & checks</button></div>';
 map.after(hdr);
 $('backToMap').addEventListener('click',()=>{backMap();window.scrollTo({top:0,behavior:'smooth'});});
 $('fromConceptCalc').addEventListener('click',()=>switchTab('screen'));
 $('fromConceptManual').addEventListener('click',()=>{showTab('evidence','manualGuide');});
 document.querySelectorAll('#concepts .topic').forEach(btn=>btn.addEventListener('click',()=>openTopic(btn.dataset.anchor)));
 document.querySelectorAll('#concepts [data-anchor]:not(.topic), #screen [data-anchor]').forEach(btn=>btn.addEventListener('click',()=>openTopic(btn.dataset.anchor)));
 document.querySelectorAll('#concepts article.concept').forEach(a=>{
   a.hidden=true;const t=TOPICS[a.id];if(!t)return;
   const note=make('div','trace-card',`<h4>Trace this calculation</h4><div class="trace-grid"><div><b>Variables & units</b><p>${t.defs}</p></div><div><b>Assumptions</b><p>${t.assume}</p></div><div><b>My manual-work location</b><p>${t.manual}</p><label class="manual-location">Page or appendix ID <input type="text" id="loc_${a.id}" placeholder="Complete after handwriting your work" aria-label="Manual calculation location for ${t.label}"></label></div><div><b>Course source and application</b><p>${t.source}</p><p>This topic supplies the equation for the live results above, under the stated Case D assumptions.</p></div></div><div class="detail-shortcuts"><button class="minor" data-related="screen" type="button">Open live calculator</button><button class="minor" data-related="evidence" type="button">Compare with my manual work</button></div>`);
   const heading=a.querySelector('h3');heading.after(note);
   note.querySelectorAll('[data-related]').forEach(b=>b.addEventListener('click',()=>{showTab(b.dataset.related,b.dataset.related==='evidence'?'manualGuide':undefined);}));
   const local=$('loc_'+a.id);try{local.value=localStorage.getItem('eor-location-'+a.id)||'';}catch(e){}
   local.addEventListener('input',()=>{try{localStorage.setItem('eor-location-'+a.id,local.value);}catch(e){}});
   const ownSource=make('label','source-application','My explanation and application of this reference (write in my own words)<textarea id="src_'+a.id+'" rows="3" placeholder="What does this page explain? Which specific Case D calculation or assumption uses it?"></textarea>');
   note.append(ownSource);
   const ownText=ownSource.querySelector('textarea');try{ownText.value=localStorage.getItem('eor-source-'+a.id)||'';}catch(e){}
   ownText.addEventListener('input',()=>{try{localStorage.setItem('eor-source-'+a.id,ownText.value);}catch(e){}});

 });
}
function addManualGuide(){
 const evidence=$('evidence');const guide=make('div','manual-guide');guide.id='manualGuide';guide.innerHTML='<h3>Manual work · where each module is verified</h3><p>The website calculates results, but the rubric requires independently worked equations, substitutions, units and the page location in your submitted manual PDF.</p><div class="trace-grid">'+Object.values(TOPICS).map((t,i)=>`<div><b>${i+1}. ${t.label}</b><p>${t.manual}</p><button type="button" class="minor" data-topic-shortcut="${Object.keys(TOPICS)[i]}">Open calculation →</button></div>`).join('')+'</div><p class="hint">Also complete both independent sensitivity bounds, pressure at both rate-ceiling limits, an additional viscosity if needed, and your own-scenario manual comparisons.</p>';
 const comps=evidence.querySelector('#manualRows')?.closest('.table-scroll'); if(comps)comps.before(guide);
 guide.querySelectorAll('[data-topic-shortcut]').forEach(b=>b.addEventListener('click',()=>openTopic(b.dataset.topicShortcut)));
 const refs=evidence.querySelector('.resource-grid');if(refs){const note=make('p','hint','Reference links on this public website lead to the <a href="references.html">course source index</a>; original lecture PDFs and personal worksheets belong in the private submission ZIP. Do not publish handwritten student information here.');refs.before(note);}
 const cols=evidence.querySelector('#manualRows')?.closest('table')?.querySelector('thead tr');if(cols){let th=document.createElement('th');th.textContent='Manual PDF page';cols.append(th);}
 const oldDraw=window.drawManualRows;
 // Add appendices-location inputs after each of the existing six calculated rows.
 function manualLocations(){document.querySelectorAll('#manualRows tr').forEach((tr,i)=>{if(tr.querySelector('[data-manual-page]'))return;let td=document.createElement('td');td.innerHTML=`<input class="page-entry" data-manual-page="${i}" placeholder="e.g. p. ${i+1}" aria-label="Manual PDF page for comparison ${i+1}">`;tr.append(td);let inp=td.querySelector('input');try{inp.value=localStorage.getItem('eor-compare-page-'+i)||'';}catch(e){}inp.addEventListener('input',()=>{try{localStorage.setItem('eor-compare-page-'+i,inp.value);}catch(e){}});});}
 manualLocations();
 if(typeof oldDraw==='function'){
   // Existing routine is only called at initial load, so no monkey-patching needed.
 }
 const record=evidence.querySelector('.learning-grid');if(record){const label=document.createElement('label');label.innerHTML='Scientific links and supporting evidence<textarea id="linksEvidence" placeholder="Record A, B, C: relationship, linked topics, source PDF page, and what your Case D calculation shows."></textarea>';record.append(label);try{label.querySelector('textarea').value=localStorage.getItem('eor-links-evidence')||'';}catch(e){}label.querySelector('textarea').addEventListener('input',e=>{try{localStorage.setItem('eor-links-evidence',e.target.value);}catch(e){}});}
 const finish=make('div','submission-checklist');finish.innerHTML='<h3>Final submission checklist (per student brief, PDF page 7)</h3><ul><li>Editable website source / run instructions and saved scenario plots.</li><li>Legible independent manual calculations PDF, with case inputs, substitutions, units and appendix locations.</li><li>Learning record PDF: initial predictions, 4 sources, 3 scientific links, 6 manual comparisons, 4 checks, two reflections and own scenario.</li><li>One-page engineering summary PDF: baseline recommendation, sensitivity findings, two limitations and additional field data.</li><li>Submit the complete ZIP under the required course channel; never assume online notes substitute for the personal documents.</li></ul>';
 evidence.append(finish);
 const downloadBtn=$('downloadNotes');downloadBtn.addEventListener('click',()=>{ /* Main app produces its own record. The added link/page fields remain stored in this browser. */ });
}
function installLearningExport(){
 const button=$('downloadNotes');if(!button)return;
 const fresh=button.cloneNode(true);fresh.textContent='Download complete learning record (TXT)';button.replaceWith(fresh);
 fresh.addEventListener('click',()=>{
  let txt='PNGE5212 EOR CASE D — STUDENT LEARNING RECORD\nComplete this with YOUR actual work; do not claim unperformed steps.\n\n';
  txt+='ASSIGNED CASE: D (ID ending 3)\n';
  txt+='\nINITIAL PREDICTIONS AND LEARNING\n';
  NOTE_IDS.forEach(id=>{const el=$(id);txt+='\n'+id.toUpperCase()+'\n'+(el?.value?.trim()||'[STUDENT MUST COMPLETE]')+'\n';});
  txt+='\nTHREE SCIENTIFIC LINKS & EVIDENCE\n'+($('linksEvidence')?.value?.trim()||'[STUDENT MUST COMPLETE]')+'\n';
  txt+='\nFOUR COURSE REFERENCES & OWN EXPLANATIONS\n';
  Object.entries(TOPICS).forEach(([id,t],j)=>{txt+='\n'+(j+1)+'. '+t.label+'\nSource: '+t.source+'\nApplication: '+($('src_'+id)?.value?.trim()||'[STUDENT MUST COMPLETE IN OWN WORDS]')+'\nManual PDF location: '+($('loc_'+id)?.value?.trim()||'[STUDENT TO ENTER]')+'\n';});
  txt+='\nSIX INDEPENDENT MANUAL COMPARISONS (tool values are reference only)\n';
  COMPARISONS.forEach(([label,fun,unit],i)=>{const own=manualCache[i]??'';const loc=document.querySelector('[data-manual-page="'+i+'"]')?.value||'';const diff=own!==''?fmt(fun()-Number(own),8):'[TO BE COMPLETED]';txt+=(i+1)+'. '+label+'\nTool: '+fmt(fun(),8)+' '+unit+'\nManual: '+(own||'[STUDENT TO COMPLETE]')+' '+unit+'\nTool minus manual: '+diff+'\nHandwritten location: '+(loc||'[STUDENT TO ENTER]')+'\n';});
  txt+='\nFOUR TOOL CHECKS: reference pressure, Ev=1, doubled viscosity, invalid k=0 and Ev>1\n';
  const checks=$('checks');txt+=checks&&checks.textContent.includes('matched expectations')?checks.textContent.slice(0,1700):'[Run checks and record the observed/expected outcomes; independently review their meaning.]';
  txt+='\n\nASSISTANCE RECORD\nState the coding assistance you used and exactly what you independently calculated, tested, and checked.\n';
  download('Case_D_Complete_Learning_Record.txt',txt);
 });
}
function updateMap(){
 const o=$('mapQuick');if(!o)return;
 try{const r=compute(readInputs());const first=r.trials[0]??r.extra;
 o.innerHTML=`<div><small>Case D oil produced at current Eᵥ</small><strong>${fmt(r.produced,0)} <em>reservoir m³</em></strong></div><div><small>Continuous viscosity interval</small><strong>${r.interval?fmt(r.muMin,3)+'–'+fmt(r.muMax,3)+' cP':'Not feasible'}</strong></div><div><small>Lowest feasible listed trial</small><strong>${r.trials.length?fmt(r.trials[0],3)+' cP':r.interval?'None (try '+fmt(r.extra,3)+' cP)':'None'}</strong></div><div><small>Current selection</small><strong>M ${fmt(r.m,3)} · Δp ${fmt(r.dp,3)} MPa</strong></div>`;
 const oil=$('oilFigure');if(oil){const p=[['Produced',r.produced,'#377bad'],['Residual in contact',r.residual,'#d39a55'],['Bypassed',r.bypassed,'#aebccc']];const total=r.initial;oil.innerHTML=`<div class="inventory-bar" role="img" aria-label="Initial oil divided into produced, residual and bypassed volumes">${p.map(([n,v,c])=>`<span style="width:${100*v/total}%;background:${c}" title="${n}: ${fmt(v,0)} reservoir m³"></span>`).join('')}</div><div class="inventory-legend">${p.map(([n,v,c])=>`<span><i style="background:${c}"></i>${n}: ${fmt(v,0)} m³</span>`).join('')}</div>`;}
 const cap=$('capFigure');if(cap){let pct=Math.max(0,Math.min(100,r.i.fs*100));cap.innerHTML=`<div class="cap-visual"><div class="cap-bar-label">Initial pressure scale: 100%</div><div class="cap-bar"><span style="width:100%;background:#a6b7c6"></span></div><div class="cap-bar-label">New scale: ${fmt(r.i.fs*100,2)}%</div><div class="cap-bar"><span style="width:${pct}%;background:#2777a3"></span></div></div><p class="hint">${r.i.fs>1?'New pressure scale exceeds initial scale. ':''}Ratio = ${fmt(r.i.fs,4)}. Absolute capillary pressure and extra recovery are not calculated.</p>`;}
 }catch(e){o.textContent='Correct invalid inputs in the calculator to refresh the overview.';}
}
function refreshFigures(){updateMap();}
function addCharts(){const oil=$('oilConcept'),cap=$('capillaryConcept');let fig=make('div','module-figure');fig.id='oilFigure';oil.querySelector('.stat-grid')?.before(fig);fig=make('div','module-figure');fig.id='capFigure';cap.querySelector('#conceptCapillary')?.after(fig);}
function reorder(){
 const h=document.querySelector('.header h1');if(h){h.textContent='EOR Case D · Interactive Learning Tool';}
 const how=document.querySelector('#evidence .references:last-of-type');if(how){const first=how.querySelector('li');if(first)first.textContent='Start at Overview & map, open a topic, edit the six inputs in Calculator and inspect the linked results.';}
 // Keep source links pointed to a public reference index rather than missing PDFs.
 document.querySelectorAll('a[href^="resources/"]').forEach(a=>{if(a.getAttribute('href').toLowerCase().endsWith('.csv'))return;const file=a.getAttribute('href').replace('resources/','').split('#')[0];const slug=file.toLowerCase().replace(/\.pdf$/,'').replace(/[^a-z0-9]+/g,'-');a.href='references.html#'+slug;a.removeAttribute('download');});
}
function setup(){
 try{addNavigation();addCharts();addManualGuide();installLearningExport();reorder();backMap();showTab('concepts');updateMap();
   document.querySelectorAll('#screen input').forEach(x=>x.addEventListener('input',updateMap));
   $('reset')?.addEventListener('click',updateMap);
   $('useBest')?.addEventListener('click',updateMap);
   document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{if(t.dataset.tab==='concepts'){backMap();updateMap();}}));
   const originalShow=window.showTab; // Existing navigation remains the source of truth.
 }catch(e){console.error('Site upgrade failed:',e);}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();