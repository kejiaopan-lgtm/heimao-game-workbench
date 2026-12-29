const sleep=ms=>new Promise(r=>setTimeout(r,ms));
await sleep(150);
return JSON.stringify({view:studioView});
