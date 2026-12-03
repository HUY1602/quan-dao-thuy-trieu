"use strict";
let skyLeftClosed=false,skyRightClosed=false,skyCalm=0,knowsBacCho=false;
const skyGatePosition=[0,0];
const bacChoClue="Từ Đảo Trời Dưới Chân, chèo về phía tây nam tới dấu bậc thang trên hải đồ. Hòn Bậc Chờ chỉ lộ ra vào con nước rút sâu gần kỳ trăng tròn. Ở trụ buộc thuyền có các vạch mực nước và một bàn chân khắc cạnh vạch thấp nhất. Chờ nước rút lộ ngón chân út rồi xuống thuyền.";
const reflectedMarks=[
  {x:110,y:117,name:"Ngọn hải đăng",type:"tower"},
  {x:264,y:68,name:"Hai đèn dẫn bến",type:"lights"},
  {x:432,y:105,name:"Ba hang hát",type:"caves"},
  {x:519,y:204,name:"Cây bàng bên cồn",type:"tree"},
  {x:405,y:290,name:"Hồ Hòn Túi Áo",type:"lake"},
  {x:276,y:226,name:"Vòm đá trắng",type:"arch"},
  {x:162,y:285,name:"Bậc thang và trăng tròn",type:"steps"}
];
function setupSkyIsland(){
  shoreSpots=[
    {x:260,y:270,name:"Cửa chắn bên trái",icon:"skyGate"},
    {x:640,y:270,name:"Cửa chắn bên phải",icon:"skyGate"},
    {x:450,y:360,name:"Ghế bên mặt hồ",icon:"skySeat"},
    shorePier,
    {x:450,y:108,name:"Vòm khảm gốm",icon:"skyRoof"}
  ];
}
function skyKnown(i){
  return i===0?skyLeftClosed:i===1?skyRightClosed:i===2?solved.has(5):i===4?foundClues[5].has(0):false;
}
function displaySkyIsland(){
  $("status").textContent=!high?"Lòng chảo chờ triều lên":
    skyCalm>.96?"Mặt hồ đã lặng":skyLeftClosed&&skyRightClosed?"Sóng đang dịu dần":"Sóng đang vào hồ";
  $("act").textContent=nearby===3?"Lên xuồng":nearby===0?(skyLeftClosed?"Mở cửa trái":"Khép cửa trái"):
    nearby===1?(skyRightClosed?"Mở cửa phải":"Khép cửa phải"):nearby===2?"Nhìn xuống mặt hồ":"Quan sát vòm";
  if(!solved.has(5))$("story").textContent=!high?"Lòng chảo còn cạn. Dưới vòm đá có hai cửa gỗ và một chiếc ghế thấp.":
    skyLeftClosed&&skyRightClosed?"Chờ sóng dịu, rồi tới chiếc ghế bên hồ để đọc hình phản chiếu.":
    "Sóng tràn qua hai cửa gỗ, làm những hình khắc phản chiếu vỡ ra trên mặt nước.";
  else $("story").textContent="Dấu bậc thang cạnh trăng tròn dẫn tới Hòn Bậc Chờ. Mở Manh mối của bà để xem lời ghi trên hải đồ.";
}
function updateSkyWater(dt){
  const ready=high&&skyLeftClosed&&skyRightClosed;
  const wasCalm=skyCalm>.96;
  skyCalm=clamp(skyCalm+(ready?dt/3:-dt),0,1);
  skyGatePosition[0]+=(Number(skyLeftClosed)-skyGatePosition[0])*(1-Math.exp(-dt*5));
  skyGatePosition[1]+=(Number(skyRightClosed)-skyGatePosition[1])*(1-Math.exp(-dt*5));
  if(wasCalm!==(skyCalm>.96))displaySkyIsland();
}
function interactSkyIsland(i){
  if(i===0||i===1){
    if(i===0)skyLeftClosed=!skyLeftClosed;else skyRightClosed=!skyRightClosed;
    skyCalm=0;displaySkyIsland();
    $("story").textContent=skyLeftClosed&&skyRightClosed?
      "Cậu khép cả hai tấm chắn. Những gợn sóng cuối đang tan dần.":
      "Cậu trượt tấm chắn trong rãnh. Sóng vẫn còn luồn qua cửa mở.";
    return;
  }
  if(i===4){
    foundClues[5].add(0);
    showCard("Các đảo trên vòm đá","Những nét bờ biển được khắc lộn ngược, xen mảnh gốm xanh. Trên bậc ghế có hình con mắt hướng xuống lòng chảo. Có lẽ cần đọc chúng qua mặt nước.","Quan sát vòm");return;
  }
  if(!high){
    showCard("Chưa có mặt gương","Lòng chảo còn cạn. Hãy chờ nước lên rồi khép cả hai cửa chắn để có một mặt hồ lặng.","Chiếc ghế thấp");return;
  }
  if(!skyLeftClosed||!skyRightClosed){
    showCard("Hải đồ vỡ theo sóng","Cậu cúi nhìn. Một ngọn tháp lóe lên rồi tan thành những mảnh sáng. Vẫn còn cửa chắn đang mở. Hãy khép cả hai cửa.","Mặt nước gợn");return;
  }
  if(skyCalm<=.96){
    showCard("Những gợn cuối","Hai cửa đã kín. Chờ thêm một chút cho mặt nước lặng rồi nhìn xuống lần nữa.","Sóng đang dịu");return;
  }
  foundClues[5].add(1);openReflectedChart();
}
function paintReflectedMap(g,labels=false){
  g.strokeStyle="#f3e6af88";g.lineWidth=1.2;g.setLineDash([2,8]);
  g.beginPath();reflectedMarks.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke();g.setLineDash([]);
  for(const [i,p] of reflectedMarks.entries()){
    g.save();g.translate(p.x,p.y);
    g.fillStyle=i===6?"#f9e4a67a":"#d4e4c265";g.strokeStyle="#e3eed0";g.lineWidth=2;
    g.beginPath();g.ellipse(0,3,i===6?24:32,17,-.15,0,7);g.fill();g.stroke();
    g.fillStyle="#fff0c9";g.strokeStyle="#fff0c9";g.lineWidth=2;
    if(p.type==="tower"){g.fillRect(-5,-23,10,24);g.fillRect(-8,-26,16,4)}
    if(p.type==="lights"){for(const x of [-10,10]){g.fillRect(x-1,-21,2,24);g.beginPath();g.arc(x,-21,4,0,7);g.fill()}}
    if(p.type==="caves"){for(const x of [-14,0,14]){g.beginPath();g.arc(x,-5,5,Math.PI,0);g.stroke()}}
    if(p.type==="tree"){g.fillRect(-1,-14,2,16);g.beginPath();g.ellipse(0,-18,15,7,0,0,7);g.fill()}
    if(p.type==="lake"){g.beginPath();g.ellipse(0,-4,19,10,0,0,7);g.stroke()}
    if(p.type==="arch"){g.beginPath();g.arc(0,0,16,Math.PI,0);g.stroke();g.beginPath();g.arc(0,-22,5,0,7);g.stroke()}
    if(p.type==="steps"){
      g.beginPath();g.moveTo(-15,7);g.lineTo(-15,-1);g.lineTo(-6,-1);g.lineTo(-6,-9);g.lineTo(4,-9);g.lineTo(4,-17);g.lineTo(13,-17);g.stroke();
      g.beginPath();g.arc(24,-26,8,0,7);g.fill();
    }
    if(labels){g.fillStyle="#f7f2ce";g.font="14px Segoe UI";g.textAlign="center";g.fillText(String(i+1),0,38)}
    g.restore();
  }
}
function openReflectedChart(){
  showCard("Hải đồ dưới chân","Mặt nước phản chiếu sáu hòn đảo cậu đã đi qua. Có thêm một dấu lạ. Chạm vào các hình để đọc, hoặc chọn một chi tiết trong danh sách.","Đọc hải đồ phản chiếu");
  $("shoreCard").classList.add("map-puzzle");
  const canvas=document.createElement("canvas");canvas.id="reflectedChart";canvas.width=1200;canvas.height=720;canvas.style.height="auto";
  canvas.setAttribute("aria-label","Hải đồ phản chiếu có bảy dấu. Chọn chi tiết bằng danh sách ngay bên dưới.");
  const g=canvas.getContext("2d");g.scale(2,2);g.fillStyle="#265c64";g.fillRect(0,0,600,360);paintReflectedMap(g,true);
  const select=document.createElement("select");select.id="reflectionMark";select.setAttribute("aria-label","Chi tiết trên hải đồ phản chiếu");
  select.add(new Option("Chọn một dấu trên hải đồ…","-1"));
  reflectedMarks.forEach((p,i)=>select.add(new Option((i+1)+". "+p.name,i)));
  const detail=document.createElement("p");detail.id="reflectionDetail";detail.setAttribute("aria-live","polite");
  const save=document.createElement("button");save.textContent="Ghi Hòn Bậc Chờ vào hải đồ";save.hidden=true;
  function inspect(i){
    if(i<0)return;
    select.value=i;
    detail.textContent=i===6?
      "Một bậc thang hiện giữa biển cạnh vầng trăng tròn. Các vạch nước dẫn xuống dấu bàn chân ở vạch thấp nhất. Đây là Hòn Bậc Chờ. "+bacChoClue:
      reflectedMarks[i].name+" — Cậu nhận ra dấu mốc của một hòn đảo đã qua. Hãy tìm dấu bậc thang cạnh vầng trăng.";
    save.hidden=i!==6;
    $("shoreCard").scrollTo({top:$("shoreCard").scrollHeight,behavior:"smooth"});
  }
  select.onchange=()=>inspect(Number(select.value));
  canvas.onpointerdown=e=>{
    const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*600/r.width,y=(e.clientY-r.top)*360/r.height;
    const i=reflectedMarks.findIndex(p=>Math.hypot(p.x-x,p.y-y)<38);inspect(i);
  };
  save.onclick=()=>{
    knowsBacCho=true;solved.add(5);updateJourneyNotes();closeShoreCard();
    $("story").textContent="Đã chép dấu bậc thang, vầng trăng và các vạch nước. Hãy trở về Bến Một Đốm, cùng bà đọc ba dấu để xác định lúc đảo nổi và đón bà đi cùng.";
  };
  $("cardChoices").append(canvas,select,detail,save);
}
function drawSkyScene(){
  ctx.save();
  ctx.fillStyle="#a6b29a";ctx.beginPath();ctx.ellipse(450,240,211,119,0,0,7);ctx.fill();
  ctx.fillStyle=high?"#3f8589":"#b8ae89";ctx.beginPath();ctx.ellipse(450,240,181,92,0,0,7);ctx.fill();
  if(high){
    // Readable reflection emerges as the two shutters damp the incoming waves.
    ctx.save();ctx.beginPath();ctx.ellipse(450,240,177,88,0,0,7);ctx.clip();
    ctx.translate(282,144);ctx.scale(.56,.53);
    ctx.globalAlpha=.25+skyCalm*.7;
    paintReflectedMap(ctx);
    ctx.restore();
    if(skyCalm<1){
      ctx.strokeStyle="#d6eac6";ctx.globalAlpha=(1-skyCalm)*.65;ctx.lineWidth=2;
      for(let i=0;i<12;i++){
        const y=172+i*12;
        const w=Math.sqrt(Math.max(0,1-((y-240)/90)**2))*173;
        ctx.beginPath();ctx.moveTo(450-w,y);
        for(let j=0;j<=30;j++){const x=450-w+j*w*2/30;ctx.lineTo(x,y+Math.sin(j*.8+clock*4+i)*5*(1-skyCalm))}
        ctx.stroke();
      }
    }
  }
  ctx.globalAlpha=1;
  for(let i=0;i<2;i++){
    const p=shoreSpots[i],t=skyGatePosition[i];
    ctx.save();ctx.translate(p.x,p.y);
    ctx.fillStyle="#304f4c";ctx.fillRect(-23,-25,46,29);
    ctx.strokeStyle="#aea589";ctx.lineWidth=4;ctx.strokeRect(-24,-27,48,33);
    const opening=(1-t)*18;
    for(const side of [-1,1]){
      ctx.fillStyle="#997044";ctx.fillRect(side<0?-22-opening:opening,-24,22,27);
      ctx.strokeStyle="#d8ab6d";ctx.lineWidth=1;
      for(let j=0;j<4;j++){ctx.beginPath();ctx.moveTo((side<0?-21-opening:1+opening)+j*5,-22);ctx.lineTo((side<0?-21-opening:1+opening)+j*5,1);ctx.stroke()}
    }
    ctx.restore();
  }
  ctx.fillStyle="#a9ac93";ctx.fillRect(431,345,38,13);ctx.fillStyle="#7b8e7d";ctx.fillRect(435,358,5,7);ctx.fillRect(460,358,5,7);
  // Ceiling mosaic and round skylight above the water basin.
  ctx.strokeStyle="#e4dec0";ctx.lineWidth=13;ctx.beginPath();ctx.ellipse(450,103,53,22,0,Math.PI,Math.PI*2);ctx.stroke();
  ctx.fillStyle="#3a777a";ctx.beginPath();ctx.arc(450,89,9,0,7);ctx.fill();
  for(let i=0;i<7;i++){
    ctx.fillStyle=i%2?"#d3c793":"#8cae9b";ctx.save();ctx.translate(400+i*16,113+Math.sin(i)*5);ctx.rotate(i*.4);ctx.fillRect(-3,-3,7,5);ctx.restore();
  }
  ctx.restore();
}
