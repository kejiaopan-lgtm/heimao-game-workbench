const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};
const byText=(sel,txt)=>[...document.querySelectorAll(sel)].find(b=>(b.textContent||'').includes(txt));
try{
 await sleep(120);
 out.templates=GD_TEMPLATES.map(t=>({id:t.id,name:t.name,type:t.type}));
 out.casual=(v4Category('casual').templates||[]).slice();
 // 1) 休闲益智 + 只写题材：应把所有核心玩法做成方向卡
 v4NewProject(); await sleep(80);
 [...document.querySelectorAll('.v4-typecard')].find(x=>x.textContent.includes('休闲益智')).click(); await sleep(100);
 out.typeCore=(document.querySelector('#modal .v4-typecard .v4-typecore')||{}).textContent||'';
 let nf=document.querySelector('#modal form');
 nf.querySelector('[name=themeNote]').value='猫咪';
 nf.requestSubmit(); await sleep(220);
 let pid=gdConfigRec().activeProjectId,p=byId(pid);
 out.themeDirs={categoryId:p.categoryId,count:document.querySelectorAll('.v4-direction').length,modes:[...document.querySelectorAll('.v4-direction .v4-direct-top')].map(x=>x.textContent),cands:v4DirectionCandidates(p).map(c=>[c.templateId,c.modeName])};
 // 2) 三个新玩法：直接选玩法+题材，立项确认后生成，预览必须真的是新引擎
 out.createdModes=[];
 for(const [tid,name] of [[9,'猜字谜'],[10,'物理解谜'],[11,'找不同']]){
  v4NewProject(); await sleep(70);
  [...document.querySelectorAll('.v4-typecard')].find(x=>x.textContent.includes('休闲益智')).click(); await sleep(80);
  const f=document.querySelector('#modal form');
  f.querySelector('[name=templatePick]').value=String(tid);
  f.querySelector('[name=themeNote]').value='草莓小狐 · 甜品铺';
  f.querySelector('[name=title]').value=name+'测试';
  f.requestSubmit(); await sleep(200);
  pid=gdConfigRec().activeProjectId;p=byId(pid);
  const before={stage:p.stage,gate:p.gate,plan:list('阶段成果').filter(x=>x.projectId===pid&&x.stage==='立项').length};
  document.querySelector('[onclick*="v4ConfirmLixiang"]').click(); await sleep(200);
  p=byId(pid);
  v4OpenReskin(pid); await sleep(220);
  const gb=document.querySelector('button[onclick="gdGenerate()"]');if(!gb)throw Error('gen missing '+tid);
  gb.click(); await sleep(1000);
  p=byId(pid);const w=v4WorkOf(p);
  v4GenerateCopyPack(p);
  const tut=v4FindArtifact(p,'研发','新手引导',true)||{};
  const plan=v4FindArtifact(p,'立项','立项一页纸',true)||{};
  const how={'9':'看谜面','10':'画一条线','11':'颜色不一样'}[String(tid)]||'';
  out.createdModes.push({tid,name,before,stage:p.stage,gate:p.gate,workTpl:w?w.templateId:null,mode:w?w.modeName:'',preview:!!document.querySelector('#gdPreview .g'+tid),projectId:w?w.projectId:'',planHasMode:(plan.content||'').includes(name),tutorialHasControl:(tut.content||'').includes(how),tutorial:(tut.content||'').slice(0,70)});
 }
}catch(e){out.fatal=String(e.stack||e)}
out.errors=(window.__errs||[]).slice();return JSON.stringify(out);
