const sleep=ms=>new Promise(r=>setTimeout(r,ms));
await sleep(120);
const p=v4ActiveProject();
return JSON.stringify({projects:list('游戏项目').length,artifacts:list('阶段成果').length,jobs:list('AI工单').length,bibles:list('项目圣经').length,works:list('换皮作品').length,homeH1:(document.querySelector('#page h1')||{}).textContent,active:p?p.title:'',hero:!!document.querySelector('.v4-nowhero'),nav:[...document.querySelectorAll('#side nav label')].map(x=>x.textContent.trim()),errors:(window.__errs||[]).slice()});
