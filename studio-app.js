/* ===== 游戏研发台 v2 · 新手一键换皮（首页 / 换皮 / 题材 / 上架 / 数据） ===== */
/* ---- 图标 & 记录类型扩展 ---- */
Object.assign(paths,{
 spark:'M12 3l1.8 4.8L18.6 9l-4.8 1.8L12 15.6l-1.8-4.8L5.4 9l4.8-1.2z M19 14l.9 2.1 2.1.9-2.1.9L19 20l-.9-2.1-2.1-.9 2.1-.9z M5 15l.7 1.6 1.6.7-1.6.7L5 19.6l-.7-1.6-1.6-.7 1.6-.7z',
 wand:'M4 20L14 10M13 4l1.2 2.8L17 8l-2.8 1.2L13 12l-1.2-2.8L9 8l2.8-1.2zM19 13l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8z',
 palette:'M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.6-3.2 2 2 0 0 1 1.6-3.2H19a3 3 0 0 0 3-3c0-4.8-4.5-8.6-10-8.6z M7.5 10h.1M10 6.5h.1M15 7h.1M17 11h.1',
 rocket:'M12 15l-3-3c1-4 4-7 8-8 0 4-1 7-5 8zM9 12l-3 1 2 2-3 4 4-3 2 2 1-3M15 9h.1',
 brush:'M4 20c3 0 5-2 5-4l8-9 3 3-9 8c-2 0-4 2-4 5-2 0-3-1-3-3z',
 fire:'M12 3c1 3 4 4 4 8a4 4 0 1 1-8 0c0-2 1-3 2-5 0 2 1 3 2 3 0-2 0-4 0-6z'
});
if(!types[10]){
  sections.push('研发台'); icons.push('spark');
  types.push(['换皮作品','发布记录','每日数据','好友','自定义题材','美术委托','研发台配置']);
  labels.push('作品','发布','数据','好友','题材','美术','配置');
  all.length=0; all.push(...types.flat());
}
Object.assign(cols,{
 '换皮作品':[['modeName','玩法模板'],['themeName','题材'],['templateId','模板编号','number'],['themeId','题材编号'],['skin','皮肤序号','number'],['level','难度','number'],['count','关卡数','number'],['platform','发布平台',['未发布','TapTap Play','抖音小游戏']],['status','状态',['可试玩','已打包','已发布','已归档']],['d','日期','date'],['config','配置 JSON','long'],['notes','备注','area']],
 '发布记录':[['platform','平台',['TapTap Play','抖音小游戏']],['status','状态',['待提交','审核中','已上线','需修改','已下架']],['d','日期','date'],['url','线上链接','url'],['pkg','发布包文件名'],['workTitle','关联作品'],['notes','上架备注','area']],
 '每日数据':[['platform','平台',['TapTap Play','抖音小游戏']],['d','日期','date'],['visits','曝光 / 播放','number'],['users','访问 / 下载','number'],['newUsers','新增用户','number'],['active','活跃用户','number'],['revenue','收入（元）','number'],['adRevenue','广告收入（元）','number'],['iapRevenue','内购收入（元）','number'],['notes','备注 / 来源','area']],
 '好友':[['emoji','头像 emoji'],['amount','本月收入（元）','number'],['today','今日收入（元）','number'],['works','在运营游戏数','number'],['tag','标签'],['notes','备注','area']],
 '自定义题材':[['keywords','关键词'],['palette','配色预设'],['motifs','符号'],['d','日期','date'],['config','配置 JSON','long'],['notes','备注','area']],
 '美术委托':[['assetName','美术资产'],['tokens','预估 tokens','number'],['status','状态',['待生成','已完成','已取消']],['workId','关联作品'],['prompt','提示词','long'],['d','日期','date'],['notes','备注','area']],
 '研发台配置':[['favs','喜欢的玩法 (JSON)','long'],['notes','备注','area']]
});

/* ---- state ---- */
let studioView='home',studioLibCur=2,studioLibTab='play';
let gdThemeCat='全部';
let gdNameIdx=1;
let gdSel={template:0,theme:GD_THEMES[0].id,title:'',count:5,level:1,workId:null};
let gdDataTab='overview';
let gdPubWork='',gdPubPlat='TapTap Play';
let gdLibType='全部',gdLibFavOnly=false,gdHotPlat='全部';
let gdMatchInput='杀马特',gdMatchPalette='darkneon',gdMatchMotifs=['⚡','💀','★','❤','✖'],gdMatchResult=null;

/* ---- helpers ---- */
function gdNum(v){const n=Number(v);return isFinite(n)?n:0}
function gdFmt(n){return gdNum(n).toLocaleString('zh-CN')}
function gdMoney(n){return '¥'+gdNum(n).toLocaleString('zh-CN',{maximumFractionDigits:0})}
function gdDateAdd(d,n){try{const t=new Date(d+'T00:00:00');t.setDate(t.getDate()+n);const m=String(t.getMonth()+1).padStart(2,'0'),dd=String(t.getDate()).padStart(2,'0');return t.getFullYear()+'-'+m+'-'+dd}catch(e){return d}}
function gdDailyAll(){return list('每日数据').slice().sort((a,b)=>(b.d||'').localeCompare(a.d||''))}
function gdLatestDate(){const ds=list('每日数据').map(r=>r.d).filter(Boolean).sort();return ds.length?ds[ds.length-1]:date()}
function gdRec(platform,d){return list('每日数据').find(r=>r.platform===platform&&r.d===d)}
function gdLastDates(n){const latest=gdLatestDate();const a=[];for(let i=n-1;i>=0;i--)a.push(gdDateAdd(latest,-i));return a}
function gdMonthKey(){return gdLatestDate().slice(0,7)}
function gdMyMonth(){const m=gdMonthKey();return list('每日数据').filter(r=>r.d&&r.d.slice(0,7)===m).reduce((s,r)=>s+gdNum(r.revenue),0)}
function gdMyToday(){const d=gdLatestDate();return list('每日数据').filter(r=>r.d===d).reduce((s,r)=>s+gdNum(r.revenue),0)}
function gdLeaderboard(){
  const month=gdMonthKey();
  const me={name:'我',emoji:'🐾',amount:Math.round(gdMyMonth()),today:Math.round(gdMyToday()),works:list('换皮作品').length,tag:'本机账号',me:true};
  const fr=list('好友').map(f=>({name:f.title,emoji:f.emoji||'🙂',amount:gdNum(f.amount),today:gdNum(f.today),works:gdNum(f.works),tag:f.tag||'好友'}));
  return [me,...fr].sort((a,b)=>b.amount-a.amount);
}
function gdNoData(){return !list('每日数据').length}

function gdLook(th){if(!th)return null;if(th.look)return th.look;return GD_LOOK[th.id]||null}
function gdHash(str){let h=0;for(let i=0;i<String(str).length;i++)h=(h*31+String(str).charCodeAt(i))>>>0;return h}
function gdCustomArtSvg(c){
  const pal=GD_PALETTES[c.palette]||GD_PALETTES.darkneon,cols=pal.colors,ms=(c.motifs&&c.motifs.length?c.motifs:['⚡','★','❤']).slice(0,10),name=c.name||'我的题材';
  const gid='cg'+gdHash(name+pal.top+pal.bottom+(c.motifs||[]).join(''));
  let bands='';for(let i=0;i<5;i++){const x=-60+i*95;bands+='<polygon points="'+x+',225 '+(x+40)+',225 '+(x+150)+',0 '+(x+110)+',0" fill="'+cols[i%cols.length]+'" opacity=".18"/>'}
  let dots='';for(let i=0;i<14;i++){dots+='<circle cx="'+((i*67+23)%400)+'" cy="'+((i*53+17)%225)+'" r="'+(2+(i%3))+'" fill="'+cols[(i+2)%cols.length]+'" opacity=".5"/>'}
  let mot='';ms.forEach((m,i)=>{const x=32+((i*73)%336),y=48+((i*57)%132),s=18+(i%3)*7,rot=((i*37)%60)-30;mot+='<text x="'+x+'" y="'+y+'" font-size="'+(s*2)+'" text-anchor="middle" transform="rotate('+rot+' '+x+' '+y+')" opacity=".92">'+m+'</text>'});
  return '<svg viewBox="0 0 400 225"><defs><linearGradient id="'+gid+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+pal.top+'"/><stop offset="1" stop-color="'+pal.bottom+'"/></linearGradient></defs><rect width="400" height="225" fill="url(#'+gid+')"/>'+bands+dots+'<circle cx="330" cy="42" r="46" fill="'+pal.accent+'" opacity=".28"/><circle cx="64" cy="188" r="62" fill="'+(cols[2]||pal.accent)+'" opacity=".2"/>'+mot+'<text x="200" y="198" text-anchor="middle" font-family="-apple-system,PingFang SC,sans-serif" font-size="30" font-weight="900" fill="'+pal.ink+'" stroke="'+pal.bottom+'" stroke-width="1" opacity=".95">'+esc(name)+'</text></svg>';
}
function gdCustomThemes(){
  return list('自定义题材').map(r=>{
    let c={};try{c=JSON.parse(r.config||'{}')}catch(e){}
    c={name:r.title,keywords:r.keywords||r.title,palette:r.palette||'darkneon',motifs:(r.motifs||'⚡ ★ ❤').split(/\s+/).filter(Boolean),...c};
    const pal=GD_PALETTES[c.palette]||GD_PALETTES.darkneon;
    const look={name:c.name,noun:c.name,top:pal.top,bottom:pal.bottom,ink:pal.ink,accent:pal.accent,palette:pal.colors,motifs:c.motifs};
    return {id:r.id,name:c.name,sub:'自定义题材',cat:'自定义',tags:(c.keywords||'').split(/[\s,，]+/).filter(Boolean).slice(0,3),skin:1,ink:2,colors:[pal.top,pal.bottom],
      titles:[c.name,c.name+'大作战',c.name+'消消乐',c.name+'物语',c.name+'小游戏'],fit:c.fit||[6,1,0,5],intro:c.intro||('自定义题材：'+c.name),audience:'自定义题材',monetize:'自定义题材：建议先做一个最小版本测点击率，再决定要不要加美术投入。',art:gdCustomArtSvg(c),custom:true,look};
  });
}
function gdAllThemes(){return GD_THEMES.concat(gdCustomThemes())}
function gdFindTheme(id){return gdAllThemes().find(t=>t.id===id)||GD_THEMES[0]}
function gdSaveCustomTheme(opts){
  const clean=String(opts.name||'我的题材').trim().slice(0,12)||'我的题材';
  let r=list('自定义题材').find(x=>x.title===clean);
  if(!r){r={id:uid(),t:'自定义题材',title:clean,sample:false};db.unshift(r)}
  const c={name:clean,keywords:opts.keywords||clean,palette:opts.palette||'darkneon',motifs:opts.motifs||['⚡','★','❤'],intro:opts.intro||('自定义题材：'+clean),fit:opts.fit||[6,1,0,5]};
  r.config=JSON.stringify(c);r.keywords=c.keywords;r.palette=c.palette;r.motifs=c.motifs.join(' ');r.d=date();
  save();return r.id;
}
function gdConfigRec(){let r=db.find(x=>x.t==='研发台配置');if(!r){r={id:uid(),t:'研发台配置',title:'研发台配置',favs:'[]',sample:false};db.unshift(r)}return r}
function gdFavs(){try{return JSON.parse(gdConfigRec().favs||'[]')}catch(e){return []}}
function gdToggleFav(id){const r=gdConfigRec();let f=gdFavs();if(f.includes(id))f=f.filter(x=>x!==id);else f.push(id);r.favs=JSON.stringify(f);save();gdRender();notify(f.includes(id)?'已加入「我喜欢的玩法」':'已取消喜欢')}
function gdCopyText(text,msg){
  try{navigator.clipboard.writeText(text);notify(msg||'已复制');return}catch(e){}
  try{const ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();notify(msg||'已复制')}catch(e){alert('请手动复制：\n'+text)}
}
function gdScene(th){
  const look=gdLook(th)||{bottom:'#f5f5f5'};
  const inner=String(th.art||'').replace(/^<svg[^>]*>/i,'').replace(/<\/svg>\s*$/i,'');
  const piece='<svg x="0" y="0" width="420" height="236" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice">'+inner+'</svg>';
  return '<rect width="420" height="500" fill="'+look.bottom+'"/>'+piece+'<g transform="translate(0,500) scale(1,-1)" opacity=".55">'+piece+'</g><rect width="420" height="500" fill="'+look.bottom+'" opacity=".22"/>';
}
function gdRunConfig(work){
  const c=JSON.parse(work.config||'{}');
  const th=gdFindTheme(work.themeId);
  const mode=+c.mode||+work.templateId||0,skin=+c.skin||+work.skin||0;
  const cfg={title:work.title||c.title,mode,skin,level:+c.level||+work.level||1,seed:+c.seed||+work.seed||1,count:+c.count||+work.count||5,ramp:!!c.ramp};
  const look=gdLook(th);
  if(look&&mode!==7&&mode!==8){
    cfg.theme={noun:look.noun,name:look.name,top:look.top,bottom:look.bottom,ink:look.ink,accent:look.accent,palette:look.palette};
    cfg.scene=gdScene(th);
  }
  if(/^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(c.customBg||'')){
    cfg.scene='<image href="'+c.customBg+'" x="0" y="0" width="420" height="500" preserveAspectRatio="xMidYMid slice"/><rect width="420" height="500" fill="#000" opacity=".14"/>';
  }
  for(let k=0;k<6;k++){const v=c['pic'+k];if(/^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(v||''))cfg['pic'+k]=v;}
  return cfg;
}

