/* ════════════════════════════════
   HIPERSPACIO (ESCENA 1)
════════════════════════════════ */
const canvas = document.getElementById('hyper-canvas');
const ctx    = canvas.getContext('2d');
let W, H, stars = [], animId;
const N = 280;

function resize(){
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
  stars = [];
  for(let i=0;i<N;i++) spawnStar(true);
}

function spawnStar(init){
  const angle = Math.random()*Math.PI*2;
  const r     = init ? Math.random()*Math.max(W,H)*.52 : 2;
  return {
    x: W/2 + Math.cos(angle)*r,
    y: H/2 + Math.sin(angle)*r,
    ox: W/2 + Math.cos(angle)*r,
    oy: H/2 + Math.sin(angle)*r,
    angle,
    speed: .6 + Math.random()*1.4,
    size:  .5 + Math.random()*1.2,
    alpha: init ? Math.random() : 0,
    hue:   Math.random()<.25 ? `hsl(${320+Math.random()*40},80%,85%)` : 'white'
  };
}

window.starsInit = function(){
  stars = [];
  for(let i=0;i<N;i++) stars.push(spawnStar(true));
}

function drawFrame(){
  ctx.fillStyle='rgba(0,0,0,0.18)';
  ctx.fillRect(0,0,W,H);
  stars.forEach(s=>{
    const dist = Math.hypot(s.x-W/2, s.y-H/2);
    s.speed += dist/18000;
    s.x += Math.cos(s.angle)*s.speed*1.8;
    s.y += Math.sin(s.angle)*s.speed*1.8;
    s.alpha = Math.min(1, s.alpha+.015);
    ctx.save();
    ctx.globalAlpha = s.alpha;
    ctx.strokeStyle = s.hue;
    ctx.lineWidth   = s.size;
    ctx.beginPath();
    ctx.moveTo(s.ox, s.oy);
    ctx.lineTo(s.x, s.y);
    ctx.stroke();
    s.ox = s.x; s.oy = s.y;
    ctx.restore();
    if(s.x<0||s.x>W||s.y<0||s.y>H){
      Object.assign(s, spawnStar(false));
      const a2 = Math.random()*Math.PI*2;
      s.angle=a2; s.x=W/2+Math.cos(a2)*2; s.y=H/2+Math.sin(a2)*2;
      s.ox=s.x; s.oy=s.y; s.speed=.6+Math.random()*1.4;
    }
  });
  animId = requestAnimationFrame(drawFrame);
}

window.addEventListener('resize', resize);
resize();
starsInit();
drawFrame();

setTimeout(()=>{ document.getElementById('hyper-btn').classList.add('show'); }, 1200);

function _stopHyper(){
  cancelAnimationFrame(animId);
}

/* ════════════════════════════════
   TRANSICIÓN EFECTO FLASH BLANCO
════════════════════════════════ */
function triggerFlashTransition(callback) {
  const flash = document.createElement('div');
  flash.style.cssText = 'position:fixed;inset:0;z-index:99;background:white;opacity:0;transition:opacity .2s ease-out';
  document.body.appendChild(flash);
  requestAnimationFrame(() => { flash.style.opacity = '1'; });
  setTimeout(() => {
    callback();
    requestAnimationFrame(() => {
      flash.style.opacity = '0';
      setTimeout(() => flash.remove(), 300);
    });
  }, 250);
}

/* ════════════════════════════════
   PÉTALOS CAUTIVADORES DE FONDO
════════════════════════════════ */
(function(){
  const chars=['❀','✿','❁','✾','·'];
  const pc=document.getElementById('petals-container');
  for(let i=0;i<22;i++){
    const d=document.createElement('div');
    d.className='petal';
    d.textContent=chars[Math.floor(Math.random()*chars.length)];
    d.style.left=Math.random()*100+'vw';
    d.style.animationDuration=(10+Math.random()*14)+'s';
    d.style.animationDelay=(Math.random()*14)+'s';
    d.style.fontSize=(.7+Math.random()*1.1)+'rem';
    d.style.color=`hsl(${325+Math.random()*45},${65+Math.random()*25}%,${60+Math.random()*18}%)`;
    pc.appendChild(d);
  }
})();

