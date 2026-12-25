(function(){
const B=document.documentElement.dataset.base||'';
const page=location.pathname.split('/').filter(Boolean).pop()||'index.html';
const NAV=[['home','index.html'],['writing','posts.html'],['projects','projects.html'],['about','about.html'],['resume','resume.html'],['contact','contact.html']];
const PROJECTS=[
{t:'agrimeta',i:'agrimeta.png',d:'an autonomous agricultural rover.',u:'',n:'in development'},
{t:'pi-cam',i:'pi-cam.png',d:'an ai-powered modular robot modeled after a pigeon, designed for crime detection.',u:''},
{t:'quantarch',i:'quantarch.png',d:'an ai wearable for quantitative trading.',u:'',n:'in development'},
{t:'blindsight',i:'blindsight.png',d:'a phone audio-awareness web app for headphones, built to help the visually impaired.',u:''},
{t:'cubecats: project munchkin',d:'flight computer, uv sensors and camera for a student-built high-altitude balloon targeting 60,000–70,000 ft.',u:'',i:'cubecats.png',n:'in development'},
{t:'bearcats electric racing',d:'driverless subteam on the university of cincinnati’s student electric racing team.',u:'',i:'bearcats-racing.png'},
{t:'openarthur',d:'a local voice assistant built on the open-source openjarvis framework, with ollama and kokoro.',u:'',i:'openarthur.png'},
{t:'echoeye v.2',d:'a smart cane for visually impaired users that warns of obstacles through vibration and audio, built on an esp32. version 2 adds context-aware guidance and camera-based navigation.',u:'',i:'echoeye.png',n:'in development'},
{t:'voluntide / impact link',d:'a platform connecting volunteers, community organisations and causes, with skill-based matching, impact tracking and badges.',u:'',i:'voluntide.png'},
{t:'shift@stackhouse',d:'a multi-university hackathon organization.',u:'',n:'in development'},
{t:'the social journal',d:'a collection of my late night thoughts and clicks.',u:'https://thesocialjournal.netlify.app/',i:'social-journal.png'},
{t:'testing grounds',d:'a rap album breaking down the complexities of my chaotic life: heartbroken, in rage, trapped in a bubble.',u:'https://thedigitalerror.netlify.app/testing.html',i:'testing101.jpg'},
{t:'access app',d:'the ai-powered accessible location locator. runner up @ mit app challenge 2021.',u:'',i:'accessapp.png',n:'coming soon for download'},
{t:"god's not finished",d:'a rework of a ye album with conceptual storytelling.',u:'https://godsnotfinished.netlify.app/',i:'godsnotfin.png'},
{t:'metroid studios',d:'my game company. numerous honors achieved and self made ips.',u:'https://metroid-studios.itch.io/',i:'metroid-studios.jpg'},
{t:'the digital error collective',d:'design. discuss. deploy.',u:'https://thedigitalerror.netlify.app/',i:'channels4_profile.jpg'},
{t:'computex',i:'computex.png',d:'tutoring platform.',u:'https://computex123.github.io/homepage/'},
{t:'freshclass',i:'freshclass.png',d:'a css library.',u:'https://freshclass.netlify.app/'}];
const P=(window.POSTS||[]);
const fmt=d=>d.replace(/-/g,'.');
const pad=n=>String(n).padStart(2,'0');
const postRow=p=>`<a class="row rv" href="${B}blog/${p.slug}.html"><span class="meta">${fmt(p.date)}</span><span><h3>${p.title}</h3>${p.desc?`<p>${p.desc}</p>`:''}</span><span class="arr">${p.min} min →</span></a>`;
const projRow=(p,k)=>{const inner=`<span class="meta">${pad(k+1)}</span><span><h3>${p.t}</h3><p>${p.d}${p.n?' · '+p.n:''}</p></span><span class="arr">${p.u?'↗':''}</span>`;
return p.u?`<a class="row rv" href="${p.u}" target="_blank" rel="noopener">${inner}</a>`:`<div class="row nolink rv">${inner}</div>`};
const projCard=p=>{const img=p.i?`<img src="${B}assets/images/${p.i}" alt="${p.t}" loading="lazy">`:'';const inner=`${img}<div><h3>${p.t}</h3><p>${p.d}</p>${p.n?`<span class="meta">${p.n}</span>`:''}</div>`;
return p.u?`<a class="card rv" href="${p.u}" target="_blank" rel="noopener">${inner}</a>`:`<div class="card rv">${inner}</div>`};
document.querySelectorAll('[data-slot="header"]').forEach(el=>{el.outerHTML=`<header class="top"><div class="wrap"><a class="brand" href="${B}index.html">// the social <span>journal</span></a><nav>${NAV.map(([n,h])=>`<a href="${B}${h}"${page===h||`${page}.html`===h?' class="on" aria-current="page"':''}>${n}</a>`).join('')}</nav></div></header>`});
document.querySelectorAll('[data-slot="footer"]').forEach(el=>{el.outerHTML=`<footer class="foot"><div class="wrap"><div class="cols"><div>gokul sanjeev shenoy.<br>comp.engineering student building projects and working with prototypes at university of cincinnati | from cincinnati, ohio</div><div><h4>index</h4>${NAV.map(([n,h])=>`<a href="${B}${h}">${n}</a>`).join('')}</div><div><h4>where you can find me</h4><a href="https://www.linkedin.com/in/gokul-sanjeev-shenoy/">linkedin ↗</a><a href="https://instagram.com/gokul.shenoy17">instagram ↗</a><a href="https://github.com/droplaunch">github ↗</a><a href="https://www.youtube.com/@gokuls2008">youtube ↗</a><a href="https://open.spotify.com/user/31ihdiiea56chupppt6fms6zpbyy?si=e573a70c98fc4397">spotify ↗</a><a href="https://x.com/CoderBroDev1">x.com ↗</a><a href="https://devpost.com/gokulshenoy13/">devpost ↗</a></div><div><h4>navigation</h4><a href="#top">back to top ↑</a></div></div><div class="big">seek <em>&amp;</em> tell.</div><div class="mono">© ${new Date().getFullYear()} the social journal. rambling through the moments of chaos.</div></div></footer>`});document.querySelectorAll('[data-slot="posts"]').forEach(el=>{const n=+el.dataset.limit||P.length;el.innerHTML=P.slice(0,n).map(postRow).join('')});
const article=document.querySelector('main.post');
const entry=article&&P.find(post=>post.slug===page.replace(/\.html$/,''));
if(entry)import('./postcard.js').then(({addPostcard})=>addPostcard(article,entry));
document.querySelectorAll('[data-slot="project-rows"]').forEach(el=>{el.innerHTML=PROJECTS.slice(0,+el.dataset.limit||99).map(projRow).join('')});
document.querySelectorAll('[data-slot="project-cards"]').forEach(el=>{el.innerHTML=PROJECTS.map(projCard).join('')});
const printResume=document.querySelector('[data-print-resume]');
if(printResume){printResume.addEventListener('click',()=>window.print());printResume.hidden=false}
const g=document.getElementById('greeting');if(g){const h=new Date().getHours();g.textContent=h<5?'🌙 get back to sleep':h<12?'☀️ morning!':h<17?'🌤️ afternoon!!':h<21?"🌙 evenin'":'💤 time to sleep'}
const bar=document.createElement('div');bar.className='prog';document.body.appendChild(bar);
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.transform=`scaleX(${h.scrollTop/(h.scrollHeight-h.clientHeight||1)})`},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
})();
