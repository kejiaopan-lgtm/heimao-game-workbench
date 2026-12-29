const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};
const $=s=>document.querySelector(s);
out.title=document.title;
out.initialErrs=(window.__errs||[]).slice();
out.initialPromptCount=list('提示词').length;
const seed=list('提示词').find(r=>r.promptKey==='mini-game-batch-v1')||{};
out.seedTitle=seed.title;
out.seedFull=(seed.content||'').includes('输出完整可运行的HTML，并实际测试和修复。')&&(seed.content||'').startsWith('以后你想批量制作小游戏，可以用这一套：');
out.seedLen=(seed.content||'').length;
out.configFlag=gdConfigRec().promptSeedV1||'';
out.savedAfterBoot=window.__saveCount||0;
out.navButtons=[...document.querySelectorAll('#side nav button')].map(b=>b.textContent.trim());
out.navHasPrompt=out.navButtons.includes('提示词库');
out.allHasType=all.includes('提示词');
out.labelPrompt=label('提示词');
out.groupIdx=group('提示词');
out.typeIdx=types.findIndex(a=>a.includes('提示词'));
out.sectionsLen=sections.length; out.iconsLen=icons.length; out.typesLen=types.length; out.labelsLen=labels.length;
// open prompts page
studioGo('prompts'); await sleep(150);
out.view1=studioView;
out.h1=$('#page h1')?.textContent;
out.sub=($('#page .gdHeading p')?.textContent||'').slice(0,40);
out.cardCount=document.querySelectorAll('.gdpCard').length;
out.cardTitle=document.querySelector('.gdpCard .gdpTitle')?.textContent;
out.preTextLen=(document.querySelector('.gdpCard .gdpPre')?.textContent||'').length;
out.actions=[...document.querySelectorAll('.gdpCard .gdpActions .gdBtn')].map(b=>b.textContent.trim());
out.chips=[...document.querySelectorAll('.gdHeading .gdChip')].map(b=>b.textContent.trim());
out.countText=$('#gdpCount')?.textContent;
// copy
gdpCopyById(seed.id); await sleep(400);
out.toastAfterCopy=document.getElementById('toast')?.textContent;
// view modal
gdpView(seed.id); await sleep(120);
out.viewModalOpen=modal.open;
out.viewModalTitle=$('#modal h2')?.textContent;
out.viewModalPreLen=($('#modal .gdpPreView')?.textContent||'').length;
out.viewModalBtns=[...document.querySelectorAll('#modal .gdpActions button')].map(b=>b.textContent.trim());
modal.close();
// create via edit form
edit('提示词'); await sleep(120);
out.createModalOpen=modal.open;
out.createFields=[...document.querySelectorAll('#modal [name]')].map(e=>e.getAttribute('name'));
let form=$('#modal form');
form.querySelector('[name=title]').value='测试提示词·自动检查';
form.querySelector('[name=category]').value='游戏策划';
form.querySelector('[name=scene]').value='单元测试场景';
form.querySelector('[name=tags]').value='测试 标签';
form.querySelector('[name=content]').value='第一行\n第二行 测试正文';
form.querySelector('[name=notes]').value='测试备注';
form.requestSubmit(); await sleep(300);
const nr=list('提示词').find(r=>r.title==='测试提示词·自动检查')||{};
out.afterCreate={count:list('提示词').length,view:studioView,cards:document.querySelectorAll('.gdpCard').length,toast:document.getElementById('toast')?.textContent,id:nr.id||null,category:nr.category,content:nr.content};
// category filter
gdPromptCat='游戏策划'; gdRender(); await sleep(80);
out.filteredByCat=document.querySelectorAll('.gdpCard').length;
out.filteredTitle=document.querySelector('.gdpCard .gdpTitle')?.textContent;
gdPromptCat='全部'; gdPromptQuery='输出完整可运行'; gdRender(); await sleep(80);
out.searchCount=document.querySelectorAll('.gdpCard').length;
gdPromptQuery='不存在的词xyz'; gdRender(); await sleep(80);
out.emptyState=$('#gdpBody .gdEmpty')?.textContent||'';
gdPromptQuery=''; gdRender(); await sleep(80);
// edit new record
out.newRecId=nr.id;
edit('提示词', byId(nr.id)); await sleep(120);
let f2=$('#modal form'); f2.querySelector('[name=title]').value='测试提示词·已改名'; f2.querySelector('[name=content]').value='改名后的正文'; f2.requestSubmit(); await sleep(300);
out.afterEdit={title:byId(nr.id).title,content:byId(nr.id).content,view:studioView,cards:document.querySelectorAll('.gdpCard').length,toast:document.getElementById('toast')?.textContent};
// search dialog quick result
const rd=document.createElement('div');rd.id='results';rd.style.display='none';document.body.appendChild(rd);
results('轻量小游戏'); out.searchRowsText=(rd.textContent||'').replace(/\s+/g,' ').slice(0,120); out.searchRowsCount=rd.querySelectorAll('.row').length; rd.remove();
// backup restore validation
try{
  const file=new File([JSON.stringify(db)],'backup.json',{type:'application/json'});
  await restoreBackupFile(file); await sleep(200);
  out.restoreOK=list('提示词').length>=2; out.restoreView=studioView;
}catch(e){ out.restoreErr=String(e); }
studioGo('prompts'); await sleep(150);
// delete new record
removeId(nr.id); await sleep(250);
out.afterDelete={count:list('提示词').length,titles:list('提示词').map(r=>r.title),view:studioView,cards:document.querySelectorAll('.gdpCard').length};
// other pages still work
studioGo('home'); await sleep(150); out.homeLen=document.querySelector('#page').innerHTML.length; out.homeH1=$('#page h1')?.textContent;
studioGo('playlib'); await sleep(150); out.playlibLen=document.querySelector('#page').innerHTML.length;
studioGo('library'); await sleep(250); out.libLen=document.querySelector('#page').innerHTML.length; out.libH1=$('#page h1')?.textContent||$('#page h2')?.textContent;
studioGo('fc'); await sleep(250); out.fcLen=document.querySelector('#page').innerHTML.length; out.fcH1=$('#page h1')?.textContent;
studioGo('prompts'); await sleep(150);
out.finalErrs=(window.__errs||[]).slice();
out.saveCount=window.__saveCount||0;
return JSON.stringify(out);
