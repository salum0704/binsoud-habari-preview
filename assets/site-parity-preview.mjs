import { createPublicJsonReader } from "./public-json-preview.mjs";
import { categoryMatches, getCategoryText, isPubliclyPublished } from "./category-utils.mjs";
const reader=createPublicJsonReader({baseUrl:new URL("../preview-data/",import.meta.url).href});
const $=id=>document.getElementById(id);
const slug=document.body.dataset.category||"kitaifa";
const labels={kitaifa:"Kitaifa",kimataifa:"Kimataifa",dini:"Dini",michezo:"Michezo",mazingira:"Mazingira",burudani:"Burudani",siasa:"Siasa",biashara:"Biashara",makala:"Makala"};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const title=r=>r.title||r.headline||"Bila kichwa";
const image=r=>[r.image,r.imageUrl,r.thumbnail].find(v=>typeof v==="string"&&v.startsWith("https://"))||"";
const link=r=>"habari-preview.html?id="+encodeURIComponent(r.id);
const excerpt=r=>String(r.intro||r.description||r.excerpt||r.content||"").trim().slice(0,220);
function card(r){return '<article class="news-card"><a href="'+link(r)+'">'+(image(r)?'<img loading="lazy" src="'+esc(image(r))+'" alt="">':"")+'<div class="card-copy"><small>'+esc(getCategoryText(r))+"</small><h3>"+esc(title(r))+"</h3><p>"+esc(excerpt(r))+"</p><b>Soma zaidi →</b></div></a></article>";}
function render(){const rows=window.previewRows||[];const q=$("search").value.trim().toLocaleLowerCase("sw");const list=rows.filter(r=>!q||[title(r),getCategoryText(r),r.author,r.intro,r.content].join(" ").toLocaleLowerCase("sw").includes(q));$("count").textContent=list.length+" habari zimepatikana";const hero=list[0];$("hero").innerHTML=hero? '<a href="'+link(hero)+'">'+(image(hero)?'<img src="'+esc(image(hero))+'" alt="">':"")+'<div><small>'+esc(getCategoryText(hero))+'</small><h1>'+esc(title(hero))+'</h1><p>'+esc(excerpt(hero))+'</p><b>Soma habari nzima →</b></div></a>':'<p class="empty">Hakuna habari zilizowekwa katika kategoria hii kwa sasa.</p>';$("side").innerHTML=list.slice(1,5).map(r=>'<a class="side-item" href="'+link(r)+'">'+(image(r)?'<img src="'+esc(image(r))+'" alt="">':"")+'<span><b>'+esc(title(r))+'</b></span></a>').join("");$("grid").innerHTML=list.slice(5,11).map(card).join("");}
async function init(){try{const data=await reader.load("articles");window.previewRows=data.rows.filter(r=>isPubliclyPublished(r)&&categoryMatches(r,slug,"articles")).sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));$("heading").textContent=labels[slug]||"Habari";$("breaking").textContent=window.previewRows[0]?title(window.previewRows[0]):"Karibu BINSOUD HABARI";render();$("search").addEventListener("input",render);}catch(e){$("hero").textContent="Imeshindikana kupakia data ya preview: "+e.message;}}
init();