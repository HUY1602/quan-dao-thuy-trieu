"use strict";
const $ = id => document.getElementById(id);
const map = $("map");
const ctx = map.getContext("2d");
const W = 1400, H = 850, rx = 83, ry = 53;
const harbors = islands.map(a => ({name:a[0], x:a[2]*14, y:a[3]*8.5}));
const docks = harbors.map(p => ({x:p.x+16,y:p.y+65}));
const boat = {...docks[0], vx:0, vy:0, heading:-.2, phase:0};
const keys = new Set();
const solved = new Set();

const stick = {x:0,y:0};
let docked=0, destination=null, route=[], high=0, wake=[], wakeClock=0;
let camera={x:0,y:0,s:1}, width=0,height=0, density=1,clock=0,last=0;
const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function clearWater(a,b){
  return harbors.every(p=>{
    const x=(a.x-p.x)/rx,y=(a.y-p.y)/ry;
    const dx=(b.x-a.x)/rx,dy=(b.y-a.y)/ry;
    const t=clamp(-(x*dx+y*dy)/(dx*dx+dy*dy||1),0,1);
    return (x+t*dx)**2+(y+t*dy)**2>=1;
  });
}
// Tangent waypoints around each shoreline form a small reusable navigation graph.
const nodes=harbors.flatMap(p=>Array.from({length:12},(_,i)=>{
  const angle=i*Math.PI/6;
  return {x:p.x+rx*1.10*Math.cos(angle),y:p.y+ry*1.10*Math.sin(angle)};
}));
const edges=nodes.map(a=>nodes.flatMap((b,i)=>a!==b&&clearWater(a,b)?[i]:[]));
function findRoute(start,end){
  if(clearWater(start,end))return [end];
  const costs=nodes.map(n=>clearWater(start,n)?dist(start,n):Infinity);
  const previous=nodes.map(()=>-1), visited=new Set();
  while(visited.size<nodes.length){
    let best=-1;
    for(let i=0;i<nodes.length;i++)if(!visited.has(i)&&Number.isFinite(costs[i])&&(best<0||costs[i]<costs[best]))best=i;
    if(best<0)break;
    visited.add(best);
    for(const j of edges[best]){
      const cost=costs[best]+dist(nodes[best],nodes[j]);
      if(cost<costs[j]){costs[j]=cost; previous[j]=best}
    }
  }
  let tail=-1,min=Infinity;
  nodes.forEach((n,i)=>{const cost=costs[i]+dist(n,end);if(cost<min&&clearWater(n,end)){tail=i;min=cost}});
  if(tail<0)return [];
  const path=[end];
  while(tail>=0){path.unshift(nodes[tail]);tail=previous[tail]}
  return path;
}
function display(){
  $("tide").hidden=false;
  $("caveSound").hidden=!(ashore&&(docked===2||docked===1));
  if(ashore){displayShore();return}
  const a=islands[docked];
  $("ports").value=destination??docked;
  $("status").textContent=a?"Đã cập bến":destination!==null?"Đang chèo tới":"Đang trên biển";
  $("place").textContent=a?a[0]:destination!==null?harbors[destination].name:"Vùng nước mở";
  $("story").textContent=a?(docked===1&&solved.has(7)?(endingSeen?"Ngọn đèn bên hải đồ vẫn chờ người trở về.":"Đã về Bến Một Đốm. Lên bờ nói chuyện với bà để cùng nhìn lại hành trình."):docked===1&&knowsTroiDuoiChan?"Bà đã chỉ đường tới Đảo Trời Dưới Chân. Mở Manh mối của bà để xem lại.":docked===1&&solved.has(4)?"Hãy lên bờ kể cho bà về lời nhắn trong hồ kín.":docked===1&&knowsTuiAo?"Bà đã chỉ đường tới Hòn Túi Áo. Mở Manh mối của bà để xem lại.":docked===1&&saplingSketched?"Bà đang ngồi bên bến. Mang bản vẽ cây bàng non tới cho bà xem.":docked===1&&knowsConChanDai?"Bà đã chỉ đường tới Cồn Chân Dài. Mở Manh mối của bà để xem lại.":docked===1&&knowsHangHat?"Bà đã chỉ đường tới Đảo Hang Hát. Chọn đảo ấy trong mục Đi tới để tiếp tục.":solved.has(docked)?a[8]:a[4]):"Chọn điểm đến trên hải đồ hoặc tự điều khiển mái chèo.";
  $("act").hidden=!a;
  if(a)$("act").textContent="Lên bờ";
  $("count").textContent=solved.size+" / 8 bí ẩn";
  $("waterLevel").textContent=high?"≈ Triều cao":"≈ Triều thấp";
  $("tide").textContent=high?"Chờ nước rút":"Chờ nước lên";
}
function steer(end,id=null){
  const path=findRoute(boat,end);
  if(!path.length)return;
  docked=-1;destination=id;route=path;display();
}
function seaMenu(){
  $("navLabel").textContent="Đi tới";
  $("ports").replaceChildren(new Option("Chọn đảo…","-1"));
  harbors.forEach((p,i)=>$("ports").add(new Option(p.name+(i===7&&knowsSanTrong?" · Manh mối mới":i===6&&knowsBacCho?" · Manh mối mới":i===5&&knowsTroiDuoiChan?" · Manh mối mới":i===4&&knowsTuiAo?" · Manh mối mới":i===3&&knowsConChanDai?" · Manh mối mới":i===2&&knowsHangHat?" · Bà cụ chỉ đường":""),i)));
}
seaMenu();
$("ports").onchange=e=>{
  const i=Number(e.target.value);
  if(ashore)approachShore(i);
  else if(i>=0)steer(docks[i],i);
  map.focus({preventScroll:true});
};
$("act").onclick=()=>{if(ashore)interactShore();else if(docked>=0)enterShore()};
const backgrounds=[];
function backdrop(){
  if(!backgrounds[high]){
    const c=document.createElement("canvas");c.width=W*1.5;c.height=H*1.5;
    const g=c.getContext("2d");g.scale(1.5,1.5);paintWorld(g,harbors,!!high);
    g.fillStyle="#718b84";g.beginPath();g.moveTo(690,192);g.bezierCurveTo(692,151,743,151,750,185);g.lineTo(764,177);g.lineTo(757,194);g.closePath();g.fill();
    g.fillStyle="#d4dfbd";g.beginPath();g.ellipse(718,171,15,4,-.25,0,7);g.fill();
    g.textAlign="center";g.font="14px Segoe UI";g.fillStyle="#ffebc9";g.fillText("Hòn Cá Voi",725,214);
    backgrounds[high]=c;
  }
  return backgrounds[high];
}
$("tide").onclick=()=>{if(docked===6){if(ashore){showCard("Con nước rút sâu","Hai bà cháu tranh thủ quan sát dấu vết trước khi trở lại xuồng.","Hòn Bậc Chờ");return}waitBacCho();return}high=1-high;if(ashore){closeShoreCard();shoreBackdrop=null}display()};
const controlKeys=["arrowup","arrowdown","arrowleft","arrowright","w","s","a","d"];
window.addEventListener("keydown",e=>{
  const k=e.key.toLowerCase();
  if(ashore && handleShoreKey(e,k))return;
  if(!controlKeys.includes(k)||e.target.tagName==="SELECT"||e.ctrlKey||e.metaKey||e.altKey)return;
  e.preventDefault();keys.add(k);
});
window.addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
function stopInput(){keys.clear();stick.x=stick.y=0;$("stick").firstElementChild.style.transform=""}
window.addEventListener("blur",stopInput);
document.addEventListener("visibilitychange",()=>{stopInput();last=0});
function moveStick(e){
  const r=$("stick").getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,n=Math.max(28,Math.hypot(x,y));
  stick.x=x/n;stick.y=y/n;$("stick").firstElementChild.style.transform="translate("+stick.x*23+"px,"+stick.y*23+"px)";
}
$("stick").onpointerdown=e=>{$("stick").setPointerCapture(e.pointerId);moveStick(e)};
$("stick").onpointermove=e=>{if($("stick").hasPointerCapture(e.pointerId))moveStick(e)};
$("stick").onlostpointercapture=stopInput;
map.onpointerdown=e=>{
  const r=map.getBoundingClientRect(),p={x:(e.clientX-r.left)/camera.s+camera.x,y:(e.clientY-r.top)/camera.s+camera.y};
  if(ashore){shoreClick(p);map.focus({preventScroll:true});return}
  const id=harbors.findIndex(h=>((p.x-h.x)/85)**2+((p.y-h.y+14)/73)**2<1);
  if(id>=0)steer(docks[id],id);
  else steer({x:clamp(p.x,22,W-22),y:clamp(p.y,22,H-22)});
  map.focus({preventScroll:true});
};
function update(dt){
  const pressed=(k,l)=>Number(keys.has(k)||keys.has(l));
  let x=pressed("d","arrowright")-pressed("a","arrowleft")+stick.x;
  let y=pressed("s","arrowdown")-pressed("w","arrowup")+stick.y;
  const manual=Math.hypot(x,y)>.08;
  if(manual&&(route.length||docked>=0)){route=[];destination=null;docked=-1;display()}
  let target=route[0];
  if(target&&dist(boat,target)<3){
    boat.x=target.x;boat.y=target.y;route.shift();target=route[0];
    if(!target){docked=destination??-1;destination=null;boat.vx=boat.vy=0;display()}
  }
  let speed=145;
  if(!manual&&target){x=target.x-boat.x;y=target.y-boat.y;speed=Math.min(speed,Math.max(18,Math.hypot(x,y)*4))}
  const len=Math.hypot(x,y);
  if(len>.05){x/=len;y/=len}else{x=y=0}
  const ease=1-Math.exp(-dt*(target?13:5));
  boat.vx+=(x*speed-boat.vx)*ease;boat.vy+=(y*speed-boat.vy)*ease;
  let next={x:clamp(boat.x+boat.vx*dt,16,W-16),y:clamp(boat.y+boat.vy*dt,16,H-16)};
  if(target&&!manual){
    const d=dist(boat,target),step=Math.min(d,Math.hypot(boat.vx,boat.vy)*dt);
    next={x:boat.x+x*step,y:boat.y+y*step};
  }
  if(clearWater(boat,next)){boat.x=next.x;boat.y=next.y}
  else if(clearWater(boat,{x:next.x,y:boat.y}))boat.x=next.x;
  else if(clearWater(boat,{x:boat.x,y:next.y}))boat.y=next.y;
  const velocity=Math.hypot(boat.vx,boat.vy);
  if(velocity>2){
    const angle=Math.atan2(boat.vy,boat.vx)-boat.heading;
    boat.heading+=Math.atan2(Math.sin(angle),Math.cos(angle))*(1-Math.exp(-8*dt));
  }
  if(!target&&!manual&&velocity<18&&docked<0){
    const i=docks.findIndex(p=>dist(boat,p)<39);
    if(i>=0){docked=i;display()}
  }
  boat.phase+=dt*(1+velocity*.043);
  wakeClock+=dt;
  if(velocity>12&&wakeClock>.09){
    wake.push({x:boat.x-21*Math.cos(boat.heading),y:boat.y-21*Math.sin(boat.heading),a:boat.heading,t:clock});
    wakeClock=0;
  }
  while(wake.length&&clock-wake[0].t>1.7)wake.shift();
}
function resize(){
  width=map.clientWidth;height=map.clientHeight;density=Math.min(window.devicePixelRatio||1,2);
  map.width=Math.round(width*density);map.height=Math.round(height*density);
}
new ResizeObserver(resize).observe(map);resize();
let zoom=1.5, desiredZoom=1.5;
$("zoomIn").onclick=()=>{desiredZoom=Math.min(2.5,desiredZoom+.5)};
$("zoomOut").onclick=()=>{desiredZoom=Math.max(1,desiredZoom-.5)};
function draw(){
  const s=Math.max(width/W,height/H,width<700?.74:.58)*zoom;
  const cx=clamp(boat.x-width/s/2,0,Math.max(0,W-width/s)),cy=clamp(boat.y-height/s/2,0,Math.max(0,H-height/s));
  camera={x:cx,y:cy,s};
  ctx.setTransform(density*s,0,0,density*s,-cx*s*density,-cy*s*density);
  ctx.drawImage(backdrop(),0,0,W,H);
  ctx.lineCap="round";
  ctx.strokeStyle="#e3fff653";ctx.lineWidth=1.4;
  ctx.beginPath();
  for(let i=0;i<90;i++){
    const x=i*193%W+Math.sin(clock*.5+i)*5,y=i*101%H;
    if(!clearWater({x,y},{x,y}))continue;
    ctx.moveTo(x,y);ctx.quadraticCurveTo(x+5,y+2*Math.sin(clock+i),x+12,y);
  }
  ctx.stroke();
  if(route.length){
    ctx.save();ctx.beginPath();ctx.moveTo(boat.x,boat.y);route.forEach(p=>ctx.lineTo(p.x,p.y));ctx.setLineDash([2,10]);ctx.lineWidth=2;ctx.strokeStyle="#fff2c899";ctx.stroke();ctx.restore();
  }
  for(const w of wake){
    const age=clock-w.t,spread=5+age*8;
    ctx.save();ctx.translate(w.x,w.y);ctx.rotate(w.a);ctx.strokeStyle="rgba(245,255,237,"+(.55*(1-age/1.7))+")";
    ctx.beginPath();ctx.moveTo(-3,-spread);ctx.lineTo(2,-spread+3);ctx.moveTo(-3,spread);ctx.lineTo(2,spread-3);ctx.stroke();ctx.restore();
  }
  ctx.textAlign="center";ctx.font="600 16px Segoe UI, sans-serif";ctx.lineWidth=4;ctx.strokeStyle="#12434bef";ctx.fillStyle="#ffefcf";
  for(const h of harbors){
    ctx.strokeText(h.name,h.x,h.y+91);ctx.fillText(h.name,h.x,h.y+91);
  }
  ctx.save();paintRower(ctx,boat.x,boat.y,boat.heading,boat.phase,Math.min(1,Math.hypot(boat.vx,boat.vy)/145),clock);ctx.restore();
  if(grandmotherAboard){ctx.save();const x=boat.x-20*Math.cos(boat.heading),y=boat.y-20*Math.sin(boat.heading);ctx.translate(x,y);ctx.scale(.45,.45);paintGrandmother(ctx,0,0,clock);ctx.restore()}
}
function frame(now){
  const dt=last?Math.min((now-last)/1000,.045):0;last=now;clock+=dt;
  zoom+=(desiredZoom-zoom)*(1-Math.exp(-dt*8)); if(ashore){updateShore(dt);drawShore()}else{update(dt);draw()}requestAnimationFrame(frame);
}
display();requestAnimationFrame(frame);





