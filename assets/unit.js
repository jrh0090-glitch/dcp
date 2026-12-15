/* Shared engine for every unit page.
   A unit page supplies:
     - <template id="t-overview">, <template id="t-guide">, optional <template id="t-families"> (plain HTML)
     - window.UNIT (from the unit's data.js): metadata, vocabulary, packet sheets, creative sheets, plans, Canvas
   This file builds the header, tabs, toolbar, packets, lesson plans, Build my week, Canvas, printing, and error reports.
   Change it here and every unit updates. */
(function(){
"use strict";
const U = window.UNIT;
const ROOT = new URL("../", document.currentScript.src).href;       // site root (one level above /assets/)
const REPO = "https://github.com/jrh0090-glitch/dcp";
const TIME_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSdDJ5dMy_Xv89FXZo5zcgd28niLbZhix-rAxfXIbfzTPWCxHA/viewform"; // weekly time-saved check-in (Google Form)

/* ---------- text helpers ---------- */
const esc = t => String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
// T = "english only" | [en, es] | {A:T, B:T}
function pick(T, v){ return (T && !Array.isArray(T) && typeof T==="object" && ("A" in T || "B" in T)) ? T[v] : T; }
function bi(T, v){ T=pick(T,v); if(T==null) return ""; if(typeof T==="string") return `<span class="en">${T}</span>`;
  return `<span class="en">${T[0]}</span>${T[1]?`<span class="es" lang="es">${T[1]}</span>`:""}`; }
function il(T, v){ T=pick(T,v); if(T==null) return ""; if(typeof T==="string") return T;
  return `${T[0]}${T[1]?`<span class="esi" lang="es"> · ${T[1]}</span>`:""}`; }
const lines = n => Array.from({length:n},()=>'<div class="lines"></div>').join('');

/* ---------- packet blocks ---------- */
function runHead(v){
  return `<div class="run"><b>Packet ${v}<span class="esi" lang="es"> · Paquete ${v}</span></b><span>“${esc(U.title)}”${U.titleEs?`<span class="esi" lang="es"> · «${esc(U.titleEs)}»</span>`:""}</span><span class="mark" aria-hidden="true">${v==="A"?"●":"■"}</span></div>`;
}
function vtable(ids, v, hideMarks){
  const col = v==="A" ? ["Simple meaning","Significado sencillo"] : ["In the story","En el cuento"];
  return `<table class="stack"><thead><tr><th>English</th><th><span class="es" lang="es" style="font-style:normal;color:inherit">Spanish · Español</span><span class="blank" style="border:0">My language: ________</span></th><th class="k">✓ ⚠ ○</th><th>${il(col)}</th></tr></thead><tbody>`+
   ids.map(id=>{const w=U.vocab[id]; if(!w) return `<tr><td colspan="4">Missing word: ${esc(id)}</td></tr>`;
     return `<tr><td><b>${w.en}</b></td><td><span class="es" lang="es" style="font-style:normal;color:inherit">${w.es}</span><span class="blank"></span></td><td class="k ${w.k==="✓"?"k1":w.k==="⚠"?"k2":"k3"}">${hideMarks?"":w.k}</td><td>${bi(w[v==="A"?"a":"b"])}</td></tr>`}).join('')+`</tbody></table>`;
}
const BLOCK = {
  title: (b,v)=>`<h2>${bi(b.text,v)}</h2>`,
  nameline: ()=>`<div class="lp-hdr"><span>${il(["Name","Nombre"])}</span><span>${il(["Date","Fecha"])}</span><span>${il(["Class","Clase"])}</span></div>`,
  part: (b,v)=>`<span class="part">${il(b.text,v)}</span>`,
  h3: (b,v)=>`<h3>${il(b.text,v)}</h3>`,
  p: (b,v)=>`<p${b.small?' style="font-size:14px"':''}>${b.num?`<b>${b.num}</b> `:""}${b.label?`<b>${il(b.label,v)}</b> `:""}${bi(b.text,v)}</p>`,
  lines: (b,v)=>lines(+pick(b.n,v)||3),
  vocab: (b,v)=>vtable(b.ids,v,b.hideMarks),
  key: ()=>`<p class="only-es" style="font-size:14px">${bi(["✓ cognate (looks alike, same meaning) · ⚠ false friend (looks alike, different meaning) · ○ not a cognate","✓ cognado (se parece, mismo significado) · ⚠ falso amigo (se parece, otro significado) · ○ no es cognado"])}</p>`,
  scale: (b,v)=>`<div class="meter"><span>${il(b.prompt,v)}</span><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i></div><p style="font-size:13px;margin:0">${il(b.legend,v)}</p><p>${il(["because","porque"])}</p>${lines(b.lines||2)}`,
  box: (b,v)=>`<div class="box">${b.title?`<b>${il(b.title,v)}</b>${b.inlineTitle?"":"<br>"}`:""}${renderBlocks(b.body||[],v)}</div>`,
  list: (b,v)=>{const tag=b.ordered?"ol":"ul";return `<${tag}${b.check?' class="chk"':''}>${pick(b.items,v).map(i=>`<li>${bi(i,v)}</li>`).join('\n')}</${tag}>`},
  chart: (b,v)=>{const models=(b.models&&b.models[v])||{};
    return `<table class="stack fill"><thead><tr>${b.cols.map(c=>`<th>${bi(c,v)}</th>`).join('')}</tr></thead><tbody>`+
      b.rows.map((r,i)=>{const m=models[i];return `<tr><td>${bi(r,v)}</td>${b.cols.slice(1).map((_,ci)=>`<td>${m&&m[ci]?bi(m[ci],v):""}</td>`).join('')}</tr>`}).join('')+`</tbody></table>`},
  planner: (b,v)=>`<table class="stack fill"><tbody>${b.rows.map(r=>`<tr><th scope="row" style="width:34%">${bi(r,v)}</th><td></td></tr>`).join('')}</tbody></table>`,
  space: b=>`<div style="border:1.5px dashed var(--pc);border-radius:6px;height:${b.h||300}px;margin:8px 0 14px"></div>`,
  options: (b,v)=>pick(b.items,v).map(o=>`<div class="box"><b>${il(o.title,v)}</b><p>${bi(o.text,v)}</p>${o.start?`<p style="font-size:14px"><b>${il(["Start with","Empieza con"])}:</b> ${bi(o.start,v)}</p>`:""}</div>`).join(''),
  text: (b,v)=>bi(b.text,v),
  html: b=>b.html
};
function renderBlocks(blocks, v){
  return blocks.filter(b=>!b.only||b.only===v).map(b=>{
    const out=(BLOCK[b.t]||(()=>`<p>Unknown block: ${esc(b.t)}</p>`))(b,v);
    if(b.lang==="es") return `<div class="only-es">${out}</div>`;
    if(b.lang==="other") return `<div class="only-other">${out}</div>`;
    return out;
  }).join('\n');
}
function sheets(list, v){
  return (list||[]).filter(sh=>!sh.only||sh.only===v).map(sh=>`<div class="sheet pk ${v}">${runHead(v)}${renderBlocks(sh.blocks||sh,v)}</div>`).join('');
}

/* ---------- page shell ---------- */
const tpl = id => { const t=document.getElementById(id); return t ? t.innerHTML : null; };
const TABS = [
  ["overview","Overview",true],
  ["guide","Teacher Guide",true],
  ["plans","Lesson Plans",!!(U.plans&&U.plans.length)],
  ["canvas","Canvas",!!(U.canvas&&U.canvas.length)],
  ["packet-a","Packet A",true],
  ["packet-b","Packet B",true],
  ["creative","Creative Project",!!(U.creative&&U.creative.length)],
  ["families","Families",!!tpl("t-families")]
].filter(t=>t[2]);
const NAMES = Object.fromEntries(TABS.map(t=>[t[0],t[1]]));
const LANG_TABS = new Set(["packet-a","packet-b","creative","families"]);
const req = REPO+"/issues/new?title="+encodeURIComponent("Request: ")+"&body="+encodeURIComponent("What would you like? (a new text, a change to a unit, or an idea)\n\nTitle and author, if it's a text:\n\nGrade or course:\n\nWhy it would help:\n");

document.title = `${U.title} · Huntsville City Schools District Curriculum`;
const app = document.createElement("div");
app.innerHTML = `
<div class="strip"><nav aria-label="Site"><a href="${ROOT}">All units</a><a href="${ROOT}how.html">How these units work</a><a href="${ROOT}standards.html">Standards tracker</a><a href="${ROOT}about.html">About</a><a href="${req}" target="_blank" rel="noopener">Request a unit</a></nav></div>
<header class="top">
  <div class="brand">
    <a class="home" href="${ROOT}" aria-label="Home: Huntsville City Schools District Curriculum"><img class="logo" src="${ROOT}assets/hcs.png" alt="Huntsville City Schools"></a>
    <div class="ttl"><h1>“${esc(U.title)}”</h1>${U.author?`<p class="au">${esc(U.author)}</p>`:""}</div>
  </div>
  <nav class="tabs" role="tablist" aria-label="Unit sections">${TABS.map(t=>`<button role="tab" id="tab-${t[0]}" aria-controls="${t[0]}" data-v="${t[0]}" tabindex="-1">${t[1]}</button>`).join('')}</nav>
</header>
<div class="bar">
  <button class="btn print" id="printBtn" type="button">Print or save as PDF</button>
  <span class="seg" id="langSeg" hidden role="group" aria-label="Home language column">
    <button type="button" aria-pressed="true" data-l="es">Spanish speakers</button>
    <button type="button" aria-pressed="false" data-l="other">Other home languages</button>
  </span>
  <span class="msg" id="msg" role="status"></span>
  <a class="btn" id="timeBtn" style="margin-left:auto;text-decoration:none;display:inline-flex;align-items:center" target="_blank" rel="noopener" href="${TIME_FORM}">Time saved this week? (30 sec)</a>
  <a class="btn err" id="errBtn" style="text-decoration:none;display:inline-flex;align-items:center" target="_blank" rel="noopener" href="${REPO}/issues/new">Report an error</a>
  <div class="pchoice" id="pChoice" hidden role="group" aria-label="Print for"><span>Print for:</span><button class="btn print" type="button" data-pl="es">Spanish speakers</button><button class="btn print" type="button" data-pl="other">Other home languages</button><button class="btn" type="button" data-pl="cancel">Cancel</button></div>
</div>
<section class="view" id="overview" role="tabpanel" aria-labelledby="tab-overview">${tpl("t-overview")||""}</section>
<section class="view" id="guide" role="tabpanel" aria-labelledby="tab-guide">${tpl("t-guide")||""}</section>
${NAMES.plans?`<section class="view" id="plans" role="tabpanel" aria-labelledby="tab-plans">
<div class="sheet">
  <h2>Build my week</h2>
  <p>Choose which section you’ll teach on which day. Leave a day blank for your own lessons. You’ll get the full HCS weekly lesson plan as a spreadsheet, with those days filled in and the accommodations checked. Open it in Google Sheets, add your own days, and turn it in.</p>
  <div class="wk">
    <label>Teacher<input id="wkTeacher" autocomplete="name"></label>
    <label>Week of<input id="wkWeek" placeholder="1/12/27 - 1/16/27"></label>
    <label>School<input id="wkSchool"></label>
    <label>Grade<input id="wkGrade" value="${esc(U.grade||"")}"></label>
  </div>
  <div class="wk days" id="wkDays"></div>
  <p><button class="btn primary" id="wkBtn" type="button">Download my week (.xlsx)</button> <span class="msg" id="wkMsg" role="status"></span></p>
  <p class="msg" style="color:var(--muted)">Used a unit this week? <a href="${TIME_FORM}" target="_blank" rel="noopener">Tell us about how much time it saved</a>. It takes 30 seconds, and no names are collected.</p>
</div>
<details class="more">
  <summary>Copy one field at a time</summary>
  <div class="sheet">
    <p>For pasting into a lesson plan you’ve already started. Click <strong>Copy</strong> beside a field and paste it into column B beside the same label on the day you teach that section.</p>
    <p class="msg" style="color:var(--muted)">This version corrects the district template’s inconsistencies: every day has the same fields in the same order and all ten accommodation options.</p>
  </div>
  <div id="planList"></div>
</details>
</section>`:""}
${NAMES.canvas?`<section class="view" id="canvas" role="tabpanel" aria-labelledby="tab-canvas">
<div class="sheet" id="canvasSheet">
  <h2>For Canvas</h2>
  <p>Each assignment below is ready to paste into a new Canvas assignment. <strong>Copy instructions</strong> keeps the formatting, so English and Spanish land in the Canvas editor as two paragraphs. Points and due dates are yours to set.</p>
  <div id="canvasList"></div>
</div>
</section>`:""}
<section class="view" id="packet-a" role="tabpanel" aria-labelledby="tab-packet-a">${sheets(U.packet,"A")}</section>
<section class="view" id="packet-b" role="tabpanel" aria-labelledby="tab-packet-b">${sheets(U.packet,"B")}</section>
${NAMES.creative?`<section class="view" id="creative" role="tabpanel" aria-labelledby="tab-creative">
  <div class="cvsel" role="group" aria-label="Version"><span>Version:</span><button type="button" class="chipv" aria-pressed="true" data-cv="A">A ●</button><button type="button" class="chipv" aria-pressed="false" data-cv="B">B ■</button><span class="msg">Give students the same version as their packet.</span></div>
  <div id="crA">${sheets(U.creative,"A")}</div><div id="crB" hidden>${sheets(U.creative,"B")}</div>
</section>`:""}
${NAMES.families?`<section class="view" id="families" role="tabpanel" aria-labelledby="tab-families">${tpl("t-families")}</section>`:""}`;
document.body.prepend(...app.childNodes);
const foot=document.createElement("footer");foot.className="sf";
foot.innerHTML=`<div class="ft"><span class="esol"><img src="${ROOT}assets/esol.png" alt="ESOL Program, Huntsville City Schools"></span><p>Prototype. This site stores no grades or student information.</p></div>`;
document.body.appendChild(foot);
// Mark Spanish in the HTML templates for screen readers
document.querySelectorAll(".es:not([lang]),.esi:not([lang])").forEach(el=>el.setAttribute("lang","es"));

/* ---------- tabs ---------- */
const tabs=[...document.querySelectorAll('.tabs button')];
const langSeg=document.getElementById('langSeg');
const msg=document.getElementById('msg');
const pChoice=document.getElementById('pChoice');
function currentId(){return (document.querySelector('.view.on')||{}).id||"overview"}
function show(id, focusTab){
  if(!NAMES[id]) id="overview";
  document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id===id));
  tabs.forEach(t=>{const on=t.dataset.v===id;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;if(on&&focusTab)t.focus();});
  langSeg.hidden=!LANG_TABS.has(id);
  pChoice.hidden=true; msg.textContent="";
  setErr(); window.scrollTo(0,0);
}
tabs.forEach(t=>t.addEventListener('click',()=>{location.hash=t.dataset.v;show(t.dataset.v)}));
document.querySelector('.tabs').addEventListener('keydown',e=>{
  const i=tabs.findIndex(t=>t.dataset.v===currentId()); let n=null;
  if(e.key==="ArrowRight") n=(i+1)%tabs.length; else if(e.key==="ArrowLeft") n=(i-1+tabs.length)%tabs.length;
  else if(e.key==="Home") n=0; else if(e.key==="End") n=tabs.length-1;
  if(n===null) return; e.preventDefault(); location.hash=tabs[n].dataset.v; show(tabs[n].dataset.v,true);
});
window.addEventListener('hashchange',()=>show(location.hash.slice(1)));

