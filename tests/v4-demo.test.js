const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};
const txt=(sel,t)=>[...document.querySelectorAll(sel)].find(x=>(x.textContent||'').includes(t));
// 演示用光标（仅用于录屏，不在正式 App 中）
const cur=document.createElement('div');
cur.innerHTML='<svg width="22" height="27" viewBox="0 0 22 27" xmlns="http://www.w3.org/2000/svg"><path d="M2 2v19l5.2-5 4 9 3.2-1.5-4-9H17z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';
cur.style.cssText='position:fixed;left:80px;top:120px;z-index:2147483647;pointer-events:none;opacity:0;filter:drop-shadow(0 2px 3px #0008);transition:left .45s cubic-bezier(.2,.8,.2,1),top .45s cubic-bezier(.2,.8,.2,1),opacity .2s';
document.body.appendChild(cur);
async function point(el){if(!el)throw Error('target missing');el.scrollIntoView({block:'center'});await sleep(380);const r=el.getBoundingClientRect();cur.style.opacity='1';cur.style.left=(r.left+r.width/2-2)+'px';cur.style.top=(r.top+r.height/2-2)+'px';await sleep(520)}
async function clickEl(el,wait=1600){await point(el);el.click();await sleep(wait)}
function setVal(name,v){const el=document.querySelector('#modal [name="'+name+'"]');if(!el)throw Error('field '+name);el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))}
try{
 // 录屏用干净数据：去掉启动时自动生成的示例记录
 db=db.filter(r=>!r.sample);save();studioGo('home');
 await sleep(4000); // 开场，给录屏留出首页
 out.begin='home';
 const start=document.querySelector('.v4-starthero .v4-cta');await clickEl(start,2600);
 out.begin='types';
 await clickEl(txt('.v4-typecard','休闲益智'),2600);
 out.begin='form';
 setVal('templatePick','0');setVal('themeNote','橘猫咖啡店');setVal('platform','TapTap Play');
 await sleep(1600);
 await clickEl(document.querySelector('#modal button[type=submit]'),2800);
 window.scrollTo(0,0);await sleep(2600);
 out.begin='plan';
 const confirm=document.querySelector('[onclick*="v4ConfirmLixiang"]');await clickEl(confirm,2800);
 window.scrollTo(0,0);await sleep(2600);
 out.begin='research';
 const genFirst=txt('button','去生成第一版');await clickEl(genFirst,2800);
 window.scrollTo(0,0);await sleep(2200);
 out.begin='reskin';
 const gen=document.querySelector('button[onclick="gdGenerate()"]');await clickEl(gen,4600);
 await sleep(2500);
 out.begin='playable';
 await sleep(1500);
 const top=document.querySelector('.v4-currentbtn');await clickEl(top,2800);
 window.scrollTo(0,0);await sleep(2400);
 out.begin='research2';
 const copyBtn=txt('button','AI 写文案包');await clickEl(copyBtn,2800);
 const art=document.querySelector('.v4-artifact');if(art){art.scrollIntoView({block:'center'});await sleep(1400)}
 await sleep(1000);
 const gate=txt('button','这版可以，进入测试')||document.querySelector('[onclick*="v4AdvanceFromDev"]');await clickEl(gate,2800);
 window.scrollTo(0,0);await sleep(2200);
 out.begin='test';
 await clickEl(txt('button','开始 AI 检查'),3200);
 window.scrollTo(0,0);await sleep(1600);
 await clickEl(txt('button','我来试玩'),2200);
 out.begin='manual';
 await clickEl(document.querySelector('#modal [name=q1]'),600);
 await clickEl(document.querySelector('#modal [name=q2]'),600);
 await clickEl(document.querySelector('#modal [name=q3]'),800);
 await clickEl(txt('#modal button','三项都 OK'),2600);
 window.scrollTo(0,0);await sleep(800);
 const gate2=document.querySelector('[onclick*="v4AdvanceToOps"]');await clickEl(gate2,3000);
 window.scrollTo(0,0);await sleep(2600);
 out.begin='ops';
 const launch=Document_query('AI 生成上架包');
 function Document_query(t){return txt('button',t)}
 if(launch)await clickEl(launch,2600);
 const content=Document_query('AI 生成上线内容包');if(content)await clickEl(content,2600);
 const packs=[...document.querySelectorAll('.v4-artifact')];if(packs.length){packs[packs.length-1].scrollIntoView({block:'center'});await sleep(2400)}
 window.scrollTo(0,0);await sleep(1200);
 out.ok=true;
}catch(e){out.fatal=String(e.stack||e)}
out.projects=list('游戏项目').length;
await sleep(2500);
return JSON.stringify(out);
