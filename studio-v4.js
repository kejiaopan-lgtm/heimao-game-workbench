/* ============================================================
   游戏研发台 v4.3 · 一个游戏 = 一个项目
   立项 → 研发 → 测试 → 运营
   在 v3.1 的换皮引擎、题材、美术、发布、埋点数据之上加“项目层”。
   ============================================================ */
const V4_STAGES=['立项','研发','测试','运营'];
const V4_STAGE_META={
 '立项':{no:'01',title:'先把方向定下来',desc:'选一个你愿意做的方向，确认立项包。你不需要先会写策划案。'},
 '研发':{no:'02',title:'把它做成能玩的第一版',desc:'玩法、美术、文案、新手引导和可玩版本，都由 AI 工单先备好；你只确认这一版能不能用。'},
 '测试':{no:'03',title:'发出去前，先挑毛病',desc:'AI 先跑机器检查，再轮到你试玩 60 秒。没有阻断问题，才进入运营。'},
 '运营':{no:'04',title:'发出去，再决定下一版',desc:'把上架包和上线内容备齐，平台登录和最终提交由你完成；上线后再决定迭代或停更。'}
};
const V4_CATEGORIES=[
 {id:'casual',name:'休闲益智',emoji:'🧩',tagline:'轻松点一点，不用记规则',what:'整理、配对、猜字、画线、找不同。规则都能一句话讲清，先玩一局再决定要不要做。',core:'分类整理 · 图案对消 · 猜字谜 · 物理解谜 · 找不同',who:'第一次做游戏、想放松、碎片时间玩的人',difficulty:'最简单',session:'1~3 分钟一局',themes:'萌宠 / 美食 / 国风 / 治愈 / 科幻',templates:[0,6,9,10,11],badge:'新手推荐'},
 {id:'puzzle',name:'解谜',emoji:'💡',tagline:'每关一个小机关，动脑找解法',what:'点灯、移数字、填格子。玩家要想一步、试错后能重来，过关时有“原来如此”的感觉。',core:'点灯解谜 · 数字滑块 · 迷你数独',who:'喜欢烧脑、愿意反复尝试的玩家',difficulty:'要动脑',session:'2~5 分钟一关',themes:'科幻 / 极简 / 国风 / 和风',templates:[2,3,4]},
 {id:'action',name:'动作',emoji:'⚡',tagline:'手快一点，按顺序完成',what:'目标出现后，在最短时间里按顺序点完。一局很短，适合录屏、挑战和短视频。当前是轻量点击动作。',core:'顺序点选',who:'喜欢即时反馈、短视频挑战的玩家',difficulty:'要手速',session:'30 秒~1 分钟一局',themes:'夜市 / 赛博 / 太空 / 国风',templates:[5]},
 {id:'words',name:'文字',emoji:'✍️',tagline:'用成语和文字过关',what:'看题、接龙或选词。靠内容而不是操作难度，适合做国风、书院、武侠。',core:'成语接龙 · 妙语生花',who:'喜欢成语、国风、文化的玩家',difficulty:'看内容',session:'1~3 分钟一局',themes:'国风桃花 / 武侠 / 书香',templates:[7,8]},
 {id:'memory',name:'记忆',emoji:'🧠',tagline:'翻牌记住位置，配成一对',what:'翻开两张牌，找到相同的一对。规则一看就懂，主要考验短期记忆。',core:'记忆配对',who:'小朋友、长辈、全家都能玩',difficulty:'规则极简',session:'1~2 分钟一局',themes:'萌宠 / 甜品 / 和风 / 童话',templates:[1]}
];
const V4_STORIES={
 taoyuan:{lead:'阿桃',world:'桃花溪边有一间只做春日生意的小院。白墙黛瓦下，小狐掌柜阿桃替街坊保管花信、代写回信，也替每个来客把一件小心事办妥。',characters:'阿桃——小狐掌柜，嘴硬心软，口头禅「先喝口茶再急」。\n阿满——隔壁画舫的小学徒，总把新委托带上山。',opening:'春分这天，小院收到一封没有署名的花信，信里只有半个地址。',conflict:'花信必须赶在日落前送到，可每走一步都要先完成一轮「{play}」。',ending:'最后一封花信送出时，信末露出下一季的约定。',tone:'温柔、短句、带一点书卷气。'},
 foxdessert:{lead:'小莓',world:'街角的草莓小狐甜品铺每天只做当日限定。奶油香从窗口飘出去，来买甜品的人总会顺手留下一张小纸条。',characters:'小莓——戴草莓帽的小狐甜品师，认真又怕客人失望，口头禅「再等三秒，奶油就好」。\n阿团——每天来帮忙的学徒，新点子的数量比蛋糕上的草莓还多。',opening:'开店铺的第一天，小莓发现橱窗里多了一张写着「今日限定」的订单。',conflict:'订单上的甜品要一份份做出来，可材料摆放越来越乱，客人已经排到门口。',ending:'最后一份甜品卖出时，小莓在盒子底下发现一张手写的下次预订。',tone:'甜、轻快、画面感强。'},
 nightmarket:{lead:'阿宵',world:'夜市在一盏盏暖灯里醒来。阿宵的小摊只卖宵夜，替晚归的人留一口热汤，也替摊主们记住谁还没收摊。',characters:'阿宵——夜市小摊主，动作快、话不多，口头禅「先吃，再说」。\n阿福——隔壁烤串摊的老邻居，最会带来新客人的消息。',opening:'雨刚停，夜市街口的灯牌全亮了，阿宵却发现今天的摊车少了一件关键工具。',conflict:'客人已经排起队，食材和餐具却越堆越乱，必须靠「{play}」一样样理出来。',ending:'最后一桌客人离开时，把一张写着「明晚见」的纸条压在碗下。',tone:'暖、闹、带烟火气。'},
 stars:{lead:'小星',world:'银河边上有一间星际邮局，寄信的人来自不同星球。邮差小星每天骑着旧火箭，把迟到的信送到该去的地方。',characters:'小星——星际邮局的邮差，方向感一般但从不丢信，口头禅「再远也就一条航线」。\n阿回——会修火箭的机械师，总在最后关头出现。',opening:'一封没有收件星球的信落在柜台上，邮戳还是十年前的。',conflict:'信里的坐标一个个出现，可航线每向前一步都要先完成「{play}」。',ending:'信终于送达，里面掉出一张写着明日航班的旧车票。',tone:'明亮、好奇、略带童话感。'},
 matsuri:{lead:'小祭',world:'夏夜祭典在鸟居和灯笼之间展开。小祭戴着狐狸面具，替横丁里的妖怪们照看摊位，也替迷路的人找回回去的路。',characters:'小祭——夏夜祭典的小帮手，胆子不大却嘴硬，口头禅「别回头，跟着灯走」。\n阿狐——卖面具的摊主，总在关键时刻递来一件小道具。',opening:'第一盏灯笼亮起时，横丁尽头出现了一条没人记得的岔路。',conflict:'烟花升起前，走失的客人还在岔路里，得用「{play}」一步步把人带回来。',ending:'烟花散去，岔路消失，只留下半张写着「明年再来」的祭典地图。',tone:'热闹、神秘、有夏夜感。'},
 catvillage:{lead:'慢慢',world:'田园猫村里，时间走得很慢。小猫慢慢每天巡逻菜园、池塘和小屋，把村里的小麻烦一件件解决。',characters:'慢慢——田园猫村的小巡逻员，慢性子但很可靠，口头禅「不急，先看看」。\n阿蓝——住在池塘边的小猫，负责提供最可靠的情报。',opening:'清晨的池塘边多了一串陌生的脚印，慢慢决定顺着脚印看看。',conflict:'村里的小事一件接一件，得靠「{play}」耐心把它们分清楚、处理好。',ending:'脚印通到菜园尽头，慢慢在篱笆下发现一颗刚发芽的种子。',tone:'慢、柔、治愈。'},
 cyber:{lead:'黑猫夜巡',world:'雨夜的霓虹都市里，一只戴护目镜的黑猫在楼宇间巡逻。它替夜归人找回失物，也替街区盯着不该亮的灯。',characters:'黑猫夜巡——雨夜里的巡逻者，冷静、毒舌，口头禅「灯亮了，说明有人没睡」。\n阿青——住在地下维修店的信号师，总能截到奇怪的广播。',opening:'一串陌生信号在楼群间闪烁，来源指向一栋已经断电的大楼。',conflict:'信号每一层都在变换，只有完成「{play}」才能继续追下去。',ending:'信号消失前，屏幕上留下一行「下一站：城北」。',tone:'冷、飒、短句。'},
 wuxia:{lead:'小狐侠客',world:'江湖夜雨里，城外客栈还亮着一盏灯。戴斗笠的小狐侠客在这里接悬赏、还人情，也替过路人保管不想说出口的旧事。',characters:'小狐侠客——客栈里的常客，寡言但守信，口头禅「江湖不大，先坐」。\n阿掌柜——客栈掌柜，知道半个江湖的消息。',opening:'客栈打烊前，一封没有落款的悬赏被塞进门缝。',conflict:'悬赏上的字迹一处比一处急，必须靠「{play}」把线索拼起来。',ending:'悬赏完成，信封背面显出下一座城的名字。',tone:'克制、江湖气、带悬念。'},
 morandi:{lead:'小安',world:'一间安静的小屋，只放着低饱和的色块、雾蓝色的桌子和几张软椅。整理师小安每天帮人把混乱的日常重新排好。',characters:'小安——安静整理师，说话慢但很准，口头禅「先放回原处」。\n阿宁——常来做客的朋友，负责带来新的生活碎片。',opening:'小安推开门，发现桌上被倒出了一整盒没有归位的色块。',conflict:'色块越理越多，必须完成「{play}」才能让桌面重新安静下来。',ending:'最后一块色块归位，窗外的光刚好落在桌角。',tone:'安静、低刺激、短句。'},
 mushroom:{lead:'露露',world:'萤火森林里有一片会发光的蘑菇屋。小精灵露露负责照看蘑菇灯，也替迷路的小动物点亮回程。',characters:'露露——森林里的小精灵，好奇心重，口头禅「跟着光走」。\n阿伞——戴叶子帽的蘑菇屋住客，最懂森林的脾气。',opening:'一夜之间，森林深处的蘑菇灯全灭了，只剩一串萤火虫往东飞。',conflict:'要找回熄灭的原因，露露得在「{play}」里穿过一层层蘑菇林。',ending:'最后一盏蘑菇灯亮起，森林边缘出现了一条新路。',tone:'童话、轻盈、有魔法感。'}
};
let v4ProjectTab='';
let v4ToolProjectId='';
let v4LegacyRender=null;

/* ---------- 新记录类型（加入备份与搜索白名单） ---------- */
(function v4RegisterTypes(){
 const more=['游戏项目','阶段成果','AI工单','项目圣经','测试问题'];
 const labelsMore=['项目','成果','工单','设定','问题'];
 // 追加到最后一个已有分类，保证 labels 与 all 的顺序继续对齐
 let gi=types.findIndex(a=>a.includes('提示词'));
 if(gi<0)gi=types.findIndex(a=>a.includes('换皮作品'));
 if(gi<0)return;
 more.forEach((t,i)=>{if(!types[gi].includes(t)){types[gi].push(t);labels.push(labelsMore[i]);}});
 all.length=0;all.push(...types.flat());
 if(!cols['游戏项目'])Object.assign(cols,{
  '游戏项目':[['platform','平台'],['scale','范围'],['stage','阶段'],['gate','进度'],['version','版本'],['startMode','起点'],['startNote','起点备注'],['templateId','玩法模板','number'],['themeId','题材编号'],['modeName','玩法'],['themeName','题材'],['workId','可玩版本 ID'],['notes','备注','area']],
  '阶段成果':[['projectId','所属项目'],['stage','阶段'],['kind','成果类型'],['version','版本'],['status','状态'],['d','日期','date'],['content','正文','long']],
  'AI工单':[['projectId','所属项目'],['stage','阶段'],['role','工位'],['task','任务'],['status','状态'],['tool','工具'],['costEstimate','消耗估算'],['resultRef','产物 ID'],['d','日期','date'],['prompt','提示词','long']],
  '项目圣经':[['projectId','所属项目'],['version','版本'],['world','世界观','long'],['characters','核心角色','long'],['tone','语气','long'],['terms','术语 / 禁用词','long'],['visual','视觉基调','long']],
  '测试问题':[['projectId','所属项目'],['version','版本'],['severity','级别'],['status','状态'],['fixStage','处理阶段'],['d','日期','date'],['detail','说明','area']]
 });
})();

/* ---------- 基础读取 / 写入 ---------- */
function v4Projects(){return list('游戏项目').slice().sort((a,b)=>(b.ts||0)-(a.ts||0))}
function v4ActiveProject(){
 const c=gdConfigRec();let p=c.activeProjectId?byId(c.activeProjectId):null;
 if(!p||p.t!=='游戏项目'){
  p=v4Projects()[0]||null;
  if(p&&c.activeProjectId!==p.id){c.activeProjectId=p.id;save();}
 }
 return p||null;
}
function v4SetActiveProject(id){const c=gdConfigRec();c.activeProjectId=id||''}
function v4TplOf(p){return p&&p.templateId!=null&&p.templateId!==''?(GD_TEMPLATES.find(t=>+t.id===+p.templateId)||null):null}
function v4ThemeOf(p){return p&&p.themeId?(gdFindTheme(p.themeId)||null):null}
function v4Category(id){return V4_CATEGORIES.find(c=>c.id===id)||null}
function v4CategoryByTemplate(tid){const id=Number(tid);return V4_CATEGORIES.find(c=>(c.templates||[]).map(Number).includes(id))||null}
function v4CategoryTemplates(cat){return ((cat&&cat.templates)||[]).map(id=>GD_TEMPLATES.find(t=>+t.id===+id)).filter(Boolean)}
function v4CategoryOf(p){return p&&p.categoryId?v4Category(p.categoryId):(p?v4CategoryByTemplate(p.templateId):null)}
function v4ConceptKey(p){
 const cat=v4CategoryOf(p);
 return [(cat?cat.id:''),(p&&p.templateId!==''&&p.templateId!=null)?+p.templateId:'',(p&&p.themeId)||''].join('|');
}
function v4ConceptApproved(p){return !!(p&&p.approvedConceptKey&&p.approvedConceptKey===v4ConceptKey(p))}
function v4WorkOf(p){
 if(!p)return null;
 const tplOk=p.templateId!==''&&p.templateId!=null;
 const themeOk=!!p.themeId;
 if(!tplOk||!themeOk)return null;
 const look=w=>w&&+w.templateId===+p.templateId&&(w.themeId||'')===(p.themeId||'');
 if(p.workId){const w=byId(p.workId);if(look(w))return w;}
 return list('换皮作品').find(w=>w.projectId===p.id&&look(w))||null;
}
function v4NormalizeProject(p){
 if(!p)return;
 if(!p.stage)p.stage='立项';
 if(!p.gate)p.gate=p.stage==='立项'?((v4TplOf(p)&&p.themeId)?'review':'direction'):(p.stage==='研发'?'work':p.stage==='测试'?'test':'ops');
 if(!p.version)p.version='v0.1';
 if(!p.platform)p.platform='先做出来玩';
 if(!p.scale)p.scale='可上线的小版本';
 if(p.dirSeed==null)p.dirSeed=0;
}
function v4CurrentStageIndex(p){
 const i=V4_STAGES.indexOf(p.stage);return i>=0?i:(p.stage==='停更'?V4_STAGES.length:i);
}
function v4NextVersion(v){
 const m=String(v||'v0.1').match(/^v?(\d+)\.(\d+)/);const major=m?+m[1]:0,minor=m?+m[2]:1;
 return 'v'+major+'.'+(minor+1);
}
function v4TemplatesByHeat(){return GD_TEMPLATES.slice().sort((a,b)=>(b.heat||0)-(a.heat||0))}
function v4Rotate(arr,n){if(!arr.length)return[];const k=((n%arr.length)+arr.length)%arr.length;return arr.slice(k).concat(arr.slice(0,k))}
function v4Short(s,n){s=String(s||'');return s.length>n?s.slice(0,n-1)+'…':s}
function v4Time(){return Date.now()}

