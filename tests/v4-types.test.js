const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};try{
 await sleep(100);
 out.migratedCats=list('游戏项目').map(p=>({title:p.title,cat:p.categoryId||'',catName:(v4CategoryOf(p)||{}).name||''}));
 v4NewProject();await sleep(80);
 out.typeCount=document.querySelectorAll('.v4-typecard').length;
 out.typeNames=[...document.querySelectorAll('.v4-typecard .v4-typecard-name b')].map(x=>x.textContent.trim());
 out.typeHasCore=[...document.querySelectorAll('.v4-typecard')].every(x=>x.querySelector('.v4-typecore'));
 // 选休闲益智
 const card=[...document.querySelectorAll('.v4-typecard')].find(x=>x.textContent.includes('休闲益智'));
 card.click();await sleep(100);
 const form=document.querySelector('#modal form');
 out.step2={summary:((document.querySelector('.v4-type-summary')||{}).textContent||'').replace(/\s+/g,' ').trim(),options:[...form.querySelector('[name=templatePick]').options].map(o=>o.textContent.trim()),hasTheme:!!form.querySelector('[name=themeNote]')};
 form.querySelector('[name=templatePick]').value='0';
 form.querySelector('[name=themeNote]').value='橘猫咖啡店';
 form.querySelector('[name=platform]').value='TapTap Play';
 form.querySelector('[name=scale]').value='可上线的小版本';
 form.requestSubmit();await sleep(220);
 let pid=gdConfigRec().activeProjectId,p=byId(pid);
 out.both={view:studioView,categoryId:p.categoryId,categoryName:(v4CategoryOf(p)||{}).name,gate:p.gate,stage:p.stage,templateId:p.templateId,themeName:p.themeName,planArts:list('阶段成果').filter(x=>x.projectId===pid&&x.stage==='立项').length,title:p.title};

 // 第二项目：动作类型 + 全留空 -> 3 个同核心玩法、不同题材的方向
 v4NewProject();await sleep(80);
 [...document.querySelectorAll('.v4-typecard')].find(x=>x.textContent.includes('动作')).click();await sleep(100);
 let f=document.querySelector('#modal form');f.querySelector('[name=platform]').value='抖音小游戏';f.querySelector('[name=scale]').value='今晚能做完的试玩版';f.requestSubmit();await sleep(220);
 pid=gdConfigRec().activeProjectId;p=byId(pid);
 out.action={categoryId:p.categoryId,gate:p.gate,dirs:document.querySelectorAll('.v4-direction').length,modes:[...document.querySelectorAll('.v4-direction .v4-direct-top')].map(x=>x.textContent),titles:[...document.querySelectorAll('.v4-direction h3')].map(x=>x.textContent)};
 // 点第一个方向 -> 应保持动作类型且生成立项包
 const tplBefore=p.templateId;
 document.querySelector('.v4-direction .v4-cta').click();await sleep(160);
 p=byId(pid);
 out.actionPicked={gate:p.gate,templateId:p.templateId,categoryId:p.categoryId,planArts:list('阶段成果').filter(x=>x.projectId===pid&&x.stage==='立项').length};
 // 第三项目：记忆类型 + 只写题材 -> 可能只有 1 个核心玩法方向
 v4NewProject();await sleep(80);
 [...document.querySelectorAll('.v4-typecard')].find(x=>x.textContent.includes('记忆')).click();await sleep(100);
 f=document.querySelector('#modal form');f.querySelector('[name=themeNote]').value='草莓小狐';f.requestSubmit();await sleep(220);
 pid=gdConfigRec().activeProjectId;p=byId(pid);
 out.memory={categoryId:p.categoryId,gate:p.gate,dirs:document.querySelectorAll('.v4-direction').length,title:p.themeName};
 out.errors=(window.__errs||[]).slice();
}catch(e){out.fatal=String(e.stack||e)}
return JSON.stringify(out);
