/* Writing practice for My Alphabet World. No network, no libraries.
   Units: top line y=0, middle y=50, base (red) y=100, bottom y=150. */
(function(){
"use strict";

// L = straight lines through points. A = oval arc: cx,cy,rx,ry,from,to (degrees, growing = clockwise).
const L=(...p)=>({t:"L",p}), A=(...p)=>({t:"A",p});
const bowl=()=>[A(24,75,24,25,0,-360)];
const stem=(x,y0,y1)=>[L(x,y0,x,y1)];
const hump=()=>[L(0,72),A(22,72,22,22,180,360),L(44,100)];
const LETTERS={
A:[[L(35,0,0,100)],[L(35,0,70,100)],[L(13,63,57,63)]],
B:[stem(0,0,100),[L(0,0,30,0),A(30,25,25,25,-90,90),L(0,50)],[L(0,50,32,50),A(32,75,27,25,-90,90),L(0,100)]],
C:[[A(40,50,40,50,-40,-320)]],
D:[stem(0,0,100),[L(0,0,20,0),A(20,50,45,50,-90,90),L(0,100)]],
E:[stem(0,0,100),[L(0,0,55,0)],[L(0,50,45,50)],[L(0,100,55,100)]],
F:[stem(0,0,100),[L(0,0,55,0)],[L(0,50,45,50)]],
G:[[A(40,50,40,50,-40,-360),L(46,50)]],
H:[stem(0,0,100),stem(60,0,100),[L(0,50,60,50)]],
I:[stem(25,0,100),[L(5,0,45,0)],[L(5,100,45,100)]],
J:[[L(45,0,45,75),A(22.5,75,22.5,25,0,180)],[L(25,0,65,0)]],
K:[stem(0,0,100),[L(55,0,0,55)],[L(16,39,58,100)]],
L:[[L(0,0,0,100,50,100)]],
M:[stem(0,0,100),[L(0,0,35,60,70,0)],stem(70,0,100)],
N:[stem(0,0,100),[L(0,0,60,100)],stem(60,0,100)],
O:[[A(38,50,38,50,-90,-450)]],
P:[stem(0,0,100),[L(0,0,30,0),A(30,27,27,27,-90,90),L(0,54)]],
Q:[[A(38,50,38,50,-90,-450)],[L(48,70,80,104)]],
R:[stem(0,0,100),[L(0,0,30,0),A(30,27,27,27,-90,90),L(0,54)],[L(22,54,58,100)]],
S:[[A(30,25,28,25,-30,-270),A(30,75,30,25,-90,150)]],
T:[stem(35,0,100),[L(0,0,70,0)]],
U:[[L(0,0,0,68),A(32,68,32,32,180,0),L(64,0)]],
V:[[L(0,0,32,100,64,0)]],
W:[[L(0,0,22,100,44,20,66,100,88,0)]],
X:[[L(0,0,62,100)],[L(62,0,0,100)]],
Y:[[L(0,0,32,50)],[L(64,0,32,50)],stem(32,50,100)],
Z:[[L(0,0,60,0,0,100,60,100)]],
a:[bowl(),stem(48,50,100)],
b:[stem(0,0,100),[A(24,75,24,25,180,540)]],
c:[[A(26,75,26,25,-40,-320)]],
d:[bowl(),stem(48,0,100)],
e:[[L(2,75,50,75),A(26,75,24,25,0,-315)]],
f:[[A(35,18,17,18,-20,-180),L(18,100)],[L(2,50,36,50)]],
g:[bowl(),[L(48,50,48,128),A(26,128,22,22,0,150)]],
h:[stem(0,0,100),hump()],
i:[stem(5,50,100),stem(5,29,33)],
j:[[L(30,50,30,128),A(12,128,18,22,0,160)],stem(30,29,33)],
k:[stem(0,0,100),[L(40,50,0,78)],[L(14,68,42,100)]],
l:[stem(5,0,100)],
m:[stem(0,50,100),[L(0,68),A(18,68,18,18,180,360),L(36,100)],[L(36,68),A(54,68,18,18,180,360),L(72,100)]],
n:[stem(0,50,100),hump()],
o:[[A(25,75,25,25,-90,-450)]],
p:[stem(0,50,150),[A(24,75,24,25,180,540)]],
q:[bowl(),[L(48,50,48,150,62,136)]],
r:[stem(0,50,100),[L(0,72),A(22,72,22,22,180,305)]],
s:[[A(20,62.5,18,12.5,-30,-270),A(20,87.5,20,12.5,-90,150)]],
t:[stem(18,12,100),[L(2,50,36,50)]],
u:[[L(0,50,0,78),A(22,78,22,22,180,0),L(44,50)],stem(44,50,100)],
v:[[L(0,50,23,100,46,50)]],
w:[[L(0,50,17,100,34,60,51,100,68,50)]],
x:[[L(0,50,44,100)],[L(44,50,0,100)]],
y:[[L(0,50,24,100)],[L(48,50,4,142)]],
z:[[L(0,50,44,50,0,100,44,100)]]
};

/* ---------- geometry ---------- */
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const length=s=>s.reduce((t,p,i)=>i?t+dist(s[i-1],p):0,0);
function resample(s,step=2){
  const out=[s[0]];
  for(let i=1;i<s.length;i++){const a=s[i-1],b=s[i],n=Math.ceil(dist(a,b)/step);for(let k=1;k<=n;k++)out.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);}
  return out;
}
function bounds(strokes){const p=strokes.flat(),x=p.map(q=>q[0]),y=p.map(q=>q[1]);return{x0:Math.min(...x),x1:Math.max(...x),y0:Math.min(...y),y1:Math.max(...y)};}
const cache={};
function template(ch){
  if(cache[ch])return cache[ch];
  const strokes=LETTERS[ch].map(segs=>{
    const pts=[];
    segs.forEach(g=>{
      if(g.t==="L")for(let i=0;i<g.p.length;i+=2)pts.push([g.p[i],g.p[i+1]]);
      else{const[cx,cy,rx,ry,a0,a1]=g.p;for(let i=0;i<=48;i++){const a=(a0+(a1-a0)*i/48)*Math.PI/180;pts.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)]);}}
    });
    return resample(pts);
  });
  const b=bounds(strokes),mid=(b.x0+b.x1)/2;
  return cache[ch]=strokes.map(s=>s.map(p=>[p[0]-mid,p[1]]));
}

