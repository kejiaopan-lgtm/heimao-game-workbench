const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};
out.initialErrs=(window.__errs||[]).slice();
out.promptCount=list('提示词').length;
out.seed=(list('提示词')[0]||{}).title;
out.flag=gdConfigRec().promptSeedV1||'';
out.saved=window.__saveCount||0;
studioGo('prompts'); await sleep(120);
out.h1=document.querySelector('#page h1')?.textContent;
out.cards=document.querySelectorAll('.gdpCard').length;
out.chips=[...document.querySelectorAll('.gdHeading .gdChip')].map(b=>b.textContent.trim());
// add a second prompt to see multi-card layout
edit('提示词'); await sleep(100);
const f=document.querySelector('#modal form');
f.querySelector('[name=title]').value='第二条·测试'; f.querySelector('[name=content]').value='第二条提示词正文'; f.querySelector('[name=tags]').value='测试'; f.requestSubmit(); await sleep(250);
out.afterAdd={cards:document.querySelectorAll('.gdpCard').length,countText:document.getElementById('gdpCount')?.textContent,chips:[...document.querySelectorAll('.gdHeading .gdChip')].map(b=>b.textContent.trim())};
// delete it again
removeId(list('提示词').find(r=>r.title==='第二条·测试').id); await sleep(200);
out.afterDel=document.querySelectorAll('.gdpCard').length;
out.errs=(window.__errs||[]).slice();
return JSON.stringify(out);
