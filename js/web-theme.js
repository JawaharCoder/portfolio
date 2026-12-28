(()=>{
const root=document.documentElement,c=document.getElementById('city'),x=c.getContext('2d'),btn=document.getElementById('lights');
function draw(){
  const on=root.dataset.lights==='on',d=devicePixelRatio||1,w=innerWidth,h=innerHeight;
  c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);
  let n=7;const r=()=>(n=(n*16807)%2147483647)/2147483647;
  const g=x.createLinearGradient(0,0,0,h);
  (on?['#9fc0ff','#eef2fb','#ffd9d0']:['#000','#12040a','#4a0710']).forEach((col,i)=>g.addColorStop(i/2,col));
  x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle=on?'#ffffffcc':'#d9162c';x.beginPath();x.arc(w*.8,h*.2,Math.min(w,h)*.09,0,7);x.fill();
  [[.55,on?'#8a9cc9':'#1c080d'],[.38,on?'#54679c':'#0c0406'],[.22,on?'#2b3763':'#030102']].forEach(([s,col])=>{
    for(let i=0;i<w;){const bw=40+r()*70,bh=h*s*(.45+r()*.55);
      x.fillStyle=col;x.fillRect(i,h-bh,bw,bh);
      if(r()>.6)x.fillRect(i+bw/2,h-bh-22,3,22);
      x.fillStyle=on?'#dfe8ff55':'#ff3b4a66';
      for(let a=i+7;a<i+bw-7;a+=12)for(let b=h-bh+10;b<h;b+=16)if(r()>.82)x.fillRect(a,b,4,6);
      i+=bw+3}
  });
  x.strokeStyle=on?'#1c43b844':'#ffffff30';x.lineWidth=1;
  [[0,0,0],[w,0,Math.PI/2]].forEach(([cx,cy,start])=>{
    const R=Math.min(w,h)*.55,a=[0,1,2,3,4,5,6].map(i=>start+i*Math.PI/12);
    const pt=(t,q)=>[cx+Math.cos(t)*q,cy+Math.sin(t)*q];
    a.forEach(t=>{x.beginPath();x.moveTo(cx,cy);x.lineTo(...pt(t,R));x.stroke()});
    for(let q=R/8;q<R;q+=R/8){x.beginPath();x.moveTo(...pt(a[0],q));
      for(let i=1;i<7;i++)x.quadraticCurveTo(...pt((a[i-1]+a[i])/2,q*.86),...pt(a[i],q));x.stroke()}
  });
}
const svg='<svg viewBox="0 0 60 60" aria-hidden="true"><path fill="none" stroke="#c4142a" stroke-width="2.5" stroke-linecap="round" d="M26 26L14 16 8 24M25 30L10 27 3 38M26 34L13 40 10 52M28 37L21 47 24 57M34 26L46 16 52 24M35 30L50 27 57 38M34 34L47 40 50 52M32 37L39 47 36 57"/><g fill="#09090b" stroke="#e1061f" stroke-width="1.5"><circle cx="30" cy="23" r="7"/><ellipse cx="30" cy="38" rx="10" ry="12"/></g><path fill="#ff2d3f" d="M26 33h8l-3 5 3 6h-8l3-6z"/></svg>';
[['6%',0],['91%',-4.5]].forEach(([left,delay])=>{const s=document.createElement('div');s.className='spider drop';s.style.left=left;s.style.animationDelay=delay+'s';s.innerHTML=svg;document.body.append(s)});
addEventListener('pointerdown',e=>{const s=document.createElement('div');s.className='shot';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.append(s);setTimeout(()=>s.remove(),800)});
function lights(on){root.dataset.lights=on?'on':'off';btn.textContent=on?'Lights off':'Lights on';btn.setAttribute('aria-pressed',on);try{localStorage.setItem('lights',root.dataset.lights)}catch(e){}draw()}
btn.onclick=()=>lights(root.dataset.lights!=='on');
let saved;try{saved=localStorage.getItem('lights')}catch(e){}
lights(saved==='on');
addEventListener('resize',draw);
})();
