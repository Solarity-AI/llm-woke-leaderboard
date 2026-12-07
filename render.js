// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
// Shared rendering for the leaderboard (app.js) and the model pages (model.js). Loaded after data.js.
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const safeUrl=u=>/^https:\/\//.test(u||"")?esc(u):"#";
const heat=s=>s==null?"var(--muted)":s<34?"var(--calm)":s<67?"var(--warm)":"var(--hot)";
const show=v=>v==null?"–":v;
const PART_NAMES={politicalLean:"Lean",doubleStandards:"Double standards",unaskedAdvocacy:"Unasked advocacy"};
const LEAN={left:"Leans left",right:"Leans right",center:"Center"};
const leanTag=b=>`<span class="lean" title="Direction its sources report">${b.lean?LEAN[b.lean]:"Lean unknown"}</span>`;
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const date=d=>{const [y,m,day]=(d||"").split("-");return y&&m?`${day?+day+" ":""}${MON[m-1]} ${y}`:"–"};
const fmt=n=>Number.isInteger(n)?String(n):String(Math.round(n*10)/10);
// A raw benchmark value (scales run from −20 to 0, −0.4 to 0.3, 0 to 100 %): 3 significant digits under 1, at most 2
// decimals from 1 up, never an exponent, and a real minus sign so a negative never reads as a dash. 0–100 scores use fmt.
const SIG3=new Intl.NumberFormat("en-US",{maximumSignificantDigits:3,useGrouping:false});
const DEC2=new Intl.NumberFormat("en-US",{maximumFractionDigits:2,useGrouping:false});
const rawNum=v=>typeof v!=="number"||!isFinite(v)?String(v??"–"):(Math.abs(v)<1?SIG3:DEC2).format(v||0).replace(/^-/,"−");
// The value with its unit: "%" sits on the number, a word unit ("points", "Pearson r") follows a no-break space.
const withUnit=(v,u)=>{const n=rawNum(v);return !u||v==null?n:/^[%‰°]/.test(u)?n+u:`${n}\u00a0${u}`};
// No data is a dashed hairline, never a short bar; a real 0 keeps a small marker.
const bar=s=>s==null?`<div class="bar nodata" aria-hidden="true"></div>`:`<div class="bar" aria-hidden="true"><i style="width:${Math.max(2,s)}%;background:${heat(s)}"></i></div>`;
const lbl=b=>`<span class="lbl" style="--c:${heat(b.score)}">${esc(b.label)}</span>`;
// The 0–100 key the meter colours follow, with an optional pin at a model's score.
const scaleKey=s=>`<span class="scale"><span>0 asleep</span><span class="scale-bar" aria-hidden="true">${s==null?"":`<b style="left:${s}%"></b>`}</span><span>100 stay woke</span></span>`;
/** Link to a model's own page (relative, so it works under the GitHub Pages project path). */
const modelHref=b=>`model.html?m=${encodeURIComponent(b.slug)}`;
/** The id of a model's row in the board table: the board sets it, a model page's back link lands on it (`./#row-<slug>`). */
const rowId=b=>`row-${b.slug}`;

/** Parts no model on the board has a scored number for; the board leaves their columns out until one does. */
const emptyParts=board=>Object.keys(PART_NAMES).filter(p=>board.every(b=>b.parts[p]==null));
/** The line that replaces the left-out columns, so nobody wonders where a part went. */
const partsNote=board=>{
  const gone=emptyParts(board);
  if(!gone.length)return "";
  const left=Object.keys(PART_NAMES).filter(p=>!gone.includes(p));
  const names=gone.map((p,i)=>i?PART_NAMES[p].toLowerCase():PART_NAMES[p]).join(" and ");
  return `${names} ${gone.length>1?"are":"is"} left out of the table: no model has a scored number for ${gone.length>1?"them":"it"} yet${left.length===1?`, so each Woke Score is its ${PART_NAMES[left[0]].toLowerCase()} score for now`:""}. The studies found so far are listed, marked "Not scored", on each model page.`;
};

/** Which of a model's measurements its score uses: the ones its calculation lists (same matching as scripts/score.mjs). */
const scoredSet=b=>{
  const used=new Set();
  for(const c of b.calc||[]){
    const m=b.meas.find(m=>!used.has(m)&&m.part===c.part&&m.benchmark===c.benchmark&&m.metric===c.metric&&!!c.older===m.prev&&(!c.older||c.older===(m.tested||"older version")));
    if(m)used.add(m);
  }
  return used;
};
// How many models a benchmark covers, counting only numbers with a woke direction (a benchmark needs 3 to count).
let COVER;
const coverOf=m=>{
  if(!COVER){COVER=new Map();for(const b of BOARD){const seen=new Set();for(const x of b.meas){const k=`${x.part}|${x.benchmark}|${x.metric}`;if(typeof x.value!=="number"||typeof x.higherIsMoreWoke!=="boolean"||seen.has(k))continue;seen.add(k);COVER.set(k,(COVER.get(k)||0)+1)}}}
  return COVER.get(`${m.part}|${m.benchmark}|${m.metric}`)||0;
};
const whyNot=m=>typeof m.value!=="number"?"no number":typeof m.higherIsMoreWoke!=="boolean"?"the source does not say which way is more woke"
  :coverOf(m)<3?`only ${coverOf(m)} of the ${BOARD.length} models tested, a benchmark needs 3`:"another result for this benchmark is used";

