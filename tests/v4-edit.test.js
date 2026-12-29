const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};try{
 await sleep(100);const p=v4ActiveProject();v4OpenProject(p.id,'研发');await sleep(150);
 // project edit
 v4EditProject(p.id);await sleep(60);
 let f=document.querySelector('#modal form');f.querySelector('[name=title]').value='深夜食堂·改';f.querySelector('[name=platform]').value='抖音小游戏';f.requestSubmit();await sleep(160);
 out.project={title:byId(p.id).title,platform:byId(p.id).platform,workTitle:(v4WorkOf(byId(p.id))||{}).title||''};
 // bible edit
 v4EditBible(p.id);await sleep(60);
 f=document.querySelector('#modal form');f.querySelector('[name=world]').value='新的世界观';f.requestSubmit();await sleep(160);
 out.bible={world:(v4BibleFor(byId(p.id),false)||{}).world||''};
 // artifact edit
 const a=v4FindArtifact(byId(p.id),'研发','文案包',true);
 v4EditArtifact(a.id);await sleep(60);
 f=document.querySelector('#modal form');f.querySelector('[name=content]').value='手工改过的文案包';f.requestSubmit();await sleep(160);
 out.artifact={content:byId(a.id).content,status:byId(a.id).status};
 out.errors=(window.__errs||[]).slice();
}catch(e){out.fatal=String(e.stack||e)}
return JSON.stringify(out);