/* ════════════════════════════════
   ESCENA 2: MAQUINA DE ESCRIBIR (TEXTO BEBAS NEUE SIN EMOJIS)
════════════════════════════════ */
function launchJourney(){
  const btn = document.getElementById('hyper-btn');
  btn.style.pointerEvents='none';
  btn.style.opacity='0';

  setTimeout(() => {
    triggerFlashTransition(() => {
      _stopHyper();
      document.getElementById('hyperspace').style.display='none';
      document.getElementById('bg').classList.add('rosado');
      document.getElementById('bg-blur').classList.add('show');
      
      const sw = document.getElementById('screen-starwars');
      sw.classList.add('active');

      const frases = [
        "NO ES POR NADA...",
        "PERO ERES TAN LINDA.",
        "SOY SUPER FAN DE TUS OJOS.",
        "NO EXISTEN OTROS MAS LINDOS...",
        "O ESO CREO...",
        "A VECES ME PREGUNTO SI ES VERDAD.",
        "PORQUE CADA DIA QUE PASA...",
        "ME DOY CUENTA QUE NO ES NORMAL.",
        "QUE LINDO TENER A ALGUIEN COMO TU...",
        "UNA AMIGA SIN IGUAL."
      ];

      let contenedor = document.getElementById('sw-text');
      let fraseIndex = 0;

      function escribirFrase() {
        if (fraseIndex < frases.length) {
          let textoActual = frases[fraseIndex];
          let i = 0;
          contenedor.innerHTML = ""; 
          contenedor.style.opacity = "1";

          function letraPorLetra() {
            if (i < textoActual.length) {
              contenedor.innerHTML += textoActual.charAt(i);
              i++;
              setTimeout(letraPorLetra, 50); 
            } else {
              setTimeout(() => {
                contenedor.style.opacity = "0";
                setTimeout(() => {
                  fraseIndex++;
                  escribirFrase();
                }, 500); 
              }, 2000); 
            }
          }
          letraPorLetra();
        } else {
          setTimeout(() => {
            triggerFlashTransition(() => {
              sw.style.display = 'none';
              startDrawing();
            });
          }, 400);
        }
      }

      escribirFrase();
    });
  }, 1000);
}

