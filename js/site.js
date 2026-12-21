{
/* Share link. SITE_URL is the address people share when this page can't tell its own
   (opened from a file, or inside a claude.ai preview). Once the site has a public home,
   such as GitHub Pages, set SITE_URL to that address. Anywhere else, the page shares
   the address it was loaded from. */
const SITE_URL="https://claude.ai/artifact/4t1fsJKgccuN4rUYvbUvB8";
const ownUrl=/^https?:$/.test(location.protocol)&&!/(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/.test(location.hostname)
  ?location.origin+location.pathname:SITE_URL;
{
  const ta=document.getElementById('ltr'),u=document.getElementById('url');
  ta.value=ta.value.split(SITE_URL).join(ownUrl);
  u.textContent=ownUrl;
}

/* Sources start folded; open them when someone follows a link to them. */
const srcs=document.getElementById('srcs');
const openSrcs=()=>{if(location.hash==='#sources')srcs.open=true;};
addEventListener('hashchange',openSrcs);openSrcs();
document.querySelectorAll('a[href="#sources"]').forEach(x=>x.addEventListener('click',()=>{srcs.open=true;}));

const news=[
  {d:"Dec. 2026",t:"Op-ed: “We're poisoning our wildlife to death. Beacon Hill can stop it.”",s:"CommonWealth Beacon",u:"https://commonwealthbeacon.org/opinion/were-poisoning-our-wildlife-to-death-beacon-hill-can-stop-it/"},
  {d:"Dec. 2026",t:"Town local option still stuck in conference, facing a Jan. 5 deadline",s:"CommonWealth Beacon",u:"https://commonwealthbeacon.org/opinion/were-poisoning-our-wildlife-to-death-beacon-hill-can-stop-it/"},
  {d:"Dec. 2026",t:"Brookline barred owl died of rat poisoning, state wildlife officials say",s:"GBH",u:"https://wgbh.org/news/local/2026-12-11/brookline-owl-dies-of-suspected-poisoning-how-can-we-coexist-with-nocturnal-neighbors"},
  {d:"Dec. 2026",t:"Morris becomes sixth Connecticut town to ban them on town land",s:"Litchfield County news",u:"https://litchfield.bz/2026/12/02/morris-board-adopts-rodenticide-policy/"},
  {d:"Oct. 2026",t:"Littleton Town Meeting bans rat poison on town land and votes a home rule petition",s:"Hearing coverage",u:"https://citizenportal.ai/articles/11624029/massachusetts/middlesex-county/littleton/town-opts-to-ban-certain-anticoagulant-rodenticides-on-municipal-land-and-to-file-homerule-petition"},
  {d:"Aug. 2026",t:"Maynard's townwide-ban petition clears committee",s:"malegislature.gov",u:"https://malegislature.gov/Bills/194/H5247"},
  {d:"July 2026",t:"Six bald eagles dead from rodenticide; advocates demand a statewide ban",s:"MassLive",u:"https://www.masslive.com/politics/2026/07/6-bald-eagles-dead-from-rodenticide-mass-advocates-demand-statewide-rat-poison-ban.html"},
  {d:"July 2026",t:"Mass Audubon backs six more town petitions",s:"Hearing coverage",u:"https://citizenportal.ai/articles/9816919/massachusetts/2026-legislature-ma/mass-audubon-urges-committee-to-pursue-statewide-ban-after-backing-six-municipal-petitions"},
  {d:"May 2026",t:"North Andover Town Meeting passes petition by supermajority",s:"Save North Andover Wildlife",u:"https://savenorthandoverwildlife.org/"},
  {d:"April 2026",t:"State Senate votes unanimously to let towns ban rat poison",s:"Boston.com",u:"https://www.boston.com/news/local-news/2026/04/22/rat-poison-harms-wildlife-across-the-state-major-restrictions-could-be-on-the-way/"},
  {d:"March 2026",t:"Sixth poisoned bald eagle since 2021 found dead in Natick",s:"NBC Boston",u:"https://www.nbcboston.com/news/local/owl-caught-in-brookline-dies-from-apparent-rodenticide-poisoning-masswildlife-says/4062937/"},
  {d:"March 2026",t:"Lincoln Town Meeting votes almost unanimously for a townwide ban",s:"Save Lincoln Wildlife",u:"https://www.savelincolnwildlife.org/savelincolnwildlife"}
];
const tl=document.getElementById('tl');
tl.innerHTML=[...news].reverse().map(n=>`<li><time>${n.d}</time><a href="${n.u}"><b>${n.t}</b><span>${n.s}</span></a></li>`).join('');
const step=()=>(tl.querySelector('li')?.offsetWidth||250)*2;
document.getElementById('tl-prev').addEventListener('click',()=>tl.scrollBy({left:-step(),behavior:'smooth'}));
document.getElementById('tl-next').addEventListener('click',()=>tl.scrollBy({left:step(),behavior:'smooth'}));
tl.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();tl.scrollBy({left:-step(),behavior:'smooth'});}if(e.key==='ArrowRight'){e.preventDefault();tl.scrollBy({left:step(),behavior:'smooth'});}});
tl.scrollLeft=tl.scrollWidth;

