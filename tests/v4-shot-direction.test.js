const sleep=ms=>new Promise(r=>setTimeout(r,ms));
v4NewProject();await sleep(80);
[...document.querySelectorAll('.v4-typecard')].find(x=>x.textContent.includes('解谜')).click();await sleep(100);
const f=document.querySelector('#modal form');f.querySelector('[name=platform]').value='TapTap Play';f.querySelector('[name=scale]').value='今晚能做完的试玩版';f.querySelector('[name=title]').value='今晚练手';f.requestSubmit();await sleep(220);
return JSON.stringify({view:studioView,dirs:document.querySelectorAll('.v4-direction').length,title:(document.querySelector('#page h1')||{}).textContent});
