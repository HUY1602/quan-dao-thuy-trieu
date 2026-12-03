const shoreMysteries = [
  {
    clue: {icon:'tower', name:'Ô cửa tầng hai', text:'Ngay dưới ô cửa có hai vòng buộc thuyền. Một dải vỏ hà chạy ngang cả hai vòng.'},
    inspect: {icon:'lantern', name:'Đèn cửa chớp', text:'Đèn xoay được. Trên tay quay khắc hai ô kính xanh, giống cửa căn chòi ngoài bãi.'},
    puzzle: {icon:'gate', name:'Bậc lên tháp', question:'Làm sao đưa tín hiệu từ tháp tới căn chòi?', options:['Đợi nước lên, cập ô cửa rồi xoay đèn về ô kính xanh','Buộc xuồng ngoài bãi và rọi đèn xuống đáy','Kéo cả hai vòng sắt khi triều rút'], answer:0, hint:'Vỏ hà cho biết xuồng có thể nổi cao đến đâu. Hình trên tay quay chỉ đích ngắm.'},
    ending:'Sau hai ô kính xanh có hai chớp sáng đáp lời. Xa hơn, Bến Một Đốm cũng vừa lên đèn.'
  },
  {
    clue: {icon:'boat', name:'Ghế lái cũ', text:'Trên ghế có ba hình khắc liên tiếp. Hai chấm ở xa nhau, xích lại gần, rồi nhập làm một trước mũi xuồng.'},
    inspect: {icon:'lantern', name:'Đèn mép nước', text:'Một chiếc đèn treo thấp ở đầu luồng. Sâu trong khe, một chiếc đèn khác treo cao hơn.'},
    puzzle: {icon:'stone', name:'Cửa bến', question:'Từ ngoài vịnh, nên giữ xuồng theo hướng nào?', options:['Giữ đèn thấp ở bên trái mũi xuồng','Chèo đến khi hai đèn ngang hai bên mạn','Giữ hai đèn chồng lên nhau trước mũi'], answer:2, hint:'Hãy nhìn hình cuối trên ghế lái từ đúng chỗ người chèo ngồi.'},
    ending:'Qua cây đèn đầu, một bến nhỏ hiện ra sau vách. Bà cụ nhận ra nét khắc mẹ để lại trên ghế.'
  },
  {
    clue: {icon:'chime', name:'Ống gốm', text:'Mỗi lần sóng vào, hai ống ngoài ngân lên. Ống giữa còn nguyên miệng nhưng chỉ phát tiếng khò khè.'},
    inspect: {icon:'shell', name:'Khe lông chim', text:'Sau ống giữa, lông chim ở một khe nứt phất lên đúng lúc sóng vỗ. Áp tay vào, cậu bé cảm thấy gió luồn ra.'},
    puzzle: {icon:'stone', name:'Phiến chỉnh hơi', question:'Nên đặt phiến đá ở đâu để tìm lại nốt giữa?', options:['Trên miệng ống giữa','Che khe nứt sau ống giữa','Chặn lối sóng vào hang'], answer:1, hint:'Không khí theo khe nứt thoát ra trước khi đến được miệng ống.'},
    ending:'Con sóng kế tiếp đẩy hơi qua đủ ba ống gốm. Ngoài vịnh, bà cụ ngân theo nốt vừa tìm lại.'
  },
  {
    clue: {icon:'pool', name:'Vành giếng chìm', text:'Vành gạch dưới nước y hệt chiếc giếng trên hải đồ cũ. Cạnh đó còn gốc bàng tán nghiêng.'},
    inspect: {icon:'stone', name:'Hai trụ đen', text:'Cả hai hải đồ đều vẽ đôi trụ đá cùng khoảng cách. Mép cát phía đông thì dài thêm hẳn.'},
    puzzle: {icon:'chart', name:'Hải đồ cũ', question:'Căn hai bản đồ theo mốc nào để thấy cồn đã dịch chuyển?', options:['Hai trụ đá đen','Đầu bãi cát phía đông','Mép bọt nước'], answer:0, hint:'Hãy dùng một cặp mốc còn đứng nguyên dù bờ cát đã thay đổi.'},
    ending:'Hai trụ đá trùng khít, hai đường bờ lại lệch nhau. Ở bãi cát mới bồi có một cây bàng non.'
  },
  {
    clue: {icon:'boat', name:'Buồm lá bàng', text:'Chiếc lá trôi vòng theo gió. Quả bàng trôi sát chân vách, gõ cộc vào đá rồi biến mất.'},
    inspect: {icon:'pool', name:'Hồ giữa đảo', text:'Quả bàng vừa thả nổi lên trong hồ. Dưới mặt nước, dòng bọt nhỏ kéo về phía chân vách.'},
    puzzle: {icon:'gate', name:'Khúc quanh', question:'Muốn tìm đường chiếc thuyền đồ chơi lọt vào hồ, cần quan sát chỗ nào?', options:['Ngọn cây lúc gió lớn','Đỉnh vách lúc nước dâng','Chân vách khi nước rút'], answer:2, hint:'Theo quả bàng từ hai phía. Nước rút sẽ làm lộ cửa lạch.'},
    ending:'Dưới nhánh rễ mắc buồm là một đường hầm thấp. Trong hồ vẫn còn hai vạch xuất phát chị bà khắc năm nào.'
  },
  {
    clue: {icon:'chart', name:'Vòm khảm gốm', text:'Các bờ đảo khắc lộn ngược trên vòm. Trong vũng nước lặng dưới chân, hình con cua hiện ra đúng chiều.'},
    inspect: {icon:'gate', name:'Rãnh cửa chắn', text:'Mỗi đợt sóng ngoài hang làm hình phản chiếu vỡ vụn. Hai tấm chắn gỗ còn trượt được trong rãnh.'},
    puzzle: {icon:'pool', name:'Ghế bên hồ', question:'Khi lòng chảo đã đầy nước, làm sao đọc được trọn hải đồ?', options:['Đẩy cả hai tấm chắn ra để đón sóng','Khép tấm chắn, chờ nước lặng rồi nhìn xuống','Tháo mảnh gốm xanh ở giữa vòm'], answer:1, hint:'Mặt nước yên mới phản chiếu những nét khắc liền mạch.'},
    ending:'Dưới chân ghế hiện ra toàn bộ quần đảo. Giữa biển có bậc thang khắc cạnh một vầng trăng tròn.'
  },
  {
    clue: {icon:'mark', name:'Dấu chân nhỏ', text:'Bàn chân khắc cạnh vạch nước thấp nhất. Bà nhận ra ngón út của chị vẫn chĩa sang bên.'},
    inspect: {icon:'chart', name:'Giấy gói xôi', text:'Trên bản chép nét vẽ cũ có hai trụ đen của Cồn Chân Dài. Một đường chì đi giữa hai trụ rồi ngoặt ra biển.'},
    puzzle: {icon:'stone', name:'Rãnh bậc cuối', question:'Nước đã rút qua ngón chân út. Đặt bản chép thế nào để nhận ra đường chị bà đã thử?', options:['Khớp hai trụ đen rồi nối đường chì với rãnh','Đặt mép giấy song song với ngón út','Căn đường chì theo mép bọt'], answer:0, hint:'Dấu chân báo lúc xuống thuyền. Hai trụ đá mới là mốc dùng để căn hải đồ.'},
    ending:'Nét vẽ của bà nối vừa khít với rãnh đá. Dưới đó chị đã ghi: “Em tìm được lối qua cồn. Chị chèo thử rồi.”'
  },
  {
    clue: {icon:'gate', name:'Ngưỡng đá', text:'Vỏ hà bám ngang hai vòng buộc dây phía trong vách. Lúc triều lên, xuồng vừa đủ nước vượt ngưỡng.'},
    inspect: {icon:'chart', name:'Bàn hải đồ', text:'Những người tới trước đã vẽ các luồng nước quanh sân. Ô ghi lối qua ngưỡng còn trống, cạnh đó khắc lời nhắn cho người chèo sau.'},
    puzzle: {icon:'mark', name:'Khoảng trống', question:'Nên bổ sung chi tiết nào để người sau cũng chèo được vào sân?', options:['Số cây trên các bậc đá','Màu mây lúc tìm ra đảo','Vị trí ngưỡng đá và mực triều đủ cho xuồng qua'], answer:2, hint:'Người cầm bản đồ cần biết cả đường vào lẫn khi nào nước đủ sâu.'},
    ending:'Bên những nét khắc của chị bà, hải đồ chung giờ có thêm lối qua ngưỡng do chính hai bà cháu kiểm tra.'
  }
];
