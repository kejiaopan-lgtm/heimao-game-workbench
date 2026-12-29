const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};try{
 await sleep(150);
 const projects=list('游戏项目');
 out.projects=projects.map(p=>({title:p.title,stage:p.stage,gate:p.gate,approved:!!v4ConceptApproved(p),key:p.approvedConceptKey||'',cat:p.categoryId,migrated:p.migrated||'',needsReview:p.needsReview||''}));
 let p=projects.find(x=>x.title.includes('图案对消'));
 out.stale={found:!!p,stage:p&&p.stage,gate:p&&p.gate,approved:p&&!!v4ConceptApproved(p),needsReview:p&&p.needsReview||'',copy:!!(p&&v4FindArtifact(p,'研发','文案包',true)),work:p&&(v4WorkOf(p)||{}).title||'',jobs:list('AI工单').filter(x=>p&&x.projectId===p.id).map(x=>x.task),planHasNew:p?((v4FindArtifact(p,'立项','立项一页纸',false)||{}).content||'').includes('图案对消'):false,planHasOld:p?((v4FindArtifact(p,'立项','立项一页纸',false)||{}).content||'').includes('点灯解谜'):false};
 out.matched=projects.filter(x=>!x.title.includes('图案对消')).map(x=>({title:x.title,stage:x.stage,approved:!!v4ConceptApproved(x),migrated:x.migrated||'',copy:!!v4FindArtifact(x,'研发','文案包',true)}));
 // 打开被修复的项目，确认
 v4OpenProject(p.id,'立项');await sleep(160);
 out.reviewUI={note:!!document.querySelector('.v4-embednote'),arts:document.querySelectorAll('.v4-artifact').length};
 document.querySelector('[onclick*="v4ConfirmLixiang"]').click();await sleep(180);
 p=byId(p.id);
 out.confirmed={stage:p.stage,gate:p.gate,approved:!!v4ConceptApproved(p),needsReview:p.needsReview||'',migrated:p.migrated||'',copyNow:!!v4FindArtifact(p,'研发','文案包',true)};
 // 进换皮：应锁定类型/玩法/题材
 v4OpenReskin(p.id);await sleep(180);
 const page=document.querySelector('#page');
 out.lockedReskin={view:studioView,locked:page.classList.contains('v4-reskin-locked'),hiddenCards:page.querySelectorAll('.gdCard.v4-hidden').length,context:!!page.querySelector('.v4-contextbar'),ctxText:(page.querySelector('.v4-contextbar')||{}).textContent||''};
 const beforeTpl=p.templateId;gdSetTemplate(0);await sleep(80);
 out.lockedGuard={before:beforeTpl,after:byId(p.id).templateId,selected:gdSel.template};
 // 修改立项：换核心玩法 -> 清空旧输出并重开立项
 v4NewProject(p.id);await sleep(100);
 out.editTypes={cards:document.querySelectorAll('.v4-typecard').length,hasCurrent:!![...document.querySelectorAll('.v4-typecard')].find(x=>x.textContent.includes('当前')&&x.textContent.includes('休闲益智'))};
 [...document.querySelectorAll('.v4-typecard')].find(x=>x.textContent.includes('休闲益智')).click();await sleep(100);
 let f=document.querySelector('#modal form');
 out.prefill={tpl:f.querySelector('[name=templatePick]').value,theme:f.querySelector('[name=themeNote]').value,title:f.querySelector('[name=title]').value};
 f.querySelector('[name=templatePick]').value='0';
 f.requestSubmit();await sleep(220);
 p=byId(p.id);
 out.afterConceptEdit={stage:p.stage,gate:p.gate,approved:!!v4ConceptApproved(p),tpl:p.templateId,mode:p.modeName,arts:list('阶段成果').filter(x=>x.projectId===p.id).map(x=>x.kind),jobs:list('AI工单').filter(x=>x.projectId===p.id).map(x=>x.task),work:!!v4WorkOf(p),planHasMode:((v4FindArtifact(p,'立项','立项一页纸',false)||{}).content||'').includes('分类整理')};
 document.querySelector('[onclick*="v4ConfirmLixiang"]').click();await sleep(180);
 p=byId(p.id);
 out.final={stage:p.stage,approved:!!v4ConceptApproved(p),tpl:p.templateId};
 out.errors=(window.__errs||[]).slice();
}catch(e){out.fatal=String(e.stack||e)}
return JSON.stringify(out);