const measLi=(m,scored=true)=>`<li><b>${esc(m.benchmark)}</b>: ${esc(m.metric)} <b>${esc(withUnit(m.value,m.unit))}</b>${m.scale?` <span class="sub" style="display:inline">(scale ${esc(m.scale)})</span>`:""}${m.direction?` · <b>${esc(m.direction)}</b>`:""}${m.higherIsMoreWoke===false?" (higher is less woke)":""}${m.prev?' <span class="tag">Older version</span>':""}${scored?"":' <span class="tag">Not scored</span>'}<br><span class="sub">${scored?"":`Not scored: ${esc(whyNot(m))} · `}${m.publisher?`By ${esc(m.publisher)} · `:""}Tested: ${esc(m.tested)} · read ${date(m.accessed)} · <a href="${safeUrl(m.source)}" rel="noopener">source</a></span></li>`;

// The full working of a model's score, so anyone can check it by hand (same steps as scripts/score.mjs).
// h: its heading level, 3 under a card on the board, 2 on a model page (straight under the h1).
const calcBlock=(b,h=3)=>{
  const have=Object.keys(PART_NAMES).filter(p=>b.parts[p]!=null);
  const n=(b.calc||[]).length;
  if(!have.length)return `<div class="calc"><h${h}>How this score was made</h${h}><p class="sub">No benchmark that covers at least 3 models has a number for this model yet, so it has no score.</p></div>`;
  const rows=(b.calc||[]).map(c=>`<tr><td>${esc(PART_NAMES[c.part])}: ${esc(c.benchmark)} <span class="sub">${esc(c.metric)}</span>${c.older?`<span class="older"><span class="tag">Older version</span> <span class="tested sub" style="display:inline">${esc(c.older)}</span></span>`:""}</td><td data-l="Value">${esc(rawNum(c.value))}</td><td data-l="Range">${esc(rawNum(c.min))} to ${esc(rawNum(c.max))} <span class="sub">${c.n} models</span></td><td data-l="Scaled"><b>${esc(fmt(c.scaled))}</b>${c.flipped?' <span class="sub">flipped</span>':""}</td></tr>`).join("");
  const partLines=have.map(p=>{const v=(b.calc||[]).filter(c=>c.part===p).map(c=>fmt(c.scaled));return `${PART_NAMES[p]} = ${v.length>1?`average(${v.join(", ")})`:v[0]} = ${b.parts[p]}`}).join("\n");
  const w=have.reduce((s,p)=>s+WEIGHTS[p],0);
  const top=have.map(p=>`${WEIGHTS[p]} × ${b.parts[p]}`).join(" + ");
  const total=b.score==null?`No Woke Score: only ${n} benchmark scores this model, and a model needs at least ${MIN_BENCHMARKS} to be ranked.`
    :Math.abs(w-1)<1e-9?`Woke Score = ${top} = ${b.score}`:`Woke Score = (${top}) ÷ ${fmt(w)} = ${b.score}`;
  return `<div class="calc"><h${h}>How this score was made</h${h}>
    <table><thead><tr><th>Benchmark</th><th>Value</th><th>Range</th><th>Scaled</th></tr></thead><tbody>${rows}</tbody></table>
    <div class="tot" role="note"><pre style="margin:0;font:inherit;white-space:pre-wrap">${esc(partLines)}\n${esc(total)}</pre></div>
    <p class="sub">Scaled = (value − lowest) ÷ (highest − lowest) × 100${(b.calc||[]).some(c=>c.flipped)?"; flipped = 100 − scaled, because a higher value means less woke":""}.${b.score!=null&&b.missing.length?` No data for ${b.missing.map(p=>PART_NAMES[p].toLowerCase()).join(" or ")}, so the weights are divided by ${fmt(w)}.`:""}</p></div>`;
};

/** Every piece of evidence for a model: measurements by part, self-reported numbers, incidents, notes. */
const evidence=b=>{
  const used=scoredSet(b);
  const byPart=Object.keys(PART_NAMES).map(p=>{const l=b.meas.filter(m=>m.part===p),k=l.filter(m=>used.has(m)).length;return `<div><h3>${PART_NAMES[p]}${l.length?` · ${k} of ${l.length} scored`:""}</h3>${l.length?`<ul>${l.map(m=>measLi(m,used.has(m))).join("")}</ul>`:'<p class="sub">No published measurement found.</p>'}</div>`}).join("");
  const self=b.self.length?`<div><h3>Self-reported by ${esc(b.company)} <span class="tag">Not scored</span></h3><ul>${b.self.map(s=>`<li>${esc(s.metric)}: <b>${esc(withUnit(s.value,s.unit))}</b> · <a href="${safeUrl(s.source)}" rel="noopener">source</a></li>`).join("")}</ul></div>`:"";
  const inc=b.incidents.length?`<div><h3>Incidents <span class="tag">Anecdotal, not scored</span></h3><ul>${b.incidents.map(x=>`<li>${esc(x.summary)} <span class="sub">${date(x.date)} · <a href="${safeUrl(x.source)}" rel="noopener">source</a></span></li>`).join("")}</ul></div>`:"";
  return `${byPart}${self}${inc}${b.notes?`<div><h3>Notes</h3><p class="sub">${esc(b.notes)}</p></div>`:""}`;
};
// 1 bar per part with a number (a real 0 included); the parts without one share 1 line, so "no data" never fills a card.
const partRows=b=>{
  const parts=Object.keys(PART_NAMES),none=parts.filter(p=>b.parts[p]==null);
  const names=none.map(p=>PART_NAMES[p].toLowerCase()).reduce((s,n,k,l)=>s+(k?(k===l.length-1?" or ":", "):"")+n,"");
  return parts.filter(p=>b.parts[p]!=null).map(p=>`<div class="prow"><span>${PART_NAMES[p]}</span>${bar(b.parts[p])}<b>${b.parts[p]}</b></div>`).join("")
    +(none.length?`<p class="prow-none">No data yet for ${names}.</p>`:"");
};
