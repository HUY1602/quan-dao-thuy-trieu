"use strict";
const chartAlignment={x:-38,y:24,angle:18};
const chartAnchors=[{x:300,y:115},{x:370,y:210}];
const sandExplanation="Hai trụ đá trùng khít trên cả hai bản đồ. Giếng và gốc bàng cũng ở nguyên vị trí. Dòng chảy đã cuốn cát ở bờ tây và bồi thêm ở bờ đông qua nhiều năm. Cồn cát đã dịch về phía đông, để lại chiếc giếng chìm ngoài mép nước.";
function setupShiftingSand(){
  shoreSpots=[
    {x:188,y:284,name:"Giếng chìm",icon:"sunkenWell"},
    {x:620,y:230,name:"Hai trụ đá đen",icon:"blackPillars"},
    {x:420,y:320,name:"Bàn ghép hải đồ",icon:"chart"},
    shorePier,
    {x:711,y:328,name:"Cây bàng non",icon:"sapling"}
  ];
}
function displayShiftingSand(){
  $("act").textContent=nearby===3?"Lên xuồng":nearby===2?"Ghép hải đồ":nearby===4?"Vẽ cây bàng non":"Quan sát";
  if(solved.has(3))$("story").textContent=saplingSketched?
    "Cây bàng non đã nằm trên hải đồ. Mang bản vẽ về cho bà cụ ở Bến Một Đốm.":
    "Bờ đông có cát mới bồi. Hãy tìm cây bàng non trên đó để bổ sung vào hải đồ.";
}
function interactSand(i){
  if(i===4){sketchSapling();return}
  if(i===0){
    if(high){showCard("Chiếc giếng dưới nước","Vòng gạch mờ dưới mặt nước. Chờ nước rút để nhìn rõ thành giếng và dấu gốc bàng bên cạnh.","Quan sát");return}
    foundClues[3].add(0);
    showCard("Vành giếng chìm","Qua làn nước nông, cậu thấy từng viên gạch của giếng và gốc bàng tán lệch. Chúng khớp với hình bà khắc dưới đáy chén. Trên hải đồ cũ, cả hai nằm giữa bãi cát.","Manh mối · Giếng và cây");return;
  }
  if(i===1){
    foundClues[3].add(1);
    showCard("Hai trụ đá đen","Một trụ cao có vết nứt, một trụ thấp có chim nhạn làm tổ. Trên cả hải đồ cũ và bản đồ hiện tại, hai trụ có cùng khoảng cách. Chúng là hai mốc cố định để căn bản đồ.","Manh mối · Mốc cố định");return;
  }
  if(foundClues[3].size<2){
    showCard("Hải đồ cũ của bà","Hãy xem chiếc giếng chìm và hai trụ đá đen trước. Cậu cần nhận ra các mốc ấy trên hai bản đồ để ghép đúng vị trí.","Đối chiếu dấu vết");return;
  }
  openSandChart();
}
function transformedAnchor(p){
  const angle=chartAlignment.angle*Math.PI/180;
  return {x:300+(p.x-300)*Math.cos(angle)-(p.y-170)*Math.sin(angle)+chartAlignment.x,
    y:170+(p.x-300)*Math.sin(angle)+(p.y-170)*Math.cos(angle)+chartAlignment.y};
}
function openSandChart(){
  showCard("Hai đường bờ, một chiếc giếng",solved.has(3)?sandExplanation:
    "Kéo lớp hải đồ nét nâu, rồi xoay để hai trụ đen cũ chồng đúng lên hai trụ đen hiện tại. Dùng phím mũi tên để dịch lớp bản đồ đang chọn.","Ghép hải đồ");
  $("shoreCard").classList.add("map-puzzle");
  const canvas=document.createElement("canvas");canvas.id="sandChart";canvas.width=1200;canvas.height=680;canvas.tabIndex=0;
  canvas.setAttribute("aria-label","Bản đồ hiện tại màu xanh. Hải đồ cũ nét nâu. Dùng mũi tên để dịch chuyển, thanh trượt để xoay rồi kiểm tra hai mốc.");
  const legend=document.createElement("p");legend.className="chart-legend";legend.textContent="Xanh · hiện tại     Nâu · hải đồ cũ     ◇ · hai trụ đá";
  const rotateLabel=document.createElement("label");rotateLabel.className="chart-rotation";
  const title=document.createElement("span");title.textContent="Xoay hải đồ cũ";
  const slider=document.createElement("input");slider.id="chartAngle";slider.type="range";slider.min="-30";slider.max="30";slider.step="1";slider.value=chartAlignment.angle;
  const angleValue=document.createElement("output");angleValue.textContent=chartAlignment.angle+"°";
  rotateLabel.append(title,slider,angleValue);
  const check=document.createElement("button");check.textContent="Kiểm tra hai mốc";
  const reset=document.createElement("button");reset.textContent="Đặt lại hải đồ";
  const feedback=document.createElement("p");feedback.id="chartFeedback";feedback.setAttribute("aria-live","polite");
  $("cardChoices").append(legend,canvas,rotateLabel,feedback,check,reset);
  const g=canvas.getContext("2d");
  function draw(){
    g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,600,340);
    g.fillStyle="#a0ccc1";g.fillRect(0,0,600,340);
    for(let x=20;x<600;x+=40){g.strokeStyle="#416d6b18";g.beginPath();g.moveTo(x,0);g.lineTo(x,340);g.stroke()}
    function coast(cx,fill,line){
      g.beginPath();
      for(let i=0;i<=80;i++){
        const a=i*Math.PI/40,r=1+.045*Math.sin(a*5);
        const x=cx+Math.cos(a)*178*r,y=170+Math.sin(a)*108*r;
        if(i===0)g.moveTo(x,y);else g.lineTo(x,y);
      }
      g.closePath();g.fillStyle=fill;g.fill();g.lineWidth=2.5;g.strokeStyle=line;g.stroke();
    }
    function marker(p,color){
      g.fillStyle=color;g.beginPath();g.moveTo(p.x,p.y-8);g.lineTo(p.x+6,p.y);g.lineTo(p.x,p.y+8);g.lineTo(p.x-6,p.y);g.closePath();g.fill();
    }
    coast(340,"#e9d3a0","#376d60");
    for(const p of chartAnchors)marker(p,"#244e4b");
    g.strokeStyle="#456e69";g.lineWidth=2;g.beginPath();g.arc(136,174,8,0,7);g.stroke();
    g.fillStyle="#244e4b";g.font=Math.max(14,Math.round(14*600/canvas.clientWidth))+"px Segoe UI";g.fillText("Giếng",100,202);
    g.fillText("Bắc",286,29);
    g.save();g.translate(300+chartAlignment.x,170+chartAlignment.y);
    g.rotate(chartAlignment.angle*Math.PI/180);g.translate(-300,-170);
    g.setLineDash([7,4]);coast(253,"#ba7e3433","#8d5428");g.setLineDash([]);
    for(const p of chartAnchors){
      g.strokeStyle="#9b5326";g.lineWidth=2;
      g.beginPath();g.arc(p.x,p.y,11,0,7);g.stroke();
      g.beginPath();g.moveTo(p.x-5,p.y);g.lineTo(p.x+5,p.y);g.moveTo(p.x,p.y-5);g.lineTo(p.x,p.y+5);g.stroke();
    }
    g.strokeStyle="#9b5326";g.beginPath();g.arc(136,174,8,0,7);g.stroke();
    g.restore();
    if(saplingSketched){
      g.save();g.translate(460,220);g.scale(.7,.7);g.translate(-300,-147);
      g.strokeStyle="#526c48";g.lineWidth=2.3;
      for(const stroke of saplingInk){g.beginPath();stroke.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}
      g.restore();
    }
    if(solved.has(3)){
      g.fillStyle="#284e47";g.font="600 "+Math.max(15,Math.round(14*600/canvas.clientWidth))+"px Segoe UI";g.fillText("Mất cát",48,310);g.fillText("Bồi cát",440,310);
      g.strokeStyle="#546c46";g.lineWidth=3;g.beginPath();g.moveTo(260,292);g.lineTo(344,292);g.lineTo(335,286);g.moveTo(344,292);g.lineTo(335,298);g.stroke();
    }
  }
  let drag=null;
  function point(e){const rect=canvas.getBoundingClientRect();return {x:(e.clientX-rect.left)*600/rect.width,y:(e.clientY-rect.top)*340/rect.height}}
  canvas.onpointerdown=e=>{
    if(solved.has(3))return;
    drag=point(e);canvas.setPointerCapture(e.pointerId);canvas.focus({preventScroll:true});
  };
  canvas.onpointermove=e=>{
    if(!drag||!canvas.hasPointerCapture(e.pointerId))return;
    const p=point(e);chartAlignment.x=clamp(chartAlignment.x+p.x-drag.x,-140,140);
    chartAlignment.y=clamp(chartAlignment.y+p.y-drag.y,-90,90);drag=p;feedback.textContent="";draw();
  };
  canvas.onlostpointercapture=()=>{drag=null};
  canvas.onkeydown=e=>{
    if(solved.has(3)||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;
    e.preventDefault();const d=e.shiftKey?1:4;
    if(e.key==="ArrowLeft")chartAlignment.x=clamp(chartAlignment.x-d,-140,140);
    if(e.key==="ArrowRight")chartAlignment.x=clamp(chartAlignment.x+d,-140,140);
    if(e.key==="ArrowUp")chartAlignment.y=clamp(chartAlignment.y-d,-90,90);
    if(e.key==="ArrowDown")chartAlignment.y=clamp(chartAlignment.y+d,-90,90);
    draw();
  };
  slider.oninput=()=>{chartAlignment.angle=Number(slider.value);angleValue.textContent=slider.value+"°";draw()};
  function freeze(){slider.disabled=true;reset.hidden=true;check.hidden=true}
  check.onclick=()=>{
    if(!chartAnchors.every(p=>dist(p,transformedAnchor(p))<10)){
      feedback.textContent="Hai mốc chưa trùng nhau. Đưa cả hai vòng nâu vào hai trụ đen, rồi kiểm tra lại.";return;
    }
    solved.add(3);Object.assign(chartAlignment,{x:0,y:0,angle:0});slider.value=0;angleValue.textContent="0°";
    $("cardText").textContent=sandExplanation;
    feedback.textContent="Giếng trùng vị trí, hai đường bờ lệch nhau. Cồn cát đã dịch về phía đông.";
    freeze();draw();displayShore();$("shoreCard").scrollTop=0;
  };
  reset.onclick=()=>{Object.assign(chartAlignment,{x:-38,y:24,angle:18});slider.value=18;angleValue.textContent="18°";feedback.textContent="";draw()};
  if(solved.has(3))freeze();
  draw();canvas.focus({preventScroll:true});
}
function drawSandDetails(){
  const well=shoreSpots[0];
  ctx.save();
  ctx.fillStyle=high?"#368a91b0":"#78b7a1a0";
  ctx.beginPath();ctx.ellipse(well.x-13,well.y+2,65,35,-.2,0,7);ctx.fill();
  ctx.strokeStyle=high?"#c8deba77":"#d8c39a";ctx.lineWidth=5;
  ctx.beginPath();ctx.ellipse(well.x,well.y-4,20,10,0,0,7);ctx.stroke();
  ctx.strokeStyle="#f0e8bd80";ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(well.x-5,well.y+Math.sin(clock)*3,38,14,0,0,Math.PI);ctx.stroke();
  const p=shoreSpots[1];
  for(let i=0;i<2;i++){
    const x=p.x-20+i*40,y=p.y;
    ctx.fillStyle=i?"#465852":"#293c39";ctx.beginPath();ctx.moveTo(x-10,y);ctx.lineTo(x-8,y-37-i*14);ctx.lineTo(x+5,y-42-i*14);ctx.lineTo(x+12,y);ctx.closePath();ctx.fill();
    ctx.strokeStyle="#8b9d83";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+1,y-30);ctx.lineTo(x-2,y-22);ctx.stroke();
  }
  ctx.strokeStyle="#e7edca";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(p.x+14,p.y-61);ctx.quadraticCurveTo(p.x+20,p.y-65,p.x+25,p.y-60);ctx.quadraticCurveTo(p.x+29,p.y-64,p.x+34,p.y-61);ctx.stroke();
  ctx.restore();
}