/* g: near | ma | out ; tw: seeking townwide/private-property authority */
const towns=[
  {n:"Hudson",k:"hud",w:"The Select Board has acted. Next comes the Town Meeting vote on a townwide ban on Monday, May 3, 2027.",s:"Next step: Town Meeting, May 3, 2027"},
  {n:"Maynard",k:"tw",w:"Town Meeting restricted use on town property (2025), then petitioned for a townwide ban, bill H.5247.",s:"Cleared committee Aug. 2026",near:1},
  {n:"Boxborough",k:"tw",w:"Select Board policy ending SGARs on town property (Aug. 2025); home rule bill H.5533 for a townwide ban.",s:"Heard by committee July 2026",near:1},
  {n:"Lincoln",k:"tw",w:"Town Meeting voted almost unanimously on March 28, 2026 for a townwide ban on first- and second-generation anticoagulants; bill H.5522.",s:"Filed June 2026",near:1},
  {n:"Concord",k:"tw",w:"Seeking authority for a private-property ban.",s:"Pending",near:1},
  {n:"Ayer",k:"tw",w:"Home rule bill H.5563 for a townwide ban.",s:"Reported favorably by committee, July 2026",near:1},
  {n:"Groton",k:"tw",w:"Home rule bill H.5532 for a townwide ban.",s:"Filed May 2026",near:1},
  {n:"Grafton",k:"tw",w:"Home rule bill S.2877 for a townwide ban.",s:"Filed Dec. 2025",near:1},
  {n:"Lexington",k:"tw",w:"Banned SGARs on town property (2024); home rule petition passed Town Meeting 166–3 (2025).",s:"Pending"},
  {n:"Arlington",k:"tw",w:"Banned on public land; bill H.4571 to restrict commercial applicators townwide.",s:"In House Ways and Means"},
  {n:"Belmont",k:"tw",w:"Reduced use on town land; home rule petition at May 2025 Town Meeting.",s:"Pending"},
  {n:"Newton",k:"tw",w:"Resolution ending SGARs on public land; seeking private-property authority.",s:"Pending"},
  {n:"Brookline",k:"tw",w:"Special Town Meeting Article 18 (Nov. 2024) sought a townwide ban. A barred owl died there of suspected poisoning in December 2026.",s:"Pending"},
  {n:"Billerica",k:"tw",w:"Phased out on municipal property; seeking private-property authority.",s:"Pending"},
  {n:"Lowell",k:"tp",w:"Ordinance ending SGARs on city property.",s:"In effect"},
  {n:"North Andover",k:"tw",w:"Home rule petition passed by supermajority, May 12, 2026.",s:"Pending"},
  {n:"Andover",k:"tw",w:"Home rule petition S.3093.",s:"Pending"},
  {n:"Topsfield",k:"tw",w:"Home rule petition H.5446.",s:"Pending"},
  {n:"Newbury",k:"tw",w:"Banned on town property (2024); bill H.975 for private property.",s:"In House Ways and Means"},
  {n:"Salem",k:"tw",w:"Home rule petition filed this session.",s:"Pending"},
  {n:"Manchester-by-the-Sea",k:"tw",w:"Town Meeting voted 147–17 for a citizen petition; bill S.2896.",s:"Pending"},
  {n:"Nahant",k:"tw",w:"Home rule bill H.5570.",s:"Filed July 2026"},
  {n:"Provincetown",k:"tw",w:"Home rule petition to prohibit use or sale.",s:"Pending"},
  {n:"Holyoke",k:"tw",w:"Municipal ban effective July 2026; home rule bill H.5475 for a townwide ban.",s:"Filed June 2026"},
  {n:"Williamstown",k:"tw",w:"Home rule bill H.5483.",s:"Filed June 2026"}
];
const muni="Andover,Arlington,Ayer,Bedford,Belmont,Beverly,Billerica,Boston,Boxborough,Brookline,Burlington,Cambridge,Chelmsford,Cohasset,Concord,Danvers,Georgetown,Gloucester,Grafton,Greenfield,Groton,Harvard,Holyoke,Ipswich,Kingston,Lee,Lexington,Lincoln,Lowell,Littleton,Marlborough,Maynard,Nahant,Newbury,Newton,Northampton,Peabody,Plymouth,Provincetown,Rockport,Somerville,Southampton,Stoneham,Sudbury,Swampscott,Topsfield,Townsend,Wakefield,Waltham,Wareham,Watertown,Wayland,Wellfleet,West Newbury,Westborough,Weston,Williamstown,Winchester,Woburn,Worcester".split(',');
const hrp="Belmont,Concord,Salem,Lexington,Provincetown,Lowell,Arlington,Bedford,Chelmsford,Truro,Wellfleet,Eastham,Orleans,Topsfield,Holyoke,Williamstown,Newbury,North Andover,Andover,Maynard,Ayer,Lincoln,Sharon,Boxborough,Groton,Nahant,Manchester-by-the-Sea,Brookline,Grafton,Billerica,Newton,Harwich,Stoneham,Littleton".split(',');
const nearHudson=["Marlborough","Sudbury","Weston","Waltham","Worcester","Townsend","Chelmsford","Bedford","Harvard","Littleton","Wayland","Westborough"];
const drafting=[];
hrp.forEach(n=>{const t=towns.find(x=>x.n===n),dr=drafting.includes(n);if(!t)towns.push({n,k:"tw",w:dr?"Drafting a home rule petition to ban anticoagulant rat poisons citywide.":"Filed a home rule petition to ban anticoagulant rat poisons townwide.",s:dr?"Drafting":"Home rule petition filed",near:nearHudson.includes(n)?1:0});else if(t.k!=="tw"){t.k="tw";t.w+=" Also filed a home rule petition for a townwide ban.";t.s="Home rule petition filed";}});
muni.forEach(n=>{const t=towns.find(x=>x.n===n);if(t)t.m=1;else towns.push({n,k:"tp",w:n==="Marlborough"||n==="Sudbury"?"Hudson's next-door neighbor already restricts rodenticide use on municipal property.":"Restricts rodenticide use on municipal property.",s:"Municipal restriction in place",m:1,near:nearHudson.includes(n)?1:0});});
const byName=Object.fromEntries(towns.map(t=>[t.n,t]));
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kl={tw:"Voted or filed for a townwide ban",tp:"Municipal property ban",hud:"Hudson"};
const card=document.getElementById('card'),svg=document.getElementById('map');
let geo=null,sel="Hudson";
function select(n){
  sel=n;const t=byName[n];
  card.innerHTML=`<span class="st ${t.k}">${kl[t.k]}</span><h3>${esc(t.n)}</h3><p>${esc(t.w)}</p>${t.m&&t.k==='tw'?'<p>Also restricts use on municipal property.</p>':''}<p class="stat">Status: ${esc(t.s)}${t.near?' · Near Hudson':''}</p>`;
  svg.querySelectorAll('path.sel').forEach(p=>p.classList.remove('sel'));
  const p=svg.querySelector(`path[data-n="${CSS.escape(n)}"]`);
  if(p){p.classList.add('sel');p.parentNode.appendChild(p);}
  label();
}
function label(){
  svg.querySelectorAll('text').forEach(e=>e.remove());
  if(!geo)return;
  const names=[...new Set(["Hudson",sel])];
  svg.insertAdjacentHTML('beforeend',names.map(n=>{const g=geo.t.find(x=>x.n===n);return g?`<text class="${n==='Hudson'?'hl':''}" x="${g.x}" y="${g.y-(svg.classList.contains("near")?5:12)}" text-anchor="middle">${esc(n)}</text>`:''}).join(''));
}
svg.addEventListener('click',e=>{const p=e.target.closest('path[data-n]');if(p&&byName[p.dataset.n])select(p.dataset.n);});
svg.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset?.n){e.preventDefault();select(e.target.dataset.n);}});
const vs=document.getElementById('v-state'),vn=document.getElementById('v-near');
function view(near){
  vs.setAttribute('aria-pressed',near?'false':'true');vn.setAttribute('aria-pressed',near?'true':'false');
  if(!geo)return;
  const h=geo.t.find(x=>x.n==='Hudson');
  svg.setAttribute('viewBox',near?`${h.x-170} ${h.y-135} 340 211`:`0 0 ${geo.w} ${geo.h}`);
  svg.classList.toggle('near',near);
}
vs.addEventListener('click',()=>view(false));vn.addEventListener('click',()=>view(true));
fetch('towns.json').then(r=>{if(!r.ok)throw 0;return r.json();}).then(g=>{
  geo=g;svg.setAttribute('viewBox',`0 0 ${g.w} ${g.h}`);
  const ord=[...g.t].sort((a,b)=>(byName[a.n]?1:0)-(byName[b.n]?1:0));
  svg.innerHTML=ord.map(t=>{const m=byName[t.n];return m?`<path d="${t.d}" data-n="${esc(t.n)}" class="${m.k}" tabindex="0" role="button" aria-label="${esc(t.n)}: ${esc(kl[m.k])}"><title>${esc(t.n)}</title></path>`:`<path d="${t.d}"><title>${esc(t.n)}</title></path>`}).join('');
  select(sel);
}).catch(()=>{document.getElementById('maperr').hidden=false;svg.style.display='none';});
select("Hudson");

