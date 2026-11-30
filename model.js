// Renders one model's page (model.html?m=<slug>): its score, the full calculation and every piece of evidence.
(()=>{
const main=document.getElementById("model");
if(typeof BOARD==="undefined"||typeof calcBlock==="undefined"){main.innerHTML='<p class="banner" role="alert">The score data did not load. Reload the page; if this keeps happening, the site is being updated.</p>';return}
document.getElementById("upd").textContent=date(ASOF);
const slug=new URLSearchParams(location.search).get("m")||"";
const i=BOARD.findIndex(b=>b.slug===slug);
if(i<0){
  document.getElementById("m-name").textContent="Model not found";
  main.innerHTML=`<p class="lede">No model on the board matches “${esc(slug)}”. It may have left the top 10.</p><p><a class="btnlink" href="./">See all 10 models</a></p>`;
  return;
}
const b=BOARD[i];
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
const nav=`<nav class="mnav" aria-label="Other models">${prev?`<a href="${modelHref(prev)}">← ${esc(prev.model)}</a>`:"<span></span>"}${next?`<a href="${modelHref(next)}">${esc(next.model)} →</a>`:""}</nav>`;
main.innerHTML=`<section class="mtop">
    <div class="mscore">${hero}<div class="chips">${lbl(b)}${leanTag(b)}</div>${scaleKey(b.score)}<span class="sub">${b.score==null?`A score needs ${MIN_BENCHMARKS} benchmarks that each cover at least 3 models; this model has ${nb||"none yet"}. The evidence found so far is below.`:"Woke Score, 0 = least woke of the 10 · 100 = most woke. The lean badge says which way it tilts."}</span></div>
    <div class="parts">${partRows(b)}</div>
    <dl class="facts">${facts}</dl>
  </section>
  <section class="detail mdetail mcalc">${calcBlock(b)}</section>
  <section aria-labelledby="h-ev"><h2 id="h-ev">Evidence</h2><div class="detail mdetail">${evidence(b)}</div></section>
  ${nav}`;
})();
