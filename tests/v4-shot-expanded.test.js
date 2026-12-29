const sleep=ms=>new Promise(r=>setTimeout(r,ms));
try{
 await sleep(120);
 db=db.filter(r=>!r.sample);save();studioGo('home');await sleep(100);
 v4NewProject();await sleep(80);
 [...document.querySelectorAll('.v4-typecard')].find(x=>x.textContent.includes('休闲益智')).click();await sleep(100);
 const f=document.querySelector('#modal form');
 f.querySelector('[name=themeNote]').value='猫咪';f.querySelector('[name=title]').value='猫咪';
 f.requestSubmit();await sleep(220);
 const p=byId(gdConfigRec().activeProjectId);
 p.dirSeed=2;save();gdRender();await sleep(2600);
 window.scrollTo(0,0);
}catch(e){return JSON.stringify({fatal:String(e.stack||e)})}
return JSON.stringify({dirs:document.querySelectorAll('.v4-direction').length,modes:[...document.querySelectorAll('.v4-direction .v4-direct-top')].map(x=>x.textContent),pageTitle:(document.querySelector('#page h1')||{}).textContent||''});