/* ---------- 找玩法 / 题材，创建自定义题材 ---------- */
function v4FindTemplateByText(text){
 const q=String(text||'').trim();if(!q)return null;
 const lower=q.toLowerCase();
 const hits=GD_TEMPLATES.filter(t=>[t.name,t.type,t.tag,t.desc,t.fit].join(' ').toLowerCase().includes(lower));
 if(hits.length)return hits[0];
 const toks=q.split(/[\s,，、/|]+/).filter(Boolean);
 for(const tok of toks){
  const h=GD_TEMPLATES.find(t=>t.name.includes(tok)||tok.includes(t.name)||[t.type,t.tag,t.desc].join(' ').toLowerCase().includes(tok.toLowerCase()));
  if(h)return h;
 }
 if(typeof gdHotMap==='function'){const h=gdHotMap(q);if(h)return h;}
 return null;
}
function v4FindThemeByText(text){
 const q=String(text||'').trim();if(!q)return null;
 const toks=q.split(/[\s,，、/|]+/).filter(Boolean);
 const themes=gdAllThemes();
 return themes.find(t=>[t.name,t.sub,t.cat,t.tags.join(' '),t.intro].join(' ').toLowerCase().includes(q.toLowerCase()))||
  themes.find(t=>{const s=[t.name,t.sub,t.cat,t.tags.join(' '),t.intro].join(' ').toLowerCase();return toks.some(x=>x.length>=2&&s.includes(x.toLowerCase()))})||null;
}
function v4MakeCustomTheme(text){
 const raw=String(text||'').trim();if(!raw)return null;
 const name=raw.slice(0,12);
 const idea=(typeof GD_IDEAS==='object'&&GD_IDEAS[raw])||null;
 const fit=(gdComputeMatch(name).list||[]).slice(0,5).map(x=>+x.t.id);
 const id=gdSaveCustomTheme({name,keywords:name,palette:gdGuessPalette(name),motifs:gdGuessMotifs(name),intro:idea?idea.intro:('「'+name+'」是你在立项时写下的题材，用它做一款轻量小游戏。'),fit});
 return id?gdFindTheme(id):null;
}

/* ---------- 故事 / 项目圣经 ---------- */
function v4StoryFor(theme){
 const st=theme&&V4_STORIES[theme.id];
 if(st)return st;
 const tags=(theme&&theme.tags)||[];
 const name=(theme&&theme.name)||'这个题材';
 return {
  lead:'小主角',
  world:((theme&&theme.intro)||('故事从「'+name+'」开始。'))+' 所有关卡、角色和界面都围绕同一套题材关键词展开。',
  characters:'小主角——在「'+name+'」里认真生活的人，名字待你确认。\n阿邻——总来提出请求、也总带来新消息的邻居。',
  opening:'一个普通的'+(tags[0]||'')+'日子，「'+name+'」里来了第一份需要认真对待的委托。',
  conflict:'委托要靠「{play}」一步步完成；越接近完成，阻力越大。',
  ending:'全部完成后，新的委托已经等在门口。',
  tone:(tags.slice(0,2).join('、')||'轻松')+'，短句，具体动作，不写技术实现词。'
 };
}
function v4BibleFor(p,force){
 let b=list('项目圣经').find(x=>x.projectId===p.id);
 const theme=v4ThemeOf(p),tpl=v4TplOf(p);
 if((!b||force)&&theme&&tpl){
  if(!b){b={id:uid(),t:'项目圣经',projectId:p.id,title:(p.title||'游戏')+' · 项目圣经',sample:false};db.unshift(b);}
  const st=v4StoryFor(theme);
  Object.assign(b,{projectId:p.id,title:(p.title||'游戏')+' · 项目圣经',world:st.world,characters:st.characters,tone:st.tone,terms:'主角名：'+st.lead+'；玩法：'+tpl.name+'；题材：'+theme.name+'。避免出现其他题材的专有名词。',visual:theme.intro||theme.tags.join('、'),version:p.version||'v0.1',edited:false,d:date()});
  p.bibleId=b.id;
 }
 return b||null;
}

/* ---------- 阶段成果 / AI 工单 ---------- */
function v4FindArtifact(p,stage,kind,currentVersion=false){
 return list('阶段成果').find(x=>x.projectId===p.id&&x.stage===stage&&x.kind===kind&&(!currentVersion||x.version===p.version))||null;
}
function v4Artifacts(p,stage,currentVersion=false){
 return list('阶段成果').filter(x=>x.projectId===p.id&&x.stage===stage&&(!currentVersion||x.version===p.version)).sort((a,b)=>(a.ts||0)-(b.ts||0));
}
function v4SetArtifact(p,stage,kind,content,status,version){
 const v=version||p.version||'v0.1';
 let r=v4FindArtifact(p,stage,kind,false);
 if(r&&r.version!==v)r=null;
 if(!r){r={id:uid(),t:'阶段成果',projectId:p.id,stage,kind,title:kind,version:v,sample:false};db.unshift(r);}
 Object.assign(r,{projectId:p.id,stage,kind,title:kind,content:content||'',status:status||'草稿',version:v,d:date(),ts:Date.now(),sample:false});
 return r;
}
function v4LogJob(p,stage,role,task,prompt,resultRef,tool,cost){
 let r=list('AI工单').find(x=>x.projectId===p.id&&x.stage===stage&&x.task===task);
 if(!r){r={id:uid(),t:'AI工单',projectId:p.id,stage,role,task,sample:false};db.unshift(r);}
 Object.assign(r,{title:task,projectId:p.id,projectTitle:p.title||'',stage,version:p.version||'v0.1',role,task,status:'已完成',tool:tool||'本地规则草稿',costEstimate:cost||'本地规则，0 tokens',resultRef:resultRef||'',prompt:prompt||'',d:date(),ts:Date.now(),sample:false});
 return r;
}
function v4PromptContext(p,extra){
 const b=v4BibleFor(p,false)||{};
 return [
  '你是一位资深游戏制作人，正在帮一位不懂做游戏的人完成一款轻量小游戏。',
  '',
  '【项目】《'+(p.title||'未命名')+'》 '+(p.version||'v0.1'),
  '【平台】'+(p.platform||'未定')+'；【范围】'+(p.scale||'试玩版'),
  '【玩法】'+(p.modeName||'待定')+'；【题材】'+(p.themeName||'待定'),
  '【项目圣经】',
  '世界观：'+(b.world||'待补'),
  '核心角色：'+(b.characters||'待补'),
  '语气：'+(b.tone||'待补'),
  '术语/禁用：'+(b.terms||'待补'),
  '视觉：'+(b.visual||'待补'),
  '',
  '【任务】'+(extra||''),
  '',
  '要求：输出可以直接放进研发台的中文 Markdown；短句、具体、能执行；不要写技术实现细节；不要编造已经验证过的留存或收入；涉及平台审核规则时写“以平台最新页面为准”。'
 ].join('\n');
}

/* ---------- 把旧换皮作品升级成项目 ---------- */
function v4EnsureMigrated(){
 const cfg=gdConfigRec();
 if(cfg.v4Migrated==='1')return;
 let changed=false;
 for(const w of list('换皮作品')){
  if(w.sample)continue;
  if(w.projectId&&byId(w.projectId))continue;
  let p=list('游戏项目').find(x=>x.workId===w.id)||null;
  if(!p){
   const tpl=GD_TEMPLATES.find(t=>+t.id===+w.templateId),th=gdFindTheme(w.themeId);
   p={id:uid(),t:'游戏项目',title:w.title||'未命名游戏',sample:false,categoryId:(v4CategoryByTemplate(w.templateId)||{}).id||'',platform:(w.platform&&w.platform!=='未发布')?w.platform:'先做出来玩',scale:'可上线的小版本',stage:'研发',gate:'work',version:'v0.1',startMode:'已有作品补录',startNote:'从 v3.1 换皮作品升级',templateId:w.templateId!=null?+w.templateId:(tpl?tpl.id:0),themeId:w.themeId||(th?th.id:''),themeName:th?th.name:'',modeName:w.modeName||(tpl?tpl.name:''),workId:w.id,dirSeed:0,d:date(),ts:w.ts||Date.now()};
   db.unshift(p);changed=true;
  }
  w.projectId=p.id;
  p.workId=w.id;
  if(p.stage==='研发')p.gate='work';
  if(w.status==='已发布'){p.stage='运营';p.gate='ops'}
  list('发布记录').filter(r=>r.workId===w.id).forEach(r=>{if(!r.projectId)r.projectId=p.id;});
  v4GeneratePlan(p,{backfill:true});
  v4GenerateCopyPack(p);
  v4BibleFor(p,false);
 }
 cfg.v4Migrated='1';cfg.v4Version='4.3';
 save();
}
function v4EnsureCategoryData(){
 const cfg=gdConfigRec();
 if(cfg.v4CategoryMigrated==='1')return;
 let changed=false;
 for(const p of list('游戏项目')){
  if(p.categoryId)continue;
  let tid=p.templateId;
  if(tid===''||tid==null){const w=v4WorkOf(p);if(w)tid=w.templateId;}
  const cat=v4CategoryByTemplate(tid);
  if(cat){p.categoryId=cat.id;changed=true;}
 }
 cfg.v4CategoryMigrated='1';
 save();
}
function v4ProjectHasAnyPublish(p){return list('发布记录').some(r=>r.projectId===p.id&&!r.sample)}
function v4PlanMatchesConcept(p){
 const a=list('阶段成果').find(x=>x.projectId===p.id&&x.stage==='立项'&&x.kind==='立项一页纸');
 if(!a)return false;
 const t=String(a.content||'');
 return (!p.modeName||t.includes(p.modeName))&&(!p.themeName||t.includes(p.themeName));
}
function v4ResetProjectConceptOutputs(p){
 const keep=v4WorkOf(p);
 db=db.filter(r=>!(r.projectId===p.id&&['阶段成果','AI工单','测试问题','项目圣经'].includes(r.t)));
 p.bibleId='';p.manualTest='';p.manualNote='';p.testAt='';
 p.workId=keep?keep.id:'';
}
function v4EnsureConceptMigration(){
 const cfg=gdConfigRec();
 if(cfg.v4LockMigrated==='1'){
  if(cfg.v4Version!=='4.3'){cfg.v4Version='4.3';save();}
  return;
 }
 for(const p of list('游戏项目')){
  v4NormalizeProject(p);
  if(p.stage==='立项')continue;
  if(v4ConceptApproved(p)){
   if(p.startMode==='已有作品补录'&&p.migrated!=='1')p.migrated='1';
   continue;
  }
  if(v4ProjectHasAnyPublish(p)||p.stage==='运营'||p.stage==='停更'){
   p.approvedConceptKey=v4ConceptKey(p);continue;
  }
  if(v4PlanMatchesConcept(p)){
   p.approvedConceptKey=v4ConceptKey(p);
   if(p.startMode==='已有作品补录')p.migrated='1';
   continue;
  }
  // 旧作品补录或换过玩法/题材，立项资料已经对不上：按当前玩法重开立项，等待用户确认
  if(p.startMode==='已有作品补录')p.migrated='1';
  p.stage='立项';p.gate='review';p.approvedConceptKey='';p.needsReview='1';p.ts=Date.now();
  v4ResetProjectConceptOutputs(p);
  v4GeneratePlan(p);
 }
 cfg.v4LockMigrated='1';cfg.v4Version='4.3';save();
}
function v4CreateProjectFromForm(form,catId,projectId){
 const f=Object.fromEntries(new FormData(form));
 const cat=v4Category(catId)||V4_CATEGORIES[0];
 const name=String(f.title||'').trim();
 const themeNote=String(f.themeNote||'').trim();
 const pick=String(f.templatePick||'').trim();
 const platform=f.platform||'先做出来玩';
 const scale=f.scale||'可上线的小版本';
 const tpl=pick?cat.templates.map(id=>GD_TEMPLATES.find(t=>+t.id===+id)).filter(Boolean).find(t=>+t.id===+pick)||null:null;
 const theme=themeNote?(v4FindThemeByText(themeNote)||v4MakeCustomTheme(themeNote)):null;
 const both=!!(tpl&&theme);
 const startMode=both?'玩法+题材':(tpl?'玩法':(theme?'题材':'不知道'));
 const title=name||(both?((gdSuggestTitle(tpl,theme,0)||theme.titles[0]||'我的新游戏').slice(0,18)):'我的新游戏');
 const startNote=[tpl?tpl.name:'',theme?theme.name:''].filter(Boolean).join(' × ')||('AI 从「'+cat.name+'」里推荐');
 const p=projectId?byId(projectId):null;
 if(p){
  if(v4ProjectHasAnyPublish(p)){notify('这个项目已经提交过平台，修改立项会混淆上架记录，请新开一个项目');return}
  const oldKey=v4ConceptKey(p),newKey=[cat.id,tpl?tpl.id:'',theme?theme.id:''].join('|');
  if(oldKey===newKey){
   p.title=title;p.platform=platform;p.scale=scale;p.startMode=startMode;p.startNote=startNote;p.ts=Date.now();
   const w=v4WorkOf(p);if(w){w.title=title;try{const c=JSON.parse(w.config||'{}');c.title=title;w.config=JSON.stringify(c)}catch(e){}}
   save();modal.close();v4ProjectTab=(p.stage==='停更'?'运营':p.stage);studioGo('project');notify('项目信息已更新');return;
  }
  if(!confirm('修改立项会清空这个项目的策划、文案、测试、上线内容和 AI 工单记录（可玩版本和上架记录保留），并重新确认立项。继续？'))return;
  Object.assign(p,{categoryId:cat.id,templateId:tpl?tpl.id:'',themeId:theme?theme.id:'',modeName:tpl?tpl.name:'',themeName:theme?theme.name:'',title,startMode,startNote,platform,scale,stage:'立项',gate:both?'review':'direction',approvedConceptKey:'',ts:Date.now(),dirSeed:0});
  delete p.needsReview;
  v4ResetProjectConceptOutputs(p);
  if(both)v4GeneratePlan(p);
  save();modal.close();v4ProjectTab='立项';studioGo('project');notify(both?'立项已修改，请重新确认':'立项已修改，请重新选一个方向');
  return;
 }
 const np={id:uid(),t:'游戏项目',title,sample:false,categoryId:cat.id,platform,scale,stage:'立项',gate:both?'review':'direction',version:'v0.1',startMode,startNote,approvedConceptKey:'',templateId:tpl?tpl.id:'',themeId:theme?theme.id:'',modeName:tpl?tpl.name:'',themeName:theme?theme.name:'',workId:'',dirSeed:0,d:date(),ts:Date.now()};
 db.unshift(np);v4SetActiveProject(np.id);
 if(both)v4GeneratePlan(np);
 save();modal.close();v4ProjectTab='立项';studioGo('project');
 notify(both?'项目已创建：立项包已生成':'项目已创建：先选一个方向');
}
function v4NewProject(projectId){
 v4EnsureMigrated();v4EnsureCategoryData();v4EnsureConceptMigration();
 const editing=projectId?byId(projectId):null;
 const extra=projectId?",'"+projectId+"'":'';
 const title=editing?'修改立项 · 第一步：选游戏大类':'开始新游戏 · 第一步：选游戏大类';
 const lead=editing?'只会修改大类。下一步可以调整核心玩法或题材；确认修改会重新立项。':'先不用想具体玩法。先看这 5 个游戏大类：哪一种的“玩家在做什么”，你最愿意做出来？';
 dialog(title,`<p class="v4-modal-lead">${lead}</p>
 <div class="v4-type-grid">${V4_CATEGORIES.map(c=>{const cur=editing&&(v4CategoryOf(editing)||{}).id===c.id;return `<button type="button" class="v4-typecard" onclick="v4NewProjectForm('${c.id}'${extra})"><div class="v4-typecard-top"><span class="v4-typeemoji">${c.emoji}</span><span class="v4-typecard-name"><b>${c.name}</b><small>${c.tagline}</small></span><span style="margin-left:auto;display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end">${cur?'<span class="v4-pill blue">当前</span>':''}${c.badge?`<span class="v4-pill pink">${c.badge}</span>`:''}</span></div><p>${c.what}</p><div class="v4-typecore"><span>核心玩法</span>${c.core}</div><div class="v4-typecard-foot"><span>${c.difficulty}</span><span>${c.session}</span><span class="v4-typearrow">选这个 →</span></div></button>`}).join('')}</div>
 <div class="v4-inline-note">这 5 个大类下面，现在有 ${GD_TEMPLATES.length} 个能一键做出来的核心玩法；每个大类里还能继续加玩法，不用推翻现在的流程。</div>
 <div class="actions"><button type="button" class="btn" onclick="modal.close()">${editing?'先不改':'先不开始'}</button></div>`);
}
function v4NewProjectForm(catId,projectId){
 const cat=v4Category(catId)||V4_CATEGORIES[0];
 const p=projectId?byId(projectId):null;
 const tplSel=p&&p.templateId!==''&&p.templateId!=null&&v4CategoryTemplates(cat).some(t=>+t.id===+p.templateId)?+p.templateId:'';
 const themeCur=p&&p.themeId?((v4ThemeOf(p)||{}).name||''):'';
 const title=p?p.title||'':'';
 const platform=p?p.platform||'先做出来玩':'先做出来玩';
 const scale=p?p.scale||'可上线的小版本':'可上线的小版本';
 const examples=(cat.themes||'').split(' / ').slice(0,2).join(' / ');
 dialog((p?'修改立项':'开始新游戏')+' · 第二步：'+(p?'调整起点':'确定起点'),`<div class="v4-type-summary"><span class="v4-typeemoji">${cat.emoji}</span><div><b>${cat.name}</b><small>${cat.tagline}</small></div><button type="button" class="v4-btn" style="margin-left:auto" onclick="v4NewProject('${projectId||''}')">换一种类型</button></div>
 <p class="v4-modal-lead">${p?'改类型、核心玩法或题材会清空当前项目的策划、文案、测试和上线内容，并重新确认立项。':'你选了「'+cat.name+'」。下面两项都可以先不填，我会在这个类型里帮你挑。'}</p>
 <div class="v4-modal-form">
  <label>核心玩法（可选）
   <select name="templatePick"><option value="">先不选，让 AI 推荐</option>${v4CategoryTemplates(cat).map(t=>`<option value="${t.id}" ${(tplSel!==''&&+t.id===+tplSel)?'selected':''}>${t.emoji} ${t.name} — ${v4Short(t.desc,30)}</option>`).join('')}</select>
   <small>这个类型当前有：${cat.core}</small>
  </label>
  <label>你已经有想做的题材吗？（可选）
   <input name="themeNote" maxlength="40" value="${esc(themeCur)}" placeholder="例如：${esc(examples)}；不写就让我推荐">
   <small>留空 → 我会在「${cat.name}」里给几个题材方向。写“橘猫咖啡店”会新建一个自定义题材。</small>
  </label>
  <div class="v4-formrow">
   <label>想先发到哪？
    <select name="platform">${['先做出来玩','TapTap Play','抖音小游戏'].map(x=>`<option ${platform===x?'selected':''}>${x}</option>`).join('')}</select>
   </label>
   <label>这次做多大？
    <select name="scale">${['可上线的小版本','今晚能做完的试玩版','先不定'].map(x=>`<option ${scale===x?'selected':''}>${x}</option>`).join('')}</select>
   </label>
  </div>
  <label>项目名（可留空，选定方向后会自动起名）
   <input name="title" maxlength="18" value="${esc(title)}" placeholder="例如：${esc(cat.name)}小游戏">
  </label>
 </div>
 <div class="actions"><button type="button" class="btn" onclick="modal.close()">${p?'取消':'先不开始'}</button><button class="btn primary" type="submit">${p?'保存修改 →':'创建项目 →'}</button></div>`,form=>v4CreateProjectFromForm(form,cat.id,projectId));
}