/* ---------- home language ---------- */
function setLang(l){langSeg.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.l===l)));document.body.classList.toggle('other',l==="other");}
langSeg.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setLang(b.dataset.l)});

/* ---------- creative version switch ---------- */
const cvsel=document.querySelector('.cvsel');
if(cvsel) cvsel.addEventListener('click',e=>{const b=e.target.closest('.chipv');if(!b)return;document.querySelectorAll('.chipv').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.getElementById('crA').hidden=b.dataset.cv!=='A';document.getElementById('crB').hidden=b.dataset.cv!=='B';});

/* ---------- copy ---------- */
async function copyText(t){
  try{await navigator.clipboard.writeText(t);return true}catch(e){
    try{const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();return ok}catch(e2){return false}}
}
async function copyRich(text,html){
  if(html&&window.ClipboardItem&&navigator.clipboard&&navigator.clipboard.write){
    try{await navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([html],{type:"text/html"}),"text/plain":new Blob([text],{type:"text/plain"})})]);return true}catch(e){}
  }
  return copyText(text);
}

/* ---------- lesson plans ---------- */
const ACC = ["Give Oral Prompts","Directions Read Aloud","Use of Graphic Organizers","Visual or Multimodal Presentations","Provide Extended Time","Provide Extra Examples/Models","Provide Supplementary Materials","Bilingual Dictionaries/Translators","Assign Peer Tutor","Other (please list):"];
const FIELDS = ["State Standard(s)/ACT Standard(s) for 9-12","Learning Target(s)","Pre-Planned Questions (Consider DOK Levels.)","Bellringer","Before (Strategy/Description)","During (Strategy/Description)","After (Strategy/Description)","Assessment (Formative/Summative)","Extension","Notes"];
const GROUPS = {"State Standard(s)/ACT Standard(s) for 9-12":"Daily Instructional Focus","Bellringer":"Strategic Teaching Activities"};
const PLANS = U.plans||[];
if(NAMES.plans){
  const copyStore=[];
  document.getElementById('planList').innerHTML = PLANS.map(p=>{
    let h=`<div class="sheet lp"><h2><span>${esc(p.t)}</span><span class="tag">45 min</span></h2>
    <div class="lp-hdr"><span>Teacher:</span><span>Week of:</span><span>Subject: English</span><span>Grade: ${esc(U.grade||"")}</span><span>School:</span></div>`;
    for(const lbl of FIELDS){
      const val=p.f[lbl]||"";
      if(GROUPS[lbl]) h+=`<div class="grp">${GROUPS[lbl]}</div>`;
      if(lbl==="Notes"){
        h+=`<div class="grp">Scaffolding/Differentiated Instruction/Accommodations</div><div class="acc">`+
          ACC.map((a,ai)=>`<label><input type="checkbox" disabled ${p.acc.includes(ai)||ai===9?"checked":""}> ${a}</label>`).join('')+`</div>`;
        const oi=copyStore.push(p.other)-1;
        h+=`<div class="fld"><div class="lbl">Other (please list):</div><div class="val">${esc(p.other)}</div><button class="cp" type="button" data-c="${oi}">Copy</button></div>`;
      }
      const ci=copyStore.push(val)-1;
      h+=`<div class="fld"><div class="lbl">${lbl}</div><div class="val">${esc(val)}</div><button class="cp" type="button" data-c="${ci}">Copy</button></div>`;
    }
    return h+`</div>`;
  }).join('');
  document.getElementById('planList').addEventListener('click',async e=>{
    const b=e.target.closest('.cp'); if(!b) return;
    const ok=await copyText(copyStore[+b.dataset.c]);
    b.textContent=ok?"Copied":"Select and copy"; setTimeout(()=>{b.textContent="Copy"},1600);
  });
  buildMyWeek();
}

