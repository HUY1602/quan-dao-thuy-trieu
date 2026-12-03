"use strict";
let stoneCarried=false, crackFound=false, listenedCaves=new Set();
let caveAudio=null, caveMaster=null, caveMuted=false, nextCaveBeat=0;
const caveFrequencies=[196,246.94,293.66];
function unlockCaveAudio(){
  if(!ashore||(docked!==2&&docked!==1))return;
  if(!caveAudio){
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio)return;
    caveAudio=new Audio();caveMaster=caveAudio.createGain();
    caveMaster.gain.value=caveMuted?0:.6;caveMaster.connect(caveAudio.destination);
  }
  if(caveAudio.state==="suspended")caveAudio.resume().catch(()=>{});
}
window.addEventListener("pointerdown",unlockCaveAudio);
window.addEventListener("keydown",unlockCaveAudio);
function caveTone(index,delay=0,gain=.2,wind=false){
  if(!caveAudio||caveAudio.state!=="running"||caveMuted)return;
  const start=caveAudio.currentTime+delay;
  const osc=caveAudio.createOscillator(),volume=caveAudio.createGain();
  const pan=caveAudio.createStereoPanner();
  pan.pan.value=(index-1)*.65;
  osc.type=wind?"triangle":"sine";osc.frequency.setValueAtTime(wind?780:caveFrequencies[index],start);
  osc.frequency.linearRampToValueAtTime(wind?580:caveFrequencies[index]*.996,start+1);
  volume.gain.setValueAtTime(0,start);volume.gain.linearRampToValueAtTime(gain,start+.12);
  volume.gain.exponentialRampToValueAtTime(.001,start+1.4);
  osc.connect(volume);volume.connect(pan);pan.connect(caveMaster);
  osc.start(start);osc.stop(start+1.5);
}
function setupSingingCaves(){
  stoneCarried=false;nextCaveBeat=clock+.3;
  shoreSpots=[
    {x:240,y:204,name:"Hang nốt trầm",icon:"gate"},
    {x:450,y:178,name:"Hang ở giữa",icon:"gate"},
    {x:660,y:204,name:"Hang nốt cao",icon:"gate"},
    shorePier,
    {x:574,y:318,name:"Khe nứt sau hang",icon:"bush"},
    {x:325,y:339,name:"Phiến đá phẳng",icon:"stone"}
  ];
}
function caveKnown(i){
  return i<3?listenedCaves.has(i):i===4?crackFound:i===5?solved.has(2):false;
}
function displayCaves(){
  $("status").textContent=solved.has(2)?"Ba nốt đã trở lại":stoneCarried?"Đang mang phiến đá":"Lắng nghe · "+listenedCaves.size+"/3 hang";
  $("act").textContent=nearby===3?"Lên xuồng":nearby===4?(stoneCarried?"Đặt đá vào khe":"Xem khe nứt"):nearby===5?(stoneCarried?"Đặt đá xuống":"Nhấc phiến đá"):"Lắng nghe";
  if(!solved.has(2))$("story").textContent=stoneCarried?
    "Cậu đang ôm phiến đá. Hãy mang tới nơi gió thoát ra.":
    nearby===3?"Từ bến có tiếng trầm, tiếng gió và một nốt cao. Hãy tới nghe các hang.":nearby<0?
    "Tiếng ngân lớn dần khi đến gần hang. Một tiếng huýt vọng ra phía sau hang giữa.":shoreSpots[nearby].name;
}
function updateCaveSound(){
  if(document.hidden||clock<nextCaveBeat)return;
  nextCaveBeat=clock+3.7;
  const restored=solved.has(2);
  for(let i=0;i<3;i++){
    const distance=dist(walker,shoreSpots[i]);
    const gain=.025+.18*Math.max(0,1-distance/440);
    if(i!==1||restored)caveTone(i,i*.28,gain);
    else caveTone(1,.28,.045+Math.max(0,1-dist(walker,shoreSpots[4])/250)*.09,true);
  }
}
function interactCaves(i){
  unlockCaveAudio();
  if(i<3){
    listenedCaves.add(i);foundClues[2].add(0);
    const missing=i===1&&!solved.has(2);
    caveTone(i,0,.3,missing);
    showCard(shoreSpots[i].name,missing?
      "Ống gốm còn nguyên, nhưng tiếng ngân bị hụt. Cùng lúc sóng vỗ, có tiếng huýt thoát ra phía sau hang. Đi vòng tới đó để tìm luồng gió.":
      (i===0?"Một nốt trầm ngân dài theo con sóng.":"Một nốt "+(i===1?"vừa":"cao")+" vang lên trong lòng hang.")+
      (solved.has(2)?" Ba hang giờ đã hòa thành một giai điệu.":""),"Lắng nghe");
    return;
  }
  if(i===5){
    if(solved.has(2)){showCard("Chỗ đặt phiến đá","Phiến đá đã nằm khít ở khe nứt. Ba hang vẫn đang hát.","Quan sát");return}
    stoneCarried=!stoneCarried;displayShore();
    $("story").textContent=stoneCarried?"Cậu nhấc phiến đá bằng hai tay. Mang nó tới khe nứt để thử chặn luồng gió.":"Cậu đặt phiến đá trở lại bãi cát.";
    return;
  }
  if(i===4){
    crackFound=true;foundClues[2].add(1);
    if(solved.has(2)){showCard("Khe đã kín","Phiến đá chặn luồng hơi thoát. Mỗi con sóng lại đẩy hơi qua ống gốm ở hang giữa.","Ba nốt đã trở lại");return}
    if(!stoneCarried){
      showCard("Khe nứt sau hang","Lông chim rung lên theo từng đợt sóng. Cậu cảm thấy gió thổi qua khe. Gần cầu gỗ có một phiến đá phẳng vừa tầm để che nó.","Luồng gió");return;
    }
    if(high){
      showCard("Khe đang ngập nước","Cậu giữ phiến đá trên tay. Cần chờ nước rút để thấy rõ mép khe và đặt đá cho khít.","Chờ nước rút");return;
    }
    stoneCarried=false;solved.add(2);nextCaveBeat=clock+3;
    for(let n=0;n<3;n++)caveTone(n,n*.55,.24);
    displayShore();
    $("story").textContent="Cậu đặt phiến đá vào khe. Tiếng huýt tắt dần. Sóng kế tiếp mang đủ ba nốt trầm — vừa — cao.";
  }
}
function drawCaveDetails(){
  const crack=shoreSpots[4],slab=shoreSpots[5];
  ctx.save();ctx.lineCap="round";
  ctx.strokeStyle="#4b675e";ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(crack.x-14,crack.y-3);ctx.lineTo(crack.x-4,crack.y-11);ctx.lineTo(crack.x+3,crack.y-5);ctx.lineTo(crack.x+14,crack.y-16);ctx.stroke();
  if(solved.has(2)||!stoneCarried){
    const p=solved.has(2)?crack:slab;
    ctx.fillStyle="#a3aba0";ctx.strokeStyle="#63796e";ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(p.x,p.y-6,22,9,-.15,0,7);ctx.fill();ctx.stroke();
  }

  for(let i=0;i<3;i++){
    const p=shoreSpots[i],active=solved.has(2)||i!==1;
    const phase=(clock*.65-i*.18)%1;
    ctx.strokeStyle=active?"#fff4c9":"#b9d1bc";ctx.lineWidth=2;
    ctx.globalAlpha=(1-phase)*.7;
    ctx.beginPath();ctx.arc(p.x,p.y-18,12+phase*25,-2.8,-.35);ctx.stroke();
  }
  if(!solved.has(2)){
    ctx.globalAlpha=.6;ctx.strokeStyle="#e5efcb";ctx.lineWidth=1.5;
    const flutter=Math.sin(clock*8)*3;
    ctx.beginPath();ctx.moveTo(crack.x+8,crack.y-12);ctx.quadraticCurveTo(crack.x+24,crack.y-23+flutter,crack.x+38,crack.y-18);ctx.stroke();
  }
  ctx.restore();
}
document.getElementById("caveSound").onclick=()=>{
  unlockCaveAudio();caveMuted=!caveMuted;
  if(caveMaster)caveMaster.gain.setTargetAtTime(caveMuted?0:.6,caveAudio.currentTime,.04);
  $("caveSound").textContent=caveMuted?"Âm thanh · Tắt":"Âm thanh · Bật";
};