/* ---------- checking ---------- */
const nearest=(p,pts)=>{let m=1e9;const x=p[0],y=p[1];for(let i=0;i<pts.length;i++){const a=pts[i][0]-x,b=pts[i][1]-y,d=a*a+b*b;if(d<m)m=d;}return Math.sqrt(m);};
function measure(user,tpl,tol){
  const u=user.flat(),t=tpl.flat();
  const du=u.map(p=>nearest(p,t)),perStroke=tpl.map(s=>s.map(p=>nearest(p,u)));
  const dt=perStroke.flat(),mean=a=>a.reduce((x,y)=>x+y,0)/a.length,frac=a=>a.filter(d=>d<=tol).length/a.length;
  return{dist:(mean(du)+mean(dt))/2,acc:frac(du),cov:frac(dt),minStroke:Math.min(...perStroke.map(frac))};
}
// Practice lines: the child may write anywhere across the line and a bit wider or narrower.
// Height is never adjusted, so the letter must sit on the correct lines.
function fit(user,ch,tol,free){
  const tpl=template(ch);
  if(!free)return measure(user,tpl,tol);
  const b=bounds(user),mid=(b.x0+b.x1)/2;
  let best=null;
  for(const sx of [0.75,0.9,1,1.15,1.3])for(const dx of [-5,0,5]){
    const moved=user.map(s=>s.map(p=>[(p[0]-mid)*sx+dx,p[1]])),m=measure(moved,tpl,tol);
    if(!best||m.dist<best.dist){best=m;best.user=moved;}
  }
  return best;
}
// Lookalikes (o/a, c/o, O/Q) differ only in a small part, so compare just that part.
function lookalike(user,ch,k){
  const u=user.flat(),a=template(ch).flat(),b=template(k).flat();
  const only=(x,y)=>x.filter(p=>nearest(p,y)>5),mean=x=>x.reduce((t,p)=>t+nearest(p,u),0)/x.length;
  const mine=only(a,b),theirs=only(b,a);
  const missing=mine.length>3?mean(mine):null,extra=theirs.length>3?mean(theirs):null;
  if(extra===null)return missing!==null&&missing>6.5;
  return extra<5.5&&(missing===null||missing>5.5);
}
const good=m=>m.acc>=0.8&&m.cov>=0.82&&m.minStroke>=0.7;
function check(strokes,ch,free){
  const user=strokes.filter(s=>s.length).map(s=>resample(s));
  if(!user.length)return{ok:false,msg:"Write the letter first."};
  const tpl=template(ch),tol=free?13:11;
  const len=a=>a.reduce((t,s)=>t+length(s),0);
  if(len(user)>len(tpl)*1.8+20)return{ok:false,msg:"Lots of lines there. Clear and write it once."};
  const m=fit(user,ch,tol,free);
  const upper=ch===ch.toUpperCase();
  let other=null,otherM=null;const fits={};
  for(const k in LETTERS){
    if(k===ch||(k===k.toUpperCase())!==upper)continue;
    const o=fits[k]=fit(user,k,tol,free);
    if(good(o)&&(!otherM||o.dist<otherM.dist)){other=k;otherM=o;}
  }
  if(otherM&&otherM.dist<m.dist*0.75&&m.dist-otherM.dist>1.2)return{ok:false,looks:other,msg:`That looks like "${other}". Let's try "${ch}" again.`};
  if(free&&good(m))for(const k in LETTERS){
    if(k===ch||(k===k.toUpperCase())!==upper)continue;
    const o=fits[k];
    if(good(o)&&o.dist<m.dist+2.5&&lookalike(m.user,ch,k))return{ok:false,looks:k,msg:`That looks like "${k}". Let's try "${ch}" again.`};
  }
  if(good(m))return{ok:true,stars:m.dist<4?3:m.dist<6.5?2:1,msg:m.dist<4?"Excellent!":m.dist<6.5?"Very good!":"Good try, that's right!"};
  // Explain what went wrong.
  const flipped=user.map(s=>s.map(p=>[-p[0],p[1]])),fm=fit(flipped,ch,tol,true);
  if(free&&good(fm)&&fm.dist<m.dist*0.7)return{ok:false,msg:"It's facing the wrong way. Look at the example."};
  const a=bounds(user),t=bounds(tpl),h=a.y1-a.y0,th=t.y1-t.y0;
  if(free&&(h<th*0.75||h>th*1.3||Math.abs((a.y0+a.y1)-(t.y0+t.y1))/2>10))return{ok:false,msg:"Check the lines: where does it start and stop?"};
  if(m.minStroke<0.7||m.cov<0.82)return{ok:false,msg:"Some part is missing. Try again."};
  return{ok:false,msg:"A bit outside the shape. Go slowly and try again."};
}
// Tracing tip only: did each stroke start at the dot and follow the arrow?
function orderTip(strokes,ch){
  const tpl=template(ch),user=strokes.filter(s=>s.length);
  if(user.length!==tpl.length)return"";
  const okAll=tpl.every((t,i)=>{const s=user[i];if(length(t)<8)return true;
    const a=s[0],z=s[s.length-1],closed=dist(t[0],t[t.length-1])<6;
    if(closed){const q=s[Math.floor(s.length/4)],r=t[Math.floor(t.length/4)];return dist(a,t[0])<22&&dist(q,r)<28;}
    return dist(a,t[0])+dist(z,t[t.length-1])<dist(a,t[t.length-1])+dist(z,t[0]);});
  return okAll?"":" Next time follow the numbers and arrows.";
}

