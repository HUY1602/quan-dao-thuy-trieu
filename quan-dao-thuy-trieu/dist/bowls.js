"use strict";
let lastBowlHit={index:-1,time:-10};
const conClue="Từ Đảo Hang Hát, chèo vòng qua mũi bắc. Tìm hai trụ đá đen có chim nhạn làm tổ, rồi đi qua khoảng giữa chúng. Bên kia là Cồn Chân Dài. Trên đảo có cái giếng cạnh cây bàng tán lệch, nhưng bờ cát giờ có thể đã đổi chỗ.";
function updateJourneyNotes(){
  const note=$("routeNote");
  note.hidden=!(knowsHangHat||knowsConChanDai||saplingSketched||knowsTuiAo||knowsTroiDuoiChan||knowsBacCho);
  const text=endingSeen?"Hai bà cháu đã trở về Bến Một Đốm. Ngọn đèn bên hải đồ chờ những người chèo sau.":solved.has(7)?"Cùng bà chèo về Bến Một Đốm, lên bờ và nói chuyện với bà để nhìn lại hành trình.":knowsSanTrong?sanTrongClue:knowsBacCho?"Hòn Bậc Chờ — "+bacChoClue:
    knowsTroiDuoiChan?"Đảo Trời Dưới Chân — "+troiDuoiChanClue:
    knowsTuiAo?"Hòn Túi Áo — "+tuiAoClue:
    saplingSketched?"Hải đồ có cây bàng non — Cậu đã vẽ cây ở bờ đông Cồn Chân Dài. Mang bản vẽ về cho bà cụ ở Bến Một Đốm.":
    knowsConChanDai?
    "Cồn Chân Dài — "+conClue:
    "Đảo Hang Hát — Từ Bến Một Đốm, chèo về phía đông, chếch xuống nam. Qua Hòn Cá Voi, nghe ở hai cửa vịnh khi nước bắt đầu lên. Cửa phía đông có nốt trầm rồi nốt cao.";
  note.querySelector("p").textContent=text;
  if(knowsBacCho)note.querySelector("summary").textContent="Ghi chép hải đồ";
}
function bowlTone(index,delay=0){
  unlockCaveAudio();
  if(!caveAudio||caveMuted||caveAudio.state!=="running")return;
  const time=caveAudio.currentTime+delay;
  const panner=caveAudio.createStereoPanner();panner.pan.value=(index-1)*.5;panner.connect(caveMaster);
  // Bell-like partials distinguish a struck ceramic bowl from the sustained cave tone.
  for(const [ratio,level,decay] of [[1,.32,1.5],[2.76,.065,.7],[5.4,.024,.28]]){
    const oscillator=caveAudio.createOscillator(),gain=caveAudio.createGain();
    oscillator.frequency.value=caveFrequencies[index]*ratio;
    gain.gain.setValueAtTime(0,time);gain.gain.linearRampToValueAtTime(level,time+.005);
    gain.gain.exponentialRampToValueAtTime(.0001,time+decay);
    oscillator.connect(gain);gain.connect(panner);
    oscillator.start(time);oscillator.stop(time+decay+.02);
  }
}
function showConClue(){
  showCard("Cái giếng cạnh cây bàng","Bà cụ mỉm cười, rồi lật chiếc chén lên. Dưới đáy khắc một cái giếng và cây bàng tán lệch. “Bà từng ngồi trên thành giếng ấy ăn xoài.” "+conClue,"Manh mối · Cồn Chân Dài");
  const save=document.createElement("button");
  save.textContent=knowsConChanDai?"Khép lời chỉ đường":"Ghi Cồn Chân Dài vào hải đồ";
  save.onclick=()=>{
    knowsConChanDai=true;updateJourneyNotes();closeShoreCard();
    $("story").textContent="Đã ghi đường tới Cồn Chân Dài. Xuồng vẫn đợi ở cầu gỗ.";
  };
  $("cardChoices").append(save);
}
function playBowls(){
  if(!solved.has(2)){
    showCard("Ba chiếc chén","Bà cụ gõ ba chiếc chén: trầm, vừa, cao. “Cháu tới Đảo Hang Hát nghe xem nốt giữa đã đi đâu, rồi về gõ lại cho bà nhé.”","Giai điệu của bà");
    const listen=document.createElement("button");listen.textContent="Nghe giai điệu";
    listen.onclick=()=>{for(let i=0;i<3;i++)bowlTone(i,i*.55)};
    $("cardChoices").append(listen);return;
  }
  let sequence=[];
  showCard("Gõ lại tiếng hát của đảo","Dùng chiếc thìa gõ lần lượt ba chiếc chén theo giai điệu đã khôi phục. Có thể dùng các phím 1, 2, 3 khi bảng này mở.","Ba chiếc chén");
  const progress=document.createElement("p");progress.className="bowl-progress";progress.setAttribute("aria-live","polite");
  progress.textContent="Chưa gõ nốt nào";
  const instruments=document.createElement("div");instruments.className="bowl-instruments";
  const buttons=[];
  const names=["Trầm","Vừa","Cao"];
  function strike(index){
    if(!cardOpen||!ashore||docked!==1||nearby!==5)return;
    bowlTone(index);lastBowlHit={index,time:clock};
    const button=buttons[index];
    button.animate([{transform:"translateY(2px)"},{transform:"translateY(0)"}],{duration:180});
    if(index!==sequence.length){
      sequence=[];progress.textContent="Bà nghiêng tai cười. Thử lại từ nốt trầm nhé.";return;
    }
    sequence.push(index);
    progress.textContent=sequence.map(i=>names[i]).join(" · ")+(sequence.length<3?" · …":"");
    if(sequence.length===3)showConClue();
  }
  names.forEach((name,index)=>{
    const button=document.createElement("button");button.type="button";button.className="bowl-key";
    button.setAttribute("aria-label","Gõ chén "+name.toLowerCase());
    const cup=document.createElement("span");cup.className="cup-shape";cup.setAttribute("aria-hidden","true");
    const label=document.createElement("span");label.textContent=name+" ("+(index+1)+")";
    button.append(cup,label);button.onclick=()=>strike(index);instruments.append(button);buttons.push(button);
  });
  const replay=document.createElement("button");replay.textContent="Nghe lại ba nốt đã khôi phục";
  replay.onclick=()=>{for(let i=0;i<3;i++)bowlTone(i,i*.55)};
  $("cardChoices").append(progress,instruments,replay);
  instruments.onkeydown=e=>{
    const i=Number(e.key)-1;
    if(i>=0&&i<3){e.preventDefault();if(!e.repeat)strike(i)}
  };
  // Focus the instrument group so keyboard users can play without leaving the scene.
  instruments.tabIndex=0;instruments.focus({preventScroll:true});
}
function paintBowlTable(ctx,x,y,time){
  ctx.save();ctx.translate(x,y);
  ctx.fillStyle="#826446";ctx.fillRect(-29,-13,58,7);ctx.fillRect(-25,-6,4,13);ctx.fillRect(21,-6,4,13);
  for(let i=0;i<3;i++){
    const hit=lastBowlHit.index===i?Math.max(0,1-(time-lastBowlHit.time)*3):0;
    const cx=-18+i*18,cy=-13-hit*3;
    ctx.fillStyle="#e8cd9c";ctx.beginPath();ctx.ellipse(cx,cy,8-i,4,0,0,Math.PI);ctx.fill();
    ctx.fillStyle="#fff0cc";ctx.beginPath();ctx.ellipse(cx,cy,8-i,2.8,0,0,7);ctx.fill();
    ctx.strokeStyle="#b79665";ctx.lineWidth=1;ctx.stroke();
  }
  ctx.strokeStyle="#dac69d";ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(28,-10);ctx.lineTo(35,-19);ctx.stroke();
  ctx.restore();
}
