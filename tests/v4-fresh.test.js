const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};
try{
 out.boot={projects:list('游戏项目').length,works:list('换皮作品').length,nav:[...document.querySelectorAll('#side nav label')].map(x=>x.textContent.trim())};
 out.empty=!!document.querySelector('.v4-starthero');out.title=(document.querySelector('#page h1')||{}).textContent||'';
 v4NewProject();await sleep(80);
 [...document.querySelectorAll('.v4-typecard')].find(x=>x.textContent.includes('休闲益智')).click();await sleep(100);
 const f=document.querySelector('#modal form');f.querySelector('[name=title]').value='分类整理测试';f.querySelector('[name=platform]').value='抖音小游戏';f.requestSubmit();await sleep(220);
 const p=byId(gdConfigRec().activeProjectId);out.created={stage:p.stage,gate:p.gate,categoryId:p.categoryId,dirs:document.querySelectorAll('.v4-direction').length,tpl:p.templateId+'',theme:p.themeId};
 // 换方向批次
 v4ShuffleDirections(p.id);await sleep(120);out.shuffle={dirs:document.querySelectorAll('.v4-direction').length,navCount:[...document.querySelectorAll('#side nav button')].length};
}catch(e){out.fatal=String(e.stack||e)}
out.errors=(window.__errs||[]).slice();return JSON.stringify(out);
