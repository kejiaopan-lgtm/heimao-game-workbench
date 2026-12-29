const sleep=ms=>new Promise(r=>setTimeout(r,ms));
await sleep(150);
const p=list('游戏项目')[0];
if(p)v4OpenProject(p.id,p.stage);
await sleep(200);
return JSON.stringify({view:studioView,title:p?p.title:'',stage:p?p.stage:''});