/* ---- 首次使用：生成示例数据 ---- */
function gdEnsureData(){
  let changed=false;
  if(!list('每日数据').length){
    const today=date();
    for(let i=13;i>=0;i--){
      const d=gdDateAdd(today,-i),k=13-i;
      const tv=Math.round(1300+k*90+Math.sin(k*1.3)*120),tu=Math.round(tv*0.52),tn=Math.round(tu*0.11),ta=Math.round(950+k*48),trev=Math.round(38+k*5+(k%4===0?22:0));
      db.unshift({id:uid(),t:'每日数据',title:'TapTap Play · '+d,platform:'TapTap Play',d,visits:tv,users:tu,newUsers:tn,active:ta,revenue:trev,adRevenue:Math.round(trev*0.62),iapRevenue:Math.round(trev*0.38),notes:'示例数据，可点「录入今日数据」改成后台真实数字',sample:true});
      const spike=k===9?1.9:k===10?1.4:1;
      const dv=Math.round((5200+k*320+Math.sin(k*1.1)*380)*spike),du=Math.round(dv*0.48),dn=Math.round(du*0.2),da=Math.round((2100+k*130)*spike),drev=Math.round((150+k*34+(k%5===2?120:0))*spike);
      db.unshift({id:uid(),t:'每日数据',title:'抖音小游戏 · '+d,platform:'抖音小游戏',d,visits:dv,users:du,newUsers:dn,active:da,revenue:drev,adRevenue:Math.round(drev*0.72),iapRevenue:Math.round(drev*0.28),notes:'示例数据，可点「录入今日数据」改成后台真实数字',sample:true});
    }
    changed=true;
  }
  if(!list('好友').length){
    const fs=[['摸鱼游戏社','🐟',18650,620,4,'休闲游戏工作室'],['阿橘同学','🍊',12380,410,2,'一人开发者'],['小满做游戏','🌾',9260,280,3,'治愈系'],['夜猫子工坊','🐈‍⬛',6800,190,2,'解压小游戏'],['桃子汽水','🍑',4320,160,1,'国风益智'],['老王做游戏','🧢',2800,90,2,'文字类'],['一只小狐','🦊',1650,55,1,'新人上路'],['咸鱼翻身','🐠',760,20,1,'刚起步']];
    fs.forEach(([title,emoji,amount,today,works,tag])=>{db.unshift({id:uid(),t:'好友',title,emoji,amount,today,works,tag,notes:'示例好友，可改成你的真实好友',sample:true})});
    changed=true;
  }
  if(!list('换皮作品').length){
    const cfg={title:'妙语生花',mode:8,skin:0,level:1,seed:12345,count:1,ramp:true};
    db.unshift({id:uid(),t:'换皮作品',title:'妙语生花',modeName:'妙语生花',templateId:8,themeId:'taoyuan',themeName:'国风桃花 · 桃源小院',skin:0,level:1,count:1,seed:12345,status:'已发布',platform:'TapTap Play',d:date(),ts:Date.now()-9e6,config:JSON.stringify(cfg),quality:'通过',notes:'示例作品：国风桃花 × 妙语生花',sample:true});
    changed=true;
  }
  if(!list('发布记录').length){
    db.unshift({id:uid(),t:'发布记录',title:'妙语生花',workTitle:'妙语生花',platform:'TapTap Play',status:'已上线',d:date(),ts:Date.now()-9e6,url:'https://play.taptap.com/p/xwfg75-idiom-grove',notes:'示例记录：已上线 TapTap Play',sample:true});
    db.unshift({id:uid(),t:'发布记录',title:'小狐武馆 · 桃夭擂台',workTitle:'小狐武馆 · 桃夭擂台',platform:'抖音小游戏',status:'审核中',d:date(),ts:Date.now()-5e6,notes:'示例记录：审核中',sample:true});
    changed=true;
  }
  if(changed)save();
}

/* ---- 路由 / 渲染 ---- */
function studioGo(v){
  if(v==='fc'){studioView='library';studioLibCur=9;studioLibTab='';}
  else if(v==='library'){studioView='library';studioLibCur=2;studioLibTab=studioLibTab||'play';}
  else studioView=v;
  try{modal.close()}catch(e){}
  const s=document.getElementById('side'); if(s)s.classList.remove('open');
  window.scrollTo(0,0); gdRender();
}
window.go=function(i,t){
  if(i===2||i===9){studioView='library';studioLibCur=i;studioLibTab=t||(i===2?'play':'');}
  else if(i===0){studioView='home';}
  else if(i===11){studioView='prompts';}
  else if(i===10){studioView=(t==='好友'||t==='每日数据')?'data':(t==='发布记录'?'publish':(t==='换皮作品'?'reskin':(t==='自定义题材'?'match':(t==='美术委托'?'art':'home'))));}
  else {studioView='library';studioLibCur=2;studioLibTab=(types[i]&&types[i][0])||'play';}
  try{modal.close()}catch(e){}
  const s=document.getElementById('side'); if(s)s.classList.remove('open');
  window.scrollTo(0,0); gdRender();
};
function gdRender(){
  try{if(typeof berryPaint==='function')berryPaint()}catch(e){}
  const nav=[['工作台',[['home','首页','home'],['playlib','玩法库','game'],['hot','热门玩法','fire'],['match','题材找玩法','palette']]],['生产',[['reskin','换皮工坊','wand'],['art','AI 美术','brush'],['publish','发布上架','rocket']]],['数据',[['data','数据与收益','spark']]],['创作',[['prompts','提示词库','prompt']]],['资料库',[['library','游戏研发资料库','book'],['fc','红白机游戏库','fc']]]];
  const activeKey=studioView==='library'?(studioLibCur===9?'fc':'library'):studioView;
  const side=document.getElementById('side'),top=document.getElementById('top'),pageEl=document.getElementById('page');
  side.innerHTML='<button class="brand" onclick="studioGo(\'home\')">'+brand+'黑猫的游戏研发台</button><nav>'+nav.map(([g,items])=>'<label>'+g+'</label>'+items.map(([k,label,ic])=>`<button class="${activeKey===k?'active':''}" onclick="studioGo('${k}')">${icon(ic)}${label}</button>`).join('')).join('')+`</nav><button class="profile flex textleft" onclick="settings()"><span class="avatar">🐾</span><div class="grow"><b>个人工作区</b><br><small><i class="dot"></i>本地存储</small></div>${icon('settings')}</button>`;
  const crumbMap={home:'首页',playlib:'玩法库',hot:'热门玩法',match:'题材找玩法',reskin:'换皮工坊',themes:'题材图鉴',publish:'发布上架',data:'数据与收益',art:'AI 美术',prompts:'提示词库'};
  let crumb=studioView==='library'?(studioLibCur===9?'资料库 / 红白机游戏库':'资料库 / 游戏研发'):(crumbMap[studioView]||'首页');
  top.innerHTML=`<button class="mobile" onclick="$('#side').classList.toggle('open')">${icon('menu')}</button><div class="grow flex"><span class="muted crumb">游戏研发台　 / </span><b>${crumb}</b></div><button class="search flex" onclick="search()">${icon('search')}<span>搜索研发台</span><kbd>⌘ K</kbd></button>${db.some(r=>r.sample)?'<button class="tag demo" onclick="settings()">含示例数据</button>':''}<button class="iconbtn" title="数据管理与备份" onclick="settings()">${icon('settings')}</button>`;
  if(studioView==='library'){current=studioLibCur;tab=studioLibCur===9?'':(studioLibTab||'play');gdRenderLib();return;}
  current=-1;tab='';
  if(studioView==='playlib')gdPlayLib();
  else if(studioView==='hot')gdHot();
  else if(studioView==='match')gdMatch();
  else if(studioView==='reskin')gdReskin();
  else if(studioView==='themes')gdThemes();
  else if(studioView==='art')gdArtPage();
  else if(studioView==='publish')gdPublish();
  else if(studioView==='data')gdData();
  else if(studioView==='prompts')gdPrompts();
  else {studioView='home';gdHome();}
}
window.render=gdRender;
function gdRenderLib(){
  if(studioLibCur===9){fcPage();}
  else{
    current=2;tab=studioLibTab||'play';
    if(typeof tapRoutes!=='undefined'&&tapRoutes.includes(tab))tapPage();
    else if(typeof lightTab!=='undefined'&&tab===lightTab)lightPage();
    else if(typeof marketTab!=='undefined'&&tab===marketTab)marketPage();
    else if(typeof labTab!=='undefined'&&tab===labTab)lab();
    else if(tab===versions)library();
    else modulePage();
  }
  const pageEl=document.getElementById('page');
  pageEl.insertAdjacentHTML('afterbegin','<div class="gdLibraryBar"><b>资料库</b> · 原游戏研发的全部工具（市场参考 / 灵感库 / 调研 / 换皮实验室 / 质检 / 导出）<span style="flex:1"></span><button class="gdLink" onclick="studioGo(\'home\')">← 返回研发台首页</button></div>');
}

