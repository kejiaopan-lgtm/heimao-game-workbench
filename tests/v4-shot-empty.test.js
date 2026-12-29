const sleep=ms=>new Promise(r=>setTimeout(r,ms));await sleep(150);
return JSON.stringify({view:studioView,empty:!!document.querySelector('.v4-starthero'),projects:list('游戏项目').length});
