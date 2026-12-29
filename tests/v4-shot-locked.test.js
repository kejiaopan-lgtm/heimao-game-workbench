const sleep=ms=>new Promise(r=>setTimeout(r,ms));await sleep(150);
const p=list('游戏项目').find(x=>x.title.includes('草莓小狐'));v4OpenProject(p.id,'研发');await sleep(200);
return JSON.stringify({stage:p.stage,title:p.title});