const tm=new Date(2027,4,3),now=new Date(),td=new Date(now.getFullYear(),now.getMonth(),now.getDate()),dd=Math.round((tm-td)/864e5);
document.getElementById('cd').textContent=dd>1?` · ${dd} days to go`:dd===1?' · Tomorrow':dd===0?' · Today':'';
const noOwl=[40,112,171,216,252,278,388,555,759,985,1220,1560,2064],withOwl=[40,68,62,49,36,26,23,21,18,16,14,12,11];
const rc=document.getElementById('rchart');
function drawR(){
  const W=rc.clientWidth,H=rc.clientHeight,l=48,r=18,t=16,b=34,mx=2100;
  const X=i=>l+(W-l-r)*i/12,Y=v=>t+(H-t-b)*(1-v/mx);
  const ln=a=>a.map((v,i)=>`${i?'L':'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join('');
  let g='';
  [0,500,1000,1500,2000].forEach(v=>{g+=`<line x1="${l}" x2="${W-r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${l-8}" y="${Y(v)+4}" text-anchor="end">${v.toLocaleString()}</text>`;});
  [0,3,6,9,12].forEach(i=>{g+=`<text x="${X(i)}" y="${H-10}" text-anchor="${i===12?'end':i?'middle':'start'}">${i?'Month '+i:'Start'}</text>`;});
  g+=`<path d="${ln(noOwl)}" fill="none" stroke="var(--red)" stroke-width="4" stroke-linejoin="round"/><path d="${ln(withOwl)}" fill="none" stroke="var(--owl)" stroke-width="4" stroke-linejoin="round"/>`;
  g+=`<text class="lb" x="${X(12)-8}" y="${Y(2064)+4}" text-anchor="end" style="fill:var(--redink)">No owl: ~2,060</text><text class="lb" x="${X(12)}" y="${Y(11)-12}" text-anchor="end" style="fill:var(--owl)">One barn owl: ~10</text>`;
  rc.innerHTML=g;
}
const rro=new ResizeObserver(drawR);rro.observe(rc);
const cp=document.getElementById('copy'),msg=document.getElementById('copied'),ta=document.getElementById('ltr');
cp.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(ta.value);msg.textContent='Copied. Send it to a friend.';}
  catch(e){ta.focus();ta.select();msg.textContent='Select all and copy with your keyboard.';}
});
const cl=document.getElementById('copylink'),lm=document.getElementById('linkmsg'),uel=document.getElementById('url');
cl.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(uel.textContent.trim());lm.textContent='Link copied. Post it or text it to a neighbor.';}
  catch(e){const r=document.createRange();r.selectNodeContents(uel);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);lm.textContent='Link selected. Copy it with your keyboard.';}
});
}