/* ---------- 立项方向 ---------- */
function v4TemplateRisk(tpl,theme){
 if(tpl.id===9)return '字谜答案必须准确，提示要给得刚刚好；题库不够会很快玩完。';
 if(tpl.id===10)return '物理手感要试玩过才敢上：同一关在不同屏幕上手感可能不一样。';
 if(tpl.id===11)return '色差不能太小，也要考虑色弱玩家；只靠颜色区分时尤其要注意。';
 if(tpl.id===7||tpl.id===8)return '文字题量是第一成本，题库不够就会显得空；需要准备足够多的题目。';
 if(theme&&theme.custom)return '题材新、容易有记忆点，但美术和文案需要自己补；先做小范围验证。';
 if(tpl.type==='文字')return '内容供给不足会露馅，第一版要控制题目数量和质量。';
 return '同质化取决于题材表达；只换颜色会被一眼看穿。';
}
function v4Dir(p,tpl,theme,i){
 const title=(gdSuggestTitle(tpl,theme,(i+(p.dirSeed||0))%6)||(theme.name+' · '+tpl.name)).slice(0,18);
 const tags=(theme.tags||[]).slice(0,3).join('、');
 const firstLine=(String(theme.intro||'').split(/[。！？]/)[0]||theme.name);
 return {
  title,templateId:+tpl.id,themeId:theme.id,modeName:tpl.name,themeName:theme.name,
  categoryId:(v4CategoryByTemplate(tpl.id)||{}).id||'',categoryName:(v4CategoryByTemplate(tpl.id)||{}).name||'',
  hook:firstLine+'。用「'+tpl.name+'」把'+tags+'变成一个一分钟能看懂的轻量玩法。',
  audience:theme.audience||'休闲玩家',
  why:'「'+theme.name.split(' · ')[0]+'」负责第一眼，「'+tpl.name+'」负责第一分钟。'+tpl.tag+'，'+tpl.time+'。',
  loop:tpl.desc,
  effort:(tpl.id===7||tpl.id===8?'中 · 需要整理题库':(tpl.id>=9?'轻 · 新引擎已接好':'轻 · 复用现有玩法模板')),
  risk:v4TemplateRisk(tpl,theme),
  platform:p.platform
 };
}
function v4ThemesForTemplate(tpl){
 const themes=gdAllThemes();
 const fits=themes.filter(t=>(t.fit||[]).map(Number).includes(+tpl.id));
 return fits.length?fits:themes.slice();
}
function v4DirectionCandidates(p){
 const seed=Number(p.dirSeed)||0;
 const cat=v4CategoryOf(p);
 const catTpls=v4CategoryTemplates(cat);
 const themes=gdAllThemes();
 const tpl=v4TplOf(p);
 const th=p.themeId?themes.find(t=>t.id===p.themeId):null;
 if(tpl&&th)return [v4Dir(p,tpl,th,0)];
 if(tpl&&!th){
  let pool=v4ThemesForTemplate(tpl);
  if(pool.length<3){
   const rest=themes.filter(x=>!pool.includes(x));
   pool=v4Rotate(pool.concat(rest),seed);
  }else{
   pool=v4Rotate(pool,seed);
  }
  return pool.slice(0,3).map((x,i)=>v4Dir(p,tpl,x,i));
 }
 if(th&&!tpl){
  const pool=(catTpls.length?catTpls:GD_TEMPLATES.slice()).slice();
  const fits=(th.fit||[]).map(Number);
  pool.sort((a,b)=>{const ia=fits.indexOf(+a.id),ib=fits.indexOf(+b.id);return (ia<0?999:ia)-(ib<0?999:ib);});
  return v4Rotate(pool,seed).slice(0,Math.max(3,pool.length)).map((x,i)=>v4Dir(p,x,th,i));
 }
 let tpls=catTpls.length?catTpls.slice():v4TemplatesByHeat().slice(0,3);
 tpls=v4Rotate(tpls,seed);
 const target=Math.max(3,tpls.length);
 const pairs=[],seen={};
 for(let round=0;pairs.length<target&&round<8;round++){
  for(const tp of tpls){
   const ps=v4Rotate(v4ThemesForTemplate(tp),seed+round);
   const theme=ps[round%ps.length];
   const key=tp.id+'|'+theme.id;
   if(seen[key])continue;
   seen[key]=1;pairs.push({tpl:tp,theme});
   if(pairs.length>=target)break;
  }
 }
 return pairs.map((x,i)=>v4Dir(p,x.tpl,x.theme,i));
}
function v4ShuffleDirections(id){
 const p=byId(id);if(!p)return;p.dirSeed=(Number(p.dirSeed)||0)+1;p.ts=Date.now();save();gdRender();notify('换了一批方向');
}
function v4PickDirection(id,idx){
 const p=byId(id);if(!p||p.stage!=='立项')return;
 const c=v4DirectionCandidates(p)[+idx];if(!c)return;
 Object.assign(p,{templateId:c.templateId,themeId:c.themeId,themeName:c.themeName,modeName:c.modeName,title:c.title,gate:'review',approvedConceptKey:'',ts:Date.now()});
 v4GeneratePlan(p);
 save();gdRender();notify('方向已选定，立项包已生成');
}
function v4BackToDirections(id){
 const p=byId(id);if(!p||p.stage!=='立项')return;
 if(p.startMode==='玩法')p.themeId='';
 else if(p.startMode==='题材'||p.startMode==='一句话')p.templateId='';
 else if(p.startMode==='玩法+题材'){p.themeId='';}
 else {p.themeId='';p.templateId='';}
 p.gate='direction';p.ts=Date.now();p.approvedConceptKey='';save();gdRender();
}
function v4CanShuffleDirections(p){
 return !!(p&&!['题材','一句话','玩法+题材'].includes(p.startMode));
}
function v4GeneratePlan(p,opts){
 const tpl=v4TplOf(p),theme=v4ThemeOf(p);
 if(!tpl||!theme)return false;
 opts=opts||{};
 const b=v4BibleFor(p,true),st=v4StoryFor(theme);
 const lead=st.lead;
 const conflict=st.conflict.replace('{play}',tpl.name);
 const scopeNote=opts.backfill?'\n> 说明：这是从 v3.1 已有换皮作品补录的立项资料，起点已按现有玩法补全。\n':'';
 const plan=`# 立项一页纸 · ${p.title}${scopeNote}
一句话：${st.opening}
玩法：${tpl.name}（${tpl.tag}，${tpl.time}）
题材：${theme.name}
平台：${p.platform}
本次范围：${p.scale}
目标用户：${theme.audience||'休闲玩家'}

核心循环：${tpl.desc}

v0.1 只做：
- 一条核心循环，关卡数先按「${tpl.name}」模板的默认配置
- 一套完整的题材包装、核心角色和新手引导
- 一个可离线打开的单文件 HTML5 版本

明确不做：
- 不自创第二套玩法，不接多人、账号或复杂系统
- 不在第一版堆大型剧情、配音或高成本定制美术
- 没有试玩数据前，不继续加关卡

成功标准：
- 第一次进入的人 60 秒内知道怎么开始
- 第一局有机会赢，结束后知道为什么输/赢
- 能生成一个可提交的平台发布包`;
 const worldCard=`# 世界观卡
【题材】${theme.name}
【世界】${b.world}
【视觉】${b.visual}
【关键词】${(theme.tags||[]).join('、')}
【边界】所有关卡、角色和界面都只使用「${theme.name}」这套设定，不混入其他题材的专有名词。`;
 const characterCard=`# 核心角色
${b.characters}
【关系】主角与阿邻围绕每关的委托产生互动；每完成一关，关系向前推进一步。
【表达】${b.tone}`;
 const narrative=`# 叙事提案
开场：${st.opening}
冲突：${conflict}
结局钩子：${st.ending}
玩法包装：${tpl.name}不是外挂的小游戏，而是${lead}解决${theme.name}里问题的方式。关卡推进 = 小目标被解决。`;
 const copyWork=`# 文案工作量
- 世界观：1 份，约 160~220 字
- 核心角色：2 位，每位 1 句话人设 + 1 句口头禅
- 新手引导：3 句
- UI / 系统文案：约 8 条（开始、继续、重试、过关、失败、分享、设置、暂停）
- 关卡内提示：随关卡数准备，首版先按「${tpl.name}」模板默认
- 叙事提案：开场 / 冲突 / 结局钩子各 1 段
- 上线内容：首版 3 条短视频脚本 + 3 条社区文案（进入运营阶段再生成）
结论：属于“一个人 + AI 一版可完成”的范围；如果增加完整长剧情或多语言，要另算工作量。`;
 const risks=`# 风险与不做
主要风险：
- ${v4TemplateRisk(tpl,theme)}
- ${theme.audience?'面向「'+theme.audience+'」，需要验证他们是否会在常用平台点开':'目标人群还不够具体，进入测试前先找 3 个人问“你会点吗”'}
${String(p.platform||'').includes('抖音')?'- 抖音小游戏需要准备资质、隐私和适龄信息；审核要求以平台最新页面为准。':'- 上架前登录平台开发者账号、创建应用和最终提交只能由你完成。'}

明确不做：
- 不承诺赚钱、不过审或留存
- 不在没有真实数据前扩玩法、扩剧情或买量
- 不用未授权 IP、音乐或他人游戏画面`;
 const items=[['立项一页纸',plan],['世界观卡',worldCard],['核心角色',characterCard],['叙事提案',narrative],['文案工作量',copyWork],['风险与不做',risks]];
 let last=null;
 items.forEach(([kind,content])=>{last=v4SetArtifact(p,'立项',kind,content,opts.backfill?'已补录':'草稿');});
 v4LogJob(p,'立项','AI 策划 / 文案','立项包',v4PromptContext(p,'完成立项包：立项一页纸、世界观、核心角色、叙事提案、文案工作量和风险与不做。'),last?last.id:'');
 return true;
}
function v4GeneratePlanFor(id){
 const p=byId(id);if(!p)return;
 if(!v4TplOf(p)||!v4ThemeOf(p)){notify('先在立项里选定玩法和题材');return}
 if(!v4GeneratePlan(p)){notify('立项包生成失败');return}
 save();gdRender();notify('立项包已生成');
}
function v4ConfirmLixiang(id){
 const p=byId(id);if(!p||p.stage!=='立项')return;
 if(!v4TplOf(p)||!v4ThemeOf(p)){notify('先选一个方向');return}
 if(!v4Artifacts(p,'立项').length)v4GeneratePlan(p);
 list('阶段成果').filter(x=>x.projectId===p.id&&x.stage==='立项').forEach(x=>{if(x.status==='草稿')x.status='已确认'});
 p.stage='研发';p.gate='work';p.dirSeed=p.dirSeed||0;p.ts=Date.now();p.approvedConceptKey=v4ConceptKey(p);delete p.needsReview;delete p.migrated;save();
 v4ProjectTab='研发';gdRender();notify('立项已确认，进入研发');
}

