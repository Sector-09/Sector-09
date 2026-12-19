/*
 SECTOR 09 — SITE CONTENT
 Add members, departments, films and journal notes here.
 Keep IDs unique. Images belong in /assets and filenames are case-sensitive.
*/
const departments = [
 {id:"directing",name:"Directing",summary:"Shaping the story, performance, and point of view.",image:"dept-directing.jpg",members:["member-001"]},
 {id:"cinematography",name:"Cinematography",summary:"Building the visual language, frame by frame.",image:"dept-cinematography.jpg",members:["member-001"]},
 {id:"production-design",name:"Production Design",summary:"Creating the spaces, objects, and worlds of a film.",image:"dept-production-design.jpg",members:["member-001"]},
 {id:"sound",name:"Sound",summary:"Recording and shaping the sonic world of a production.",image:"dept-sound.jpg",members:["member-001"]},
 {id:"editing",name:"Editing",summary:"Finding the rhythm and structure within the footage.",image:"dept-editing.jpg",members:[]},
 {id:"photography",name:"Photography",summary:"Still images, portraits, and visual documentation.",image:"dept-photography.jpg",members:[]}
];

const members = [
 {id:"member-001",name:"Your Name",roles:["Director","Cinematographer","Production Designer","Sound"],bio:"A filmmaker and visual storyteller working across direction, cinematography, production design, and sound. Drawn to considered composition, atmosphere, and stories told through visual detail.",portrait:"member-001.jpg",projects:["film-001","film-002"],departments:["directing","cinematography","production-design","sound"],credits:"SECTOR 09 MEMBER / FOUNDING CREATIVE"},
 // Add new selected members by copying this object and assigning a unique ID and image.
];

const films = [
 {id:"film-001",title:"The Quiet Between",type:"SHORT FILM",year:"2026",runtime:"08 MIN",image:"film-01.jpg",synopsis:"A small, intimate story about the things people leave unsaid. In the quiet after an ordinary conversation, two people discover that silence can hold an entire history.",credits:[{role:"Director",member:"member-001"},{role:"Cinematography",member:"member-001"},{role:"Production Design",member:"member-001"},{role:"Sound",member:"member-001"}]},
 {id:"film-002",title:"Blue Hour",type:"VISUAL STUDY",year:"2025",runtime:"02 MIN",image:"film-02.jpg",synopsis:"An exploration of the fleeting space between day and night. A visual study in color, atmosphere, and the emotional language of natural light.",credits:[{role:"Cinematography",member:"member-001"},{role:"Editing",member:"member-001"}]},
 {id:"film-003",title:"A Study in Stillness",type:"SHORT FILM",year:"2025",runtime:"05 MIN",image:"film-03.jpg",synopsis:"A room, a single afternoon, and the subtle choreography of memory. A restrained exercise in composition, production design, and sound.",credits:[{role:"Director",member:"member-001"},{role:"Production Design",member:"member-001"},{role:"Sound",member:"member-001"}]}
];
const notes=[
 {date:"11.26.26",title:"Finding the frame",desc:"Thoughts on composition, patience, and knowing when not to move the camera."},
 {date:"10.08.26",title:"The sound of a room",desc:"Building atmosphere with the details that often go unnoticed."},
 {date:"08.19.26",title:"Notes from production",desc:"A field report on making a small story feel like a whole world."}
];

