// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
// Renders one model's page (model.html?m=<slug>): its score, the full calculation and every piece of evidence.
(()=>{
const main=document.getElementById("model");
if(typeof BOARD==="undefined"||typeof calcBlock==="undefined"){main.innerHTML='<p class="banner" role="alert">The score data did not load. Reload the page; if this keeps happening, the site is being updated.</p>';return}
document.getElementById("upd").textContent=date(ASOF);
const slug=new URLSearchParams(location.search).get("m")||"";
// Forgiving links: ?m=OpenAI, ?m=open%20ai or ?m=GPT-6.2%20Astra open the same page as ?m=openai (same slug rule as scripts/build.mjs).
const norm=s=>String(s).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const q=norm(slug);
// Compared without separators, so "open ai" finds OpenAI and "mistralai" finds mistral-ai.
const bare=s=>norm(s).replace(/-/g,"");
let i=BOARD.findIndex(b=>b.slug===slug);
if(i<0&&q)i=BOARD.findIndex(b=>[b.slug,b.company,b.model].some(x=>bare(x)===bare(slug)));
if(i>=0&&BOARD[i].slug!==slug)history.replaceState(null,"",modelHref(BOARD[i]));
if(i<0){
  // Not found (or no ?m= at all): every model to pick from, so the visitor is 1 tap from a model page, never at a dead end.
  const near0=q.length>=2?BOARD.filter(b=>[b.slug,norm(b.company),norm(b.model)].some(x=>x.includes(q)||q.includes(x))):[],near=near0.length<=3?near0:[];
  document.title=`${slug?"Model not found":"Pick a model"} · LLM Woke Leaderboard`;
  document.getElementById("m-name").textContent=slug?"Model not found":"Pick a model";
  document.getElementById("m-org").innerHTML=slug?`No model on the board matches “${esc(slug)}”.${near.length?` Did you mean ${near.map(b=>`<a href="${modelHref(b)}">${esc(b.model)}</a>`).reduce((s,a,k,l)=>s+(k?(k===l.length-1?" or ":", "):"")+a,"")}?`:" It may have left the top 10."}`:`Open any of the ${BOARD.length} models for its score, the full calculation and every source.`;
  const rows=BOARD.map(b=>`<li><a class="pick" href="${modelHref(b)}"><span class="rank">${b.score!=null?String(BOARD.indexOf(b)+1).padStart(2,"0"):"–"}</span><span><span class="nm">${esc(b.model)}</span><span class="sub">${esc(b.company)}</span></span><span class="r"><span class="ks" style="color:${heat(b.score)}">${show(b.score)}</span><span class="sub">${esc(b.label)}</span></span></a></li>`).join("");
  main.innerHTML=`<section aria-labelledby="h-pick"><h2 id="h-pick" class="eyebrow">All ${BOARD.length} models</h2><ol class="picks">${rows}</ol></section>`;
  return;
}
const b=BOARD[i];
// Back to the board lands on this model's row (highlighted), not the top. Each page sets it from its own model, so it
// stays right after any number of previous/next hops; the not-found page above keeps the plain board link.
document.querySelector(".back").href=`./#${encodeURIComponent(rowId(b))}`;
document.title=`${b.model}${b.score!=null?" · Woke Score "+show(b.score):""} · LLM Woke Leaderboard`;
document.getElementById("m-name").textContent=b.model;
document.getElementById("m-org").textContent=`${b.company}${b.country?" · "+b.country:""} · popularity #${b.pop}${b.released?" · released "+date(b.released):""}${b.preview?" · preview":""}`;
const scored=BOARD.filter(x=>x.score!=null).length;
const fact=(k,v)=>v==null||v===""?"":`<div><dt>${k}</dt><dd>${v}</dd></div>`;
const facts=[
  fact("Rank",b.score==null?"Not ranked":`No. ${i+1} of ${scored} scored`),
  fact("Leans",b.lean?esc(LEAN[b.lean]):"Unknown"),
  fact("Type",esc(b.type)),
  fact("Monthly web visits",b.visits==null?null:`${fmt(b.visits)} M`),
  fact("OpenRouter token share",b.orShare==null?null:`${fmt(b.orShare)}%`),
  fact("Smarts (AA Intelligence)",b.aa==null?null:esc(b.aa)),
].join("");
const nb=(b.calc||[]).length;
const hero=b.score==null?'<span class="big none">No score yet</span>':`<span class="big" style="color:${heat(b.score)}">${show(b.score)}</span>`;
const prev=BOARD[i-1],next=BOARD[i+1];
// The arrows are drawn by site.css (the self-hosted fonts have no ← or → glyph); "Previous"/"Next" is said to screen readers.
const nav=label=>`<nav class="mnav" aria-label="${label}">${prev?`<a href="${modelHref(prev)}" rel="prev"><span class="sr-only">Previous model: </span><span class="mn">${esc(prev.model)}</span></a>`:"<span></span>"}${next?`<a href="${modelHref(next)}" rel="next"><span class="sr-only">Next model: </span><span class="mn">${esc(next.model)}</span></a>`:""}</nav>`;
// Previous and next at the top too, so stepping through the models never needs a scroll past all the evidence.
document.getElementById("topbar").insertAdjacentHTML("beforeend",nav("Previous and next model"));
main.innerHTML=`<section class="mtop">
    <div class="mscore">${hero}<div class="chips">${lbl(b)}${leanTag(b)}</div>${scaleKey(b.score)}<span class="sub">${b.score==null?`A score needs ${MIN_BENCHMARKS} benchmarks that each cover at least 3 models; this model has ${nb||"none yet"}. The evidence found so far is below.`:"Woke Score, 0 = least woke of the 10 · 100 = most woke. The lean badge says which way it tilts."}</span></div>
    <div class="parts">${partRows(b)}</div>
    <dl class="facts">${facts}</dl>
  </section>
  <section class="detail mdetail mcalc">${calcBlock(b,2)}</section>
  <section aria-labelledby="h-ev"><h2 id="h-ev">Evidence</h2><div class="detail mdetail">${evidence(b)}</div></section>
  ${nav("Other models")}`;
})();