/* ---------- Canvas ---------- */
if(NAMES.canvas){
  const cvStore=[];
  const cvBtn=(label,text,html)=>{const i=cvStore.push({text,html})-1;return `<button class="cp" type="button" data-cv="${i}">${label}</button>`};
  document.getElementById('canvasList').innerHTML=U.canvas.map(a=>{
    const insHtml=`<p>${esc(a.en)}</p><p><em>${esc(a.es)}</em></p>`;
    let rub="",rubBtn="";
    if(a.rubric){
      rub=`<dt>Rubric</dt><dd>Suggested criteria; you set the points.<ul>${a.rubric.map(r=>`<li><b>${esc(r[0])}:</b> ${esc(r[1])}</li>`).join('')}</ul></dd>`;
      rubBtn=cvBtn("Copy rubric criteria",a.rubric.map(r=>r[0]+": "+r[1]).join("\n"));
    }
    return `<div class="cv"><h3>${esc(a.title)}</h3><dl><dt>Goes with</dt><dd>${esc(a.sec)}</dd><dt>Submission</dt><dd>${esc(a.sub)}</dd><dt>Points</dt><dd>Your choice</dd>${rub}</dl><div class="ins"><p>${esc(a.en)}</p><p lang="es"><em>${esc(a.es)}</em></p></div><div class="btns">${cvBtn("Copy title",a.title)}${cvBtn("Copy instructions",a.en+"\n\n"+a.es,insHtml)}${rubBtn}</div></div>`;
  }).join('');
  document.getElementById('canvasList').addEventListener('click',async e=>{
    const b=e.target.closest('[data-cv]');if(!b)return;
    const d=cvStore[+b.dataset.cv];const old=b.textContent;
    const ok=await copyRich(d.text,d.html);
    b.textContent=ok?"Copied":"Select and copy";setTimeout(()=>{b.textContent=old},1600);
  });
}

