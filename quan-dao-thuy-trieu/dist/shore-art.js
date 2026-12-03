/* All shoreline art uses the island scene's 900 by 520 coordinate space. */
function paintShore(ctx,index,high,spots){
  const palettes=[
    ['#589b74','#688776'],['#7caa68','#5b8177'],['#92aa73','#847f72'],['#9bb96c','#688d75'],
    ['#5c9c77','#697d79'],['#83a58c','#92978b'],['#91ac86','#899387'],['#67a074','#637f74']
  ];
  const [green,stone]=palettes[index%8];
  const tau=Math.PI*2;
  let seed=8903+index*27;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  function oval(x,y,rx,ry,fill,angle=0){ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,rx,ry,angle,0,tau);ctx.fill()}
  function path(d,fill,stroke,w=1){let p=new Path2D(d);if(fill){ctx.fillStyle=fill;ctx.fill(p)}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke(p)}}
  function put(x,y,s,fn){ctx.save();ctx.translate(x,y);ctx.scale(s,s);fn();ctx.restore()}
  function stoneArt(){
    path('M-20 1 L-17 -10 L-6 -20 L6 -19 L16 -11 L21 -2 L9 3 Z',stone);
    path('M-20 1 L-17 -10 L-6 -20 L3 -19 L-3 -7 Z','#b6baa0');
    path('M-3 -7 L6 -16 L14 -11 L20 -2 L10 2 Z','#738479');
  }
  function grass(){
    path('M-5 0 L-12 -10 L-5 -7 L-6 -16 L-1 -8 L3 -20 L4 -7 L10 -13 L6 -2 Z','#558964');
    path('M-5 -1 L-7 -6 M0 -2 L2 -11',null,'#b2c47d',1.3);
  }
  function tree(){
    oval(5,2,27,7,'#607e6138');
    path('M-5 2 Q-1 -18 -8 -31 L-4 -32 L1 -23 L10 -40 L12 -39 L5 -19 L6 2 Z','#846347');
    oval(-11,-41,19,17,'#357758');oval(14,-42,17,16,'#427e56');oval(-3,-54,23,17,'#5b965f');
    oval(-12,-56,13,9,'#80ab69');path('M-20 -54 Q-17 -61 -10 -61 M3 -58 Q8 -61 13 -58',null,'#a8bf77',2.2);
  }
  function crate(){
    path('M-15 -15 L0 -21 L17 -16 L17 0 L0 5 L-15 0 Z','#b98d57','#806b4b');
    path('M0 -10 L17 -16 L17 0 L0 5 Z','#aa794e');
    path('M-15 -15 L0 -10 L17 -16 M0 -10 L0 4 M-13 -12 L-2 1 M3 0 L14 -12',null,'#e3b67d',2);
  }
  function boat(){
    path('M-27 -3 Q-9 -12 24 -6 Q18 9 -7 11 Q-20 9 -27 -3 Z','#855a42');
    path('M-27 -4 Q-9 -14 26 -8 Q9 8 -13 6 Z','#d7a16c');
    path('M-21 -4 Q-9 -10 20 -7 Q5 3 -12 3 Z','#885c43');
    path('M-8 -6 L-4 3 M5 -8 L9 -1',null,'#e6bc82',3);
  }
  function arch(){
    path('M-39 3 L-36 -13 L-24 -35 L-11 -44 L4 -49 L21 -45 L33 -30 L40 1 L19 5 Q18 -20 4 -25 Q-7 -25 -15 3 Z',stone);
    path('M-39 3 L-36 -13 L-24 -35 L-11 -44 L4 -49 L13 -46 L-3 -36 L-13 -27 L-23 1 Z','#c2c1a4');
    path('M6 -27 Q23 -24 26 1 L19 5 Q18 -16 6 -24 Z','#526f68');
  }
  function landmark(icon){
    oval(4,2,18,4,'#6a715b40');
    switch(icon){
      case 'tower':
        path('M-15 1 L-9 -52 L7 -52 L14 1 Z','#fff0c8','#887d66');
        path('M-11 -26 L-10 -39 L8 -39 L10 -26 Z M-14 -3 L-13 -14 L12 -14 L14 -3 Z','#c76747');
        path('M-11 -52 L-11 -56 L10 -56 L10 -52 Z','#486561');
        path('M-7 -56 L-7 -68 L7 -68 L7 -56 Z','#f7da82','#47605c',2);
        path('M-11 -68 L0 -77 L11 -68 Z','#995c47');path('M0 -67 L0 -57',null,'#716c54',1.4);break;
      case 'lantern':
        path('M-4 1 L-3 -30 L3 -30 L4 1 Z','#876446');
        path('M-9 -45 L9 -45 L7 -30 L-7 -30 Z','#ffd788','#796349',2);
        path('M-11 -45 L0 -52 L11 -45 Z','#835e48');path('M0 -43 L0 -31',null,'#b68d59');break;
      case 'hut':
        path('M-23 -26 L18 -26 L19 -3 L-22 -3 Z','#d5a675','#8e7053',1.4);
        path('M-29 -25 L-5 -46 L24 -28 L21 -24 Z','#af704d','#8a6548',1.5);
        path('M-22 -3 L-22 4 M16 -3 L16 4',null,'#826343',3);
        for(const x of [-13,1]){ctx.fillStyle='#48675b';ctx.fillRect(x-1,-21,10,13);ctx.fillStyle='#9bcdb2';ctx.fillRect(x,-20,8,11)}
        break;
      case 'skyGate':break;
      case 'skySeat':break;
      case 'skyRoof':break;
      case 'sunkenWell':break;
      case 'blackPillars':break;
      case 'tree':tree();break;
      case 'stone':stoneArt();break;
      case 'crate':crate();break;
      case 'bush':put(-5,0,.7,grass);put(5,1,1,grass);break;
      case 'gate':arch();break;
      case 'boat':boat();break;
      case 'chime':
        path('M-16 0 L-16 -33 L17 -33 L17 0',null,'#956e4b',3);
        for(let j=0;j<3;j++) {let xx=-11+j*10;ctx.fillStyle='#d79669';ctx.fillRect(xx,-30,6,17+j*3);oval(xx+3,-30,3,1.2,'#e4bd87')}
        break;
      case 'shell':
        path('M-4 3 Q-26 -8 -20 -16 Q-17 -20 -13 -16 Q-13 -25 -4 -23 Q1 -30 6 -23 Q15 -25 15 -17 Q24 -17 21 -10 L5 3 Z','#ebb893','#956e66',1.3);
        path('M0 1 L-15 -14 M1 1 L-6 -20 M2 1 L3 -21 M4 1 L13 -15',null,'#c68777',1.4);break;
      case 'pool':
        oval(0,0,31,13,'#bda67c');oval(0,-1,28,11,'#579c93');oval(-2,-3,19,5,'#83c3ad');
        path('M-15 -2 Q-8 1 -1 -2 M6 2 Q10 3 15 1',null,'#c6e8cb');break;
      case 'chart':
        path('M-24 -13 L15 -19 L24 -1 L-14 7 Z','#b2af95');path('M-14 7 L24 -1 L24 3 L-14 11 Z','#828e80');
        path('M-17 -9 L12 -14 L18 -3 L-10 3 Z','#f4dcaa');path('M-9 -6 Q-4 -10 0 -6 T11 -8',null,'#927759',1.7);break;
      case 'mark':
        path('M-8 1 L-5 -26 L5 -29 L10 0 Z','#aaa78c');path('M-3 -20 L3 -21 M-3 -15 L3 -16 M-3 -10 L4 -11',null,'#6c7d73',1.7);break;
      default:stoneArt();
    }
  }
  ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
  const ocean=ctx.createLinearGradient(0,0,900,520);ocean.addColorStop(0,high?'#337f87':'#409899');ocean.addColorStop(1,high?'#226e7c':'#338b91');ctx.fillStyle=ocean;ctx.fillRect(0,0,900,520);
  for(let i=0;i<430;i++){let x=rand()*900,y=rand()*520;path('M'+x+' '+y+' q4 2 10 0',null,'#c6ece32f',1)}
  function coast(rx,ry,color){
    ctx.fillStyle=color;ctx.beginPath();
    for(let i=0;i<=160;i++){let a=i*tau/160,f=1+.009*Math.sin(a*9+index)+.007*Math.cos(a*15-index);
      let x=450+Math.cos(a)*rx*f,y=265+Math.sin(a)*ry*f;
      if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}
    ctx.closePath();ctx.fill();
  }
  coast(408,219,'#8ac8b5');coast(399,212,'#b9dfc3');coast(390,206,'#efead0');
  coast(386,203,'#d6b382');coast(378,198,'#e6c794');coast(367,193,'#f0d8aa');
  // Dappled sand, a few grassy hillocks, and traces of the last high tide.
  for(let i=0;i<920;i++){let a=rand()*tau,r=Math.sqrt(rand());let x=450+Math.cos(a)*355*r,y=265+Math.sin(a)*186*r;oval(x,y,1+rand()*2.5,.4+rand()*.8,i%3?'#a8906833':'#fcf1cd80')}
  for(let j=0;j<4;j++){
    let angle=[3.74,4.49,5.28,2.75][j]+Math.sin(index+j)*.12;
    let x=450+Math.cos(angle)*260,y=265+Math.sin(angle)*149;
    oval(x,y,35+j*4,13,green,.07);put(x-8,y,1.15,grass);put(x+15,y-1,.74,grass);
    if(j===1)put(x,y-6,.68,tree);else put(x+17,y,1,stoneArt);
  }
  // Sunk posts and sawn boards are aligned with the landing point.
  path('M433 432 L468 432 L472 514 L429 514 Z','#81674d');
  for(let j=0;j<11;j++){let y=432+j*7.15,w=34+j*.55;ctx.fillStyle=j%3?'#ce9c6a':'#dfae77';ctx.fillRect(450-w/2,y,w,5.9);
    path('M'+(438+rand()*5)+' '+(y+3)+' q8 1 16 0',null,'#a57954',.8);}
  for(let y of [439,477,507])for(let x of [432,468]){ctx.fillStyle='#805d46';ctx.fillRect(x-2,y-5,4,11);oval(x,y-5,3.1,1.8,'#ebc591')}
  const tokens=Array.isArray(spots)?spots:[];
  const backgrounds=[['bush','hut'],['lantern','tree'],['bush','chime'],['tree','stone'],['gate','boat'],['gate','pool'],['mark','stone'],['tree','chart']][index%8];
  [[300,132,.77],[603,145,.72]].forEach(([x,y,s],j)=>{if(!tokens.some(p=>Math.hypot(p.x-x,p.y-y)<55))put(x,y,s,()=>landmark(backgrounds[j]))});
  tokens.slice().sort((a,b)=>a.y-b.y).forEach(item=>put(item.x,item.y,1,()=>landmark(item.icon)));
  ctx.restore();
}