/* ---------- 研发：文案包 / 新手引导 / 可玩版 ---------- */
function v4GenerateCopyPack(p){
 const tpl=v4TplOf(p),theme=v4ThemeOf(p);
 if(!tpl||!theme)return false;
 const b=v4BibleFor(p,false)||{};const st=v4StoryFor(theme);
 const lead=st.lead;
 const control={'9':'看谜面，点一个你认为是答案的字','10':'在球下面按住拖动画一条线，再点「开始下落」','11':'找出颜色不一样的那一块，点它'}[+tpl.id]||'点一下，把第一步做掉';
 const help={'9':'答错会展示提示，不会直接扣分。','10':'卡住了就点「提示」，会显示一条参考线。','11':'点错不扣分，再仔细看一圈。'}[+tpl.id]||'不会就点提示，提示只指下一步。';
 const copy=`# 文案包 · ${p.title} · ${p.version}
## 一句话卖点
${st.opening}
## 新手引导（最多 3 步）
1. 「${theme.name.split(' · ')[0]}」今天来了一份新委托。
2. ${control}。
3. 做完就能看到${lead}的回应；${help}
## 界面 / 系统文案
- 开始：开始这一局
- 继续：接着来
- 重试：再来一次
- 过关：漂亮，这一关过了
- 失败：没关系，再试一次就好
- 设置：设置
- 暂停：歇一下
- 分享：把这个小游戏发给朋友
## 关卡内提示
- 先看目标，再开始操作：${control}。
- 每做完一步，${lead}会给你一句短反馈。
- 卡住时：${help}
## 玩法叙事包装
- ${tpl.name} = ${lead}在「${theme.name}」里解决委托的方式。
- 每一次失败都对应一个小麻烦，不是“游戏结束”四个字。
- 首版不写长剧情，每关只保留 1 个具体的小目标和 1 句角色回应。
## 语气与禁用
${b.tone||'轻松、短句。'}
固定主角名：${lead}。不要出现其他题材的专有名词；不要写技术实现词。`;
 const tutorial=`# 新手引导 · ${p.title}
1. 先让玩家看到一个具体目标：${tpl.desc}
2. 第一局只教一个操作：${control}。按钮旁配 ${lead} 的一句话。
3. 失败时给出下一步，而不是只显示“失败”。
4. 第一局结束后，用 1 句话告诉玩家：下一关会多一点什么。`;
 const a=v4SetArtifact(p,'研发','文案包',copy,'草稿');
 const t=v4SetArtifact(p,'研发','新手引导',tutorial,'草稿');
 v4LogJob(p,'研发','AI 文案','文案包',v4PromptContext(p,'写一份能直接进入小游戏版本的文案包：一句话卖点、3 步新手引导、全部 UI/系统文案、关卡提示、玩法叙事包装和禁用词。主角名必须与项目圣经一致。'),a.id);
 return {copy:a,tutorial:t};
}
function v4GenerateCopyPackFor(id){
 const p=byId(id);if(!p)return;
 if(!v4GenerateCopyPack(p)){notify('先在立项里选定玩法和题材');return}
 save();gdRender();notify('文案包与新手引导已生成');
}
function v4AdvanceFromDev(id){
 const p=byId(id);if(!p||p.stage!=='研发')return;
 if(!v4ConceptApproved(p)){notify('立项已变更/未确认，先回立项重新确认');p.stage='立项';p.gate='review';save();v4ProjectTab='立项';gdRender();return}
 const work=v4WorkOf(p),copy=v4FindArtifact(p,'研发','文案包',true),tut=v4FindArtifact(p,'研发','新手引导',true);
 if(!work){notify('还没有可玩版本，先生成一版');return}
 if(!copy||!tut){notify('先把文案包补完，再进入测试');return}
 p.stage='测试';p.gate='test';p.manualTest='';p.ts=Date.now();save();
 v4ProjectTab='测试';gdRender();notify('进入测试阶段');
}