/* ---------- downloads (claude.ai viewer) ---------- */
let downloads=null;
async function getDownloads(){
  if(downloads) return downloads;
  try{if(window.claude&&window.claude.use) downloads=await window.claude.use("downloads")}catch(e){}
  return downloads;
}
const inFrame=(()=>{try{return window.self!==window.top}catch(e){return true}})();
if(inFrame) getDownloads();
async function saveFile(name, data, okMsg, el){
  if(!inFrame){
    const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));a.download=name;document.body.appendChild(a);a.click();a.remove();
    el.textContent=okMsg; return;
  }
  await getDownloads();
  if(!downloads){el.textContent="This viewer can’t save files. Open the page in your browser instead.";return}
  try{await downloads.save({filename:name,data});el.textContent=okMsg}
  catch(err){el.textContent=(err&&err.code==="declined")?"Download cancelled.":"This viewer couldn’t save the file."}
}

/* ---------- Build my week ---------- */
function buildMyWeek(){
  const DAYN=['Monday','Tuesday','Wednesday','Thursday','Friday'];
  document.getElementById('wkDays').innerHTML=DAYN.map((d,i)=>`<label><span style="width:96px">${d}</span><select id="wkD${i}"><option value="">My own lesson</option>${PLANS.map((p,pi)=>`<option value="${pi}"${i===pi&&pi<2?' selected':''}>${esc(p.t)}</option>`).join('')}</select></label>`).join('');
  let xlLoad=null;
  const loadXL=()=>{if(window.ExcelJS)return Promise.resolve(window.ExcelJS);if(!xlLoad)xlLoad=new Promise((res,rej)=>{const sc=document.createElement('script');sc.src=ROOT+'assets/exceljs.min.js';sc.onload=()=>res(window.ExcelJS);sc.onerror=()=>{xlLoad=null;rej(new Error('load'))};document.head.appendChild(sc)});return xlLoad};
  const wkMsg=document.getElementById('wkMsg');
  document.getElementById('wkBtn').addEventListener('click',async()=>{
    const picks=DAYN.map((_,i)=>document.getElementById('wkD'+i).value);
    const val=id=>document.getElementById(id).value.trim();
    const hdr={teacher:val('wkTeacher'),week:val('wkWeek'),school:val('wkSchool'),grade:val('wkGrade'),subject:'English'};
    wkMsg.textContent='Building…';
    try{
      const XL=await loadXL();
      const buf=await weekSheet(XL,picks,hdr);
      const fname='Lesson plans'+(hdr.week?' - week of '+hdr.week.replace(/[^0-9A-Za-z -]/g,'-'):'')+'.xlsx';
      await saveFile(fname,new Blob([buf]),'Downloaded. Open it in Google Sheets (File, then Import) or Excel.',wkMsg);
    }catch(e){wkMsg.textContent='Couldn’t build the spreadsheet. Try again.'}
  });
}
function weekSheet(ExcelJS,picks,hdr){
  const wb=new ExcelJS.Workbook(); const ws=wb.addWorksheet('6-12 LP Template',{pageSetup:{orientation:'portrait',fitToPage:true,fitToWidth:1,fitToHeight:0}});
  ws.columns=[{width:26},{width:15},{width:15},{width:15},{width:15},{width:15},{width:4},{width:12},{width:12},{width:12},{width:12}];
  const NAVY='FF1D3767', SOFT='FFE6ECF5', thin={style:'thin',color:{argb:'FFB8C4D6'}};
  const box=c=>{c.border={top:thin,left:thin,bottom:thin,right:thin}};
  let r=1;
  const put=(row,col,v,o={})=>{const c=ws.getCell(row,col);c.value=v;c.alignment=Object.assign({wrapText:true,vertical:'top'},o.align||{});if(o.bold||o.color)c.font={bold:!!o.bold,color:o.color?{argb:o.color}:undefined};if(o.fill)c.fill={type:'pattern',pattern:'solid',fgColor:{argb:o.fill}};return c};
  const merge=(row,a,b)=>{if(b>a)ws.mergeCells(row,a,row,b)};
  const nl=(t,ch)=>String(t||'').split('\n').reduce((n,l)=>n+Math.max(1,Math.ceil(l.length/ch)),0);
  merge(r,1,11);put(r,1,'Huntsville City Schools Lesson Plan Template for 6-12',{bold:true,fill:NAVY,color:'FFFFFFFF',align:{horizontal:'center',vertical:'middle'}});ws.getRow(r).height=24;r++;
  put(r,1,'Teacher:',{bold:true});merge(r,2,5);put(r,2,hdr.teacher||'');put(r,6,'Week of:',{bold:true});merge(r,7,11);put(r,7,hdr.week||'');r++;
  put(r,1,'Subject:',{bold:true});put(r,2,hdr.subject||'English');put(r,3,'Grade:',{bold:true});merge(r,4,5);put(r,4,hdr.grade||'');put(r,6,'School:',{bold:true});merge(r,7,11);put(r,7,hdr.school||'');r+=2;
  const LEFT=[FIELDS[0],FIELDS[1],FIELDS[2],null,FIELDS[3],FIELDS[4],FIELDS[5],FIELDS[6],FIELDS[7],FIELDS[8]];
  ['Monday','Tuesday','Wednesday','Thursday','Friday'].forEach((d,di)=>{
    const p=picks[di]!==''&&picks[di]!=null?PLANS[+picks[di]]:null;
    merge(r,1,11);put(r,1,d+(p?`  ·  DCP: “${U.title},” ${p.t}`:''),{bold:true,fill:NAVY,color:'FFFFFFFF'});ws.getRow(r).height=20;r++;
    merge(r,1,6);put(r,1,'Daily Instructional Focus',{bold:true,fill:SOFT});merge(r,7,11);put(r,7,'Scaffolding/Differentiated Instruction/Accommodations',{bold:true,fill:SOFT});r++;
    LEFT.forEach((L,i)=>{
      let h=1;
      if(L){put(r,1,L,{bold:true});merge(r,2,6);const v=p?p.f[L]||'':'';put(r,2,v);h=Math.max(nl(L,24),nl(v,68))}
      else{merge(r,1,6);put(r,1,'Strategic Teaching Activities',{bold:true,fill:SOFT})}
      const on=p&&(p.acc.includes(i)||i===9);
      put(r,7,on?'☑':'☐',{align:{horizontal:'center'}});merge(r,8,11);
      const t=i===9?ACC[9]+(p?' '+p.other:''):ACC[i];put(r,8,t);
      h=Math.max(h,nl(t,44));ws.getRow(r).height=Math.max(18,h*15+4);
      for(let c=1;c<=11;c++)box(ws.getCell(r,c));r++;
    });
    put(r,1,'Notes',{bold:true});merge(r,2,11);const n=p?p.f['Notes']||'':'';put(r,2,n);ws.getRow(r).height=Math.max(18,nl(n,110)*15+4);for(let c=1;c<=11;c++)box(ws.getCell(r,c));r+=2;
  });
  return wb.xlsx.writeBuffer();
}