const $=s=>document.querySelector(s);
const memberById=id=>members.find(m=>m.id===id);
const filmById=id=>films.find(f=>f.id===id);
const img=(file,extra="")=>`<div class="image-slot ${extra}" data-image="${file}"></div>`;
function renderFilms(){
 $("#film-grid").innerHTML=films.map(f=>`<article class="film-card" data-detail="film:${f.id}" tabindex="0" role="button" aria-label="View ${f.title}"><div class="film-thumb">${img(f.image)}</div><div class="film-meta"><span>${f.type}</span><span>${f.year} / ${f.runtime}</span></div><h3 class="film-title">${f.title}</h3><p class="film-byline">A SECTOR 09 PRODUCTION</p></article>`).join("");
}
function renderDepartments(){
 $("#department-grid").innerHTML=departments.map(d=>{const names=d.members.map(memberById).filter(Boolean).map(m=>m.name);return `<article class="department-card" data-detail="department:${d.id}" tabindex="0" role="button">${img(d.image,"department-image")}<div class="department-meta"><h3>${d.name}</h3><span>${String(d.members.length).padStart(2,"0")} ${d.members.length===1?"MEMBER":"MEMBERS"}</span></div><p>${d.summary}</p><span class="department-names">${names.length?names.join(" · "):"ROSTER TO BE ANNOUNCED"}</span></article>`}).join("");
}
function renderPeople(){
 $("#people-grid").innerHTML=members.map(m=>`<article class="person-card" data-detail="member:${m.id}" tabindex="0" role="button"><div class="person-image">${img(m.portrait)}</div><div class="person-meta"><h3>${m.name}</h3><span>SECTOR 09</span></div><p>${m.roles.join(" · ")}</p><span class="person-view">VIEW PROFILE ↗</span></article>`).join("");
}
function renderJournal(){
 $("#journal-list").innerHTML=notes.map(n=>`<article class="journal-item"><span class="journal-date">${n.date}</span><span class="journal-title">${n.title}</span><span class="journal-desc">${n.desc}</span><span class="journal-arrow">↗</span></article>`).join("");
}
function loadImages(scope=document){
 scope.querySelectorAll("[data-image]").forEach(el=>{const file=el.dataset.image;const test=new Image();test.onload=()=>el.style.backgroundImage=`url("assets/${file}")`;test.src=`assets/${file}`});
}
function openDetail(type,id){
 const box=$("#detail-content");
 if(type==="film"){
  const f=filmById(id);if(!f)return;
  const credits=f.credits.map(c=>{const m=memberById(c.member);return `<div class="credit-row"><span>${c.role}</span><a data-detail="member:${c.member}">${m?m.name:"To be announced"} ↗</a></div>`}).join("");
  box.innerHTML=`<div class="detail-hero">${img(f.image)}</div><p class="detail-kicker">SECTOR 09 PRODUCTION / ${f.type} / ${f.year} / ${f.runtime}</p><h2>${f.title}</h2><div class="detail-columns"><p>${f.synopsis}</p><div><p class="eyebrow">PRODUCTION CREDITS</p>${credits}</div></div><p class="detail-foot">AN ORIGINAL SECTOR 09 PRODUCTION</p>`;
 }else if(type==="member"){
  const m=memberById(id);if(!m)return;
  const work=m.projects.map(filmById).filter(Boolean);
  const workHtml=work.length?work.map(f=>`<a class="member-work" data-detail="film:${f.id}"><div class="mini-work">${img(f.image)}</div><span>${f.title}</span><small>${f.year} · SECTOR 09 PRODUCTION</small></a>`).join(""):`<p>Selected work coming soon.</p>`;
  const depts=m.departments.map(x=>departments.find(d=>d.id===x)).filter(Boolean).map(d=>d.name).join(" · ");
  box.innerHTML=`<div class="member-detail-head"><div class="member-portrait">${img(m.portrait)}</div><div><p class="detail-kicker">SECTOR 09 / MEMBER PROFILE</p><h2>${m.name}</h2><p class="member-roles">${m.roles.join(" · ")}</p><p class="member-bio">${m.bio}</p><p class="member-depts">${depts}</p></div></div><div class="member-work-heading"><p class="eyebrow">SELECTED SECTOR 09 PRODUCTIONS</p><h3>Selected work<span class="period">.</span></h3></div><div class="member-work-grid">${workHtml}</div><p class="detail-foot">${m.credits||"SECTOR 09 MEMBER"}</p>`;
 }else if(type==="department"){
  const d=departments.find(x=>x.id===id);if(!d)return;
  const roster=d.members.map(memberById).filter(Boolean);
  box.innerHTML=`<div class="detail-hero">${img(d.image)}</div><p class="detail-kicker">SECTOR 09 / DEPARTMENT</p><h2>${d.name}</h2><p class="department-detail-copy">${d.summary}</p><div class="member-work-heading"><p class="eyebrow">THE PEOPLE</p><h3>Department roster<span class="period">.</span></h3></div><div class="department-roster">${roster.length?roster.map(m=>`<a data-detail="member:${m.id}">${m.name}<span>${m.roles.join(" · ")}</span>↗</a>`).join(""):"<p>Roster to be announced.</p>"}</div>`;
 }
 box.querySelectorAll("[data-detail]").forEach(el=>el.addEventListener("click",e=>{e.stopPropagation();const [t,i]=el.dataset.detail.split(":");openDetail(t,i);$("#detail-overlay").scrollTop=0}));
 loadImages(box);$("#detail-overlay").classList.add("open");$("#detail-overlay").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";$("#detail-overlay").scrollTop=0;
}
function closeDetail(){$("#detail-overlay").classList.remove("open");$("#detail-overlay").setAttribute("aria-hidden","true");document.body.style.overflow=""}
renderFilms();renderDepartments();renderPeople();renderJournal();loadImages();$("#year").textContent=new Date().getFullYear();
document.querySelectorAll("[data-detail]").forEach(el=>{el.addEventListener("click",()=>{const [t,i]=el.dataset.detail.split(":");openDetail(t,i)});el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();const [t,i]=el.dataset.detail.split(":");openDetail(t,i)}})});
$(".detail-close").addEventListener("click",closeDetail);document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDetail()});
const toggle=$(".menu-toggle"),nav=$(".main-nav");toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
