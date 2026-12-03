function paintRower(g,x,y,angle,phase,power,time){
  const c=Math.cos(angle),s=Math.sin(angle),stroke=Math.sin(phase),lift=Math.max(0,Math.cos(phase));
  const forward=(f,l,z=0)=>[f*c-l*s,f*s+l*c-z];
  function oval(x,y,w,h,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill()}
  function line(a,b,color,width){g.strokeStyle=color;g.lineWidth=width;g.lineCap="round";g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()}
  function form(points,color){g.beginPath();points.forEach(([u,v],i)=>i?g.lineTo(u,v):g.moveTo(u,v));g.closePath();g.fillStyle=color;g.fill()}
  function hull(length,beam,y,color){g.beginPath();g.moveTo(length,y);g.bezierCurveTo(length*.38,y-beam,-length*.8,y-beam,-length,y+1);g.bezierCurveTo(-length*.74,y+beam,length*.45,y+beam,length,y);g.fillStyle=color;g.fill()}
  g.save();g.translate(x,y+Math.sin(time*2)*.65);g.save();g.rotate(angle);
  oval(-1,4,39,14,"#205d6677");hull(39,18,2,"#5f4236");hull(40,17,0,"#efbb79");hull(36,14,0,"#905b3d");
  for(let i=-2;i<=2;i++)line([-24,i*2.8],[25-Math.abs(i)*5,i*2.8],"#ad7752",1);
  for(let seat of [-15,6]){line([seat,-9],[seat,9],"#6e4734",4.5);line([seat-1,-9],[seat-1,9],"#dfac6f",3)}
  line([28,-4],[34,-1],"#e6dfb4",1.5);g.restore();
  const lean=stroke*(.5+power*2);g.translate(lean*c,lean*s);
  for(let side of [-1,1]){let knee=forward(6,side*4,1),foot=forward(13,side*4,0);
    line(forward(-2,side*3,2),knee,"#374e55",5);line(knee,foot,"#c98659",3);line(foot,forward(15,side*4), "#463c31",3)}
  const scarf=forward(-11,-2,11+Math.sin(phase*2)*1.2);
  form([[0,-11],scarf,[scarf[0]-3,scarf[1]+3],[-1,-7]],"#c9573e");
  oval(-.5,-7,7.4,8,"#d9923d");oval(-1,-8,6.2,7.3,"#f4bb55");
  const hand=forward(stroke*(6+power*7),7,6+lift*2);
  const tip=forward(stroke*(7+power*13),27,4*lift);
  const end=forward(stroke*(9+power*14),37,4*lift);
  line(forward(stroke*6,-3,10),tip,"#624331",2.3);line(tip,end,"#815437",5.4);line(tip,end,"#e5a968",3.3);
  const elbow=forward(-4,8,5);line(forward(-1,4,10),elbow,"#f1b44e",4.6);line(elbow,hand,"#945d45",3.8);line(elbow,hand,"#f4b781",2.8);
  let other=forward(stroke*5,0,9);line(forward(1,-3,10),other,"#e2a577",3.5);
  oval(0,-18,7.7,8.1,"#ac7251");oval(c*.7,-18.8+s,7.4,7.9,"#efb982");
  oval(-5.9,-18,2.1,2.5,"#df9e74");oval(5.9,-18,2.1,2.5,"#df9e74");
  oval(-.7,-23.4,8,5.7,"#352f30");form([[-8,-24],[7,-24],[5,-20],[2,-22],[0,-19],[-2,-21],[-5,-18],[-7,-20]],"#352f30");
  line([-5,-25.3],[-.4,-27],"#655047",1);if(s>-.65){const fx=c*2.5;oval(fx-2.3,-18.2,1,1.2,"#342e2b");oval(fx+2.1,-18.2,.9,1.1,"#342e2b");line([fx-.2,-15.5],[fx+1.2,-15.4],"#b67859",.85)}
  else {oval(0,-21,7.3,6.5,"#393131")}
  g.restore();
}
