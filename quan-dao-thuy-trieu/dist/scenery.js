function paintWorld(g,isles,high){
 const sea=g.createLinearGradient(0,0,1200,850);sea.addColorStop(0,"#155669");sea.addColorStop(.52,"#388d94");sea.addColorStop(1,high?"#176475":"#73b4a4");g.fillStyle=sea;g.fillRect(0,0,1400,850);
 function oval(x,y,rx,ry,ink){g.fillStyle=ink;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()}
 function poly(pts,ink){g.fillStyle=ink;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
 let seed=328;function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 for(let n=0;n<32;n++){
   let x=random()*1400,y=random()*850,r=45+random()*160;g.save();g.translate(x,y);g.scale(1,.55);
   let light=g.createRadialGradient(0,0,0,0,0,r);light.addColorStop(0,"#94dfbf30");light.addColorStop(1,"#92dcb900");g.fillStyle=light;g.fillRect(-r,-r,r*2,r*2);g.restore()
 }
 for(let i=0;i<700;i++){let x=i*167%1400,y=i*197%850;g.fillStyle="#e6ffdc22";g.fillRect(x,y,3+i%17,1)}
 isles.forEach((p,i)=>{g.save();g.translate(p.x,p.y);
 function shore(radius,h,ink,dy){let pts=[];for(let j=0;j<65;j++){let t=j*Math.PI/32,k=1+.08*Math.sin(3*t+i)+.05*Math.cos(5*t-i);pts.push([Math.cos(t)*radius*k,dy+Math.sin(t)*h*k])}poly(pts,ink)}
 shore(100,54,"#69b7ae",2);shore(84,43,"#a8d9bb",2);shore(75,36,"#efe2ad",1);shore(63,30,"#abbd79",-3);shore(52,24,"#84a770",-7);
 for(let j=0;j<6;j++){let x=Math.cos(j*3+i)*43,y=Math.sin(j*3+i)*17;poly([[x-8,y+5],[x-3,y-6],[x+4,y-5],[x+10,y+5]],"#6e8580")}
 g.fillStyle="#896640";g.fillRect(10,24,13,34);for(let j=0;j<7;j++){g.fillStyle="#ce9a62";g.fillRect(8,26+j*5,18,3)}
 if(i===0){poly([[-14,4],[-8,-54],[6,-54],[12,4]],"#fff0c3");poly([[-11,-17],[-9,-29],[8,-29],[10,-17]],"#b95d47");g.fillStyle="#dfaf56";g.fillRect(-9,-64,16,12);poly([[-15,-63],[0,-76],[15,-63]],"#334e52")}
 else if(i===5){
   poly([[-43,7],[-33,-27],[-16,-49],[10,-52],[31,-30],[43,8],[22,9],[16,-10],[0,-18],[-17,-9],[-21,8]],"#e7e3c7");
   poly([[-43,7],[-33,-27],[-16,-49],[-5,-48],[-22,-23],[-29,8]],"#fff0cf");
   poly([[10,-52],[31,-30],[43,8],[31,7],[20,-26]],"#aeb9a4");
   oval(0,-32,8,9,"#3a7879");oval(0,2,18,12,"#315956");
 }
 else if(i===2||i===6){poly([[-43,7],[-30,-32],[-4,-52],[28,-39],[43,8]],"#739790");poly([[-4,-52],[28,-39],[43,8],[17,5]],"#55746d");oval(0,1,16,17,"#315956")}
 else{for(let j=0;j<(i===3?1:3);j++){let x=(j-1)*17,y=j%2*9;g.fillStyle="#73563e";g.fillRect(x-3,y-32,7,38);oval(x,y-34,20,14,"#397760");oval(x-7,y-41,15,11,"#61935f");oval(x+4,y-46,12,8,"#88aa6d")}if(i!==3){g.fillStyle="#f3d8a3";g.fillRect(0,-17,28,22);poly([[-6,-17],[13,-36],[34,-16]],"#be7350");g.fillStyle="#466763";g.fillRect(12,-9,7,14)}}
 for(let j=0;j<60;j++){
   let t=random()*6.28,r=.73+random()*.25;
   oval(Math.cos(t)*67*r,Math.sin(t)*29*r,1+random()*1.6,.6,random()<.5?"#ecd4a0":"#749977");
 }
 for(let j=0;j<5;j++){
   let t=j*1.8+i;g.strokeStyle="#e7fae394";g.lineWidth=1;
   g.beginPath();g.ellipse(0,0,92+j*2,48+j,0,t,t+.29+j*.04);g.stroke()
 }
 if(i===0){g.fillStyle="#385a59";g.fillRect(-3,-43,3,6);g.fillRect(1,-11,4,10);
   g.fillStyle="#e6a05c";g.fillRect(-27,-4,14,10);poly([[-30,-3],[-21,-12],[-10,-3]],"#9b5741")}
 if(i===1){for(let n=0;n<2;n++){let u=-42+n*29,v=9-n*5;g.fillStyle="#745b43";g.fillRect(u,v-19,2,24);oval(u+1,v-18,3,4,"#ffd28a")}}
 if(i===2){for(let n=0;n<3;n++){let u=-23+n*11,v=-24-Math.sin(n)*5;poly([[u,v],[u+4,v-2],[u+8,v+13],[u+4,v+15]],"#c89165");oval(u+2,v-1,2.5,1.5,"#635a4e")}}
 if(i===3){oval(12,9,8,4,"#796d59");oval(12,6,8,4,"#c8bb94");oval(12,6,5,2,"#344f50")}
 if(i===4){oval(-21,9,15,3.5,"#8b603e");poly([[-22,7],[-22,-14],[-34,4]],"#fff0bc");poly([[-20,6],[-20,-10],[-12,5]],"#d5855a")}
 if(i===5){g.strokeStyle="#c4c397";g.lineWidth=2;g.beginPath();g.arc(0,-1,16,Math.PI,6.2);g.stroke()}
 if(i===6){for(let j=0;j<4;j++){poly([[-20+j*4,13-j*4],[14-j*3,13-j*4],[20-j*3,16-j*4],[-14+j*4,16-j*4]],"#b9bea4")}}
 if(i===7){poly([[-25,9],[-6,3],[4,7],[-15,13]],"#b5a77e");g.fillStyle="#77694f";g.fillRect(-21,10,2,4);g.fillRect(-4,7,2,4)}
 g.restore()});
}

