"use strict";
let insidePocket=false;
const pocketEvidence={leaf:false,fruit:false};
const pocketFloats={leaf:null,fruit:null};
const pocketLaunch={x:270,y:330};
function setupPocketIsland(){
  insidePocket=false;pocketFloats.leaf=null;pocketFloats.fruit=null;
  setPocketSpots();
}
function setPocketSpots(){
  shoreSpots=insidePocket?[
    {x:450,y:405,name:"Bờ hồ kín",icon:"pool"},
    {x:650,y:155,name:"Hai vạch xuất phát",icon:"mark"},
    {x:260,y:340,name:"Lối hầm trở ra",icon:"gate"}
  ]:[
    {...pocketLaunch,name:"Khúc thả thuyền",icon:"boat"},
    {x:570,y:245,name:"Chân vách đá",icon:"gate"},
    {x:666,y:145,name:"Mỏm nhìn xuống hồ",icon:"stone"},
    shorePier
  ];
}
function pocketKnown(i){
  if(insidePocket)return i===1?solved.has(4):false;
  return i===0?pocketEvidence.leaf:i===1?pocketEvidence.fruit:i===2?pocketEvidence.fruit:false;
}
function displayPocket(){
  $("status").textContent=insidePocket?"Bên trong hồ kín":"Lần theo dòng nước";
  $("tide").hidden=insidePocket;
  $("act").textContent=insidePocket?(nearby===2?"Ra khỏi hầm":nearby===1?"Xem dấu khắc":"Quan sát hồ"):
    nearby===3?"Lên xuồng":nearby===0?"Thả vật xuống nước":nearby===1?"Tìm cửa hầm":"Nhìn xuống hồ";
  if(insidePocket)$("story").textContent=solved.has(4)?
    "Trên bậc đá có hai vạch đua và lời nhắn của chị bà. Theo lối hầm phía tây để trở lại xuồng.":
    "Qua đường hầm, cậu đứng bên một hồ kín. Có những nét khắc trên bậc đá phía đông bắc.";
  else if(!solved.has(4))$("story").textContent=pocketEvidence.fruit?
    "Quả bàng đã lọt qua chân vách và nổi lên trong hồ. Chờ nước rút để tìm cửa lạch.":
    pocketEvidence.leaf?"Thuyền lá trôi vòng ra ngoài. Hãy thử quả bàng để xem dòng nước bên dưới.":
    "Thả thuyền lá và quả bàng ở khúc quanh rồi quan sát chúng trôi.";
}
function releasePocketObject(kind){
  pocketFloats[kind]={start:clock};
  closeShoreCard();displayPocket();
  $("story").textContent=kind==="leaf"?"Cậu thả thuyền lá. Nó theo mặt nước về phía vách đá, rồi bị gió đẩy vòng ra ngoài.":
    "Cậu thả quả bàng. Nó trôi sát chân vách. Hãy nhìn theo tới chỗ nước chui vào khe đá.";
}
function interactPocket(i){
  if(insidePocket){
    if(i===2){travelPocket(false);return}
    if(i===0){
      showCard("Một hồ nước kín","Quả bàng nằm ở mép hồ, vẫn còn ướt. Một dòng nước nhỏ luồn qua đường hầm dưới nhánh rễ mắc lá buồm.","Theo dòng nước");return;
    }
    solved.add(4);
    showCard("Đua tiếp từ đây","Hai vạch xuất phát bé bằng bàn tay được đục vào bậc đá. Bên cạnh là hai chiếc thuyền khắc, một cánh buồm lớn hơn. Dưới đó ghi: “Đua tiếp từ đây. Lần này cho em đi trước.” Chị bà đã tìm ra hồ kín và để lại lời hẹn cho em.","Dấu vết của chị bà");
    return;
  }
  if(i===0){
    showCard("Thả ở cùng một khúc nước","Cậu đặt hai vật cạnh nhau. Chiếc thuyền có buồm lá dễ đón gió, quả bàng ngập sâu hơn dưới nước. Hãy thử cả hai và đi theo đường trôi.","Quan sát dòng chảy");
    for(const [kind,label] of [["leaf","Thả thuyền lá"],["fruit","Thả quả bàng"]]){
      const b=document.createElement("button");b.textContent=label;b.onclick=()=>releasePocketObject(kind);$("cardChoices").append(b);
    }
    return;
  }
  if(i===2){
    showCard("Hồ phía sau vách",pocketEvidence.fruit?
      "Quả bàng cậu vừa thả đã nổi lên trong hồ. Mặt nước có những vòng sóng lan ra từ phía chân vách. Đường nối hai phía nằm ở dưới thấp.":
      "Bốn phía hồ đều là đá. Cậu chưa thấy vật gì trôi vào. Thử thả quả bàng ở khúc nước bên ngoài để kiểm tra luồng chảy.","Nhìn từ mỏm đá");return;
  }
  if(!pocketEvidence.leaf||!pocketEvidence.fruit){
    showCard("Chân vách có một khe tối","Cậu thấy lá khô mắc ở chân đá, nhưng chưa rõ đường nước đi. Thả cả thuyền lá lẫn quả bàng ở cùng khúc nước, rồi chờ chúng trôi hết để so sánh.","Tìm đường");return;
  }
  if(high){
    showCard("Cửa hầm còn ngập","Dòng nước chui qua dưới chân vách, nhưng miệng hầm vẫn ngập. Hãy chờ nước rút để đi vào theo bậc đá bên mép lạch.","Con nước");return;
  }
  showCard("Đường hầm dưới nhánh rễ","Nước rút lộ ra một cửa hầm thấp. Một lá buồm mắc trên nhánh rễ, còn bên dưới có dòng nước chảy về phía hồ. Một dải đá khô đủ để cậu đi men theo.","Đã tìm thấy lối vào");
  const enter=document.createElement("button");enter.textContent="Men theo đường hầm vào hồ";
  enter.onclick=()=>travelPocket(true);$("cardChoices").append(enter);
}
function travelPocket(enter){
  closeShoreCard();insidePocket=enter;setPocketSpots();shoreBackdrop=null;
  Object.assign(walker,{x:enter?260:570,y:enter?367:275,heading:enter?-.7:1.5,moving:false});
  walkRoute=[];queuedSpot=-1;stopInput();nearby=closestSpot();
  $("ports").replaceChildren(new Option("Chọn địa điểm…","-1"));
  shoreSpots.forEach((p,i)=>$("ports").add(new Option(p.name,i)));
  displayShore();drawShore();sceneTransition();map.focus({preventScroll:true});
}
function pocketWalkable(x,y){
  if(((x-450)/363)**2+((y-265)/191)**2>1)return false;
  if(((x-450)/220)**2+((y-260)/120)**2<1)return false;
  return shoreSpots.every(p=>((x-p.x)/24)**2+((y-p.y)/12)**2>=1);
}
function updatePocketDrift(){
  for(const kind of ["leaf","fruit"]){
    const floating=pocketFloats[kind];if(!floating)continue;
    if(clock-floating.start>8&&!pocketEvidence[kind]){
      pocketEvidence[kind]=true;foundClues[4].add(kind==="leaf"?0:1);displayShore();
      if(!cardOpen)$("story").textContent=kind==="leaf"?
        "Thuyền lá bị gió đưa vòng ra biển. Thử quả bàng để tìm dòng nước sát chân vách.":
        "Quả bàng mất hút dưới chân vách, rồi nổi lên trong hồ kín phía sau!";
    }
  }
}
function drawPocketScene(){
  function ellipse(x,y,rx,ry,color){
    ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fill();
  }
  ctx.save();
  if(insidePocket){
    ctx.fillStyle="#819a86";ctx.fillRect(camera.x,camera.y,width/camera.s,height/camera.s);
    ellipse(450,260,367,198,"#718d7d");ellipse(450,260,342,177,"#d8c6a0");
    ellipse(450,260,239,132,"#729c8a");ellipse(450,260,220,120,"#3c9092");
    for(let i=0;i<35;i++){
      const x=285+i*57%330,y=178+i*43%160;
      if(((x-450)/210)**2+((y-260)/108)**2>1)continue;
      ctx.strokeStyle="#c5e6ce77";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+4,y+2,x+12,y);ctx.stroke();
    }
    for(let i=0;i<22;i++){
      const a=i*Math.PI/11,r=1+.03*Math.sin(i*7);
      const x=450+Math.cos(a)*350*r,y=260+Math.sin(a)*186*r;
      ctx.fillStyle=i%2?"#788b79":"#9faa8c";
      ctx.beginPath();ctx.moveTo(x-16,y+4);ctx.lineTo(x-12,y-14);ctx.lineTo(x+3,y-20);ctx.lineTo(x+17,y-6);ctx.lineTo(x+19,y+6);ctx.closePath();ctx.fill();
      ctx.strokeStyle="#bcc1a0";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-11,y-13);ctx.lineTo(x+3,y-17);ctx.stroke();
    }
    for(let i=0;i<250;i++){
      const x=i*151%800+50,y=i*73%450+25;
      const outer=((x-450)/330)**2+((y-260)/168)**2;
      const inner=((x-450)/238)**2+((y-260)/132)**2;
      if(outer<1&&inner>1){ctx.fillStyle=i%3?"#9d8d6840":"#fff0bf70";ctx.fillRect(x,y,2+i%3,1)}
    }
    // The dry shelf runs all the way around the lake to the carved starting lines.
    ctx.fillStyle="#445d55";ctx.beginPath();ctx.ellipse(260,333,30,26,-.5,0,7);ctx.fill();
    ctx.strokeStyle="#ae946c";ctx.lineWidth=4;
    for(let j=0;j<4;j++){ctx.beginPath();ctx.moveTo(610+j*4,148+j*7);ctx.lineTo(687-j*3,148+j*7);ctx.stroke()}
    ctx.strokeStyle="#584b37";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(629,150);ctx.lineTo(630,166);ctx.moveTo(657,150);ctx.lineTo(658,166);ctx.stroke();
    ellipse(438,383,6,3,"#8b883e");
    for(let n=0;n<2;n++){
      const bx=629+n*28,by=139;
      ctx.strokeStyle="#66533a";ctx.lineWidth=1.2;
      ctx.beginPath();ctx.moveTo(bx-8,by);ctx.quadraticCurveTo(bx,by+7,bx+9,by);ctx.closePath();
      ctx.moveTo(bx,by);ctx.lineTo(bx,by-11-n*3);ctx.lineTo(bx+7,by-1);ctx.stroke();
    }
    if(solved.has(4)){
      ctx.fillStyle="#594c35";ctx.font="14px Segoe UI";ctx.fillText("Lần này cho em đi trước",560,124);
    }
  }else{
    // A narrow tidal stream reaches the hidden lake behind the rocky wall.
    ctx.strokeStyle="#86bbaa";ctx.lineWidth=38;ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(270,335);ctx.bezierCurveTo(393,365,478,277,570,245);ctx.stroke();
    ctx.fillStyle="#6b8276";ctx.beginPath();ctx.moveTo(535,258);ctx.lineTo(532,211);ctx.lineTo(560,182);ctx.lineTo(600,198);ctx.lineTo(611,250);ctx.closePath();ctx.fill();
    ellipse(571,246,high?13:23,high?6:16,"#294c4b");
    ctx.strokeStyle="#8b6c4c";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(554,209);ctx.quadraticCurveTo(570,217,578,239);ctx.stroke();
    ctx.fillStyle="#adc565";ctx.beginPath();ctx.moveTo(575,226);ctx.lineTo(588,238);ctx.lineTo(577,239);ctx.fill();
    ellipse(666,153,69,39,"#607a70");ellipse(666,153,57,29,"#3b8c91");
    for(const kind of ["leaf","fruit"]){
      const f=pocketFloats[kind];if(!f)continue;
      const t=Math.min(1,(clock-f.start)/8);
      let x,y;
      if(kind==="leaf"){
        if(t<.5){const a=t*2;x=270+270*a;y=335-65*a+Math.sin(a*Math.PI)*23}
        else{const a=(t-.5)*2;x=540-180*a;y=270+160*a}
      }else{
        if(t<.57){const a=t/.57;x=270+300*a;y=335-90*a+Math.sin(a*Math.PI)*22}
        else if(t<.76)continue;
        else{const a=(t-.76)/.24;x=645+20*a;y=157+6*a}
      }
      ctx.strokeStyle="#def0cc88";ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y+2,12,4,0,0,7);ctx.stroke();
      if(kind==="fruit")ellipse(x,y,5,3,"#a6a350");
      else{
        ctx.fillStyle="#7e9946";ctx.beginPath();ctx.ellipse(x,y,12,4,-.2,0,7);ctx.fill();
        ctx.fillStyle="#f1deb0";ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-19);ctx.lineTo(x+10,y-2);ctx.fill();
      }
    }
  }
  ctx.restore();
}

