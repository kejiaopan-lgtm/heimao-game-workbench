const sleep=ms=>new Promise(r=>setTimeout(r,ms));
v4OpenProject(list('游戏项目')[0].id,'研发'); await sleep(200);
const R=el=>{const b=el?.getBoundingClientRect();return b?{x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height)}:null};
const page=document.querySelector('#page'), side=document.querySelector('#side'), aside=document.querySelector('.v4-aside'), layout=document.querySelector('.v4-layout');
return JSON.stringify({
 sideStart:side.innerHTML.slice(0,120),
 sideChildren:[...side.children].map(e=>e.tagName+'.'+e.className),
 pageChildren:[...page.children].map(e=>e.tagName+'.'+e.className),
 asideParent:aside?.parentElement?.tagName+'.'+aside?.parentElement?.className,
 layoutParent:layout?.parentElement?.id,
 bounds:{side:R(side),page:R(page),layout:R(layout),main:R(document.querySelector('.v4-main')),aside:R(aside)},
 display:{side:getComputedStyle(side).display,page:getComputedStyle(page).display,layout:getComputedStyle(layout).display,grid:getComputedStyle(layout).gridTemplateColumns},
 asideInPage:page.contains(aside),
 sideIncludesAside:side.contains(aside),
 pageHTMLStart:page.innerHTML.slice(0,300)
})
