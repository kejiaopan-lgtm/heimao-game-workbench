const sleep=ms=>new Promise(r=>setTimeout(r,ms));await sleep(150);
const p=list('游戏项目').find(x=>x.title.includes('图案对消'));v4OpenProject(p.id,'立项');await sleep(200);
return JSON.stringify({stage:p.stage,title:p.title,needsReview:p.needsReview||''});
