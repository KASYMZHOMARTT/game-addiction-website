// Decorative particles in hero canvas
(function(){
  const c = document.getElementById('spark');
  if(!c) return; const ctx=c.getContext('2d');
  const W=c.width, H=c.height; let t=0; const dots=[...Array(70)].map(()=>({
    x:Math.random()*W, y:Math.random()*H, r:Math.random()*2+0.5, vx:(Math.random()-0.5)*0.6, vy:(Math.random()-0.5)*0.6
  }));
  function loop(){
    ctx.clearRect(0,0,W,H);
    for(const d of dots){
      d.x+=d.vx; d.y+=d.vy; if(d.x<0||d.x>W) d.vx*=-1; if(d.y<0||d.y>H) d.vy*=-1;
      ctx.beginPath(); ctx.arc(d.x,d.y,d.r,0,Math.PI*2);
      const g = ctx.createRadialGradient(d.x,d.y,0,d.x,d.y,d.r*3);
      g.addColorStop(0,'rgba(56,189,248,.8)'); g.addColorStop(1,'rgba(56,189,248,0)');
      ctx.fillStyle=g; ctx.fill();
    }
    t+=0.01; requestAnimationFrame(loop);
  } loop();
})();

// Build Likert scales
const labels=["0","1","2","3","4"];
document.querySelectorAll('.scale').forEach((wrap,idx)=>{
  const name=wrap.dataset.q;
  labels.forEach((lab,i)=>{
    const id = name+"_"+i;
    const node = document.createElement('label');
    node.innerHTML = `<input type="radio" name="${name}" value="${i}" style="accent-color:#22c55e"> ${lab}`;
    wrap.appendChild(node);
  });
});

// Calculate score and advice
const form = document.getElementById('quizForm');
const result = document.getElementById('result');
const scoreText = document.getElementById('scoreText');
const adviceText = document.getElementById('adviceText');

document.getElementById('calcBtn').addEventListener('click', ()=>{
  const data=new FormData(form); let total=0; let answered=0;
  ['q1','q2','q3','q4','q5'].forEach(k=>{const v=data.get(k); if(v!==null){total+=+v; answered++;}});
  if(answered<5){alert('Барлық сұрақтарға жауап беріңіз.'); return;}
  let level, advice;
  if(total<=4){ level='Төмен қауіп'; advice='Экран уақытын жоспарлауды жалғастырыңыз, ұйқы гигиенасын ұстаныңыз.'; }
  else if(total<=9){ level='Орташа қауіп'; advice='Ойын уақытын 60–90 мин/күн деңгейінде ұстап, Помодоро әдісін қолданыңыз. Аптасына 3× спорт қосыңыз.'; }
  else if(total<=14){ level='Жоғары қауіп'; advice='Күн тәртібін қайта құрып, ата‑анамен «экран келісімін» жасаңыз. Уақытты бақылау қосымшаларын қосыңыз.'; }
  else { level='Өте жоғары қауіп'; advice='Мектеп психологымен немесе кеңесшімен сөйлесіңіз, біртіндеп экран уақытын азайтыңыз, балама белсенділіктерді күшейтіңіз.'; }
  scoreText.textContent = `Нәтиже: ${total} балл — ${level}`;
  adviceText.textContent = advice;
  result.hidden=false; result.scrollIntoView({behavior:'smooth',block:'center'});
});

document.getElementById('resetBtn').addEventListener('click', ()=>{
  document.getElementById('result').hidden=true;
});

document.getElementById('year').textContent = new Date().getFullYear();
