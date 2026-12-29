const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};
try{
 const look=gdLook(gdFindTheme('taoyuan'));
 const d=document.createElement('div');d.style.width='340px';document.body.appendChild(d);
 runFox(d,{title:'物理手动画线',mode:10,skin:0,level:1,seed:42,count:1,theme:look});
 await sleep(80);
 const cv=d.querySelector('canvas'),r=cv.getBoundingClientRect();
 const pts=[];for(let i=0;i<=20;i++)pts.push([200+(80-200)*i/20,180+(400-180)*i/20]);
 const ev=(type,p)=>cv.dispatchEvent(new PointerEvent(type,{pointerId:1,bubbles:true,clientX:r.left+p[0]/360*r.width,clientY:r.top+p[1]/500*r.height}));
 ev('pointerdown',pts[0]);
 for(let i=1;i<pts.length;i++){ev('pointermove',pts[i]);await sleep(8)}
 ev('pointerup',pts[pts.length-1]);
 out.drawn=(d.querySelector('.g10msg')||{}).textContent||'';
 d.querySelector('[data-op="drop"]').click();
 await sleep(2600);
 out.info=d.info();
 out.msg=(d.querySelector('.g10msg')||{}).textContent||'';
}catch(e){out.fatal=String(e.stack||e)}
out.errs=(window.__errs||[]).slice();return JSON.stringify(out);
