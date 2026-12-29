const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};
out.errs0=(window.__errs||[]).slice();
out.promptCount=list('提示词').length;
out.flag=gdConfigRec().promptSeedV1||'';
out.savedAfterBoot=window.__saveCount||0;
out.dbTotal=db.length;
studioGo('prompts'); await sleep(150);
out.h1=document.querySelector('#page h1')?.textContent;
out.cards=document.querySelectorAll('.gdpCard').length;
out.title=document.querySelector('.gdpCard .gdpTitle')?.textContent;
out.preLen=(document.querySelector('.gdpCard .gdpPre')?.textContent||'').length;
out.contentExact=(document.querySelector('.gdpCard .gdpPre')?.textContent||'')==='以后你想批量制作小游戏，可以用这一套：\n从成熟的休闲游戏机制中选择一个核心玩法，结合一个具有情感吸引力的生活场景，设计一款原创轻量小游戏。\n\n设计要求\n1. 一个核心操作。\n2. 一个明确目标。\n3. 一个持续变化的视觉场景。\n4. 一个可积累的成长系统。\n5. 一个让玩家愿意再来一局的挑战。\n6. 每次操作都产生视觉和声音反馈。\n7. 将游戏规则融入场景，让玩家通过画面理解当前状态。\n8. 使用原创矢量图形和程序动画。\n9. 支持手机竖屏、电脑鼠标、离线运行和本地存档。\n10. 输出完整可运行的HTML，并实际测试和修复。';
out.crumb=document.querySelector('#top b')?.textContent;
out.activeNav=document.querySelector('#side nav button.active')?.textContent.trim();
// settings dialog works & counts
settings(); await sleep(80); out.settingsText=(document.querySelector('#modal')?.textContent||'').slice(0,80); modal.close();
out.errs=(window.__errs||[]).slice();
return JSON.stringify(out);