/* ---------- 测试 ---------- */
function v4CurrentIssues(p){
 return list('测试问题').filter(x=>x.projectId===p.id&&x.version===p.version);
}
function v4BlockingIssues(p){
 return v4CurrentIssues(p).filter(x=>x.status!=='已关闭'&&(x.severity==='P0'||x.severity==='P1'));
}
function v4RunTestFor(id){
 const p=byId(id);if(!p)return;
 const work=v4WorkOf(p),copy=v4FindArtifact(p,'研发','文案包',true),tut=v4FindArtifact(p,'研发','新手引导',true);
 const checks=[];const issues=[];
 const add=(key,label,ok,detail,fixStage,sev)=>{checks.push({key,label,ok,detail});if(!ok)issues.push({key,label,detail,fixStage:fixStage||'研发',sev:sev||'P1'});};
 let html='',size=0;
 if(work){try{html=gdExportHTML(work);size=html.length/1024}catch(e){html=''}}
 add('work','有可玩版本',!!work,work?('《'+work.title+'》已生成'):'还没有可玩版本，先在研发生成第一版','研发','P0');
 add('export','能导出单文件 HTML',!!html&&html.length>1000,html.length>1000?('约 '+size.toFixed(1)+' KB'):'导出失败','研发','P1');
 add('mobile','移动端视口可用',!!html&&/name=["']viewport["']/i.test(html)&&/user-scalable=no/i.test(html),'检查竖屏/移动端 viewport 和缩放设置','研发','P1');
 add('size','包体小于 5 MB',size>0&&size<5*1024,size>0?('当前约 '+size.toFixed(1)+' KB'):'未生成','研发','P1');
 add('copy','文案包已生成',!!copy,copy?'已有文案包':'没有文案包，回研发补齐','研发','P1');
 add('tutorial','新手引导已生成',!!tut,tut?'已有新手引导':'没有新手引导，回研发补齐','研发','P1');
 const allText=[copy?copy.content:'',tut?tut.content:''].join('\n');
 const placeholders=['占位','待补','TODO','待定','placeholder'].filter(w=>allText.includes(w));
 add('placeholder','文案没有占位 / 待补',!!allText&&!placeholders.length,placeholders.length?('发现占位词：'+placeholders.join('、')):'没有发现占位词','研发','P1');
 const bible=v4BibleFor(p,false)||{};
 const lead=(V4_STORIES[(v4ThemeOf(p)||{}).id]||{}).lead||'小主角';
 add('lead','主角名与项目圣经一致',!!allText&&allText.includes(lead),allText.includes(lead)?('文案里出现了主角「'+lead+'」'):('文案里没有出现主角「'+lead+'」，会和项目设定脱节'),'研发','P1');
 const broken=checks.filter(x=>!x.ok).length;
 checks.push({key:'manual',label:'真人试玩：1 分钟能看懂、首局能赢、想再来一局',ok:p.manualTest==='通过',detail:p.manualTest==='通过'?'已由你确认':'需要你亲自试玩 60 秒后确认',manual:true});
 const report=`# 测试报告 · ${p.title} · ${p.version}
日期：${date()}
> 机器检查只能发现文件结构、导出、包体和文案一致性问题，不等同于真机全量测试。

自动检查：
${checks.filter(x=>!x.manual).map(x=>(x.ok?'✓ ':'✗ ')+x.label+' — '+x.detail).join('\n')}

必须真人确认：
- 1 分钟内能否看懂怎么玩
- 第一局是否有机会赢
- 是否还想再来一局
- 当前状态：${p.manualTest==='通过'?'通过':(p.manualTest==='未通过'?'未通过（先修问题）':'还没有试玩')}

问题数：${issues.length}
${issues.length?issues.map(x=>'- '+(x.sev)+' '+x.label+'：'+x.detail).join('\n'):'- 没有发现自动检查层面的问题。'}`;
 const rep=v4SetArtifact(p,'测试','测试报告',report,'已完成');
 // 每个版本重测时重建问题清单
 const old=list('测试问题').filter(x=>x.projectId===p.id&&x.version===p.version);
 old.forEach(x=>{db=db.filter(y=>y!==x)});
 issues.forEach(x=>{db.unshift({id:uid(),t:'测试问题',projectId:p.id,version:p.version,severity:x.sev,status:'待处理',fixStage:x.fixStage,detail:x.detail,title:x.label,d:date(),sample:false})});
 p.testAt=date();
 p.manualTest=''; // 重新跑检查后，真人试玩结论需要重新确认
 v4LogJob(p,'测试','AI 测试','完整测试',v4PromptContext(p,'检查这个可玩版本的打开、移动端、包体、文案、引导和一致性；列出 P0/P1/P2 问题。没有验证过的留存/付费请写“未验证”，不要编造。'),rep.id);
 save();gdRender();notify(issues.length?('测试完成：发现 '+issues.length+' 个问题'):'测试完成：没有发现自动检查问题');
}
function v4QuickFixTest(id){
 const p=byId(id);if(!p)return;
 const work=v4WorkOf(p);if(!work){notify('还没有可玩版本，先去研发');return}
 if(!v4FindArtifact(p,'研发','文案包',true)||!v4FindArtifact(p,'研发','新手引导',true))v4GenerateCopyPack(p);
 v4RunTestFor(id);
}
function v4ShowManualTest(id){
 const p=byId(id);if(!p)return;
 const r=v4FindArtifact(p,'测试','测试报告',true);
 if(!r){notify('先运行一次 AI 测试');return}
 dialog('我来试玩 60 秒',`<p class="gdModalNote">接下来只看三件事。你不用懂游戏制作，按真实感受点。</p>
  <div class="v4-modal-form">
   <input type="hidden" name="result" value="fail">
   <label class="v4-checkline"><input type="checkbox" name="q1" value="1"> 我 1 分钟内知道怎么玩</label>
   <label class="v4-checkline"><input type="checkbox" name="q2" value="1"> 第一局我有机会赢</label>
   <label class="v4-checkline"><input type="checkbox" name="q3" value="1"> 我还想再来一局</label>
   <label>如果卡住了，写一句（可留空）<input name="note" maxlength="120" placeholder="例如：我不知道点哪里"></label>
  </div>
  <div class="actions"><button type="button" class="btn" onclick="modal.close()">先不试</button><button class="btn" type="button" onclick="this.form.querySelector('[name=result]').value='fail';this.form.requestSubmit()">先不通过</button><button class="btn primary" type="button" onclick="this.form.querySelector('[name=result]').value='pass';this.form.requestSubmit()">三项都 OK，试玩通过</button></div>`,form=>{
   const f=new FormData(form),pass=f.get('result')==='pass';
   if(pass&&!(f.get('q1')&&f.get('q2')&&f.get('q3')))return alert('三个问题都确认 OK 后，才能记为通过。');
   p.manualTest=pass?'通过':'未通过';p.manualNote=String(f.get('note')||'');p.ts=Date.now();save();modal.close();gdRender();notify(pass?'试玩通过，可以进入运营':'已记录试玩未通过，先修问题');
  });
}
function v4AdvanceToOps(id){
 const p=byId(id);if(!p||p.stage!=='测试')return;
 const report=v4FindArtifact(p,'测试','测试报告',true);
 if(!report){notify('先运行一次 AI 测试');return}
 if(v4BlockingIssues(p).length){notify('还有 P0/P1 问题没有处理');return}
 if(p.manualTest!=='通过'){notify('先完成 60 秒真人试玩并确认通过');return}
 p.stage='运营';p.gate='ops';p.ts=Date.now();save();
 v4ProjectTab='运营';gdRender();notify('测试通过，进入运营');
}

/* ---------- 运营内容 ---------- */
function v4GenerateLaunchPack(p){
 const work=v4WorkOf(p);if(!work){notify('还没有可玩版本');return false}
 const tpl=v4TplOf(p),theme=v4ThemeOf(p),st=v4StoryFor(theme||{}),b=v4BibleFor(p,false)||{};
 const tags=(theme&&theme.tags||[]).slice(0,4).join(' ');
 const content=`# 上架包 · ${p.title} · ${p.version}
平台：${p.platform&&p.platform!=='先做出来玩'?p.platform:'先按「先做出来玩」准备，提交时再选'}
游戏名：${p.title}
一句话卖点：${st.opening}
简介（可直接改）：
${st.opening}
在「${theme?theme.name:''}」里，用${tpl?tpl.name:'轻量玩法'}完成${st.lead}的委托。${tpl?tpl.desc:''}
题材标签：${tags}
封面 / 图标：${work.cover?'已有上传封面，请检查是否清晰':'请用题材插画或换皮工坊的 AI 美术生成封面与图标；平台通常要求图标主体居中'}
截图：准备 3 张（首屏、核心操作、过关反馈）。
提交前检查：
- 登录平台开发者账号，创建应用
- 上传单文件 HTML5 包；测试能否打开
- 填写隐私、适龄、资质、AI 生成声明（如平台要求）
- 检查 Game 名和题材是否有侵权
- 具体审核规则以平台最新页面为准
当前可玩包：${work.title}（统一导出 HTML）`;
 const a=v4SetArtifact(p,'运营','上架包',content,'草稿');
 v4LogJob(p,'运营','AI 运营','上架包',v4PromptContext(p,'生成上架材料：标题、简介、标签、封面/图标/截图清单、平台提交检查项。只写能核实的，不要承诺审核通过。'),a.id);
 save();if(studioView==='project')gdRender();notify('上架包已生成');return a;
}
function v4GenerateOpsContent(p){
 const work=v4WorkOf(p);if(!work){notify('还没有可玩版本');return false}
 const tpl=v4TplOf(p),theme=v4ThemeOf(p),st=v4StoryFor(theme||{});
 const title=p.title;
 const content=`# 上线内容包 · ${title} · ${p.version}
## 3 条短视频脚本（每条 15~25 秒）
1. 开头 3 秒：${st.opening}
   画面：${theme?(theme.name+'的场景'):'游戏首屏'} + 主角${st.lead}的特写
   中段：展示 ${tpl?tpl.name:''} 的一次完整操作
   结尾：${st.ending}
2. 开头 3 秒：“下班后，用 ${tpl?tpl.name:'一局游戏'} 把脑子清空”
   画面：第一局从开始到过关的快剪
   中段：一个有趣的失败瞬间 + 一句角色吐槽
   结尾：邀请朋友挑战
3. 开头 3 秒：“我用 AI 做了个${theme?theme.name.split(' · ')[0]:'小游戏'}，你真能 60 秒看懂吗？”
   画面：从题材插画切到可玩画面
   中段：展示 3 个关卡片段
   结尾：把链接放在评论区
## 3 条社区文案
1. ${st.opening} 我把它做成了一个小游戏，60 秒能玩一局。你来试试第一关？
2. 今天的主角是${st.lead}。${theme?theme.intro:''} 你猜它适合配什么 BGM？
3. 做这个小游戏时最花时间的不是写代码，而是${tpl?tpl.name:'玩法'}的难度。你能过第几关？
## 活动文案（上线首周）
- 标题：「${title} · 首周试玩」
- 正文：${st.opening} 来玩第一局，把你的结果发在评论区。
- 规则：截屏第一局结果，带上游戏名发布；不承诺奖品和现金。
## 版本更新剧情
“${st.ending}” 下一版会从${st.lead}的新委托开始，但只增加已经在测试里证明有用的小改动，不先堆功能。
## 3 个 IP 衍生方向
- 角色日常四格：${st.lead}与阿邻的短对话
- 世界观壁纸 / 贴纸：${theme?theme.tags.join('、'):'题材关键词'}
- 节日限定主题：情人节 / 中秋 / 春节的同一玩法换皮`;
 const a=v4SetArtifact(p,'运营','上线内容包',content,'草稿');
 v4LogJob(p,'运营','AI 运营','上线内容包',v4PromptContext(p,'生成上线内容包：3 条短视频脚本、3 条社区文案、1 个首周活动文案、1 条版本更新剧情、3 个 IP 衍生方向。不要承诺收益。'),a.id);
 save();if(studioView==='project')gdRender();notify('上线内容包已生成');return a;
}
function v4StartNextVersion(id){
 const p=byId(id);if(!p||p.stage!=='运营')return;
 p.version=v4NextVersion(p.version);p.stage='研发';p.gate='work';p.manualTest='';p.ts=Date.now();save();
 v4ProjectTab='研发';gdRender();notify('已开始 '+p.version+'：旧文案和测试报告需按新版本重做');
}
function v4OpenProject(id,stage){
 const p=id?byId(id):v4ActiveProject();if(!p||p.t!=='游戏项目'){notify('还没有项目');studioGo('home');return}
 v4SetActiveProject(p.id);v4NormalizeProject(p);
 v4ProjectTab=stage&&V4_STAGES.includes(stage)?stage:(p.stage==='停更'?'运营':p.stage);
 v4ToolProjectId='';
 modal.close();try{document.querySelector('#side')?.classList.remove('open')}catch(e){}
 studioView='project';window.scrollTo(0,0);save();gdRender();
}
function v4ArchiveProject(id){
 const p=byId(id);if(!p)return;
 if(!confirm('停更会保留项目和所有资料，但不再显示在“当前项目”。确认归档？'))return;
 p.stage='停更';p.gate='archived';p.ts=Date.now();save();v4ProjectTab='运营';gdRender();notify('项目已归档');
}
function v4ReopenProject(id){
 const p=byId(id);if(!p)return;
 p.stage='运营';p.gate='ops';p.ts=Date.now();save();v4ProjectTab='运营';gdRender();notify('项目已重新启用');
}
function v4NextVersionDialog(id){
 const p=byId(id);if(!p)return;
 dialog('开始下一版',`<p class="gdModalNote">当前：${p.version}。下一版从「研发」重新开始，旧版本的立项资料保留；文案包和测试报告需要按新版本重做。</p>
 <div class="v4-modal-form"><label>下一版只解决什么？<input name="goal" maxlength="80" placeholder="例如：把失败提示改清楚，让第一分钟更顺"></label></div>
 <div class="actions"><button type="button" class="btn" onclick="modal.close()">先不做新版本</button><button class="btn primary" type="submit">开始下一版 →</button></div>`,form=>{
  const f=new FormData(form);const goal=String(f.get('goal')||'').trim();modal.close();v4StartNextVersion(id);if(goal){const p2=byId(id);if(p2){p2.nextGoal=goal;save()}}
 });
}

/* ---------- 工具页入口（沿用 v3.1 引擎，但带上项目上下文） ---------- */
function v4OpenReskin(id){
 const p=byId(id)||v4ActiveProject();if(!p)return;
 const work=v4WorkOf(p);v4ToolProjectId=p.id;v4ReskinProjectId=p.id;
 gdSel.template=(p.templateId!=null&&p.templateId!=='')?+p.templateId:(work?+work.templateId:0);
 gdSel.theme=p.themeId||(work?work.themeId:GD_THEMES[0].id);
 gdSel.title=p.title||'';
 gdSel.workId=work?work.id:null;
 if(work){try{const c=JSON.parse(work.config||'{}');gdSel.count=+c.count||5;gdSel.level=+c.level||1}catch(e){}}
 modal.close();studioGo('reskin');
}
function v4OpenArt(id){
 const p=byId(id)||v4ActiveProject();if(!p)return;
 if(!v4WorkOf(p)){notify('先有可玩版本，再发起 AI 美术委托');return}
 v4ToolProjectId=p.id;modal.close();studioGo('art');
}
function v4OpenPublish(id){
 const p=byId(id)||v4ActiveProject();if(!p)return;
 const work=v4WorkOf(p);if(!work){notify('先有可玩版本，再上架');return}
 v4ToolProjectId=p.id;gdPubWork=work.id;
 if(p.platform==='TapTap Play'||p.platform==='抖音小游戏')gdPubPlat=p.platform;
 modal.close();studioGo('publish');
}
function v4OpenData(id){
 const p=byId(id)||v4ActiveProject();if(p)v4ToolProjectId=p.id;
 modal.close();studioGo('data');
}

/* ---------- 新导航 / 外壳 ---------- */
function v4NavGroups(){
 const groups=[['我的游戏',[['home','我的游戏','home']]]];
 if(v4ActiveProject())groups[0][1].push(['project','当前项目','game']);
 groups.push(['灵感库',[['playlib','玩法库','game'],['themes','题材图鉴','palette'],['hot','热门玩法','fire'],['match','题材找玩法','palette'],['prompts','提示词库','prompt']]]);
 groups.push(['上线与运营',[['publish','发布上架','rocket'],['data','数据与收益','spark']]]);
 groups.push(['资料库',[['library','游戏研发资料库','book'],['fc','红白机游戏库','fc']]]);
 return groups;
}
function v4Sidebar(activeKey){
 const groups=v4NavGroups();
 return `<button class="brand" onclick="v4Go('home')">${brand}黑猫的游戏研发台</button><nav>${groups.map(([g,items])=>`<label>${g}</label>`+items.map(([k,label,ic])=>`<button class="${activeKey===k?'active':''}" onclick="v4Go('${k}')">${icon(ic)}${label}</button>`).join('')).join('')}</nav><button class="profile flex textleft" onclick="settings()"><span class="avatar">🐾</span><div class="grow"><b>个人工作区</b><br><small><i class="dot"></i>本地存储</small></div>${icon('settings')}</button>`;
}
function v4Go(view){v4ToolProjectId='';studioGo(view)}
function v4Top(crumb){
 const p=v4ActiveProject();
 return `<button class="mobile" onclick="$('#side').classList.toggle('open')">${icon('menu')}</button><div class="grow flex"><span class="muted crumb">游戏研发台　 / </span><b>${esc(crumb||'我的游戏')}</b></div>${p?`<button class="v4-btn v4-currentbtn" title="打开当前项目" onclick="v4OpenProject('${p.id}')">做《${esc(v4Short(p.title,10))}》</button>`:''}<button class="search flex" onclick="search()">${icon('search')}<span>搜索研发台</span><kbd>⌘ K</kbd></button>${db.some(r=>r.sample)?'<button class="tag demo" onclick="settings()">含示例数据</button>':''}<button class="iconbtn" title="AI 工单" onclick="studioGo('jobs')">${icon('spark')}</button><button class="iconbtn" title="数据管理与备份" onclick="settings()">${icon('settings')}</button>`;
}
function v4SetShell(activeKey,crumb,html){
 const side=document.getElementById('side'),top=document.getElementById('top'),pageEl=document.getElementById('page');
 if(side)side.innerHTML=v4Sidebar(activeKey);
 if(top)top.innerHTML=v4Top(crumb);
 if(html!=null&&pageEl)pageEl.innerHTML=html;
}
function v4LegacyCrumb(view){
 return {'playlib':'灵感库 / 玩法库','themes':'灵感库 / 题材图鉴','hot':'灵感库 / 热门玩法','match':'灵感库 / 题材找玩法','prompts':'灵感库 / 提示词库','publish':'上线与运营 / 发布上架','data':'上线与运营 / 数据与收益','library':'资料库 / 游戏研发资料库','fc':'资料库 / 红白机游戏库','reskin':'生产 / 换皮工坊','art':'AI 美术','jobs':'AI 工单'}[view]||'我的游戏';
}
function v4LegacyActive(view){
 if(view==='project'||view==='reskin'||view==='art')return v4ToolProjectId?'project':'';
 if(view==='library'||view==='fc')return view==='fc'?'fc':'library';
 return view;
}
function v4LegacyEnhance(){
 const v=studioView;
 const p=v4ToolProjectId?byId(v4ToolProjectId):null;
 const pageEl=document.getElementById('page');
 const lockedReskin=v==='reskin'&&p&&p.stage!=='立项'&&v4ConceptApproved(p);
 if((v==='reskin'||v==='art'||v==='publish'||v==='data')&&p){
  if(pageEl&&!pageEl.querySelector('.v4-contextbar')){
   let note='';
   if(v==='data')note='数据与收益目前是全局口径，尚未按项目归属；后续版本再接按项目筛选。';
   else if(v==='publish')note='已为项目预选作品；页面仍显示全部换皮作品。';
   else if(v==='art')note='新发起的美术委托会自动归属当前项目；历史委托仍全部显示。';
   else if(v==='reskin')note=lockedReskin?('立项已锁定：'+esc(p.modeName||'玩法')+' × '+esc(p.themeName||'题材')+'。这里只调整标题、关卡、难度和开局；要改玩法/题材请回立项。'):'';
   pageEl.insertAdjacentHTML('afterbegin',`<div class="gdLibraryBar v4-contextbar"><b>正在为《${esc(p.title)}》操作</b><span>当前阶段：${esc(p.stage)}</span>${note?`<span class="v4-mini">${note}</span>`:''}<span style="flex:1"></span>${lockedReskin?`<button class="gdLink" onclick="v4NewProject('${p.id}')">修改立项</button>`:''}<button class="gdLink" onclick="v4OpenProject('${p.id}','${p.stage}')">← 返回项目</button></div>`);
  }
 }
 if(pageEl){
  pageEl.classList.toggle('v4-reskin-locked',!!lockedReskin);
  if(lockedReskin){
   pageEl.querySelectorAll('.gdCard').forEach(c=>{if(c.querySelector('.gdTplGrid')||c.querySelector('.gdThemePicker'))c.classList.add('v4-hidden')});
  }
 }
 v4SetShell(v4LegacyActive(v),v4LegacyCrumb(v));
}
function v4LockedReskinNow(){
 const p=v4ToolProjectId?byId(v4ToolProjectId):null;
 return !!(p&&studioView==='reskin'&&p.stage!=='立项'&&v4ConceptApproved(p));
}
/* ---------- 首页 ---------- */
function v4Ribbon(p){
 const idx=v4CurrentStageIndex(p);
 return `<div class="v4-ribbon">${V4_STAGES.map((s,i)=>{
  const cls=i<idx?'done':(i===idx?'now':'locked');
  return `<div class="v4-rstep ${cls}"><i>${i<idx?'✓':i+1}</i><span>${s}</span></div>`;
 }).join('')}</div>`;
}
function v4StageBar(p){
 const idx=v4CurrentStageIndex(p);
 return `<div class="v4-stagebar">${V4_STAGES.map((s,i)=>{
  const future=i>idx,cur=i===idx;
  let cls=(i<idx?'done':cur?'current':'future')+(v4ProjectTab===s?' selected':'');
  const doneLabel=(s==='立项'&&p.migrated==='1'&&p.approvedConceptKey)?'已补录':'已通过';
  return `<button type="button" class="v4-stagebtn ${cls}" ${future?'disabled':''} onclick="v4OpenProject('${p.id}','${s}')"><i>${i<idx?'✓':i+1}</i><span><b>${s}</b><small>${i<idx?doneLabel:cur?'现在':'完成后解锁'}</small></span></button>`;
 }).join('')}</div>`;
}
function v4ProjectFacts(p){
 const tpl=v4TplOf(p),theme=v4ThemeOf(p),work=v4WorkOf(p);
 const pub=list('发布记录').filter(r=>r.projectId===p.id&&!r.sample);
 const cat=v4CategoryOf(p);
 return `${cat?cat.name+' · ':''}${p.platform||'先做出来玩'} · ${theme?theme.name:'题材待定'} × ${tpl?tpl.name:'玩法待定'} · ${p.scale||'可上线的小版本'}${work?' · 可玩版：'+work.title:''}${pub.length?' · 已登记上架 '+pub.length+' 次':''}`;
}
function v4NextAction(p){
 if(!p)return null;
 if(p.stage==='停更')return {title:'这个项目已停更归档',question:'要把它重新启用，还是留在归档里？',prepared:'所有资料、版本和发布记录都还在。',cta:'查看归档',stage:'运营'};
 if(p.stage!=='立项'&&!v4ConceptApproved(p))return {title:'立项需要重新确认',question:'当前玩法和题材已经和之前的立项资料对不上，确认后才能继续研发。',prepared:'工作台已按当前玩法整理好立项信息，等你拍板。',cta:'回立项确认',stage:'立项'};
 if(p.stage==='立项'){
  if(p.gate==='direction'||!v4TplOf(p)||!p.themeId)return {title:'选一个方向，先把游戏定下来',question:'这几个方向里，你更想做哪一个？',prepared:'方向卡已经准备好，每个都标了玩法、风险和工作量。',cta:'去选方向',stage:'立项'};
  return {title:'看一眼立项包，确认就开工',question:'世界观、角色和玩法范围，是不是你愿意做下去的？',prepared:'立项一页纸、世界观、角色、叙事提案和文案工作量都已生成。',cta:'查看并确认',stage:'立项'};
 }
 if(p.stage==='研发'){
  const work=v4WorkOf(p),copy=v4FindArtifact(p,'研发','文案包',true);
  if(!v4TplOf(p)||!v4ThemeOf(p))return {title:'先把玩法和题材定下来',question:'回到立项确认方向。',prepared:'方向确定后才能生成可玩版本。',cta:'回到立项',stage:'立项'};
  if(!work)return {title:'做出第一版能玩的',question:'用当前玩法和题材，先生成一版再说。',prepared:'推荐玩法与题材已选好，换皮引擎会生成可试玩 HTML。',cta:'开始制作',stage:'研发'};
  if(!copy)return {title:'把文案包补齐',question:'这一版的世界观、角色和 UI 文案准备怎么写？',prepared:'可玩版本已经有了，文案包还没有生成。',cta:'补齐文案',stage:'研发'};
  return {title:'试玩这一版，过了就进测试',question:'它能在 1 分钟内让人看懂，并且第一局有机会赢吗？',prepared:'可玩版、文案包和新手引导都已备齐。',cta:'查看并试玩',stage:'研发'};
 }
 if(p.stage==='测试'){
  const report=v4FindArtifact(p,'测试','测试报告',true);
  const bad=v4BlockingIssues(p);
  if(!report)return {title:'先让 AI 挑一遍毛病',question:'现在能不能进入测试？',prepared:'测试会检查打开、移动端、包体、文案和引导，最后还需要你试玩 60 秒。',cta:'开始 AI 测试',stage:'测试'};
  if(bad.length)return {title:'先修掉阻断问题',question:'这些问题不解决，先不要上线。',prepared:'发现 '+bad.length+' 个 P0/P1 问题；修完后可以重新测试。',cta:'查看问题',stage:'测试'};
  if(p.manualTest!=='通过')return {title:'轮到你试玩 60 秒',question:'1 分钟看懂了吗？第一局赢了吗？还想再来一局吗？',prepared:'AI 机器检查没有阻断问题；还差你的 60 秒试玩。',cta:'去试玩',stage:'测试'};
  return {title:'可以进入运营了',question:'准备好去平台提交了吗？',prepared:'测试通过，可以生成上架包。',cta:'进入运营',stage:'测试'};
 }
 if(p.stage==='运营'){
  const work=v4WorkOf(p),launch=v4FindArtifact(p,'运营','上架包',true);
  const pubs=list('发布记录').filter(r=>r.projectId===p.id&&!r.sample);
  if(!work)return {title:'还没有可玩版本',question:'先回研发补上版本。',prepared:'运营阶段需要可玩版本。',cta:'回研发',stage:'研发'};
  if(!launch)return {title:'先把上架材料备齐',question:'这次要提交到哪个平台？',prepared:'AI 已经可以生成标题、简介、标签、截图清单和提交检查单。',cta:'生成上架包',stage:'运营'};
  if(!pubs.length)return {title:'去平台提交（这一步只能你亲自做）',question:'登录平台、上传包、最终提交，工作台不能替你点。',prepared:'上架包、发布包和提交清单已经就绪。',cta:'打开上架向导',stage:'运营'};
  const last=pubs.slice().sort((a,b)=>(b.ts||0)-(a.ts||0))[0];
  if(last&&last.status==='已上线')return {title:'看数据，决定下一版',question:'真实玩家带来了什么信号？下一版只改最值得的一件事。',prepared:'项目已有真实上线记录，可以复盘后开下一版。',cta:'打开运营页',stage:'运营'};
  if(last&&last.status==='需修改')return {title:'按平台意见修改',question:'平台指出了哪些必须改的地方？',prepared:'修改后再提交，不要重复提交同一版。',cta:'打开上架页',stage:'运营'};
  return {title:'等审核，同时把上线内容备好',question:'拿到上线消息前，先把发布内容准备到可以发。',prepared:'上架记录：'+(last?last.status:'待提交'),cta:'打开运营页',stage:'运营'};
 }
 return {title:'继续推进项目',question:'从当前阶段继续。',prepared:'',cta:'打开项目',stage:p.stage};
}
function v4ProjectCard(p,active){
 const idx=v4CurrentStageIndex(p),pct=p.stage==='停更'?100:Math.max(8,Math.round((idx+1)/4*100));
 return `<button type="button" class="v4-projcard ${active?'on':''}" onclick="v4OpenProject('${p.id}')"><span class="v4-pill ${p.stage==='停更'?'dark':idx>=3?'blue':'pink'}">${esc(p.stage==='停更'?'已归档':p.stage)}</span><h3>${esc(p.title||'未命名游戏')}</h3><span class="v4-mini">${esc((v4CategoryOf(p)||{}).name||'')}${v4CategoryOf(p)?' · ':''}${esc(p.themeName||'题材待定')} · ${esc(p.modeName||'玩法待定')}</span><span class="v4-mini-prog"><i style="width:${pct}%"></i></span><span class="v4-cardfoot"><span class="v4-mini">${p.version||'v0.1'} · ${p.platform||'未定平台'}</span><span class="v4-mini">${idx>=4?'归档':idx+1+'/4'}</span></span></button>`;
}
function v4RenderHome(){
 v4EnsureMigrated();
 const projects=v4Projects();
 let body='';
 if(!projects.length){
  body=`<section class="v4-starthero"><div class="v4-kicker">一个人 + AI 小队</div><h1>先选一种游戏大类，再把它一步步做出来</h1><p>不知道“该做什么游戏”？进去先看 5 个游戏大类：它们用“玩家在做什么”来讲，不用先懂术语。你只负责选大类、选玩法、做决定、试玩和点头。</p><button class="v4-cta light" onclick="v4NewProject()">先看 5 个游戏大类 →</button><div class="v4-startsteps"><div><b>01 立项</b><span>选 5 类之一，再选玩法/题材，AI 写立项包</span></div><div><b>02 研发</b><span>生成可玩版本、文案包和新手引导</span></div><div><b>03 测试</b><span>AI 先查，你再试玩 60 秒</span></div><div><b>04 运营</b><span>备好上架包和上线内容，你负责提交</span></div></div></section>`;
 }else{
  const p=v4ActiveProject();
  if(p)v4NormalizeProject(p);
  const act=p?v4NextAction(p):null;
  body+=`<div class="v4-head"><div><div class="v4-kicker">游戏研发台 · 项目流水线</div><h1>我的游戏</h1><p>一次只推进一款。所有玩法、题材、文案、版本、测试和上架记录都挂在同一个项目下。</p></div><div class="v4-actions"><button class="v4-btn pri" onclick="v4NewProject()">＋ 开始新游戏</button></div></div>`;
  if(p)body+=`<section class="v4-nowhero"><div class="v4-now-top"><div><div class="v4-kicker" style="color:#ffc5d4">当前项目</div><h1>${esc(p.title||'未命名游戏')} <span class="v4-ver">${esc(p.version||'v0.1')}</span></h1><p>${esc(v4ProjectFacts(p))}</p></div><div class="v4-actions"><button class="v4-btn" style="background:#ffffff14;border-color:#ffffff33;color:#fff" onclick="v4OpenProject('${p.id}','${p.stage}')">打开项目</button></div></div>${v4Ribbon(p)}<div class="v4-now-bottom"><div class="v4-now-question"><small>你现在只需要做这件事</small><b>${esc(act.title)}</b><p>${esc(act.question)}</p><p>${esc(act.prepared)}</p></div><div class="v4-now-cta"><button class="v4-cta light" onclick="v4OpenProject('${p.id}','${act.stage}')">${esc(act.cta)} →</button><span class="v4-mini">当前阶段：${esc(p.stage)}</span></div></div></section>`;
  body+=`<div class="v4-cardhead" style="margin-top:2px"><h2 style="font-size:17px">全部项目 <small>${projects.length} 个</small></h2><span class="v4-mini">点一个项目继续做</span></div><div class="v4-projgrid">${projects.map(x=>v4ProjectCard(x,p&&x.id===p.id)).join('')}</div>`;
  body+=`<div class="v4-inline-note">这里的“当前项目”会记住上次打开的项目。旧的换皮作品已自动升级成项目；原有玩法库、题材图鉴、AI 美术、发布与数据入口都还保留，在左侧对应分组里。</div>`;
 }
 v4SetShell('home','我的游戏',`<div class="gd-wrap v4-wrap">${body}</div>`);
}

/* ---------- AI 工单页 ---------- */
function v4JobPromptView(id){
 const j=byId(id);if(!j)return;
 dialog('AI 工单 · '+esc(j.task||'任务'),`<p class="gdModalNote">${esc(j.role||'')} · ${esc(j.projectTitle||'')} · ${esc(j.tool||'')}</p><pre class="v4-pre" style="max-height:50vh">${esc(j.prompt||'')}</pre><div class="actions"><button type="button" class="btn" onclick="modal.close()">关闭</button><button class="btn primary" onclick="v4CopyJobPrompt('${j.id}')">复制提示词</button></div>`);
}
function v4CopyJobPrompt(id){const j=byId(id);if(j)gdCopyText(j.prompt||'','已复制 AI 提示词')}
function v4RenderJobs(){
 const jobs=list('AI工单').slice().sort((a,b)=>(b.ts||0)-(a.ts||0));
 const body=`<div class="v4-head"><div><div class="v4-kicker">AI 工单</div><h1>AI 工单队列</h1><p>每一张卡都保留“任务 + 项目上下文 + 提示词 + 结果”。本版先把流程和交接做通：本地生成结构化草稿，同时把完整提示词留给任意外部 AI 精修。真正的模型调用等接入适配器后再接上。</p></div></div>
 <div class="v4-inline-note">不会消耗 token，除非你把复制出来的提示词交给外部 AI。平台登录、最终提交、留存/付费验证仍然由人完成。</div>
 ${jobs.length?`<div class="v4-jobsgrid">${jobs.map(j=>`<article class="v4-jobcard"><div class="v4-jobtop"><span class="v4-pill ${j.status==='已完成'?'ok':'gold'}">${esc(j.status||'待执行')}</span><span class="v4-pill">${esc(j.stage||'')}</span><span class="v4-pill pink">${esc(j.role||'')}</span><span class="v4-mini" style="margin-left:auto">${esc(j.d||'')}</span></div><h3>${esc(j.task||'AI 任务')}</h3><p>${esc(j.projectTitle||'')} · ${esc(j.tool||'')} · ${esc(j.costEstimate||'')}</p><code>${esc(v4Short(j.prompt||'（空）',180))}</code><div class="v4-actions"><button type="button" class="v4-btn" onclick="v4JobPromptView('${j.id}')">看提示词</button><button type="button" class="v4-btn" onclick="v4CopyJobPrompt('${j.id}')">复制提示词</button>${j.projectId&&byId(j.projectId)?`<button type="button" class="v4-btn" onclick="v4OpenProject('${j.projectId}','${j.stage}')">打开项目</button>`:''}</div></article>`).join('')}</div>`:'<div class="v4-stage-empty">还没有 AI 工单。开始一个项目并生成立项包、文案包或测试报告后，工单会出现在这里。</div>'}`;
 v4SetShell('', 'AI 工单', `<div class="gd-wrap v4-wrap">${body}</div>`);
}

/* ---------- 项目页 / 阶段页 ---------- */
function v4StageIntro(p,tab){
 const meta=V4_STAGE_META[tab]||V4_STAGE_META['立项'];
 const actual=p.stage;
 const selected=tab===actual;
 return `<div class="v4-stageintro"><div class="v4-no">${meta.no}</div><div><h2>${meta.title}</h2><p>${meta.desc}</p></div><div class="v4-actions">${selected?'':(actual!=='停更'?`<button class="v4-btn" onclick="v4OpenProject('${p.id}','${actual}')">回到当前阶段</button>`:'')}</div></div>`;
}
function v4GateBlock(p,text,help,label,fn,enabled,disabledHint){
 return `<div class="v4-gate"><div><b>${esc(text)}</b><small>${esc(enabled?(help||''):(disabledHint||help||''))}</small></div><div class="v4-actions">${enabled?`<button class="v4-cta" onclick="${fn}">${esc(label)} →</button>`:`<button class="v4-cta" disabled>${esc(label)} →</button>`}</div></div>`;
}
function v4ArtifactCard(a){
 return `<article class="v4-artifact"><div class="v4-art-head"><div><b>${esc(a.kind)}</b> <span class="v4-pill ${a.status==='已确认'?'ok':a.status==='草稿'||a.status==='已补录'?'gold':''}">${esc(a.status||'草稿')}</span></div><div class="v4-art-actions"><button class="v4-btn" onclick="v4EditArtifact('${a.id}')">编辑</button><button class="v4-btn" onclick="v4CopyArtifactPrompt('${a.id}')">复制 AI 提示词</button></div></div><pre class="v4-pre">${esc(a.content||'')}</pre><div class="v4-art-foot">${esc(a.stage)} · ${esc(a.version||'')} · ${esc(a.d||'')}</div></article>`;
}
function v4ArtifactsBlock(p,stage,current){
 const arr=v4Artifacts(p,stage,!!current);
 if(!arr.length)return`<div class="v4-stage-empty">这一步的产物还没有生成。</div>`;
 return `<div class="v4-artifacts">${arr.map(v4ArtifactCard).join('')}</div>`;
}
function v4EditArtifact(id){
 const a=byId(id);if(!a)return;
 dialog('编辑 · '+esc(a.kind||'成果'),`<p class="gdModalNote">直接改，保存后会留在项目里。改完可以重新跑测试。</p><div class="v4-modal-form"><textarea name="content" rows="17">${esc(a.content||'')}</textarea></div><div class="actions"><button type="button" class="btn" onclick="modal.close()">取消</button><button class="btn primary" type="submit">保存修改</button></div>`,form=>{
  const f=new FormData(form);a.content=String(f.get('content')||'').trim();a.status='已手改';a.d=date();save();modal.close();gdRender();notify('已保存修改');
 });
}
function v4CopyArtifactPrompt(id){
 const a=byId(id);if(!a)return;
 const p=a.projectId?byId(a.projectId):null;
 const extra=`请精修下面这份「${a.kind}」。保留已经正确的信息，把空话改成具体动作，让一个不懂游戏的人也能照着做。\n\n【现有内容】\n${a.content||''}`;
 gdCopyText(v4PromptContext(p||{},extra),'已复制「'+a.kind+'」的 AI 提示词');
}
function v4BibleCopy(p){
 const b=v4BibleFor(p,false);if(!b){notify('选定方向后才有项目设定');return}
 gdCopyText(`【项目圣经 · ${p.title}】\n世界观：${b.world||''}\n核心角色：${b.characters||''}\n语气：${b.tone||''}\n术语/禁用：${b.terms||''}\n视觉：${b.visual||''}`,'已复制项目圣经');
}
function v4EditBible(id){
 const p=byId(id);if(!p)return;
 const b=v4BibleFor(p,false);
 if(!b){notify('先在立项里选定方向');return}
 dialog('项目圣经 · '+esc(p.title),`<p class="gdModalNote">所有文案和 AI 工单都会读这一份。这里改一次，后续不用反复复制粘贴。</p><div class="v4-modal-form">
  <label>世界观<textarea name="world" rows="3">${esc(b.world||'')}</textarea></label>
  <label>核心角色<textarea name="characters" rows="3">${esc(b.characters||'')}</textarea></label>
  <label>语气<textarea name="tone" rows="2">${esc(b.tone||'')}</textarea></label>
  <label>术语 / 禁用<textarea name="terms" rows="2">${esc(b.terms||'')}</textarea></label>
  <label>视觉基调<textarea name="visual" rows="2">${esc(b.visual||'')}</textarea></label>
 </div><div class="actions"><button type="button" class="btn" onclick="modal.close()">取消</button><button class="btn primary" type="submit">保存项目圣经</button></div>`,form=>{
  const f=new FormData(form);Object.assign(b,{world:String(f.get('world')||'').trim(),characters:String(f.get('characters')||'').trim(),tone:String(f.get('tone')||'').trim(),terms:String(f.get('terms')||'').trim(),visual:String(f.get('visual')||'').trim(),edited:true,d:date()});save();modal.close();gdRender();notify('项目圣经已更新');
 });
}
function v4EditProject(id){
 const p=byId(id);if(!p)return;
 const oldTitle=p.title;
 dialog('编辑项目',`<div class="v4-modal-form">
  <label>游戏名 / 项目名<input name="title" maxlength="18" value="${esc(p.title||'')}" required></label>
  <div class="v4-formrow"><label>平台<select name="platform">${['先做出来玩','TapTap Play','抖音小游戏'].map(x=>`<option ${p.platform===x?'selected':''}>${x}</option>`).join('')}</select></label><label>范围<select name="scale">${['可上线的小版本','今晚能做完的试玩版','先不定'].map(x=>`<option ${p.scale===x?'selected':''}>${x}</option>`).join('')}</select></label></div>
 </div><div class="actions"><button type="button" class="btn" onclick="modal.close()">取消</button><button class="btn primary" type="submit">保存</button></div>`,form=>{
  const f=new FormData(form);const title=String(f.get('title')||'').trim();if(!title)return alert('请填写游戏名');
  p.title=title;p.platform=String(f.get('platform')||'先做出来玩');p.scale=String(f.get('scale')||'可上线的小版本');p.ts=Date.now();
  const w=v4WorkOf(p);if(w&&w.title===oldTitle){w.title=title;try{const c=JSON.parse(w.config||'{}');c.title=title;w.config=JSON.stringify(c)}catch(e){}}
  const b=list('项目圣经').find(x=>x.projectId===p.id);if(b)b.title=title+' · 项目圣经';
  save();modal.close();gdRender();notify('项目已更新');
 });
}
function v4ProjectAside(p){
 const b=v4BibleFor(p,false);
 const jobs=list('AI工单').filter(x=>x.projectId===p.id).slice().sort((a,b)=>(b.ts||0)-(a.ts||0)).slice(0,3);
 const lxStatus=p.stage==='立项'?(p.gate==='review'?'待确认':'选方向中'):(v4ConceptApproved(p)?(p.migrated==='1'?'已补录':'已确认'):'需重新确认');
 return `<section class="v4-aside">
  <div class="v4-asidecard"><h2>项目圣经 <button onclick="v4EditBible('${p.id}')">编辑</button></h2><p class="v4-mini">写一次，所有 AI 工单都读这一份。</p>${b?`<div class="v4-bible-title">世界观</div><p>${esc(v4Short(b.world,160))}</p><div class="v4-bible-title">主角</div><p>${esc(v4Short(b.characters,200))}</p><div class="v4-bible-title">语气</div><p>${esc(v4Short(b.tone,90))}</p><div class="v4-actions"><button class="v4-btn" onclick="v4BibleCopy('${p.id}')">复制给 AI</button></div>`:'<p class="v4-mini">选定方向后自动生成。</p>'}</div>
  <div class="v4-asidecard"><h2>项目信息</h2><div class="v4-datapair"><span>当前阶段</span><b>${esc(p.stage)}</b></div><div class="v4-datapair"><span>立项状态</span><b>${esc(lxStatus)}</b></div><div class="v4-datapair"><span>版本</span><b>${esc(p.version||'v0.1')}</b></div><div class="v4-datapair"><span>平台</span><b>${esc(p.platform||'先做出来玩')}</b></div><div class="v4-datapair"><span>范围</span><b>${esc(p.scale||'')}</b></div><div class="v4-datapair"><span>起点</span><b>${esc(p.startNote||p.startMode||'—')}</b></div>${p.nextGoal?`<div class="v4-datapair"><span>下一版目标</span><b>${esc(p.nextGoal)}</b></div>`:''}</div>
  <div class="v4-asidecard"><h2>AI 工单 <button onclick="studioGo('jobs')">全部</button></h2>${jobs.length?jobs.map(j=>`<div class="v4-jobline"><div><b>${esc(j.task||'任务')}</b><br><span>${esc(j.stage||'')} · ${esc(j.tool||'')}</span></div><span class="v4-pill ${j.status==='已完成'?'ok':'gold'}">${esc(j.status||'')}</span></div>`).join(''):'<p class="v4-mini">还没有工单。生成立项包或文案包后会出现。</p>'}</div>
 </section>`;
}
function v4RenderProject(){
 v4EnsureMigrated();
 const p=v4ActiveProject();
 if(!p){studioView='home';return v4RenderHome()}
 v4NormalizeProject(p);
 if(!v4ProjectTab||!V4_STAGES.includes(v4ProjectTab))v4ProjectTab=p.stage==='停更'?'运营':p.stage;
 const tab=v4ProjectTab;
 const body=`<button class="v4-back" onclick="studioGo('home')">← 我的游戏</button><div class="v4-projecthead"><div><div class="v4-kicker">游戏项目 · ${esc(p.stage)}</div><h1>${esc(p.title||'未命名游戏')} <span class="v4-ver">${esc(p.version||'v0.1')}</span></h1><p>${esc(v4ProjectFacts(p))}</p></div><div class="v4-actions"><button class="v4-btn" onclick="v4EditProject('${p.id}')">编辑项目</button><button class="v4-btn" onclick="v4EditBible('${p.id}')">项目圣经</button></div></div>${v4StageBar(p)}<div class="v4-layout"><section class="v4-main">${v4StageIntro(p,tab)}${v4StageBody(p,tab)}</section>${v4ProjectAside(p)}</div>`;
 v4SetShell('project',`我的游戏 / ${p.title||'项目'}`, `<div class="gd-wrap v4-wrap">${body}</div>`);
}
function v4StageBody(p,tab){
 if(tab==='立项')return v4StageLixiang(p);
 if(tab==='研发')return v4StageDev(p);
 if(tab==='测试')return v4StageTest(p);
 return v4StageOps(p);
}

/* ---------- 各阶段页面 ---------- */
function v4StageLixiang(p){
 const isCurrent=p.stage==='立项';
 const hasDir=!!v4TplOf(p)&&!!p.themeId;
 const canShuffle=v4CanShuffleDirections(p);
 if(isCurrent&&(p.gate==='direction'||!hasDir)){
  const cands=v4DirectionCandidates(p);
  const cat=v4CategoryOf(p);
  const n=cands.length;
  return `<div class="v4-card"><div class="v4-cardhead"><h2>${n<=1?'这个方向可以这样做':`${n} 个可以做的方向`} <small>${cat?'类型：'+esc(cat.name):'每个都是一款完整小游戏的起点'}</small></h2>${canShuffle&&n>1?`<button class="v4-btn" onclick="v4ShuffleDirections('${p.id}')">换一批</button>`:''}</div><p>看不懂没关系，只问自己一句：${n<=1?'这个结果是不是你愿意做完的？':'这几个里，哪个是你愿意做完的？'}选定后 AI 会补全世界观、角色和立项包。</p></div><div class="v4-directiongrid">${cands.map((c,i)=>`<article class="v4-direction"><div class="v4-direct-top"><span class="v4-pill pink">${i===0?'推荐':'备选'}</span><span class="v4-pill">${esc(c.modeName)}</span><span class="v4-pill">${esc(c.effort.split(' · ')[0])}</span></div><h3>${esc(c.title)}</h3><p class="v4-hook">${esc(c.hook)}</p><p class="v4-dirline"><b>怎么玩：</b>${esc(c.loop)}</p><p class="v4-dirline"><b>适合谁：</b>${esc(c.audience)}</p><p class="v4-dirline"><b>为什么是它：</b>${esc(c.why)}</p><p class="v4-dirline"><b>最大风险：</b>${esc(c.risk)}</p><div class="v4-actions"><button class="v4-cta pink" onclick="v4PickDirection('${p.id}',${i})">就做这个 →</button></div></article>`).join('')}<div class="v4-inline-note">这些方向由本地玩法 / 题材资料生成，不是实时市场预测。读完 ${n<=1?'这张卡':'这几张卡'}再选，不用一次想清楚全部细节。</div></div><div class="v4-stagefooter"><span class="v4-mini">还在立项：选一个方向会生成 6 份立项资料，随后可修改。</span></div>`;
 }
 const arts=v4Artifacts(p,'立项');
 let html=p.needsReview==='1'&&isCurrent?`<div class="v4-embednote"><i>!</i><div>检测到当前玩法和题材已经变化，旧立项资料已按现在的玩法重新生成。请重新确认后，再继续研发。</div></div>`:'';
 html+=`<div class="v4-card soft"><div class="v4-cardhead"><h2>立项包已就绪 <small>${esc((v4CategoryOf(p)||{}).name||'')} · ${esc(p.themeName||'')} × ${esc(p.modeName||'')}</small></h2><div class="v4-actions">${isCurrent?`<button class="v4-btn" onclick="v4NewProject('${p.id}')">重选类型 / 玩法 / 题材</button>`:''}${isCurrent&&canShuffle?`<button class="v4-btn" onclick="v4BackToDirections('${p.id}')">换一批方向</button>`:''}${arts.length?'':`<button class="v4-btn pri" onclick="v4GeneratePlanFor('${p.id}')">生成立项包</button>`}</div></div><p>${arts.length?'AI 已经把方向写成可以改的立项资料。你只需要看世界观和玩法范围，确认自己愿意做下去。':'方向已经选定，但立项包还没生成。'}</p></div>`;
 if(!arts.length){html+=`<div class="v4-stage-empty">立项包还是空的。<br><button class="v4-cta" onclick="v4GeneratePlanFor('${p.id}')">AI 补一份立项包 →</button></div>`}
 else html+=`<div class="v4-artifacts">${arts.map(v4ArtifactCard).join('')}</div>`;
 html+=`<div class="v4-gate"><div><b>过关条件：确认立项</b><small>${isCurrent?'确认后进入研发；立项资料不会消失，之后可以随时回来改。':'这一关已经通过。'}</small></div><div class="v4-actions">${isCurrent?`<button class="v4-cta" onclick="v4ConfirmLixiang('${p.id}')" ${arts.length?'':'disabled'}>确认立项，进入研发 →</button>`:`<span class="v4-pill ok">已通过</span>`}</div></div>`;
 return html;
}
function v4LockedConceptBox(p){
 const cat=v4CategoryOf(p);
 const confirmed=v4ConceptApproved(p);
 return `<div class="v4-lockedbox"><div><small>${confirmed?'立项已确认 · 玩法和题材已锁定':'立项待确认'}</small><b>${esc(cat?cat.name:'')}${cat?' · ':''}${esc(p.modeName||'玩法待定')} × ${esc(p.themeName||'题材待定')}</b><p>类型、核心玩法、题材属于立项决定。要改就回立项重选；改完需要重新确认，当前版本的文案、测试和上线内容会重置。</p></div><div class="v4-actions"><button class="v4-btn" onclick="v4NewProject('${p.id}')">回立项修改</button></div></div>`;
}
function v4WorkTaskCard(p,work,copy,tut){
 const tasks=[
  {done:!!work,title:'生成可玩版本',desc:work?`《${work.title}》已保存 · ${work.modeName||''} · ${work.themeName||''}`:'还没有可玩版本。换皮引擎会生成单文件 HTML5，可直接在页面里试玩。',btns:work?`<button class="v4-btn" onclick="gdPlayWork('${work.id}')">▶ 试玩</button><button class="v4-btn" onclick="v4OpenReskin('${p.id}')">打开换皮工坊</button><button class="v4-btn" onclick="v4OpenArt('${p.id}')">AI 美术</button>`:`<button class="v4-btn pri" onclick="v4OpenReskin('${p.id}')">去生成第一版</button>`},
  {done:!!copy,title:'文案包',desc:copy?'世界观文档、角色/剧情/场景、UI 系统文案、叙事包装和新手引导都已生成。':'还没有文案包。先用本地模板生成第一版，也可以复制提示词交给外部 AI 精修。',btns:`<button class="v4-btn ${copy?'':'pri'}" onclick="v4GenerateCopyPackFor('${p.id}')">${copy?'再生成一版':'AI 写文案包'}</button>`},
  {done:!!tut,title:'新手引导',desc:tut?'3 步以内说清楚怎么开始。':'会随文案包一起生成；玩家第一次打开不能卡住。',btns:`<button class="v4-btn" onclick="v4GenerateCopyPackFor('${p.id}')">生成 / 更新</button>`}
 ];
 return `<div class="v4-worklist">${tasks.map((t,i)=>`<div class="v4-workcard ${t.done?'done':''}"><div class="v4-workcheck">${t.done?'✓':i+1}</div><div class="v4-workbody"><h3>${esc(t.title)} ${t.done?'<span class="v4-pill ok">已完成</span>':'<span class="v4-pill gold">待做</span>'}</h3><p>${esc(t.desc)}</p><div class="v4-workbtns">${t.btns}</div></div></div>`).join('')}</div>`;
}
function v4StageDev(p){
 const work=v4WorkOf(p),copy=v4FindArtifact(p,'研发','文案包',true),tut=v4FindArtifact(p,'研发','新手引导',true);
 let html=`<div class="v4-card"><div class="v4-cardhead"><h2>AI 小队交出一个能玩的版本 <small>${esc(p.modeName||'玩法待定')} × ${esc(p.themeName||'题材待定')}</small></h2></div><p>玩法、美术、文案和引导都按工作卡推进。你只需要在看完后决定这一版能不能用。</p>${v4LockedConceptBox(p)}${v4WorkTaskCard(p,work,copy,tut)}<div class="v4-inline-note" style="margin-top:12px">当前 V4.3：这些按钮先用本地规则生成可编辑草稿，同时把完整项目上下文存成 AI 工单提示词。点每份成果上的「复制 AI 提示词」可以交给任意外部 AI 精修，再把结果粘回「编辑」。</div>${work?`<div class="v4-preview" style="margin-top:12px"><div class="v4-preview-ico">${(v4TplOf(p)||{}).emoji||'🎮'}</div><div><b>${esc(work.title)} <span class="v4-pill gold">${esc(work.status||'可试玩')}</span></b><small>${esc(work.themeName||'')} · ${esc(work.modeName||'')} · ${work.count||5} 关</small></div><div class="v4-actions"><button class="v4-btn pri" onclick="gdPlayWork('${work.id}')">▶ 试玩</button><button class="v4-btn" onclick="gdDownloadWork('${work.id}')">下载 HTML</button></div></div>`:''}</div>`;
 const arts=v4Artifacts(p,'研发',true);
 if(arts.length)html+=`<div class="v4-artifacts">${arts.filter(a=>a.kind==='文案包'||a.kind==='新手引导').map(v4ArtifactCard).join('')}</div>`;
 if(p.stage==='研发'){
  const ready=!!work&&!!copy&&!!tut;
  const hint=!work?'先生成可玩版本。':!copy?'先补齐文案包和新手引导。':'可玩版、文案包、新手引导已齐，可以进入测试。';
  html+=v4GateBlock(p,'过关：进入测试',hint,'这版可以，进入测试',`v4AdvanceFromDev('${p.id}')`,ready,ready?'':hint);
 }else{
  html+=`<div class="v4-gate"><div><b>研发已通过</b><small>当前项目已经在「${esc(p.stage)}」阶段；改版可以点上面的换皮工坊。</small></div><div class="v4-actions"><span class="v4-pill ok">已通过</span></div></div>`;
 }
 return html;
}
function v4IssueCard(p,i){
 const btn=i.fixStage==='研发'?`<button class="v4-btn" onclick="v4OpenProject('${p.id}','研发')">去研发补齐</button>`:'';
 const auto=(i.detail||'').includes('文案包')||(i.detail||'').includes('新手引导')?`<button class="v4-btn" onclick="v4QuickFixTest('${p.id}')">AI 补齐文案并重测</button>`:'';
 return `<div class="v4-issue ${i.severity==='P2'?'p2':''}"><span class="v4-sev">${esc(i.severity)}</span><div class="v4-issuebody"><b>${esc(i.title||i.detail||'问题')}</b><small>${esc(i.detail||'')}</small></div><div class="v4-actions">${auto||btn}</div></div>`;
}
function v4StageTest(p){
 const report=v4FindArtifact(p,'测试','测试报告',true);
 const issues=v4CurrentIssues(p),bad=v4BlockingIssues(p);
 const isCurrent=p.stage==='测试';
 let html=`<div class="v4-testgrid"><div class="v4-testcard"><h3>AI 机器检查 <span class="v4-pill ${report?'ok':'gold'}">${report?'已运行':'未运行'}</span></h3><p>检查能否导出、移动端、包体、文案包、新手引导、主角名一致性。不能替代真机全量测试。</p><div class="v4-actions"><button class="v4-btn ${report?'':'pri'}" onclick="v4RunTestFor('${p.id}')">${report?'重新运行 AI 检查':'开始 AI 检查'}</button></div></div><div class="v4-testcard"><h3>真人试玩 60 秒 <span class="v4-pill ${p.manualTest==='通过'?'ok':p.manualTest==='未通过'?'red':'gold'}">${esc(p.manualTest||'未做')}</span></h3><p>能不能 1 分钟看懂、第一局有没有机会赢、还想不想再来一局。这个必须由你亲自判断。</p><div class="v4-actions"><button class="v4-btn ${report&&p.manualTest!=='通过'?'pri':''}" onclick="v4ShowManualTest('${p.id}')" ${report?'':'disabled'}>${p.manualTest?'重新确认':'我来试玩'}</button></div></div></div>`;
 if(report)html+=`<div class="v4-artifacts">${v4ArtifactCard(report)}</div>`;
 if(issues.length){
  html+=`<div class="v4-card"><div class="v4-cardhead"><h2>待处理问题 <small>${issues.length} 条 · P0/P1 会阻止进入运营</small></h2></div><div class="v4-issues">${issues.map(i=>v4IssueCard(p,i)).join('')}</div><p class="v4-mini">AI 自动检查只能发现结构和文件层的问题。保留、付费等真实指标需要上线后才有数据。</p></div>`;
 }else if(report){
  html+=`<div class="v4-card soft"><h2>机器检查没有发现问题</h2><p class="v4-mini">接下来只看真人试玩。失败不是失败：把卡住的地方写一句，回研发改完再测。</p></div>`;
 }else{
  html+=`<div class="v4-stage-empty">先点「开始 AI 检查」，再点「我来试玩」。两项都完成，才允许进入运营。</div>`;
 }
 if(isCurrent){
  const ready=!!report&&!bad.length&&p.manualTest==='通过';
  const hint=!report?'先运行 AI 检查。':bad.length?'先处理 P0/P1 问题。':p.manualTest!=='通过'?'完成 60 秒真人试玩并确认通过。':'测试通过，可以生成上架包。';
  html+=v4GateBlock(p,'过关：进入运营',hint,'测试通过，进入运营',`v4AdvanceToOps('${p.id}')`,ready,hint);
 }else{
  html+=`<div class="v4-gate"><div><b>测试已通过</b><small>当前项目已在「${esc(p.stage)}」阶段。</small></div><div class="v4-actions"><span class="v4-pill ok">已通过</span></div></div>`;
 }
 return html;
}
function v4PubList(p){
 const pubs=list('发布记录').filter(r=>r.projectId===p.id&&!r.sample).sort((a,b)=>(b.ts||0)-(a.ts||0));
 if(!pubs.length)return `<div class="v4-stage-empty">还没有真实上架记录。点「打开上架向导」后，最终提交仍要你登录平台完成。</div>`;
 return `<div class="v4-artifacts">${pubs.map(r=>`<article class="v4-artifact"><div class="v4-art-head"><div><b>${esc(r.platform||'平台')} · ${esc(r.title||'')}</b> <span class="v4-pill ${r.status==='已上线'?'ok':r.status==='需修改'?'red':r.status==='审核中'?'blue':'gold'}">${esc(r.status||'待提交')}</span></div><div class="v4-art-actions">${r.url?`<a class="v4-btn" href="${esc(r.url)}" target="_blank" rel="noopener">查看线上 ↗</a>`:''}<button class="v4-btn" onclick="v4OpenPublish('${p.id}')">更新状态</button></div></div><pre class="v4-pre">${esc('日期：'+(r.d||'')+'\n发布包：'+(r.pkg||'未记录')+'\n状态：'+(r.status||'待提交')+'\n备注：'+(r.notes||''))}</pre></article>`).join('')}</div>`;
}
function v4StageOps(p){
 const work=v4WorkOf(p),launch=v4FindArtifact(p,'运营','上架包',true),content=v4FindArtifact(p,'运营','上线内容包',true);
 const pubs=list('发布记录').filter(r=>r.projectId===p.id&&!r.sample).sort((a,b)=>(b.ts||0)-(a.ts||0));
 const online=pubs.some(r=>r.status==='已上线');
 let html='';
 if(p.stage==='停更')html+=`<div class="v4-card soft"><div class="v4-cardhead"><h2>项目已归档</h2><button class="v4-btn" onclick="v4ReopenProject('${p.id}')">重新启用</button></div><p>所有版本、文案和发布记录都保留在项目里。重新启用会回到运营阶段。</p></div>`;
 html+=`<div class="v4-card"><div class="v4-cardhead"><h2>上架与发布 <small>${esc(p.platform||'先做出来玩')}</small></h2><div class="v4-actions">${launch?`<button class="v4-btn" onclick="v4GenerateLaunchPack(byId('${p.id}'))">重新生成上架包</button>`:`<button class="v4-btn pri" onclick="v4GenerateLaunchPack(byId('${p.id}'))">AI 生成上架包</button>`}<button class="v4-btn" onclick="v4OpenPublish('${p.id}')">打开发布上架页</button></div></div><p>工作台负责把包和清单备齐；登录平台、上传包、最终提交由你完成。</p>${work?`<div class="v4-preview"><div class="v4-preview-ico">${(v4TplOf(p)||{}).emoji||'🎮'}</div><div><b>${esc(work.title)}</b><small>${esc(work.themeName||'')} · ${esc(work.modeName||'')} · 可下载单文件 HTML</small></div><div class="v4-actions"><button class="v4-btn" onclick="gdDownloadWork('${work.id}')">下载 HTML</button><button class="v4-btn" onclick="gdPlayWork('${work.id}')">试玩</button></div></div>`:'<div class="v4-stage-empty">还没有可玩版本，先回研发。</div>'}</div>`;
 if(launch)html+=`<div class="v4-artifacts">${v4ArtifactCard(launch)}</div>`;
 html+=`<div class="v4-card"><div class="v4-cardhead"><h2>真实上架记录</h2><button class="v4-btn" onclick="v4OpenPublish('${p.id}')">打开上架向导</button></div>${v4PubList(p)}</div>`;
 html+=`<div class="v4-card"><div class="v4-cardhead"><h2>上线内容 <small>短视频 / 社区 / 活动 / 版本更新</small></h2><div class="v4-actions">${content?`<button class="v4-btn" onclick="v4GenerateOpsContent(byId('${p.id}'))">重新生成</button>`:`<button class="v4-btn pri" onclick="v4GenerateOpsContent(byId('${p.id}'))">AI 生成上线内容包</button>`}<button class="v4-btn" onclick="v4OpenData('${p.id}')">打开数据与收益</button></div></div><p>内容包会给你 3 条短视频脚本、3 条社区文案、首周活动文案、版本更新剧情和 3 个 IP 衍生方向；不会自动发布。</p>${content?v4ArtifactCard(content):'<div class="v4-stage-empty">还没有上线内容包。</div>'}</div>`;
 html+=`<div class="v4-card soft"><div class="v4-cardhead"><h2>下一版</h2><span class="v4-pill">${esc(p.version)}</span></div><p>${online?'已有一条真实上线记录。下一版只改测试和真实数据里最值得的一件事。':'先有一条真实上线记录，再开下一版，避免在没验证前堆功能。'}</p><div class="v4-actions"><button class="v4-btn pri" onclick="v4NextVersionDialog('${p.id}')" ${online?'':'disabled'}>开始下一版</button><button class="v4-btn warn" onclick="v4ArchiveProject('${p.id}')">停更并归档</button></div>${online?'':'<p class="v4-mini">如果平台还没过审，先在左侧「发布上架」把状态更新为「已上线」，这里就会解锁。</p>'}</div>`;
 return html;
}

/* ---------- 接入原有渲染，旧页面套新外壳 ---------- */
function v4RenderLegacy(){
 if(typeof v4LegacyRender==='function')v4LegacyRender();
 v4LegacyEnhance();
}
(function v4Install(){
 v4LegacyRender=gdRender;
 window.gdRender=function(){
  v4EnsureMigrated();v4EnsureCategoryData();v4EnsureConceptMigration();
  if(studioView==='home')return v4RenderHome();
  if(studioView==='project')return v4RenderProject();
  if(studioView==='jobs')return v4RenderJobs();
  v4RenderLegacy();
 };
})();

/* ---------- 灵感库直接进换皮：自动建一个新项目，避免产生无主作品 ---------- */
function v4CreateProjectFromPreset(){
 const tpl=GD_TEMPLATES.find(t=>t.id===+gdSel.template)||GD_TEMPLATES[0];
 const th=gdFindTheme(gdSel.theme)||GD_THEMES[0];
 if(!tpl||!th)return null;
 const title=(gdSel.title||gdSuggestTitle(tpl,th,0)||th.titles[0]||'我的新游戏').slice(0,18);
 const p={id:uid(),t:'游戏项目',title,sample:false,categoryId:(v4CategoryByTemplate(tpl.id)||{}).id||'',platform:'先做出来玩',scale:'可上线的小版本',stage:'立项',gate:'review',version:'v0.1',approvedConceptKey:'',startMode:'玩法+题材',startNote:'从'+tpl.name+' × '+th.name+'进入',templateId:+tpl.id,themeId:th.id,themeName:th.name,modeName:tpl.name,workId:'',dirSeed:0,d:date(),ts:Date.now()};
 db.unshift(p);v4SetActiveProject(p.id);
 v4GeneratePlan(p);
 gdSel.workId=null;gdSel.title=title;save();
 return p;
}
/* ---------- 把旧引擎的动作接回项目 ---------- */
(function v4WrapOldActions(){
 const oldGenerate=gdGenerate;
 window.gdGenerate=function(){
  oldGenerate();
  const pid=v4ToolProjectId;if(!pid)return;
  const p=byId(pid),w=gdSel.workId?byId(gdSel.workId):null;
  if(!p||!w)return;
  w.projectId=p.id;p.workId=w.id;
  p.templateId=w.templateId;p.themeId=w.themeId;p.modeName=w.modeName;p.themeName=w.themeName;p.title=w.title;p.ts=Date.now();
  const ncat=v4CategoryByTemplate(w.templateId);if(ncat)p.categoryId=ncat.id;
  if(p.stage==='研发')p.gate='work';
  v4LogJob(p,'研发','AI 程序','生成可玩版','把《'+p.title+'》的玩法和题材配置交给换皮引擎，生成可离线打开的单文件 HTML5 版本。',w.id,'换皮引擎','0（本地模板）');
  save();
 };
 const oldPublish=gdStartPublish;
 window.gdStartPublish=function(){
  oldPublish();
  const w=byId(gdPubWork),p=w&&w.projectId?byId(w.projectId):(v4ToolProjectId?byId(v4ToolProjectId):null);
  if(!w||!p)return;
  const rec=list('发布记录').find(r=>r.workId===w.id&&r.platform===gdPubPlat);
  if(rec&&!rec.projectId)rec.projectId=p.id;
  if(!p.platform||p.platform==='先做出来玩')p.platform=gdPubPlat;
  save();
 };
 const oldSetStatus=gdSetPubStatus;
 window.gdSetPubStatus=function(id,status){
  oldSetStatus(id,status);
  const rec=byId(id),p=rec&&rec.projectId?byId(rec.projectId):null;
  if(!rec||!p)return;
  if(status==='审核中'||status==='已上线'){
   p.stage='运营';p.gate='ops';p.ts=Date.now();p.platform=rec.platform||p.platform;
   if(status==='已上线')p.onlineAt=date();
   save();
  }
 };
 const oldArtOrder=gdArtOrder;
 window.gdArtOrder=function(workId,key){
  oldArtOrder(workId,key);
  const w=byId(workId),p=w&&w.projectId?byId(w.projectId):(v4ToolProjectId?byId(v4ToolProjectId):null);
  if(!w||!p)return;
  const order=list('美术委托').find(r=>r.workId===w.id&&r.asset===key&&r.status==='待生成');
  if(order&&!order.projectId){order.projectId=p.id;save()}
 };
 const oldSetTemplate=gdSetTemplate,oldSetTheme=gdSetTheme;
 window.gdSetTemplate=function(i){if(v4LockedReskinNow()){notify('玩法和题材已在立项锁定；请回项目点「回立项修改」');return}oldSetTemplate(i)};
 window.gdSetTheme=function(id){if(v4LockedReskinNow()){notify('题材已在立项锁定；请回项目点「回立项修改」');return}oldSetTheme(id)};
 const oldStudioGo=studioGo;
 window.studioGo=function(v){
  if(v==='reskin'&&!v4ToolProjectId){
   const p=v4CreateProjectFromPreset();
   if(p){v4ToolProjectId='';v4ProjectTab='立项';v4OpenProject(p.id,'立项');setTimeout(()=>notify('已按灵感新建项目，先确认立项包'),160);return;}
  }
  oldStudioGo(v);
 };
 const oldOpenId=openId;
 window.openId=function(id){
  const r=byId(id);
  if(r&&r.t==='游戏项目')return v4OpenProject(r.id);
  if(r&&r.projectId&&['阶段成果','AI工单','项目圣经','测试问题'].includes(r.t)){
   v4OpenProject(r.projectId,r.stage||null);return;
  }
  oldOpenId(id);
 };
})();

/* ---------- 启动 ---------- */
v4EnsureMigrated();v4EnsureCategoryData();v4EnsureConceptMigration();
studioView='home';
v4ProjectTab='';
gdRender();
