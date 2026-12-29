const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};try{
 await sleep(120);
 v4ToolProjectId='';
 const before=list('游戏项目').length;
 gdUseTemplate(1); await sleep(260);
 const p=byId(gdConfigRec().activeProjectId);
 out.afterEntry={view:studioView,count:list('游戏项目').length,before,title:(document.querySelector('#page h1')||{}).textContent||'',stage:p.stage,gate:p.gate,dirs:document.querySelectorAll('.v4-direction').length,artifacts:list('阶段成果').filter(x=>x.projectId===p.id&&x.stage==='立项').length};
 // 必须先确认立项，确认后才有项目上下文
 document.querySelector('[onclick*="v4ConfirmLixiang"]').click();await sleep(220);
 const p2=byId(p.id);
 out.confirmed={stage:p2.stage,gate:p2.gate,approved:!!v4ConceptApproved(p2)};
 v4ToolProjectId='';
 v4OpenReskin(p2.id);await sleep(220);
 out.entryToReskin={view:studioView,locked:document.querySelector('#page').classList.contains('v4-reskin-locked'),context:!!document.querySelector('.v4-contextbar')};
 const b=document.querySelector('button[onclick="gdGenerate()"]');if(!b)throw Error('gen missing');b.click();await sleep(900);
 const p3=byId(p2.id),w=v4WorkOf(p3);
 out.generated={workId:p3.workId||'',linked:w?w.projectId===p3.id:false};
 out.orphans=list('换皮作品').filter(w=>!w.sample&&!w.projectId&&!w.projectId).length;
}catch(e){out.fatal=String(e.stack||e)}
out.errors=(window.__errs||[]).slice();return JSON.stringify(out);