/* ════════════════════════════════
   ESCENA 3: DIBUJO DEL TULIPÁN DE 6 PÉTALOS
════════════════════════════════ */
function startDrawing(){
  const drawScreen = document.getElementById('screen-draw');
  drawScreen.classList.add('visible');

  document.querySelectorAll('.draw-path').forEach(el=>{
    let len = Math.ceil(el.getTotalLength());
    el.style.setProperty('--len', len);
    el.style.strokeDasharray = len;
    el.style.strokeDashoffset = len;
  });

  document.querySelectorAll('.draw-path').forEach(el=>{
    const delay = parseFloat(el.style.getPropertyValue('--delay')||'0');
    setTimeout(()=>el.classList.add('drawn'), delay*1000);
  });

  const fills=[
    {id:'f-tallo',t:800},{id:'f-hoja',t:1500},
    {id:'f-pet-atras1',t:2000},{id:'f-pet-atras2',t:2500},
    {id:'f-pet-izq',t:3100},{id:'f-pet-der',t:3700},
    {id:'f-pet-subcentro',t:4500},{id:'f-pet-centro',t:5300}
  ];
  fills.forEach(({id,t})=>{
    setTimeout(()=>{
      const el=document.getElementById(id);
      if(el) el.classList.add('filled');
    }, t);
  });

  const dot=document.getElementById('cursor-dot');
  const svgEl=document.getElementById('drawing-svg');
  const wrapper=document.getElementById('svg-wrapper');
  const pathOrder=['d-tallo','d-hoja','d-pet-1','d-pet-2','d-pet-3','d-pet-4','d-pet-5','d-pet-6'];

  pathOrder.forEach(pid=>{
    const el=document.getElementById(pid);
    if(!el) return;
    const delay = parseFloat(el.style.getPropertyValue('--delay')||'0')*1000;
    const dur   = parseFloat(el.style.getPropertyValue('--dur')||'1')*1000;
    setTimeout(()=>{
      dot.style.opacity='1';
      let start=null;
      function step(ts){
        if(!start) start=ts;
        const p=Math.min((ts-start)/dur,1);
        try{
          const len=el.getTotalLength();
          const pt=el.getPointAtLength(p*len);
          const sr=svgEl.getBoundingClientRect();
          const wr=wrapper.getBoundingClientRect();
          dot.style.left=(sr.left-wr.left+pt.x*(sr.width/400))+'px';
          dot.style.top =(sr.top -wr.top +pt.y*(sr.height/400))+'px';
        }catch(e){}
        if(p<1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }, delay);
  });

  // ¡SOLUCIONADO AQUÍ! Ahora detecta correctamente el fin de 'd-pet-6' para pasar al corazón
  const ultimoPetalo = document.getElementById('d-pet-6');
  if (ultimoPetalo) {
    ultimoPetalo.addEventListener('transitionend', (e) => {
      // Nos aseguramos de actuar solo cuando termine el stroke-dashoffset
      if (e.propertyName === 'stroke-dashoffset') {
        setTimeout(()=>{
          dot.style.opacity='0';
          triggerFlashTransition(() => {
            drawScreen.style.display='none';
            startHeartScene();
          });
        }, 500);
      }
    });
  }
}

/* ════════════════════════════════
   ESCENA 4: CANVAS CORAZÓN LENTO Y FIJO (DETALLADO)
════════════════════════════════ */
function startHeartScene(){
  const bg = document.getElementById('bg');
  const bgBlur = document.getElementById('bg-blur');
  bg.className = ''; 
  bg.style.background = '#020104'; 
  bgBlur.style.background = 'radial-gradient(circle at 50% 50%, rgba(244,143,177,0.15) 0%, transparent 75%)';
  bgBlur.classList.add('show');

  const screen=document.getElementById('screen-heart');
  screen.classList.add('visible');

  const canvas=document.getElementById('heart-canvas');
  const ctx=canvas.getContext('2d');

  const SIZE=Math.min(window.innerWidth*.85, 380);
  canvas.width=SIZE; canvas.height=SIZE;

  function heartFormula(t, scale) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
    return { x: SIZE/2 + x * scale, y: SIZE/2 + y * scale };
  }

  const scale = (SIZE/2) * 0.82 / 16;
  
  let currentT = 0; 
  const totalSteps = 380; 
  const stepIncrement = (Math.PI * 2) / totalSteps;
  const puntosDibujados = [];

  function drawHeartSlowly() {
    ctx.clearRect(0, 0, SIZE, SIZE);

    if (currentT <= Math.PI * 2) {
      puntosDibujados.push(heartFormula(currentT, scale));
      currentT += stepIncrement;
      renderLine(); 
      requestAnimationFrame(drawHeartSlowly);
    } else {
      renderLine();
      
      document.getElementById('heart-msg').classList.add('show');
      document.getElementById('heart-lv').classList.add('show');

      function keepHeartAlive() {
        ctx.clearRect(0, 0, SIZE, SIZE);
        renderLine();
        requestAnimationFrame(keepHeartAlive);
      }
      keepHeartAlive();
    }
  }

  function renderLine() {
    if (puntosDibujados.length < 2) return;
    
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(puntosDibujados[0].x, puntosDibujados[0].y);
    for (let i = 1; i < puntosDibujados.length; i++) {
      ctx.lineTo(puntosDibujados[i].x, puntosDibujados[i].y);
    }
    
    ctx.strokeStyle = 'rgba(255, 64, 129, 0.4)';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff4081';
    ctx.stroke();
    
    ctx.strokeStyle = '#fff0f5'; 
    ctx.lineWidth = 3;
    ctx.shadowBlur = 0;
    ctx.stroke();
    ctx.restore();
  }

  requestAnimationFrame(drawHeartSlowly);
}