if(typeof module!=="undefined"){module.exports={LETTERS,template,check};return;}

/* ---------- screen ---------- */
const $=id=>document.getElementById(id);
const abc="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let upper=true,index=0,pads=[],demo=0;
const ch=()=>upper?abc[index]:abc[index].toLowerCase();
function rec(c){data.writing=data.writing||{};return data.writing[c]=data.writing[c]||{attempts:0,correct:0,traced:0};}

function makePad(canvas,kind,out){
  const pad={canvas,kind,out,strokes:[],active:null,result:null,scale:1,ox:0,oy:0};
  const pos=e=>{const r=canvas.getBoundingClientRect();return[(e.clientX-r.left-pad.ox)/pad.scale,(e.clientY-r.top-pad.oy)/pad.scale];};
  canvas.onpointerdown=e=>{if(pad.active!==null)return;e.preventDefault();canvas.setPointerCapture(e.pointerId);stopDemo();pad.active=e.pointerId;pad.strokes.push([pos(e)]);pad.result=null;out.textContent="";draw(pad);};
  canvas.onpointermove=e=>{if(e.pointerId!==pad.active)return;pad.strokes[pad.strokes.length-1].push(pos(e));draw(pad);};
  canvas.onpointerup=canvas.onpointercancel=e=>{if(e.pointerId===pad.active)pad.active=null;};
  return pad;
}
function draw(pad,demoStrokes){
  const c=pad.canvas,w=c.clientWidth,h=c.clientHeight;if(!w)return;
  const d=window.devicePixelRatio||1;
  if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d);}
  const g=c.getContext("2d");g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
  const trace=pad.kind==="trace";
  pad.scale=h/(trace?196:184);pad.oy=(trace?22:17)*pad.scale;pad.ox=w/2;
  const s=pad.scale,X=x=>pad.ox+x*s,Y=y=>pad.oy+y*s;
  const line=(y,color,dash)=>{g.beginPath();g.setLineDash(dash||[]);g.strokeStyle=color;g.lineWidth=1.5;g.moveTo(6,Y(y));g.lineTo(w-6,Y(y));g.stroke();};
  line(0,"#8fb4e3");line(50,"#8fb4e3",[7,5]);line(100,"#e08a8a");line(150,"#8fb4e3");g.setLineDash([]);
  g.lineCap=g.lineJoin="round";
  const path=(pts,color,width,dash)=>{if(!pts.length)return;g.beginPath();g.setLineDash(dash||[]);g.strokeStyle=color;g.lineWidth=width;g.moveTo(X(pts[0][0]),Y(pts[0][1]));for(const p of pts)g.lineTo(X(p[0]),Y(p[1]));if(pts.length===1)g.lineTo(X(pts[0][0])+.1,Y(pts[0][1]));g.stroke();g.setLineDash([]);};
  if(trace){
    const tpl=template(ch());
    tpl.forEach(t=>path(t,"#fde6c8",15*s));
    tpl.forEach(t=>path(t,"#b9835a",Math.max(2.5,2.6*s),[.1,7*s]));
  }
  pad.strokes.forEach(st=>path(st,pad.result===false?"#c4504f":pad.result?"#27845e":"#263044",(trace?7:5)*s));
  if(demoStrokes)demoStrokes.forEach(st=>path(st,"#f3a64a",9*s));
  if(trace&&!pad.strokes.length&&!demoStrokes){
    const used=[];
    template(ch()).forEach((t,i)=>{
      if(length(t)>8){ // arrow a little way along the stroke
        const k=Math.min(t.length-2,Math.max(2,Math.floor(t.length*.3))),a=t[k-1],b=t[k+1],an=Math.atan2(b[1]-a[1],b[0]-a[0]),x=X(t[k][0]),y=Y(t[k][1]),r=6*s;
        g.beginPath();g.fillStyle="#2f6fd0";g.moveTo(x+Math.cos(an)*r,y+Math.sin(an)*r);g.lineTo(x+Math.cos(an+2.5)*r,y+Math.sin(an+2.5)*r);g.lineTo(x+Math.cos(an-2.5)*r,y+Math.sin(an-2.5)*r);g.fill();
      }
      let n=0;while(n<t.length-1&&used.some(u=>dist(u,t[n])<13))n+=3;
      const p=t[Math.min(n,t.length-1)];used.push(p);
      g.beginPath();g.fillStyle="#27845e";g.arc(X(p[0]),Y(p[1]),6.5*s,0,7);g.fill();
      g.fillStyle="#fff";g.font=`bold ${9*s}px system-ui`;g.textAlign="center";g.textBaseline="middle";g.fillText(i+1,X(p[0]),Y(p[1]));
    });
  }
  if(pad.kind==="help"&&!pad.strokes.length){const p=template(ch())[0][0];g.beginPath();g.fillStyle="#27845e";g.arc(X(p[0]),Y(p[1]),4*s,0,7);g.fill();}
}
function stopDemo(){if(demo){cancelAnimationFrame(demo);demo=0;draw(pads[0]);}}
function playDemo(){
  stopDemo();const pad=pads[0];pad.strokes=[];pad.result=null;pad.out.textContent="";
  const tpl=template(ch()),total=tpl.reduce((a,s)=>a+s.length+12,0);let start=null;
  const step=t=>{if(start===null)start=t;let n=Math.floor((t-start)/1000*55);const done=[];
    for(const s of tpl){if(n<=0)break;done.push(s.slice(0,n));n-=s.length+12;}
    draw(pad,done);
    demo=Math.floor((t-start)/1000*55)<total+20?requestAnimationFrame(step):0;if(!demo)draw(pad);};
  demo=requestAnimationFrame(step);
}
function runCheck(pad){
  stopDemo();
  if(pad.result!==null)return; // already checked, nothing new to count
  const free=pad.kind!=="trace",r=check(pad.strokes,ch(),free);
  if(!pad.strokes.length){pad.out.textContent=r.msg;return;}
  pad.result=r.ok;const s=rec(ch());
  if(free){s.attempts++;if(r.ok)s.correct++;}else if(r.ok)s.traced++;
  save();
  pad.out.textContent=(r.ok?"⭐".repeat(r.stars)+" ":"")+r.msg+(!free&&r.ok?orderTip(pad.strokes,ch()):"");
  pad.out.style.color=r.ok?"#27845e":"#c4504f";
  if(free&&!r.ok){ // a grown-up can overrule the checker
    const b=document.createElement("button");b.className="override";b.textContent="Grown-up: it's correct";
    b.onclick=()=>{s.correct++;save();pad.result=true;pad.out.textContent="⭐ Marked correct";pad.out.style.color="#27845e";draw(pad);drawPicker();};
    pad.out.appendChild(b);
  }
  draw(pad);drawPicker();
}
function clearPad(pad){stopDemo();pad.strokes=[];pad.active=null;pad.result=null;pad.out.textContent="";draw(pad);}
function drawPicker(){
  $("picker").innerHTML="";
  [...abc].forEach((l,i)=>{const c=upper?l:l.toLowerCase(),s=(data.writing||{})[c],b=document.createElement("button");
    b.textContent=c;b.className=(i===index?"sel ":"")+(s&&s.correct>=3?"done":s&&(s.correct||s.traced)?"started":"");
    b.onclick=()=>select(i);$("picker").appendChild(b);});
}
function select(i){index=(i+26)%26;pads.forEach(clearPad);$("writeTitle").textContent=`${upper?"Capital":"Small"} ${ch()}`;drawPicker();}

