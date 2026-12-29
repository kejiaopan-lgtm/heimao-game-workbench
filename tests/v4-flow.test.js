const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={steps:[]};
const byText=(sel,txt)=>[...document.querySelectorAll(sel)].find(b=>(b.textContent||'').includes(txt));
const clickText=async(sel,txt)=>{const b=byText(sel,txt);if(!b)throw Error('button not found: '+txt);b.click();await sleep(160)};
window.alert=m=>{out.lastAlert=String(m)};
try{
 out.boot={view:studioView,projects:list('游戏项目').length,works:list('换皮作品').length,artifacts:list('阶段成果').length,jobs:list('AI工单').length,bible:list('项目圣经').length};
 out.nav=[...document.querySelectorAll('#side nav label')].map(x=>x.textContent.trim());
 out.navButtons=[...document.querySelectorAll('#side nav button')].map(x=>x.textContent.trim());
 out.types=[...types[10]];
 out.homeH1=(document.querySelector('#page h1')||{}).textContent||'';
 out.homeKpi=!!document.querySelector('#page .gdKpiRow');
 out.hero=!!document.querySelector('.v4-nowhero');
 out.migrated=list('游戏项目').map(x=>x.title).sort();
 out.unmigrated=list('换皮作品').filter(w=>!w.sample&&!w.projectId).length;

 // 新建一个从题材出发的项目
 v4NewProject(); await sleep(80);
 out.newModal=document.querySelectorAll('.v4-typecard').length===5;
 out.typeCount=document.querySelectorAll('.v4-typecard').length;
 [...document.querySelectorAll('.v4-typecard')].find(x=>x.textContent.includes('休闲益智')).click(); await sleep(100);
 const nf=document.querySelector('#modal form');
 nf.querySelector('[name=themeNote]').value='橘猫咖啡店';
 nf.querySelector('[name=platform]').value='TapTap Play';
 nf.querySelector('[name=scale]').value='可上线的小版本';
 nf.querySelector('[name=title]').value='橘猫咖啡店';
 nf.requestSubmit(); await sleep(220);
 const pid=gdConfigRec().activeProjectId;
 let p=byId(pid);
 out.created={view:studioView,id:pid,stage:p.stage,gate:p.gate,categoryId:p.categoryId,startMode:p.startMode,themeId:p.themeId,custom:!!(p.themeId&&gdFindTheme(p.themeId).custom),directions:document.querySelectorAll('.v4-direction').length,artifacts:list('阶段成果').filter(x=>x.projectId===pid).length};

 // 选方向
 document.querySelector('.v4-direction .v4-cta').click(); await sleep(220);
 p=byId(pid);
 out.picked={gate:p.gate,title:p.title,themeName:p.themeName,modeName:p.modeName,planArts:list('阶段成果').filter(x=>x.projectId===pid&&x.stage==='立项').length,bible:!!v4BibleFor(p,false)};
 // 确认立项
 document.querySelector('[onclick*="v4ConfirmLixiang"]').click(); await sleep(220);
 p=byId(pid);
 out.confirmed={stage:p.stage,gate:p.gate,projectTitle:p.title};

 // 进入换皮工坊生成可玩版
 v4OpenReskin(pid); await sleep(250);
 out.reskinView={view:studioView,context:!!document.querySelector('.v4-contextbar'),hasSidebar:!!document.querySelector('#side nav'),title:(document.querySelector('#page h1')||{}).textContent||''};
 const genBtn=document.querySelector('button[onclick="gdGenerate()"]');
 if(!genBtn)throw Error('generate button missing');
 genBtn.click(); await sleep(900);
 p=byId(pid); const w=v4WorkOf(p);
 out.generated={workId:p.workId||'',projectId:w?w.projectId:'',title:w?w.title:'',jobs:list('AI工单').filter(x=>x.projectId===pid&&x.task==='生成可玩版').length};

 // 回项目补齐文案并进入测试
 v4OpenProject(pid,'研发'); await sleep(220);
 out.dev1={workcards:document.querySelectorAll('.v4-workcard').length,copy:!!v4FindArtifact(p,'研发','文案包',true)};
 clickText('button','AI 写文案包'); await sleep(220);
 p=byId(pid);
 out.copy={arts:list('阶段成果').filter(x=>x.projectId===pid&&x.stage==='研发').map(x=>x.kind),leadOk:(v4FindArtifact(p,'研发','文案包',true).content||'').includes('小主角')};
 document.querySelector('[onclick*="v4AdvanceFromDev"]').click(); await sleep(220);
 p=byId(pid);
 out.devGate={stage:p.stage};

 // 测试
 v4RunTestFor(pid); await sleep(260);
 p=byId(pid);
 out.test1={report:!!v4FindArtifact(p,'测试','测试报告',true),issues:v4CurrentIssues(p).map(x=>x.severity+':'+x.title),manual:p.manualTest,gateEnabled:!!document.querySelector('[onclick*="v4AdvanceToOps"]')};
 v4ShowManualTest(pid); await sleep(80);
 const mf=document.querySelector('#modal form');
 if(!mf)throw Error('manual modal missing');
 mf.querySelectorAll('input[type=checkbox]').forEach(c=>c.checked=true);
 mf.querySelector('[name=result]').value='pass';
 mf.requestSubmit(); await sleep(180);
 p=byId(pid);
 out.manual={manualTest:p.manualTest,gateEnabled:!!document.querySelector('[onclick*="v4AdvanceToOps"]')};
 document.querySelector('[onclick*="v4AdvanceToOps"]').click(); await sleep(220);
 p=byId(pid);
 out.testGate={stage:p.stage};

 // 运营：上架包 + 内容包 + 发布状态
 await clickText('button','AI 生成上架包');
 out.launchRendered=(document.querySelector('#page').textContent||'').includes('上架包 ·');
 await clickText('button','AI 生成上线内容包');
 out.contentRendered=(document.querySelector('#page').textContent||'').includes('3 条短视频脚本');
 p=byId(pid);
 out.ops={launch:!!v4FindArtifact(p,'运营','上架包',true),content:!!v4FindArtifact(p,'运营','上线内容包',true)};
 v4OpenPublish(pid); await sleep(220);
 out.publishView={view:studioView,context:!!document.querySelector('.v4-contextbar')};
 gdStartPublish(); await sleep(200);
 const rec=list('发布记录').find(r=>r.projectId===pid);
 out.pubRec={exists:!!rec,status:rec?rec.status:'',projectId:rec?rec.projectId:''};
 try{modal.close()}catch(e){}
 gdSetPubStatus(rec.id,'已上线'); await sleep(200);
 p=byId(pid);
 out.online={stage:p.stage,onlineAt:p.onlineAt||'',status:(list('发布记录').find(r=>r.id===rec.id)||{}).status||''};
 v4OpenProject(pid,'运营'); await sleep(220);
 out.opsPage={nextEnabled:!!document.querySelector('[onclick*="v4NextVersionDialog"]')&&!document.querySelector('[onclick*="v4NextVersionDialog"]').disabled};

 // 下一版
 v4NextVersionDialog(pid); await sleep(80);
 const vf=document.querySelector('#modal form'); vf.querySelector('[name=goal]').value='把第一分钟的失败提示改清楚'; vf.requestSubmit(); await sleep(220);
 p=byId(pid);
 out.next={version:p.version,stage:p.stage,gate:p.gate,nextGoal:p.nextGoal||''};

 // 旧页面仍可用
 out.legacy={};
 for(const v of ['playlib','themes','hot','match','prompts','publish','data','library','fc']){
  studioGo(v); await sleep(v==='library'||v==='fc'?220:120);
  out.legacy[v]={view:studioView,len:(document.querySelector('#page').innerHTML||'').length,h1:((document.querySelector('#page h1')||{}).textContent||'').slice(0,30),side:[...document.querySelectorAll('#side nav button')].length};
 }
 // 备份能被恢复校验
 studioGo('home'); await sleep(150);
 const before=db.length;
 try{
  await restoreBackupFile(new File([JSON.stringify(db)],'backup.json',{type:'application/json'}));
  await sleep(250);
  out.restore={ok:true,before,after:db.length,alert:out.lastAlert||''};
 }catch(e){out.restore={ok:false,err:String(e),alert:out.lastAlert||''}}
 // 空项目状态也能返回首页
 studioGo('home'); await sleep(150);
 out.homeAfter=!!(document.querySelector('#page .v4-head')||document.querySelector('#page .v4-starthero'));
}catch(e){out.fatal=String(e.stack||e)}
out.errors=(window.__errs||[]).slice();
return JSON.stringify(out);