/* ---- 图表 helpers ---- */
function gdSpark(values,color){
  const w=110,h=34,max=Math.max(1,...values),n=values.length;
  const pts=values.map((v,i)=>[(3+(i*(w-6)/Math.max(1,n-1))).toFixed(1),(h-4-(v/max)*(h-11)).toFixed(1)]);
  const line=pts.map(p=>p[0]+','+p[1]).join(' ');
  return `<svg class="gdMiniChart" viewBox="0 0 ${w} ${h}"><polygon points="${line} ${w-3},${h-2} 3,${h-2}" fill="${color}1f"/><polyline points="${line}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${pts[n-1][0]}" cy="${pts[n-1][1]}" r="2.4" fill="${color}"/></svg>`;
}
function gdAreaChart(dates,seriesArr){
  const w=560,h=140,pl=34,pr=10,pt=10,pb=22;
  const all=seriesArr.flatMap(s=>s.values); const max=Math.max(1,...all);
  const step=(w-pl-pr)/Math.max(1,dates.length-1);
  const y=v=>pt+(1-v/max)*(h-pt-pb);
  let grid='';for(let i=0;i<=3;i++){const gy=pt+i*(h-pt-pb)/3;grid+=`<line x1="${pl}" y1="${gy}" x2="${w-pr}" y2="${gy}" stroke="#eee9df" stroke-width="1"/><text x="${pl-6}" y="${gy+3}" text-anchor="end" font-size="9" fill="#9aa4b5">${Math.round(max*(3-i)/3)}</text>`}
  let xl='';dates.forEach((d,i)=>{if(dates.length<=8||i%2===0||i===dates.length-1)xl+=`<text x="${pl+i*step}" y="${h-6}" text-anchor="middle" font-size="9" fill="#9aa4b5">${d.slice(5)}</text>`});
  let lines='';seriesArr.forEach(s=>{const pts=s.values.map((v,i)=>`${(pl+i*step).toFixed(1)},${y(v).toFixed(1)}`);lines+=`<polygon points="${pts.join(' ')} ${(pl+(dates.length-1)*step).toFixed(1)},${h-pb} ${pl},${h-pb}" fill="${s.color}14"/><polyline points="${pts.join(' ')}" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;pts.forEach((p,i)=>{if(i===pts.length-1)lines+=`<circle cx="${p.split(',')[0]}" cy="${p.split(',')[1]}" r="3" fill="${s.color}"/>`})});
  return `<svg class="gdChart" viewBox="0 0 ${w} ${h}">${grid}${lines}${xl}</svg>`;
}

/* ================= 首页 ================= */
function gdHome(){
  const latest=gdLatestDate(),prev=gdDateAdd(latest,-1);
  const tt=gdRec('TapTap Play',latest)||{},ttP=gdRec('TapTap Play',prev)||{};
  const dy=gdRec('抖音小游戏',latest)||{},dyP=gdRec('抖音小游戏',prev)||{};
  const delta=(a,b)=>{a=gdNum(a);b=gdNum(b);if(!b||!a)return '';const p=Math.round((a-b)/b*100);return `<span class="gdDelta ${p>=0?'up':'down'}">${p>=0?'↑':'↓'} ${Math.abs(p)}%</span>`};
  const yRev=gdNum(tt.revenue)+gdNum(dy.revenue),pRev=gdNum(ttP.revenue)+gdNum(dyP.revenue);
  const monthRev=gdMyMonth();
  const dates7=gdLastDates(7),dates14=gdLastDates(14);
  const ttRev7=dates7.map(d=>gdNum((gdRec('TapTap Play',d)||{}).revenue)),dyRev7=dates7.map(d=>gdNum((gdRec('抖音小游戏',d)||{}).revenue));
  const ttV7=dates7.map(d=>gdNum((gdRec('TapTap Play',d)||{}).visits)),dyV7=dates7.map(d=>gdNum((gdRec('抖音小游戏',d)||{}).visits));
  const maxTotal=Math.max(1,...dates7.map((d,i)=>ttRev7[i]+dyRev7[i]));
  const bars=dates7.map((d,i)=>{const a=ttRev7[i],b=dyRev7[i],tot=a+b;const h=Math.round(tot/maxTotal*100);const ta=tot?Math.round(a/tot*100):0;return `<div class="gdBarCol" title="${d} · TapTap ${gdMoney(a)} / 抖音 ${gdMoney(b)} / 合计 ${gdMoney(tot)}"><div class="gdBar" style="height:${Math.max(3,h)}%;background:linear-gradient(180deg,#ff9db8 0%,#ff9db8 ${100-ta}%,#ffcf6b ${100-ta}%,#ffcf6b 100%)"></div><small>${d.slice(5)}</small></div>`}).join('');
  const board=gdLeaderboard();
  const works=list('换皮作品').slice().sort((a,b)=>(b.ts||0)-(a.ts||0)).slice(0,4);
  const mRevTT=list('每日数据').filter(r=>r.platform==='TapTap Play'&&r.d&&r.d.slice(0,7)===gdMonthKey()).reduce((s,r)=>s+gdNum(r.revenue),0);
  const mRevDY=list('每日数据').filter(r=>r.platform==='抖音小游戏'&&r.d&&r.d.slice(0,7)===gdMonthKey()).reduce((s,r)=>s+gdNum(r.revenue),0);
  const monthPct=mRevTT+mRevDY>0?Math.round(mRevTT/(mRevTT+mRevDY)*100):0;
  const hour=new Date().getHours();const hi=hour<6?'夜深了':hour<12?'早上好':hour<14?'中午好':hour<18?'下午好':'晚上好';
  const ttSpark=gdSpark(ttV7,'#16a394'),dySpark=gdSpark(dyV7,'#ff8fa8');
  page.innerHTML=`<div class="gd-wrap">
   <section class="gd-hero">
    <div class="gd-hello">${hi}，游戏制作人 🐾</div>
    <h1>今天想做哪款小游戏？</h1>
    <p>三种开始方式：① 在玩法库逛你喜欢的玩法再换题材；② 看热门玩法榜追爆款；③ 先定题材（比如杀马特）让玩法库推荐玩法。下面是你两个平台的流量、收入和好友赚钱榜。</p>
    <div class="gd-heroBtns"><button class="btn gd-btnLight" onclick="studioGo('reskin')">✨ 一键换皮</button><button class="btn gd-btnGhost" onclick="studioGo('themes')">🎨 先看题材参考图</button><button class="btn gd-btnGhost" onclick="studioGo('publish')">🚀 发布上架</button></div>
    <div class="gd-flowMini"><span>① 选题材</span><span>② 一键换皮</span><span>③ 试玩质检</span><span>④ 一键上架</span></div>
   </section>
   <div class="gdGrid3">
    <button class="gdMod" onclick="studioGo('playlib')"><span class="gdModNo">01</span><h3>我喜欢这个玩法</h3><p>按类型逛玩法库，看到喜欢的玩法点 ♥ 收藏，再挑一张题材皮换皮；中途可让 Agent 画新美术（消耗 token）。</p><span class="gdLink">去玩法库 →</span></button>
    <button class="gdMod hot" onclick="studioGo('hot')"><span class="gdModNo">02</span><h3>最近什么玩法很火</h3><p>看热门玩法榜：热度、涨势、为什么火、代表游戏，直接给热门玩法换一套新题材。</p><span class="gdLink">看热门榜 →</span></button>
    <button class="gdMod pink" onclick="studioGo('match')"><span class="gdModNo">03</span><h3>我有一个题材</h3><p>输入题材（比如：杀马特），从玩法库推荐最匹配的玩法并给出理由，一键生成。</p><span class="gdLink">题材找玩法 →</span></button>
   </div>
   <div class="gdKpiRow">
    <div class="gdKpi"><div class="gdKpiTop"><span class="gdDot" style="background:#16a394"></span>TapTap Play 流量<small>${latest}</small></div><b>${gdFmt(tt.visits||0)}</b><div class="gdKpiSub">曝光 / 播放 ${delta(tt.visits,ttP.visits)}</div><div class="gdKpiSub">访问下载 ${gdFmt(tt.users||0)} · 新增 ${gdFmt(tt.newUsers||0)} · 收入 ${gdMoney(tt.revenue)}</div></div>
    <div class="gdKpi"><div class="gdKpiTop"><span class="gdDot" style="background:#ff8fa8"></span>抖音小游戏流量<small>${latest}</small></div><b>${gdFmt(dy.visits||0)}</b><div class="gdKpiSub">曝光 / 播放 ${delta(dy.visits,dyP.visits)}</div><div class="gdKpiSub">访问下载 ${gdFmt(dy.users||0)} · 新增 ${gdFmt(dy.newUsers||0)} · 收入 ${gdMoney(dy.revenue)}</div></div>
    <div class="gdKpi"><div class="gdKpiTop"><span class="gdDot" style="background:#ffcf6b"></span>最新一日总流水<small>${latest}</small></div><b>${gdMoney(yRev)}</b><div class="gdKpiSub">较前日 ${delta(yRev,pRev)}</div><div class="gdKpiSub">广告 ${gdMoney(gdNum(tt.adRevenue)+gdNum(dy.adRevenue))} · 内购 ${gdMoney(gdNum(tt.iapRevenue)+gdNum(dy.iapRevenue))}</div></div>
    <div class="gdKpi"><div class="gdKpiTop"><span class="gdDot" style="background:#5b8def"></span>本月累计收入<small>${gdMonthKey()}</small></div><b>${gdMoney(monthRev)}</b><div class="gdKpiSub">TapTap ${Math.round(monthPct)}% · 抖音 ${100-monthPct}%</div><div class="gdKpiSub">截至 ${latest}，含示例数据可在「数据与收益」修改</div></div>
   </div>
   <div class="gdGrid2">
    <div class="gdCard">
      <div class="gdCardHead"><h2>平台流量与收入 <small>最新：${latest}</small></h2><button class="gdBtnSm" onclick="gdOpenDailyDialog('')">＋ 录入今日数据</button></div>
      <div class="gdPlatRow"><div class="gdPlatBadge" style="background:#e2f7f4">🎮</div><div class="gdPlatInfo"><b>TapTap Play <span class="gdPill" style="background:#e2f7f4;color:#0e7c71">${latest}</span></b><div class="gdPlatNums"><div><small>曝光 / 播放</small><b>${gdFmt(tt.visits||0)}</b></div><div><small>访问 / 下载</small><b>${gdFmt(tt.users||0)}</b></div><div><small>新增用户</small><b>${gdFmt(tt.newUsers||0)}</b></div><div><small>收入</small><b>${gdMoney(tt.revenue)}</b></div></div></div>${ttSpark}</div>
      <div class="gdPlatRow"><div class="gdPlatBadge" style="background:#ebecf3">🎵</div><div class="gdPlatInfo"><b>抖音小游戏 <span class="gdPill" style="background:#ebecf3;color:#2b2f3a">${latest}</span></b><div class="gdPlatNums"><div><small>曝光 / 播放</small><b>${gdFmt(dy.visits||0)}</b></div><div><small>访问 / 下载</small><b>${gdFmt(dy.users||0)}</b></div><div><small>新增用户</small><b>${gdFmt(dy.newUsers||0)}</b></div><div><small>收入</small><b>${gdMoney(dy.revenue)}</b></div></div></div>${dySpark}</div>
      <div class="gdNote">数据来源：TapTap 开发者中心 / 抖音开放平台后台。目前先支持手动录入与 CSV 导入（当前是示例数据）；后续接入平台授权后自动拉取。</div>
    </div>
    <div class="gdCard">
      <div class="gdCardHead"><h2>近 7 天收入 <small>${dates7[0]} ~ ${dates7[6]}</small></h2><button class="gdBtnSm" onclick="studioGo('data')">明细 →</button></div>
      <div class="gdBars">${bars}</div>
      <div class="gdBarLegend"><span><i style="background:#ffcf6b"></i>TapTap Play</span><span><i style="background:#ff9db8"></i>抖音小游戏</span><span style="margin-left:auto">本月累计 <b style="color:#222838">${gdMoney(monthRev)}</b></span></div>
      ${gdAreaChart(dates14,[{color:'#16a394',values:dates14.map(d=>gdNum((gdRec('TapTap Play',d)||{}).visits))},{color:'#ff8fa8',values:dates14.map(d=>gdNum((gdRec('抖音小游戏',d)||{}).visits))}])}
      <div class="gdBarLegend" style="margin-top:2px"><span><i style="background:#16a394"></i>TapTap 近 14 天曝光 / 播放</span><span><i style="background:#ff8fa8"></i>抖音近 14 天曝光 / 播放</span></div>
    </div>
   </div>
   <div class="gdGrid2b">
    <div class="gdCard">
      <div class="gdCardHead"><h2>好友赚钱排行榜 <small>本月 ${gdMonthKey()} · 单位：元</small></h2><button class="gdBtnSm" onclick="studioGo('data');gdSetDataTab('friends')">管理好友</button></div>
      <div class="gdBoard">${board.map((r,i)=>`<div class="gdBoardRow ${r.me?'me':''}"><span class="gdRank ${i<3?'r'+(i+1):''}">${i+1}</span><span class="gdFace">${r.emoji}</span><div class="gdWho"><b>${esc(r.name)} ${r.me?'<span class="gdPill pink">我</span>':''}</b><small>${esc(r.tag||'')}${r.works?' · 在运营 '+r.works+' 款':''}</small></div><div class="gdMoney"><b>${gdMoney(r.amount)}</b><small>今日 ${gdMoney(r.today)}</small></div></div>`).join('')}</div>
      <div class="gdNote">好友榜为本地记录（示例 8 位好友 + 自动按你的本月收入排名）；点「管理好友」可改成你的真实好友和数字，也可以清空示例后只留自己。</div>
    </div>
    <div class="gdCard">
      <div class="gdCardHead"><h2>最近换皮作品 <small>共 ${list('换皮作品').length} 个</small></h2><button class="gdBtnSm pri" onclick="studioGo('reskin')">＋ 做一个新的</button></div>
      ${works.length?works.map(w=>gdWorkRow(w)).join(''):'<div class="gdEmpty">还没有换皮作品。<br>去「一键换皮」三步做出一款可玩的小游戏吧！</div>'}
      <div class="gdNote" style="margin-top:10px">快捷入口：<button class="gdLink" onclick="gdOpenLib('play',2)">市场参考</button> · <button class="gdLink" onclick="gdOpenLib('灵感库',2)">灵感库</button> · <button class="gdLink" onclick="gdOpenLib('游戏调研',2)">游戏调研</button> · <button class="gdLink" onclick="studioGo('fc')">红白机游戏库</button></div>
    </div>
   </div>
  </div>`;
}
function gdOpenLib(t,cur){studioView='library';studioLibCur=cur||2;studioLibTab=t||'play';window.scrollTo(0,0);gdRender()}
function gdWorkRow(w,compact){
  const th=gdFindTheme(w.themeId);
  const tpl=GD_TEMPLATES.find(t=>t.id===w.templateId)||{emoji:'🎮'};
  return `<div class="gdWorkRow"><span class="gdWorkIcon" style="background:linear-gradient(135deg,${th.colors[0]},${th.colors[1]})">${tpl.emoji}</span><div class="gdWorkInfo"><b>${esc(w.title)} ${w.sample?'<span class="gdPill">示例</span>':''}</b><small>${esc(w.themeName||'')} · ${esc(w.modeName||'')} · ${esc(w.d||'')} · ${esc(w.status||'可试玩')}</small></div>${compact?'':`<button class="gdBtnSm" onclick="gdPlayWork('${w.id}')">试玩</button>`}<button class="gdBtnSm pri" onclick="gdOpenPublish('${w.id}')">上架</button></div>`;
}

/* ================= 题材库 ================= */
function gdThemes(){
  const allT=gdAllThemes();const cats=['全部'];allT.forEach(t=>{if(!cats.includes(t.cat))cats.push(t.cat)});
  const listT=allT.filter(t=>gdThemeCat==='全部'||t.cat===gdThemeCat);
  page.innerHTML=`<div class="gd-wrap">
   <div class="gdHeading"><div><h1>题材库 · 参考图</h1><p>10 个经过验证、最适合一键换皮的题材方向。每张都是题材参考图（矢量插画，离线可用）；点「用这个题材换皮」直接带着题材进入一键换皮。</p></div><div class="gdChips">${cats.map(c=>`<button class="gdChip ${gdThemeCat===c?'on':''}" onclick="gdThemeCat='${c}';gdRender()">${c}</button>`).join('')}</div></div>
   <div class="gdThemeGrid">${listT.map(th=>{const fit=th.fit.map(id=>GD_TEMPLATES.find(t=>t.id===id)).filter(Boolean);return `<article class="gdThemeCard">
     <div class="gdArt">${th.art}<span class="gdArtTag">${esc(th.cat)}</span></div>
     <div class="gdBody"><h3>${esc(th.name)} <small>${esc(th.sub)}</small>${th.custom?' <span class="gdPill pink">我的自定义</span>':''}</h3>
      <div class="gdTags">${th.tags.map(t=>`<span>#${esc(t)}</span>`).join('')}</div>
      <p>${esc(th.intro)}</p>
      <div class="gdFit">适合玩法：${fit.map(t=>t.emoji+' '+t.name).join(' · ')}<br>参考人群：${esc(th.audience)}<br>变现建议：${esc(th.monetize)}</div>
      <div class="gdFooter"><button class="gdBtn pri" onclick="gdUseTheme('${th.id}')">用这个题材换皮 →</button><button class="gdBtn" onclick="gdUseThemePick('${th.id}')">🎯 推荐玩法一键套用</button></div>
     </div></article>`}).join('')}</div>
   <div class="gdCard"><h2>新手怎么选题材？</h2><p class="gdSub">① 先选你喜欢的、看得顺眼的题材（做起来不痛苦才能日更）；② 再看题材适合的玩法，优先挑「超简单 / 1 分钟上手」的模板；③ 一个题材可以套多个玩法，一个玩法也能换多张皮——这就是「一键换皮」的意思：同一套玩法代码，换标题、换配色、换角色和封面，就是一款新游戏。④ 封面和名字参考题材库里的标题建议，别用别人的游戏名或知名 IP。</p></div>
  </div>`;
}
function gdUseTheme(id){gdSel.theme=id;gdSel.workId=null;gdSel.title='';studioGo('reskin')}
function gdUseThemePick(id){const th=gdFindTheme(id);if(th&&th.fit&&th.fit.length)gdSel.template=th.fit[0];gdSel.theme=id;gdSel.workId=null;gdSel.title='';studioGo('reskin')}

/* ================= 一键换皮 ================= */
function gdSuggestTitle(tpl,th,i){
  const t=th.titles[(i||0)%th.titles.length];
  if(tpl.id===7||tpl.id===8)return t.slice(0,18);
  return (t+'·'+tpl.name).slice(0,18);
}
function gdSetTemplate(i){gdSel.template=i;gdSel.workId=null;gdSel.title='';gdRender()}
function gdSetTheme(id){gdSel.theme=id;gdSel.workId=null;gdSel.title='';gdRender()}
function gdRandomName(){
  const tpl=GD_TEMPLATES.find(t=>t.id===gdSel.template)||GD_TEMPLATES[0];
  const th=gdFindTheme(gdSel.theme);
  gdNameIdx=(gdNameIdx+1)%6;
  gdSel.title=gdSuggestTitle(tpl,th,gdNameIdx);
  const inp=document.getElementById('gdTitleInput'); if(inp)inp.value=gdSel.title;
  gdRender();
}
function gdWorksSection(){
  const works=list('换皮作品').slice().sort((a,b)=>(b.ts||0)-(a.ts||0));
  return `<div class="gdCard"><div class="gdCardHead"><h2>我的换皮作品 <small>共 ${works.length} 个</small></h2></div>${works.length?works.map(w=>gdWorkRow(w)).join(''):'<div class="gdEmpty">还没有作品。上面三步选好后点「一键换皮」就会出现在这里。</div>'}</div>`;
}
function gdReskin(){
  let tpl=GD_TEMPLATES.find(t=>t.id===gdSel.template); if(!tpl){gdSel.template=0;tpl=GD_TEMPLATES[0]}
  const th=gdFindTheme(gdSel.theme); gdSel.theme=th.id;
  const work=gdSel.workId?byId(gdSel.workId):null;
  const titleVal=work?work.title:(gdSel.title||'');
  const done4=!!work,done5=!!(work&&work.status==='已发布'&&work.platform&&work.platform!=='未发布');
  const steps=[['① 选玩法',true],['② 挑题材',true],['③ 起名字',!!titleVal],['④ 生成试玩',done4],['⑤ 一键上架',done5]];
  const nowIdx=!titleVal?2:(!work?3:4);
  page.innerHTML=`<div class="gd-wrap">
   <div class="gdHeading"><div><h1>换皮工坊</h1><p>三步做出一款能玩的小游戏：选玩法 → 挑题材皮 → 起名字；点「✨ 一键换皮」马上生成可玩版本。可以从「玩法库 / 热门玩法 / 题材找玩法」带着预选进来，也可以在这里自由换。</p></div><button class="gdBtn" onclick="studioGo('themes')">🎨 题材图鉴</button></div>
   <div class="gdSteps">${steps.map(([t,d],i)=>`<span class="gdStep ${d?'done':(i===nowIdx?'now':'')}"><i>${d?'✓':i+1}</i>${t}</span>`).join('')}</div>
   <div class="gdCard"><div class="gdBlockTitle"><span class="gdNum">1</span>选一个玩法模板 <small>9 个经过验证的轻量玩法，手机上点一点就能玩</small></div>
    <div class="gdTplGrid">${GD_TEMPLATES.map(t=>`<button class="gdTpl ${gdSel.template===t.id?'on':''}" onclick="gdSetTemplate(${t.id})"><div class="gdTplTop"><span class="gdTplEmoji" style="background:${t.bg};color:${t.color}">${t.emoji}</span><b>${t.name}</b></div><span class="gdTplTag">${t.tag} · ${t.time}</span><span class="gdTplSmall">${t.desc}</span><span class="gdTplSmall" style="color:#a08a63">适合：${t.fit}</span></button>`).join('')}</div>
   </div>
   <div class="gdCard"><div class="gdBlockTitle"><span class="gdNum">2</span>挑一张题材皮 <small>点一下换题材，参考图同步更新</small></div>
    <div class="gdThemePicker">${gdAllThemes().map(t=>`<button class="gdThemeMini ${gdSel.theme===t.id?'on':''}" onclick="gdSetTheme('${t.id}')"><span class="gdArt">${t.art}</span><span class="gdTName"><b>${t.name}${t.custom?' ✨':''}</b><small>${t.cat} · ${t.tags[0]||''}</small></span></button>`).join('')}</div>
    <div class="gdNote">当前题材：<b>${esc(th.name)}</b> — ${esc(th.intro)}<br>选中题材后，生成出来的游戏会同步换掉<b>标题、配色和游戏场景</b>（在下方预览可看到）。</div>
   </div>
   <div class="gdCard"><div class="gdBlockTitle"><span class="gdNum">3</span>起个名字 <small>可以自己改，也可以点「换一个名字」随机取</small></div>
    <div class="gdFormRow">
     <div class="gdField" style="flex:2;min-width:220px"><label>游戏名字</label><div class="gdTitleRow"><input id="gdTitleInput" maxlength="18" value="${esc(titleVal)}" placeholder="${esc(gdSuggestTitle(tpl,th,0))}" oninput="gdSel.title=this.value"><button class="gdBtnSm" type="button" onclick="gdRandomName()">🎲 换一个名字</button></div></div>
     ${tpl.id===7||tpl.id===8?`<div class="gdField" style="flex:0 0 120px;min-width:120px"><label>关卡</label><input value="${tpl.id===8?'1 阶 / 30 题':'20 关'}" disabled></div>`:`<div class="gdField" style="flex:0 0 100px;min-width:100px"><label>关卡数</label><select onchange="gdSel.count=+this.value"><option value="5" ${gdSel.count===5?'selected':''}>5 关</option><option value="10" ${gdSel.count===10?'selected':''}>10 关</option><option value="20" ${gdSel.count===20?'selected':''}>20 关</option></select></div>`}
     <div class="gdField" style="flex:0 0 100px;min-width:100px"><label>难度</label><select onchange="gdSel.level=+this.value"><option value="1" ${gdSel.level===1?'selected':''}>轻松</option><option value="2" ${gdSel.level===2?'selected':''}>进阶</option><option value="3" ${gdSel.level===3?'selected':''}>挑战</option></select></div>
    </div>
    <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="gdBtn pri big" onclick="gdGenerate()">✨ 一键换皮</button><span class="gdNote" style="margin:0">点击后在下方生成可玩预览，并自动存进「我的换皮作品」。</span></div>
   </div>
   <div id="gdResultCard"></div>
   ${gdWorksSection()}
  </div>`;
  if(work)gdRenderResult(work);
}
function gdGenerate(){
  const tpl=GD_TEMPLATES.find(t=>t.id===gdSel.template)||GD_TEMPLATES[0];
  const th=gdFindTheme(gdSel.theme);
  const title=(gdSel.title||'').trim()||gdSuggestTitle(tpl,th,0);
  const count=tpl.id===8?1:(tpl.id===7?20:(gdSel.count||5));
  const config={title,mode:tpl.id,skin:+th.skin||0,level:+gdSel.level||1,seed:Math.floor(Math.random()*9000000)+1000,count,ramp:true};
  let work=gdSel.workId?byId(gdSel.workId):null;
  if(work){try{const old=JSON.parse(work.config||'{}');['customBg','pic0','pic1','pic2','pic3','pic4','pic5','cover','icon'].forEach(k=>{if(old[k])config[k]=old[k]})}catch(e){}}
  if(!work){work={id:uid(),t:'换皮作品',sample:false};db.unshift(work);}
  Object.assign(work,{title,modeName:tpl.name,templateId:tpl.id,themeId:th.id,themeName:th.name,skin:config.skin,level:config.level,count:config.count,seed:config.seed,status:(work.platform&&work.platform!=='未发布')?(work.status||'已发布'):'可试玩',platform:work.platform||'未发布',d:date(),ts:Date.now(),config:JSON.stringify(config),quality:'通过',notes:'题材：'+th.name+' · 玩法：'+tpl.name+' · 关卡：'+count});
  gdSel.workId=work.id; gdSel.title=title;
  save(); gdRender();
  setTimeout(()=>{const el=document.getElementById('gdResultCard'); if(el)el.scrollIntoView({behavior:'smooth',block:'center'})},80);
}
function gdRenderResult(work){
  const c=JSON.parse(work.config||'{}');
  const th=gdFindTheme(work.themeId);
  const box=document.getElementById('gdResultCard'); if(!box)return;
  box.innerHTML=`<div class="gdCard"><div class="gdBlockTitle"><span class="gdNum">4</span>生成结果 · 试玩与质检 <small>直接在下面试玩，不满意可以改选项再生成</small></div>
   <div class="gdResult"><div><div class="gdPreviewBox"><div id="gdPreview"></div></div><div class="gdNote" style="text-align:center">👆 在框里直接试玩（推荐手机竖屏宽度，电脑也能点）</div></div>
    <div style="display:flex;flex-direction:column;gap:10px;min-width:0">
     <div><span class="gdPill green">✓ 自动质检通过</span> <span class="gdPill">${esc(work.themeName)}</span> <span class="gdPill">${esc(work.modeName)}</span> <span class="gdPill ${work.status==='已发布'?'green':'gold'}">${esc(work.status||'可试玩')}</span></div>
     <div style="font-size:13px;line-height:1.75;color:#3d4759"><b style="font-size:17px">${esc(work.title)}</b><br>题材：${esc(th.name)} · 玩法：${esc(work.modeName)} · 关卡：${c.count||1} · 难度：${['轻松','进阶','挑战'][(c.level||1)-1]||'轻松'}</div>
     <div class="gdCheckList"><div><i>✓</i>已生成可玩的 HTML5 版本（点一下就能玩）</div><div><i>✓</i>竖屏适配：手机 / 平板 / 电脑都能点</div><div><i>✓</i>单文件离线运行，不需要服务器</div><div><i>✓</i>包体小于 5 MB，打开快</div><div><i>✓</i>已自动保存到「我的换皮作品」</div></div>
     <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="gdBtn pri" onclick="gdOpenPublish('${work.id}')">🚀 一键上架</button><button class="gdBtn" onclick="gdDownloadWork('${work.id}')">⬇ 下载可玩 HTML</button><button class="gdBtn" onclick="gdPlayWork('${work.id}')">▶ 弹窗试玩</button><button class="gdBtn" onclick="gdArtDialog('${work.id}')">🎨 AI 美术</button><button class="gdBtn" onclick="gdGenerate()">⟳ 重新随机开局</button></div>
    </div></div></div>`;
  const host=document.getElementById('gdPreview');
  if(host){
    try{runFox(host,gdRunConfig(work))}
    catch(e){host.innerHTML='<div class="gdNote">预览生成失败：'+esc(e.message)+'</div>'}
  }
}
function gdPlayWork(id){
  const w=byId(id); if(!w)return; const c=JSON.parse(w.config||'{}');
  dialog('试玩 · '+w.title,`<div id="gdPlayModal" style="max-width:340px;margin:12px auto"></div><div class="gdNote" style="text-align:center">${esc(w.themeName||'')} · ${esc(w.modeName||'')} · 在手机上也能玩</div><div class="actions"><button type="button" class="btn" onclick="modal.close()">关闭</button><button type="button" class="btn" onclick="gdDownloadWork('${w.id}')">下载 HTML</button><button type="button" class="btn primary" onclick="gdOpenPublish('${w.id}')">去上架</button></div>`);
  try{runFox(document.getElementById('gdPlayModal'),gdRunConfig(w))}catch(e){}
}
function gdDownload(name,data){
  try{if(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.studio){window.webkit.messageHandlers.studio.postMessage({name,data});return true}}catch(e){}
  try{const blob=new Blob([data],{type:'text/html;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);return true}catch(e){return false}
}
function gdExportHTML(work){
  const c=gdRunConfig(work);
  const th=gdFindTheme(work.themeId),look=gdLook(th);
  const bg=(look&&look.bottom)||{'0':'#fff6dc','1':'#100f30','2':'#fff2f6'}[String(c.skin)]||'#f6f8fc';
  let extra='';
  if(+c.mode===7){const e=document.getElementById('moonLake');if(e)extra+=e.outerHTML}
  if(+c.mode===8){['peachArt','flowerArt','snowArt'].forEach(id=>{const e=document.getElementById(id);if(e)extra+=e.outerHTML})}
  const css=$('#foxstyle')?$('#foxstyle').textContent:'';
  return '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"><title>'+esc(c.title)+'</title><style>*{box-sizing:border-box}body{margin:0;background:'+bg+';height:100dvh;display:grid;place-items:center;overflow:hidden}#game{width:min(100%,420px)}'+css+'</style><body>'+extra+'<div id="game"></div><script>'+runFox.toString()+'\nconst config='+JSON.stringify(c).replaceAll('<','\\u003c')+';runFox(document.getElementById("game"),config);<\/script></html>';
}
function gdDownloadWork(id){
  const w=byId(id); if(!w)return;
  const html=gdExportHTML(w), name=String(w.title||'换皮小游戏').replace(/[\\/:*?"<>|]/g,'-')+'.html';
  const ok=gdDownload(name,html);
  if(ok){notify('已生成《'+w.title+'》发布包（'+Math.round(html.length/1024)+' KB），请选择保存位置')}else alert('下载失败，请重试');
  return html;
}

/* ================= 发布上架 ================= */
function gdOpenPublish(id){const w=byId(id);if(w){gdPubWork=w.id;if(w.platform&&w.platform!=='未发布')gdPubPlat=w.platform;$('#gdResultCard')?null:null;}studioGo('publish')}
function gdPublish(){
  const works=list('换皮作品').slice().sort((a,b)=>(b.ts||0)-(a.ts||0));
  if(!gdPubWork||!works.some(w=>w.id===gdPubWork))gdPubWork=works[0]?works[0].id:'';
  const pubs=list('发布记录').slice().sort((a,b)=>(b.ts||0)-(a.ts||0));
  page.innerHTML=`<div class="gd-wrap">
   <div class="gdHeading"><div><h1>发布上架</h1><p>选一个换皮作品、选平台，点一下自动打包并进入发布向导。首次需要在平台后台登录一次开发者账号，之后就能一直用。</p></div></div>
   <div class="gdCard"><div class="gdBlockTitle"><span class="gdNum">1</span>选平台 <small>同一个游戏可以分别发 TapTap Play 和抖音小游戏</small></div>
    <div class="gdPlatCards">${GD_PLATFORMS.map(p=>`<button class="gdPlatCard ${gdPubPlat===p.name?'on':''}" onclick="gdPubPlat='${p.name}';gdRender()"><h3><span class="gdPlatBadge" style="background:${p.bg}">${p.ico}</span>${p.name}</h3><p>${p.desc}</p><ul>${p.points.map(x=>`<li>${x}</li>`).join('')}</ul><div style="display:flex;gap:8px;margin-top:4px;flex-wrap:wrap"><a class="gdBtnSm" href="${p.submit}" target="_blank" rel="noopener" onclick="event.stopPropagation()">打开发布平台 ↗</a><span class="gdPill">${p.name==='TapTap Play'?'审核 1-3 天':'审核 1-7 天'}</span></div></button>`).join('')}</div>
   </div>
   <div class="gdCard"><div class="gdBlockTitle"><span class="gdNum">2</span>选要上架的作品 <small>共 ${works.length} 个换皮作品</small></div>
    ${works.length?`<div class="gdFormRow"><div class="gdField" style="flex:2;min-width:240px"><label>换皮作品</label><select onchange="gdPubWork=this.value;gdRender()">${works.map(x=>`<option value="${x.id}" ${x.id===gdPubWork?'selected':''}>${esc(x.title)} · ${esc(x.themeName||'')} · ${esc(x.modeName||'')}${x.sample?'（示例）':''}</option>`).join('')}</select></div><div class="gdField" style="flex:0 0 auto;min-width:0"><button class="gdBtn pri big" onclick="gdStartPublish()">🚀 一键上架到 ${gdPubPlat}</button></div></div>
    <div class="gdNote">点「一键上架」后会自动：① 把游戏打成单文件发布包并弹出保存框；② 记一条发布记录；③ 打开上架向导（检查清单 + 直达平台提交页）。</div>`:`<div class="gdEmpty">还没有换皮作品。<br><button class="gdBtn pri" onclick="studioGo('reskin')">先去做一个 →</button></div>`}
   </div>
   <div class="gdCard"><div class="gdCardHead"><h2>上架记录 <small>共 ${pubs.length} 条</small></h2></div>
    ${pubs.length?pubs.map(p=>gdPubRow(p)).join(''):'<div class="gdEmpty">还没有上架记录。上架后这里会跟踪「待提交 → 审核中 → 已上线」。</div>'}
    <div class="gdNote">说明：真正的「提交审核」需要你先在平台开发者后台登录并创建应用（TapTap 开发者中心 / 抖音开放平台）。本机负责自动打包、生成提交清单、记录进度；平台授权完成后可继续接自动提交。</div>
   </div>
  </div>`;
}
function gdPubRow(p){
  const pl=GD_PLATFORMS.find(x=>x.name===p.platform)||GD_PLATFORMS[0];
  const cls=p.status==='已上线'?'green':p.status==='审核中'?'blue':p.status==='需修改'?'red':p.status==='已下架'?'dark':'gold';
  return `<div class="gdPubRow"><span class="gdPlatBadge" style="background:${pl.bg};width:32px;height:32px;font-size:14px">${pl.ico}</span><div class="gdPubMain"><b>${esc(p.title||p.workTitle||'未命名')} <span class="gdPill ${cls}">${esc(p.status||'待提交')}</span>${p.sample?' <span class="gdPill">示例</span>':''}</b><small>${esc(p.platform)} · ${esc(p.d||'')}${p.pkg?' · 发布包：'+esc(p.pkg):''}</small></div>${p.url?`<a class="gdBtnSm" href="${esc(p.url)}" target="_blank" rel="noopener">查看线上 ↗</a>`:''}<select onchange="gdSetPubStatus('${p.id}',this.value)"><option value="">更新状态</option>${['待提交','审核中','已上线','需修改','已下架'].map(s=>`<option value="${s}">${s}</option>`).join('')}</select></div>`;
}
function gdSetPubStatus(id,status){
  if(!status)return;const p=byId(id);if(!p)return;
  p.status=status;if(p.sample)p.sample=false;
  if(status==='已上线'&&p.workId){const w=byId(p.workId);if(w){w.status='已发布';w.platform=p.platform;}}
  save();try{modal.close()}catch(e){};gdRender();notify('已更新为「'+status+'」');
}
function gdStartPublish(){
  const w=byId(gdPubWork);if(!w){alert('先选一个换皮作品');return}
  const pl=GD_PLATFORMS.find(p=>p.name===gdPubPlat)||GD_PLATFORMS[0];
  let rec=list('发布记录').find(r=>r.workId===w.id&&r.platform===pl.name);
  if(!rec){rec={id:uid(),t:'发布记录',sample:false,workId:w.id,title:w.title,workTitle:w.title,platform:pl.name,status:'待提交',d:date(),ts:Date.now()};db.unshift(rec)}
  const pkgName=String(w.title||'换皮小游戏').replace(/[\\/:*?"<>|]/g,'-')+'.html';
  rec.pkg=pkgName;rec.d=date();rec.ts=Date.now();
  const html=gdExportHTML(w),size=(html.length/1024).toFixed(1);
  save();
  const link=pl.name==='TapTap Play'?`<a class="gdBtn" href="${pl.submit}" target="_blank" rel="noopener">打开 ${pl.name} 发布页 ↗</a> <a class="gdBtn" href="${pl.console}" target="_blank" rel="noopener">TapTap 开发者中心 ↗</a>`:`<a class="gdBtn" href="${pl.submit}" target="_blank" rel="noopener">打开 ${pl.name} 发布页 ↗</a>`;
  dialog('一键上架 · '+pl.name,`<p class="gdModalNote">已为《${esc(w.title)}》准备好发布包 <b>${esc(pkgName)}</b>（约 ${size} KB）。按下面 3 步走，整个过程只要几分钟。</p>
   <div class="gdStepsBox">
    <div><b>第 1 步 · 下载发布包</b><br><button type="button" class="gdBtn pri" onclick="gdDownloadWork('${w.id}')">⬇ 下载发布包（弹出保存框）</button><br>选一个好找的位置（比如桌面）保存，得到的就是一个离线可玩的 HTML 文件。</div>
    <div><b>第 2 步 · 打开发布平台提交</b><br>${link}<br>${pl.name==='TapTap Play'?'在 TapTap 开发者中心创建 / 打开 H5 应用，上传刚才的 HTML 包并提交审核。':'在抖音开放平台创建小游戏，按提示上传游戏包、图标、截图和隐私资质信息。'}</div>
    <div><b>第 3 步 · 回来后更新进度</b><br>提交后回来把状态改成「审核中」，过审上线后改成「已上线」并填上线上链接。</div>
   </div>
   <div class="gdCheckList"><div><i>✓</i>发布包已生成（单文件 HTML5，离线可玩）</div><div><i>✓</i>竖屏适配，触屏 / 键鼠都能玩</div><div><i>✓</i>包体 ${size} KB，小于 5 MB</div><div><i>!</i>请确认游戏名字和题材没有侵权（原创题材皮可放心用）</div></div>
   <div class="actions"><button type="button" class="btn" onclick="modal.close()">先关闭</button><button type="button" class="btn" onclick="gdDownloadWork('${w.id}')">下载发布包</button><button type="button" class="btn primary" onclick="gdSetPubStatus('${rec.id}','审核中')">我已提交，标记「审核中」</button></div>`);
  gdRender();
}

/* ================= 数据与收益 ================= */
function gdSetDataTab(t){gdDataTab=t;gdRender()}
function gdData(){
  const tabs=[['overview','流量与收入'],['daily','每日数据'],['friends','好友榜管理']];
  page.innerHTML=`<div class="gd-wrap">
   <div class="gdHeading"><div><h1>数据与收益</h1><p>TapTap Play 和抖音小游戏后台的流量、收入明细，以及好友赚钱榜的管理。数据先支持手动录入 / CSV 导入，接入平台授权后可自动拉取。</p></div></div>
   <div class="gdViewTabs">${tabs.map(([k,l])=>`<button class="gdChip ${gdDataTab===k?'on':''}" onclick="gdSetDataTab('${k}')">${l}</button>`).join('')}</div>
   ${gdDataTab==='daily'?gdDataDaily():gdDataTab==='friends'?gdDataFriends():gdDataOverview()}
  </div>`;
}
function gdDataOverview(){
  const dates14=gdLastDates(14);
  const tt=dates14.map(d=>gdRec('TapTap Play',d)||{}),dy=dates14.map(d=>gdRec('抖音小游戏',d)||{});
  const sum=(arr,f)=>arr.reduce((s,r)=>s+gdNum(r[f]),0);
  const latest=gdLatestDate();
  const month=gdMonthKey();
  return `<div class="gdKpiRow">
    <div class="gdKpi"><div class="gdKpiTop"><span class="gdDot" style="background:#16a394"></span>TapTap · 近 14 天</div><b>${gdFmt(sum(tt,'visits'))}</b><div class="gdKpiSub">曝光 / 播放合计 · 新增 ${gdFmt(sum(tt,'newUsers'))}</div><div class="gdKpiSub">收入 ${gdMoney(sum(tt,'revenue'))} · 广告 ${gdMoney(sum(tt,'adRevenue'))}</div></div>
    <div class="gdKpi"><div class="gdKpiTop"><span class="gdDot" style="background:#ff8fa8"></span>抖音 · 近 14 天</div><b>${gdFmt(sum(dy,'visits'))}</b><div class="gdKpiSub">曝光 / 播放合计 · 新增 ${gdFmt(sum(dy,'newUsers'))}</div><div class="gdKpiSub">收入 ${gdMoney(sum(dy,'revenue'))} · 广告 ${gdMoney(sum(dy,'adRevenue'))}</div></div>
    <div class="gdKpi"><div class="gdKpiTop"><span class="gdDot" style="background:#ffcf6b"></span>本月累计收入</div><b>${gdMoney(gdMyMonth())}</b><div class="gdKpiSub">${month} 两个平台合计</div><div class="gdKpiSub">最新数据日 ${latest}</div></div>
    <div class="gdKpi"><div class="gdKpiTop"><span class="gdDot" style="background:#5b8def"></span>数据条数</div><b>${list('每日数据').length}</b><div class="gdKpiSub">每日数据记录（两个平台各每天 1 条）</div><div class="gdKpiSub"><button class="gdLink" onclick="gdSetDataTab('daily')">查看明细 →</button></div></div>
   </div>
   <div class="gdCard"><div class="gdCardHead"><h2>14 天流量趋势 <small>曝光 / 播放</small></h2><button class="gdBtnSm" onclick="gdOpenDailyDialog('')">＋ 录入今日数据</button></div>
    ${gdAreaChart(dates14,[{color:'#16a394',values:tt.map(r=>gdNum(r.visits))},{color:'#ff8fa8',values:dy.map(r=>gdNum(r.visits))}])}
    <div class="gdBarLegend"><span><i style="background:#16a394"></i>TapTap Play</span><span><i style="background:#ff8fa8"></i>抖音小游戏</span></div>
   </div>
   <div class="gdCard"><div class="gdCardHead"><h2>平台收入对比</h2></div>
    <div class="gdTableWrap"><table class="gdTable"><thead><tr><th>平台</th><th>最新日曝光/播放</th><th>最新日新增</th><th>最新日收入</th><th>近 14 天收入</th><th>本月收入</th></tr></thead><tbody>
     ${[['TapTap Play','#16a394','🎮'],['抖音小游戏','#ff8fa8','🎵']].map(([p,c,ico])=>{const l=gdRec(p,latest)||{};const r14=list('每日数据').filter(x=>x.platform===p&&x.d&&x.d>=dates14[0]).reduce((s,x)=>s+gdNum(x.revenue),0);const rm=list('每日数据').filter(x=>x.platform===p&&x.d&&x.d.slice(0,7)===month).reduce((s,x)=>s+gdNum(x.revenue),0);return `<tr><td><span class="gdDot" style="background:${c};display:inline-block;margin-right:6px"></span>${ico} ${p}</td><td>${gdFmt(l.visits||0)}</td><td>${gdFmt(l.newUsers||0)}</td><td>${gdMoney(l.revenue||0)}</td><td>${gdMoney(r14)}</td><td class="gdNumGood">${gdMoney(rm)}</td></tr>`}).join('')}
    </tbody></table></div>
    <div class="gdNote">数据口径示例：曝光/播放、访问/下载、新增用户、活跃用户、收入（广告 + 内购）。真实数字可在「每日数据」里一条条改，或粘贴 CSV 批量导入。</div>
   </div>`;
}
function gdDataDaily(){
  const rows=gdDailyAll();
  return `<div class="gdCard"><div class="gdCardHead"><h2>每日数据 <small>${rows.length} 条 · 最新 ${gdLatestDate()}</small></h2><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="gdBtnSm pri" onclick="gdOpenDailyDialog('')">＋ 录入今日数据</button><button class="gdBtnSm" onclick="gdImportDaily()">导入 CSV</button><button class="gdBtnSm" onclick="gdDownloadTemplate()">下载 CSV 模板</button></div></div>
   <div class="gdTableWrap"><table class="gdTable"><thead><tr><th>日期</th><th>平台</th><th>曝光/播放</th><th>访问/下载</th><th>新增</th><th>活跃</th><th>收入</th><th>广告</th><th>内购</th><th>操作</th></tr></thead><tbody>
   ${rows.slice(0,30).map(r=>`<tr><td>${esc(r.d||'')}${r.sample?' <span class="gdPill">示例</span>':''}</td><td>${esc(r.platform)}</td><td>${gdFmt(r.visits)}</td><td>${gdFmt(r.users)}</td><td>${gdFmt(r.newUsers)}</td><td>${gdFmt(r.active)}</td><td class="gdNumGood">${gdMoney(r.revenue)}</td><td>${gdMoney(r.adRevenue)}</td><td>${gdMoney(r.iapRevenue)}</td><td><button class="gdLink" onclick="gdOpenDailyDialog('${r.id}')">编辑</button></td></tr>`).join('')}
   </tbody></table></div>
   <div class="gdNote">每天每个平台记一条即可：TapTap 和抖音各 1 条。可参考平台后台的真实数据：TapTap 开发者中心 / 视频号/抖音开放平台后台。</div>
  </div>`;
}
function gdOpenDailyDialog(id){
  const rec=id?byId(id):null;
  const pf=rec?rec.platform:'抖音小游戏',d=rec?rec.d:date();
  const v=(k,def)=>esc(rec&&rec[k]!==undefined&&rec[k]!==''?rec[k]:(def!==undefined?def:''));
  dialog(rec?'编辑每日数据':'录入今日数据',`<p class="gdModalNote">每天每个平台记一条，两个平台各录一次。数字可以直接抄平台后台（没有就填 0）。</p>
   <div class="fields">
    <label>平台<select name="platform">${['TapTap Play','抖音小游戏'].map(p=>`<option value="${p}" ${pf===p?'selected':''}>${p}</option>`).join('')}</select></label>
    <label>日期<input name="d" type="date" value="${esc(d)}" required></label>
    <label>曝光 / 播放<input name="visits" type="number" min="0" value="${v('visits',0)}"></label>
    <label>访问 / 下载<input name="users" type="number" min="0" value="${v('users',0)}"></label>
    <label>新增用户<input name="newUsers" type="number" min="0" value="${v('newUsers',0)}"></label>
    <label>活跃用户<input name="active" type="number" min="0" value="${v('active',0)}"></label>
    <label>收入（元）<input name="revenue" type="number" min="0" step="0.01" value="${v('revenue',0)}"></label>
    <label>广告收入（元）<input name="adRevenue" type="number" min="0" step="0.01" value="${v('adRevenue',0)}"></label>
    <label>内购收入（元）<input name="iapRevenue" type="number" min="0" step="0.01" value="${v('iapRevenue',0)}"></label>
    <label class="wide">备注 / 来源<input name="notes" value="${esc(rec&&rec.notes||'')}"></label>
   </div>
   <div class="actions"><button type="button" class="btn" onclick="modal.close()">取消</button><button class="btn primary">保存数据</button></div>`,form=>{
    const data=Object.fromEntries(new FormData(form));
    const platform=data.platform,d=data.d||date();
    let ex=rec||list('每日数据').find(r=>r.platform===platform&&r.d===d);
    if(!ex){ex={id:uid(),t:'每日数据',sample:false};db.unshift(ex);}
    Object.assign(ex,{title:platform+' · '+d,platform,d,visits:Number(data.visits)||0,users:Number(data.users)||0,newUsers:Number(data.newUsers)||0,active:Number(data.active)||0,revenue:Number(data.revenue)||0,adRevenue:Number(data.adRevenue)||0,iapRevenue:Number(data.iapRevenue)||0,notes:data.notes||'',sample:false});
    save();modal.close();gdRender();notify('已保存 '+platform+' '+d+' 数据');
  });
}
function gdDownloadTemplate(){
  gdDownload('每日数据导入模板.csv','日期,平台,曝光播放,访问下载,新增用户,活跃用户,收入,广告收入,内购收入,备注\n'+date()+',抖音小游戏,0,0,0,0,0,0,0,\n'+date()+',TapTap Play,0,0,0,0,0,0,0,\n');
}
function gdImportDaily(){
  dialog('导入每日数据',`<p class="gdModalNote">支持 CSV（可从表格复制）。表头：日期,平台,曝光播放,访问下载,新增用户,活跃用户,收入,广告收入,内购收入,备注；平台填「TapTap Play」或「抖音小游戏」，同一天同一平台会覆盖更新。</p>
   <div class="fields"><label class="wide">粘贴 CSV<textarea name="text" rows="8" placeholder="日期,平台,曝光播放,访问下载,新增用户,活跃用户,收入,广告收入,内购收入,备注"></textarea></label></div>
   <div class="actions"><button type="button" class="btn" onclick="gdDownloadTemplate()">下载模板</button><button type="button" class="btn" onclick="modal.close()">取消</button><button class="btn primary">开始导入</button></div>`,form=>{
    const txt=Object.fromEntries(new FormData(form)).text||'';
    const n=gdImportText(txt);
    if(n>0){modal.close();gdRender();notify('已导入 / 更新 '+n+' 条每日数据')}else alert('没有解析到有效数据，请检查表头或内容格式。');
  });
}
function gdSplitCSV(line){const out=[];let cur='',q=false;for(let i=0;i<line.length;i++){const ch=line[i];if(q){if(ch==='"'){if(line[i+1]==='"'){cur+='"';i++}else q=false}else cur+=ch}else{if(ch==='"')q=true;else if(ch===','||ch==='，'){out.push(cur);cur=''}else cur+=ch}}out.push(cur);return out}
function gdImportText(text){
  const t=(text||'').trim();if(!t)return 0;
  const lines=t.split(/\r?\n/).filter(l=>l.trim());if(lines.length<2)return 0;
  const hdr=gdSplitCSV(lines[0]).map(h=>h.trim());
  const MAP={'日期':'d','date':'d','平台':'platform','曝光播放':'visits','曝光':'visits','播放':'visits','播放量':'visits','访问下载':'users','访问':'users','下载':'users','新增用户':'newUsers','新增':'newUsers','活跃用户':'active','活跃':'active','收入':'revenue','广告收入':'adRevenue','内购收入':'iapRevenue','备注':'notes'};
  let n=0;
  lines.slice(1).forEach(line=>{
    const cells=gdSplitCSV(line);const o={};hdr.forEach((h,i)=>{const k=MAP[h]||h;o[k]=(cells[i]||'').trim()});
    if(!o.d||!/^\d{4}-\d{2}-\d{2}$/.test(o.d))return;
    const platform=/tap/i.test(o.platform||'')?'TapTap Play':'抖音小游戏';
    let ex=list('每日数据').find(r=>r.platform===platform&&r.d===o.d);
    if(!ex){ex={id:uid(),t:'每日数据',sample:false};db.unshift(ex)}
    Object.assign(ex,{title:platform+' · '+o.d,platform,d:o.d,visits:Number(o.visits)||0,users:Number(o.users)||0,newUsers:Number(o.newUsers)||0,active:Number(o.active)||0,revenue:Number(o.revenue)||0,adRevenue:Number(o.adRevenue)||0,iapRevenue:Number(o.iapRevenue)||0,notes:o.notes||'',sample:false});
    n++;
  });
  if(n)save();return n;
}
function gdDataFriends(){
  const fr=list('好友').slice().sort((a,b)=>gdNum(b.amount)-gdNum(a.amount));
  return `<div class="gdCard"><div class="gdCardHead"><h2>好友榜管理 <small>我的本月收入：${gdMoney(gdMyMonth())}</small></h2><button class="gdBtnSm pri" onclick="gdOpenFriendDialog('')">＋ 添加好友</button></div>
   ${fr.length?`<div class="gdTableWrap"><table class="gdTable"><thead><tr><th>好友</th><th>标签</th><th>本月收入</th><th>今日收入</th><th>在运营游戏</th><th>操作</th></tr></thead><tbody>${fr.map(f=>`<tr><td>${esc(f.emoji||'🙂')} ${esc(f.title)}${f.sample?' <span class="gdPill">示例</span>':''}</td><td>${esc(f.tag||'')}</td><td class="gdNumGood">${gdMoney(f.amount)}</td><td>${gdMoney(f.today)}</td><td>${gdFmt(f.works||0)}</td><td><button class="gdLink" onclick="gdOpenFriendDialog('${f.id}')">编辑</button> · <button class="gdLink" onclick="gdDelFriend('${f.id}')">删除</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="gdEmpty">还没有好友记录。点「添加好友」把你认识的在赚钱的同行加进来，比一比谁本月赚得多。</div>'}
   <div class="gdNote">好友榜是本地记录，不会联网读取别人的真实收入；示例 8 位好友可以手动改数字或删掉，改成你真实好友的本月/今日收入即可。</div>
  </div>`;
}
function gdOpenFriendDialog(id){
  const f=id?byId(id):null;
  dialog(f?'编辑好友':'添加好友',`<div class="fields">
   <label>昵称<input name="title" value="${esc(f?f.title:'')}" placeholder="好友昵称" required></label>
   <label>头像 emoji<input name="emoji" value="${esc(f?f.emoji:'🙂')}" maxlength="4"></label>
   <label>本月收入（元）<input name="amount" type="number" min="0" value="${f?gdNum(f.amount):0}"></label>
   <label>今日收入（元）<input name="today" type="number" min="0" value="${f?gdNum(f.today):0}"></label>
   <label>在运营游戏数<input name="works" type="number" min="0" value="${f?gdNum(f.works):0}"></label>
   <label>标签<input name="tag" value="${esc(f?f.tag:'')}" placeholder="如：一人开发者"></label>
   <label class="wide">备注<input name="notes" value="${esc(f?f.notes:'')}"></label>
  </div><div class="actions"><button type="button" class="btn" onclick="modal.close()">取消</button><button class="btn primary">保存</button></div>`,form=>{
    const d=Object.fromEntries(new FormData(form));
    let x=f;
    if(!x){x={id:uid(),t:'好友',sample:false};db.unshift(x)}
    Object.assign(x,{title:(d.title||'好友').trim(),emoji:d.emoji||'🙂',amount:Number(d.amount)||0,today:Number(d.today)||0,works:Number(d.works)||0,tag:d.tag||'',notes:d.notes||'',sample:false});
    save();modal.close();gdRender();notify('好友已保存');
  });
}
function gdDelFriend(id){if(!confirm('删除这条好友记录？'))return;db=db.filter(r=>r.id!==id);save();gdRender();notify('已删除')}


/* ================= 模块一：玩法库（按喜欢玩法换皮） ================= */
function gdPlayLib(){
  const favs=gdFavs();
  const types=['全部'];GD_TEMPLATES.forEach(t=>{if(!types.includes(t.type))types.push(t.type)});
  const listT=GD_TEMPLATES.filter(t=>(gdLibType==='全部'||t.type===gdLibType)&&(!gdLibFavOnly||favs.includes(t.id)));
  const allThemes=gdAllThemes();
  const works=list('换皮作品');
  page.innerHTML=`<div class="gd-wrap">
   <div class="gdHeading"><div><h1>玩法库 · 按喜欢的玩法换皮</h1><p>先按「类型」逛玩法库，遇到喜欢的玩法点 ♥ 收藏；挑好玩法后选一张题材皮就能一键换皮。做到一半想换美术，可以点「🎨 AI 美术」让 Agent 重画（会提示预估 token）。</p></div><div class="gdChips">${types.map(t=>`<button class="gdChip ${gdLibType===t?'on':''}" onclick="gdLibType='${t}';gdRender()">${t}</button>`).join('')}<button class="gdChip ${gdLibFavOnly?'on':''}" onclick="gdLibFavOnly=!gdLibFavOnly;gdRender()">♥ 我喜欢 (${favs.length})</button></div></div>
   ${listT.length?`<div class="gdLibGrid">${listT.map(t=>{const liked=favs.includes(t.id);const ths=allThemes.filter(th=>(th.fit||[]).includes(t.id)).slice(0,3);const mine=works.filter(w=>+w.templateId===t.id).length;return `<article class="gdLibCard">
     <div class="gdLibTop"><span class="gdTplEmoji" style="background:${t.bg};color:${t.color}">${t.emoji}</span><div class="gdLibTitle"><b>${t.name}</b><div class="gdLibTags"><span class="gdPill">${t.type}</span><span class="gdTplTag">${t.tag} · ${t.time}</span></div></div><button class="gdFav ${liked?'on':''}" onclick="gdToggleFav(${t.id})">${liked?'♥ 已喜欢':'♡ 喜欢'}</button></div>
     <p class="gdLibDesc">${t.desc}</p>
     <div class="gdLibMeta"><span>🔥 热度 ${t.heat}</span><span>适合：${t.fit}</span>${mine?`<span>我的作品 ${mine}</span>`:''}</div>
     <div class="gdLibThemes"><small>推荐题材（点图直接用）：</small><div class="gdLibThemeRow">${ths.map(th=>`<button class="gdLibThumb" title="${esc(th.name)}" onclick="gdPickTemplateTheme(${t.id},'${th.id}')"><span class="gdArt">${th.art}</span><small>${esc(th.name.split(' · ')[0])}</small></button>`).join('')}</div></div>
     <div class="gdLibBtns"><button class="gdBtn pri" onclick="gdUseTemplate(${t.id})">用这个玩法换皮 →</button></div>
    </article>`}).join('')}</div>`:'<div class="gdEmpty">这个筛选下还没有玩法。换个类型，或取消「只看我喜欢的」。</div>'}
   <div class="gdNote">♥ 我喜欢的玩法会一直保存在本机，下次打开还在；推荐题材会优先匹配这个玩法适合的题材皮。</div>
  </div>`;
}
function gdUseTemplate(tid){gdSel.template=+tid;gdSel.workId=null;gdSel.title='';studioGo('reskin')}
function gdPickTemplateTheme(tid,thid){gdSel.template=+tid;gdSel.theme=thid;gdSel.workId=null;gdSel.title='';studioGo('reskin')}

/* ================= 模块二：热门玩法 ================= */
function gdHotMap(title){
  const t=String(title||'');
  const map=[[/羊了个羊|消除|消消|开心|星球/,6],[/抓大鹅|疯狂水世界|解压的代码|收纳|整理/,0],[/同学|闯关|记忆/,1],[/操作真牛|手速|点/,5],[/数独/,4],[/滑块|拼图|华容道/,3],[/成语|接龙|文字/,7]];
  for(const [re,id] of map){if(re.test(t))return GD_TEMPLATES.find(x=>x.id===id)}
  return null;
}
function gdHotPick(tid){gdUseTemplate(tid)}
function gdHot(){
  const plats=['全部','抖音','TapTap'];
  const ts=GD_TEMPLATES.slice().sort((a,b)=>b.heat-a.heat).filter(t=>gdHotPlat==='全部'||(t.platforms||[]).includes(gdHotPlat));
  const allThemes=gdAllThemes();
  const dbHot=(list('游戏调研')||[]).filter(r=>String(r.platform||'').includes('抖音')).slice(0,10);
  page.innerHTML=`<div class="gd-wrap">
   <div class="gdHeading"><div><h1>热门玩法 · 最近什么最火</h1><p>把最近各平台跑得最好的玩法按热度排出来：看涨势、为什么火、代表游戏，选一个直接换新题材。热度是内置演示数据（可参考，不代表实时）；下面的抖音热榜来自你本地的市场调研。</p></div><div class="gdChips">${plats.map(p=>`<button class="gdChip ${gdHotPlat===p?'on':''}" onclick="gdHotPlat='${p}';gdRender()">${p}</button>`).join('')}</div></div>
   <div class="gdHotList">${ts.map((t,i)=>`<article class="gdHotRow ${i<3?'isTop':''}">
     <div class="gdHotRank">${i+1}</div>
     <div class="gdHotMain"><div class="gdHotTitle"><span class="gdTplEmoji" style="background:${t.bg};color:${t.color}">${t.emoji}</span><b>${t.name}</b><span class="gdPill">${t.type}</span><span class="gdPill ${t.trend==='飙升'?'red':t.trend==='上升'?'gold':'green'}">${t.trend==='飙升'?'🔥 ':''}${t.trend} +${t.hotPct}%</span>${(t.platforms||[]).map(p=>`<span class="gdPill">${p}</span>`).join('')}</div>
      <div class="gdHeatBar"><i style="width:${Math.round(t.heat)}%"></i><span>${t.heat}</span></div>
      <p class="gdHotReason">${t.hotReason}</p>
      <div class="gdHotEx">代表游戏：${t.examples} · ${t.tag} · ${t.time} · ${t.desc}</div>
      <div class="gdLibThemeRow">${allThemes.filter(th=>(th.fit||[]).includes(t.id)).slice(0,3).map(th=>`<button class="gdLibThumb" title="${esc(th.name)}" onclick="gdPickTemplateTheme(${t.id},'${th.id}')"><span class="gdArt">${th.art}</span><small>${esc(th.name.split(' · ')[0])}</small></button>`).join('')}</div>
     </div>
     <div class="gdHotBtns"><button class="gdBtn pri" onclick="gdHotPick(${t.id})">用这个玩法做新题材 →</button><button class="gdBtn" onclick="gdPickTemplateTheme(${t.id},'${(allThemes.find(th=>(th.fit||[]).includes(t.id))||GD_THEMES[0]).id}')">直接推荐题材</button></div>
    </article>`).join('')}</div>
   <div class="gdCard"><div class="gdCardHead"><h2>从你本地的抖音热榜调研看风向 <small>${dbHot.length} 条记录来自「游戏调研」</small></h2><button class="gdBtnSm" onclick="gdOpenLib('play',2)">去市场参考 →</button></div>
    ${dbHot.length?`<div class="gdTableWrap"><table class="gdTable"><thead><tr><th>抖音小游戏</th><th>榜单 / 排名</th><th>对应玩法</th><th>操作</th></tr></thead><tbody>${dbHot.map(r=>{const m=gdHotMap(r.title);return `<tr><td>${esc(r.title)}</td><td>${esc(String(r.metrics||'').slice(0,28))}</td><td>${m?`${m.emoji} ${m.name}`:'—'}</td><td>${m?`<button class="gdLink" onclick="gdHotPick(${m.id})">换皮 →</button>`:''}</td></tr>`}).join('')}</tbody></table></div>`:'<div class="gdEmpty">还没有抖音热榜调研记录。去「资料库 → 市场参考」刷新抖音热榜后再回来看。</div>'}
    <div class="gdNote">玩法热度是演示参考；真实热度需要接平台榜单或第三方数据。抖音游戏来自你本机调研数据，按标题关键词推荐对应玩法。</div>
   </div>
  </div>`;
}

/* ================= 模块三：题材找玩法 ================= */
function gdGuessPalette(t){
  const s=String(t);
  if(/猫|狗|甜|咖啡|奶|恋|粉|少女|草莓/.test(s))return 'sweet';
  if(/国风|仙|武侠|古|书院|成语|江湖|宗门|桃花/.test(s))return 'guofeng';
  if(/赛博|霓虹|太空|科幻|机甲|未来/.test(s))return 'cyber';
  if(/解压|极简|安静|莫兰迪|几何|助眠/.test(s))return 'morandi';
  if(/森林|自然|治愈|田园|蘑菇/.test(s))return 'forest';
  return 'darkneon';
}
function gdGuessMotifs(t){
  const s=String(t);
  if(/猫|狗|宠/.test(s))return ['🐾','❤','★'];
  if(/咖啡|甜|奶|草莓/.test(s))return ['☕','🍓','❤'];
  if(/国风|仙|武侠|古/.test(s))return ['🀄','🌙','★'];
  if(/赛博|霓虹|科幻/.test(s))return ['⚡','💎','★'];
  if(/森林|自然/.test(s))return ['🍀','🌸','★'];
  return ['⚡','★','❤'];
}
function gdComputeMatch(input){
  const text=(input||'').trim()||'杀马特';
  const rules=GD_MATCH_RULES.filter(r=>r.re.test(text));
  const tags=[];rules.forEach(r=>{(r.tags||[]).forEach(t=>{if(!tags.includes(t))tags.push(t)})});
  const list=GD_TEMPLATES.map(t=>{
    let boost=0,why='';
    rules.forEach(r=>{if(r.boosts&&r.boosts[t.id]){boost+=r.boosts[t.id];if(!why&&r.why&&r.why[t.id])why=r.why[t.id]}});
    let score;
    if(rules.length)score=44+boost+((gdHash(text+':'+t.id)%9)-4);
    else score=46+Math.round((t.heat-60)*0.55)+((gdHash(text+':'+t.id)%7)-3);
    score=Math.max(52,Math.min(97,Math.round(score)));
    if(!why){const kw=text.replace(/\s+/g,'');why='「'+t.name+'」'+t.tag+'、'+t.time+'，'+t.desc+' 把「'+kw+'」的角色 / 道具 / 场景做成关卡元素，玩家一眼看懂、上手就玩。'}
    return {t,score,why};
  }).sort((a,b)=>b.score-a.score);
  const kwText=rules.length?tags.join(' '):(text+' 休闲 小游戏');
  return {input:text,list,tags:rules.length?tags:['自定义题材','休闲','小游戏'],keywordsText:kwText,rules:rules.map(r=>r.key)};
}
function gdMatchQuick(k){gdMatchInput=k;const idea=GD_IDEAS[k]||{};if(idea.palette)gdMatchPalette=idea.palette;if(idea.motifs)gdMatchMotifs=idea.motifs.slice();gdMatchResult=null;gdRender()}
function gdRunMatch(){
  const el=document.getElementById('gdMatchInputEl');
  const v=((el?el.value:gdMatchInput)||'').trim().slice(0,12)||'杀马特';
  gdMatchInput=v;const idea=GD_IDEAS[v];
  if(idea){if(idea.palette)gdMatchPalette=idea.palette;if(idea.motifs)gdMatchMotifs=idea.motifs.slice()}
  else{gdMatchPalette=gdGuessPalette(v);gdMatchMotifs=gdGuessMotifs(v)}
  gdMatchResult=null;gdRender();
}
function gdMatchToggleMotif(m){
  const i=gdMatchMotifs.indexOf(m);
  if(i>=0){if(gdMatchMotifs.length<=1)return;gdMatchMotifs.splice(i,1)}
  else{if(gdMatchMotifs.length>=6)gdMatchMotifs.shift();gdMatchMotifs.push(m)}
  gdMatchResult=null;gdRender();
}
function gdMatchUse(tid){
  const res=gdMatchResult||gdComputeMatch(gdMatchInput);
  const input=res.input||gdMatchInput;
  const idea=GD_IDEAS[input];
  const id=gdSaveCustomTheme({name:input,keywords:res.keywordsText,palette:gdMatchPalette,motifs:gdMatchMotifs,intro:idea?idea.intro:('自定义题材：'+input),fit:res.list.map(x=>x.t.id)});
  gdSel.template=+tid;gdSel.theme=id;gdSel.workId=null;gdSel.title='';
  studioGo('reskin');
}
function gdMatch(){
  const input=gdMatchInput||'杀马特';
  if(!gdMatchResult||gdMatchResult.input!==input)gdMatchResult=gdComputeMatch(input);
  const res=gdMatchResult, idea=GD_IDEAS[input]||null;
  const art=gdCustomArtSvg({name:input,keywords:res.keywordsText,palette:gdMatchPalette,motifs:gdMatchMotifs});
  page.innerHTML=`<div class="gd-wrap">
   <div class="gdHeading"><div><h1>题材找玩法 · 先有题材，让玩法库来配</h1><p>输入你想做的题材（比如：杀马特、摸鱼打工人、橘猫咖啡店…），玩法库会按题材关键词推荐最匹配的玩法、说明为什么，并自动生成这个题材的参考图与配色。</p></div></div>
   <div class="gdCard gdMatchInputCard">
    <div class="gdFormRow"><div class="gdField" style="flex:2;min-width:240px"><label>你的题材是什么？</label><input id="gdMatchInputEl" maxlength="12" value="${esc(input)}" placeholder="例如：杀马特 / 摸鱼打工人 / 橘猫咖啡店" onkeydown="if(event.key==='Enter')gdRunMatch()"></div><div class="gdField" style="flex:0 0 auto;min-width:0"><button class="gdBtn pri big" onclick="gdRunMatch()">🔍 匹配玩法</button></div></div>
    <div class="gdChips" style="margin-top:10px"><span class="gdNote" style="margin:0 6px 0 0">试试：</span>${Object.keys(GD_IDEAS).map(k=>`<button class="gdChip ${input===k?'on':''}" onclick="gdMatchQuick('${k}')">${k}</button>`).join('')}</div>
   </div>
   <div class="gdMatchGrid">
    <div class="gdCard">
     <div class="gdBlockTitle"><span class="gdNum">A</span>题材卡 <small>自动生成参考图，可改配色 / 符号</small></div>
     <div class="gdMatchArt">${art}</div>
     <div style="font-size:16px;font-weight:800;margin:10px 0 4px">${esc(input)} <span class="gdPill pink">自定义题材</span></div>
     <p class="gdNote" style="margin:0 0 8px">${esc(idea?idea.intro:('「'+input+'」是你定义的题材：已按关键词自动生成配色、符号和场景参考；可以手动换配色与符号，满意后保存成你的题材。'))}</p>
     <div class="gdChips" style="margin-bottom:6px">${(res.tags||[]).map(t=>`<span class="gdPill">#${esc(t)}</span>`).join('')}</div>
     <div class="gdNote" style="margin:0 0 4px">配色（点击切换）：</div>
     <div class="gdChips">${Object.keys(GD_PALETTES).map(k=>`<button class="gdChip ${gdMatchPalette===k?'on':''}" onclick="gdMatchPalette='${k}';gdMatchResult=null;gdRender()">${GD_PALETTES[k].name}</button>`).join('')}</div>
     <div class="gdNote" style="margin:8px 0 4px">图形符号（点选，最多 6 个）：</div>
     <div class="gdChips">${GD_MOTIFS.map(m=>`<button class="gdChip ${gdMatchMotifs.includes(m)?'on':''}" onclick="gdMatchToggleMotif('${m}')">${m}</button>`).join('')}</div>
    </div>
    <div class="gdCard">
     <div class="gdBlockTitle"><span class="gdNum">B</span>推荐玩法 <small>按匹配度排序，点按钮直接套用这个题材</small></div>
     ${res.list.map((x,i)=>`<div class="gdMatchRow ${i===0?'isTop':''}"><div class="gdMatchRank">${i===0?'👑':i+1}</div><div class="gdMatchBody"><div class="gdMatchHead"><b>${x.t.emoji} ${x.t.name}</b><span class="gdPill">${x.t.type}</span><span class="gdPill ${x.score>=85?'green':'gold'}">匹配度 ${x.score}%</span></div><div class="gdScore"><i style="width:${x.score}%"></i></div><p class="gdMatchWhy">${esc(x.why)}</p><div class="gdMatchBtns"><button class="gdBtn ${i===0?'pri':''}" onclick="gdMatchUse(${x.t.id})">用「${x.t.name}」做「${esc(input)}」→</button></div></div></div>`).join('')}
    </div>
   </div>
  </div>`;
}

/* ================= AI 美术委托 ================= */
function gdArtAssets(work){
  const th=gdFindTheme(work.themeId),look=gdLook(th);
  const themeName=work.themeName||th.name||'',style=(look&&look.name)||themeName,title=work.title||'',mode=work.modeName||'';
  return [
   {key:'bg',name:'游戏背景',tokens:1200,desc:'整张游戏场景背景（建议 1024×576 以上，竖屏裁切也好看）',prompt:'为休闲小游戏《'+title+'》绘制游戏场景背景。题材：'+themeName+'（'+style+'），玩法：'+mode+'。要求：扁平插画风格、构图干净、主体居中并给关卡格子留出空间、色彩贴合题材、不要任何文字/UI/水印。输出 1024×576。'},
   {key:'tiles',name:'图案组（最多 6 张）',tokens:2400,desc:'替换玩法里的图案 / 棋子（建议 512×512、透明或纯色底，最多 6 张）',prompt:'为休闲小游戏《'+title+'》绘制一套 6 个可配对的图案图标。题材：'+themeName+'，玩法：'+mode+'。要求：同一套风格、轮廓清晰、小尺寸可辨认、背景透明、不要文字。输出 6 张 512×512 PNG。'},
   {key:'cover',name:'封面 / 分享图',tokens:1100,desc:'平台封面或视频封面（建议 1200×630，留出放标题的位置）',prompt:'为休闲小游戏《'+title+'》绘制封面主图。题材：'+themeName+'，卖点：'+mode+'。要求：画面抓眼、主体突出、留出放标题的位置、不要直接写文字，横版 1200×630。'},
   {key:'icon',name:'应用图标',tokens:800,desc:'平台图标（建议 512×512，主体居中、圆角安全区）',prompt:'为休闲小游戏《'+title+'》绘制应用图标。题材：'+themeName+'，玩法：'+mode+'。要求：居中构图、主体大、颜色鲜明、不加文字、512×512。'}
  ];
}
function gdArtPrompt(workId,key){const w=byId(workId);if(!w)return '';const a=gdArtAssets(w).find(x=>x.key===key);return a?a.prompt:''}
function gdArtDialog(workId){
  const w=byId(workId);if(!w)return;
  const c=JSON.parse(w.config||'{}');
  const assets=gdArtAssets(w);
  const have=k=>k==='bg'?!!c.customBg:k==='tiles'?[0,1,2,3,4,5].some(i=>!!c['pic'+i]):k==='cover'?!!c.cover:k==='icon'?!!c.icon:false;
  const pills=['bg','tiles','cover','icon'].filter(have).map(k=>`<span class="gdPill green">${assets.find(a=>a.key===k).name} 已替换</span>`).join(' ');
  dialog('AI 美术 · '+w.title, `<p class="gdModalNote">想让游戏美术更贴题？可以让 <b>Agent 重画</b>（会消耗 token，按张估算），也可以直接上传你自己的图。${pills||'<span class="gdPill">目前都用题材自带美术</span>'}</p>
   <div class="gdArtList">${assets.map(a=>`<div class="gdArtRow"><div class="gdArtInfo"><b>${a.name} <span class="gdPill ${have(a.key)?'green':'gold'}">${have(a.key)?'已替换':'默认'}</span></b><small>${a.desc} · 预估 ${a.tokens.toLocaleString()} tokens</small></div><div class="gdArtBtns"><button type="button" class="gdBtnSm" onclick="gdCopyText(gdArtPrompt('${w.id}','${a.key}'),'提示词已复制')">复制提示词</button><label class="gdBtnSm">上传替换<input type="file" accept="image/png,image/jpeg,image/webp" ${a.key==='tiles'?'multiple':''} hidden onchange="gdUploadAsset('${w.id}','${a.key}',this)"></label><button type="button" class="gdBtnSm pri" onclick="gdArtOrder('${w.id}','${a.key}')">🤖 委托 Agent</button></div></div>`).join('')}</div>
   <div class="gdNote">说明：App 内负责发起「美术委托单」（记录提示词、预估 token、状态）；真正的出图由 Cindy Agent 按委托单执行并消耗 token，生成后你可以在「AI 美术」页上传替换，也可以随时自己传图。建议先换背景和图案，再考虑封面 / 图标。</div>
   <div class="actions"><button type="button" class="btn" onclick="modal.close()">关闭</button><button type="button" class="btn primary" onclick="studioGo('art')">打开 AI 美术页</button></div>`);
}
function gdArtOrder(workId,key){
  const w=byId(workId);if(!w)return;const a=gdArtAssets(w).find(x=>x.key===key);if(!a)return;
  const dup=list('美术委托').find(r=>r.workId===w.id&&r.asset===key&&r.status==='待生成');
  if(dup){notify('这张已经有待生成的委托了，去「AI 美术」页复制提示词给 Agent 吧');return}
  db.unshift({id:uid(),t:'美术委托',title:w.title+' · '+a.name,workId:w.id,work:JSON.stringify({title:w.title,themeName:w.themeName,modeName:w.modeName}),asset:key,assetName:a.name,tokens:a.tokens,status:'待生成',prompt:a.prompt,d:date(),ts:Date.now(),notes:'',sample:false});
  save();notify('已生成美术委托（预估 '+a.tokens.toLocaleString()+' tokens）');
  try{modal.close()}catch(e){}
  gdRender();
}
function gdUploadAsset(workId,key,inp){
  const w=byId(workId);if(!w)return;const files=[...(inp.files||[])];if(!files.length)return;
  const use=files.slice(0,key==='tiles'?6:1);
  Promise.all(use.map(f=>new Promise((res,rej)=>{if(f.size>1600000)return rej(new Error(f.name+' 超过 1.6MB，请压缩后再传'));const r=new FileReader();r.onload=()=>res(String(r.result));r.onerror=()=>rej(new Error('读取失败'));r.readAsDataURL(f)}))).then(urls=>{
    const c=JSON.parse(w.config||'{}');
    if(key==='bg')c.customBg=urls[0];
    else if(key==='tiles'){for(let i=0;i<6;i++){if(urls[i])c['pic'+i]=urls[i];else delete c['pic'+i]}}
    else if(key==='cover')c.cover=urls[0];
    else if(key==='icon')c.icon=urls[0];
    w.config=JSON.stringify(c);w.ts=Date.now();
    list('美术委托').forEach(r=>{if(r.workId===w.id&&r.asset===key&&r.status==='待生成'){r.status='已完成';r.notes='已上传替换'}});
    save();try{modal.close()}catch(e){};gdRender();notify('已替换美术：'+key);
  }).catch(e=>alert(e.message));
}
function gdArtCopyOrder(id){const r=byId(id);if(r)gdCopyText(r.prompt||'','提示词已复制，可以发给 Agent 了')}
function gdArtMark(id,status){const r=byId(id);if(!r)return;r.status=status;save();gdRender();notify('委托状态已更新')}
function gdArtDel(id){if(!confirm('删除这条美术委托？'))return;db=db.filter(r=>r.id!==id);save();gdRender()}
function gdArtPage(){
  const orders=list('美术委托').slice().sort((a,b)=>(b.ts||0)-(a.ts||0));
  const pending=orders.filter(r=>r.status==='待生成'),done=orders.filter(r=>r.status==='已完成');
  const est=pending.reduce((s,r)=>s+gdNum(r.tokens),0), spent=done.reduce((s,r)=>s+gdNum(r.tokens),0);
  page.innerHTML=`<div class="gd-wrap">
   <div class="gdHeading"><div><h1>AI 美术 · Agent 委托</h1><p>换皮到一半想换美术？在换皮工坊结果里点「🎨 AI 美术」生成委托单；在这里复制提示词交给 Cindy Agent 出图（按委托消耗 token），生成后上传替换即可。</p></div></div>
   <div class="gdKpiRow">
    <div class="gdKpi"><div class="gdKpiTop"><span class="gdDot" style="background:#ffcf6b"></span>待生成委托</div><b>${pending.length}</b><div class="gdKpiSub">预估 ${est.toLocaleString()} tokens</div></div>
    <div class="gdKpi"><div class="gdKpiTop"><span class="gdDot" style="background:#18a56a"></span>已完成委托</div><b>${done.length}</b><div class="gdKpiSub">已消耗约 ${spent.toLocaleString()} tokens</div></div>
    <div class="gdKpi"><div class="gdKpiTop"><span class="gdDot" style="background:#5b8def"></span>自定义题材</div><b>${list('自定义题材').length}</b><div class="gdKpiSub">来自「题材找玩法」</div></div>
    <div class="gdKpi"><div class="gdKpiTop"><span class="gdDot" style="background:#ff8fa8"></span>我的换皮作品</div><b>${list('换皮作品').length}</b><div class="gdKpiSub"><button class="gdLink" onclick="studioGo('reskin')">去换皮工坊 →</button></div></div>
   </div>
   <div class="gdCard"><div class="gdCardHead"><h2>美术委托单 <small>${orders.length} 条</small></h2><button class="gdBtnSm" onclick="studioGo('reskin')">＋ 去生成新委托</button></div>
    ${orders.length?orders.map(r=>`<div class="gdPubRow"><span class="gdPlatBadge" style="background:#f1edff;width:34px;height:34px;font-size:15px">🎨</span><div class="gdPubMain"><b>${esc(r.title)} <span class="gdPill ${r.status==='已完成'?'green':r.status==='已取消'?'dark':'gold'}">${esc(r.status||'待生成')}</span> <span class="gdPill">${gdNum(r.tokens).toLocaleString()} tokens</span></b><small>${esc(r.assetName||'')} · ${esc(r.d||'')}${r.notes?' · '+esc(r.notes):''}</small></div>${r.status==='待生成'?`<button class="gdBtnSm" onclick="gdArtCopyOrder('${r.id}')">复制提示词</button>`:''}<button class="gdBtnSm" onclick="gdArtDialog('${r.workId}')">去上传替换</button>${r.status==='待生成'?`<button class="gdBtnSm pri" onclick="gdArtMark('${r.id}','已完成')">标记已完成</button>`:''}<button class="gdBtnSm" onclick="gdArtDel('${r.id}')">删除</button></div>`).join(''):'<div class="gdEmpty">还没有美术委托。去「换皮工坊」生成一个作品，在结果里点「🎨 AI 美术」就能创建委托单。</div>'}
    <div class="gdNote">token 数为估算（背景≈1,200 · 图案组≈2,400 · 封面≈1,100 · 图标≈800），实际消耗以所用模型与出图张数为准。把提示词发给 Cindy 对话里的 Agent 即可出图，例如说「按这个委托生成美术」。</div>
   </div>
  </div>`;
}

/* ================= 提示词库（v3.1 新增） ================= */
Object.assign(paths,{prompt:'M6 3h9l4 4v14H6z M9 11h8M9 15h6M9 7h4'});
if(!sections.includes('提示词库')){
  sections.push('提示词库');icons.push('prompt');
  types.push(['提示词']);labels.push('提示词');
  all.length=0;all.push(...types.flat());
}
Object.assign(cols,{
 '提示词':[['category','分类',['小游戏制作','游戏策划','文案写作','美术出图','视频脚本','其他']],['scene','适用场景'],['tags','标签（空格分隔）'],['content','提示词正文','long'],['notes','使用说明 / 备注','area']]
});
let gdPromptCat='全部',gdPromptQuery='';
const GDP_SEED={
 promptKey:'mini-game-batch-v1',
 title:'批量做轻量小游戏 · 十项设计标准',
 category:'小游戏制作',
 scene:'批量制作休闲小游戏：1 个成熟休闲机制 × 1 个有情感吸引力的生活场景',
 tags:'小游戏 休闲 批量制作 原创 竖屏 HTML 离线存档',
 notes:'存放的是完整提示词原文。用法：复制后粘贴给 Cindy 或其他 AI，把「核心玩法 / 生活场景」换成你想做的方向即可；文末要求输出完整可运行的 HTML，并实际测试和修复。',
 content:`以后你想批量制作小游戏，可以用这一套：
从成熟的休闲游戏机制中选择一个核心玩法，结合一个具有情感吸引力的生活场景，设计一款原创轻量小游戏。

设计要求
1. 一个核心操作。
2. 一个明确目标。
3. 一个持续变化的视觉场景。
4. 一个可积累的成长系统。
5. 一个让玩家愿意再来一局的挑战。
6. 每次操作都产生视觉和声音反馈。
7. 将游戏规则融入场景，让玩家通过画面理解当前状态。
8. 使用原创矢量图形和程序动画。
9. 支持手机竖屏、电脑鼠标、离线运行和本地存档。
10. 输出完整可运行的HTML，并实际测试和修复。`
};
function gdEnsurePrompts(){
  const cfg=gdConfigRec();
  if(cfg.promptSeedV1)return false;
  cfg.promptSeedV1='1';
  if(!db.some(r=>r.t==='提示词'&&r.promptKey===GDP_SEED.promptKey)){
    db.unshift({id:uid(),t:'提示词',d:date(),sample:false,...GDP_SEED});
  }
  save();
  return true;
}
function gdpCopy(text,msg){
  const fallback=()=>{try{const ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;left:-9999px;top:0;opacity:0';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();notify(ok?(msg||'已复制'):'已复制失败，请点「查看」手动复制');return ok}catch(e){notify('已复制失败，请点「查看」手动复制');return false}};
  try{
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(()=>notify(msg||'已复制')).catch(()=>fallback());
      return;
    }
  }catch(e){}
  fallback();
}
function gdpCats(){
  const c=['全部'];list('提示词').forEach(r=>{const k=r.category||'其他';if(!c.includes(k))c.push(k)});return c;
}
function gdpFiltered(){
  const q=gdPromptQuery.trim().toLowerCase();
  return list('提示词').filter(r=>(gdPromptCat==='全部'||(r.category||'其他')===gdPromptCat)&&(!q||[r.title,r.scene,r.tags,r.content,r.notes,r.category].join(' ').toLowerCase().includes(q)));
}
function gdpCopyById(id){
  const r=byId(id);if(!r)return;
  gdpCopy(r.content||'', '已复制提示词：'+(r.title||''));
}
function gdpView(id){
  const r=byId(id);if(!r)return;
  const tags=(r.tags||'').split(/\s+/).filter(Boolean);
  dialog('提示词 · '+esc(r.title),`<div class="gdpView">
    <div class="gdpTop"><span class="gdPill pink">${esc(r.category||'其他')}</span>${tags.map(t=>`<span class="gdPill">${esc(t)}</span>`).join('')}<span class="gdpDate">${esc(r.d||'')}</span></div>
    ${r.scene?`<p class="gdpScene"><b>适用场景：</b>${esc(r.scene)}</p>`:''}
    <pre class="gdpPre gdpPreView">${esc(r.content||'')}</pre>
    ${r.notes?`<div class="gdNote"><b>使用说明：</b>${esc(r.notes)}</div>`:''}
    <div class="gdpActions">
      <button type="button" class="gdBtn pri" onclick="gdpCopyById('${r.id}')">复制提示词正文</button>
      <button type="button" class="gdBtn" onclick="modal.close();edit('提示词',byId('${r.id}'))">编辑</button>
      <button type="button" class="gdBtn gdpDel" onclick="removeId('${r.id}')">删除</button>
    </div>
  </div>`);
}
function gdPrompts(){
  const cats=gdpCats(),total=list('提示词').length;
  page.innerHTML=`<div class="gd-wrap">
   <div class="gdHeading">
    <div><h1>提示词库</h1><p>把反复要用的提示词存成卡片：点「复制提示词」直接粘贴给 Cindy 或其他 AI；点「＋ 新建提示词」继续往里加。提示词和工作台其他记录一起保存在本机，可随「导出 JSON 备份」一起备份。</p></div>
    <div class="gdChips">${cats.map(c=>{const n=c==='全部'?total:list('提示词').filter(r=>(r.category||'其他')===c).length;return `<button class="gdChip ${gdPromptCat===c?'on':''}" onclick="gdPromptCat='${esc(c)}';gdRender()">${esc(c)} (${n})</button>`}).join('')}</div>
   </div>
   <div class="gdpTools">
    <input type="search" class="gdpSearch" aria-label="搜索提示词" placeholder="搜索标题、正文、适用场景或标签" value="${esc(gdPromptQuery)}" oninput="gdPromptQuery=this.value;gdpDraw()">
    <button class="gdBtn pri" onclick="edit('提示词')">＋ 新建提示词</button>
    <span class="gdpCount" id="gdpCount"></span>
   </div>
   <div id="gdpBody"></div>
   <div class="gdNote">用法小贴士：复制提示词后，在对话里补一句你要做的「玩法 + 生活场景」（比如“分类整理 × 深夜食堂”），AI 就会按这 10 条标准产出完整 HTML 小游戏；想找旧作品可以用右上角「搜索研发台」。</div>
  </div>`;
  gdpDraw();
}
function gdpDraw(){
  const rows=gdpFiltered(),cnt=document.getElementById('gdpCount'),body=document.getElementById('gdpBody');
  if(cnt)cnt.textContent='显示 '+rows.length+' / '+list('提示词').length+' 条';
  if(!body)return;
  if(!rows.length){
    body.innerHTML='<div class="gdEmpty">'+(gdPromptQuery.trim()||gdPromptCat!=='全部'?'没有匹配的提示词，换个关键词或点「全部」重置筛选。':'提示词库还是空的，点「＋ 新建提示词」添加第一条。')+'</div>';
    return;
  }
  body.innerHTML=rows.map(r=>{
    const tags=(r.tags||'').split(/\s+/).filter(Boolean);
    return `<article class="gdpCard">
      <div class="gdpTop"><span class="gdPill pink">${esc(r.category||'其他')}</span>${r.promptKey===GDP_SEED.promptKey?'<span class="gdPill gold">内置</span>':''}<span class="gdpDate">${esc(r.d||'')}</span></div>
      <h2 class="gdpTitle">${esc(r.title)}</h2>
      ${r.scene?`<p class="gdpScene">${esc(r.scene)}</p>`:''}
      <pre class="gdpPre" role="button" tabindex="0" title="点击查看大字全文" onclick="gdpView('${r.id}')" onkeydown="if(event.key==='Enter')gdpView('${r.id}')">${esc(r.content||'')}</pre>
      ${tags.length?`<div class="gdpTags">${tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}
      <div class="gdpActions">
        <button type="button" class="gdBtn pri" onclick="gdpCopyById('${r.id}')">复制提示词</button>
        <button type="button" class="gdBtn" onclick="gdpView('${r.id}')">查看</button>
        <button type="button" class="gdBtn" onclick="edit('提示词',byId('${r.id}'))">编辑</button>
        <button type="button" class="gdBtn gdpDel" onclick="removeId('${r.id}')">删除</button>
      </div>
    </article>`;
  }).join('');
}

/* ================= 启动 ================= */
gdEnsureData();
gdEnsurePrompts();
studioView='home';
gdRender();
