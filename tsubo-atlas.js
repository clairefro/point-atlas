import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { POINT_LOCATIONS } from './point-locations.js';

/*!
Three.js - The MIT License

Copyright © 2010-2021 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/

const roots=new WeakMap(), active=new WeakSet();
const template=`<style>
/* Layout: narrow notebook column on the left, full-height 3D stage on the right; stacked on phones */
:host{
  --bg:#eef1f0; --panel:#fbfcfc; --ink:#17211f; --muted:#5d6b68; --line:#d3dbd9; --accent:#0f6e66; --stage:#e2e8e6;
  --ui:system-ui,-apple-system,"Segoe UI",sans-serif; --mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace;
}
@media (prefers-color-scheme:dark){:host(:not([data-theme="light"])){--bg:#101615;--panel:#161e1d;--ink:#e4ecea;--muted:#8fa09c;--line:#2a3634;--accent:#52c2b4;--stage:#0c1211;color-scheme:dark}}
:host([data-theme="dark"]), :host-context([data-theme="dark"]):host(:not([data-theme="light"])){--bg:#101615;--panel:#161e1d;--ink:#e4ecea;--muted:#8fa09c;--line:#2a3634;--accent:#52c2b4;--stage:#0c1211;color-scheme:dark}
*{box-sizing:border-box}
:host{display:block;min-width:0;container-type:inline-size;background:var(--bg);color:var(--ink);font:14px/1.45 var(--ui)}
#app{display:grid;grid-template-columns:minmax(260px,320px) minmax(0,1fr);height:var(--tsubo-height,680px)}
aside{display:flex;flex-direction:column;gap:10px;padding-block:16px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:16px;background:var(--panel);border-right:1px solid var(--line);min-height:0;min-width:0}
h1{font-size:17px;margin:0}
p{margin:0;color:var(--muted);font-size:12.5px}
textarea{width:100%;height:130px;flex:none;resize:vertical;padding:10px;font:15px/1.6 var(--mono);color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:6px}
button{font:12.5px var(--ui);color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:5px;padding:5px 9px;cursor:pointer}
button:hover{border-color:var(--accent)}
button[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--panel)}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
#list{flex:1;min-height:60px;overflow:auto;border-top:1px solid var(--line)}
.item{display:grid;grid-template-columns:10px minmax(0,1fr);column-gap:8px;row-gap:2px;align-items:baseline;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);border-radius:0;background:none;padding:7px 2px}
.item i{width:9px;height:9px;border-radius:50%}
.item b{font:600 13px var(--mono)}
.item span{color:var(--muted);font-size:12px}
.item .names,.item .location{grid-column:1/-1}
#unknown{color:var(--ink);font-size:12.5px}
#stage{position:relative;overflow:hidden;background:var(--stage);min-height:0;touch-action:none}
#stage canvas{display:block}
#overlay{position:absolute;inset:0;pointer-events:none}
#overlay text{font:12px var(--ui);fill:var(--ink)}
#overlay text.code{font:600 12px var(--mono)}
#overlay rect{fill:var(--panel)}
#tools{position:absolute;top:10px;right:10px;left:10px;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px}
#detail{margin-right:auto}
#hint{position:absolute;left:12px;bottom:8px;right:12px;pointer-events:none}
@container (max-width:720px){
  #app{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 68vh;height:auto}
  aside{border-right:0;padding-right:max(16px,env(safe-area-inset-right,0px))}
  textarea{height:90px} #list{max-height:150px}
}
</style>
<div id="app">
  <aside>
    <h1>Acupoint Atlas</h1>
    <textarea id="input" spellcheck="false" aria-label="Acupuncture points">HT7 BL22
LI4 ST36 GV20</textarea>
    <p>Codes like <b>HT7</b>, ranges like <b>BL13-23</b>, a whole channel like <b>LU</b>, or Yintang, Taiyang, Anmian, Dingchuan.</p>
    <div class="row" id="sides" role="group" aria-label="Body side">
      <button data-side="both" aria-pressed="true">Both sides</button>
      <button data-side="left" aria-pressed="false">Left</button>
      <button data-side="right" aria-pressed="false">Right</button>
    </div>
    <div id="unknown" role="status"></div>
    <div id="list"></div>
    <p>Positions are approximate, placed by proportional measurement on a generic body. Use a standard reference before needling.</p>
  </aside>
  <main id="stage">
    <svg id="overlay"></svg>
    <div id="tools">
      <div class="row" id="detail" role="group" aria-label="Labels on the model">
      <span>Labels</span>
      <button data-full="0" aria-pressed="true">Simple</button>
      <button data-full="1" aria-pressed="false">Full</button>
    </div>
      <button data-view="0">Front</button><button data-view="180">Back</button>
      <button data-view="90">Left side</button><button data-view="-90">Right side</button>
      <button id="reset">Reset</button>
    </div>
    <p id="hint">Drag to rotate · right-drag or two fingers to pan · scroll or pinch to zoom · click a point in the list to focus it</p>
  </main>
</div>`;

function createWidget(root,initialPoints){
let renderer,body,skin,controls,resizeObserver,frame;
function dispose(){
  if(frame!==undefined) cancelAnimationFrame(frame);
  if(resizeObserver) resizeObserver.disconnect();
  if(controls) controls.dispose();
  if(body) body.traverse(object=>{if(object.geometry) object.geometry.dispose();});
  if(skin) skin.dispose();
  if(renderer){ renderer.dispose(); renderer.forceContextLoss(); }
}
try{
const V=(x,y,z)=>new THREE.Vector3(x,y,z), D=Math.PI/180;
const sg=v=>v<0?-1:1, pw=(v,e)=>sg(v)*Math.pow(Math.abs(v),e), lerp=(a,b,t)=>a+(b-a)*t;

/* ---------- body shape (units are cm on a 175 cm adult; +z front, +x the body's left) ---------- */
function interp(table,k){            // table rows sorted by first column; smooth interpolation
  const n=table.length;
  if(k<=table[0][0]) return table[0];
  if(k>=table[n-1][0]) return table[n-1];
  let i=0; while(table[i+1][0]<k) i++;
  const a=table[Math.max(i-1,0)],b=table[i],c=table[i+1],d=table[Math.min(i+2,n-1)];
  const h=c[0]-b[0],t=(k-b[0])/h,t2=t*t,t3=t2*t;
  return b.map((_,j)=>{
    if(!j) return k;
    const m1=(c[j]-a[j])/(c[0]-a[0]||1)*h, m2=(d[j]-b[j])/(d[0]-b[0]||1)*h;
    return (2*t3-3*t2+1)*b[j]+(t3-2*t2+t)*m1+(-2*t3+3*t2)*c[j]+(t3-t2)*m2;
  });
}
// torso: y, half width, front depth, back depth
const TORSO=[[83,8,5,6],[86,14,8,10],[90,16.8,9.3,11.5],[95,16.4,10,11.2],[100,15,10,9.3],[108,13.6,9.6,8.6],[115,14,10,9],[122,15,10.6,10],[129,16,11.8,10.6],[135,17,11.4,11],[140,17.8,9.6,10],[144,16,7.6,9],[147,11,6,7.8],[150,5.5,4.5,6]];
function torso(y,th){ const [,w,f,b]=interp(TORSO,y), s=Math.sin(th), c=Math.cos(th);
  return V(w*pw(s,2/2.4), y, (c>0?f:b)*pw(c,2/2.4)); }
// arm (left side, then mirrored): distance from shoulder, half width, half depth
const ARM=[[-3.5,.5,.5],[-2,3.6,4],[0,4.9,5.5],[5,4.7,5],[14,4,4.4],[24,3.4,3.7],[30,3.5,3.4],[35,3.9,3.5],[44,3.2,2.7],[53,2.6,1.9],[56,2.8,1.8],[60,4.3,1.7],[64,4.5,1.35],[66.5,3.9,.8],[67,.3,.2]];
const AA=15*D, S0=V(18.3,139,0), AD=V(Math.sin(AA),-Math.cos(AA),0), AL=V(Math.cos(AA),Math.sin(AA),0), FW=V(0,0,1);
const armAxis=s=>S0.clone().addScaledVector(AD,s);
function arm(s,ph){ const [,l,a]=interp(ARM,s); const e=s>56?.85:1;
  return armAxis(s).addScaledVector(AL,l*pw(Math.sin(ph),e)).addScaledVector(FW,a*pw(Math.cos(ph),e)); }
// leg: height, centre x, centre z, half width, half depth
const LEG=[[3,10,0,2.9,3.6],[8,10,0,3,3.4],[15,10,-.3,2.9,3.2],[26,10,-.8,4,4.4],[36,10,-1,5.1,5.7],[44,9.9,-.3,4.6,5],[49,9.8,0,4.7,5.2],[54,9.7,0,4.9,5.3],[62,9.5,0,5.9,6.3],[75,9.2,0,7.3,8],[84,8.8,0,8,8.8],[91,8.4,0,7.8,8.6],[94,8,0,5,6]];
const legC=y=>{const r=interp(LEG,y);return V(r[1],y,r[2]);};
function leg(y,ph){ const [,cx,cz,l,a]=interp(LEG,y); return V(cx+l*Math.sin(ph), y, cz+a*Math.cos(ph)); }
// foot: z, half width, height
const FOOT=[[-6,.4,2],[-5,2.6,5],[-3,3.5,8],[0,3.8,9.4],[4,4,7.8],[8,4.6,5.6],[12,5,3.9],[14,4.7,2.8],[15,2.5,1.5]];
function foot(z,ph){ const [,w,h]=interp(FOOT,z); return V(10+w*pw(Math.sin(ph),.8), h/2+h/2*pw(Math.cos(ph),.8), z); }
// head: superellipsoid
const HC=163.5, HRX=7.7, HRY=11.5, HRZ=9.7, HP=2.5;
const hk=y=>Math.pow(Math.max(0,1-Math.pow(Math.min(1,Math.abs(y-HC)/HRY),HP)),1/HP);
function head(y,th){ const k=hk(y); return V(HRX*k*Math.sin(th), y, HRZ*k*Math.cos(th)); }
function neck(y,th){ const r=y>152?5.3:5.7; return V(r*Math.sin(th), y, 5*Math.cos(th)-.8); }

// fingers [base distance, base offset, tip distance, tip offset, radius]; offset + is the thumb side
const FINGERS=[[58,3.3,69.5,7.2,1.25],[65,2.9,73,3.4,.95],[65.5,1,74.5,1.1,1],[65.5,-.9,73.8,-1.1,.95],[65,-2.8,71.5,-3.4,.85]];
const fingerEnds=i=>{const f=FINGERS[i];return [armAxis(f[0]).addScaledVector(AL,f[1]),armAxis(f[2]).addScaledVector(AL,f[3]),f[4]];};
// toes [x offset (+ outward), radius, length]
const TOES=[[-3,1.4,6],[-.6,.9,5.8],[1.1,.85,5],[2.6,.8,4.3],[4,.75,3.5]];
const toeEnds=i=>{const [x,r,l]=TOES[i];return [V(10+x,r+.3,13),V(10+x*1.08,r+.2,13+l),r];};
function limbPoint(ends,t,ph,lat){ const [a,b,r]=ends, p=a.clone().lerp(b,t), ax=b.clone().sub(a).normalize();
  const u=lat.clone().addScaledVector(ax,-lat.dot(ax)).normalize();
  const w=new THREE.Vector3().crossVectors(u,ax).normalize(); if(w.dot(lat===AL?FW:V(0,1,0))<0) w.negate();
  const rr=r*(1-.2*t); return {p:p.addScaledVector(u,rr*Math.sin(ph)).addScaledVector(w,rr*Math.cos(ph)), c:a.clone().lerp(b,t)}; }

/* ---------- point constructors. Each returns {p: surface position, c: inner reference} for the left side ---------- */
const mk=(p,c)=>({p,c});
const torsoAt=(y,x,front)=>{ const [,w,f,b]=interp(TORSO,y), r=Math.min(Math.abs(x)/w,.985);
  const z=(front?f:-b)*Math.pow(1-Math.pow(r,2.4),1/2.4); return mk(V(Math.min(x,w*.985),y,z),V(x*.6,y,0)); };
const Tf=(y,x)=>torsoAt(y,x,true), Tb=(y,x)=>torsoAt(y,x,false);
const Ts=(y,t)=>mk(torso(y,t*D),V(0,y,0));
const A=(s,ph)=>mk(arm(s,ph*D),armAxis(s));
const H=(s,u,face)=>{ const [,l,a]=interp(ARM,s), r=Math.min(Math.abs(u)/l,.96);
  const p=armAxis(s).addScaledVector(AL,u).addScaledVector(FW,face*a*Math.pow(1-Math.pow(r,2.3),1/2.3));
  return mk(p,armAxis(s).addScaledVector(AL,u)); };
const F=(i,t,ph)=>limbPoint(fingerEnds(i),t,ph*D,AL);
const L=(y,ph)=>mk(leg(y,ph*D),legC(y));
const Ft=(z,ph)=>mk(foot(z,ph*D),V(10,interp(FOOT,z)[2]/2,z));
const Toe=(i,t,ph)=>limbPoint(toeEnds(i),t,ph*D,V(1,0,0));
const face=(x,y)=>{ const k=hk(y), r=Math.min(Math.abs(x)/(HRX*k),.98);
  return mk(V(x,y,HRZ*k*Math.sqrt(1-r*r)),V(0,y,0)); };
const Hs=(y,t)=>mk(head(y,t*D),V(0,Math.min(y,170),0));
const N=(y,t)=>mk(neck(y,t*D),V(0,y,-.8));
// scalp: x = lateral cm, c = cun behind the front hairline (12 cun to the back hairline)
const Sc=(x,c)=>{ const b=(35+15*c)*D, r=pw(Math.cos(b),2/HP), up=pw(Math.sin(b),2/HP);
  const xx=Math.min(x,HRX*Math.abs(r)*.95), q=Math.sqrt(Math.max(0,r*r-(xx/HRX)**2));
  return mk(V(xx,HC+HRY*up,HRZ*q*sg(r)),V(0,HC,0)); };

/* ---------- point table ---------- */
const CH={
 LU:["Lung","#3d7fd9"],LI:["Large Intestine","#d98a1f"],ST:["Stomach","#b8860b"],SP:["Spleen","#a8662b"],HT:["Heart","#d6455d"],
 SI:["Small Intestine","#e06a3b"],BL:["Bladder","#2f6fb0"],KI:["Kidney","#4756b8"],PC:["Pericardium","#b0437f"],SJ:["San Jiao","#8a5cc7"],
 GB:["Gallbladder","#3f8f4a"],LR:["Liver","#5f8a2a"],GV:["Governing Vessel","#c23b3b"],CV:["Conception Vessel","#0f8a8a"],EX:["Extra","#7a7a7a"]};
const W=n=>56-2.17*n;              // forearm: n cun above the wrist crease
const ys=a=>a.map(y=>()=>y);
const T={};
T.LU=[Tf(138,14),Tf(141,14),A(15,55),A(17.5,55),A(30,35),A(W(7),50),A(W(1.5),85),A(W(1),62),A(W(0),55),H(60.5,3.9,1),F(0,.9,90)];
T.LI=[F(1,.9,100),F(1,.1,100),H(62.8,3.5,-1),H(60.5,3.4,-1),A(56,112),A(W(3),115),A(W(5),115),A(38.7,115),A(36.5,112),A(34.3,110),A(30,100),A(27.5,110),A(22.7,108),A(13,100),A(1.5,65),Tb(144.8,13.5),N(148,70),N(150.5,62),face(.9,156.4),face(1.8,158)];
T.ST=[face(3,161.9),face(3,160.7),face(3,157.7),face(2.9,155),face(4.3,154),Hs(156,60),Hs(160,74),Hs(170.5,52),N(149,35),N(146,30),
  Tf(142.5,4),Tf(143,10),Tf(140.5,10),Tf(137.5,10),Tf(134.5,10),Tf(132,10),Tf(129,10),Tf(125.5,10),
  Tf(120.6,5),Tf(118,5),Tf(115.4,5),Tf(112.8,5),Tf(110.2,5),Tf(107.6,5),Tf(105,5),Tf(101.8,5),Tf(98.6,5),Tf(95.4,5),Tf(92.2,5),Tf(89,5),
  L(84,18),L(66,35),L(59.5,35),L(57.3,38),L(49,30),L(41.2,30),L(33.4,30),L(28.2,30),L(25.6,32),L(28.2,48),L(8,5),Ft(5,8),Ft(10.5,12),Toe(1,.1,35),Toe(1,.85,70)];
T.SP=[Toe(0,.85,-60),Toe(0,.15,-90),Ft(11,-75),Ft(7,-75),Ft(2.5,-60),L(15.8,-75),L(23.6,-75),L(35.5,-75),L(43.5,-72),L(57.3,-42),L(70,-52),Tf(89,9),Tf(91,10),Tf(101,10),Tf(105,10),Tf(112.8,10),Tf(125.5,15),Tf(129,14.8),Tf(132.5,14.8),Tf(136,14.8),Ts(122,90)];
T.HT=[A(8,-90),A(22.7,-65),A(30,-65),A(W(1.5),-48),A(W(1),-48),A(W(.5),-48),A(W(0),-48),H(62,-1.8,1),F(4,.9,80)];
T.SI=[F(4,.9,-100),F(4,.1,-90),H(63.5,-4.2,-1),H(58,-3,-1),A(56,-115),A(W(1),-140),A(W(5),-110),A(30,-125),Tb(133,16),Tb(142,16),Tb(137,11),Tb(142.3,11),Tb(142.7,7.5),Tb(145,7.6),Tb(147,5),N(150,100),N(152.3,78),face(4.7,158.5),Hs(161,82)];
const spine=[145,142.7,140.3,137.8,135.3,132.8,130.2,125,122.2,119.4,116.4,113.3,110,106.7,103.3,100,97.5,95,92.5,90]; // BL11..BL30
const outer=[142.7,140.3,137.8,135.3,132.8,130.2,125,122.2,119.4,116.4,113.3,110,95,90]; // BL41..BL54
T.BL=[face(1.3,163),face(1.5,165.4),Sc(1.1,.5),Sc(1.9,.5),Sc(1.9,1),Sc(1.9,2.5),Sc(1.9,4),Sc(1.9,5.5),Sc(1.6,9.5),Hs(156,158),
  ...spine.map(y=>Tb(y,3.8)),Tb(97,2.2),Tb(94.5,2),Tb(92,1.9),Tb(89.5,1.8),Tb(86,1.4),
  L(81,180),L(67,180),L(51,145),L(49,145),L(49,180),...outer.map(y=>Tb(y,7.6)),
  L(44,180),L(36,180),L(28.2,180),L(25,152),L(14.8,145),L(7.5,135),Ft(-3.5,105),Ft(0,92),Ft(2.5,100),Ft(7,105),Ft(11.5,105),Toe(4,.1,90),Toe(4,.85,85)];
T.KI=[Ft(9,180),Ft(5,-95),L(8,-135),L(6.5,-130),Ft(-3,-80),Ft(0,-75),L(13.2,-125),L(13.2,-100),L(21,-115),L(49,-130),
  ...[89,92.2,95.4,98.6,101.8,105,110.2,112.8,115.4,118,120.6].map(y=>Tf(y,1.3)),...[125.5,129,132,134.5,137.5,140.5].map(y=>Tf(y,5))];
T.PC=[Tf(129,12.3),A(13,5),A(30,-18),A(W(5),0),A(W(3),0),A(W(2),0),A(W(0),0),H(61.5,0,1),F(2,.98,0)];
T.SJ=[F(3,.9,-100),H(65.3,-1.9,-1),H(62.5,-1.9,-1),A(56,-170),A(W(2),180),A(W(3),180),A(W(3),-155),A(W(4),180),A(W(7),180),A(27.6,180),A(25,180),A(19,170),A(12,150),A(2,128),Tb(145,10),N(152,125),Hs(158,108),Hs(161,113),Hs(164.3,112),Hs(167,96),Hs(163,80),Hs(165,72),face(4.8,165.3)];
T.GB=[face(4.8,163.2),Hs(159.3,80),Hs(165,68),Hs(170,62),Hs(168.5,66),Hs(167.2,70),Hs(165.5,76),Hs(167.5,92),Hs(168,106),Hs(166,126),Hs(162,128),Hs(157.5,120),
  Sc(3.8,.5),face(3,167.8),Sc(2.9,.5),Sc(2.9,2),Sc(2.9,3),Sc(2.9,4.5),Sc(2.9,9.5),Hs(156.5,142),Tb(147,9.5),Ts(128,80),Ts(127,62),Tf(122,10),Ts(114,115),Ts(105,92),Tf(97,12.5),Tf(95,13.8),Ts(93,70),Ts(88,125),
  L(64,90),L(59.8,90),L(52,95),L(43,68),L(25.2,115),L(25.2,80),L(20,80),L(17.4,80),L(14.8,90),Ft(2,60),Ft(8.5,45),Ft(10.5,45),Toe(3,.1,45),Toe(3,.85,80)];
T.LR=[Toe(0,.85,60),Toe(0,.12,75),Ft(10,-20),Ft(1.5,-38),L(21,-62),L(26,-62),L(43,-98),L(49,-95),L(57,-75),L(76,-45),L(80,-38),Tf(89,6.3),Ts(113,68),Tf(125.5,10)];
T.GV=[Tb(85,0),Tb(89,0),Tb(103.3,0),Tb(110,0),Tb(113.3,0),Tb(119.4,0),Tb(122.2,0),Tb(125,0),Tb(130.2,0),Tb(132.8,0),Tb(135.3,0),Tb(140.3,0),Tb(145,0),Tb(147,0),
  Hs(156,180),Hs(158.5,180),Sc(0,9.5),Sc(0,8),Sc(0,6.5),Sc(0,5),Sc(0,3.5),Sc(0,2),Sc(0,1),Sc(0,.5),face(0,159),face(0,156.4),face(0,155.7),face(0,155.2)];
T.CV=[Tb(84,0),...[89,92.2,95.4,98.6,101.1,102.4,105,107.6,110.2,112.8,115.4,118,120.6,123.2,126,129,132,134.5,137.5,140,142.5].map(y=>Tf(y,0)),N(150,0),face(0,153.8)];
const EXTRA={YINTANG:["Yintang",face(0,165.3),true],TAIYANG:["Taiyang",Hs(164,60)],ANMIAN:["Anmian",Hs(157,118)],DINGCHUAN:["Dingchuan",Tb(147,1.4)]};
const ALIAS={LU:"LU",LI:"LI",ST:"ST",SP:"SP",HT:"HT",HE:"HT",H:"HT",SI:"SI",BL:"BL",UB:"BL",KI:"KI",KD:"KI",K:"KI",PC:"PC",P:"PC",PE:"PC",SJ:"SJ",TE:"SJ",TH:"SJ",TB:"SJ",GB:"GB",LR:"LR",LV:"LR",LIV:"LR",GV:"GV",DU:"GV",CV:"CV",REN:"CV",RN:"CV"};

/* ---------- point names: Chinese | pinyin | Japanese | romaji | English ---------- */
const NAMES={};
`#LU
中府|Zhōngfǔ|中府|Chūfu|Central Treasury
云门|Yúnmén|雲門|Unmon|Cloud Gate
天府|Tiānfǔ|天府|Tenpu|Celestial Storehouse
侠白|Xiábái|俠白|Kyōhaku|Guarding White
尺泽|Chǐzé|尺沢|Shakutaku|Cubit Marsh
孔最|Kǒngzuì|孔最|Kōsai|Collection Hole
列缺|Lièquē|列欠|Rekketsu|Broken Sequence
经渠|Jīngqú|経渠|Keikyo|Channel Ditch
太渊|Tàiyuān|太淵|Taien|Great Abyss
鱼际|Yújì|魚際|Gyosai|Fish Border
少商|Shàoshāng|少商|Shōshō|Lesser Shang
#LI
商阳|Shāngyáng|商陽|Shōyō|Shang Yang
二间|Èrjiān|二間|Jikan|Second Space
三间|Sānjiān|三間|Sankan|Third Space
合谷|Hégǔ|合谷|Gōkoku|Joining Valley
阳溪|Yángxī|陽渓|Yōkei|Yang Stream
偏历|Piānlì|偏歴|Henreki|Veering Passage
温溜|Wēnliū|温溜|Onru|Warm Flow
下廉|Xiàlián|下廉|Geren|Lower Ridge
上廉|Shànglián|上廉|Jōren|Upper Ridge
手三里|Shǒusānlǐ|手三里|Te-sanri|Arm Three Li
曲池|Qūchí|曲池|Kyokuchi|Pool at the Bend
肘髎|Zhǒuliáo|肘髎|Chūryō|Elbow Bone Hole
手五里|Shǒuwǔlǐ|手五里|Te-gori|Arm Five Li
臂臑|Bìnào|臂臑|Hiju|Upper Arm
肩髃|Jiānyú|肩髃|Kengū|Shoulder Bone
巨骨|Jùgǔ|巨骨|Kokotsu|Great Bone
天鼎|Tiāndǐng|天鼎|Tentei|Celestial Tripod
扶突|Fútū|扶突|Futotsu|Protuberance Assistant
口禾髎|Kǒuhéliáo|禾髎|Karyō|Grain Bone Hole
迎香|Yíngxiāng|迎香|Geikō|Welcome Fragrance
#ST
承泣|Chéngqì|承泣|Shōkyū|Tear Container
四白|Sìbái|四白|Shihaku|Four Whites
巨髎|Jùliáo|巨髎|Koryō|Great Bone Hole
地仓|Dìcāng|地倉|Chisō|Earth Granary
大迎|Dàyíng|大迎|Daigei|Great Reception
颊车|Jiáchē|頬車|Kyōsha|Jaw Bone
下关|Xiàguān|下関|Gekan|Below the Joint
头维|Tóuwéi|頭維|Zui|Head Corner
人迎|Rényíng|人迎|Jingei|Man's Prognosis
水突|Shuǐtū|水突|Suitotsu|Water Prominence
气舍|Qìshè|気舎|Kisha|Qi Abode
缺盆|Quēpén|欠盆|Ketsubon|Empty Basin
气户|Qìhù|気戸|Kiko|Qi Door
库房|Kùfáng|庫房|Kobō|Storeroom
屋翳|Wūyì|屋翳|Okuei|Roof Screen
膺窗|Yīngchuāng|膺窓|Yōsō|Breast Window
乳中|Rǔzhōng|乳中|Nyūchū|Breast Center
乳根|Rǔgēn|乳根|Nyūkon|Breast Root
不容|Bùróng|不容|Fuyō|Not Contained
承满|Chéngmǎn|承満|Shōman|Assuming Fullness
梁门|Liángmén|梁門|Ryōmon|Beam Gate
关门|Guānmén|関門|Kanmon|Pass Gate
太乙|Tàiyǐ|太乙|Taiitsu|Supreme Unity
滑肉门|Huáròumén|滑肉門|Katsunikumon|Slippery Flesh Gate
天枢|Tiānshū|天枢|Tensū|Celestial Pivot
外陵|Wàilíng|外陵|Gairyō|Outer Mound
大巨|Dàjù|大巨|Daiko|Great Gigantic
水道|Shuǐdào|水道|Suidō|Waterway
归来|Guīlái|帰来|Kirai|Return
气冲|Qìchōng|気衝|Kishō|Surging Qi
髀关|Bìguān|髀関|Hikan|Thigh Joint
伏兔|Fútù|伏兎|Fukuto|Crouching Rabbit
阴市|Yīnshì|陰市|Inshi|Yin Market
梁丘|Liángqiū|梁丘|Ryōkyū|Beam Hill
犊鼻|Dúbí|犢鼻|Tokubi|Calf's Nose
足三里|Zúsānlǐ|足三里|Ashi-sanri|Leg Three Li
上巨虚|Shàngjùxū|上巨虚|Jōkokyo|Upper Great Hollow
条口|Tiáokǒu|条口|Jōkō|Line Opening
下巨虚|Xiàjùxū|下巨虚|Gekokyo|Lower Great Hollow
丰隆|Fēnglóng|豊隆|Hōryū|Abundant Bulge
解溪|Jiěxī|解渓|Kaikei|Ravine Divide
冲阳|Chōngyáng|衝陽|Shōyō|Surging Yang
陷谷|Xiàngǔ|陥谷|Kankoku|Sunken Valley
内庭|Nèitíng|内庭|Naitei|Inner Court
厉兑|Lìduì|厲兌|Reida|Strict Exchange
#SP
隐白|Yǐnbái|隠白|Inpaku|Hidden White
大都|Dàdū|大都|Daito|Great Metropolis
太白|Tàibái|太白|Taihaku|Supreme White
公孙|Gōngsūn|公孫|Kōson|Grandfather Grandson
商丘|Shāngqiū|商丘|Shōkyū|Shang Hill
三阴交|Sānyīnjiāo|三陰交|San'inkō|Three Yin Intersection
漏谷|Lòugǔ|漏谷|Rōkoku|Leaking Valley
地机|Dìjī|地機|Chiki|Earth Pivot
阴陵泉|Yīnlíngquán|陰陵泉|Inryōsen|Yin Mound Spring
血海|Xuèhǎi|血海|Kekkai|Sea of Blood
箕门|Jīmén|箕門|Kimon|Winnower Gate
冲门|Chōngmén|衝門|Shōmon|Surging Gate
府舍|Fǔshè|府舎|Fusha|Bowel Abode
腹结|Fùjié|腹結|Fukketsu|Abdominal Bind
大横|Dàhéng|大横|Daiō|Great Horizontal
腹哀|Fù'āi|腹哀|Fukuai|Abdominal Lament
食窦|Shídòu|食竇|Shokutoku|Food Hole
天溪|Tiānxī|天渓|Tenkei|Celestial Ravine
胸乡|Xiōngxiāng|胸郷|Kyōkyō|Chest Village
周荣|Zhōuróng|周栄|Shūei|All-round Flourishing
大包|Dàbāo|大包|Daihō|Great Embracement
#HT
极泉|Jíquán|極泉|Kyokusen|Highest Spring
青灵|Qīnglíng|青霊|Seirei|Green Spirit
少海|Shàohǎi|少海|Shōkai|Lesser Sea
灵道|Língdào|霊道|Reidō|Spirit Path
通里|Tōnglǐ|通里|Tsūri|Connecting Li
阴郄|Yīnxì|陰郄|Ingeki|Yin Cleft
神门|Shénmén|神門|Shinmon|Spirit Gate
少府|Shàofǔ|少府|Shōfu|Lesser Storehouse
少冲|Shàochōng|少衝|Shōshō|Lesser Surge
#SI
少泽|Shàozé|少沢|Shōtaku|Lesser Marsh
前谷|Qiángǔ|前谷|Zenkoku|Front Valley
后溪|Hòuxī|後渓|Gokei|Back Stream
腕骨|Wàngǔ|腕骨|Wankotsu|Wrist Bone
阳谷|Yánggǔ|陽谷|Yōkoku|Yang Valley
养老|Yǎnglǎo|養老|Yōrō|Nursing the Aged
支正|Zhīzhèng|支正|Shisei|Branch to the Correct
小海|Xiǎohǎi|小海|Shōkai|Small Sea
肩贞|Jiānzhēn|肩貞|Kentei|True Shoulder
臑俞|Nàoshū|臑兪|Juyu|Upper Arm Point
天宗|Tiānzōng|天宗|Tensō|Celestial Gathering
秉风|Bǐngfēng|秉風|Heifū|Grasping the Wind
曲垣|Qūyuán|曲垣|Kyokuen|Crooked Wall
肩外俞|Jiānwàishū|肩外兪|Kengaiyu|Outer Shoulder Point
肩中俞|Jiānzhōngshū|肩中兪|Kenchūyu|Central Shoulder Point
天窗|Tiānchuāng|天窓|Tensō|Celestial Window
天容|Tiānróng|天容|Ten'yō|Celestial Countenance
颧髎|Quánliáo|顴髎|Kenryō|Cheek Bone Hole
听宫|Tīnggōng|聴宮|Chōkyū|Auditory Palace
#BL
睛明|Jīngmíng|睛明|Seimei|Bright Eyes
攒竹|Cuánzhú|攢竹|Sanchiku|Gathered Bamboo
眉冲|Méichōng|眉衝|Bishō|Eyebrow Surge
曲差|Qūchā|曲差|Kyokusa|Deviating Turn
五处|Wǔchù|五処|Gosho|Fifth Place
承光|Chéngguāng|承光|Shōkō|Light Guard
通天|Tōngtiān|通天|Tsūten|Celestial Connection
络却|Luòquè|絡却|Rakkyaku|Declining Connection
玉枕|Yùzhěn|玉枕|Gyokuchin|Jade Pillow
天柱|Tiānzhù|天柱|Tenchū|Celestial Pillar
大杼|Dàzhù|大杼|Daijo|Great Shuttle
风门|Fēngmén|風門|Fūmon|Wind Gate
肺俞|Fèishū|肺兪|Haiyu|Lung Point
厥阴俞|Juéyīnshū|厥陰兪|Ketsuin'yu|Jueyin Point
心俞|Xīnshū|心兪|Shin'yu|Heart Point
督俞|Dūshū|督兪|Tokuyu|Governing Point
膈俞|Géshū|膈兪|Kakuyu|Diaphragm Point
肝俞|Gānshū|肝兪|Kan'yu|Liver Point
胆俞|Dǎnshū|胆兪|Tan'yu|Gallbladder Point
脾俞|Píshū|脾兪|Hiyu|Spleen Point
胃俞|Wèishū|胃兪|Iyu|Stomach Point
三焦俞|Sānjiāoshū|三焦兪|Sanshōyu|San Jiao Point
肾俞|Shènshū|腎兪|Jin'yu|Kidney Point
气海俞|Qìhǎishū|気海兪|Kikaiyu|Sea of Qi Point
大肠俞|Dàchángshū|大腸兪|Daichōyu|Large Intestine Point
关元俞|Guānyuánshū|関元兪|Kangen'yu|Origin Pass Point
小肠俞|Xiǎochángshū|小腸兪|Shōchōyu|Small Intestine Point
膀胱俞|Pángguāngshū|膀胱兪|Bōkōyu|Bladder Point
中膂俞|Zhōnglǚshū|中膂兪|Chūryoyu|Central Backbone Point
白环俞|Báihuánshū|白環兪|Hakkan'yu|White Ring Point
上髎|Shàngliáo|上髎|Jōryō|Upper Bone Hole
次髎|Cìliáo|次髎|Jiryō|Second Bone Hole
中髎|Zhōngliáo|中髎|Chūryō|Middle Bone Hole
下髎|Xiàliáo|下髎|Geryō|Lower Bone Hole
会阳|Huìyáng|会陽|Eyō|Meeting of Yang
承扶|Chéngfú|承扶|Shōfu|Hold and Support
殷门|Yīnmén|殷門|Inmon|Gate of Abundance
浮郄|Fúxì|浮郄|Fugeki|Superficial Cleft
委阳|Wěiyáng|委陽|Iyō|Bend Yang
委中|Wěizhōng|委中|Ichū|Bend Middle
附分|Fùfēn|附分|Fubun|Attached Branch
魄户|Pòhù|魄戸|Hakko|Po Door
膏肓|Gāohuāng|膏肓|Kōkō|Vital Region Point
神堂|Shéntáng|神堂|Shindō|Spirit Hall
譩譆|Yìxǐ|譩譆|Iki|Yixi (sigh sound)
膈关|Géguān|膈関|Kakukan|Diaphragm Pass
魂门|Húnmén|魂門|Konmon|Hun Gate
阳纲|Yánggāng|陽綱|Yōkō|Yang Headrope
意舍|Yìshè|意舎|Isha|Reflection Abode
胃仓|Wèicāng|胃倉|Isō|Stomach Granary
肓门|Huāngmén|肓門|Kōmon|Huang Gate
志室|Zhìshì|志室|Shishitsu|Will Chamber
胞肓|Bāohuāng|胞肓|Hōkō|Bladder Huang
秩边|Zhìbiān|秩辺|Chippen|Sequential Limit
合阳|Héyáng|合陽|Gōyō|Yang Union
承筋|Chéngjīn|承筋|Shōkin|Sinew Support
承山|Chéngshān|承山|Shōzan|Mountain Support
飞扬|Fēiyáng|飛揚|Hiyō|Taking Flight
跗阳|Fūyáng|跗陽|Fuyō|Instep Yang
昆仑|Kūnlún|崑崙|Konron|Kunlun Mountains
仆参|Púcān|僕参|Bokushin|Subservient Visitor
申脉|Shēnmài|申脈|Shinmyaku|Extending Vessel
金门|Jīnmén|金門|Kinmon|Metal Gate
京骨|Jīnggǔ|京骨|Keikotsu|Capital Bone
束骨|Shùgǔ|束骨|Sokkotsu|Bundle Bone
足通谷|Zútōnggǔ|足通谷|Ashi-tsūkoku|Foot Valley Passage
至阴|Zhìyīn|至陰|Shiin|Reaching Yin
#KI
涌泉|Yǒngquán|湧泉|Yūsen|Gushing Spring
然谷|Rángǔ|然谷|Nenkoku|Blazing Valley
太溪|Tàixī|太渓|Taikei|Great Ravine
大钟|Dàzhōng|大鍾|Daishō|Large Goblet
水泉|Shuǐquán|水泉|Suisen|Water Spring
照海|Zhàohǎi|照海|Shōkai|Shining Sea
复溜|Fùliū|復溜|Fukuryū|Returning Current
交信|Jiāoxìn|交信|Kōshin|Intersection Reach
筑宾|Zhùbīn|築賓|Chikuhin|Guest House
阴谷|Yīngǔ|陰谷|Inkoku|Yin Valley
横骨|Hénggǔ|横骨|Ōkotsu|Pubic Bone
大赫|Dàhè|大赫|Daikaku|Great Manifestation
气穴|Qìxué|気穴|Kiketsu|Qi Point
四满|Sìmǎn|四満|Shiman|Fourfold Fullness
中注|Zhōngzhù|中注|Chūchū|Central Flow
肓俞|Huāngshū|肓兪|Kōyu|Huang Point
商曲|Shāngqū|商曲|Shōkyoku|Shang Bend
石关|Shíguān|石関|Sekikan|Stone Pass
阴都|Yīndū|陰都|Into|Yin Metropolis
腹通谷|Fùtōnggǔ|腹通谷|Hara-tsūkoku|Abdomen Valley Passage
幽门|Yōumén|幽門|Yūmon|Dark Gate
步廊|Bùláng|歩廊|Horō|Corridor Walk
神封|Shénfēng|神封|Shinpō|Spirit Seal
灵墟|Língxū|霊墟|Reikyo|Spirit Ruins
神藏|Shéncáng|神蔵|Shinzō|Spirit Storehouse
彧中|Yùzhōng|彧中|Wakuchū|Lively Center
俞府|Shūfǔ|兪府|Yufu|Point Mansion
#PC
天池|Tiānchí|天池|Tenchi|Celestial Pool
天泉|Tiānquán|天泉|Tensen|Celestial Spring
曲泽|Qūzé|曲沢|Kyokutaku|Marsh at the Bend
郄门|Xìmén|郄門|Gekimon|Cleft Gate
间使|Jiānshǐ|間使|Kanshi|Intermediary Courier
内关|Nèiguān|内関|Naikan|Inner Pass
大陵|Dàlíng|大陵|Dairyō|Great Mound
劳宫|Láogōng|労宮|Rōkyū|Palace of Toil
中冲|Zhōngchōng|中衝|Chūshō|Central Surge
#SJ
关冲|Guānchōng|関衝|Kanshō|Passage Surge
液门|Yèmén|液門|Ekimon|Humor Gate
中渚|Zhōngzhǔ|中渚|Chūsho|Central Islet
阳池|Yángchí|陽池|Yōchi|Yang Pool
外关|Wàiguān|外関|Gaikan|Outer Pass
支沟|Zhīgōu|支溝|Shikō|Branch Ditch
会宗|Huìzōng|会宗|Esō|Convergence and Gathering
三阳络|Sānyángluò|三陽絡|San'yōraku|Three Yang Connection
四渎|Sìdú|四瀆|Shitoku|Four Rivers
天井|Tiānjǐng|天井|Tensei|Celestial Well
清冷渊|Qīnglěngyuān|清冷淵|Seireien|Clear Cold Abyss
消泺|Xiāoluò|消濼|Shōreki|Dispersing Riverbed
臑会|Nàohuì|臑会|Jue|Upper Arm Convergence
肩髎|Jiānliáo|肩髎|Kenryō|Shoulder Bone Hole
天髎|Tiānliáo|天髎|Tenryō|Celestial Bone Hole
天牖|Tiānyǒu|天牖|Ten'yū|Window of Heaven
翳风|Yìfēng|翳風|Eifū|Wind Screen
瘛脉|Chìmài|瘈脈|Keimyaku|Spasm Vessel
颅息|Lúxī|顱息|Rosoku|Skull Rest
角孙|Jiǎosūn|角孫|Kakuson|Angle Vertex
耳门|Ěrmén|耳門|Jimon|Ear Gate
耳和髎|Ěrhéliáo|和髎|Waryō|Ear Harmony Bone Hole
丝竹空|Sīzhúkōng|糸竹空|Shichikukū|Silk Bamboo Hole
#GB
瞳子髎|Tóngzǐliáo|瞳子髎|Dōshiryō|Pupil Bone Hole
听会|Tīnghuì|聴会|Chōe|Auditory Convergence
上关|Shàngguān|上関|Jōkan|Above the Joint
颔厌|Hànyàn|頷厭|Gan'en|Forehead Fullness
悬颅|Xuánlú|懸顱|Kenro|Suspended Skull
悬厘|Xuánlí|懸釐|Kenri|Suspended Tuft
曲鬓|Qūbìn|曲鬢|Kyokubin|Temporal Hairline Curve
率谷|Shuàigǔ|率谷|Sokkoku|Valley Lead
天冲|Tiānchōng|天衝|Tenshō|Celestial Surge
浮白|Fúbái|浮白|Fuhaku|Floating White
头窍阴|Tóuqiàoyīn|頭竅陰|Atama-kyōin|Head Portal Yin
完骨|Wángǔ|完骨|Kankotsu|Mastoid Process
本神|Běnshén|本神|Honjin|Root Spirit
阳白|Yángbái|陽白|Yōhaku|Yang White
头临泣|Tóulínqì|頭臨泣|Atama-rinkyū|Head Overlooking Tears
目窗|Mùchuāng|目窓|Mokusō|Window of the Eye
正营|Zhèngyíng|正営|Shōei|Upright Construction
承灵|Chénglíng|承霊|Shōrei|Spirit Support
脑空|Nǎokōng|脳空|Nōkū|Brain Hollow
风池|Fēngchí|風池|Fūchi|Wind Pool
肩井|Jiānjǐng|肩井|Kensei|Shoulder Well
渊腋|Yuānyè|淵腋|En'eki|Armpit Abyss
辄筋|Zhéjīn|輒筋|Chōkin|Sinew Seat
日月|Rìyuè|日月|Jitsugetsu|Sun and Moon
京门|Jīngmén|京門|Keimon|Capital Gate
带脉|Dàimài|帯脈|Taimyaku|Girdling Vessel
五枢|Wǔshū|五枢|Gosū|Fifth Pivot
维道|Wéidào|維道|Idō|Linking Path
居髎|Jūliáo|居髎|Kyoryō|Squatting Bone Hole
环跳|Huántiào|環跳|Kanchō|Jumping Circle
风市|Fēngshì|風市|Fūshi|Wind Market
中渎|Zhōngdú|中瀆|Chūtoku|Central River
膝阳关|Xīyángguān|膝陽関|Hiza-yōkan|Knee Yang Joint
阳陵泉|Yánglíngquán|陽陵泉|Yōryōsen|Yang Mound Spring
阳交|Yángjiāo|陽交|Yōkō|Yang Intersection
外丘|Wàiqiū|外丘|Gaikyū|Outer Hill
光明|Guāngmíng|光明|Kōmei|Bright Light
阳辅|Yángfǔ|陽輔|Yōho|Yang Assistance
悬钟|Xuánzhōng|懸鍾|Kenshō|Suspended Bell
丘墟|Qiūxū|丘墟|Kyūkyo|Hill Ruins
足临泣|Zúlínqì|足臨泣|Ashi-rinkyū|Foot Overlooking Tears
地五会|Dìwǔhuì|地五会|Chigoe|Earth Five Meetings
侠溪|Xiáxī|俠渓|Kyōkei|Pinched Ravine
足窍阴|Zúqiàoyīn|足竅陰|Ashi-kyōin|Foot Portal Yin
#LR
大敦|Dàdūn|大敦|Daiton|Large Mound
行间|Xíngjiān|行間|Kōkan|Moving Between
太冲|Tàichōng|太衝|Taishō|Great Surge
中封|Zhōngfēng|中封|Chūhō|Mound Center
蠡沟|Lígōu|蠡溝|Reikō|Woodworm Canal
中都|Zhōngdū|中都|Chūto|Central Metropolis
膝关|Xīguān|膝関|Shitsukan|Knee Joint
曲泉|Qūquán|曲泉|Kyokusen|Spring at the Bend
阴包|Yīnbāo|陰包|Inpō|Yin Bladder
足五里|Zúwǔlǐ|足五里|Ashi-gori|Leg Five Li
阴廉|Yīnlián|陰廉|Inren|Yin Corner
急脉|Jímài|急脈|Kyūmyaku|Urgent Pulse
章门|Zhāngmén|章門|Shōmon|Camphorwood Gate
期门|Qīmén|期門|Kimon|Cycle Gate
#GV
长强|Chángqiáng|長強|Chōkyō|Long Strong
腰俞|Yāoshū|腰兪|Yōyu|Lumbar Point
腰阳关|Yāoyángguān|腰陽関|Koshi-yōkan|Lumbar Yang Pass
命门|Mìngmén|命門|Meimon|Life Gate
悬枢|Xuánshū|懸枢|Kensū|Suspended Pivot
脊中|Jǐzhōng|脊中|Sekichū|Spinal Center
中枢|Zhōngshū|中枢|Chūsū|Central Pivot
筋缩|Jīnsuō|筋縮|Kinshuku|Sinew Contraction
至阳|Zhìyáng|至陽|Shiyō|Reaching Yang
灵台|Língtái|霊台|Reidai|Spirit Tower
神道|Shéndào|神道|Shindō|Spirit Path
身柱|Shēnzhù|身柱|Shinchū|Body Pillar
陶道|Táodào|陶道|Tōdō|Kiln Path
大椎|Dàzhuī|大椎|Daitsui|Great Hammer
哑门|Yǎmén|瘂門|Amon|Mute's Gate
风府|Fēngfǔ|風府|Fūfu|Wind Mansion
脑户|Nǎohù|脳戸|Nōko|Brain Door
强间|Qiángjiān|強間|Kyōkan|Unyielding Space
后顶|Hòudǐng|後頂|Gochō|Behind the Vertex
百会|Bǎihuì|百会|Hyakue|Hundred Meetings
前顶|Qiándǐng|前頂|Zenchō|Before the Vertex
囟会|Xìnhuì|顖会|Shin'e|Fontanelle Meeting
上星|Shàngxīng|上星|Jōsei|Upper Star
神庭|Shéntíng|神庭|Shintei|Spirit Court
素髎|Sùliáo|素髎|Soryō|White Bone Hole
水沟|Shuǐgōu|水溝|Suikō|Water Trough
兑端|Duìduān|兌端|Datan|Extremity of the Mouth
龈交|Yínjiāo|齦交|Ginkō|Gum Intersection
#CV
会阴|Huìyīn|会陰|Ein|Meeting of Yin
曲骨|Qūgǔ|曲骨|Kyokkotsu|Curved Bone
中极|Zhōngjí|中極|Chūkyoku|Central Pole
关元|Guānyuán|関元|Kangen|Origin Pass
石门|Shímén|石門|Sekimon|Stone Gate
气海|Qìhǎi|気海|Kikai|Sea of Qi
阴交|Yīnjiāo|陰交|Inkō|Yin Intersection
神阙|Shénquè|神闕|Shinketsu|Spirit Gate Tower
水分|Shuǐfēn|水分|Suibun|Water Divide
下脘|Xiàwǎn|下脘|Gekan|Lower Stomach Duct
建里|Jiànlǐ|建里|Kenri|Interior Strengthening
中脘|Zhōngwǎn|中脘|Chūkan|Central Stomach Duct
上脘|Shàngwǎn|上脘|Jōkan|Upper Stomach Duct
巨阙|Jùquè|巨闕|Koketsu|Great Tower Gate
鸠尾|Jiūwěi|鳩尾|Kyūbi|Turtledove Tail
中庭|Zhōngtíng|中庭|Chūtei|Central Courtyard
膻中|Dànzhōng|膻中|Danchū|Chest Center
玉堂|Yùtáng|玉堂|Gyokudō|Jade Hall
紫宫|Zǐgōng|紫宮|Shikyū|Purple Palace
华盖|Huágài|華蓋|Kagai|Florid Canopy
璇玑|Xuánjī|璇璣|Senki|Jade Pivot
天突|Tiāntū|天突|Tentotsu|Celestial Chimney
廉泉|Liánquán|廉泉|Rensen|Ridge Spring
承浆|Chéngjiāng|承漿|Shōshō|Sauce Receptacle
#EX
印堂|Yìntáng|印堂|Indō|Hall of Impression
太阳|Tàiyáng|太陽|Taiyō|Supreme Yang
安眠|Ānmián|安眠|Anmin|Peaceful Sleep
定喘|Dìngchuǎn|定喘|Teizen|Calm Dyspnea`.split('\n').reduce((ch,row)=>{
  if(row[0]==='#'){ NAMES[ch=row.slice(1)]=[]; return ch; }
  const [zh,py,ja,ro,en]=row.split('|'); NAMES[ch].push({zh,py,ja,ro,en}); return ch;
},null);
const EXN={Yintang:0,Taiyang:1,Anmian:2,Dingchuan:3};
const nameOf=id=>{ if(id in EXN) return NAMES.EX[EXN[id]]; const m=id.match(/^([A-Z]+)(\d+)$/); return NAMES[m[1]][m[2]-1]; };

/* ---------- scene ---------- */
const stage=root.getElementById('stage'), svg=root.getElementById('overlay');
renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
stage.prepend(renderer.domElement);
const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(30,1,1,3000);
scene.add(new THREE.HemisphereLight(0xffffff,0x66706e,.85));
const key=new THREE.DirectionalLight(0xffffff,.35); key.position.set(.5,.6,1); camera.add(key); scene.add(camera);
skin=new THREE.MeshLambertMaterial({color:0xcfc2b4,side:THREE.DoubleSide});
body=new THREE.Group(); scene.add(body);

function surface(fn,u0,u1,nu,nv,mirror){
  const pos=[],idx=[];
  for(let i=0;i<=nu;i++){const u=lerp(u0,u1,i/nu); for(let j=0;j<=nv;j++){const p=fn(u,j/nv*Math.PI*2); pos.push(p.x*(mirror?-1:1),p.y,p.z);}}
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1; idx.push(a,b,a+1,b,b+1,a+1);}
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals();
  const m=new THREE.Mesh(g,skin); body.add(m); return m;
}
function ball(x,y,z,rx,ry,rz){const m=new THREE.Mesh(new THREE.SphereGeometry(1,18,14),skin); m.position.set(x,y,z); m.scale.set(rx,ry,rz); body.add(m);}
function capsule(a,b,r,mirror){ const f=x=>mirror?V(-x.x,x.y,x.z):x.clone(), p=f(a), q=f(b), d=q.clone().sub(p);
  const m=new THREE.Mesh(new THREE.CylinderGeometry(r*.8,r,d.length(),12,1,true),skin);
  m.position.copy(p).addScaledVector(d,.5); m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); body.add(m);
  ball(p.x,p.y,p.z,r,r,r); ball(q.x,q.y,q.z,r*.8,r*.8,r*.8); }
surface(torso,83,150,70,64);
surface(neck,143,160,8,32);
surface(head,HC-HRY,HC+HRY,48,48);
ball(0,159.3,8.6,1.15,2.5,1.5);
for(const s of [1,-1]){
  const m=s<0;
  ball(s*7.7,161.3,-.8,.9,2.8,1.8);
  ball(s*3,163.4,8.2,1.2,.6,.45);
  surface(arm,-3.5,67,80,32,m); surface(leg,3,94,80,36,m); surface(foot,-6,15,30,28,m);
  FINGERS.forEach((_,i)=>capsule(...fingerEnds(i),m));
  TOES.forEach((_,i)=>capsule(...toeEnds(i),m));
}
body.updateMatrixWorld(true);

controls=new OrbitControls(camera,renderer.domElement);
controls.screenSpacePanning=true; controls.minDistance=25; controls.maxDistance=800;
const homeDist=()=>{const a=camera.aspect, t=Math.tan(camera.fov*D/2); return Math.max(100/t, 52/(t*a));};
function view(az){ controls.target.set(0,88,0); const d=homeDist(); camera.position.set(Math.sin(az*D)*d,88,Math.cos(az*D)*d); controls.update(); dirty=true; }

/* ---------- parsing ---------- */
const ray=new THREE.Raycaster();
function snap(def){            // seat the point on the outermost nearby skin and find its outward normal
  const n=def.p.clone().sub(def.c).normalize();
  ray.set(def.p.clone().addScaledVector(n,3.5),n.clone().negate()); ray.far=4.2;
  const hit=ray.intersectObjects(body.children)[0];
  return {p:hit?hit.point.clone():def.p.clone(), n};
}
const flip=v=>V(-v.x,v.y,v.z);
function parse(text){
  const found=new Map(), bad=[];
  const add=(id,name,col,def,mid)=>{ if(!found.has(id)) found.set(id,{id,name,col,def,mid}); };
  const addCode=(ch,n)=>{ const d=T[ch][n-1]; const mid=ch==="GV"||ch==="CV"; add(ch+n,CH[ch][0],CH[ch][1],d,mid); };
  let rest=text.replace(/\b(yin\s?tang|tai\s?yang|an\s?mian|ding\s?chuan)\b/gi,m=>{const e=EXTRA[m.replace(/\s/g,'').toUpperCase()]; add(e[0],"Extra point",CH.EX[1],e[1],e[2]); return ' ';});
  rest=rest.replace(/\b([A-Za-z]{1,3})[ \t]*-?[ \t]*(\d{1,3})(?:[ \t]*(?:-|–|to)[ \t]*(?:\1[ \t]*)?(\d{1,3}))?\b/gi,(m,c,a,b)=>{
    const ch=ALIAS[c.toUpperCase()];
    if(!ch){bad.push(m.trim()); return ' ';}
    let lo=+a, hi=b?+b:+a; if(lo>hi)[lo,hi]=[hi,lo];
    if(lo<1||hi>T[ch].length){bad.push(`${m.trim()} (${ch} runs 1–${T[ch].length})`); return ' ';}
    for(let i=lo;i<=hi;i++) addCode(ch,i);
    return ' ';
  });
  for(const w of rest.split(/[\s,;.()]+/)){ // bare capitalised channel code = whole channel
    if(w.length>1&&w===w.toUpperCase()&&ALIAS[w]) T[ALIAS[w]].forEach((_,i)=>addCode(ALIAS[w],i+1));
  }
  return {points:[...found.values()],bad};
}

/* ---------- labels ---------- */
let full=false, side="both", markers=[], dirty=true, selected=null;
const NS="http://www.w3.org/2000/svg";
const el=(t,a)=>{const e=document.createElementNS(NS,t); for(const k in a) e.setAttribute(k,a[k]); return e;};
const input=root.getElementById('input'), list=root.getElementById('list');
if(initialPoints!==undefined) input.value=initialPoints;
function update(){
  const {points,bad}=parse(input.value);
  markers=[];
  for(const pt of points){
    const s=snap(pt.def);
    const sides=pt.mid?[0]:side==="both"?[1,-1]:[side==="left"?1:-1];
    for(const k of sides) markers.push({...pt,pos:k<0?flip(s.p):s.p,n:k<0?flip(s.n):s.n});
  }
  list.textContent='';
  for(const pt of points){
    const b=document.createElement('button'); b.className='item';
    const n=nameOf(pt.id);
    const location=POINT_LOCATIONS[pt.id];
    b.innerHTML=`<i style="background:${pt.col}"></i><div><b>${pt.id}</b> · ${n.en}</div><div class="names"><span lang="zh-Hans">${n.zh} ${n.py}</span> · <span lang="ja">${n.ja} ${n.ro}</span></div>`;
    const locationLabel=document.createElement('span');
    locationLabel.className='location';
    locationLabel.textContent=location.description+(location.status?'':' (source unverified)');
    b.append(locationLabel);
    b.onclick=()=>focusPoint(pt.id);
    list.append(b);
  }
  root.getElementById('unknown').textContent=bad.length?`Not recognised: ${bad.join(', ')}`:'';
  if(!points.length) list.innerHTML='<p style="padding-top:8px">Type a point such as HT7 to place it on the model.</p>';
  dirty=true;
}
function focusPoint(id){
  const m=markers.find(x=>x.id===id); if(!m) return; selected=id;
  const dir=m.n.clone(); dir.y*=.5; dir.normalize();
  controls.target.copy(m.pos); camera.position.copy(m.pos).addScaledVector(dir,90); controls.update(); dirty=true;
}
function visible(m){
  const to=camera.position.clone().sub(m.pos), dist=to.length(); to.divideScalar(dist);
  if(m.n.dot(to)<-.15) return false;
  ray.set(camera.position,to.clone().negate()); ray.far=dist-1.2;
  return ray.intersectObjects(body.children).length===0;
}
function draw(){
  const w=stage.clientWidth,h=stage.clientHeight; svg.setAttribute('width',w); svg.setAttribute('height',h);
  svg.textContent='';
  const lines=el('g',{}), dots=el('g',{}), labels=el('g',{}); svg.append(lines,dots,labels);
  const mid=V(0,controls.target.y,0).project(camera).x*.5*w+w/2;
  const shown=[];
  for(const m of markers){
    const q=m.pos.clone().project(camera); if(q.z>1) continue;
    const x=(q.x+1)*w/2, y=(1-q.y)*h/2; if(x<0||x>w||y<0||y>h) continue;
    const v=visible(m);
    dots.append(el('circle',v?{cx:x,cy:y,r:m.id===selected?6:4,fill:m.col,stroke:'#fff','stroke-width':1.5}
                           :{cx:x,cy:y,r:3,fill:'none',stroke:m.col,'stroke-width':1.5,opacity:.45}));
    if(v) shown.push({m,x,y});
  }
  const boxes=shown.map(s=>({x:s.x-5,y:s.y-5,w:10,h:10}));
  const free=b=>b.x>=2&&b.x+b.w<=w-2&&b.y>=2&&b.y+b.h<=h-2&&!boxes.some(o=>b.x<o.x+o.w&&b.x+b.w>o.x&&b.y<o.y+o.h&&b.y+b.h>o.y);
  const tools=root.getElementById('tools');       // keep labels clear of the on-map controls
  for(const c of tools.children) boxes.push({x:tools.offsetLeft+c.offsetLeft,y:tools.offsetTop+c.offsetTop,w:c.offsetWidth,h:c.offsetHeight});
  shown.sort((a,b)=>(b.m.id===selected)-(a.m.id===selected)||a.y-b.y);
  const place=(x,y,bw,bh,pref)=>{
    for(const gap of [14,40,80,130]) for(let k=0;k<11;k++){
      const dy=(k%2?1:-1)*Math.ceil(k/2)*(bh/2+4);
      for(const d of [pref,-pref]){ const b={x:d>0?x+gap:x-gap-bw,y:y-bh/2+dy,w:bw,h:bh}; if(free(b)) return b; }
    }
  };
  for(const {m,x,y} of shown){
    const code=[m.id,null], pref=x>=mid?1:-1;
    let rows=[code];
    if(full){ const n=nameOf(m.id); rows=[code,[n.en,'en'],[n.zh+' '+n.py,'zh-Hans'],[n.ja+' '+n.ro,'ja']]; }
    let box=place(x,y,boxWidth(rows),rows.length*15+5,pref);
    if(!box&&full){ rows=[code]; box=place(x,y,boxWidth(rows),20,pref); }   // crowded: code only
    if(!box) continue;        // too crowded: the dot stays, zoom in to read it
    boxes.push(box);
    lines.append(el('line',{x1:x,y1:y,x2:box.x>x?box.x:box.x+box.w,y2:box.y+box.h/2,stroke:m.col,'stroke-width':1}));
    labels.append(el('rect',{x:box.x,y:box.y,width:box.w,height:box.h,rx:3,stroke:m.col,'stroke-width':m.id===selected?2.5:1}));
    rows.forEach(([text,code],i)=>{
      const t=el('text',{x:box.x+(rows.length>1?7:box.w/2),y:box.y+14+i*15,'text-anchor':rows.length>1?'start':'middle'});
      t.textContent=text;
      if(code) t.setAttributeNS('http://www.w3.org/XML/1998/namespace','xml:lang',code); else t.setAttribute('class','code');
      labels.append(t);
    });
  }
}
const ruler=document.createElement('canvas').getContext('2d');
function boxWidth(rows){
  return 12+Math.max(...rows.map(([text,code])=>{ ruler.font=code?'12px system-ui,-apple-system,"Segoe UI",sans-serif':'600 12px ui-monospace,Menlo,Consolas,monospace'; return Math.ceil(ruler.measureText(text).width); }));
}

/* ---------- wiring ---------- */
function resize(){ const w=stage.clientWidth,h=stage.clientHeight; if(!w||!h) return;
  renderer.setSize(w,h); camera.aspect=w/h; camera.updateProjectionMatrix(); dirty=true; }
resizeObserver=new ResizeObserver(resize);
resizeObserver.observe(stage);
controls.addEventListener('change',()=>dirty=true);
input.addEventListener('input',()=>{selected=null;update();});
root.getElementById('sides').onclick=e=>{const b=e.target.closest('button'); if(!b) return; side=b.dataset.side;
  for(const x of b.parentNode.children) x.setAttribute('aria-pressed',x===b); update();};
root.getElementById('detail').onclick=e=>{const b=e.target.closest('button'); if(!b) return; full=b.dataset.full==="1";
  for(const x of b.parentNode.querySelectorAll('button')) x.setAttribute('aria-pressed',x===b); dirty=true;};
root.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>view(+b.dataset.view));
root.getElementById('reset').onclick=()=>{selected=null;view(0);};
resize(); view(0); update();
(function loop(){ frame=requestAnimationFrame(loop); controls.update(); if(dirty){dirty=false; camera.updateMatrixWorld(); renderer.render(scene,camera); draw();} })();
return dispose;
}catch(error){
  dispose();
  throw error;
}
}

export function mount(container,options={}){
  if(!(container instanceof HTMLElement)) throw new TypeError('Expected an HTML element as the widget container.');
  if(options.points!==undefined&&typeof options.points!=='string') throw new TypeError('points must be a string.');
  if(active.has(container)) throw new Error('A widget is already mounted in this container.');
  let root=roots.get(container);
  if(!root){
    if(container.shadowRoot) throw new Error('The widget container already has a shadow root.');
    root=container.attachShadow({mode:'open'});
    roots.set(container,root);
  }
  root.innerHTML=template;
  let dispose;
  try{ dispose=createWidget(root,options.points); }
  catch(error){
    root.replaceChildren();
    const message=document.createElement('p');
    message.setAttribute('role','alert');
    message.textContent='Unable to start Acupoint Atlas: '+(error instanceof Error?error.message:String(error));
    root.append(message);
    throw error;
  }
  active.add(container);
  let destroyed=false;
  return {destroy(){
    if(destroyed) return;
    destroyed=true;
    dispose();
    root.replaceChildren();
    active.delete(container);
  }};
}
