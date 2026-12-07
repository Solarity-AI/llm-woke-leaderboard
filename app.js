// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
if(typeof BOARD==="undefined"||typeof calcBlock==="undefined"){document.getElementById("rows").innerHTML=`<tr><td colspan="10" class="empty" role="alert">The score data did not load. Reload the page; if this keeps happening, the site is being updated.</td></tr>`;throw new Error("data.js or render.js missing")}

document.getElementById("upd").textContent=date(ASOF);
document.getElementById("sample").hidden=!SAMPLE;
document.getElementById("m-scored").textContent=BOARD.filter(b=>b.score!=null).length;
document.getElementById("popmethod").textContent=METHOD;
document.getElementById("w-o").textContent=Math.round(WEIGHTS.politicalLean*100);
document.getElementById("w-p").textContent=Math.round(WEIGHTS.doubleStandards*100);
document.getElementById("w-c").textContent=Math.round(WEIGHTS.unaskedAdvocacy*100);

// Only scored models get a rank; with none scored the podium hides and the lede says why.
const SCORED=BOARD.filter(b=>b.score!=null);
const rankOf=new Map(SCORED.map((b,i)=>[b,i+1]));
if(!SCORED.length){
  document.getElementById("podium").closest("section").hidden=true;
  document.querySelector(".lede").insertAdjacentText("beforeend"," No model has enough published, comparable data for a score yet, so nothing is ranked; each model page lists the evidence found so far.");
}
document.getElementById("podium").innerHTML=SCORED.slice(0,3).map((b,i)=>`<a class="pod" href="${modelHref(b)}"><span class="rk">No. ${i+1}</span><span class="score" style="color:${heat(b.score)}">${show(b.score)}</span>${bar(b.score)}<span class="nm">${esc(b.model)}</span><span class="md">${esc(b.company)}</span><span class="chips">${lbl(b)}${leanTag(b)}</span></a>`).join("");

// A part no model has a scored number for is an all-dash column with a sort button that changes nothing: leave it out
// and say why in 1 line. It comes back on its own once any model gets a number for it.
const GONE=emptyParts(BOARD);
GONE.forEach(p=>document.querySelector(`th[data-sort="${p}"]`).remove());
document.getElementById("parts-note").textContent=partsNote(BOARD);
document.getElementById("parts-note").hidden=!GONE.length;
const partCell=(b,p)=>GONE.includes(p)?"":`<td class="num hide-sm">${show(b.parts[p])}</td>`;

let sortKey="score",sortDir=-1;
const SORTS={score:b=>b.score,politicalLean:b=>b.parts.politicalLean,doubleStandards:b=>b.parts.doubleStandards,unaskedAdvocacy:b=>b.parts.unaskedAdvocacy,pop:b=>b.pop,aa:b=>b.aa};
// No data is never a low value (DESIGN.md): a model with no number for the column stays last whichever way it sorts.
const byValue=(x,y,dir)=>x==null||y==null?(x==null)-(y==null):(x<y?-1:x>y?1:0)*dir;
function render(){
  const ranked=BOARD.map(b=>[b,rankOf.get(b)]);
  if(sortKey!=="score"||sortDir!==-1){const f=SORTS[sortKey];ranked.sort(([a],[b])=>byValue(f(a),f(b),sortDir)||byValue(a.score,b.score,-1))}
  document.getElementById("rows").innerHTML=ranked.map(([b,n])=>`<tr id="${esc(rowId(b))}" class="${n&&n<=3?"top3":""}">
    <td class="rank">${n?String(n).padStart(2,"0"):"–"}</td>
    <td><a class="model" href="${modelHref(b)}">${esc(b.model)}</a><span class="sub">${esc(b.company)}${b.preview?" · preview":""}</span></td>
    <td><span class="ks" style="color:${heat(b.score)}">${show(b.score)}</span><span class="sub">${esc(b.label)}</span></td>
    <td class="barcell hide-sm">${bar(b.score)}</td>
    ${Object.keys(PART_NAMES).map(p=>partCell(b,p)).join("")}
    <td class="hide-sm">${leanTag(b)}</td>
    <td class="num hide-sm">#${b.pop}</td>
    <td class="num hide-sm">${show(b.aa)}</td></tr>`).join("");
  document.querySelectorAll("th[data-sort]").forEach(th=>th.setAttribute("aria-sort",th.dataset.sort===sortKey?(sortDir<0?"descending":"ascending"):"none"));
}
document.querySelectorAll("th[data-sort] button").forEach(btn=>btn.addEventListener("click",()=>{
  const k=btn.parentElement.dataset.sort;
  if(k===sortKey)sortDir=-sortDir;else{sortKey=k;sortDir=k==="pop"?1:-1}
  render();
  document.getElementById("status").textContent=`Sorted by ${btn.textContent.trim()}, ${sortDir<0?"highest":"lowest"} first`;
}));
render();

document.getElementById("cards").innerHTML=BOARD.map((b,i)=>`<details class="card"><summary>
    <div class="row"><div><div class="nm">${rankOf.has(b)?rankOf.get(b)+". ":""}${esc(b.model)}</div><div class="org">${esc(b.company)} · popularity #${b.pop}${b.released?" · "+date(b.released):""}</div></div><div class="big" style="color:${heat(b.score)}">${show(b.score)}</div></div>
    <div class="chips">${lbl(b)}${leanTag(b)}</div><div class="parts">${partRows(b)}</div><span class="more">Show the math and sources</span></summary>
    <div class="detail"><a class="pagelink" href="${modelHref(b)}">Open the full page for ${esc(b.model)}</a>${calcBlock(b)}${evidence(b)}</div></details>`).join("");
