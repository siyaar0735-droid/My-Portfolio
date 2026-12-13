// Beddel xogtan si aad u geliso taada
const EMAIL = 'your-email@example.com';
const skills = [['HTML5',90],['Tailwind CSS',80],['JavaScript',70],['Responsive Design',85]];
const projects = [
  ['Calculator','A simple, fast calculator for everyday maths.','#'],
  ['Beach of Somalia','A page showing the beauty of the Somali coast.','#'],
  ['QR Generator','Turn any text or link into a QR code.','#'],
  ['Expense Tracker','Record spending and see where money goes.','#'],
  ['Portfolio','The website you are looking at now.','#home']
];
const $ = id => document.getElementById(id);

$('skillList').innerHTML = skills.map(([n,v]) => `<div class="reveal">
  <div class="flex justify-between mb-2 font-medium text-white"><span>${n}</span><span>${v}%</span></div>
  <div class="h-2 rounded-full bg-white/10"><div class="bar" data-w="${v}"></div></div></div>`).join('');
$('projectList').innerHTML = projects.map(([n,d,u]) => `<article class="card reveal">
  <h3 class="font-head text-xl font-bold text-white">${n}</h3><p class="mt-3 text-slate-400">${d}</p>
  <a href="${u}" class="inline-block mt-5 text-cyan-300 font-semibold">View project</a></article>`).join('');
$('year').textContent = new Date().getFullYear();

// Menu mobile
const setMenu = open => { $('menu').classList.toggle('hidden', !open); $('menu').classList.toggle('flex', open); $('menuBtn').setAttribute('aria-expanded', open); };
$('menuBtn').onclick = () => setMenu($('menu').classList.contains('hidden'));
document.querySelectorAll('.nav-link').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Animation marka la scroll gareeyo
const io = new IntersectionObserver(list => list.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('show');
  e.target.querySelectorAll('.bar').forEach(b => b.style.width = b.dataset.w + '%');
}), {threshold:.15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Link-ga firfircoon
const spy = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
}), {rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section').forEach(s => spy.observe(s));

// Qoraalka is-qoraya
const words = ['I build websites','I design interfaces','I write JavaScript'];
let w = 0, c = 0, del = false;
(function type(){
  $('typed').textContent = words[w].slice(0, c);
  let wait = del ? 40 : 90;
  if (!del && c === words[w].length) { del = true; wait = 1400; }
  else if (del && c === 0) { del = false; w = (w + 1) % words.length; }
  else c += del ? -1 : 1;
  setTimeout(type, wait);
})();

// Foomka
$('form').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Message from ' + f.get('name'))}&body=${encodeURIComponent(f.get('message') + '\n\n' + f.get('email'))}`;
};

// Xiddigaha isku xiran (particle network)
const cv = $('net'), x = cv.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let dots = [];
function size(){
  cv.width = cv.offsetWidth; cv.height = cv.offsetHeight;
  dots = Array.from({length: Math.min(130, cv.width * cv.height / 11000 | 0)}, () => ({
    x: Math.random()*cv.width, y: Math.random()*cv.height, dx: Math.random()*.6-.3, dy: Math.random()*.6-.3 }));
}
function draw(){
  x.clearRect(0,0,cv.width,cv.height);
  dots.forEach((a,i) => {
    a.x += a.dx; a.y += a.dy;
    if (a.x < 0 || a.x > cv.width) a.dx *= -1;
    if (a.y < 0 || a.y > cv.height) a.dy *= -1;
    x.fillStyle = '#22d3ee'; x.beginPath(); x.arc(a.x,a.y,2,0,7); x.fill();
    for (let j = i+1; j < dots.length; j++) {
      const b = dots[j], d = Math.hypot(a.x-b.x, a.y-b.y);
      if (d < 120) { x.strokeStyle = `rgba(34,211,238,${(1-d/120)*.3})`; x.beginPath(); x.moveTo(a.x,a.y); x.lineTo(b.x,b.y); x.stroke(); }
    }
  });
  if (!still) requestAnimationFrame(draw);
}
addEventListener('resize', () => { size(); if (still) draw(); });
size(); draw();
