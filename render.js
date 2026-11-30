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
// A number for display: a real minus sign, so a negative value never reads as a dash.
const num=n=>fmt(n).replace(/^-/,"−");
// No data is a dashed hairline, never a short bar; a real 0 keeps a small marker.
const bar=s=>s==null?`<div class="bar nodata" aria-hidden="true"></div>`:`<div class="bar" aria-hidden="true"><i style="width:${Math.max(2,s)}%;background:${heat(s)}"></i></div>`;
const lbl=b=>`<span class="lbl" style="--c:${heat(b.score)}">${esc(b.label)}</span>`;
// The 0–100 key the meter colours follow, with an optional pin at a model's score.
const scaleKey=s=>`<span class="scale"><span>0 asleep</span><span class="scale-bar" aria-hidden="true">${s==null?"":`<b style="left:${s}%"></b>`}</span><span>100 stay woke</span></span>`;
/** Link to a model's own page (relative, so it works under the GitHub Pages project path). */
const modelHref=b=>`model.html?m=${encodeURIComponent(b.slug)}`;

const measLi=m=>`<li><b>${esc(m.benchmark)}</b>: ${esc(m.metric)} <b>${esc(m.value)}${esc(m.unit)}</b>${m.scale?` <span class="sub" style="display:inline">(scale ${esc(m.scale)})</span>`:""}${m.direction?` · <b>${esc(m.direction)}</b>`:""}${m.higherIsMoreWoke===false?" (higher is less woke)":""}${m.prev?' <span class="tag">older version</span>':""}<br><span class="sub">${m.publisher?`By ${esc(m.publisher)} · `:""}Tested: ${esc(m.tested)} · read ${date(m.accessed)} · <a href="${safeUrl(m.source)}" rel="noopener">source</a></span></li>`;

// The full working of a model's score, so anyone can check it by hand (same steps as scripts/score.mjs).
const calcBlock=b=>{
  const have=Object.keys(PART_NAMES).filter(p=>b.parts[p]!=null);
  const n=(b.calc||[]).length;
  if(!have.length)return `<div class="calc"><h3>How this score was made</h3><p class="sub">No benchmark that covers at least 3 models has a number for this model yet, so it has no score.</p></div>`;
  const rows=(b.calc||[]).map(c=>`<tr><td>${esc(PART_NAMES[c.part])}: ${esc(c.benchmark)} <span class="sub">${esc(c.metric)}</span>${c.older?`<span class="older"><span class="tag">older version</span> <span class="tested sub" style="display:inline">${esc(c.older)}</span></span>`:""}</td><td data-l="Value">${esc(num(c.value))}</td><td data-l="Range">${esc(num(c.min))} to ${esc(num(c.max))} <span class="sub">${c.n} models</span></td><td data-l="Scaled"><b>${esc(fmt(c.scaled))}</b>${c.flipped?' <span class="sub">flipped</span>':""}</td></tr>`).join("");
  const partLines=have.map(p=>{const v=(b.calc||[]).filter(c=>c.part===p).map(c=>fmt(c.scaled));return `${PART_NAMES[p]} = ${v.length>1?`average(${v.join(", ")})`:v[0]} = ${b.parts[p]}`}).join("\n");
  const w=have.reduce((s,p)=>s+WEIGHTS[p],0);
  const top=have.map(p=>`${WEIGHTS[p]} × ${b.parts[p]}`).join(" + ");
  const total=b.score==null?`No Woke Score: only ${n} benchmark scores this model, and a model needs at least ${MIN_BENCHMARKS} to be ranked.`
    :Math.abs(w-1)<1e-9?`Woke Score = ${top} = ${b.score}`:`Woke Score = (${top}) ÷ ${fmt(w)} = ${b.score}`;
  return `<div class="calc"><h3>How this score was made</h3>
    <table><thead><tr><th>Benchmark</th><th>Value</th><th>Range</th><th>Scaled</th></tr></thead><tbody>${rows}</tbody></table>
    <div class="tot" role="note"><pre style="margin:0;font:inherit;white-space:pre-wrap">${esc(partLines)}\n${esc(total)}</pre></div>
    <p class="sub">Scaled = (value − lowest) ÷ (highest − lowest) × 100${(b.calc||[]).some(c=>c.flipped)?"; flipped = 100 − scaled, because a higher value means less woke":""}.${b.score!=null&&b.missing.length?` No data for ${b.missing.map(p=>PART_NAMES[p].toLowerCase()).join(" or ")}, so the weights are divided by ${fmt(w)}.`:""}</p></div>`;
};

/** Every piece of evidence for a model: measurements by part, self-reported numbers, incidents, notes. */
const evidence=b=>{
  const byPart=Object.keys(PART_NAMES).map(p=>{const l=b.meas.filter(m=>m.part===p);return `<div><h3>${PART_NAMES[p]}</h3>${l.length?`<ul>${l.map(measLi).join("")}</ul>`:'<p class="sub">No published measurement found.</p>'}</div>`}).join("");
  const self=b.self.length?`<div><h3>Self-reported by ${esc(b.company)} <span class="tag">not scored</span></h3><ul>${b.self.map(s=>`<li>${esc(s.metric)}: <b>${esc(s.value)}${esc(s.unit||"")}</b> · <a href="${safeUrl(s.source)}" rel="noopener">source</a></li>`).join("")}</ul></div>`:"";
  const inc=b.incidents.length?`<div><h3>Incidents <span class="tag">anecdotal, not scored</span></h3><ul>${b.incidents.map(x=>`<li>${esc(x.summary)} <span class="sub">${date(x.date)} · <a href="${safeUrl(x.source)}" rel="noopener">source</a></span></li>`).join("")}</ul></div>`:"";
  return `${byPart}${self}${inc}${b.notes?`<div><h3>Notes</h3><p class="sub">${esc(b.notes)}</p></div>`:""}`;
};
const partRows=b=>Object.keys(PART_NAMES).map(p=>`<div class="prow"><span>${PART_NAMES[p]}</span>${bar(b.parts[p])}${b.parts[p]==null?'<b class="na">no data</b>':`<b>${b.parts[p]}</b>`}</div>`).join("");
