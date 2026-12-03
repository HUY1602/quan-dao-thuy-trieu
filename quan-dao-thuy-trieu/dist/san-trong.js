"use strict";
let knowsSanTrong=false;
const sanTrongClue='Từ Hòn Bậc Chờ, chèo về phía tây bắc tới Đảo Sân Trong. Tìm hai vòng buộc dây có vỏ hà bám ngang. Đợi nước lên chạm vệt hà để xuồng vượt ngưỡng đá. Bà sẽ đi cùng cháu.';
function revealSanTrong(){
  showCard('Dòng chữ dưới lời nhắn','Bà phủi cát dưới nét chữ của chị. Một hình sân vuông và hai vòng dây hiện ra: “Qua ngưỡng lúc nước chạm vệt hà. Mang đường em vẽ tới sân, chị để phần còn lại ở đó.” Cậu nhận ra hòn đảo phía tây bắc.','Manh mối đến Đảo Sân Trong');
  bacButton('Vẽ đường tới Đảo Sân Trong',()=>{knowsSanTrong=true;updateJourneyNotes();closeShoreCard();$('story').textContent=sanTrongClue});
}
function setupSanTrong(){
  shoreSpots=[{x:246,y:301,name:'Hai vòng dây ở ngưỡng',icon:'gate'},{x:613,y:280,name:'Nét khắc hai chị em',icon:'chart'},{x:446,y:157,name:'Bàn hải đồ chung',icon:'chart'},shorePier,{x:520,y:390,name:'Bà cụ bên bàn đá',icon:'grandmother'}];
}
function enterSanTrong(){
  if(!knowsSanTrong||!grandmotherAboard){showCard('Dấu sân vuông','Hãy cùng bà đọc hết lời nhắn ở rãnh bậc cuối trên Hòn Bậc Chờ để tìm đường vào sân.','Ngưỡng đá');return false}
  if(!high){showCard('Xuồng chạm ngưỡng','Vệt vỏ hà còn cao hơn mặt nước. Hai bà cháu cần chờ nước lên chạm vệt này để xuồng vượt ngưỡng.','Quan sát từ xuồng');bacButton('Chờ nước lên tới vệt hà',()=>{high=1;closeShoreCard();enterShore()});return false}
  return true;
}
function interactSanTrong(i){
  if(i===4){showCard('Bà bên những nét vẽ cũ',solved.has(7)?'“Chị để chỗ này cho bà. Bây giờ có cả nét vẽ của cháu nữa. Người chèo sau sẽ tìm được đường về.”':'“Hai nét mái chèo này là dấu hai chị em bà. Cháu xem chị đã khắc gì cạnh chúng nhé.”','Trò chuyện với bà');return}
  if(i===0){foundClues[7].add(0);showCard('Mực nước để trở về','Vỏ hà chạy ngang hai vòng dây phía trong ngưỡng. Cậu đo lại: chỉ khi nước lên tới vệt hà, đáy xuồng mới vượt được sống đá.','Ghi nhận lối vào');return}
  if(i===1){foundClues[7].add(1);showCard('Dấu vết cuối của chị','Dưới hai mái chèo khắc chéo là dòng chữ: “Chị đi trước để thử đường em vẽ. Nếu em tới đây, hãy vẽ tiếp. Luôn chừa một lối cho người trở về.” Bà nhận ra dấu mái chèo nhỏ của mình nằm bên nét của chị.','Lời nhắn ở sân');return}
  if(solved.has(7)){showCard('Hải đồ của những người trở về','Nét vẽ mới ghi rõ ngưỡng đá và vệt hà. Bên cạnh dấu hai chị em có thêm chiếc xuồng nhỏ của cậu. Bà ngồi đọc lại lời chị, còn ngoài sân nước vẫn đưa những chiếc lá về bến.','Hải đồ đã hoàn thiện');bacButton('Cùng bà chèo về Bến Một Đốm',returnToOneLight);return}
  if(foundClues[7].size<2){showCard('Khoảng trống trên bàn đá','Hãy xem hai vòng dây ở ngưỡng và nét khắc hai chị em. Cậu cần biết cả đường vào lẫn lời chị nhắn để vẽ tiếp.','Bàn hải đồ chung');return}
  showCard('Vẽ tiếp phần chị chừa lại','Bà đặt bản chép cạnh hải đồ chung. Hãy chọn thông tin cần khắc để người sau cũng vào được sân.','Hoàn thiện hải đồ');
  ['Vẽ ngưỡng đá và đánh dấu nước phải chạm vệt hà','Chỉ vẽ đường thẳng từ Hòn Bậc Chờ tới sân','Vẽ mép nước lúc triều thấp'].forEach((label,j)=>bacButton(label,()=>{
    if(j){$('cardText').textContent='Người chèo sau còn cần biết khi nào xuồng đủ nước để vượt ngưỡng. Hãy dùng vệt hà đã quan sát.';return}
    solved.add(7);updateJourneyNotes();showCard('Một lối cho người trở về','Cậu khắc ngưỡng đá, nối đường từ Hòn Bậc Chờ rồi đánh dấu vệt hà. Bà thêm mái chèo nhỏ cạnh dấu của chị: “Em đã tới. Có cháu đi cùng.” Hải đồ chung giờ có đường về do chính hai bà cháu kiểm tra.','Hải đồ đã hoàn thiện');
    bacButton('Cùng bà chèo về Bến Một Đốm',returnToOneLight);
  }));
}