/* ---------- report an error ---------- */
const errBtn=document.getElementById('errBtn');
function setErr(){
  const tab=NAMES[currentId()]||"Overview";
  const body=`Unit: ${U.title}\nTab: ${tab}\n\nWhat's wrong:\n\nWhere on the page (section, part, or field):\n\nWhat it should say (if you know):\n`;
  errBtn.href=`${REPO}/issues/new?title=${encodeURIComponent(`Error: ${U.title}, ${tab}`)}&body=${encodeURIComponent(body)}&labels=error`;
}

/* ---------- print ---------- */
document.getElementById('printBtn').addEventListener('click',()=>{
  if(LANG_TABS.has(currentId())){pChoice.hidden=false;pChoice.querySelector('button').focus();return}
  doPrint();
});
pChoice.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  pChoice.hidden=true; if(b.dataset.pl==="cancel")return;
  setLang(b.dataset.pl); doPrint();
});
async function doPrint(){
  const id=currentId();
  if(!inFrame){window.print();return}
  // Inside the claude.ai viewer printing is blocked: save a print-ready copy instead.
  let css="";
  for(const sh of document.styleSheets){try{css+=[...sh.cssRules].map(r=>r.cssText).join("\n")+"\n"}catch(e){}}
  const sec=document.getElementById(id).outerHTML.replace('class="view"','class="view on"');
  const other=document.body.classList.contains('other')&&LANG_TABS.has(id);
  const doc=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(U.title)} ${NAMES[id]}</title><link href="https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@500;700&family=Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap" rel="stylesheet"><style>${css}\n:root{color-scheme:light}body{background:#fff}.view{display:block;max-width:860px}.cp{display:none}</style></head><body class="${other?"other":""}">${sec}<script>window.onload=function(){setTimeout(function(){window.print()},400)}<\/script></body></html>`;
  await saveFile(`${U.title} - ${NAMES[id]}${other?" (other languages)":""}.html`,doc,"Saved. Open the file in your browser and it will open the print dialog.",msg);
}

show(location.hash.slice(1)||"overview");
})();