let knowsTroiDuoiChan=false;
const troiDuoiChanClue="Từ Hòn Túi Áo, chèo về phía tây bắc. Tìm hòn đảo có vòm đá trắng thủng một lỗ tròn. Khi triều lên, chèo qua cửa hang vào lòng chảo rồi buộc xuồng bên bậc thềm. Đó là Đảo Trời Dưới Chân.";
function tellGrandmotherAboutLake(){
  if(knowsTroiDuoiChan){showTroiDuoiChanClue();return}
  showCard("Lời nhắn trong hồ kín","Cậu kể về quả bàng trôi xuyên vách đá, hai vạch xuất phát và hai chiếc thuyền được khắc trên bậc hồ. Bà đặt chiếc thìa xuống. “Cháu còn nhớ chị bà đã viết gì không?”","Kể cho bà nghe");
  const quote=document.createElement("button");
  quote.textContent="Đua tiếp từ đây. Lần này cho em đi trước.";
  quote.onclick=()=>{
    showCard("Đúng là chị bà rồi","Bà mỉm cười, vuốt nhẹ hai đầu ngón tay trên mặt bàn. “Chị cứ hay để bà đi trước như thế. Hồi ấy chị còn hẹn lần sau sẽ đua tới một nơi có thể chèo qua bầu trời. Bà tưởng chị trêu…”","Ký ức của hai chị em");
    const ask=document.createElement("button");ask.textContent="Nơi chèo qua bầu trời ở đâu ạ?";
    ask.onclick=showTroiDuoiChanClue;$("cardChoices").append(ask);
  };
  $("cardChoices").append(quote);
}
function showTroiDuoiChanClue(){
  showCard("Đảo Trời Dưới Chân",troiDuoiChanClue+" Bà dặn thêm: “Cháu tìm chiếc ghế đá thấp. Nhìn lên rồi nhìn xuống, xem chị bà đã giấu bầu trời ở đâu.”","Manh mối từ lời hẹn của chị");
  const save=document.createElement("button");
  save.textContent=knowsTroiDuoiChan?"Khép lời chỉ đường":"Ghi Đảo Trời Dưới Chân vào hải đồ";
  save.onclick=()=>{
    knowsTroiDuoiChan=true;updateJourneyNotes();closeShoreCard();
    $("story").textContent="Đã ghi đường tới Đảo Trời Dưới Chân. Xuồng vẫn đợi ở cầu gỗ.";
  };
  $("cardChoices").append(save);
}
