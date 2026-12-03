"use strict";
let endingSeen=false;
function returnToOneLight(){
  closeShoreCard();
  if(ashore)reboard();
  steer(docks[1],1);
}
function openHomecoming(){
  const pages=[
    ['Hải đồ trên chiếc bàn cũ','Bà trải hải đồ giữa ba chiếc chén. Cậu đặt ngón tay lên từng dấu đảo. Ngoài cửa, chiếc xuồng vừa đưa hai bà cháu về khẽ chạm cầu gỗ.','Nhìn lại những dấu đảo'],
    ['Những điều mang về','Hai chớp đèn dẫn tới bến. Ba nốt nhạc đưa hai bà cháu tới cồn cát đổi chỗ, cây bàng non và hồ kín. Bà chạm dấu trăng trên hải đồ: “Nếu cháu không cúi nhìn mặt hồ, bà đã chẳng đặt chân lên bậc đá ấy.”','Nhắc bà về lời chị'],
    ['Con đường chị đã thử','“Bà đã giận chị lâu lắm,” bà nói. “Ngày ấy chị chèo đi trước. Bà tưởng chị không muốn cho mình theo.” Bà vuốt phẳng góc giấy có đường chì cũ. “Vậy mà chị mang cả con đường bà vẽ theo. Chị còn chừa chỗ để bà vẽ tiếp.”','Ngồi lại bên bà'],
    ['Em đã tới rồi, chị ơi','Cậu đẩy chiếc chén thứ ba về cạnh hai chiếc còn lại. Bà cầm thìa, gõ thật nhẹ ba nốt đã tìm lại. Đến nốt cuối, tay bà dừng một lúc. “Em đã tới rồi, chị ơi. Có một cậu bé chèo cùng em.” Cậu ngồi yên cho tới khi tiếng ngân tan hết.','Đặt hải đồ dưới ngọn đèn'],
    ['Một đốm đèn chờ người về','Bà đặt hải đồ dưới ngọn đèn cửa bến. “Hồi nhỏ chị luôn để đèn cho bà. Tối nay mình để cho người khác nhé.” Cậu giúp bà kéo bấc. Trên mặt giấy, nét mái chèo của chị nằm cạnh nét của bà và chiếc xuồng nhỏ cậu vừa vẽ. Ngoài vịnh, một đốm sáng đáp lại.','Khép lại buổi tối']
  ];
  let page=0;
  function render(){
    const [title,text,label]=pages[page];showCard(title,text,'Trở về Bến Một Đốm');
    bacButton(label,()=>{
      if(page<pages.length-1){page++;render();return}
      endingSeen=true;updateJourneyNotes();closeShoreCard();display();
    });
  }
  render();
}
