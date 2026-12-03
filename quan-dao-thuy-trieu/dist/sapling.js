"use strict";
let saplingSketched=false,knowsTuiAo=false;
let saplingInk=[];
const tuiAoClue="Từ cây bàng non ở bờ đông Cồn Chân Dài, men theo dải đá trắng khi nước bắt đầu rút. Cuối dải đá có một đảo với cửa vịnh hẹp như miệng túi. Đó là Hòn Túi Áo.";
function paintSapling(g,x,y,time){
  const sway=Math.sin(time*1.5)*1.3;
  g.save();g.translate(x,y);g.strokeStyle="#826140";g.lineWidth=3;g.lineCap="round";
  g.beginPath();g.moveTo(0,0);g.lineTo(sway,-31);g.moveTo(sway,-18);g.lineTo(-12+sway,-26);g.moveTo(sway,-23);g.lineTo(13+sway,-32);g.stroke();
  for(const [u,v] of [[-15,-28],[12,-33],[2,-40]]){
    g.fillStyle="#548656";g.beginPath();g.ellipse(u+sway,v,10,5,-.3,0,7);g.fill();
    g.strokeStyle="#c4c987";g.lineWidth=.8;g.beginPath();g.moveTo(u-6+sway,v);g.lineTo(u+6+sway,v-1);g.stroke();
  }
  g.restore();
}
function saplingChart(canvas,ink){
  const g=canvas.getContext("2d");g.setTransform(2,0,0,2,0,0);
  g.fillStyle="#f2e4be";g.fillRect(0,0,400,230);
  g.fillStyle="#d8dcb5";g.strokeStyle="#7c9270";g.lineWidth=2;
  g.beginPath();g.ellipse(206,125,154,78,-.08,0,7);g.fill();g.stroke();
  g.fillStyle="#536858";g.font=Math.max(14,Math.round(14*400/(canvas.clientWidth||300)))+"px Segoe UI";g.fillText("Cồn Chân Dài",20,28);g.fillText("Bờ đông mới bồi",218,213);
  for(const [x,y] of [[194,73],[241,115]]){
    g.beginPath();g.moveTo(x,y-6);g.lineTo(x+4,y+3);g.lineTo(x-4,y+3);g.fill();
  }
  g.strokeStyle="#738175";g.beginPath();g.arc(42,125,6,0,7);g.stroke();
  g.fillStyle="#5d7652";g.font=Math.max(14,Math.round(14*400/(canvas.clientWidth||300)))+"px Segoe UI";g.fillText("Cây bàng non",260,171);
  g.save();g.globalAlpha=.2;paintSapling(g,300,147,0);g.restore();
  g.strokeStyle="#526c48";g.lineWidth=2.3;g.lineJoin="round";g.lineCap="round";
  for(const stroke of ink){
    g.beginPath();stroke.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();
  }
}
function sketchSapling(){
  if(!solved.has(3)){
    showCard("Cây trên bãi cát mới","Một cây bàng nhỏ đang lớn bên bờ đông. Hãy ghép hải đồ ở bàn đá trước để xác định bờ cát đã thay đổi ra sao.","Quan sát cây");return;
  }
  showCard("Vẽ cây bàng non",saplingSketched?
    "Hải đồ đã có hình cây bàng ở bờ đông. Mang về Bến Một Đốm để bà xem.":
    "Cậu mở hải đồ vừa ghép. Kéo bút theo hình cây mờ ở bờ đông để vẽ thân và tán lá, rồi cất bản vẽ mang về cho bà.","Bổ sung hải đồ");
  const canvas=document.createElement("canvas");canvas.id="saplingChart";canvas.width=800;canvas.height=460;canvas.style.height="auto";
  canvas.setAttribute("aria-label","Vẽ cây tại bờ đông bằng chuột hoặc cảm ứng. Có nút Phác theo mẫu để dùng bàn phím.");
  let ink=saplingInk.map(s=>s.map(p=>[...p])),active=null;
  const save=document.createElement("button");save.textContent=saplingSketched?"Cất hải đồ":"Cất bản vẽ mang về cho bà";
  const sketch=document.createElement("button");sketch.textContent="Phác cây theo mẫu";
  const erase=document.createElement("button");erase.textContent="Vẽ lại";
  const feedback=document.createElement("p");feedback.setAttribute("aria-live","polite");
  function refresh(){saplingChart(canvas,ink)}
  function point(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*400/r.width,(e.clientY-r.top)*230/r.height]}
  canvas.onpointerdown=e=>{
    if(saplingSketched)return;
    canvas.setPointerCapture(e.pointerId);active=[point(e)];ink.push(active);
  };
  canvas.onpointermove=e=>{
    if(!active||!canvas.hasPointerCapture(e.pointerId))return;
    active.push(point(e));refresh();
  };
  canvas.onlostpointercapture=()=>{active=null};
  sketch.onclick=()=>{
    ink=[[[300,147],[300,110]],[[300,130],[285,122]],[[300,124],[314,116]],
      [[275,123],[280,118],[290,117],[295,121],[290,126],[280,127],[275,123]],
      [[304,116],[309,111],[320,111],[324,115],[318,120],[309,120],[304,116]],
      [[291,108],[295,103],[305,102],[310,106],[305,111],[296,112],[291,108]]];
    refresh();
  };
  erase.onclick=()=>{ink=[];refresh()};
  save.onclick=()=>{
    const length=ink.reduce((sum,stroke)=>sum+stroke.slice(1).reduce((n,p,i)=>{
      const prev=stroke[i];return n+(p[0]>260&&p[0]<338&&p[1]>92&&p[1]<153?Math.hypot(p[0]-prev[0],p[1]-prev[1]):0);
    },0),0);
    if(!saplingSketched&&length<20){feedback.textContent="Vẽ thêm vài nét ở vị trí cây mờ, hoặc dùng Phác cây theo mẫu.";return}
    saplingInk=ink;saplingSketched=true;updateJourneyNotes();closeShoreCard();displayShore();
  };
  $("cardChoices").append(canvas,feedback);
  if(!saplingSketched)$("cardChoices").append(sketch,erase);
  $("cardChoices").append(save);refresh();
}
function talkAboutSapling(){
  if(knowsTuiAo){showTuiAoClue();return}
  showCard("Cháu tìm thấy cây bàng rồi à?","Cậu trải tấm hải đồ lên bàn. Bà chạm tay vào hình cây non. “Cây bàng cũ giờ đã ở ngoài nước, vậy mà ở bãi mới đã có cây khác…”","Cho bà xem bản vẽ");
  const preview=document.createElement("canvas");preview.width=800;preview.height=460;preview.style.height="auto";
  saplingChart(preview,saplingInk);
  const next=document.createElement("button");next.textContent="Nghe bà kể chuyện thuyền lá";
  next.onclick=()=>{
    showCard("Cánh buồm lá bàng","“Hồi nhỏ chị bà chỉ chịu lấy lá bàng làm buồm. Hai chị em hẹn đua quanh Hòn Túi Áo, mà chiếc của chị vừa qua khúc quanh đã biến mất. Cháu thử tới đó xem nhé.”","Kỷ niệm của bà");
    const direction=document.createElement("button");direction.textContent="Đường tới Hòn Túi Áo ở đâu ạ?";
    direction.onclick=showTuiAoClue;$("cardChoices").append(direction);
  };
  $("cardChoices").append(preview,next);
}
function showTuiAoClue(){
  showCard("Đường tới Hòn Túi Áo",tuiAoClue+" “Cháu nhớ để ý những thứ trôi sát chân vách nhé. Ngày ấy bà chỉ mải nhìn cánh buồm trên mặt nước.”","Manh mối · Hòn Túi Áo");
  const save=document.createElement("button");save.textContent=knowsTuiAo?"Khép lời chỉ đường":"Ghi Hòn Túi Áo vào hải đồ";
  save.onclick=()=>{knowsTuiAo=true;updateJourneyNotes();closeShoreCard();$("story").textContent="Đã ghi đường tới Hòn Túi Áo. Quay về cầu gỗ để lên xuồng."};
  $("cardChoices").append(save);
}
