// Isolated controls and styles for the prologue broadcast. Media is fetched on entering the corridor.
function createRulesPlayer(){
'use strict';
const host=document.createElement('div');
host.id='rulesPlayer';host.hidden=true;
const view=host.attachShadow({mode:'open'});
view.innerHTML="<style>\n*{box-sizing:border-box}:host{position:fixed;inset:0;z-index:20;display:block;background:#070605;color:#d9cebb;margin:0;overflow:hidden;font:14px \"Songti SC\",serif;user-select:none}\nmain{background:#070605;width:100%;height:100vh;height:100dvh;display:flex;align-items:center;justify-content:center;flex-direction:column;--bar:58px}\n#stage{position:relative;width:min(100%,calc((100dvh - var(--bar))*1.77683));margin:auto;aspect-ratio:1672/941}\ncanvas{display:block;width:100%;height:100%;cursor:pointer}\nbutton{background:none;border:0;color:inherit;cursor:pointer;font:inherit;white-space:nowrap;letter-spacing:.12em;display:inline-flex;align-items:center;justify-content:center;padding:8px;touch-action:manipulation}\nbutton:hover{color:#fff5dd}button:focus-visible,input:focus-visible{outline:1px solid #d29469;outline-offset:3px}\n#start{position:absolute;left:46.3%;top:57.7%;height:7%;width:16%;transform:translate(-50%,-50%);color:#e8ddc9;background:#15121277;border:1px solid #bfb29990;letter-spacing:.22em;font-family:\"Songti SC\",serif;font-weight:700;font-size:min(1.6vw,2.8vh);transition:background .2s}\n#start:hover{background:#95382f73;border-color:#e6c9a4}\nnav{display:flex;width:min(100%,1400px);gap:clamp(5px,1.2vw,22px);padding:0 2.25%;height:var(--bar);align-items:center;flex:none}\nnav svg{height:19px;width:19px;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;fill:none}\ntime{font:13px \"Courier New\",monospace;color:#bfb6a3;font-variant-numeric:tabular-nums;white-space:nowrap}\n#slider{flex:1;min-width:30px;display:flex;align-items:center;height:32px;position:relative}\ninput{height:28px;margin:0;width:100%;appearance:none;cursor:pointer;background:none;position:relative;z-index:1}\ninput::-webkit-slider-runnable-track{height:3px;background:linear-gradient(to right,#b05344 var(--pct,0%),#38322e var(--pct,0%))}\ninput::-webkit-slider-thumb{appearance:none;width:11px;height:11px;margin-top:-4px;border-radius:50%;background:#e8d4b9}\ninput::-moz-range-thumb{width:10px;height:10px;border-radius:100%;border:0;background:#e8d4b9}input::-moz-range-track{background:#463e37;height:3px}\n#slider i{position:absolute;top:14px;height:4px;width:1px;background:#bba489;z-index:2;pointer-events:none}\n#tip{position:absolute;bottom:34px;font:13px \"PingFang SC\",sans-serif;transform:translateX(-50%);padding:6px 10px;background:#1a1614;white-space:nowrap;z-index:5}\n[hidden]{display:none!important}#message{position:absolute;bottom:4%;left:50%;transform:translateX(-50%);font:14px system-ui;color:#eedfcb;text-align:center}\n@media(max-width:650px),(max-height:480px){main{--bar:40px}nav{gap:2px}time{font-size:11px}button{padding:6px 5px}nav svg{width:16px;height:16px}#start{width:20%;height:9%;font-size:min(2.1vw,3.7vh)}}\n\n:host([hidden]){display:none}\n#skip{font:14px system-ui;letter-spacing:1px;padding-inline:12px;border-left:1px solid #695d4e}\n#message{pointer-events:none}\n@media(max-width:540px){#skip{padding:4px 5px;font-size:12px}#again{display:none}nav{padding:0 1%}}\n</style><main id=\"player\">\n<div id=\"stage\"><canvas width=\"1672\" height=\"941\" id=\"film\" aria-label=\"《单人牢房》规则动画。点击暂停或继续。\"></canvas><button hidden id=\"start\">▶　播放录像</button><div id=\"message\">正在装入录像带…</div></div>\n<nav aria-label=\"播放控制\">\n<button id=\"play\" title=\"播放 / 暂停（空格）\" aria-label=\"播放\"><svg viewBox=\"0 0 24 24\"><path id=\"playIcon\" d=\"M6 3L21 12L6 21Z\" fill=\"currentColor\"/></svg></button>\n<button id=\"again\" title=\"从头播放\" aria-label=\"从头播放\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 10a9 9 0 1 1 2 8M3 4v6h6\"/></svg></button>\n<time id=\"now\">00:00</time><div id=\"slider\"><input id=\"seek\" type=\"range\" aria-label=\"播放进度\" min=\"0\" max=\"130\" step=\".01\" value=\"0\"><span id=\"tip\" hidden></span></div><time>02:10</time>\n<button id=\"mute\" title=\"静音 / 取消静音\" aria-label=\"静音\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 9H7L12 4V20L7 15H3Z\"/><path id=\"waves\" d=\"M16 8Q20 12 16 16M19 5Q26 12 19 19\"/></svg></button>\n<button id=\"full\" title=\"全屏\" aria-label=\"全屏\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15\"/></svg></button><button id=\"skip\" title=\"跳过录像，继续剧情\">跳过 ▸</button></nav>\n<audio id=\"tape\" preload=\"auto\" src=\"rules/broadcast.m4a\"></audio></main>\n";
document.body.append(host);
let visible=false,done,failed=false;

'use strict';
const $=id=>view.getElementById(id), audio=$('tape'), film=$('film'),out=film.getContext('2d',{alpha:false}), lines=[[6.5, "欢迎来到单人牢房。"], [9.1, "游戏难度，红桃 J。"], [12.36, "本场游戏初始玩家十五人。"], [15.1, "每六十分钟为一轮。"], [18.4, "每轮开始时，你的颈环背面，"], [21.6, "将随机显示一种花色。"], [25, "你看不到自己的花色。"], [27.76, "请向其他玩家询问。"], [31, "请在本轮结束前，独自进入任意一间牢房。"], [36, "说出你自己的花色。"], [39, "回答正确，进入下一轮。"], [42.4, "回答错误，或超时未答，立即淘汰。"], [47.6, "新一轮开始，花色重新分配。"], [51.04, "轮次不限，且轮次间没有休息时间。"], [55, "请注意。"], [56.6, "你们十五人中，藏着一名叛徒。"], [59.9, "代号，红桃 J。"], [62.35, "他的目标，是让其余十四人全部出局。"], [66.5, "红桃 J 是身份。"], [68.6, "颈环上出现红桃，不代表你就是红桃 J。"], [73.55, "假如你的花色是梅花，"], [76.05, "对方却告诉你，红桃。"], [78.72, "如果你照着回答，被淘汰的就是你。"], [82.8, "请记住，任何人都可以说谎。"], [86.1, "自第二轮起，"], [88.15, "每轮开始时，系统将公布一条关于红桃 J 的提示。"], [96.5, "红桃 J 被淘汰，其余存活玩家全部通关。"], [102.1, "若只剩红桃 J 一人，则红桃 J 获胜。"], [107.6, "请谨慎选择你所信任的人。"], [111.8, "祝您游戏愉快。"], [31.15, "不可通过任何反光物观察自己的花色。"], [35.42, "否则视为犯规。"], [37.63, "犯规者，就地处决。"]];
const surf=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const face=surf(1000,750),ink=face.getContext('2d'),grain=surf(480,360),gn=grain.getContext('2d'),bloom=surf(218,164),bc=bloom.getContext('2d'),noisePixels=gn.createImageData(480,360),bits=new Uint32Array(noisePixels.data.buffer);
const W='#ede2cc',R='#f45f4e',A='#c5b9a2',M='#998e7e',K='#0e0e0d',S='"Songti SC","STSong","SimSun","Noto Serif CJK SC",serif',T='"Courier New",monospace',D='"Times New Roman",serif',H='"PingFang SC","Microsoft YaHei",sans-serif';
let t=0,c=ink,ready=false,cover=true,dragging=false,was=false,raf=0,frameNumber=-1;
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x)),ramp=(a,b)=>smooth((t-a)/(b-a)),pad=x=>String(x).padStart(2,'0'),clock=x=>pad(Math.floor(x/60))+':'+pad(Math.floor(x%60));
function fade(v,fn){if(v<=0)return;c.save();c.globalAlpha*=clamp(v);fn();c.restore()}
function fill(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function grad(x,y,X,Y,a,b){let g=c.createLinearGradient(x,y,X,Y);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function light(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');fill(x-r,y-r,r*2,r*2,g)}
function type(s,x,y,size,col=W,font=S,bold=700,max=920,align='center'){
 c.font=bold+' '+size+'px '+font;c.textBaseline='middle';c.textAlign=align;c.fillStyle=col;c.fillText(s,x,y,max)}
function mono(s,x,y,size=22,col=A,align='center'){type(s,x,y,size,col,T,600,880,align)}
function symbol(s,x,y,k,col=W){type(s,x,y,k,col,'"Times New Roman","Apple Symbols",serif',400)}
function rule(x,X,y,opacity=.6){fade(opacity,()=>{let g=c.createLinearGradient(x,y,X,y);g.addColorStop(0,'transparent');g.addColorStop(.16,A);g.addColorStop(.84,A);g.addColorStop(1,'transparent');fill(x,y,X-x,1.7,g);fill(x+20,y+4,X-x-40,.8,g)})}
function chapter(num,title,en){
 mono(num,119,101,27,R);type(title,166,100,37,W,S,700,435,'left');mono(en,894,102,21,A,'right');rule(76,924,139)}
const insertedAt=30.86,extra=10,afterInsert=insertedAt+extra;
let tapeTime=0;
function seeded(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
function brush(ax,ay,bx,by,phase,seed){
 if(phase<=0)return;
 let rng=seeded(seed),dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy);
 c.save();c.translate(ax,ay);c.rotate(Math.atan2(dy,dx));
 c.beginPath();c.rect(-12,-32,phase*(d+25),64);c.clip();
 for(let i=0;i<72;i++){
   let v=rng()*25-12.5,start=rng()*19,end=d-rng()*22;
   c.strokeStyle=i%4===0?'#f34d3bbf':'#c42a1fc9';c.lineWidth=.6+2*rng();
   c.beginPath();c.moveTo(start,v);c.bezierCurveTo(d*.25,v*1.03+3,d*.74,v*1.11-6,end,v*.86-3);c.stroke()
 }
 for(let i=0;i<110;i++)fill(d*rng(),(rng()-.5)*39,rng()*4+1,rng()*2,'#db372bcb');
 c.restore()}
function mirrorRule(){
 const u=t-insertedAt,show=smooth(u/.34),slash1=ramp(34.42,34.61),slash2=ramp(34.71,34.93),verdict=ramp(35.23,35.44);
 chapter('02','禁止借反光物查看','REFLECTION');
 let cut=ramp(39.47,39.57);
 fade(show*(1-cut),()=>{
 c.save();c.translate(513,367);let h=395+12*ramp(31.13,34.4);
 let m=sprites[10][0],scale=h/m.height;
 c.scale(scale,scale);c.translate(-m.width*.5,-m.height*.5);c.drawImage(m,0,0);
 c.save();c.beginPath();c.ellipse(1299,341,222,256,0,0,Math.PI*2);c.clip();
 let sweep=ramp(31.39,32.77),shine=797+1038*sweep;
 let g=c.createLinearGradient(shine-105,120,shine+123,262);g.addColorStop(0,'#e8f4ff00');g.addColorStop(.42,'#faffff0a');g.addColorStop(.57,'#faffff65');g.addColorStop(.63,'#faffff22');g.addColorStop(1,'#e8f4ff00');
 fill(1020,0,580,724,g);c.restore();
 let d=ramp(32.12,32.66)*(1-ramp(34.24,34.52));
 fade(d,()=>{light(1303,438,111,'#fff0b557');c.beginPath();c.arc(1303,438,52+9*Math.sin(t*6),0,2*Math.PI);c.lineWidth=3;c.strokeStyle=W;c.stroke()});
 brush(1051,66,1553,632,slash1,5777);brush(1547,65,1038,632,slash2,3339);
 c.restore();
 fade(verdict,()=>{
   c.save();c.translate(389,407);c.rotate(-.138);let s=1+.38*(1-verdict);c.scale(s,s);
   fill(-123,-53,246,106,'#170806ee');c.strokeStyle='#d84435';c.lineWidth=5;c.strokeRect(-120,-51,240,102);c.lineWidth=1.3;c.strokeRect(-112,-43,224,86);
   type('犯 规',0,2,61,'#ef5545',S,900);let rng=seeded(88);for(let j=0;j<1000;j++)fill(rng()*240-120,rng()*105-53,rng()*5,1.15,'#1d0d0995');c.restore()})
 });
 rule(103,897,594,.45);
 let k=t<35.42?30:t<37.63?31:32;
 let [a,s]=lines[k],b=k===32?39.71:lines[k+1][0];
 fade(ramp(a-.08,a+.11)*(1-ramp(b-.18,b)),()=>type(s,500,646,40,'#f5efdf',H,550,822));
 if(cut>0){fill(0,0,1000,750,'rgba(0,0,0,'+cut+')');
 if(t<39.89){light(500,375,250,'#c7c8cd42');let w=908*(1-ramp(39.54,39.9));fill(500-w/2,374,w,2,'#cccac1')}
 }
}
function spatter(x,y,delta){
 if(delta<=0)return;
 let rng=seeded(8163);c.save();c.beginPath();c.rect(x-154,157,368,313);c.clip();c.translate(x,y);
 function mark(px,py,r,rotation,color,aspect){
   let co=Math.cos(rotation),si=Math.sin(rotation);
   c.beginPath();for(let i=0;i<17;i++){
    let angle=i*2*Math.PI/17,rad=(.74+.59*rng())*r,dx=Math.cos(angle)*rad*aspect,dy=Math.sin(angle)*rad;
    c.lineTo(px+dx*co-dy*si,py+dx*si+dy*co)
   }c.closePath();c.fillStyle=color;c.fill()
 }
 for(let i=0;i<470;i++){
  let a=i%4===0?rng()*6.28:-.61+(rng()-.5)*1.33;
  let r=rng()**2*224;smooth(delta);
  let u=1-(1-clamp(delta/(.06+r*.00093)))**3;
  let px=Math.cos(a)*r*u,py=Math.sin(a)*r*u+u*u*8;
  let width=1+Math.pow(rng(),4)*9*(1-r/258),aspect=1+Math.pow(rng(),2)*(r>40?2.4:1.4);
  let color=['#88130eeb','#bd2119ed','#d02c1ee6','#650c0ce6','#a4100ce8'][i%5];
  mark(px,py,width*clamp(delta*26),a,color,aspect);
  if(i%37===0&&r<93){let dy=(15+56*rng())*smooth((delta-.21)/1.36);fill(px,py,2.7,dy,color);mark(px+1,py+dy,2.2,Math.PI/2,color,1.65)}
 }
 c.restore()}


function cap(){
 let i=lines.findLastIndex((q,j)=>j<30&&q[0]<=t);
 if(i<0)return;
 let [a,s]=lines[i],b=i===29?114.33:lines[i+1][0];
 if(i===25){if(t<90.48){s='每轮开始时，系统将公布一条';b=90.48}else{a=90.48;s='关于红桃 J 的提示。';b=93.7}}
 if(i===19){if(t<70.42){s='颈环上出现红桃，';b=70.42}else{a=70.42;s='不代表你就是红桃 J。'}}
 if(i===22){if(t<80.15){s='如果你照着回答，';b=80.15}else{a=80.15;s='被淘汰的就是你。'}}
 if(i===8){if(t<32.94){s='请在本轮结束前，';b=32.94}else{a=32.94;s='独自进入任意一间牢房。'}}
 if(i===26){if(t<98.46){s='红桃 J 被淘汰，';b=98.46}else{a=98.46;s='其余存活玩家全部通关。'}}
 if(i===27){if(t<104.18){s='若只剩红桃 J 一人，';b=104.18}else{a=104.18;s='则红桃 J 获胜。'}}
 fade(ramp(a-.04,a+.1)*(1-ramp(b-.22,b-.02)),()=>{type(s,500,646,40,'#f5efdf',H,550,822)})}
function extract(img,x,y,w,h,col){
 const m=surf(w,h),p=m.getContext('2d',{willReadFrequently:true});p.drawImage(img,x,y,w,h,0,0,w,h);
 const d=p.getImageData(0,0,w,h),rgb=col.match(/[0-9a-f]{2}/gi).map(v=>parseInt(v,16));
 for(let j=0;j<d.data.length;j+=4){
 const a=clamp((d.data[j+1]-9)/217);d.data[j]=rgb[0];d.data[j+1]=rgb[1];d.data[j+2]=rgb[2];d.data[j+3]=255*a}
 p.putImageData(d,0,0);return m}
let sprites=[];
function art(i,x,y,h,alpha=1,col=0,flip=false){
 let m=sprites[i][col],w=h*m.width/m.height;
 fade(alpha,()=>{c.translate(x,y);if(flip)c.scale(-1,1);c.drawImage(m,-w/2,-h/2,w,h)})}
function players(y,h,marked=[],reveal=1,disappear=0){
 for(let j=0;j<15;j++){
 let x=108+j*56,hit=marked.includes(j),v=(1-clamp(disappear*2-j*.068))*clamp(16*reveal-j);
 if(v<.01)continue;
 let k=[0,2,1,0,1,0,2,0,1,2,0,1,0,2,1][j],s=h;
 art(k,x,y+(h-s)/2,s,v*(hit?1:marked.length?.54:.9),hit?1:0,j>7);
 if(hit)light(x,y-30,68,'#a3342229')}}
function bigSuit(s,x,y,r){symbol(s,x,y,r,'♥♦'.includes(s)?R:W)}
function speech(lie){
 let a=lie?73.45:25,q=ramp(a+.32,a+2.25),p=ramp(a+2.45,a+3.14);
 chapter(lie?'06':'02',lie?'信息真伪':'询问花色',lie?'TESTIMONY':'BLIND SPOT');
 if(lie&&t>=78.68){
 let fail=ramp(80.5,81.14);
 art(6,500,332,310,1-fail);art(6,500,332,310,fail,1);spatter(484,305,t-81.14);
 fade(1-fail,()=>type('「红桃」',500,541,50,R));
 fade(fail,()=>type('淘 汰',500,541,48,R));
 if(t>82.62){let a=ramp(82.62,83.14);fade(a,()=>{fill(0,150,1000,432,'#040505');players(366,201)})}
 return}
 art(3,296,401,359);bigSuit('♣',303,401,23);
 let detail=ramp(a+.23,a+1.06);
 fade(detail,()=>{
 c.beginPath();c.moveTo(322,401);c.lineTo(425,401);c.strokeStyle='#dfd2b9';c.lineWidth=1.35;c.setLineDash([4,4]);c.stroke();c.setLineDash([]);
 c.beginPath();c.arc(479,401,52,0,Math.PI*2);c.fillStyle='#080908';c.fill();c.clip();
 let lens=sprites[8][0];c.drawImage(lens,178,114,162,162,420,342,118,118);
 bigSuit('♣',479,400,72);});

 fade(q,()=>{art(5,763-36*q,407,348);});
 fade(p,()=>{type(lie?'「红桃」':'「梅花」',513,224,51,lie?R:W);
  for(let j=0;j<3;j++){c.beginPath();c.arc(624,374,31+j*11,Math.PI*.85,Math.PI*1.15);c.strokeStyle=lie?'#c15a49':'#c5b9a2';c.lineWidth=1.75;c.stroke()}});
 fade(.75,()=>{fill(90,521,820,65,grad(0,521,0,586,'#0000','#050505'))})
}

function card(x,y,h,alpha=1){
 art(9,x,y,h,alpha);fade(alpha,()=>{type('J',x,y-h*.011,h*.127,'#94281d',D,700)})}
function collar(x,y,h,s){
 art(8,x,y,h);bigSuit(s,x,y+h*.206,h*.39)}
function title(){
 const p=cover?1:ramp(6.06,6.67),q=cover?1:ramp(8.78,9.43);
 fade(p,()=>{card(500,cover?188:217,cover?169:219,1);
 type('单 人 牢 房',500,cover?345:421,cover?87:95,W,S,800);
 mono('J A C K   O F   H E A R T S',500,cover?422:505,23,A);
 if(cover){rule(230,770,465);mono('V H S     •     0 1     /     S P',500,640,18,M)}
 else {fade(1-q,()=>type('欢迎来到单人牢房。',500,636,38,W,H,550));fade(q,()=>{type('游戏难度　红桃 J',500,636,39,W,S,700)})}})}
function roll(){
 let p=ramp(12.35,14.3),v=ramp(14.83,15.6);
 chapter('01','游戏人数','PARTICIPANTS');
 players(305,214,[],p);
 fade(p*(1-smooth(v*2)),()=>{type('十 五 人',500,515,58)});
 fade(smooth(v*2-1),()=>{mono(t<15.65?'01:00:00':('00:59:'+pad(59-Math.floor(t-15.65))),500,517,87,W)})}
function suits(){
 chapter('02','颈环背面','CARD SUIT');
 let a=ramp(19.67,21.42),s='♠♥♦♣'[Math.max(0,Math.min(3,Math.floor((t-21.58)/.5)))];
 fade(1-a,()=>{art(3,500,370,399);light(508,372,47,'#ffb7886b')});
 fade(a,()=>{collar(500,331,224,t>=21.56?s:'');[...'♠♥♣♦'].forEach((v,i)=>{fade(s===v?1:.47,()=>{bigSuit(v,276+i*150,529,61);type(['黑桃','红桃','梅花','方块'][i],276+i*150,571,22,A)})})})}
function cell(){
 chapter('03','单独作答','ONE PER CELL');
 let shut=ramp(34.36,34.63),answer=ramp(35.91,36.36);
 for(let i=-1;i<=1;i++){
 let x=500+i*272;if(i===0){
 art(7,x,372,385,1-shut);art(0,x+51,396,243,.96*ramp(32.09,32.68)*(1-shut));art(6,x,356,353,shut*(1-answer*.78));
 }else art(6,x,356,353,.34-answer*.2)}
 fade(answer,()=>{type('「梅花」',500,362,72);mono('00:00:0'+Math.max(0,3-Math.floor(t-35.9)),500,551,26)})}
function result(){
 chapter('03','作答结果','VERIFICATION');
 let bad=ramp(42.28,42.88),fail=ramp(45.37,45.9),ok=ramp(39.85,40.67);
 for(let i=0;i<=1;i++){let x=i?686:314;
 fade(i?.22+bad*.78:1-bad*.39,()=>{
 art(i?6:7,x,330,285,i?1-fail:.97);
 if(i){art(6,x,330,285,fail,1);spatter(x-16,310,t-45.94)}
 type(i?'♣   「红桃」':'♣   「梅花」',x,507,37);
 fade(i?fail:ok,()=>type(i?'淘 汰':'通 过',x,563,39,i?R:W))})}}
function repeat(){
 chapter('04','循环验证','NEXT ROUND');
 let n=Math.min(24,2+Math.floor((t-47.6)**2*.63));
 mono('ROUND  '+pad(n),500,226,49);
 for(let j=-2;j<=2;j++){
 let x=500+j*162;art([2,1,0,1,2][j+2],x,416,204,.88,0,j>0);
 bigSuit('♥♣♦♠'[(n+j+4)%4],x,560,51)}
}
function hidden(){
 if(t<56.43){type('请 注 意',500,364,75,R);return}
 chapter('05','隐藏身份','JACK OF HEARTS');
 if(t<66.31){
 let s=ramp(59.67,60.21);
 players(379,209,t<59.69?[Math.floor(t*8)%15]:[],1,ramp(62.25,65.72));
 fade(s,()=>{fill(0,151,1000,439,'#030303b4');card(500,355,319);light(500,364,219,'#9a1e161a');type('红 桃 J',500,554,35,R)});
 }else{
 let p=ramp(67.97,68.7),x=500-202*p;
 card(x,330,286);type('身份　红桃 J',x,532,37);
 fade(p,()=>{collar(694,345,178,'♥');type('花色　红桃',694,532,37);type('≠',500,345,76,R,D)});
 }}
function hints(){
 let second=t>=91.42,a=second?91.42:85.95;
 chapter('07','每轮提示','HINT');
 let p=ramp(a+.52,a+1.73);
 mono(second?'ROUND 03   /   HINT 02':'ROUND 02   /   HINT 01',500,217,26,A);
 type(second?'「曾与其他玩家双人合作」':'「曾参加过舞台演出」',500,299,50,W);
 let group=second?[1,3,6,8,12]:[0,1,4,5,6,8,11,12,14];
 players(466,191,group.filter(j=>j<=p*15&&p>0));
 if(t>93.76)fade(ramp(93.76,94.2),()=>type('第 三 轮',500,646,32,A));
 type('示例',875,216,22,M)}
function win(){
 chapter('08','通关条件','END OF GAME');
 let only=t>=102.05,p=only?ramp(102.13,104.13):ramp(96.83,98.44);
 for(let i=0;i<14;i++){
 let j=i%7,x=i<7?113+43*j:887-j*43;
 art([0,1,2][i%3],x,349,148,only?1-clamp(p*2-(j/7)):1,0,i>=7)}
 if(!only)art(7,500,356,280,p);
 card(500,342,only?249+p*32:235,only?1:1-p);
 fade(p,()=>mono(only?'J A C K   W I N S':'G A M E   C L E A R',500,541,31,only?R:W))}
function end(){
 if(t<111.74){card(500,280,251,.17);fade(ramp(107.4,108.03),()=>type('请谨慎选择',500,329,64));fade(ramp(108.55,109.27),()=>type('你所信任的人。',500,435,64))}
 else {fade(ramp(111.74,112.09),()=>{type('游戏开始',500,345,82);mono('G A M E    S T A R T',500,443,25,R);cap()})}}
const times=[6.06,12.23,18.2,24.83,30.86,38.84,47.38,54.8,73.36,85.96,96.3,107.28];
const screens=[title,roll,suits,()=>speech(false),cell,result,repeat,hidden,()=>speech(true),hints,win,end];
function renderInk(){
 c=ink;fill(0,0,1000,750,'#020303');let i=cover?0:Math.max(0,times.findLastIndex(n=>n<=t));
 light(500,362,581,'#31362b58');
 c.save();let v=cover||(tapeTime>=insertedAt&&tapeTime<afterInsert)?1:ramp(times[i],times[i]+.235);
 c.translate(500,375);c.scale(1+.012*(1-v),1+.012*(1-v));c.translate(-500,-375);
 if(tapeTime>=insertedAt&&tapeTime<afterInsert){c.restore();mirrorRule();bc.drawImage(face,0,0,218,164);c=out;return}
 fade(v,()=>screens[i]());c.restore();
 if(i>0&&i<11){rule(103,897,594,.45);cap()}
 bc.drawImage(face,0,0,218,164);c=out}

const glass=new Path2D('M 388 121 C 457 63 1048 60 1156 117 Q1196 134 1206 208 C 1226 326 1224 544 1199 647 Q1191 700 1144 713 C 1010 752 508 752 398 711 Q364 700 354 640 C 328 480 331 307 354 201 Q360 148 388 121 Z');
const tube=surf(1000,750),tx=tube.getContext('2d');
function noise(){
 let z=(t*34022|0)+139;
 for(let i=0;i<bits.length;i++){z^=z<<13;z^=z>>>17;z^=z<<5;let v=z&255;bits[i]=0xff000000|v*65793}
 gn.putImageData(noisePixels,0,0)}
function crt(){
 let active=cover||t>=6.05,burst=!cover&&((t>=3.19&&t<3.44)||(t>=4.16&&t<4.99)||(t>=5.48&&t<6.08));
 let crackle=!cover&&((tapeTime>=insertedAt&&tapeTime<afterInsert)?[30.92,35.18,39.54,40.78]:[6.13,12.17,24.75,34.67,45.86,54.78,59.91,81.13,85.87,91.44,106.94,114.43]).some(n=>Math.abs(n-t)<.088);
 let zoom=cover?.31:ramp(4.63,9.6)-.24*ramp(111.53,114.79);
 let z=1+.345*zoom;
 c.save();c.translate(836+62*zoom,470.5+60*zoom);c.scale(z,z);c.translate(-836,-470.5);c.drawImage(room,0,0,1672,941);
 light(1392,716,34,'#ff281929');if(!active&&!burst){c.restore();return}
 if(active)renderInk();noise();c=tx;fill(0,0,1000,750,'#000');
 if(active){
 let drift=Math.sin(t*7)*.32,roll=crackle?8*Math.sin(42*t):0;
 c.drawImage(face,0,drift+roll);c.globalCompositeOperation='screen';fade(.165,()=>c.drawImage(bloom,-2,-2,1004,754));fade(.056,()=>c.drawImage(face,3.4,0));c.globalCompositeOperation='source-over';
 if(crackle){for(let i=0;i<10;i++){let y=Math.floor(Math.abs(Math.cos(t*35+i*79))*692);c.drawImage(face,0,y,1000,5+i,Math.sin(i*32+t*14)*21,y,1000,5+i)}}
 }
 fade(burst?.75:crackle?.208:.056,()=>c.drawImage(grain,0,0,1000,750));
 let y=(t*61)%1060-300;fill(0,y,1000,159,grad(0,y,0,y+159,'#b9dbcb00','#b9dbcb0b'));
 for(let j=0;j<750;j+=3)fill(0,j,1000,1,'#00000032');
 const g=c.createRadialGradient(491,376,218,491,376,541);g.addColorStop(0,'#0000');g.addColorStop(.78,'#0003');g.addColorStop(1,'#000c');fill(0,0,1000,750,g);
 c=out;c.save();c.clip(glass);c.globalCompositeOperation='screen';
 let sweep=!cover&&t<3.44?.045:!cover&&t>=114.35?1-ramp(114.35,114.68):1;
 fade(.936+.012*Math.sin(51*t),()=>c.drawImage(tube,334,414-335*sweep,884,670*sweep));
 if(sweep<1){light(776,414,143,'#c7b8ad40');fill(425,412,700,3,'#b4cbc994')}
 c.restore();light(778,416,664,burst?'#d3e1db29':'#c6d4cd09');c.restore()}
function exterior(){
 if(t<3.1){
 let s=1690+126*ramp(0,3.1);
 c.drawImage(neck,836-s*.503,424-s*.68,s,s);
 let lamp=ramp(1.69,2.07);
 fade(1-lamp,()=>{let g=c.createRadialGradient(836,424,27,836,424,67);g.addColorStop(0,'#0c0b0b');g.addColorStop(1,'#0c0b0b00');fill(753,341,166,166,g)});
 light(836,424,174,'rgba(255,34,12,'+lamp*.31+')');
 fill(0,495,1672,446,grad(0,495,0,941,'#0000','#030203ee'));
 type('王 橹 杰',836,720,33,'#cebaa2');type('等会儿，有个东西亮了。',836,802,52);
 }else{
 let p=ramp(114.92,115.45),w=1672+60*ramp(115,120);
 fade(p,()=>{c.drawImage(hall,(1672-w)/2,(941-w/1.7768)/2,w,w/1.7768);
 fill(0,456,1672,485,grad(0,456,0,941,'#0000','#050304ef'));type('第一轮　／　距离首次验证',836,697,34,W);mono('00:59:'+pad(Math.max(55,59-Math.max(0,Math.floor(t-115.25)))),836,797,92,'#f08570')})}}
function draw(){
 if(!ready)return;c=out;fill(0,0,1672,941,'#040303');
 tapeTime=t;
 if(tapeTime>=afterInsert)t-=extra;
 try{if(cover||(t>=3.1&&t<114.72))crt();else exterior()}finally{t=tapeTime}
 $('now').textContent=clock(t);$('seek').value=t;$('seek').style.setProperty('--pct',t/130*100+'%');
 $('start').hidden=!cover}
function sync(){let on=!audio.paused;
 $('playIcon').setAttribute('d',on?'M6 4H10V20H6ZM14 4H18V20H14Z':'M6 3L21 12L6 21Z');
 $('play').setAttribute('aria-label',on?'暂停':'播放')}
function animate(){
 let v=audio.currentTime,n=Math.floor(v*25);
 if(n!==frameNumber){frameNumber=n;t=v;draw()}
 if(!audio.paused)raf=requestAnimationFrame(animate)}
function play(){if(!ready||!visible)return;cover=false;if(audio.ended||t>=129.99){audio.currentTime=t=0}audio.play().catch(e=>{if(visible&&e.name!=='AbortError'){if(audio.error){unavailable()}else{$('start').hidden=false;$('message').textContent='轻触播放，继续观看'}}});$('message').textContent=''}
function toggle(){if(audio.paused)play();else audio.pause()}
function scrub(x){if(!ready)return;cover=false;t=Math.max(0,Math.min(x,130));audio.currentTime=t;draw()}
audio.onplay=()=>{sync();cancelAnimationFrame(raf);animate()};
audio.onpause=()=>{cancelAnimationFrame(raf);sync();if(!dragging){t=audio.currentTime;draw()}};
audio.onended=()=>finish(true);
$('start').onclick=play;$('play').onclick=film.onclick=toggle;
$('again').onclick=()=>{scrub(0);play()};
$('mute').onclick=()=>{audio.muted=!audio.muted;$('waves').setAttribute('d',audio.muted?'M16 9L22 15M16 15L22 9':'M16 8Q20 12 16 16M19 5Q26 12 19 19');$('mute').setAttribute('aria-label',audio.muted?'打开声音':'静音')};
$('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else if($('player').requestFullscreen)$('player').requestFullscreen();else $('player').webkitRequestFullscreen?.()};
const chapters=[[0,'颈环'],[3.1,'电视开机'],[6.1,'单人牢房'],[12.23,'游戏人数'],[18.2,'确认花色'],[24.83,'询问花色'],[30.86,'独自作答'],[38.84,'验证结果'],[47.38,'循环验证'],[54.8,'隐藏身份'],[73.36,'信息真伪'],[85.96,'每轮提示'],[96.3,'胜负条件'],[107.28,'游戏开始'],[114.96,'走廊']];
for(let cue of chapters){if(cue[0]>=insertedAt)cue[0]+=extra}chapters.splice(6,0,[insertedAt,'反光物禁令']);
for(let [a] of chapters.slice(1)){let i=document.createElement('i');i.style.left=a/130*100+'%';$('slider').append(i)}
let bar=$('seek');bar.onpointerdown=e=>{dragging=true;was=!audio.paused;audio.pause();bar.setPointerCapture(e.pointerId)};
bar.oninput=()=>scrub(+bar.value);
bar.onpointermove=e=>{let r=bar.getBoundingClientRect(),v=clamp((e.clientX-r.left)/r.width);$('tip').hidden=false;$('tip').style.left=clamp(v*.86+.07)*100+'%';$('tip').textContent=clock(v*130)+'　'+chapters.findLast(q=>q[0]<=v*130)[1]};
bar.onpointerleave=()=>$('tip').hidden=true;
bar.onlostpointercapture=()=>{if(!dragging)return;dragging=false;$('tip').hidden=true;if(was&&t<130)play()};
function keydown(e){e.stopPropagation();if(e.key==="Escape"){e.preventDefault();finish(false);return}if(e.altKey||e.ctrlKey||e.metaKey)return;if(e.code==='Space'){e.preventDefault();toggle()}else if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();scrub(t+(e.code==='ArrowLeft'?-5:5))}};
const [room,people,objects,hall,neck,mirror]=["rules/tv.webp", "rules/actors.webp", "rules/objects.webp", "rules/hall.webp", "rules/neck.webp", "rules/mirror.webp"].map(str=>{let i=new Image;i.src=str;return i});
Promise.all([room,people,objects,hall,neck,mirror].map(i=>new Promise((ok,err)=>{if(i.complete){i.naturalWidth?ok():err()}else{i.onload=ok;i.onerror=err}}))).then(()=>{
 const crops=[[people,188,10,162,450],[people,676,14,183,450],[people,1180,10,157,455],[people,10,500,500,515],[people,605,498,342,518],[people,1062,512,472,507],[objects,143,31,343,543],[objects,756,31,364,598],[objects,56,783,518,274],[objects,751,654,380,535]];
 sprites=crops.map(args=>[W,R].map(color=>extract(...args,color)));sprites.push([extract(mirror,0,0,mirror.width,mirror.height,W)]);
 $('message').textContent='';ready=true;if(visible)beginPlayback();
 
}).catch(e=>{unavailable();console.error(e)})

function unavailable(){
 failed=true;
 audio.pause();
 $('message').textContent='录像加载失败，可跳过并继续剧情。';
 $('start').hidden=true;
}
function beginPlayback(){
 if(failed){unavailable();return}
 cover=false;t=0;frameNumber=-1;
 audio.currentTime=0;draw();play();
}
function finish(completed){
 if(!visible)return;
 visible=false;
 document.removeEventListener('keydown',keydown,true);
 if(document.fullscreenElement===host)document.exitFullscreen().catch(()=>{});
 audio.pause();cancelAnimationFrame(raf);
 host.hidden=true;
 const next=done;done=null;
 next(completed,audio.muted);
}
$('skip').onclick=()=>finish(false);
audio.addEventListener('error',unavailable);
return {open(sound,callback){
 if(visible)return;
 visible=true;done=callback;host.hidden=false;
 document.addEventListener('keydown',keydown,true);
 if(sound===audio.muted)$('mute').click();
 $('play').focus({preventScroll:true});
 if(ready||failed)beginPlayback();
}};
}
