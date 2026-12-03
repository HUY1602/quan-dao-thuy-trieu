"use strict";
let bacTimeKnown=false, grandmotherAboard=false, bacDeepLow=false;
function bacButton(label,action){
  const b=document.createElement('button');b.textContent=label;b.onclick=action;$('cardChoices').append(b);
}
function inviteGrandmother(){
  showCard('Bậc thang cạnh trăng tròn','Cậu trải hải đồ phản chiếu trước mặt bà. Bà chỉ vào vầng trăng: “Đây là kỳ nước rút sâu. Dấu bàn chân cho biết lúc đặt chân lên đảo. Cháu thử đọc ba dấu cùng nhau.”','Đối chiếu hải đồ');
  ['Trăng tròn · nước rút sâu · ngón út lộ khỏi nước','Trăng tròn · triều cao · ngập hết dấu chân','Trăng khuyết · nước lên · chỉ thấy gót chân'].forEach((label,i)=>bacButton(label,()=>{
    if(i){$('cardText').textContent='Bậc thang phải khô và ngón út ở vạch thấp nhất phải lộ ra. Hãy đối chiếu lại ba dấu.';return}
    bacTimeKnown=true;
    showCard('Bà cùng cháu ra đảo','“Đúng rồi. Chị bà thường nhìn ngón chân út để biết lúc bậc cuối lộ ra. Cho bà đi cùng nhé, bà muốn tự nhìn dấu chị để lại.”','Đã xác định con nước');
    bacButton('Đón bà lên xuồng',()=>{grandmotherAboard=true;updateJourneyNotes();closeShoreCard();$('story').textContent='Bà đã nhận lời đi cùng. Chèo tới Hòn Bậc Chờ, xem trụ nước rồi đợi con nước rút sâu.'});
  }));
}
function setupBacCho(){
  shoreSpots=[{x:246,y:301,name:'Dấu chân nhỏ',icon:'mark'},{x:613,y:280,name:'Giấy gói xôi',icon:'chart'},{x:446,y:157,name:'Rãnh bậc cuối',icon:'stone'},shorePier,{x:520,y:390,name:'Bà cụ trên bậc đá',icon:'grandmother'}];
}
function waitBacCho(){
  showCard('Trụ nước ở Hòn Bậc Chờ',!bacTimeKnown?'Cậu thấy hình trăng, các vạch nước và bàn chân. Hãy mang hải đồ phản chiếu về Bến Một Đốm để cùng bà giải thời điểm đảo nổi.':high?'Nước đang phủ các bậc. Ngón út còn chìm. Hai bà cháu buộc xuồng bên trụ để chờ.':'Triều đã thấp nhưng ngón út vẫn nằm dưới một lớp nước. Phải chờ đợt rút sâu của kỳ trăng tròn.','Quan sát từ xuồng');
  if(bacTimeKnown&&grandmotherAboard)bacButton(high?'Chờ nước rút tới vạch thấp':'Chờ nước rút sâu dưới ngón út',()=>{
    if(high){high=0;closeShoreCard();waitBacCho();return}
    bacDeepLow=true;closeShoreCard();enterShore();$('story').textContent='Ngón chân út đã khô. Từng bậc đá nổi lên, bà vịn tay cậu bước lên đảo.';
  });
}
function interactBacCho(i){
  if(i===4){showCard('Bà nhận ra nét khắc',solved.has(6)?'“Bà cứ nghĩ chị bỏ đi mà chẳng tin đường bà vẽ. Hóa ra chị đã chèo thử trước, rồi để lời nhắn chờ bà đến.”':'“Ngón út chị bà chĩa sang bên như thế này. Cháu tìm giúp bà bản chép và rãnh bậc cuối nhé.”','Hai bà cháu');return}
  if(i<2){foundClues[6].add(i);showCard(shoreSpots[i].name,shoreMysteries[6][i===0?'clue':'inspect'].text,'Dấu vết của chị bà');return}
  if(foundClues[6].size<2){showCard('Hai mốc còn thiếu','Hãy quan sát dấu chân và giấy gói xôi trước khi ghép bản chép vào rãnh.','Rãnh bậc cuối');return}
  if(solved.has(6)){revealSanTrong();return}
  showCard('Ghép đường bà đã vẽ','Chọn mốc để căn bản chép trên giấy gói xôi với rãnh đá.','Đối chiếu dấu vết');
  ['Khớp hai trụ đen với hai chấm khắc ở đầu rãnh','Căn giấy theo mép nước đang rút','Đặt mép giấy theo ngón út'].forEach((label,j)=>bacButton(label,()=>{
    if(j){$('cardText').textContent='Mép nước thay đổi. Hai trụ đen là cặp mốc cố định trên cả hai bản vẽ.';return}
    solved.add(6);showCard('Chị đã tin con đường của em','Đường chì nối khít rãnh đá, lộ dòng chữ: “Em tìm được lối qua cồn. Chị chèo thử rồi.” Bà chạm tay lên nét khắc: “Đây là đường bà vẽ hồi bé. Chị đã đi thử để bà có thể yên tâm chèo theo.”','Dấu vết đã nối liền');
    bacButton('Tìm tiếp dưới dòng chữ',revealSanTrong);
  }));
}
