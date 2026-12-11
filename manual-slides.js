/* Case D course-slide traceability and numeric manual-working illustrations.
   All outputs come from the site's existing compute()/readInputs() model.
   Examples are not a substitute for the student's independently handwritten evidence. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const pages={
 oilConcept:{manual:'Submitted handwritten calculations: PDF page 2.',refs:[['macro',5,'Ev, ED and recovery'],['macro',6,'Contacted-pore oil balance'],['macro',10,'Produced, residual and bypassed oil']]},
 mobilityConcept:{manual:'Submitted handwritten calculations: PDF pages 3–4.',refs:[['mobility',6,'Endpoint M: behind and ahead'],['mobility',8,'Local fw versus endpoint M'],['linear',16,'Darcy derivation of fractional flow']]},
 pressureConcept:{manual:'Submitted handwritten calculations: PDF pages 3–5.',refs:[['mobility',19,'Pressure cost of mobility control'],['brief',4,'Segment pressure scaling rule'],['brief',5,'Sensitivity and tool tests']]},
 capillaryConcept:{manual:'Submitted handwritten calculations: PDF page 4.',refs:[['miscible',3,'Oil trapped in pore throats'],['miscible',4,'IFT and capillary-pressure relation']]}
};
const n=(v,dec=4)=>Number.isFinite(v)?Number(v).toLocaleString('en-US',{minimumFractionDigits:0,maximumFractionDigits:dec}):'—';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function link(course,page,label){
 return '<a href="slide-reference.html?course='+encodeURIComponent(course)+'&page='+page+'" target="_blank" rel="noopener" aria-label="View '+esc(label)+' on PDF viewer page '+page+'">PDF p. '+page+' · '+esc(label)+' ↗</a>';
}
function createCards(){
 for(const [id,t] of Object.entries(pages)){
  const article=$(id);if(!article)continue;
  const div=document.createElement('div');div.className='rubric-evidence';div.innerHTML=
  '<span class="badge-line">Slide evidence and independent working</span>'+
  '<h4>Exact course-slide references</h4>'+
  '<div class="lecture-links">'+t.refs.map(([c,p,l])=>link(c,p,l)).join('')+'</div>'+
  '<p>Select a reference to see the original PDF filename and cited page. If you have permission to access the course PDF, choose your local copy to open that page. No slides are uploaded to the public website.</p>'+
  '<details class="calc-steps"><summary>Show calculation steps and numerical substitutions</summary><div class="calc-inner" id="calc-'+id+'">Loading current inputs…</div></details>'+
  '<p class="ref-route"><strong>Manual proof:</strong> '+t.manual+' See the separate scanned PDF submitted with the project. The numerical examples above are calculated automatically, not a replacement for handwritten work.</p>';
  const trace=article.querySelector('.trace-card');
  (trace||article.querySelector('h3')).after(div);
 }
 const evidence=$('evidence');
 if(evidence){
   const pane=document.createElement('div');pane.id='evidenceExtra';pane.className='rubric-evidence';
   pane.innerHTML='<h4>View your handwritten evidence privately</h4><p>Your original handwritten Case D workbook is separate from the public website. Choose it below only if you want to check your own pages while working. The PDF remains on this device and is not uploaded.</p><div class="site-manual-action"><input type="file" id="privateManualFile" accept=".pdf,application/pdf" aria-label="Choose your handwritten PDF locally"><span id="privateManualStatus" class="hint">No file selected</span></div><div class="site-manual-action" id="manualPageLinks"></div><p class="hint">Calculated demonstration steps: oil inventory (PDF p. 2), mobility and pressure (pp. 3–5), own scenario (p. 6), comparisons (p. 7), tests (pp. 8–10).</p>';
   const guide=$('manualGuide');
   if(guide)guide.after(pane);else evidence.insertBefore(pane,evidence.firstChild);
   let url=null;
   $('privateManualFile').addEventListener('change',e=>{
    const file=e.target.files?.[0];if(!file)return;
    if(!file.name.toLowerCase().endsWith('.pdf')){$('privateManualStatus').textContent='Choose a PDF.';return;}
    if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(file);
    $('privateManualStatus').textContent='Selected: '+file.name+' (local only).';
    $('manualPageLinks').replaceChildren();
    [[2,'Oil inventory'],[3,'Mobility & bounds'],[4,'Trials & local fw'],[5,'Sensitivities'],[6,'Your scenario'],[7,'Six comparisons'],[8,'Checks'],[9,'Screenshots']].forEach(([page,name])=>{
      const a=document.createElement('a');a.textContent='PDF p. '+page+' · '+name+' ↗';a.href=url+'#page='+page;a.target='_blank';a.rel='noopener';$('manualPageLinks').append(a);
    });
   });
   window.addEventListener('pagehide',()=>{if(url)URL.revokeObjectURL(url)});
 }
}
const step=x=>'<div class="math-step">'+x+'</div>';
const note=x=>'<p class="calc-caption">'+x+'</p>';
function renderOil(r){
 const f=FIXED,i=r.i;
 return step('Initial oil = Vp × Soi = '+n(f.PV,0)+' × '+n(f.Soi,2)+' = <b>'+n(r.initial,1)+' reservoir m³</b>.')+
 step('Produced = Vp × Ev × (Soi − Sor) = '+n(f.PV,0)+' × '+n(i.ev,4)+' × ('+n(f.Soi,2)+' − '+n(f.Sor,2)+') = <b>'+n(r.produced,3)+' reservoir m³</b>.')+
 step('Residual within contact = '+n(f.PV,0)+' × '+n(i.ev,4)+' × '+n(f.Sor,2)+' = <b>'+n(r.residual,3)+' reservoir m³</b>.')+
 step('Bypassed = '+n(f.PV,0)+' × (1 − '+n(i.ev,4)+') × '+n(f.Soi,2)+' = <b>'+n(r.bypassed,3)+' reservoir m³</b>.')+
 step('Oil-balance closure = '+n(r.produced,3)+' + '+n(r.residual,3)+' + '+n(r.bypassed,3)+' = <b>'+n(r.initial,3)+' reservoir m³</b>.')+
 step('Stock-tank oil = produced / Bo = '+n(r.produced,3)+' / '+n(f.Bo,2)+' = <b>'+n(r.stock,3)+' stock-tank m³</b>.')+
 step('ED = (Soi − Sor) / Soi = ('+n(f.Soi,2)+' − '+n(f.Sor,2)+') / '+n(f.Soi,2)+' = <b>'+n(100*r.ed,2)+'%</b>; E = Ev × ED = <b>'+n(100*r.recovery,2)+'%</b>.')+
 note('Interpretation: residual oil remains in contacted rock; bypassed oil remains in uncontacted pores. Changing μinj does not automatically change Ev or Sor.');
}
function trialTable(r,mode){
 let head=mode==='m'?'<tr><th>μinj (cP)</th><th>Endpoint M</th><th>M ≤ 1?</th></tr>':'<tr><th>μinj (cP)</th><th>Δp (MPa)</th><th>M ≤ 1?</th><th>Δp ≤ 4?</th></tr>';
 const yes=(ok)=>'<span class="'+(ok?'valid':'invalid')+'">'+(ok?'Yes':'No')+'</span>';
 let rows=TRIALS.map(v=>{
  let mob=r.mobility(v),pr=r.pressure(v);
  return mode==='m'?'<tr><td>'+n(v,0)+'</td><td>'+n(mob,5)+'</td><td>'+yes(mob<=1+1e-10)+'</td></tr>':
  '<tr><td>'+n(v,0)+'</td><td>'+n(pr,5)+'</td><td>'+yes(mob<=1+1e-10)+'</td><td>'+yes(pr<=4+1e-10)+'</td></tr>';
 }).join('');
 return '<div class="calc-table"><table><thead>'+head+'</thead><tbody>'+rows+'</tbody></table></div>';
}
function renderMobility(r){
 const f=FIXED,i=r.i;
 return step('Endpoint M = (krw,end / μinj) / (kro,end / μo) = ('+n(f.krwBehind,2)+' / '+n(i.mu,3)+') / ('+n(f.kroAhead,2)+' / '+n(i.muo,3)+') = <b>'+n(r.m,5)+'</b> (dimensionless).')+
 step('Water M at μinj = 1 cP: ('+n(f.krwBehind,2)+' / 1) / ('+n(f.kroAhead,2)+' / '+n(i.muo,3)+') = <b>'+n(r.mobility(1),5)+'</b>.')+
 step('M ≤ 1 requires μinj ≥ (krw,end / kro,end) × μo = ('+n(f.krwBehind,2)+' / '+n(f.kroAhead,2)+') × '+n(i.muo,3)+' = <b>'+n(r.muMin,5)+' cP</b>.')+
 step('Local fw (water, 1 cP) = (0.10 / 1) / [(0.10 / 1) + (0.30 / '+n(i.muo,3)+')] = <b>'+n(r.fwWater,6)+'</b>.')+
 step('Local fw (selected '+n(i.mu,3)+' cP) = (0.10 / '+n(i.mu,3)+') / [(0.10 / '+n(i.mu,3)+') + (0.30 / '+n(i.muo,3)+')] = <b>'+n(r.fw,6)+'</b>.')+
 '<h4>All six trial viscosities</h4>'+trialTable(r,'m')+
 note('M uses front-endpoint kr values from two different states. Local fw uses krw*=0.10 and kro*=0.30 at the same Sw*=0.50. It is not an overall recovery percentage.');
}
function renderPressure(r){
 const f=FIXED,i=r.i;
 const rec=r.recommended==null?'No feasible viscosity':n(r.recommended,4)+' cP';
 const interval=r.interval?'['+n(r.muMin,4)+', '+n(r.muMax,4)+'] cP':'Empty: μmin > μmax';
 const selected=r.trials.length?'lowest listed '+n(r.trials[0],4)+' cP':r.interval?'none of the listed trials; test additional '+n(r.extra,4)+' cP':'no feasible viscosity';
 return step('Δp = Δpref × (μinj / μref) × (kref / k) × (q / qref) = 0.50 × ('+n(i.mu,4)+'/1) × (100/'+n(i.k,4)+') × ('+n(i.q,4)+'/100) = <b>'+n(r.dp,5)+' MPa</b>.')+
 step('Water reference at current k and q: Δp(1 cP) = 0.50 × 1 × (100/'+n(i.k,4)+') × ('+n(i.q,4)+'/100) = <b>'+n(r.pressure(1),5)+' MPa</b>.')+
 step('Δp ≤ 4 MPa requires μinj ≤ 1 × (4/0.50) × ('+n(i.k,4)+'/100) × (100/'+n(i.q,4)+') = <b>'+n(r.muMax,5)+' cP</b>.')+
 step('Intersection: μmin = '+n(r.muMin,5)+' cP, μmax = '+n(r.muMax,5)+' cP; feasible interval <b>'+interval+'</b>.')+
 step('Lowest feasible tested value: <b>'+selected+'</b>. Current selected μinj = '+n(i.mu,4)+' cP; M = '+n(r.m,5)+', Δp = '+n(r.dp,5)+' MPa, margin = <b>'+n(r.margin,5)+' MPa</b>.')+
 '<h4>Six viscosity trials: both constraints checked</h4>'+trialTable(r,'p')+
 note('The pressure limit applies to the specified aqueous injection segment—not whole-reservoir, well bottom-hole, or fracture pressure.');
}
function renderCapillary(r){
 return step('pc = (2 σ cosθ) / r. At unchanged throat radius and contact angle, pc,new / pc,initial = σnew / σinitial = <b>fσ = '+n(r.capRatio,6)+'</b>.')+
 step('For the required IFT ×0.10 scenario: pc,new / pc,initial = <b>0.10</b>, meaning the pressure scale falls by 90%.')+
 note('This ratio alone does not calculate a new Sor, Ev, extra oil produced or incremental recovery.');
}
function renderAll(){
 let r;try{r=compute(readInputs())}catch(e){
  Object.keys(pages).forEach(id=>{const box=$('calc-'+id);if(box)box.innerHTML='<div class="warn">Correct the invalid inputs in the Calculator tab before using these numerical substitutions.</div>';});return;
 }
 const funcs={oilConcept:renderOil,mobilityConcept:renderMobility,pressureConcept:renderPressure,capillaryConcept:renderCapillary};
 Object.entries(funcs).forEach(([id,fn])=>{const box=$('calc-'+id);if(box)box.innerHTML=fn(r);});
}
function addStudies(){
 const studies=$('studies');if(!studies)return;
 const panel=document.createElement('div');panel.className='rubric-evidence';panel.id='calc-studies';
 panel.innerHTML='<span class="badge-line">B5 · Manual sensitivity proof</span><h4>Check the independent Case D sensitivity calculations</h4><details class="calc-steps"><summary>Show +50% oil viscosity, −50% permeability, and continuous qmax steps</summary><div class="calc-inner" id="studyDetails"></div></details><p class="ref-route">These examples always start from the original Case D baseline (not from current edited fields). Your handwritten sensitivity results are in the submitted workbook, PDF pages 5–6.</p>';
 const pos=studies.querySelector('.section-title');if(pos)pos.after(panel);else studies.prepend(panel);
 const base=BASE, f=FIXED,oil=compute({...base,muo:base.muo*1.5,mu:8}),low=compute({...base,k:base.k/2,mu:4.875});
 const rate=low.qmax,atLimit=compute({...base,k:base.k/2,q:rate,mu:low.muMin}),own=compute({...base,q:125,mu:6});
 let out=step('Oil μo +50%: μo = 13 × 1.50 = <b>19.5 cP</b>; μmin = (0.30/0.80) × 19.5 = <b>'+n(oil.muMin,5)+' cP</b>; μmax = <b>'+n(oil.muMax,4)+' cP</b>.')+
 step('The lowest feasible listed μinj becomes <b>8 cP</b>: M = '+n(oil.m,6)+', Δp = '+n(oil.dp,5)+' MPa, margin = '+n(oil.margin,5)+' MPa.')+
 step('Permeability −50%: k = 110/2 = <b>55 mD</b>; μmin = '+n(low.muMin,4)+' cP and μmax = '+n(low.muMax,4)+' cP, so μmin > μmax: no feasible viscosity at q = 100 reservoir m³/day.')+
 step('At μinj = μmin = 4.875 cP, M = 1 but Δp = <b>'+n(low.pressure(low.muMin),5)+' MPa</b> > 4. At μinj = μmax = 4.4 cP, Δp = 4 MPa but M = <b>'+n(low.mobility(low.muMax),5)+'</b> > 1.')+
 step('Continuous rate ceiling = qref × (4/0.50) × (1/μmin) × (55/100) = <b>'+n(rate,6)+' reservoir m³/day</b>.')+
 step('At qmax with μinj = μmin = '+n(atLimit.muMin,5)+' cP: M = '+n(atLimit.m,5)+', Δp = '+n(atLimit.dp,5)+' MPa, and margin = <b>'+n(atLimit.margin,6)+' MPa</b> (zero at equality).')+
 step('Student own scenario already checked in handwritten workbook: q = <b>125 reservoir m³/day</b>, μmax = <b>'+n(own.muMax,5)+' cP</b>; at μinj = 6 cP, Δp = <b>'+n(own.dp,5)+' MPa</b>.')+
 note('For the user-chosen scenario, keep the student’s actual prediction and comparisons in the separate Learning Record; this calculator output is not evidence of an independent test.');
 $('studyDetails').innerHTML=out;
}
function setup(){
 createCards();addStudies();renderAll();
 document.querySelectorAll('#screen input').forEach(el=>{el.addEventListener('input',renderAll);el.addEventListener('change',renderAll);});
 $('reset')?.addEventListener('click',renderAll);$('useBest')?.addEventListener('click',renderAll);
 const csv=$('evidence');
 if(csv){
  const link=document.createElement('p');link.className='hint';link.innerHTML='For exact course citations, open a module from <a href="index.html">Overview &amp; map</a> and choose a lecture slide. For the student’s own handwritten work, use the private PDF page references—do not publish the scanned personal document.';
  csv.querySelector('.section-title')?.after(link);
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();
