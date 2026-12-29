const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};
try{
 const look=gdLook(gdFindTheme('taoyuan'));
 function host(mode,extra){const d=document.createElement('div');d.style.width='340px';document.body.appendChild(d);runFox(d,Object.assign({title:'测试·'+mode,mode,skin:0,level:1,seed:42,count:2,theme:look},extra||{}));return d}
 // 猜字谜
 const a=host(9);
 out.m9a={root:!!a.querySelector('.g9'),cells:a.querySelectorAll('[data-cell]').length,auto:a.autoMove(),info:a.info()};
 for(let k=0;k<2;k++){
  const i=a.autoMove();const b=a.querySelector('[data-cell="'+i+'"]');if(b)b.click();await sleep(950);
 }
 out.m9b={done:!!(a.info()&&a.info().win),text:(a.textContent||'').slice(0,80)};
 // 物理解谜：自动用参考线走一关
 const b=host(10,{count:1});
 out.m10a={root:!!b.querySelector('.g10'),canvas:!!b.querySelector('canvas'),info:b.info()};
 b.autoMove();await sleep(3200);
 out.m10b={info:b.info(),text:(b.querySelector('.g10msg')||{}).textContent||''};
 // 找不同
 const c=host(11);
 out.m11a={root:!!c.querySelector('.g11'),cells:c.querySelectorAll('[data-cell]').length,auto:c.autoMove(),info:c.info()};
 for(let k=0;k<2;k++){
  const i=c.autoMove();const x=c.querySelector('[data-cell="'+i+'"]');if(x)x.click();await sleep(850);
 }
 out.m11b={done:!!(c.info()&&c.info().win),text:(c.textContent||'').slice(0,80)};
}catch(e){out.fatal=String(e.stack||e)}
out.errs=(window.__errs||[]).slice();return JSON.stringify(out);