function paintWalker(ctx,x,y,heading,phase,moving){
  const c=Math.cos(heading),s=Math.sin(heading),swing=moving?Math.sin(phase):0;
  function oval(x,y,w,h,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill()}
  function line(x1,y1,x2,y2,color,width){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
  ctx.save();ctx.translate(x,y);ctx.lineCap='round';oval(0,1,11,4,'#53635244');ctx.translate(0,-Math.abs(swing)*1.5);
  for(let sign of [-1,1]){
    let ankleX=sign*3.6+c*swing*sign*5,ankleY=-2+s*swing*sign*4;
    line(sign*3,-12,ankleX,ankleY,'#465857',4.8);line(ankleX-1,ankleY,ankleX+1.8,ankleY+.4,'#664837',4);
  }
  oval(0,-17,8,9,'#df9b43');oval(-1,-18.5,6.7,7.6,'#f5bd57');
  for(let sign of [-1,1]){
    let xx=sign*8-c*swing*sign*4, yy=-13-s*swing*sign*3;
    line(sign*5,-21,xx,yy,'#e7a64d',4.8);line(xx,yy,xx+.6,yy+2.7,'#e6a97d',3.6);
  }
  line(-4,-23,4,-22,'#bf5b43',3);line(-3,-22,-7-c*2,-18,'#c15b43',3);
  oval(0,-30,8,8.5,'#eeb881');oval(-6,-29,2.2,2.2,'#df9d71');oval(6,-29,2.2,2.2,'#df9d71');
  oval(-.5,-35.5,8.3,5.6,'#383233');line(-5,-36.6,0,-38.5,'#665448',1);
  if(s>-.6){oval(c*2.5-2.2,-30.4,1,1.1,'#372f30');oval(c*2.5+2.4,-30.4,.9,1.1,'#372f30');line(c*2.6,-27.4,c*2.6+1.1,-27.4,'#ab7054',.8)}
  else oval(0,-33,7.8,6,'#393334');
  ctx.restore();
}


function paintGrandmother(ctx,x,y,time){
  function oval(x,y,w,h,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill()}
  ctx.save();ctx.translate(x,y);
  oval(0,2,18,5,"#475c463f");
  ctx.fillStyle="#816346";ctx.fillRect(-15,-17,29,6);ctx.fillRect(-14,-12,4,14);ctx.fillRect(10,-12,4,14);
  ctx.fillStyle="#526e65";ctx.beginPath();ctx.moveTo(-9,-26);ctx.quadraticCurveTo(0,-33,9,-26);ctx.lineTo(12,-7);ctx.lineTo(-12,-7);ctx.fill();
  oval(-5,-3,4,2,"#644d3e");oval(5,-3,4,2,"#644d3e");
  oval(0,-36,8,9,"#dca980");oval(0,-42,9,5,"#d7d7bf");oval(-8,-45,4,4,"#eaead5");
  ctx.strokeStyle="#765c49";ctx.lineWidth=1;
  for(const x of [-3.5,3.5]){ctx.beginPath();ctx.arc(x,-36,3,0,Math.PI*2);ctx.stroke()}
  ctx.beginPath();ctx.moveTo(-.5,-36);ctx.lineTo(.5,-36);ctx.stroke();
  oval(-4,-17+Math.sin(time*1.6)*.5,3,2,"#dca980");
  oval(4,-17,3,2,"#dca980");
  ctx.fillStyle="#c09a66";ctx.fillRect(22,-13,22,3);ctx.fillRect(25,-10,3,12);ctx.fillRect(40,-10,3,12);
  for(let i=0;i<3;i++){oval(26+i*7,-14,3,1.5,"#ebd3a7");oval(26+i*7,-15,2,1,"#f9ebce")}
  ctx.restore();
}