pads.push(makePad($("tracePad"),"trace",$("traceResult")));
for(let n=0;n<4;n++){
  const row=document.createElement("div");row.className="row";
  row.innerHTML=`<canvas class="linepad" aria-label="Practice line ${n+1}"></canvas><div class="rowbar"><span class="result" role="status"></span><button class="secondary">Clear</button><button class="secondary check">Check</button></div>`;
  $("rows").appendChild(row);
  const pad=makePad(row.querySelector("canvas"),n===0?"help":"free",row.querySelector(".result")),b=row.querySelectorAll(".rowbar > button");
  b[0].onclick=()=>clearPad(pad);b[1].onclick=()=>runCheck(pad);pads.push(pad);
}
$("showMe").onclick=playDemo;
$("traceClear").onclick=()=>clearPad(pads[0]);
$("traceCheck").onclick=()=>runCheck(pads[0]);
$("prevLetter").onclick=()=>select(index-1);
$("nextLetter").onclick=()=>select(index+1);
document.querySelectorAll("[data-case]").forEach(b=>b.onclick=()=>{upper=b.dataset.case==="upper";document.querySelectorAll("[data-case]").forEach(x=>x.classList.toggle("active",x===b));select(index);});
window.addEventListener("resize",()=>pads.forEach(p=>draw(p)));
window.writingShow=()=>select(index);
window.writingProgress=()=>{
  const w=data.writing||{},all=Object.values(w),a=all.reduce((t,s)=>t+s.attempts,0),c=all.reduce((t,s)=>t+s.correct,0);
  const list=keep=>Object.keys(w).filter(k=>keep(w[k])).sort().join(" ")||"none yet";
  $("writingStats").textContent=`Checked: ${a}. Correct: ${a?Math.round(c/a*100)+"%":"—"}. Written well 3+ times: ${list(s=>s.correct>=3)}. Needs practice: ${list(s=>s.attempts>=2&&s.correct/s.attempts<.7)}.`;
};
})();