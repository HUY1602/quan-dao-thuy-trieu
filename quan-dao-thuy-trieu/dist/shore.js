"use strict";
let ashore=false, shoreBackdrop=null, nearby=-1, cardOpen=false;
let shoreSpots=[], walkRoute=[], queuedSpot=-1;
let tracks=[],stepTravel=0,footSide=1;
let knowsHangHat=false,knowsConChanDai=false;
function sceneTransition(){
  if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    map.animate([{opacity:.4},{opacity:1}],{duration:230,easing:"ease-out"});
}
const foundClues=Array.from({length:8},()=>new Set());
const walker={x:450,y:454,heading:-Math.PI/2,phase:0,moving:false};
const shorePier={x:450,y:468,name:"Xuồng ở cầu gỗ"};
const seaHelp="WASD / ↑↓←→ để chèo · Bấm lên biển để di chuyển";
const walkHelp="WASD / ↑↓←→ để đi bộ · E để tương tác";
function enterShore(){
  if(docked===6&&!bacDeepLow){waitBacCho();return}
  if(docked===7&&!enterSanTrong())return;
  ashore=true;boat.vx=boat.vy=0;shoreBackdrop=null;tracks=[];stepTravel=0;
  Object.assign(walker,{x:450,y:449,heading:-Math.PI/2,moving:false});
  route=[];walkRoute=[];queuedSpot=-1;stopInput();
  const m=shoreMysteries[docked];
  const layout=[[246,301],[613,280],[446,157]];
  if(docked%2)layout.reverse();
  shoreSpots=[m.clue,m.inspect,m.puzzle].map((item,i)=>({...item,x:layout[i][0],y:layout[i][1]}));
  shoreSpots.push(shorePier);
  if(docked===2)setupSingingCaves();
  if(docked===3)setupShiftingSand();
  if(docked===4)setupPocketIsland();
  if(docked===5)setupSkyIsland();
  if(docked===6)setupBacCho();
  if(docked===7)setupSanTrong();
  if(docked===1){
    shoreSpots.push({x:664,y:367,name:"Bà cụ bên bến",icon:"grandmother"});
    shoreSpots.push({x:733,y:316,name:"Ba chiếc chén",icon:"cups"});
  }
  nearby=3;
  document.body.classList.add("walking");
  $("navLabel").textContent="Trên đảo";
  $("ports").replaceChildren(new Option("Chọn địa điểm…","-1"));
  shoreSpots.forEach((p,i)=>$("ports").add(new Option(p.name,i)));
  $("ports").value=-1;
  document.querySelector(".mapHelp").textContent=walkHelp;
  map.setAttribute("aria-label","Trên đảo. Dùng phím mũi tên để đi bộ và E để xem vật ở gần.");
  display();drawShore();sceneTransition();map.focus({preventScroll:true});
}
function reboard(){
  if((docked===2||docked===1)&&caveAudio)caveAudio.suspend().catch(()=>{});
  closeShoreCard();ashore=false;shoreBackdrop=null;walkRoute=[];stopInput();
  Object.assign(boat,docks[docked],{vx:0,vy:0});
  document.body.classList.remove("walking");seaMenu();
  document.querySelector(".mapHelp").textContent=seaHelp;
  map.setAttribute("aria-label","Hải đồ. Dùng phím mũi tên để chèo hoặc chọn đảo trong danh sách Đi tới.");
  $("act").disabled=false;display();draw();sceneTransition();map.focus({preventScroll:true});
}
function displayShore(){
  const known=foundClues[docked];
  $("status").textContent="Trên đảo · "+known.size+"/2 manh mối";
  $("place").textContent=harbors[docked].name;
  $("story").textContent=solved.has(docked)?shoreMysteries[docked].ending:nearby<0?
    "Đi đến một dấu trên đảo để quan sát. Xuồng đang đợi ở cầu gỗ.":
    nearby===3?"Xuồng đã buộc vào cầu. Chạm một địa điểm hoặc dùng phím để đi bộ.":shoreSpots[nearby].name;
  $("count").textContent=solved.size+" / 8 bí ẩn";
  $("waterLevel").textContent=high?"≈ Triều cao":"≈ Triều thấp";
  $("act").hidden=nearby<0||cardOpen;
  $("act").textContent=nearby===3?"Lên xuồng":nearby===4?"Nói chuyện":docked===1&&nearby===5?"Gõ chén":nearby===2?"Khám phá":"Quan sát";
  $("tide").hidden=false;
  $("tide").textContent=high?"Chờ nước rút":"Chờ nước lên";
  if(docked===2)displayCaves();
  if(docked===3)displayShiftingSand();
  if(docked===4)displayPocket();
  if(docked===5)displaySkyIsland();
  if(docked===1&&solved.has(7))$("story").textContent=endingSeen?"Ngọn đèn vẫn sáng bên hải đồ. Tới bên bà để nghe lại câu chuyện, hoặc lên xuồng tiếp tục khám phá.":"Hai bà cháu đã về bến. Tới bên bà cụ để cùng nhìn lại hành trình.";
}
function walkable(x,y){
  if(docked===4&&insidePocket)return pocketWalkable(x,y);
  if(docked===5&&((x-450)/177)**2+((y-240)/87)**2<1)return false;
  if(x>=432&&x<=468&&y>=423&&y<=477)return true;
  if(((x-450)/363)**2+((y-265)/191)**2>1)return false;
  return shoreSpots.filter((_,i)=>i!==3).every(p=>((x-p.x)/24)**2+((y-p.y)/12)**2>=1);
}
function straightWalk(a,b){
  const parts=Math.max(1,Math.ceil(dist(a,b)/5));
  for(let i=1;i<=parts;i++)if(!walkable(a.x+(b.x-a.x)*i/parts,a.y+(b.y-a.y)*i/parts))return false;
  return true;
}
function footpath(end){
  if(!walkable(end.x,end.y))return [];
  if(straightWalk(walker,end))return [end];
  const cell=16;
  const start={x:Math.round(walker.x/cell)*cell,y:Math.round(walker.y/cell)*cell};
  const queue=[{p:{x:walker.x,y:walker.y},parent:-1}], seen=new Set();
  for(let j=0;j<queue.length;j++){
    const {p}=queue[j];
    if(straightWalk(p,end)){
      const path=[end];let k=j;
      while(k>0){path.unshift(queue[k].p);k=queue[k].parent}
      return path;
    }
    for(const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,-1],[1,-1],[-1,1]]){
      const base=j===0?start:p,n={x:base.x+dx*cell,y:base.y+dy*cell},key=n.x+","+n.y;
      if(!seen.has(key)&&straightWalk(p,n)){seen.add(key);queue.push({p:n,parent:j})}
    }
  }
  return [];
}
function approachShore(i){
  if(!ashore||i<0||i>=shoreSpots.length)return;
  closeShoreCard();
  const p=shoreSpots[i],end={x:p.x,y:p.y+(i===3?-15:26)};
  walkRoute=footpath(end);queuedSpot=walkRoute.length?i:-1;
  $("ports").value=i;
}
function shoreClick(p){
  if(cardOpen){closeShoreCard();return}
  const i=shoreSpots.findIndex(obj=>Math.abs(p.x-obj.x)<63&&p.y>=obj.y-82&&p.y<=obj.y+42);
  if(i>=0){approachShore(i);return}
  queuedSpot=-1;walkRoute=footpath(p);$("ports").value=-1;
}
function closestSpot(){
  let result=-1,best=56;
  shoreSpots.forEach((p,i)=>{const d=dist(walker,p);if(d<best){best=d;result=i}});
  return result;
}
function updateShore(dt){
  walker.moving=false;
  if(docked===2)updateCaveSound();
  if(docked===4)updatePocketDrift();
  if(docked===5)updateSkyWater(dt);
  if(cardOpen)return;
  const pressed=(a,b)=>Number(keys.has(a)||keys.has(b));
  let x=pressed("d","arrowright")-pressed("a","arrowleft")+stick.x;
  let y=pressed("s","arrowdown")-pressed("w","arrowup")+stick.y;
  const manual=Math.hypot(x,y)>.08;
  if(manual){walkRoute=[];queuedSpot=-1}
  else if(walkRoute.length){x=walkRoute[0].x-walker.x;y=walkRoute[0].y-walker.y}
  const len=Math.hypot(x,y);
  if(len>.01){
    const step=manual?dt*133:Math.min(len,dt*133);
    const nx=walker.x+x*step/len,ny=walker.y+y*step/len;
    const ox=walker.x,oy=walker.y;
    if(walkable(nx,ny)){walker.x=nx;walker.y=ny}
    else if(walkable(nx,oy))walker.x=nx;
    else if(walkable(ox,ny))walker.y=ny;
    const walked=Math.hypot(walker.x-ox,walker.y-oy);
    walker.moving=walked>.001;walker.phase+=walked*.12;
    walker.heading=Math.atan2(y,x);
    stepTravel+=walked;
    if(stepTravel>13){
      stepTravel=0;footSide*=-1;
      if(walker.y<428)tracks.push({x:ox-Math.sin(walker.heading)*footSide*3,y:oy+Math.cos(walker.heading)*footSide*3,a:walker.heading,time:clock});
    }
  }
  const n=closestSpot();if(n!==nearby){nearby=n;displayShore()}
  if(walkRoute.length&&dist(walker,walkRoute[0])<1){
    walkRoute.shift();
    if(!walkRoute.length){const i=queuedSpot;queuedSpot=-1;if(i===nearby&&i>=0&&i!==3)interactShore()}
  }
}
function closeShoreCard(){
  if(!cardOpen)return;
  $("shoreCard").classList.remove("map-puzzle");
  cardOpen=false;$("shoreCard").hidden=true;$("cardChoices").replaceChildren();
  display();map.focus({preventScroll:true});
}
function showCard(title,text,kind){
  cardOpen=true;stopInput();walkRoute=[];queuedSpot=-1;walker.moving=false;
  $("cardTitle").textContent=title;$("cardText").textContent=text;$("cardKind").textContent=kind;
  $("cardChoices").replaceChildren();$("shoreCard").hidden=false;display();
  $("closeCard").focus({preventScroll:true});
}
function interactShore(){
  if(!ashore||cardOpen||nearby<0||closestSpot()!==nearby)return;
  const i=nearby,p=shoreSpots[i],m=shoreMysteries[docked],found=foundClues[docked];
  if(i===3){if(docked===2)stoneCarried=false;reboard();return}
  if(docked===2){interactCaves(i);return}
  if(docked===3){interactSand(i);return}
  if(docked===4){interactPocket(i);return}
  if(docked===5){interactSkyIsland(i);return}
  if(docked===6){interactBacCho(i);return}
  if(docked===7){interactSanTrong(i);return}
  if(i===4){talkGrandmother();return}
  if(docked===1&&i===5){playBowls();return}
  if(i<2){found.add(i);showCard(p.name,p.text,"Manh mối · "+found.size+"/2");return}
  if(solved.has(docked)){showCard(p.name,m.ending,"Bí ẩn đã giải");return}
  if(found.size<2){
    const missing=shoreSpots.slice(0,2).filter((_,j)=>!found.has(j)).map(s=>s.name);
    showCard(p.name,"Có dấu hiệu cần đối chiếu. Hãy quan sát "+missing.join(" và ")+" rồi quay lại.","Dấu vết");return;
  }
  if(high!==islands[docked][7]){
    showCard(p.name,high?"Nước đang che khuất dấu vết. Hãy chờ nước rút ở đây.":"Mực nước còn thấp. Hãy chờ nước lên ở đây.","Con nước");return;
  }
  showCard(p.name,p.question,"Giải bí ẩn");
  p.options.forEach((label,j)=>{
    const b=document.createElement("button");b.textContent=label;
    b.onclick=()=>{
      if(j!==p.answer){$("cardText").textContent=p.hint;b.disabled=true;return}
      solved.add(docked);showCard(p.name,m.ending,"Bí ẩn đã giải");
    };
    $("cardChoices").append(b);
  });
}
function handleShoreKey(e,k){
  if(e.ctrlKey||e.altKey||e.metaKey)return false;
  if(cardOpen){
    if(k==="escape"||k==="e"){e.preventDefault();if(!e.repeat)closeShoreCard()}
    return true;
  }
  if(k==="e"&&e.target.tagName!=="SELECT"){e.preventDefault();if(!e.repeat)interactShore();return true}
  return false;
}
function drawShoreDiscovery(){
  const [clue,inspect,site]=shoreSpots;
  const t=clock%3.6;
  ctx.save();ctx.lineCap="round";
  if(docked===0||docked===1){
    const source=docked===0?clue:inspect,receiver=docked===0?{x:603,y:145}:site;
    const sy=source.y-(docked===0?62:38),ry=receiver.y-(docked===0?11:12);
    const flash=t<.27||(t>.52&&t<.79);
    ctx.fillStyle=flash?"#fff5a25c":"#ffefaa28";
    ctx.beginPath();ctx.moveTo(source.x,sy);ctx.lineTo(receiver.x,ry-9);ctx.lineTo(receiver.x,ry+9);ctx.fill();
    if(flash){
      const glow=ctx.createRadialGradient(receiver.x,ry,1,receiver.x,ry,25);
      glow.addColorStop(0,"#fffac7");glow.addColorStop(1,"#fffac700");
      ctx.fillStyle=glow;ctx.fillRect(receiver.x-25,ry-25,50,50);
    }
  }else if(docked===2){
    for(let j=0;j<3;j++){
      const v=(clock*.8+j/3)%1;
      ctx.globalAlpha=1-v;ctx.strokeStyle="#fdf7ca";ctx.lineWidth=2.5;
      ctx.beginPath();ctx.arc(clue.x-10+j*10,clue.y-24,5+v*23,-2.4,-.7);ctx.stroke();
    }
  }else if(docked===4){
    const progress=(clock%5)/5,u=1-progress;
    const x=u*clue.x+progress*inspect.x,y=u*clue.y+progress*inspect.y+Math.sin(progress*Math.PI)*28;
    ctx.fillStyle="#8a953d";ctx.beginPath();ctx.ellipse(x,y,6,3,-.5,0,7);ctx.fill();
  }else{
    const center=site;ctx.strokeStyle="#d9b354";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(center.x-18,center.y-4);ctx.quadraticCurveTo(center.x-8,center.y-13,center.x+2,center.y-6);ctx.lineTo(center.x+15,center.y-12);ctx.stroke();
    for(let j=0;j<3;j++){ctx.fillStyle="#fff3b5";ctx.beginPath();ctx.arc(center.x-13+j*11,center.y-6-Math.sin(j)*3,2,0,7);ctx.fill()}
  }
  ctx.restore();
}
function drawShore(){
  if(!width||!height)return;
  // Fit the complete island on wide screens; keep the boy legible with a following camera on phones.
  const s=Math.min(Math.max(width/900,.88),Math.max(height/520,.88));
  const viewportW=width/s,viewportH=height/s;
  const origin=(pos,view,full)=>view>=full?(full-view)/2:clamp(pos-view/2,0,full-view);
  camera={s,x:origin(walker.x,viewportW,900),y:origin(walker.y,viewportH,520)};
  ctx.setTransform(density,0,0,density,0,0);ctx.fillStyle="#337e85";ctx.fillRect(0,0,width,height);
  ctx.setTransform(density*s,0,0,density*s,-camera.x*s*density,-camera.y*s*density);
  if(!shoreBackdrop){
    shoreBackdrop=document.createElement("canvas");shoreBackdrop.width=1350;shoreBackdrop.height=780;
    const g=shoreBackdrop.getContext("2d");g.scale(1.5,1.5);paintShore(g,docked,!!high,shoreSpots.slice(0,3));
  }
  const water=ctx.createLinearGradient(0,0,900,520);
  water.addColorStop(0,high?"#337f87":"#409899");water.addColorStop(1,high?"#226e7c":"#338b91");
  ctx.fillStyle=water;ctx.fillRect(camera.x,camera.y,viewportW,viewportH);
  ctx.drawImage(shoreBackdrop,0,0,900,520);
  if(solved.has(docked)&&docked!==4&&docked!==5)drawShoreDiscovery();
  if(docked===4)drawPocketScene();
  if(docked===5)drawSkyScene();
  if(docked===3){drawSandDetails();paintSapling(ctx,shoreSpots[4].x,shoreSpots[4].y,clock)}
  // The skiff stays moored alongside the pier while the boy is ashore.
  ctx.save();if(docked===4&&insidePocket)ctx.globalAlpha=0;ctx.translate(482,470+Math.sin(clock*2)*.7);ctx.rotate(-1.3);
  ctx.fillStyle="#765039";ctx.beginPath();ctx.moveTo(-29,0);ctx.bezierCurveTo(-16,-16,18,-15,32,0);ctx.bezierCurveTo(12,16,-19,16,-29,0);ctx.fill();
  ctx.fillStyle="#c49360";ctx.beginPath();ctx.ellipse(0,0,24,7,0,0,7);ctx.fill();ctx.fillStyle="#835938";ctx.fillRect(-8,-7,3,14);ctx.fillRect(9,-7,3,14);ctx.restore();
  if(walkRoute.length){
    const end=walkRoute[walkRoute.length-1];ctx.strokeStyle="#fffae1";ctx.lineWidth=1.8;ctx.beginPath();ctx.ellipse(end.x,end.y,10,4,0,0,7);ctx.stroke();
  }
  while(tracks.length && clock-tracks[0].time>2.5)tracks.shift();
  ctx.save();
  for(const f of tracks){
    ctx.globalAlpha=Math.max(0,1-(clock-f.time)/2.5)*.4;ctx.fillStyle="#a87f55";
    ctx.beginPath();ctx.ellipse(f.x,f.y,3.8,1.7,f.a,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
  if(docked===2)drawCaveDetails();
  const grandmother=(docked===1||(docked===6||docked===7)&&grandmotherAboard)?shoreSpots[4]:null;
  if(grandmother && walker.y<grandmother.y)paintWalker(ctx,walker.x,walker.y,walker.heading,walker.phase,walker.moving);
  if(grandmother){paintGrandmother(ctx,grandmother.x,grandmother.y,clock);docked===1&&paintBowlTable(ctx,shoreSpots[5].x,shoreSpots[5].y,clock)}
  if(!grandmother || walker.y>=grandmother.y)paintWalker(ctx,walker.x,walker.y,walker.heading,walker.phase,walker.moving);
  if(docked===2&&stoneCarried){
    ctx.fillStyle="#929e92";ctx.strokeStyle="#60756c";ctx.lineWidth=1.5;
    ctx.beginPath();ctx.ellipse(walker.x,walker.y-17,12,6,0,0,7);ctx.fill();ctx.stroke();
  }
  ctx.save();ctx.textAlign="center";ctx.textBaseline="middle";ctx.font="600 13px Segoe UI, sans-serif";
  shoreSpots.forEach((p,i)=>{
    if(i===3)return;
    const known=docked===5?skyKnown(i):docked===4?pocketKnown(i):docked===2?caveKnown(i):docked===1&&i===5?knowsConChanDai:docked===3&&i===4?saplingSketched:i===4?knowsHangHat:i<2?foundClues[docked].has(i):solved.has(docked);
    const label=(known?"✓  ":"")+p.name,w=ctx.measureText(label).width+20;
    const y=p.y+42;
    ctx.fillStyle=i===nearby?"#f4d48f":"#153e3ce8";ctx.beginPath();ctx.roundRect(p.x-w/2,y-11,w,22,9);ctx.fill();
    ctx.fillStyle=i===nearby?"#234037":"#fff4d5";ctx.fillText(label,p.x,y);
  });
  ctx.restore();
}
document.getElementById("closeCard").onclick=closeShoreCard;




function talkGrandmother(){
  if(solved.has(7)){openHomecoming();return}
  if(knowsBacCho){inviteGrandmother();return}
  if(solved.has(4)){tellGrandmotherAboutLake();return}
  if(saplingSketched){talkAboutSapling();return}
  if(knowsConChanDai){showConClue();return}
  if(solved.has(2)){
    showCard("Cháu đã nghe đủ ba nốt rồi à?","Bà cụ đặt ba chiếc chén lên bàn và đưa chiếc thìa cho cậu. “Cháu gõ lại cho bà nghe nhé. Từ nốt trầm, qua nốt vừa, lên nốt cao…”","Bà cụ bên bến");
    const button=document.createElement("button");button.textContent="Đến bàn chén";
    button.onclick=()=>approachShore(5);$("cardChoices").append(button);return;
  }
  const pages=[
    ["Bà cụ bên bến","Cháu đã tìm được bến rồi à? Hồi nhỏ bà cũng ngồi đúng chỗ cháu trên chiếc xuồng ấy. Cháu đang muốn tìm những hòn đảo khác phải không?","Cháu nên chèo đi đâu tiếp ạ?"],
    ["Ba nốt của quê bà","Qua phía Hòn Cá Voi có một đảo biết hát. Bà gõ ba nốt thế này… trầm, vừa, cao. Dạo này từ bên ấy chỉ còn nghe hai nốt. Cháu tới nghe giúp bà nhé.","Làm sao cháu tìm được đảo ấy?"],
    ["Đường tới Đảo Hang Hát","Từ Bến Một Đốm, chèo về phía đông, chếch xuống nam tới Hòn Cá Voi. Lúc nước bắt đầu lên, buông mái chèo nghe ở hai cửa vịnh. Rẽ vào cửa phía đông, nơi vọng ra nốt trầm rồi nốt cao. Đó là Đảo Hang Hát.","Ghi vào hải đồ"]
  ];
  let page=knowsHangHat?2:0;
  function renderTalk(){
    const [title,text,label]=pages[page];
    showCard(title,text,"Trò chuyện với bà cụ");
    const button=document.createElement("button");button.textContent=label;
    button.onclick=()=>{
      if(page<2){page++;renderTalk();return}
      knowsHangHat=true;
      updateJourneyNotes();
      closeShoreCard();
      $("story").textContent="Đã ghi đường tới Đảo Hang Hát. Quay về cầu gỗ để lên xuồng.";
    };
    $("cardChoices").append(button);
  }
  renderTalk();
}
