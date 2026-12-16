// First-round verification. The cell never renders the private roster feed.
function createVerificationPlayer(){
'use strict';
const host=document.createElement('div');
host.id='verificationPlayer';
host.hidden=true;
const view=host.attachShadow({mode:'open'});
view.innerHTML=`<style>
*{box-sizing:border-box}
:host{color-scheme:dark;--paper:#ede2cc;--dim:#ac9f8c;--rule:#443d34;--red:#cb6a53;--amber:#daba86}
:host{position:fixed;inset:0;z-index:10001;margin:0;background:#070605;color:var(--paper);font:14px "PingFang SC","Microsoft YaHei",sans-serif;-webkit-font-smoothing:antialiased}
main{height:100vh;height:100dvh;display:flex;flex-direction:column;overflow:hidden;background:#070605}
#stage{position:relative;min-height:0;min-width:0;flex:1;display:flex;justify-content:center;align-items:center;isolation:isolate}
canvas{position:absolute;inset:0;display:block;width:100%;height:100%;cursor:pointer;-webkit-tap-highlight-color:transparent}
#subtitle{position:absolute;bottom:1.6%;left:0;right:0;margin:0;text-align:center;pointer-events:none;letter-spacing:.12em;line-height:1.6;font-family:"Songti SC","STSong",serif;font-size:clamp(16px,min(2.55vh,2vw),27px);font-weight:600;text-shadow:0 1px 3px #000,0 2px 12px #000,1px 1px 16px #000}
#subtitle span{display:inline-block;background:linear-gradient(90deg,transparent,#060505bf 12%,#060505c7 88%,transparent);padding:.25em 2.4em}
#subtitle em{font:500 .8em "PingFang SC",sans-serif;letter-spacing:.16em;color:#debd8f;margin-right:1.05em}
#subtitle:empty{visibility:hidden}
footer{position:relative;display:flex;align-items:center;gap:clamp(12px,2vw,36px);background:#0f0e0c;padding:0 3.7vw env(safe-area-inset-bottom);height:calc(64px + env(safe-area-inset-bottom));border-top:1px solid #403a30;box-shadow:0 -8px 30px #0006}
button{font:inherit;cursor:pointer;display:inline-flex;align-items:center;background:none;color:#d5c9b4;text-align:center;letter-spacing:.08em;border:0;padding:8px 1px;gap:7px;white-space:nowrap}
button:hover{color:#fff5e4}button:focus-visible,input:focus-visible{outline:1px solid var(--amber);outline-offset:3px}
button svg{width:17px;height:17px;flex-shrink:0}
#play{color:var(--paper);min-width:78px}
#play svg{color:var(--amber)}
#skip{color:var(--amber);border-left:1px solid var(--rule);padding:0 0 0 1.8vw}
#time{font:13px "Courier New",monospace;white-space:nowrap;color:var(--dim)}
#time b{color:var(--paper);font-weight:500}
#seek{margin:0;width:100%;min-width:30px;flex:1;height:28px;appearance:none;background:transparent;cursor:pointer;--done:0%}
#seek::-webkit-slider-runnable-track{height:3px;background:linear-gradient(90deg,#d2b282 var(--done),#494137 var(--done))}
#seek::-webkit-slider-thumb{appearance:none;width:10px;height:10px;border-radius:50%;background:#ead4af;margin-top:-3.5px;box-shadow:0 0 8px #a87c42}
#seek::-moz-range-track{height:3px;background:#494137}#seek::-moz-range-progress{background:#d2b282;height:3px}#seek::-moz-range-thumb{height:10px;width:10px;border:0;background:#ead4af}
@media(max-width:700px),(max-height:480px){footer{font-size:12px;gap:12px;padding-left:3vw;padding-right:3vw;height:calc(48px + env(safe-area-inset-bottom))}#again span,#mute span,#time .total{display:none}#play{min-width:0}#skip{padding-left:10px}#time{font-size:11px}button svg{width:15px;height:15px}#subtitle{font-size:clamp(13px,3.7vw,17px)}#subtitle span{padding:3px 1em}#subtitle em{margin-right:.6em}}
@media(max-aspect-ratio:4/5){#subtitle{bottom:7%}#stage{background:#070605}}
@media(max-width:390px){footer{gap:9px}#play svg{display:none}}
#notice{position:absolute;left:0;right:0;top:40%;text-align:center;color:var(--paper);font-size:16px;letter-spacing:.1em;pointer-events:none;background:#080705cc;padding:1em}
:host([hidden]){display:none!important}
</style>
<main id="player">
<section id="stage"><canvas id="film" role="img" aria-label="第一轮花色验证，点击播放或暂停"></canvas><p id="subtitle" aria-live="polite"></p><div id="notice">正在连接验证终端…</div></section>
<footer>
<button id="play" type="button" disabled><svg viewBox="0 0 20 20" fill="currentColor"><path id="stateIcon" d="M4 2L18 10L4 18Z"/></svg><span>播放</span></button>
<input id="seek" type="range" min="0" max="29" step=".01" value="0" aria-label="播放位置">
<div id="time"><b>00:00</b><span class="total"> / 00:29</span></div>
<button id="skip" type="button" title="跳过本段，返回走廊">跳过</button>
<button id="again" type="button" aria-label="从头重播"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7"><path d="M4 10A8.4 8.4 0 1 1 6.5 18M4 3v7h7"/></svg><span>重播</span></button>
<button id="mute" type="button" aria-label="静音"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.6"><path d="M3 9H7L13 4V20L7 15H3Z"/><path id="speaker" d="M16 8Q20 12 16 16M19 5Q25 12 19 19"/></svg><span>声音开</span></button>
</footer></main>`;
document.body.append(host);
const $=id=>view.getElementById(id);
let active=false,done=null,resumeAfterHide=false,opened=0;
const names='张桂源 杨博文 张函瑞 王橹杰 左奇函 陈浚铭 陈思罕 李煜东 张奕然 陈奕恒 官俊臣 杨涵博 王烁然 魏子宸 聂维辰'.split(' ');
const pictures=names.map(name=>'round1/'+name+'.webp');
const answers=['红桃','梅花','梅花','黑桃','方块','梅花','红桃','','梅花','方块','红桃','黑桃','方块','黑桃','方块'];
// [seconds in the soundtrack, zero-based portrait index]. Equal times are intentional.
const events=[[6.94, 10], [7.12, 1], [7.12, 12], [7.48, 6], [8.17, 8], [8.17, 4], [8.17, 13], [8.94, 2], [9.1, 0], [9.97, 11], [9.97, 14], [11.23, 3], [12.82, 9], [18.24, 5]];
const checks=[[20.24, 10], [20.3, 1], [20.39, 12], [20.39, 6], [20.52, 8], [20.7, 13], [20.78, 4], [20.78, 2], [20.87, 0], [21.13, 11], [21.2, 14], [21.38, 3], [21.53, 9], [21.69, 5]];
const levels=[6,6,6,7,76,182,141,116,95,75,61,72,53,42,29,24,21,18,15,13,13,12,11,11,11,11,10,10,11,10,10,10,10,10,10,10,11,10,10,10,10,10,10,10,11,10,10,10,10,10,9,10,10,9,9,9,9,9,9,8,9,9,8,8,8,8,7,7,7,7,7,7,7,7,6,6,6,50,49,23,12,11,48,21,10,6,74,164,169,107,118,171,179,131,166,191,204,99,122,126,128,120,152,136,137,130,54,66,100,101,57,30,132,147,171,158,122,102,60,47,16,12,8,4,4,3,4,3,4,4,4,5,113,170,161,192,160,125,82,99,179,121,143,136,128,118,124,144,85,44,18,18,135,135,128,130,112,132,149,136,38,43,148,140,164,154,145,164,183,203,192,156,169,144,143,136,159,162,130,165,197,179,102,164,138,130,118,108,113,84,127,151,138,113,142,130,78,110,138,129,126,71,24,24,17,126,161,146,144,133,109,120,205,216,128,108,147,139,127,110,95,39,21,15,12,7,6,5,5,5,5,5,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,12,24,42,45,34,19,7,5,4,4,3,3,3,3,3,3,3,3,3,3,3,4,4,3,4,4,4,69,69,29,17,11,7,6,57,70,34,18,12,8,7,6,6,6,6,6,7,6,28,84,44,24,16,11,9,9,8,9,9,9,9,9,9,9,9,9,10,10,9,10,10,10,10,10,11,10,56,79,37,22,15,12,11,10,10,11,10,10,10,10,11,10,10,10,10,10,9,10,10,9,9,9,9,9,8,9,8,65,59,29,18,12,9,41,77,38,22,14,10,7,6,6,6,6,5,6,5,5,5,5,5,4,4,5,4,4,4,4,4,4,4,4,4,3,3,3,3,3,51,74,34,20,10,7,5,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,6,6,6,6,6,7,7,7,7,16,85,45,25,16,11,9,9,9,8,9,9,9,9,9,10,10,9,10,10,10,10,10,11,10,10,10,11,10,10,10,11,10,10,10,11,10,10,10,11,10,9,10,10,10,9,10,10,9,9,9,9,9,9,9,9,8,8,8,8,7,7,7,8,56,69,35,21,13,9,7,7,6,5,5,5,5,5,5,5,5,4,4,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,7,7,7,7,8,8,8,8,9,9,8,9,9,9,9,9,10,9,9,10,10,10,10,10,10,10,10,10,11,10,10,10,11,10,10,10,14,26,40,46,33,21,13,10,11,10,9,10,10,10,9,9,10,9,9,9,9,9,8,8,8,8,7,8,8,7,7,7,7,7,6,6,6,6,6,6,6,5,5,5,5,5,4,4,4,4,4,4,4,38,35,19,11,6,5,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,5,14,28,90,79,45,26,14,9,10,6,5,9,11,6,15,19,14,22,24,13,18,17,9,8,24,31,24,38,35,19,18,20,25,23,38,47,34,23,22,26,29,32,46,43,21,8,23,42,39,31,30,23,27,26,32,38,24,15,16,27,36,22,11,11,21,29,19,12,9,14,19,14,13,10,6,9,9,11,9,6,7,6,23,33,43,52,37,40,30,36,42,33,14,18,33,38,33,17,4,4,7,30,35,40,36,36,32,32,33,39,37,20,3,3,3,3,3,3,30,36,39,40,38,32,23,3,3,3,27,42,39,25,6,3,27,40,38,26,6,4,21,33,34,38,14,4,4,4,75,68,54,43,52,63,51,41,33,28,23,19,16,14,12,10,9,9,9,8,8,8,8,8,8,9,9,9,8,9,9,9,9,10,10,9,10,10,11,10,15,27,47,45,33,22,12,11,10,11,51,50,24,15,14,48,23,14,11,10,10,130,147,145,159,138,91,42,91,147,146,138,128,124,108,64,40,95,152,142,154,149,157,176,113,89,141,124,108,69,141,137,132,129,156,139,117,88,38,25,13,10,5,4,4,4,4,57,157,183,179,138,171,138,179,146,155,151,138,103,42,23,20,14,23,132,129,120,138,181,81,51,140,152,167,144,130,96,55,20,111,153,166,139,172,150,118,139,162,151,170,151,179,130,133,139,152,154,151,123,137,150,156,145,191,165,151,129,148,138,149,138,93,98,121,147,130,115,105,93,114,72,36,26,15,12,11,10,10,11,10,10,10,11,10,10,10,11,10,10,10,11,10,142,167,135,106,83,81,69,50,40,32,28,23,19,16,15,13,11,10,10,9,8,8,8,8,7,7,7,7,6,7,6,6,6,6,6,5,5,5,5,5,5,5,5,4,4,4,4,4,4,4,4,3,3,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3].map(n=>n/1200);
const feedStart=6.32,backToCell=events[12][0]+3,resultAt=22.94;
const last=events[events.length-1][0],valid=last+2,markAt=Object.fromEntries(checks.map(([t,i])=>[i,t])),at=Object.fromEntries(events.map(([t,i])=>[i,t]));
const icons={梅花:'♣',红桃:'♥',方块:'♦',黑桃:'♠'},audio=new Audio('round1/verification.wav?v=1');
const source=s=>{let i=new Image();i.src=s;return i},tv=source('rules/tv.webp'),rooms=source('round1/rooms.webp'),portraits=pictures.map(source);
const surface=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}),film=$('film'),out=film.getContext('2d',{alpha:false}),tube=surface(1500,1125),c=tube.getContext('2d'),snow=surface(323,241),noise=snow.getContext('2d'),pixels=noise.createImageData(323,241),bits=new Uint32Array(pixels.data.buffer);
const ivory='#f3e6ce',aged='#c9bda7',red='#ed705a',jade='#90c5a6',gold='#e2c087',serif='"Songti SC","STSong",serif',sans='"PingFang SC","Microsoft YaHei",sans-serif',mono='"Courier New",monospace',suit='"Times New Roman","Apple Symbols",serif';
const glass=new Path2D('M388 121C457 63 1048 60 1156 117Q1196 134 1206 208C1226 326 1224 544 1199 647Q1191 700 1144 713C1010 752 508 752 398 711Q364 700 354 640C328 480 331 307 354 201Q360 148 388 121Z');
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),between=(t,a,b)=>ease((t-a)/(b-a)),pad=x=>String(x).padStart(2,'0');
const rand=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
function label(s,x,y,size,color=ivory,font=serif,weight=600,align='center',limit=980){
 c.font=weight+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y,limit)
}
function line(x,X,y,k=1){let g=c.createLinearGradient(x,0,X,0);g.addColorStop(0,'#c9bda700');g.addColorStop(.13,'#c9bda7c0');g.addColorStop(.87,'#c9bda7c0');g.addColorStop(1,'#c9bda700');rect(x,y,X-x,k,g)}
function glow(x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');rect(x-r,y-r,2*r,2*r,g)}
function fade(a,fn){if(a<=0)return;c.save();c.globalAlpha*=clamp(a);fn();c.restore()}
function centerCover(ctx,p,x,y,w,h,fy=.5){const z=Math.max(w/p.width,h/p.height);ctx.drawImage(p,(p.width-w/z)*.5,(p.height-h/z)*fy,w/z,h/z,x,y,w,h)}
// Each stroke keeps its own bristle and paper pattern during playback and scrubbing.
function inkStroke(a,b,seed,bad){
 const length=Math.hypot(b[0]-a[0],b[1]-a[1]),angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
 const r=rand(seed),width=bad?10.3:12.6,tex=surface(Math.ceil(length+22)*4,4*40),ctx=tex.getContext('2d');
 ctx.scale(4,4);ctx.translate(10,20);
 const ink=bad?['#b73627','#ec5940','#ff8765']:['#508864','#88bd94','#bbdbac'];
 for(let n=0;n<80;n++){
  let y=(r()-.5)*width,dx=length*(.88+.17*r()),sx=r()*5-3,m=r()-.5;
  ctx.strokeStyle=ink[n<18?0:n%10===0?2:1];ctx.globalAlpha=.46+r()*.5;ctx.lineWidth=.32+r()*1.24;
  ctx.beginPath();ctx.moveTo(sx,y+m);ctx.bezierCurveTo(.23*length,y*1.04+1,.68*length,y*.99-1.3+m,dx,y*.45-1+m*2.1);ctx.stroke()
 }
 ctx.globalCompositeOperation='destination-out';
 for(let n=0;n<180;n++){ctx.globalAlpha=.22+r()*.72;ctx.fillRect(r()*length,(r()-.5)*width, .6+r()*4,.2+r()*.62)}
 return p=>{if(p<=0)return;let w=tex.width*clamp(p);c.save();c.translate(a[0],a[1]);c.rotate(angle);c.drawImage(tex,0,0,w,tex.height,-10,-20,w/4,40);c.restore()}
}
function makeSeal(i){
 const r=rand(310+i*7543),bad=i===7,angle=(r()-.5)*.27-.1;
 let first=bad?[[24,20],[78,81]]:[[15,54],[39,78]],second=bad?[[80,19],[21,80]]:[[38,78],[89,17]];
 const f=inkStroke(...first,164+i,bad),s=inkStroke(...second,499+i,bad);
 const ring=surface(400,400),p=ring.getContext('2d');p.scale(4,4);
 p.strokeStyle=bad?'#de6448':'#a3c994';p.fillStyle=bad?'#270e0c75':'#0a1a1285';
 p.beginPath();p.arc(50,50,44,0,Math.PI*2);p.fill();
 for(let j=0;j<2;j++){
  for(let k=0;k<118;k++){if(r()<.13)continue;p.lineWidth=j?.8+r()*.67:1.6+r()*1.7;p.globalAlpha=.25+r()*.64;p.beginPath();p.arc(50,50,45.6-4*j+r()*.72,k*.0533,k*.0533+.073);p.stroke()}
 }
 p.globalCompositeOperation='destination-out';for(let j=0;j<745;j++){p.globalAlpha=.5+r()*.5;p.fillRect(r()*100,r()*100,r()*3,.45+r()*.65)}
 return (x,y,size,t)=>{if(t<0)return;const q=bad?.41:.24;
  c.save();c.translate(x,y);c.rotate(angle);c.scale(size/100,size/100);c.translate(-50,-50);
  fade(.96*between(t,0,.10),()=>c.drawImage(ring,0,0,100,100));
  f(between(t,0,q*.45));s(between(t,q*.44,q));c.restore()
 }
}
const seals=names.map((_,i)=>makeSeal(i));
function wave(t,y,received){
 const n=64,active=levels[Math.round(t*40)]||0;
 const r=rand(Math.floor(t*22)+551);
 for(let i=-n;i<=n;i++){
  const weight=(1-Math.abs(i)/n)**.7,energy=levels[Math.max(0,Math.floor(t*40-Math.abs(i)*.44))]||.002;
  let h=1.2+weight*(2+Math.abs(Math.sin(t*2+i*.17))*5+Math.min(45,(energy*420+active*38)*(r()*.88+.38)));
  rect(499+i*5,y-h,2,2*h,received?'#c3d1ba':Math.abs(i)<2?red:'#d9c5a1')
 }
}

function cellScreen(t){
 const completed=t>=resultAt,received=t>=17.09;
 glow(500,370,400,'#b6925516');
 label('01',155,114,31,red,mono,700);
 label('第 一 轮',202,112,27,aged,serif,600,'left');
 label('单人牢房　／　陈浚铭',852,115,26,aged,serif,600,'right');
 line(100,900,145,1.6);line(127,873,150,.8);
 c.save();c.translate(500,254);c.rotate(-.045);c.shadowColor='#e8482640';c.shadowBlur=24;
 label('♥',-7,4,146,'#d25140',suit,400);c.shadowBlur=0;label('J',-6,-4,63,'#251613','Georgia,serif',700);
 c.restore();
 if(completed){
  label('回 答 正 确',500,374,73,jade,serif,800);
 }else if(received){
  label('♣',393,370,63,ivory,suit,400);label('梅  花',530,374,78,ivory,serif,800);
 }else label('花 色 验 证',500,374,74,ivory,serif,800);
 wave(t,478,completed);line(116,884,553,1.5);line(140,860,558,.8);
 const message=completed?'你已通过第一轮验证。':received?'回答已接收，请等待验证结果。':t<2.05?'请 等 待 提 示 音':t>=5.83?'等 待 回 答':'请说出你颈环背面显示的花色。';
 label(message,500,618,38,ivory,serif,600,'center',771)
}
const cached=[];
function photos(tall){
 const w=tall?178:152,h=tall?253:147;
 return portraits.map((pic,i)=>{
  const el=surface(w*3,h*3),k=el.getContext('2d');k.scale(3,3);
  k.fillStyle='#060606';k.fillRect(0,0,w,h);
  centerCover(k,pic,0,0,w,h,.28);
  let shade=k.createLinearGradient(0,0,0,h);shade.addColorStop(0,'#05030205');shade.addColorStop(.56,'#05030202');shade.addColorStop(.84,'#0807069e');shade.addColorStop(1,'#090704fc');
  k.fillStyle=shade;k.fillRect(0,0,w,h);
  if(i===7){const d=k.getImageData(0,0,el.width,el.height),a=d.data;for(let j=0;j<a.length;j+=4){let v=(a[j]*.3+a[j+1]*.6+a[j+2]*.1)*.52;a[j]=v;a[j+1]=v;a[j+2]=v}const dead=surface(el.width,el.height);dead.getContext('2d').putImageData(d,0,0);el.dead=dead}
  return el
 })
}
function countAt(t){return events.reduce((n,[u])=>n+(u<=t?1:0),0)}

function board(t,tall){
 const answered=countAt(t),passed=checks.filter(([u])=>u<=t).length;
 const w=tall?178:152,h=tall?253:147,gap=tall?15:17,stride=tall?333:194,top=tall?176:101;
 const high=tall?98:58,small=tall?32:24;
 const title=t<last?'全员作答':t<valid?'正在核对':t<21.94?'核对结果':'验证完成';
 const left=tall?27:87,right=1000-left;
 label('♥',left+10,high-1,small*1.27,red,suit,400);label('J',left+34,high+1,small*1.06,red,'Georgia,serif',700);
 label('系统后台　／　'+title,left+62,high,small*1.14,ivory,serif,700,'left');
 label(t<valid?'已回答  '+pad(answered)+' / 14':t<21.94?'已通过  '+pad(passed)+' / 14':'存活  14   淘汰  01',right,high+1,small,t>=21.94?jade:ivory,sans,550,'right');
 line(left-32,1032-left,high+(tall?44:25),1.6);
 const imgs=cached[tall?1:0];
 for(let i=0;i<names.length;i++){
  const x=500+(i%5-2)*(w+gap),y=top+Math.floor(i/5)*stride,out=i===7,marked=t>=markAt[i];
  const dt=t-at[i],hot=dt>=0&&dt<.78?1-between(dt,.11,.78):0;
  const a=answers[i],displayed=!out&&dt>=0,ink=tall?32:22;
  const waiting=i===5&&answered===13;
  c.save();c.translate(x-w/2,y);
  if(waiting)glow(w/2,h/2,155,'#d1a45445');
  const band=tall?56:35;
  rect(-1,-1,w+2,h+band+2,'#090807');
  c.drawImage(out?imgs[i].dead:imgs[i],0,0,w,h);
  if(hot>.01){
   fade(hot,()=>{
    let light=c.createLinearGradient(0,0,0,h);light.addColorStop(0,'#edcd8a08');light.addColorStop(1,'#fad08e2e');rect(0,0,w,h,light);
    const top=between(dt,0,.37)*h;rect(1,top,w-2,1.6,'#e2c892a8')
   })
  }
  const number=tall?22:16;
  rect(0,0,number*1.85,number*1.52,'#0b0907aa');label(pad(i+1),number*.93,number*.83,number,out?red:aged,mono);
  c.save();c.shadowColor='#000';c.shadowBlur=7;
  label(names[i],w/2,h-(tall?26:17),ink*1.04,out?'#cfbfb0':ivory,sans,600);c.restore();
  const edge=out?'#ba5949':hot>.1||waiting?'#e1c78a':marked?'#829a7d88':'#b8ae9866';
  c.strokeStyle=edge;c.lineWidth=hot>.1||waiting?2.5:1.15;c.strokeRect(0,0,w,h+band);
  rect(.5,h,w-1,1,edge);
  if(out||marked)rect(1,h+1,w-2,band-1,out?'#b5362d1d':'#658b6618');
  if(hot)fade(.27*hot,()=>rect(0,h,w,band,'#ebc077'));
  const mid=h+band/2+1;
  if(out)label('已淘汰',w/2,mid,ink*.96,red,sans,600);
  else if(displayed){
   const shade=a==='红桃'||a==='方块'?'#f0937f':'#e4dece';
   label(icons[a],w/2-ink*1.27,mid,ink*1.28,shade,suit,400);
   label(a,w/2+ink*.55,mid,ink,shade,serif,700)
  }else if(waiting){
   label('等待回答',w/2,mid,ink*.94,gold,sans,550)
  }else{
   for(let k=-1;k<2;k++)rect(w/2-2+k*13,mid-2,4,4,'#9588739c')
  }
  if(out)seals[i](w*.5,h*.426,Math.min(w,h)*.66,1);
  if(marked)seals[i](w*.812,h*(tall?.662:.611),w*(tall?.346:.335),t-markAt[i]);
  c.restore()
 }

 const foot=tall?1200:707;
 line(left-22,right+22,foot-(tall?32:18),1);
 label('第一轮　／　全员记录',left,foot+(tall?20:4),tall?28:19,aged,serif,600,'left');
 label('J A C K   O F   H E A R T S',right,foot+(tall?20:4),tall?23:17,aged,mono,600,'right')
}
function raster(t,H){
 let seed=(t*21441|0)+8427;
 for(let j=0;j<bits.length;j++){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;bits[j]=0xff000000|(seed&255)*65793}
 noise.putImageData(pixels,0,0);
 let leap=[feedStart,backToCell,last,resultAt].some(at=>t>=at-.084&&t<at);
 if(leap){for(let j=0;j<6;j++){const y=(Math.sin(t*12+50*j)+1)*H*.46;c.drawImage(tube,0,y*1.5,1500,10+j,Math.sin(j+t*63)*21,y,1000,(10+j)/1.5)}}
 fade(leap?.235:.054,()=>c.drawImage(snow,0,0,1000,H));
 let y=t*78%(H+176)-176,g=c.createLinearGradient(0,y,0,y+176);g.addColorStop(0,'#c3dcc800');g.addColorStop(.9,'#c3dcc80b');g.addColorStop(1,'#c3dcc800');rect(0,y,1000,176,g);
 for(let j=0;j<H;j+=3.33)rect(0,j,1000,.68,'#0000002c');
 const v=c.createRadialGradient(500,H*.51,204,500,H*.51,tallNow?824:571);v.addColorStop(0,'#0000');v.addColorStop(.81,'#0001');v.addColorStop(1,'#0009');rect(0,0,1000,H,v)
}
let tallNow=false,ready=false,frameId=0,rendered=-1;
function resize(){
 if(!active)return;
 const r=$('stage').getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2,2600/r.width);
 film.width=Math.round(r.width*dpr);film.height=Math.round(r.height*dpr);
 if(ready&&active)show(audio.currentTime)
}
// Full-frame records are visible only to the audience, never on the cell TV.
function monitoring(W,H,th){
 const z=Math.min(W/(tallNow?1004:920),H/(th+4)),x=(W-1000*z)/2,y=(H-th*z)/2;
 const g=out.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.hypot(W,H)/2);
 g.addColorStop(0,'#232723');g.addColorStop(.72,'#101512');g.addColorStop(1,'#060807');
 out.fillStyle=g;out.fillRect(0,0,W,H);
 out.save();
 out.globalAlpha=.04;out.drawImage(snow,0,0,W,H);
 out.globalAlpha=1;out.globalCompositeOperation='screen';out.drawImage(tube,x,y,1000*z,th*z);
 out.restore();
 if(!tallNow&&x>0){
  out.fillStyle='#9a907749';
  for(const x0 of [x+30*z,W-x-30*z]){
   out.fillRect(x0,y+86*z,1,586*z);
   for(let n=0;n<31;n++){
    const span=(n%5?5:13)*z;
    out.fillRect(x0+(x0<W/2?-span:0),y+(87+n*19.45)*z,span,1)
   }
  }
 }
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function inCell(t,W,H,mobile){
 // The lower-right tile is the empty cell. Tilt up from the concrete floor.
 const lift=between(t,.36,1.79),tvIn=between(t,.78,1.42);
 if(tvIn<1){
  const w=rooms.width*.496,h=rooms.height*.246,k=Math.max(W/w,H/h)*1.52;
  out.drawImage(rooms,rooms.width*.502+(w-W/k)*.5,rooms.height*.752+(h-H/k)*(reduced?.69:.97-.76*lift),W/k,H/k,0,0,W,H);
  out.fillStyle='#100e0b44';out.fillRect(0,0,W,H)
 }
 if(tvIn===0)return;
 out.save();
 const close=t>=backToCell&&t<last;
 const z=Math.min(W/(mobile?1080:close?1290:1450),H/(close?890:972));
 out.translate(W*.5,H*((mobile?.46:.492)-(reduced?0:.32*(1-lift))));
 out.scale(z,z);out.translate(mobile||close?-776:-836,-451);
 out.globalAlpha=tvIn;out.drawImage(tv,0,0,1672,941);
 out.save();out.clip(glass);out.globalCompositeOperation='screen';
 const rise=between(t,1.54,1.84),fall=1-between(t,26.83,27.18),v=Math.max(.002,rise*fall);
 out.globalAlpha=tvIn*(.958+(reduced?0:.009*Math.sin(t*58)));
 if(rise*fall>0){
  out.drawImage(tube,334,414-335*v,884,670*v);
  if(v<.3){out.fillStyle='#d9ccab';out.fillRect(490,413,572,2)}
 }
 out.restore();
 const shade=out.createLinearGradient(0,0,1672,0);
 shade.addColorStop(0,'#060504');shade.addColorStop(.082,'#06050400');shade.addColorStop(.918,'#06050400');shade.addColorStop(1,'#060504');
 out.fillStyle=shade;out.fillRect(-1,-1,1674,943);out.restore();
 if(t>28.46){out.fillStyle='rgba(0,0,0,'+between(t,28.46,28.98)+')';out.fillRect(0,0,W,H)}
}
function show(t){
 if(!ready||!active)return;
 const W=film.width,H=film.height,mobile=W/H<.875;
 const isBoard=(t>=feedStart&&t<backToCell)||(t>=last&&t<resultAt);
 tallNow=mobile&&isBoard;
 const th=tallNow?1320:750;
 if(tube.height!==th*1.5)tube.height=th*1.5;
 c.setTransform(1.5,0,0,1.5,0,0);rect(0,0,1000,th,'#040403');
 if(isBoard)board(t,tallNow);else cellScreen(t);
 raster(reduced?0:t,th);
 out.setTransform(1,0,0,1,0,0);out.fillStyle='#060504';out.fillRect(0,0,W,H);
 if(isBoard)monitoring(W,H,th);else inCell(t,W,H,mobile);
 let caption='';
 if(t<1.81)caption='铁门在身后合上。陈浚铭抬起头。';
 else if(mobile&&t>=2.05&&t<5.83)caption='<em>系统</em>请说出你颈环背面显示的花色。';
 else if(t>=16.40&&t<last)caption='<em>陈浚铭</em>……梅花。';
 else if(t>=23.25&&t<26.84)caption='<em>系统</em>回答正确。你已通过第一轮验证。';
 else if(t>=26.96&&t<28.6)caption='门锁弹开了。陈浚铭又站了一会儿。';
 const msg=caption?'<span>'+caption+'</span>':'';
 if($('subtitle').innerHTML!==msg)$('subtitle').innerHTML=msg;
 $('seek').value=t;$('seek').style.setProperty('--done',100*t/29+'%');
 $('time').firstChild.textContent='00:'+pad(Math.floor(t));
 const description=isBoard?'系统后台，已回答 '+countAt(t)+' / 14，李煜东已淘汰。'+names.map((name,i)=>i===7?'':name+(t>=at[i]?answers[i]+(t>=markAt[i]?'通过':''):'等待回答')).filter(Boolean).join('，'):
  '陈浚铭的牢房，'+(t>=26.96?'门锁开启':t>=resultAt?'回答正确。你已通过第一轮验证。':t>=17.09?'梅花，回答已接收':t>=5.83?'等待回答':'请说出你颈环背面显示的花色。');
 if(film.getAttribute('aria-label')!==description)film.setAttribute('aria-label',description)
}
function progress(){
 if(!active||audio.paused||audio.ended)return;
 const tick=Math.floor(audio.currentTime*32);
 if(rendered!==tick){show(audio.currentTime);rendered=tick}
 frameId=requestAnimationFrame(progress)
}
function button(){
 const playing=!audio.paused&&!audio.ended;
 $('stateIcon').setAttribute('d',playing?'M4 3H8V17H4ZM12 3H16V17H12Z':'M4 2L18 10L4 18Z');
 $('play').lastChild.textContent=playing?'暂停':audio.currentTime>.01?'继续':'播放'
}
function message(s){$('notice').hidden=!s;$('notice').textContent=s}
function jump(t){if(!ready)return;audio.currentTime=t;show(t);button()}
async function start(t){
 if(!ready||!active)return;
 if(t!=null)jump(t);
 try{await audio.play();if(active)message('')}
 catch(e){if(active&&e.name!=='AbortError')message(audio.error?'录音加载失败，可跳过本段。':'点击画面继续播放')}
}
function toggle(){if(!active||!ready)return;if(audio.paused)start();else audio.pause()}
function mute(value){
 audio.muted=value;
 $('mute').lastChild.textContent=value?'声音关':'声音开';
 $('mute').setAttribute('aria-label',value?'开启声音':'静音');
 $('speaker').setAttribute('d',value?'M16 9L22 15M22 9L16 15':'M16 8Q20 12 16 16M19 5Q25 12 19 19')
}
function finish(){
 if(!active)return;
 active=false;resumeAfterHide=false;audio.pause();cancelAnimationFrame(frameId);
 host.hidden=true;
 const callback=done;done=null;
 callback(audio.muted)
}
audio.id='soundtrack';audio.preload='auto';view.append(audio);
audio.onplay=()=>{cancelAnimationFrame(frameId);rendered=-1;button();progress()};
audio.onpause=()=>{cancelAnimationFrame(frameId);button();show(audio.currentTime)};
audio.onended=finish;
audio.onerror=()=>{if(active)message('录音加载失败，可跳过本段。')};
$('play').onclick=film.onclick=toggle;$('skip').onclick=finish;
$('again').onclick=()=>start(0);$('mute').onclick=()=>mute(!audio.muted);
$('seek').oninput=e=>jump(+e.target.value);
document.addEventListener('keydown',e=>{
 if(!active||!ready)return;
 const tag=e.composedPath()[0].tagName;
 if(e.code==='Space'&&tag!=='BUTTON'){e.preventDefault();toggle()}
 if(tag!=='INPUT'&&['ArrowLeft','ArrowRight'].includes(e.code)){
  e.preventDefault();jump(Math.max(0,Math.min(29,audio.currentTime+(e.code==='ArrowLeft'?-2:2))))
 }
});
document.addEventListener('visibilitychange',()=>{
 if(!active)return;
 if(document.hidden){resumeAfterHide=!audio.paused;audio.pause()}
 else if(resumeAfterHide){resumeAfterHide=false;start()}
});
window.addEventListener('resize',resize);
const loading=Promise.all([tv,rooms,...portraits].map(i=>i.decode())).then(()=>{
 cached.push(photos(false),photos(true));ready=true;return true
}).catch(()=>false);
return {
 async open(sound,callback){
  done=callback;active=true;host.hidden=false;mute(!sound);
  const token=++opened;message('正在连接验证终端…');
  const loaded=await loading;
  if(!active||token!==opened)return;
  if(!loaded){message('画面加载失败，请跳过本段或稍后重播。');return}
  $('play').disabled=false;message('');audio.currentTime=0;resize();
  if(document.hidden)resumeAfterHide=true;else start(0)
 }
};
}
