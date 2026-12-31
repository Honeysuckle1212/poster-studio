/* ================= 海报：模型 / 预置类型 ================= */
function defaultPoster(){
 return {spec:'v',theme:'deep',type:'system',
  blocks:[{k:'hero'},{k:'list'},{k:'info'}],
  eyebrow:'新时代质量管理体系 / 信息档案部',
  big:'NQMS',sub:'落地项目进展',sub2:'可视化看板 · 上线试运行',
  img:'',capL:'NQMS 可视化看板 / 界面预览',capR:'DASHBOARD PREVIEW',
  idxL:'核心能力 / CORE CAPABILITY',idxR:'三类能力 · 一个入口',
  items:[{t:'问题闭环',d:'问题清单—优化方案—工作事项—反馈单，全链路闭环'},
         {t:'端到端可视',d:'端到端流程、断点问题、工作事项一屏可视'},
         {t:'统一管理',d:'进度查询 · 统一管理 · 高效利用'}],
  info:[{k:'TRIAL',v:'2026 年 10 月 22 日'},
        {k:'SCOPE',v:'所领导、所长助理、信息化总工程师、总质量师、机关各部门'},
        {k:'ACCESS',v:'所门户 - 所领导门户 / 个人门户 / 设计师门户 - 数据可视化平台 - 数字化例会汇报 - NQMS 体系落地推进情况'}],
  foot:[{k:'发布',v:'信息档案部'},{k:'咨询',v:'陈颖（8377）'},{k:'日期',v:'2026.10.22'}]};
}
function blankPoster(){
 var p=defaultPoster();
 return {spec:p.spec,theme:p.theme,type:'system',blocks:[{k:'hero'},{k:'list'},{k:'info'}],
  eyebrow:'',big:'',sub:'',sub2:'',img:'',capL:'',capR:'',
  idxL:'核心能力 / CORE CAPABILITY',idxR:'',items:[{t:'',d:''}],info:[{k:'',v:''}],foot:[{k:'',v:''}]};
}
/* ================= 海报：积木模型与通知类型 ================= */
var PBLOCK_NAME={hero:'图版',list:'要点列表',table:'表格',para:'正文段落',alert:'提示框',sign:'落款',info:'信息条'};
var PBLOCK_ORDER=['hero','list','table','para','alert','sign','info'];
function pTrim(s){return String(s==null?'':s).replace(/^\s+|\s+$/g,'');}
function pDeep(o){return JSON.parse(JSON.stringify(o));}
function pSplitCells(r){
 if(Object.prototype.toString.call(r)==='[object Array]'){var a=[],i;for(i=0;i<r.length;i++)a.push(pTrim(r[i]));return a;}
 return String(r==null?'':r).split('|');
}
function pNormTable(b){
 var i;
 if(b.hd==null)b.hd='';
 if(typeof b.head==='undefined')b.head='';
 if(!b.rows)b.rows=[];
 for(i=0;i<b.rows.length;i++)b.rows[i]=pSplitCells(b.rows[i]);
 return b;
}
function pNorm(p){
 if(!p)return p;
 /* 方案 JSON 携带的自定义配色种子：导入时自动注册（本机没有该配色也能正常渲染） */
 if(p.customSeed&&p.customSeed.id)registerUserTheme(p.customSeed);
 if(!p.items)p.items=[];
 if(!p.info)p.info=[];
 if(!p.foot)p.foot=[];
 if(!p.type)p.type='system';
 if(!p.style)p.style='tech';
 var i,b,out=[];
 if(!p.blocks||!p.blocks.length){
  out.push({k:'hero'});
  if(p.items.length)out.push({k:'list'});
  if(p.info.length)out.push({k:'info'});
  p.blocks=out;out=[];
 }
 for(i=0;i<p.blocks.length;i++){
  b=p.blocks[i];
  if(!b||!PBLOCK_NAME[b.k])continue;
  /* 栅格宽度：整行 100 / 半宽 50 / 三分之一 33（默认整行） */
  b.w=(b.w===50)?50:((b.w===33)?33:100);
  if(b.k==='table')pNormTable(b);
  if(b.k==='list'){
   if(typeof b.plain==='undefined')b.plain=false;
   if(typeof b.noStyle==='undefined')b.noStyle=b.plain?'none':'num';
  }
  out.push(b);
 }
 if(!out.length)out=[{k:'hero'}];
 p.blocks=out;
 /* 旧版把图注 / 区标题存在海报级字段（p.capL / p.idxL）：迁移到积木级后清空，
    避免“把积木字段清空后又被全局默认值回填”。积木已填过的值不覆盖。 */
 if(p.capL||p.capR){
  for(i=0;i<p.blocks.length;i++){
   b=p.blocks[i];
   if(b&&b.k==='hero'){
    if(typeof b.capL==='undefined')b.capL=p.capL||'';
    if(typeof b.capR==='undefined')b.capR=p.capR||'';
   }
  }
  p.capL='';p.capR='';
 }
 if(p.idxL||p.idxR){
  for(i=0;i<p.blocks.length;i++){
   b=p.blocks[i];
   if(b&&b.k==='list'){
    if(typeof b.hdL==='undefined')b.hdL=p.idxL||'';
    if(typeof b.hdR==='undefined')b.hdR=p.idxR||'';
   }
  }
  p.idxL='';p.idxR='';
 }
 /* 旧版只有一张全局图版图（p.img）：迁移成每个图版积木各自的 src，
    这样多个图版可以独立上传/清除；迁移后清空 p.img 避免清除后被回填 */
 if(p.img){
  for(i=0;i<p.blocks.length;i++){
   b=p.blocks[i];
   if(b&&b.k==='hero'&&!b.src)b.src=p.img;
  }
  p.img='';
 }
 return p;
}
var PFOOT_DEFAULT=[{k:'发布',v:'信息档案部'},{k:'咨询',v:'综合办 王磊（8123）'},{k:'日期',v:'2026.11.09'}];
var PTYPES=[
{id:'system',name:'系统发布',use:'系统 / 平台上线'},
{id:'security',name:'保密宣贯',use:'保密自查与提醒',
 eyebrow:'保密工作 / 信息档案部',big:'保密',sub:'宣贯与自查',sub2:'人人有责 · 严守底线',
 capL:'',capR:'',idxL:'',idxR:'',items:[],info:[],
 blocks:[{k:'alert',hd:'保密红线',text:'严禁在非涉密网络、非涉密设备上存储、处理、传输涉密信息。'},
         {k:'list',plain:false,hdL:'四类要求 / REQUIREMENTS',hdR:'全员知悉 · 逐项自查'},
         {k:'info'}],
 itemsD:[{t:'涉密载体',d:'登记、传递、存放、销毁全过程受控'},
         {t:'涉密会议',d:'手机存放屏蔽柜，禁止录音录像'},
         {t:'对外交流',d:'未经审批不得对外提供任何资料'},
         {t:'日常自查',d:'每月自查一次，问题即时上报'}],
 infoD:[{k:'RANGE',v:'全所涉密岗位人员'},{k:'DEADLINE',v:'2026 年 11 月 30 日前完成自查'},{k:'CONTACT',v:'保密办 赵敏（8266）'}]},
{id:'duty',name:'值班安排',use:'值班表 / 排班',
 eyebrow:'',big:'值班',sub:'安排表',sub2:'2026 年 11 月 · 第三周',
 capL:'',capR:'',idxL:'',idxR:'',items:[],info:[],
 blocks:[{k:'table',hd:'值班安排 / DUTY SCHEDULE',head:'日期 | 值班人 | 联系电话',
          rows:[['11-10 周一','张伟','8301'],['11-11 周二','李静','8302'],['11-12 周三','王磊','8303'],['11-13 周四','赵敏','8304'],['11-14 周五','陈颖','8305']]},
         {k:'info'}],
 infoD:[{k:'PLACE',v:'机关办公楼 305 值班室'},{k:'RULE',v:'值班期间保持通讯畅通，交接班须签字确认'},{k:'CONTACT',v:'综合办 王磊（8123）'}]},
{id:'party',name:'党政通知',use:'党务 / 学习部署',
 eyebrow:'党政办公室',big:'通知',sub:'专题学习安排',sub2:'各党支部 · 11 月 20 日前报送',
 capL:'',capR:'',idxL:'',idxR:'',info:[],
 blocks:[{k:'para',hd:'各党支部：',text:'为深入学习贯彻有关精神，经研究决定开展专题学习。现将学习内容、研讨要求和材料报送事项通知如下，请结合实际认真落实。'},
         {k:'list',plain:false,hdL:'工作安排 / ARRANGEMENT',hdR:'11 月 10 日 — 11 月 20 日'},
         {k:'sign',org:'中共××研究所委员会',date:'2026 年 11 月 9 日'}],
 itemsD:[{t:'集中学习',d:'11 月 12 日前完成一次集中学习'},
         {t:'交流研讨',d:'围绕主题开展研讨并形成记录'},
         {t:'材料报送',d:'11 月 20 日前报送学习总结'}]},
{id:'award',name:'喜报表彰',use:'表彰 / 喜报',
 eyebrow:'',big:'喜报',sub:'年度表彰通报',sub2:'2026 年度 · 先进集体与个人',
 capL:'',capR:'',idxL:'',idxR:'',info:[],
 blocks:[{k:'list',plain:true,hdL:'表彰名单 / HONOR ROLL',hdR:'共 12 个集体 · 26 名个人'},
         {k:'para',hd:'表彰决定',text:'经研究决定，对上述集体和个人予以通报表彰。希望受表彰的集体和个人珍惜荣誉、再接再厉，全体员工以先进为榜样，立足岗位、担当作为。'},
         {k:'sign',org:'××研究所',date:'2026 年 11 月 9 日'}],
 itemsD:[{t:'先进集体',d:'办公室、科研生产部、质检部'},{t:'先进个人',d:'王磊、李静、赵敏、陈颖'}]},
{id:'daily',name:'日常事务',use:'临时通知 / 调整',
 eyebrow:'',big:'通知',sub:'会议室临时调整',sub2:'请相互转告',
 capL:'',capR:'',idxL:'',idxR:'',items:[],
 blocks:[{k:'list',plain:false,hdL:'调整事项 / NOTICE',hdR:'即时生效'},{k:'info'}],
 itemsD:[{t:'调整时间',d:'11 月 10 日 14:00 起'},{t:'调整地点',d:'由 305 会议室改为 201 会议室'},{t:'注意事项',d:'请提前 10 分钟入场并保持安静'}],
 infoD:[{k:'WHEN',v:'11 月 10 日 14:00'},{k:'WHERE',v:'201 会议室'},{k:'WHO',v:'综合办 王磊（8123）'}]},
{id:'train',name:'培训会议',use:'培训 / 会议安排',
 eyebrow:'人力资源部 / 培训中心',big:'培训',sub:'专题培训安排',sub2:'2026 年 11 月 · 第 3 期',
 capL:'',capR:'',idxL:'',idxR:'',info:[],
 blocks:[{k:'para',hd:'各部门：',text:'为提升业务能力、规范系统操作，经研究决定开展本期专题培训。现将培训时间、地点及参训要求通知如下，请相关人员准时参加。'},
         {k:'list',plain:false,hdL:'培训安排 / TRAINING',hdR:'11 月 18 日 — 11 月 20 日'},
         {k:'info'}],
 itemsD:[{t:'课程内容',d:'制度宣贯、系统实操与典型案例复盘'},
         {t:'参训对象',d:'各部门业务骨干及新入职员工'},
         {t:'考核方式',d:'培训结束后统一在线测试'}],
 infoD:[{k:'TIME',v:'11 月 18 日 09:00 — 17:00'},{k:'PLACE',v:'综合楼 302 培训教室'},{k:'CONTACT',v:'培训中心 李静（8302）'}]},
{id:'policy',name:'制度发布',use:'制度 / 规范发布',
 eyebrow:'制度建设 / 综合管理部',big:'制度',sub:'管理办法发布',sub2:'自 2026 年 11 月 15 日起施行',
 capL:'',capR:'',idxL:'',idxR:'',info:[],
 blocks:[{k:'para',hd:'各部门：',text:'《××管理办法（试行）》已经所务会审议通过，现予印发，请认真组织学习并遵照执行。执行中遇到的问题，请及时反馈至综合管理部。'},
         {k:'list',plain:false,hdL:'主要内容 / HIGHLIGHTS',hdR:'共 5 章 28 条'},
         {k:'sign',org:'××研究所',date:'2026 年 11 月 9 日'}],
 itemsD:[{t:'适用范围',d:'全所各部门及相关业务岗位'},
         {t:'关键要求',d:'流程审批留痕，台账按月归档'},
         {t:'过渡安排',d:'发布前已启动事项按原规定办结'}]},
{id:'staff',name:'人事公示',use:'人事 / 任免公示',
 eyebrow:'人力资源部',big:'公示',sub:'干部任免公示',sub2:'公示期：11 月 10 日 — 11 月 16 日',
 capL:'',capR:'',idxL:'',idxR:'',info:[],
 blocks:[{k:'para',hd:'根据有关规定，现对下列拟任人选进行公示：',text:'公示期间，如对拟任人选有异议，可通过来电、来信、来访等方式向人力资源部反映。反映情况要实事求是，提倡实名反映。'},
         {k:'table',hd:'拟任人选 / NOMINEES',head:'姓名 | 拟任职务',
          rows:[['张伟','科研生产部副部长'],['李静','质量部副部长'],['王磊','信息档案部副主任']]},
         {k:'info'}],
 infoD:[{k:'PERIOD',v:'11 月 10 日 — 11 月 16 日'},{k:'PLACE',v:'机关办公楼 210 室'},{k:'CONTACT',v:'人力资源部 赵敏（8266）'}]},
{id:'emergency',name:'应急安全',use:'应急 / 安全检查提醒',
 eyebrow:'安全生产委员会',big:'应急',sub:'安全检查与应急提醒',sub2:'警钟长鸣 · 防患未然',
 capL:'',capR:'',idxL:'',idxR:'',items:[],
 blocks:[{k:'alert',hd:'应急处置要点',text:'发现险情立即报告并启动预案：先断电断气、再疏散人员、后处置险情，严禁盲目施救。'},
         {k:'list',plain:false,hdL:'重点排查 / CHECKLIST',hdR:'11 月 20 日前完成'},
         {k:'info'}],
 itemsD:[{t:'用电安全',d:'禁止私拉乱接，离开工位切断电源'},
         {t:'消防通道',d:'通道保持畅通，灭火器压力正常且在有效期内'},
         {t:'危化品',d:'专人专柜存放，领用登记可追溯'},
         {t:'应急演练',d:'本月组织一次疏散演练并留存记录'}],
 infoD:[{k:'REPORT',v:'所应急值班电话 8119'},{k:'DEADLINE',v:'11 月 20 日前完成自查并报送'},{k:'CONTACT',v:'安全环保部 陈颖（8377）'}]},
{id:'knowledge',name:'图文科普',use:'知识科普 / 学习宣传',
 style:'editorial',
 eyebrow:'科普 | 网络安全',big:'科普',sub:'这 5 个习惯，保护你的信息安全',sub2:'第 12 期 · 信息档案部',
 capL:'',capR:'',idxL:'',idxR:'',info:[],
 blocks:[{k:'hero',capL:'',capR:''},
         {k:'para',hd:'',text:'每天上网，你可能忽略了一些不起眼的小动作：随手连一个免费 Wi-Fi、点开一条“内部通知”链接、把同一个密码用在所有账号上。风险往往就藏在这些细节里。'},
         {k:'list',plain:false,noStyle:'dot',hdL:'划重点 / KEY POINTS',hdR:'5 条习惯 · 今天就能做到'},
         {k:'alert',hd:'一句话记住',text:'不明链接不点、陌生二维码不扫、公共 Wi-Fi 不登录账号；重要账号开启双重验证，系统和软件及时更新。'},
         {k:'sign',org:'来源：信息档案部　编辑：××　审核：××',date:'2026 年 11 月 14 日'}],
 itemsD:[{t:'密码要“分家”',d:'工作、邮箱、支付各用不同密码，重要账号开启双重验证'},
         {t:'链接先看清',d:'不点陌生短信、群聊里的“通知”链接，先核实再操作'},
         {t:'Wi-Fi 不乱连',d:'公共网络不登录办公和支付账号，必要时用手机热点'},
         {t:'二维码不盲扫',d:'来路不明的二维码、招聘兼职码一律不扫'},
         {t:'更新别拖延',d:'系统和常用软件及时打补丁，关闭不必要的权限'}]},
{id:'activity',name:'活动报名',use:'文体活动 / 报名通知',
 eyebrow:'工会 / 团委',big:'活动',sub:'秋季健步走活动报名',sub2:'即日起至 11 月 20 日',
 capL:'',capR:'',idxL:'',idxR:'',info:[],
 blocks:[{k:'hero',capL:'',capR:''},
         {k:'list',plain:false,hdL:'活动安排 / ACTIVITY',hdR:'11 月 23 日（周六）'},
         {k:'info'}],
 itemsD:[{t:'活动时间',d:'11 月 23 日 08:30 集合，09:00 出发'},
         {t:'活动路线',d:'所区南门 — 滨河绿道 — 城市公园（全程约 6 公里）'},
         {t:'参加对象',d:'全所在职职工及家属，名额 120 人'},
         {t:'报名方式',d:'各部门汇总后报工会，额满即止'}],
 infoD:[{k:'SIGNUP',v:'11 月 20 日 17:00 前报本部门工会小组'},{k:'MEET',v:'所区南门广场集合签到'},{k:'CONTACT',v:'工会 王磊（8123）'}]}
];
function pTypeName(id){for(var i=0;i<PTYPES.length;i++)if(PTYPES[i].id===id)return PTYPES[i].name;return PTYPES[0].name;}
function pTypeData(id){
 var t=null,i;
 for(i=0;i<PTYPES.length;i++)if(PTYPES[i].id===id)t=PTYPES[i];
 if(!t)t=PTYPES[0];
 if(t.id==='system')return pDeep(defaultPoster());
 var d=pDeep(t),p={};
 p.type=t.id;p.eyebrow=t.eyebrow||'';p.big=t.big||'';p.sub=t.sub||'';p.sub2=t.sub2||'';
 if(t.id!=='system'&&t.style)p.style=t.style; /* 类型推荐版式（如图文科普用杂志编辑风）；其余类型保持当前版式 */
 p.capL=t.capL||'';p.capR=t.capR||'';p.idxL=t.idxL||'';p.idxR=t.idxR||'';
 p.items=t.itemsD||[];p.info=t.infoD||[];p.blocks=t.blocks||[];
 p.foot=pDeep(PFOOT_DEFAULT);
 return p;
}
function applyPosterType(id,silent){
 var p=doc.poster||(doc.poster=defaultPoster());
 if(!silent&&!window.confirm('套用「'+pTypeName(id)+'」预设将替换当前标题、文案与内容积木（保留配色、规格与截图）。继续？'))return false;
 var d=pTypeData(id);
 p.type=d.type||id;
 if(d.style)p.style=d.style; /* 类型自带推荐版式时套用；其余类型保持当前版式 */
 p.eyebrow=d.eyebrow||'';p.big=d.big||'';p.sub=d.sub||'';p.sub2=d.sub2||'';
 p.capL=d.capL||'';p.capR=d.capR||'';p.idxL=d.idxL||'';p.idxR=d.idxR||'';
 p.items=d.items||[];p.info=d.info||[];p.foot=d.foot||[];p.blocks=d.blocks||[];
 pNorm(p);
 buildPosterPanel();renderAndSave();
 setStatus('已套用通知类型：'+pTypeName(id)+'（配色 / 规格 / 截图保持不变'+(d.style?'，版式按类型推荐':'')+'）。');
 return true;
}

/* ================= 海报：规格 / 布局 / 绘制 ================= */
/* ================= 精修海报：规格 ================= */
var PSPEC={
 v:{w:1080,h:1620,padT:60,padX:52,eyebrow:13,eyebrowLS:4,dot:9,dotMR:11,
  big:220,bigLS:1,bigMT:24,ruleW:110,ruleMT:16,sub:58,subLS:8,subMT:16,sub2:21,sub2LS:3,sub2MT:10,
  heroW:800,heroMT:16,heroTY:-8,stageMT:32,beamMT:30,panelPad:14,
  cap:11,capMT:18,capHd:10,capHdPB:9,
  idxPT:15,idxPB:16,idxNo:52,idxNoW:84,idxNoMR:22,idxNoPR:16,idxH3:26,idxH3MB:7,idxP:14,idxPLH:1.55,liDot:9,liDotMR:14,
  info:14,infoLH:1.55,infoPT:15,infoPB:16,infoKW:74,infoK:10,
  footH:72,footK:9,footKMB:6,footV:14,
  gridSize:84,minGap:20,cardPad:18,ring:{cx:-70,cy:300,r:260},glow:{cx:430,cy:970,r:350}},
 e:{w:1000,h:2500,padT:92,padX:60,eyebrow:16,eyebrowLS:5,dot:11,dotMR:15,
  big:256,bigLS:2,bigMT:34,ruleW:150,ruleMT:24,sub:84,subLS:10,subMT:26,sub2:29,sub2LS:3,sub2MT:16,
  heroW:846,heroMT:0,heroTY:0,stageMT:0,beamMT:24,panelPad:14,
  cap:14,capMT:24,capHd:13,capHdPB:14,
  idxPT:26,idxPB:28,idxNo:82,idxNoW:126,idxNoMR:30,idxNoPR:24,idxH3:38,idxH3MB:12,idxP:19,idxPLH:1.62,liDot:11,liDotMR:17,
  info:19,infoLH:1.58,infoPT:26,infoPB:28,infoKW:104,infoK:14,
  footH:100,footK:11,footKMB:9,footV:19,
  gridSize:96,minGap:34,cardPad:24,ring:{cx:-60,cy:380,r:320},glow:{cx:560,cy:1500,r:500}}
};
function pSpec(p){return PSPEC[(p&&p.spec==='e')?'e':'v'];}
/* 版式风格（与配色/装饰解耦）：tech 科技风（默认）/ gala 璀璨渐变 / editorial 杂志编辑 /
   card 简报卡片 / official 公文红头 / bold 冲击大字 / ink 国风雅致 / frame 线框工程 /
   pop 活泼拼贴 / soft 柔光渐变，共 10 种 */
var PSTYLES={tech:1,gala:1,editorial:1,card:1,official:1,bold:1,ink:1,frame:1,pop:1,soft:1};
function pStyle(p){var st=p&&p.style;return PSTYLES[st]?st:'tech';}
/* 「卡化」版式：积木套卡片底（card 圆角卡 / frame 直角线框 / soft 大圆角柔影）。
   pk 为内边距缩放系数；预览与导出端 padding、内容宽、高度计算必须一致 */
var PCARD={card:{r:16,pk:1},frame:{r:0,pk:0.78},soft:{r:20,pk:1}};
function pCardOf(p){return PCARD[pStyle(p)]||null;}
/* 每个图版积木的自然图版高度（按各自图片比例；无图按 0.575 占位） */
function pHeroNats(p,s){
 var out=[],i,b,hw,img;
 for(i=0;i<(p.blocks||[]).length;i++){
  b=p.blocks[i];
  if(!b||b.k!=='hero')continue;
  hw=s.heroW*((b.hw>0?b.hw:100)/100)-2*s.panelPad;
  img=getImg(b.src||p.img||'');
  out.push(Math.round(hw*(img&&img.naturalWidth>0?img.naturalHeight/img.naturalWidth:0.575)));
 }
 return out;
}
function pHeroHasImg(p){
 var i,b,img;
 for(i=0;i<(p.blocks||[]).length;i++){
  b=p.blocks[i];
  if(!b||b.k!=='hero')continue;
  img=getImg(b.src||p.img||'');
  if(img&&img.naturalWidth>0)return true;
 }
 return false;
}
/* 汉字编号（ink 国风用）：一、二…十二… */
function pCnNum(i){var N=['一','二','三','四','五','六','七','八','九','十'];
 if(i<10)return N[i];
 if(i<20)return '十'+N[i-10];
 return String(i+1);}
/* 大写汉字编号（ink 国风用）：壹、贰…拾（笔画多、不与分隔线混淆） */
function pCnTitle(i){var N=['壹','贰','叁','肆','伍','陆','柒','捌','玖','拾'];
 if(i<10)return N[i];
 if(i<20)return '拾'+N[i-10];
 return String(i+1);}
/* 种子伪随机（星点/粒子位置固定，保证预览与导出图一致） */
function pRnd(seed){var s2=seed>>>0;return function(){s2=(s2*1664525+1013904223)>>>0;return s2/4294967296;};}
/* 圆角矩形路径 */
function pRound(c,x,y,w2,h2,r){
 r=Math.min(r,w2/2,h2/2);
 c.beginPath();
 c.moveTo(x+r,y);c.lineTo(x+w2-r,y);c.arcTo(x+w2,y,x+w2,y+r,r);
 c.lineTo(x+w2,y+h2-r);c.arcTo(x+w2,y+h2,x+w2-r,y+h2,r);
 c.lineTo(x+r,y+h2);c.arcTo(x,y+h2,x,y+h2-r,r);
 c.lineTo(x,y+r);c.arcTo(x,y,x+r,y,r);c.closePath();
}
/* 用户覆盖层：p.ovr 中 >0 的字段覆盖规格默认值（0/缺省 = 用默认，双端一致）
   覆盖范围 = 全部文字字号 + 版面微调；大字字号单独用 p.bigSize */
var POVR_KEYS=['idxP','info','footV','padX','minGap',
 'eyebrow','sub','sub2','cap','capHd','idxNo','idxH3','infoK','footK'];
function pOvrApply(s,o){
 if(!o)return s;
 var i,k,bIdxNo=s.idxNo,bIdxNoW=s.idxNoW;
 for(i=0;i<POVR_KEYS.length;i++){k=POVR_KEYS[i];if(o[k]>0)s[k]=o[k];}
 /* 编号字号变化时按比例放宽编号列宽，避免数字压住条目文字（导出端同规则） */
 if(o.idxNo>0&&bIdxNo>0)s.idxNoW=Math.round(bIdxNoW*o.idxNo/bIdxNo);
 return s;
}
function pEffSpec(p){
 var base=pSpec(p),s={},key;
 for(key in base)if(Object.prototype.hasOwnProperty.call(base,key))s[key]=base[key];
 return pOvrApply(s,p&&p.ovr);
}

/* ---- 海报绘制工具 ---- */
function pBase(c,size,weight,fam,lh){
 setF(c,size,weight,fam||F_YH);
 /* Edge 在 textBaseline='top'/'bottom' 时 measureText 的 ascent/descent 会互换，
    首段文字（此时 baseline 尚为 'top'）会被画高约 9px；测量时强制 alphabetic */
 var ob=c.textBaseline;c.textBaseline='alphabetic';
 var m=c.measureText('国');
 c.textBaseline=ob;
 var A=m.fontBoundingBoxAscent||size*0.88,D=m.fontBoundingBoxDescent||size*0.26;
 return (lh-(A+D))/2+A;
}
function pText(c,text,x,y,size,weight,fam,ls,color,align,w,lh,it){
 text=String(text==null?'':text);
 if(!text)return 0;
 fam=fam||F_YH;lh=lh||size*1.35;
 var by=y+pBase(c,size,weight,fam,lh);
 setF(c,size,weight,fam);
 if(it)c.font='italic '+c.font;
 var tw=0,i,ch;
 for(i=0;i<text.length;i++)tw+=c.measureText(text.charAt(i)).width;
 tw+=ls*Math.max(0,text.length-1);
 var sx=x;
 if(align==='center')sx=x+(w-tw)/2;else if(align==='right')sx=x+w-tw;
 c.fillStyle=color;c.textAlign='left';c.textBaseline='alphabetic';
 var cx=sx;
 for(i=0;i<text.length;i++){ch=text.charAt(i);c.fillText(ch,cx,by);cx+=c.measureText(ch).width+ls;}
 return tw;
}
function pWrap(text,maxW,size,weight,fam,ls){ text=String(text==null?'':text);setF(mctx,size,weight,fam||F_YH);
 var lines=[],cur='',cw=0,i,ch,chw;
 for(i=0;i<text.length;i++){
  ch=text.charAt(i);
  if(ch==='\n'){lines.push(cur);cur='';cw=0;continue;}
  chw=mctx.measureText(ch).width+(cur?ls:0);
  if(cur&&cw+chw>maxW){lines.push(cur);cur=ch;cw=mctx.measureText(ch).width;}
  else{cur+=ch;cw+=chw;}
 }
 if(cur||!lines.length)lines.push(cur);
 return lines;
}
/* 测量单行文字宽度（含字距），用于信息条 key 列自适应 */
function pWidth(text,size,weight,fam,ls){
 text=String(text==null?'':text);if(!text)return 0;
 setF(mctx,size,weight,fam||F_YH);
 var w=0,i;
 for(i=0;i<text.length;i++)w+=mctx.measureText(text.charAt(i)).width+(i?ls:0);
 return w;
}
/* 大字有效字号：手动 bigSize 优先；超出版心宽度时自动收缩防截断 */
function pBigFs(p,s,maxW){
 var fs=p.bigSize>0?p.bigSize:s.big;
 if(!p.big)return fs;
 var tw=pWidth(p.big,fs,'900',F_YH,s.bigLS);
 if(tw>maxW)fs=Math.max(56,Math.floor(fs*maxW/tw));
 return fs;
}
/* 副标题按版心宽度换行：字号保持基准值，字多时自然折行（与导出端同一组分行结果） */
function pSubLines(p,s){
 if(!p.sub)return [];
 return pWrap(p.sub,s.w-2*s.padX,s.sub,'800',F_YH,s.subLS);
}
function pLines(c,lines,x,y,size,lh,color){
 setF(c,size,'',F_YH);
 var b=pBase(c,size,'',F_YH,lh);
 c.fillStyle=color;c.textAlign='left';c.textBaseline='alphabetic';
 for(var i=0;i<lines.length;i++)c.fillText(lines[i],x,y+i*lh+b);
}
function pLinRect(c,x,y,w,h,deg,stops){
 var a=deg*Math.PI/180,dx=Math.sin(a),dy=-Math.cos(a);
 var len=Math.abs(w*dx)+Math.abs(h*dy),cx=x+w/2,cy=y+h/2,i;
 var g=c.createLinearGradient(cx-dx*len/2,cy-dy*len/2,cx+dx*len/2,cy+dy*len/2);
 for(i=0;i<stops.length;i++)g.addColorStop(stops[i][0],stops[i][1]);
 return g;
}
function pRadialFill(c,cx,cy,rx,ry,stops,W,H){
 var k=ry/rx,i;
 c.save();c.translate(cx,cy);c.scale(1,k);
 var g=c.createRadialGradient(0,0,0,0,0,rx);
 for(i=0;i<stops.length;i++)g.addColorStop(stops[i][0],stops[i][1]);
 c.fillStyle=g;c.fillRect(-cx,-cy/k,W,H/k);
 c.restore();
}
function pMaskF(y,H){
 var q=y/H;
 if(q<=0.5)return 1-0.55*(q/0.5);
 if(q>=0.84)return 0;
 return 0.45*(1-(q-0.5)/0.34);
}

/* ---- 海报背景：底色（主题） + 装饰包（三轴之一，与配色/版式解耦） ---- */
/* 装饰包解析：用户选择 auto → 用配色自带默认；否则用用户指定 */
function pDecor(p,T){
 var d=(p&&p.decor)||'auto';
 if(d==='auto')d=T.decor||'grid';
 if(d==='none')return 'none';
 return PDRAW[d]?d:'grid';
}
/* 各装饰包：只用当前配色 T.ac/T.ac2/T.grid/T.ring/T.glow，保证「换配色=换装饰颜色」 */
var PDRAW={
 /* 极简无装饰：与模板 decor:'none' 一致，避免预览回退成网格而导出无装饰 */
 none:function(){},
 /* 网格主环（原科技风） */
 grid:function(c,T,L,s){
  var gs=s.gridSize,gc=c.createLinearGradient(0,0,0,L.H),i;
  gc.addColorStop(0,'rgba('+T.grid+','+T.ga+')');
  gc.addColorStop(0.5,'rgba('+T.grid+','+(T.ga*0.45)+')');
  gc.addColorStop(0.84,'rgba('+T.grid+',0)');
  gc.addColorStop(1,'rgba('+T.grid+',0)');
  c.save();c.strokeStyle=gc;c.lineWidth=1;
  for(i=0.5;i<L.W;i+=gs){c.beginPath();c.moveTo(i,0);c.lineTo(i,L.H);c.stroke();}
  c.restore();
  for(i=gs;i<L.H*0.85;i+=gs){
   var f=pMaskF(i,L.H);if(f<=0)break;
   c.fillStyle='rgba('+T.grid+','+(T.ga*f)+')';c.fillRect(0,i,L.W,1);
  }
  /* 环：主环 + 两层宽带 */
  var rg=s.ring,rcx=L.W+rg.cx,rcy=rg.cy;
  c.save();c.lineWidth=48;c.strokeStyle='rgba('+T.ring+','+(T.ringA*0.25)+')';
  c.beginPath();c.arc(rcx,rcy,rg.r+24,0,Math.PI*2);c.stroke();
  c.lineWidth=56;c.strokeStyle='rgba('+T.ring+','+(T.ringA*0.12)+')';
  c.beginPath();c.arc(rcx,rcy,rg.r+76,0,Math.PI*2);c.stroke();
  c.lineWidth=1;c.strokeStyle='rgba('+T.ring+','+T.ringA+')';
  c.beginPath();c.arc(rcx,rcy,rg.r,0,Math.PI*2);c.stroke();
  c.restore();
  /* 光晕 */
  var gl=s.glow;
  pRadialFill(c,gl.cx,gl.cy,gl.r,gl.r,[[0,'rgba('+T.glow+','+T.glowA+')'],[0.52,'rgba('+T.glow+','+(T.glowA*0.3)+')'],[0.72,'rgba('+T.glow+',0)']],L.W,L.H);
 },
 /* 星空光泡（原 gala 背景部分，颜色改读主题；浅色配色光晕减半防发灰） */
 stars:function(c,T,L,s){
  var hm=T.light?0.5:1;
  pRadialFill(c,L.W*0.16,L.H*0.10,L.W*0.42,L.H*0.34,
   [[0,rgba(T.ac,0.20*hm)],[1,rgba(T.ac,0)]],L.W,L.H);
  pRadialFill(c,L.W*0.88,L.H*0.30,L.W*0.46,L.H*0.38,
   [[0,rgba(T.ac2,0.16*hm)],[1,rgba(T.ac2,0)]],L.W,L.H);
  pRadialFill(c,L.W*0.42,L.H*0.92,L.W*0.55,L.H*0.42,
   [[0,'rgba(126,84,255,'+(0.18*hm)+')'],[1,'rgba(126,84,255,0)']],L.W,L.H);
  var rnd=pRnd(20260112),gi,dotc=T.light?'rgba(11,37,64,0.55)':'#ffffff';
  /* hm 已在上方声明（浅色 0.5 / 深色 1） */
  for(gi=0;gi<110;gi++){
   var sx3=rnd()*L.W,sy3=rnd()*L.H,sr3=0.6+rnd()*1.8;
   c.globalAlpha=0.10+rnd()*0.50;
   c.fillStyle=rnd()<0.28?rgba(T.ac,0.95):dotc;
   c.beginPath();c.arc(sx3,sy3,sr3,0,Math.PI*2);c.fill();
  }
  c.globalAlpha=1;
  /* 三颗星芒固定分散在左/右/顶三个区域，大小拉开（避免随机聚成一排） */
  var sparks=[[0,0.20],[1,0.50],[2,0]];
  for(gi=0;gi<3;gi++){
   var bl3=(gi===0?15:gi===1?11:8)+rnd()*9;
   var bx3,by3,side=sparks[gi][0];
   if(side===0){bx3=14+rnd()*44;by3=L.H*sparks[gi][1]+rnd()*L.H*0.28;}
   else if(side===1){bx3=L.W-14-rnd()*44;by3=L.H*sparks[gi][1]+rnd()*L.H*0.28;}
   else{bx3=L.W*(0.24+rnd()*0.50);by3=16+rnd()*38;}
   /* 四角星光（✦形：中心实、四芒渐细），不是等宽十字线 */
   c.save();c.globalAlpha=0.5+rnd()*0.4;c.fillStyle=dotc;
   c.beginPath();
   c.moveTo(bx3,by3-bl3);c.quadraticCurveTo(bx3,by3,bx3+bl3,by3);
   c.quadraticCurveTo(bx3,by3,bx3,by3+bl3);c.quadraticCurveTo(bx3,by3,bx3-bl3,by3);
   c.quadraticCurveTo(bx3,by3,bx3,by3-bl3);c.fill();
   c.beginPath();c.arc(bx3,by3,1.2,0,Math.PI*2);c.fill();c.restore();
  }
  for(gi=0;gi<7;gi++){
   var ox3=rnd()*L.W,oy3=rnd()*L.H,or3=26+rnd()*80;
   c.save();c.globalAlpha=(0.05+rnd()*0.07)*hm; /* hm：浅色配色光泡减淡 */
   c.fillStyle=gi%2?rgba(T.ac,1):rgba(T.ac2,1);
   c.beginPath();c.arc(ox3,oy3,or3,0,Math.PI*2);c.fill();c.restore();
  }
 },
 /* 放射光芒：顶点在画面上方中心，交替光楔（红金/航天气质） */
 rays:function(c,T,L,s){
  pRadialFill(c,L.W*0.5,-L.H*0.06,L.W*0.55,L.H*0.30,
   [[0,rgba(T.ac,0.16)],[1,rgba(T.ac,0)]],L.W,L.H);
  var cx=L.W*0.5,cy=-L.H*0.08,n=28,i;
  c.save();
  for(i=0;i<n;i++){
   if(i%2)continue;
   var a1=Math.PI*(0.08+0.84*i/n),a2=Math.PI*(0.08+0.84*(i+0.5)/n);
   var R=Math.max(L.W,L.H)*1.1;
   c.globalAlpha=i%4===0?0.10:0.06;
   c.fillStyle=i%4===0?rgba(T.ac,1):rgba(T.ac2,1);
   c.beginPath();c.moveTo(cx,cy);
   c.lineTo(cx+Math.cos(a1)*R,cy+Math.sin(a1)*R);
   c.lineTo(cx+Math.cos(a2)*R,cy+Math.sin(a2)*R);
   c.closePath();c.fill();
  }
  c.restore();
  /* 金色粒子（种子随机，双端一致） */
  var rnd=pRnd(77),gi;
  for(gi=0;gi<70;gi++){
   var px2=rnd()*L.W,py2=rnd()*L.H*0.75,pr2=0.6+rnd()*1.6;
   c.globalAlpha=0.12+rnd()*0.45;
   c.fillStyle=rnd()<0.5?rgba(T.ac,1):rgba(T.ac2,1);
   c.beginPath();c.arc(px2,py2,pr2,0,Math.PI*2);c.fill();
  }
  c.globalAlpha=1;
 },
 /* 波普点阵：右上密、左下疏的半调圆点 */
 halftone:function(c,T,L,s){
  var sp=26,row,col,i2;
  for(row=0;row*sp<L.H*0.92;row++){
   for(col=0;col*sp<L.W;col++){
    var qx=col*sp+sp/2,qy=row*sp+sp/2;
    var q=1-((qx/L.W)*0.55+(qy/L.H)*0.75); /* 右上强、左下弱 */
    if(q<=0.06)continue;
    c.globalAlpha=Math.min(0.30,q*0.42);
    c.fillStyle=(row+col)%3===0?rgba(T.ac2,1):rgba(T.ac,1);
    c.beginPath();c.arc(qx,qy,1.4+q*1.4,0,Math.PI*2);c.fill();
   }
  }
  c.globalAlpha=1;
 },
 /* 波浪光带：底部层叠曲线 + 顶部一道光带 */
 waves:function(c,T,L,s){
  var bands=[
   {y:0.86,h:0.16,col:T.ac,a:0.10},{y:0.92,h:0.14,col:T.ac2,a:0.09},
   {y:1.00,h:0.20,col:T.ac,a:0.12}],bi;
  for(bi=0;bi<bands.length;bi++){
   var bd=bands[bi],by4=L.H*bd.y,bh=L.H*bd.h;
   c.save();c.globalAlpha=bd.a;c.fillStyle=rgba(bd.col,1);
   c.beginPath();
   c.moveTo(-20,by4-bh*0.4);
   c.bezierCurveTo(L.W*0.3,by4-bh,L.W*0.7,by4,L.W+20,by4-bh*0.35);
   c.lineTo(L.W+20,L.H+20);c.lineTo(-20,L.H+20);c.closePath();c.fill();
   c.restore();
  }
  /* 顶部光带：填充「曲线以上到画布顶」，不铺到下半屏 */
  var ty=L.H*0.12,th=L.H*0.10;
  c.save();c.globalAlpha=0.06;c.fillStyle=rgba(T.ac2,1);
  c.beginPath();
  c.moveTo(-20,-20);c.lineTo(L.W+20,-20);c.lineTo(L.W+20,ty-th*0.35);
  c.bezierCurveTo(L.W*0.7,ty,L.W*0.3,ty-th,-20,ty-th*0.4);
  c.closePath();c.fill();c.restore();
 }
};
function posterBack(c,T,L,s,p){
 var b=T.bg,i;
 if(b.t==='radial'){pRadialFill(c,L.W*b.cx,L.H*b.cy,L.W*b.rx,L.H*b.ry,b.stops,L.W,L.H);}
 else{c.fillStyle=pLinRect(c,0,0,L.W,L.H,b.deg,b.stops);c.fillRect(0,0,L.W,L.H);}
 if(pStyle(p)==='editorial'){
  /* 杂志编辑风：底色 + 极淡暗角（装饰仍按装饰包叠加） */
  pRadialFill(c,L.W*0.5,L.H*0.42,L.W*0.86,L.H*0.78,
   [[0,'rgba(255,255,255,'+(T.light?0.0:0.03)+')'],[1,'rgba(0,0,0,0)']],L.W,L.H);
 }
 PDRAW[pDecor(p,T)](c,T,L,s,p);
}

/* ---- 海报排版测量（按积木顺序） ---- */
function pItems(p){return (p.items||[]).filter(function(it){return it&&(it.t||it.d);});}
function pRows(p){return (p.info||[]).filter(function(r){return r&&(r.k||r.v);});}
function pHeaderH(p,s){
 var hdH=0,st=pStyle(p);
 /* pop/soft 眉标是胶囊标签，行高高于普通文字行 */
 if(p.eyebrow)hdH+=s.eyebrow*(st==='pop'?1.9:(st==='soft'?1.85:1.35));
 /* 公文红头风：大字居中并按 0.86 版心限宽（与导出端 syncBig 一致） */
 hdH+=s.bigMT+pBigFs(p,s,(s.w-2*s.padX)*(st==='official'?0.86:1))*0.98;
 if(p.sub){
  var sl=pSubLines(p,s);
  hdH+=s.ruleMT+1+s.subMT+sl.length*s.sub*1.33;
 }
 if(p.sub2)hdH+=s.sub2MT+s.sub2*1.33;
 return hdH;
}
function pTblCols(b){
 var cols=String(b.head||'').split('|'),i,j,n=cols.length,r;
 for(i=0;i<(b.rows||[]).length;i++){r=b.rows[i];if(r&&r.length>n)n=r.length;}
 if(n<1)n=1;
 if(!cols.length||(cols.length===1&&!pTrim(cols[0])))cols=[];
 while(cols.length<n)cols.push('');
 for(i=0;i<cols.length;i++)cols[i]=pTrim(cols[i]);
 return cols;
}
function pBlockFixed(b,p,s,cw){
 var g={k:b.k},i,j,ls;
 if(b.k==='hero'){
  /* 图注只用积木级的值：没填写就不显示（不再回退全局默认）；
     要整段隐藏图注可取消「显示图注」勾选（showCap） */
  var capL=b.capL||'';
  var capR=b.capR||'';
  g.hw=(b.hw>0?b.hw:100);g.showCap=b.showCap!==false;
  g.src=b.src||''; /* 每个图版各自的图片（画布按几何对象绘制，必须带过来） */
  g.capL=capL;g.capR=capR;
  g.capH=(g.showCap&&(capL||capR))?s.capMT+s.cap*1.4:0;
  g.lead=s.heroMT+s.stageMT+2*s.panelPad+g.capH;
  g.h=g.lead;g.shotH=0;
  return g;
 }
 if(b.k==='list'){
  g.items=pItems(p);g.itemHs=[];g.plain=!!b.plain;
  g.noStyle=b.noStyle||(b.plain?'none':'num');
  /* 杂志编辑风不用大编号：统一按整宽无编号排版（要序号请选“圆点”） */
  if(pStyle(p)==='editorial'&&g.noStyle==='num')g.noStyle='none';
  /* 区标题同样只用积木级的值：没填写就整段隐藏（文字 + 分隔线） */
  g.hdL=(b.hdL||'');g.hdR=(b.hdR||'');
  var h=0;
  if(g.items.length){
   /* 区标题为空时不留表头高度（与导出端一致） */
   if(g.hdL||g.hdR)h+=s.capHd*1.4+s.capHdPB+1;
   for(i=0;i<g.items.length;i++){
    var tw=g.noStyle==='num'?(cw-s.idxNoW-s.idxNoMR):(g.noStyle==='dot'?(cw-s.liDot-s.liDotMR):cw);
    g.itemHs.push({tw:tw,lines:pWrap(g.items[i].d,tw,s.idxP,'',F_YH,0)});
    ls=g.itemHs[i].lines;
    var ph=Math.max(1,ls.length)*s.idxP*s.idxPLH;
    var th=g.items[i].t?s.idxH3*1.35+s.idxH3MB:0;
    /* bold 的方块编号更大，行高按 0.98 倍编号字号撑开（与导出端 min-height 一致） */
    var base=g.noStyle==='num'?Math.max(s.idxNo*(pStyle(p)==='bold'?0.98:0.86),th+ph):(th+ph);
    g.itemHs[i].h=s.idxPT+s.idxPB+base+1;
    h+=g.itemHs[i].h;
   }
  }
  g.h=h;return g;
 }
 if(b.k==='info'){
  g.rows=pRows(p);g.rowHs=[];
  var ih=0;
  if(g.rows.length){
   /* key 列按最长标签统一宽度，避免长标签压住内容 */
   var kw=s.infoKW,j;
   for(j=0;j<g.rows.length;j++)kw=Math.max(kw,pWidth(g.rows[j].k||'',s.infoK,'',F_MONO,2)+14);
   /* 窄列（栅格半宽/三分之一宽）时 key 列最多占 42%，避免把值挤没 */
   kw=Math.min(kw,Math.max(52,Math.round(cw*0.42)));
   g.kw=kw;
   ih+=1+s.infoPT+s.infoPB;
   for(i=0;i<g.rows.length;i++){
    ls=pWrap(g.rows[i].v,cw-kw-8,s.info,'',F_YH,0);
    var rh=Math.max(s.infoK*1.3,ls.length*s.info*s.infoLH);
    g.rowHs.push({h:rh,lines:ls});ih+=rh;
   }
  }
  g.h=ih;return g;
 }
 if(b.k==='table'){
  g.cols=pTblCols(b);g.cells=[];g.rowHs=[];g.hd=b.hd||'';
  var nCol=g.cols.length,colWs=[],j2;
  if(b.colFit==='auto'){ /* 按内容自适应：各列取最长内容自然宽，按比例分摊版心 */
   var nats=[],sum=0;
   for(j2=0;j2<nCol;j2++){
    var mw=Math.max(40,pWidth(g.cols[j2]||'',s.infoK+1,'',F_MONO,0));
    for(i=0;i<(b.rows||[]).length;i++){
     var w2=pWidth(pTrim((b.rows[i]||[])[j2]||''),s.info,'',F_YH,0);
     if(w2>mw)mw=w2;
    }
    mw=Math.max(40,mw+22);nats.push(mw);sum+=mw;
   }
   if(sum>cw){for(j2=0;j2<nCol;j2++)colWs.push(nats[j2]/sum*cw);}
   else{var ex=(cw-sum)/(nCol||1);for(j2=0;j2<nCol;j2++)colWs.push(nats[j2]+ex);}
  }else{for(j2=0;j2<nCol;j2++)colWs.push(cw/nCol);}
  g.colWs=colWs;
  var heads=[];
  for(j=0;j<nCol;j++)heads.push(pWrap(g.cols[j],Math.max(20,colWs[j]-22),s.infoK+1,'',F_MONO,0));
  g.headLines=heads;
  var hH=s.info*1.5+s.infoPT*0.9*2;
  var h=g.hd?(s.capHd*1.4+s.capHdPB+1):0;
  g.h=h+(hH+1);
  g.rowHs.push({h:hH,lines:heads});
  for(i=0;i<(b.rows||[]).length;i++){
   var row=b.rows[i],rls=[],mx=1;
   for(j=0;j<nCol;j++){
    var tx=pTrim(row[j]||'');
    var l2=pWrap(tx,Math.max(20,colWs[j]-22),s.info,'',F_YH,0);
    rls.push(l2);if(l2.length>mx)mx=l2.length;
   }
   var rh2=mx*s.info*1.5+s.infoPT*0.9*2;
   g.rowHs.push({h:rh2,lines:rls});g.h+=rh2+1;
  }
  return g;
 }
 if(b.k==='para'){
  g.hd=b.hd||'';g.paras=[];
  var segs=String(b.text||'').split('\n'),th2=0;
  for(i=0;i<segs.length;i++){
   var l3=pWrap(segs[i],cw,s.idxP,'',F_YH,0);
   g.paras.push(l3);th2+=l3.length*s.idxP*1.65;
  }
  g.hdH=g.hd?(s.idxH3*1.35+8):0;
  g.h=g.hdH+th2;return g;
 }
 if(b.k==='alert'){
  g.hd=b.hd||'';g.pad=s.infoPT*1.2;g.paras=[];
  var segs2=String(b.text||'').split('\n'),th3=0,inner=cw-2*g.pad-3;
  for(i=0;i<segs2.length;i++){
   var l4=pWrap(segs2[i],inner,s.info,'',F_YH,0);
   g.paras.push(l4);th3+=l4.length*s.info*1.6;
  }
  g.hdH=g.hd?(s.info*1.35+8):0;
  g.h=g.pad*2+g.hdH+th3;return g;
 }
 if(b.k==='sign'){
  g.org=b.org||'';g.date=b.date||'';
  g.orgH=g.org?s.info*1.15*1.4:0;
  g.gap=g.orgH&&g.date?7:0;
  g.dateH=g.date?s.info*1.35:0;
  g.h=g.orgH+g.gap+g.dateH;return g;
 }
 g.h=0;return g;
}
function pScaleSpec(s0,k){
 if(k===1)return s0;
 var s={},key;
 for(key in s0)if(Object.prototype.hasOwnProperty.call(s0,key))s[key]=s0[key];
 var fs=['idxP','idxPT','idxPB','idxH3','idxH3MB','liDot','liDotMR','info','infoK','infoPT','infoPB','cap','capMT','capHd','capHdPB','cardPad'],i;
 for(i=0;i<fs.length;i++)if(typeof s0[fs[i]]==='number')s[fs[i]]=s0[fs[i]]*k;
 return s;
}
/* 积木是否「没填写」：没填写的不参与排版（不占宽度、不显示空框/默认内容）。
   图版是图片容器，空图时仍保留框体。 */
function pBlockEmpty(b,p){
 var k=b&&b.k,i,r;
 if(!b||!PBLOCK_NAME[k])return true;
 if(k==='hero')return false;
 if(k==='list')return !pItems(p).length;
 if(k==='info')return !pRows(p).length;
 if(k==='table'){
  if(pTrim(b.hd||''))return false;
  if(pTrim(String(b.head||'').replace(/\|/g,'')))return false;
  for(i=0;i<(b.rows||[]).length;i++){
   r=b.rows[i];
   if(r&&pTrim(String(r.join?r.join(''):r).replace(/\|/g,'')))return false;
  }
  return true;
 }
 if(k==='para'||k==='alert')return !pTrim(b.hd||'')&&!pTrim(b.text||'');
 if(k==='sign')return !pTrim(b.org||'')&&!pTrim(b.date||'');
 return false;
}
/* 栅格分行：相邻积木宽度（100/50/33）累加不超过 100 就并排成一行。
   行内按各自权重拉伸填满版心，行高取最高积木（卡片等高）。 */
function pRowPlan(p){
 var rows=[],cur=[],sum=0,i,b,w;
 /* 导语（全局字段）：预览与高清导出一致，在积木区最前按整行 para 显示。
    虚拟积木不带 bi（undefined），不参与预览拖动编辑 */
 var leadB=pTrim(p.lead||'')?{k:'para',text:pTrim(p.lead||''),w:100}:null;
 var list=leadB?[leadB].concat(p.blocks||[]):(p.blocks||[]);
 for(i=0;i<list.length;i++){
  b=list[i];
  if(pBlockEmpty(b,p))continue;
  w=(b.w===50)?50:((b.w===33)?33:100);
  if(cur.length&&sum+w>100){rows.push({items:cur,sum:sum});cur=[];sum=0;}
  var bi=leadB?i-1:i;
  if(bi<0)bi=undefined; /* 导语虚拟块：无 bi */
  cur.push({b:b,w:w,bi:bi});sum+=w;
 }
 if(cur.length)rows.push({items:cur,sum:sum});
 if(!rows.length)rows.push({items:[],sum:100}); /* 全部为空：不占位、不画空框 */
 return rows;
}
function pLayoutTry(p,s,shotNatural,forceNat){
 var W=s.w,H=s.h,cw=W-2*s.padX,i,b,ri,ci;
 /* 卡化版式（card/frame/soft）：积木内容宽收窄 2*pad，块高加 2*pad（hero 不套卡） */
 var cd=pCardOf(p),cpad=cd?Math.round(s.cardPad*(cd.pk||1)):0;
 var hdH=pHeaderH(p,s);
 var gapX=s.minGap;
 var plan=pRowPlan(p);
 var geoms=[],rowsG=[],heroes=[],hi=0,sumRows=0;
 for(ri=0;ri<plan.length;ri++){
  var row=plan[ri],cnt=row.items.length;
  var rowW=cw-gapX*(cnt-1),xoff=s.padX,rowItems=[],rowHeroes=[],used=0;
  for(ci=0;ci<cnt;ci++){
   var wpx=(ci<cnt-1)?Math.round(rowW*row.items[ci].w/row.sum):(rowW-used);
   if(wpx<40)wpx=40;
   used+=wpx;
   var cwB=cd?wpx-2*cpad:wpx;
   b=pBlockFixed(row.items[ci].b,p,s,cwB);
   b.bi=row.items[ci].bi; /* 源积木下标（预览拖动命中/排序用） */
   if(cd&&b.k!=='hero')b.h+=2*cpad;
   b.cx=xoff;b.cwpx=wpx;
   if(b.k==='hero'){
    /* 图版自然高度按“列宽”算（栅格内可能是半宽/三分之一宽） */
    var im=getImg(row.items[ci].b.src||p.img||'');
    var asp=(im&&im.naturalWidth>0)?im.naturalHeight/im.naturalWidth:0.575;
    /* 只有「独占一行的后续图版」才收紧顶部空档；并排的图版保持同一顶线 */
    if(heroes.length>0&&cnt===1){
     var cut=Math.round((s.heroMT+s.stageMT)*0.8);
     b.hTop=cut;b.lead-=cut;b.h-=cut;
    }
    /* 图宽（hw%）作用于列宽：与导出端 heroIn 的百分比宽度一致 */
    var hwp=row.items[ci].b.hw>0?row.items[ci].b.hw:100;
    b.nat=Math.round((wpx*hwp/100-2*s.panelPad)*asp);
    hi++;heroes.push(b);rowHeroes.push(b);
   }
   rowItems.push(b);geoms.push(b);
   xoff+=wpx+gapX;
  }
  rowsG.push({items:rowItems,heroes:rowHeroes,h:0});
 }
 /* 图版高度：单图版独占一行时吸收余量；其余按各自比例 */
 var soloHero=null;
 if(heroes.length===1){
  for(ri=0;ri<rowsG.length;ri++){
   if(rowsG[ri].items.length===1&&rowsG[ri].items[0]===heroes[0]){soloHero=heroes[0];break;}
  }
 }
 if(soloHero&&!forceNat)soloHero.shotH=0;
 else for(i=0;i<heroes.length;i++)heroes[i].shotH=heroes[i].nat;
 for(i=0;i<heroes.length;i++)heroes[i].h=heroes[i].lead+heroes[i].shotH;
 var rowCount=rowsG.length;
 var measure=function(){
  var sum=0;
  for(var r=0;r<rowsG.length;r++){
   var mx=0;
   for(var q=0;q<rowsG[r].items.length;q++)mx=Math.max(mx,rowsG[r].items[q].h);
   rowsG[r].h=mx;sum+=mx;
  }
  return sum;
 };
 sumRows=measure();
 var ft=pFootCalc(p,s,W),footH=ft?ft.H:s.footH;
 var avail=H-s.padT-footH;
 var compressed=false,shotH=heroes.length?heroes[0].shotH:0,heroLead=heroes.length?heroes[0].lead:0;
 if(soloHero&&!forceNat){
  var room=Math.max(90,avail-hdH-sumRows-s.minGap*rowCount);
  soloHero.shotH=Math.min(soloHero.nat,room);
  compressed=soloHero.shotH<soloHero.nat-0.5;
  soloHero.h=soloHero.lead+soloHero.shotH;
  sumRows=measure();
  shotH=soloHero.shotH;
 }
 /* 行内等高：卡片/提示框按行高拉伸（图版只拉伸块高，图本身保持比例） */
 for(ri=0;ri<rowsG.length;ri++){
  var rh=rowsG[ri].h;
  for(ci=0;ci<rowsG[ri].items.length;ci++){
   var it=rowsG[ri].items[ci];
   it.rowH=rh;
   if(it.k!=='hero')it.h=rh; /* 卡片等高：同一行按最高积木拉齐 */
  }
 }
 var gap=Math.max(s.minGap,(avail-hdH-sumRows)/rowCount);
 /* 无图版：间距留上限，富余留白在底部，避免单行内容被推到海报最底部（与导出端一致） */
 if(!heroes.length)gap=Math.min(gap,s.minGap*2);
 /* 引线可见时（有图版且版式非 editorial/gala/official/pop），首行间距下限 = beamMT+16：
    避免首个积木压在页头引线上（minGap 20 < 竖版 beamMT 30）。与导出端 layout() 一致。
    仅当首行含「非图版」积木时才让位：图版自带 heroMT+stageMT 顶部内边距，
    引线穿过图版顶部是原版式既有效果（NQMS 系统发布回归值不变），不得抬高 */
 var stB=pStyle(p),beamOn=heroes.length>0&&stB!=='editorial'&&stB!=='gala'&&stB!=='official'&&stB!=='pop'
  &&rowsG[0].items.length>rowsG[0].heroes.length;
 var gapF=(beamOn&&gap<s.beamMT+16)?s.beamMT+16:gap;
 var total=hdH+sumRows+gapF+gap*(rowCount-1);
 /* 绝对定位：每行起点 = 页头下 + 间距（首行用 gapF），逐行下推 */
 var top=s.padT+hdH;
 for(ri=0;ri<rowsG.length;ri++){
  top+=(ri===0?gapF:gap);
  for(ci=0;ci<rowsG[ri].items.length;ci++)rowsG[ri].items[ci].py=top;
  top+=rowsG[ri].h;
 }
 var idxH=0,infoH=0,infoKW=0,items=[],itemHs=[],rows=[],rowHs=[];
 for(i=0;i<geoms.length;i++){
  if(geoms[i].k==='list'){idxH=geoms[i].rowH||geoms[i].h;items=geoms[i].items;itemHs=geoms[i].itemHs;}
  if(geoms[i].k==='info'){infoH=geoms[i].rowH||geoms[i].h;rows=geoms[i].rows;rowHs=geoms[i].rowHs;infoKW=geoms[i].kw||s.infoKW;}
 }
 return {W:W,H:H,cw:cw,s:s,hdH:hdH,footH:footH,heroLead:heroLead,heroH:heroLead+shotH,shotH:shotH,idxH:idxH,infoH:infoH,gap:gap,gapF:gapF,
  kw:infoKW,heroes:heroes,compressed:compressed,rowCount:rowCount,rowList:rowsG,
  items:items,itemHs:itemHs,rows:rows,rowHs:rowHs,capH:heroes.length?heroes[0].capH:0,
  blocks:geoms,total:total,avail:avail};
}
/* 自适应增高：内容装不下默认规格时，正文保持原始字号、图版保持自然比例，
   间距取最小值，海报高度向下增长（宽度不变） */
function pLayoutGrow(p,s,shotNatural){
 var L=pLayoutTry(p,s,shotNatural),i,ri,q;
 if(!L.compressed&&L.total<=L.avail+0.01)return L;
 if(L.compressed){
  for(i=0;i<L.heroes.length;i++){
   L.heroes[i].shotH=L.heroes[i].nat;
   L.heroes[i].h=L.heroes[i].lead+L.heroes[i].nat;
  }
 }
 var sum=0;
 for(ri=0;ri<L.rowList.length;ri++){
  var mx=0;
  for(q=0;q<L.rowList[ri].items.length;q++)mx=Math.max(mx,L.rowList[ri].items[q].h);
  L.rowList[ri].h=mx;sum+=mx;
  for(q=0;q<L.rowList[ri].items.length;q++){
   L.rowList[ri].items[q].rowH=mx;
   if(L.rowList[ri].items[q].k!=='hero')L.rowList[ri].items[q].h=mx;
  }
 }
 /* 引线可见时首行间距下限 = beamMT+16（与 pLayoutTry / 导出端一致），增高高度同步计入。
    同 pLayoutTry：仅当首行含「非图版」积木时才让位，NQMS 系统发布回归值不变 */
 var stG=pStyle(p),beamG=L.heroes.length>0&&stG!=='editorial'&&stG!=='gala'&&stG!=='official'&&stG!=='pop'
  &&L.rowList[0].items.length>L.rowList[0].heroes.length;
 var gapF=(beamG&&s.minGap<s.beamMT+16)?s.beamMT+16:s.minGap;
 var H=Math.max(s.h,Math.round(s.padT+L.hdH+sum+gapF+s.minGap*(L.rowCount-1)+L.footH));
 L.H=H;L.avail=H-s.padT-L.footH;L.gap=s.minGap;L.gapF=gapF;
 L.total=L.hdH+sum+gapF+s.minGap*(L.rowCount-1);
 var top=s.padT+L.hdH;
 for(ri=0;ri<L.rowList.length;ri++){
  top+=(ri===0?gapF:L.gap);
  for(q=0;q<L.rowList[ri].items.length;q++)L.rowList[ri].items[q].py=top;
  top+=L.rowList[ri].h;
 }
 if(L.heroes.length){L.shotH=L.heroes[0].shotH;L.heroH=L.heroes[0].h;}
 L.compressed=false;
 return L;
}
function posterLayout(p,s0,shotNatural,hasImg){
 pNorm(p);
 var hasHero=false,i;
 for(i=0;i<p.blocks.length;i++)if(p.blocks[i].k==='hero')hasHero=true;
 /* 有图版：图版吸收余量；无图版：先放大正文填满版面，再保证最小间距 */
 var SC=hasHero?[1,0.94,0.88,0.82]:[1.6,1.5,1.4,1.3,1.2,1.1,1,0.94,0.88,0.82];
 var s,L,best=null,last=null;
 for(i=0;i<SC.length;i++){
  s=pScaleSpec(s0,SC[i]);
  L=pLayoutTry(p,s,shotNatural);last=L;
  if(L.total<=L.avail+0.01){
   /* 只接受原始字号或放大后的结果；靠缩小正文才装下、或图版被压缩时，改为增高 */
   if(SC[i]<0.999)continue;
   if(hasImg&&hasHero&&L.compressed)break;
   best=L;
   if(hasHero||L.gap>=s.minGap*1.6)break;
  }
 }
 if(best)return best;
 /* 默认高度装不下：改为自适应增高（正文原始字号、图版自然比例） */
 return pLayoutGrow(p,s0,shotNatural);
}

/* ---- 海报：页头 ---- */
/* 大字独立绘制：基线按实际字符度量计算，避免“国”字度量异常导致 CJK 大字被裁切 */
function pBigText(c,text,x,y,size,weight,fam,ls,color){
 text=String(text==null?'':text);
 if(!text)return 0;
 setF(c,size,weight,fam);
 var m=c.measureText(text);
 var A=m.fontBoundingBoxAscent,D=m.fontBoundingBoxDescent;
 if(!(A>0))A=size*0.88;
 if(!(D>0))D=size*0.26;
 if(A<D){var t=A;A=D;D=t;}
 var lh=size*0.98,by=y+(lh-(A+D))/2+A;
 var tw=0,i,ch;
 for(i=0;i<text.length;i++)tw+=c.measureText(text.charAt(i)).width;
 tw+=ls*Math.max(0,text.length-1);
 c.fillStyle=color;c.textAlign='left';c.textBaseline='alphabetic';
 var cx=x;
 for(i=0;i<text.length;i++){ch=text.charAt(i);c.fillText(ch,cx,by);cx+=c.measureText(ch).width+ls;}
 return tw;
}
function posterHeader(c,p,T,s,x,y,w){
 var st=pStyle(p),ed=st==='editorial',gl=st==='gala',ofc=st==='official',pop=st==='pop',
  bold=st==='bold',ink=st==='ink',soft=st==='soft';
 var cy=y;
 if(p.eyebrow){
  var fs=s.eyebrow,mid=cy+fs*0.62;
  if(gl){
   /* 璀璨风：双层强光晕圆点 + 主题强调色文字带发光 */
   c.save();c.globalAlpha=0.22;c.fillStyle=T.ac;
   c.beginPath();c.arc(x+s.dot/2,mid,s.dot/2+9,0,Math.PI*2);c.fill();c.restore();
   c.save();c.shadowColor=T.ac;c.shadowBlur=14;
   c.fillStyle=T.ac;c.beginPath();c.arc(x+s.dot/2,mid,s.dot/2,0,Math.PI*2);c.fill();c.restore();
   c.save();c.shadowColor=T.ac;c.shadowBlur=8;
   pText(c,p.eyebrow,x+s.dot+s.dotMR,cy,fs,'',F_MONO,s.eyebrowLS,T.ac);
   c.restore();
  }else if(ed){
   /* 编辑风：眉标前用一小段短横线，取代发光圆点 */
   c.fillStyle=T.ac;c.fillRect(x,mid-0.5,22,1);
   pText(c,p.eyebrow,x+22+10,cy,fs,'',F_MONO,s.eyebrowLS,T.ac);
  }else if(ofc){
   /* 公文红头风：眉标居中，无前置符号 */
   pText(c,p.eyebrow,x,cy,fs,'',F_MONO,s.eyebrowLS,T.ac,'center',w);
  }else if(pop){
   /* 活泼拼贴风：实色胶囊标签，反白文字 */
   var tw0=pWidth(p.eyebrow,fs,'',F_MONO,s.eyebrowLS);
   var pw2=tw0+fs*1.7,ph2=fs*1.9;
   c.fillStyle=T.ac;pRound(c,x,cy,pw2,ph2,ph2/2);c.fill();
   var ptc=(String(T.ac).toLowerCase()==='#ffffff'||String(T.ac2).toLowerCase()==='#ffffff')?'#0b1d3a':'#ffffff';
   pText(c,p.eyebrow,x,cy+(ph2-fs*1.35)/2,fs,'',F_MONO,s.eyebrowLS,ptc,'center',pw2);
  }else if(soft){
   /* 柔光渐变风：淡底胶囊标签 */
   var tw1=pWidth(p.eyebrow,fs,'',F_MONO,s.eyebrowLS);
   var pw3=tw1+fs*1.6,ph3=fs*1.85;
   c.fillStyle=rgba(T.ac,0.12);pRound(c,x,cy,pw3,ph3,ph3/2);c.fill();
   pText(c,p.eyebrow,x,cy+(ph3-fs*1.35)/2,fs,'',F_MONO,s.eyebrowLS,T.ac,'center',pw3);
  }else if(bold||ink){
   /* 冲击大字风：粗竖条；国风：细竖条 */
   c.fillStyle=T.ac;c.fillRect(x,mid-fs*(bold?0.55:0.6),bold?6:2.5,fs*(bold?1.1:1.2));
   pText(c,p.eyebrow,x+(bold?16:12),cy,fs,'',F_MONO,s.eyebrowLS,T.ac);
  }else{
   c.save();c.globalAlpha=0.18;c.fillStyle=T.ac;
   c.beginPath();c.arc(x+s.dot/2,mid,s.dot/2+5,0,Math.PI*2);c.fill();c.restore();
   c.fillStyle=T.ac;c.beginPath();c.arc(x+s.dot/2,mid,s.dot/2,0,Math.PI*2);c.fill();
   pText(c,p.eyebrow,x+s.dot+s.dotMR,cy,fs,'',F_MONO,s.eyebrowLS,T.ac);
  }
  cy+=fs*1.35;
  if(pop)cy+=fs*0.55;else if(soft)cy+=fs*0.5;
 }
 cy+=s.bigMT;
 var bfs=pBigFs(p,s,ofc?w*0.86:w);
 var bx2=x;
 if(ofc){
  /* 公文红头风：大字居中 */
  var btw=pWidth(p.big,bfs,'900',F_YH,s.bigLS);
  bx2=x+Math.max(0,(w-btw)/2);
 }
 if(gl){
  /* 璀璨风：大字主题色渐变（标题色→强调色→第二强调色）+ 柔光 */
  var bgd=c.createLinearGradient(x,cy,x+w,cy+bfs);
  bgd.addColorStop(0,T.title);bgd.addColorStop(0.55,T.ac);bgd.addColorStop(1,T.ac2);
  c.save();c.shadowColor=rgba(T.ac2,0.45);c.shadowBlur=26;
  pBigText(c,p.big,bx2,cy,bfs,'900',F_YH,s.bigLS,bgd);
  c.restore();
 }else if(soft){
  /* 柔光渐变风：轻渐变大字（标题色→强调色），弱光晕 */
  var bgd3=c.createLinearGradient(bx2,cy,bx2+w,cy+bfs);
  bgd3.addColorStop(0,T.title);bgd3.addColorStop(1,T.ac);
  c.save();c.shadowColor=rgba(T.ac,0.25);c.shadowBlur=12;
  pBigText(c,p.big,bx2,cy,bfs,'900',F_YH,s.bigLS,bgd3);
  c.restore();
 }else if(pop){
  /* 活泼拼贴风：硬偏移色影 + 主字，贴纸质感 */
  pBigText(c,p.big,bx2+6,cy+6,bfs,'900',F_YH,s.bigLS,rgba(T.ac2,0.6));
  pBigText(c,p.big,bx2,cy,bfs,'900',F_YH,s.bigLS,T.title);
 }else{
  pBigText(c,p.big,bx2,cy,bfs,'900',F_YH,s.bigLS,T.title);
 }
 cy+=bfs*0.98;
 if(p.sub){
  cy+=s.ruleMT;
  if(gl){
   /* 璀璨风：强调色→第二强调色通栏发光细线 */
   var rg=c.createLinearGradient(x,cy,x+w,cy);
   rg.addColorStop(0,T.ac);rg.addColorStop(1,T.ac2);
   c.save();c.shadowColor=rgba(T.ac,0.55);c.shadowBlur=10;
   c.fillStyle=rg;c.fillRect(x,cy,w,2.5);c.restore();
   cy+=2.5;
  }else if(ofc){
   /* 公文红头风：通栏粗主线 + 细副线（副线不占布局高度） */
   c.fillStyle=T.ac;c.fillRect(x,cy,w,3);
   c.fillStyle=T.line;c.fillRect(x,cy+6,w,1);
   cy+=3;
  }else if(pop){
   /* 活泼拼贴风：粗圆角短条 */
   c.fillStyle=T.ac;pRound(c,x,cy,Math.min(s.ruleW,w),6,3);c.fill();
   cy+=6;
  }else if(soft){
   /* 柔光渐变风：渐变圆角条（渐隐到第二强调色） */
   var sg2=c.createLinearGradient(x,cy,x+w*0.62,cy);
   sg2.addColorStop(0,T.ac);sg2.addColorStop(1,rgba(T.ac2,0));
   c.fillStyle=sg2;pRound(c,x,cy,w*0.62,2.5,1.25);c.fill();
   cy+=2.5;
  }else if(ink){
   /* 国风：右端渐显细线 + 末端菱形 */
   var iw=w*0.62;
   c.fillStyle=pLinRect(c,x,cy,iw,1,90,[[0,rgba(T.ac,0)],[1,T.ac]]);
   c.fillRect(x,cy,iw,1);
   c.save();c.translate(x+iw+7,cy);c.rotate(Math.PI/4);
   c.fillStyle=T.ac;c.fillRect(-3.5,-3.5,7,7);c.restore();
   cy+=1;
  }else if(bold){
   /* 冲击大字风：粗短全色条 */
   c.fillStyle=T.ac;c.fillRect(x,cy,Math.min(s.ruleW,w),4);
   cy+=4;
  }else{
   var rw=ed?w:s.ruleW;
   c.fillStyle=pLinRect(c,x,cy,rw,1,90,[[0,T.ac],[1,rgba(T.ac,0)]]);
   c.fillRect(x,cy,rw,1);
   cy+=1;
  }
  cy+=s.subMT;
  var sl=pSubLines(p,s),li;
  if(bold){
   /* 冲击大字风：副标题反白压在通栏色带上（色带高度按实际行数，字多时随行数增高） */
   var mw=0;
   for(li=0;li<sl.length;li++){var lw=pWidth(sl[li],s.sub,'800',F_YH,s.subLS);if(lw>mw)mw=lw;}
   var spd=s.sub*0.45;
   c.fillStyle=T.ac;
   pRound(c,x,cy,Math.min(w,mw+2*spd),sl.length*s.sub*1.33,2);c.fill();
   for(li=0;li<sl.length;li++){
    pText(c,sl[li],x+spd,cy+li*s.sub*1.33,s.sub,'800',F_YH,s.subLS,
     (String(T.ac).toLowerCase()==='#ffffff')?'#0b1d3a':'#ffffff','left',0,s.sub*1.33);
   }
  }else{
   for(li=0;li<sl.length;li++){
    pText(c,sl[li],x,cy+li*s.sub*1.33,s.sub,'800',F_YH,s.subLS,T.fg,ofc?'center':'left',ofc?w:0,s.sub*1.33);
   }
  }
  cy+=sl.length*s.sub*1.33;
 }
 if(p.sub2){
  cy+=s.sub2MT;
  pText(c,p.sub2,x,cy,s.sub2,'',F_MONO,s.sub2LS,T.ac,ofc?'center':'left',ofc?w:0,s.sub2*1.33);
  cy+=s.sub2*1.33;
 }
 return cy;
}

/* ---- 海报：图版 ---- */
function posterHero(c,p,T,s,L,y,img,has,blk){
 var W=L.W,H=L.H,maxW=(blk&&typeof blk.cwpx==='number')?blk.cwpx:s.heroW;
 var hw=maxW*((blk&&blk.hw>0?blk.hw:100)/100);
 var hx=(blk&&typeof blk.cx==='number')?blk.cx+(maxW-hw)/2:(W-hw)/2;
 var shotH=(blk&&typeof blk.shotH==='number'&&blk.shotH>0)?blk.shotH:L.shotH;
 var py=y+s.heroTY+s.heroMT+s.stageMT-((blk&&blk.hTop)||0),ph=2*s.panelPad+shotH;
 var sw=hw-2*s.panelPad,sh=shotH,sx=hx+s.panelPad,sy=py+s.panelPad;
 var capL=(blk&&typeof blk.capL!=='undefined')?blk.capL:'';
 var capR=(blk&&typeof blk.capR!=='undefined')?blk.capR:'';
 var st=pStyle(p),ed=st==='editorial',gl=st==='gala',pop=st==='pop',
  soft=st==='soft',ink=st==='ink',bold=st==='bold',frame=st==='frame',gc=c;
 if(gl){
  /* 璀璨风：卡片底（浅色配色用白卡、深色用深卡）+ 主题色辉光 */
  c.save();c.shadowColor=rgba(T.ac2,0.35);c.shadowBlur=34;c.shadowOffsetY=10;
  c.fillStyle=T.light?'rgba(255,255,255,0.85)':'rgba(12,14,26,0.92)';c.fillRect(hx,py,hw,ph);c.restore();
 }else if(soft){
  /* 柔光渐变风：大圆角卡底 + 柔影，无描边 */
  c.save();c.shadowColor='rgba(0,0,0,0.16)';c.shadowBlur=30;c.shadowOffsetY=12;
  c.fillStyle=T.light?'rgba(255,255,255,0.85)':'rgba(16,18,30,0.92)';
  pRound(c,hx,py,hw,ph,16);c.fill();c.restore();
 }else if(pop){
  /* 活泼拼贴风：硬偏移色影 + 卡底，贴纸质感（深色底也要看得见） */
  c.fillStyle=rgba(T.ac2,0.85);c.fillRect(hx+10,py+10,hw,ph);
  c.fillStyle=T.light?'rgba(255,255,255,0.94)':'rgba(16,18,30,0.94)';c.fillRect(hx,py,hw,ph);
 }else if(ink){
  /* 国风雅致：宣纸托裱——整块浅纸底 + 细框，图版四周留出等宽纸边（与导出端 .panel 一致） */
  c.fillStyle=T.light?'rgba(255,255,255,0.5)':'rgba(255,255,255,0.04)';
  c.fillRect(hx,py,hw,ph);
  c.strokeStyle=T.line;c.lineWidth=1;c.strokeRect(hx+0.5,py+0.5,hw-1,ph-1);
 }else if(!ed&&!ink){
 /* 地面投影 */
 pRadialFill(c,hx+hw/2,py+ph+4,hw*0.44,22,[[0,T.ground],[0.6,rgba('#000000',0.12)],[1,rgba('#000000',0)]],L.W,L.H);
 /* 背板 */
 c.fillStyle=T.plate;c.fillRect(hx+15,py+17,hw,ph);
 c.strokeStyle=T.line;c.lineWidth=1;c.strokeRect(hx+15.5,py+17.5,hw-1,ph-1);
 /* 舞台光晕（面板后，中心偏上） */
 var ha=T.light?0.08:0.16;
 pRadialFill(c,hx+hw/2,py+ph*0.40,hw*0.66,ph*0.62,
  [[0,rgba(T.ac,ha)],[0.55,rgba(T.ac,ha*0.32)],[1,rgba(T.ac,0)]],L.W,L.H);
 /* 双层投影（只留阴影，面板本体在离屏画布） */
 c.save();
 c.shadowColor=T.shadow;c.shadowBlur=64;c.shadowOffsetY=30;
 c.fillStyle=pLinRect(c,hx,py,hw,ph,90,[[0,T.panel[0]],[1,T.panel[1]]]);
 c.fillRect(hx,py,hw,ph);
 c.restore();
 c.save();
 c.shadowColor=T.shadow;c.shadowBlur=22;c.shadowOffsetY=8;
 c.fillRect(hx,py,hw,ph);
 c.restore();
 /* 面板/内框/截图/角标 */
 gc.fillStyle=pLinRect(gc,hx,py,hw,ph,90,[[0,T.panel[0]],[1,T.panel[1]]]);
 gc.fillRect(hx,py,hw,ph);
 gc.strokeStyle=T.panelbd;gc.lineWidth=1;gc.strokeRect(hx+0.5,py+0.5,hw-1,ph-1);
 gc.strokeStyle=T.pbd2;gc.beginPath();gc.moveTo(hx+0.5,py+ph-0.5);gc.lineTo(hx+hw-0.5,py+ph-0.5);gc.stroke();
 gc.strokeStyle=T.inl;gc.lineWidth=1;gc.strokeRect(hx+6.5,py+6.5,hw-13,ph-13);
 }
 /* 截图 */
 gc.save();
 if(gl){pRound(gc,sx,sy,sw,sh,16);gc.clip();}
 else if(soft){pRound(gc,sx,sy,sw,sh,12);gc.clip();}
 else if(pop){pRound(gc,sx,sy,sw,sh,10);gc.clip();}
 else{gc.beginPath();gc.rect(sx,sy,sw,sh);gc.clip();}
 if(has&&img){
  var sc=Math.max(sw/img.naturalWidth,sh/img.naturalHeight);
  var dw=img.naturalWidth*sc,dh=img.naturalHeight*sc;
  gc.drawImage(img,sx+(sw-dw)/2,sy+(sh-dh)/2,dw,dh);
  if(!ed&&!gl&&!soft&&!pop&&!ink){
   /* 反光/内阴影（仅在有图且非编辑/璀璨/柔光/拼贴/国风时） */
   gc.fillStyle=pLinRect(gc,sx,sy,sw,Math.min(52,sh*0.16),90,[[0,'rgba(255,255,255,0.20)'],[1,'rgba(255,255,255,0)']]);
   gc.fillRect(sx,sy,sw,Math.min(52,sh*0.16));
   gc.fillStyle=pLinRect(gc,sx,sy+sh-54,sw,54,90,[[0,'rgba(0,0,0,0)'],[1,T.light?'rgba(11,37,64,0.28)':'rgba(0,0,0,0.66)']]);
   gc.fillRect(sx,sy+sh-54,sw,54);
   gc.fillStyle=pLinRect(gc,sx,sy,sw,sh,116,[[0,'rgba(255,255,255,0.16)'],[0.26,'rgba(255,255,255,0.05)'],[0.48,'rgba(255,255,255,0)']]);
   gc.fillRect(sx,sy,sw,sh);
  }
 }else{
  /* 没上传图片时只留空槽底色，不再画“上传图片”的默认提示文字 */
  gc.fillStyle=T.light?'rgba(11,37,64,0.05)':'rgba(255,255,255,0.05)';
  gc.fillRect(sx,sy,sw,sh);
 }
 gc.restore();
 if(gl){
  /* 璀璨风：强调色→第二强调色渐变描边 + 外发光 */
  var bgr=gc.createLinearGradient(hx,py,hx+hw,py+ph);
  bgr.addColorStop(0,T.ac);bgr.addColorStop(1,T.ac2);
  gc.save();gc.shadowColor=rgba(T.ac,0.45);gc.shadowBlur=18;
  gc.strokeStyle=bgr;gc.lineWidth=2;
  pRound(gc,sx-1,sy-1,sw+2,sh+2,17);gc.stroke();gc.restore();
 }else if(pop){
  /* 活泼拼贴风：粗描边圆角框 */
  gc.strokeStyle=T.ac;gc.lineWidth=3;
  pRound(gc,sx-1.5,sy-1.5,sw+3,sh+3,12);gc.stroke();
 }else if(soft){
  /* 柔光渐变风：无描边 */
 }else if(ink){
  /* 国风：直角细框 */
  gc.strokeStyle=T.line;gc.lineWidth=1;gc.strokeRect(sx+0.5,sy+0.5,sw-1,sh-1);
 }else if(!ed){
 gc.strokeStyle=bold?T.ac:T.shotbd;gc.lineWidth=bold?3:1;gc.strokeRect(sx+0.5,sy+0.5,sw-1,sh-1);
 /* 四角角标 */
 var tk=bold||frame?24:18;
 gc.save();gc.strokeStyle=T.ac;gc.lineWidth=bold||frame?2:1;gc.globalAlpha=1;
 gc.beginPath();gc.moveTo(hx-8,py-8+tk);gc.lineTo(hx-8,py-8);gc.lineTo(hx-8+tk,py-8);gc.stroke();
 gc.beginPath();gc.moveTo(hx+hw+8-tk,py-8);gc.lineTo(hx+hw+8,py-8);gc.lineTo(hx+hw+8,py-8+tk);gc.stroke();
 gc.beginPath();gc.moveTo(hx-8,py+ph+8-tk);gc.lineTo(hx-8,py+ph+8);gc.lineTo(hx-8+tk,py+ph+8);gc.stroke();
 gc.beginPath();gc.moveTo(hx+hw+8-tk,py+ph+8);gc.lineTo(hx+hw+8,py+ph+8);gc.lineTo(hx+hw+8,py+ph+8-tk);gc.stroke();
 gc.restore();
 }
 /* 图注（积木级 showCap 可关闭） */
 if((capL||capR)&&(!blk||blk.showCap!==false)){
  var cyy=py+ph+s.capMT;
  pText(c,capL,hx,cyy,s.cap,'',F_MONO,2,T.cap);
  pText(c,capR,hx,cyy,s.cap,'',F_MONO,2,T.cap,'right',hw);
 }
}

/* ---- 海报：要点列表 ---- */
function posterIndex(c,p,T,s,x,y,L,blk,w){
 var g=blk||{items:L.items,itemHs:L.itemHs,noStyle:'num',hdL:p.idxL,hdR:p.idxR};
 if(!g.items||!g.items.length)return;
 var w=(typeof w==='number')?w:L.cw,cy=y,i,ns=g.noStyle||'num';
 var st=pStyle(p),ed=st==='editorial',gl=st==='gala',pop=st==='pop',
  soft=st==='soft',bold=st==='bold',frame=st==='frame',ink=st==='ink',card=st==='card';
 /* 区标题为空时整段表头（文字 + 分隔线）都不画，与导出端一致 */
 if(g.hdL||g.hdR){
  pText(c,g.hdL||'',x,cy,s.capHd,'',F_MONO,2,T.fg2,'left',0,s.capHd*1.4);
  pText(c,g.hdR||'',x,cy,s.capHd,'',F_MONO,2,T.ac,'right',w,s.capHd*1.4);
  var ly=cy+s.capHd*1.4+s.capHdPB;
  if(gl){
   var lg=c.createLinearGradient(x,ly,x+w,ly);
   lg.addColorStop(0,T.ac);lg.addColorStop(1,T.ac2);
   c.fillStyle=lg;c.fillRect(x,ly,w,1.5);
  }else if(ink){
   /* 国风：表头下虚线 */
   c.save();c.setLineDash([6,5]);c.strokeStyle=T.line;c.lineWidth=1;
   c.beginPath();c.moveTo(x,ly+0.5);c.lineTo(x+w,ly+0.5);c.stroke();c.restore();
  }else{
   c.fillStyle=T.line;c.fillRect(x,ly,w,1);
  }
  cy=ly+(gl?1.5:1);
 }
 for(i=0;i<g.items.length;i++){
  var it=g.items[i],hh=g.itemHs[i].h;
  if(ns==='num'){
   if(gl||pop||soft){
    /* 璀璨/拼贴/柔光风：圆形序号徽章（无竖分隔线） */
    var bd=s.idxNo*(pop?0.86:0.74),bx2=x+bd/2,bmid=cy+s.idxPT+bd/2+4;
    if(pop){
     /* 拼贴风：硬偏移色影 + 实色圆徽章 */
     c.fillStyle=rgba(T.ac2,0.9);
     c.beginPath();c.arc(bx2+3,bmid+3,bd/2,0,Math.PI*2);c.fill();
     c.fillStyle=T.ac;c.beginPath();c.arc(bx2,bmid,bd/2,0,Math.PI*2);c.fill();
    }else if(gl||soft){
     var bgd2=c.createLinearGradient(x,bmid-bd/2,x+bd,bmid+bd/2);
     bgd2.addColorStop(0,T.ac);bgd2.addColorStop(1,T.ac2);
     c.save();c.shadowColor=rgba(T.ac2,gl?0.4:0.25);c.shadowBlur=gl?12:8;
     c.fillStyle=bgd2;c.beginPath();c.arc(bx2,bmid,bd/2,0,Math.PI*2);c.fill();c.restore();
    }
    setF(c,s.idxNo*(pop?0.44:0.40),'800',F_YH);
    /* 徽章文字：强调色为白时用深字保证可读（如「活力渐变」配色） */
    c.fillStyle=(String(T.ac).toLowerCase()==='#ffffff'||String(T.ac2).toLowerCase()==='#ffffff')?'#0b1d3a':'#ffffff';
    c.textAlign='center';c.textBaseline='middle';
    c.fillText((i<9?'0':'')+(i+1),bx2,bmid+1);
    c.textAlign='left';c.textBaseline='alphabetic';
   }else if(bold){
    /* 冲击大字风：大方块实色编号 */
    var bw2=s.idxNo*0.95;
    c.fillStyle=T.ac;pRound(c,x,cy+s.idxPT+2,bw2,bw2,2);c.fill();
    setF(c,s.idxNo*0.46,'800',F_YH);
    c.fillStyle=(String(T.ac).toLowerCase()==='#ffffff')?'#0b1d3a':'#ffffff';
    c.textAlign='center';c.textBaseline='middle';
    c.fillText((i<9?'0':'')+(i+1),x+bw2/2,cy+s.idxPT+2+bw2/2+1);
    c.textAlign='left';c.textBaseline='alphabetic';
   }else if(card){
    /* 简报卡片风：小圆角方块编号（简报目录感） */
    var cw2=s.idxNo*0.72,crad=cw2*0.26;
    c.fillStyle=rgba(T.ac,0.92);pRound(c,x,cy+s.idxPT+3,cw2,cw2,crad);c.fill();
    setF(c,s.idxNo*0.36,'800',F_YH);
    c.fillStyle=(String(T.ac).toLowerCase()==='#ffffff')?'#0b1d3a':'#ffffff';
    c.textAlign='center';c.textBaseline='middle';
    c.fillText((i<9?'0':'')+(i+1),x+cw2/2,cy+s.idxPT+3+cw2/2+1);
    c.textAlign='left';c.textBaseline='alphabetic';
   }else if(frame){
    /* 线框工程风：方框描边编号 */
    var fw=s.idxNo*0.72;
    c.strokeStyle=T.ac;c.lineWidth=2;
    c.strokeRect(x+1,cy+s.idxPT+3+1,fw,fw);
    setF(c,s.idxNo*0.44,'700',F_YH);
    c.fillStyle=T.ac;c.textAlign='center';c.textBaseline='middle';
    c.fillText((i<9?'0':'')+(i+1),x+fw/2+1,cy+s.idxPT+3+fw/2+2);
    c.textAlign='left';c.textBaseline='alphabetic';
   }else if(ink){
    /* 国风：大写汉字编号（壹/贰/叁…，不与分隔线混淆） */
    pText(c,pCnTitle(i),x,cy+s.idxPT+2,s.idxNo*0.74,'700',F_YH,2,T.ac,'left',0,s.idxNo*0.74);
   }else{
    c.fillStyle=T.ac;c.fillRect(x,cy,44,1);
    pText(c,(i<9?'0':'')+(i+1),x,cy+s.idxPT,s.idxNo,'900',F_YH,1,T.num,'left',0,s.idxNo*0.86,true);
   }
  }else if(ns==='dot'){
   var dm=s.liDot,mid=cy+s.idxPT+dm/2+2;
   c.fillStyle=T.ac;c.beginPath();c.arc(x+dm/2+1,mid,dm/2,0,Math.PI*2);c.fill();
  }else if(ed){
   /* 编辑风：每条顶部一段短色条，作为节奏标记 */
   c.fillStyle=T.ac;c.fillRect(x,cy+s.idxPT,28,2);
  }
  var tx=ns==='num'?(x+s.idxNoW+s.idxNoMR):(ns==='dot'?(x+s.liDot+s.liDotMR):x),ty=cy+s.idxPT;
  if(it.t){pText(c,it.t,tx,ty,s.idxH3,'800',F_YH,4,T.fg,'left',0,s.idxH3*1.35);ty+=s.idxH3*1.35+s.idxH3MB;}
  pLines(c,g.itemHs[i].lines,tx,ty,s.idxP,s.idxP*s.idxPLH,T.fg2);
  if(ns==='num'&&!gl&&!pop&&!soft&&!bold&&!card){
   c.fillStyle=T.line;
   c.fillRect(x+s.idxNoW-1,cy+s.idxPT,1,hh-s.idxPT-s.idxPB);
  }
  if(ink){
   /* 国风：行分隔虚线 */
   c.save();c.setLineDash([6,5]);c.strokeStyle=T.line;c.lineWidth=1;
   c.beginPath();c.moveTo(x,cy+hh-0.5);c.lineTo(x+w,cy+hh-0.5);c.stroke();c.restore();
  }else{
   c.fillStyle=T.line;c.fillRect(x,cy+hh-1,w,1);
  }
  cy+=hh;
 }
}
/* ---- 海报：表格 ---- */
function posterTable(c,p,T,s,x,y,L,blk,w){
 var g=blk||pBlockFixed({k:'table'},p,s,L.cw);
 var w=(typeof w==='number')?w:L.cw,cy=y,i,j,n=g.cols.length;
 var ofc=pStyle(p)==='official',tblTop=0;
 if(g.hd){
  pText(c,g.hd,x,cy,s.capHd,'',F_MONO,2,T.fg2,'left',0,s.capHd*1.4);
  var ly=cy+s.capHd*1.4+s.capHdPB;
  c.fillStyle=T.line;c.fillRect(x,ly,w,1);
  cy=ly+1;
 }
 tblTop=cy;
 for(i=0;i<g.rowHs.length;i++){
  var rh=g.rowHs[i].h,isHead=(i===0),fs=isHead?(s.infoK+1):s.info,padX=11,cxx=x;
  for(j=0;j<n;j++){
   var lw=(g.colWs&&g.colWs[j])||g.colW||w/n;
   var lines=g.rowHs[i].lines[j]||[];
   pLines(c,lines,cxx+padX,cy+(rh-lines.length*fs*1.5)/2,fs,fs*1.5,isHead?T.ac:T.fg);
   cxx+=lw;
  }
  if(ofc){
   /* 公文风：三线表——只在表头下画一道发丝线，行间不画线，底部收粗线 */
   if(isHead){c.fillStyle=rgba(T.ac,0.55);c.fillRect(x,cy+rh,w,1);}
  }else{
   c.fillStyle=isHead?T.ac:T.line;
   c.fillRect(x,cy+rh,w,1);
  }
  cy+=rh+1;
 }
 if(ofc){
  /* 三线表上下粗线（表格顶线画在表头行上方） */
  c.fillStyle=T.ac;
  c.fillRect(x,tblTop,w,2.5);
  c.fillRect(x,cy-1,w,2.5);
 }
}
/* ---- 海报：正文段落 ---- */
function posterPara(c,p,T,s,x,y,L,blk,w){
 var g=blk||pBlockFixed({k:'para',hd:'',text:''},p,s,(typeof w==='number')?w:L.cw);
 var cy=y,i,j;
 if(g.hd){
  pText(c,g.hd,x,cy,s.idxH3,'800',F_YH,0,T.fg,'left',0,s.idxH3*1.35);
  cy+=g.hdH;
 }
 for(i=0;i<g.paras.length;i++)for(j=0;j<g.paras[i].length;j++){
  pLines(c,[g.paras[i][j]],x,cy,s.idxP,s.idxP*1.65,T.fg2);
  cy+=s.idxP*1.65;
 }
}
/* ---- 海报：提示框 ---- */
function posterAlert(c,p,T,s,x,y,L,blk,w){
 var g=blk||pBlockFixed({k:'alert',hd:'',text:''},p,s,(typeof w==='number')?w:L.cw);
 var w=(typeof w==='number')?w:L.cw,pad=g.pad,h=g.h,cy=y;
 var cd=pCardOf(p);
 /* 卡化版式：提示框本体就是那张卡片（导出端 .blk.alert 同理），不再套第二层框 */
 if(!cd){
  c.save();
  c.fillStyle=T.light?'rgba(11,37,64,0.035)':'rgba(255,255,255,0.04)';
  c.fillRect(x,cy,w,h);
  c.strokeStyle=T.line;c.lineWidth=1;c.strokeRect(x+0.5,cy+0.5,w-1,h-1);
  c.fillStyle=T.ac;c.fillRect(x,cy,3,h);
  c.restore();
 }
 var tx=x+pad+(cd?0:3),ty=cy+pad,i,j;
 if(g.hd){pText(c,g.hd,tx,ty,s.info,'700',F_YH,0,T.ac,'left',0,s.info*1.35);ty+=g.hdH;}
 for(i=0;i<g.paras.length;i++)for(j=0;j<g.paras[i].length;j++){
  pLines(c,[g.paras[i][j]],tx,ty,s.info,s.info*1.6,T.fg2);
  ty+=s.info*1.6;
 }
}
/* ---- 海报：落款 ---- */
function posterSign(c,p,T,s,x,y,L,blk,w){
 var g=blk||pBlockFixed({k:'sign',org:'',date:''},p,s,L.cw);
 var w=(typeof w==='number')?w:L.cw,cy=y,i;
 if(g.org){pText(c,g.org,x,cy,s.info*1.15,'700',F_YH,0,T.fg,'right',w,g.orgH);cy+=g.orgH;}
 if(g.date){cy+=g.gap;pText(c,g.date,x,cy,s.info,'',F_MONO,1,T.fg2,'right',w,g.dateH);}
}

/* ---- 海报：信息条 ---- */
function posterInfo(c,p,T,s,x,y,L,blk,w){
 var rows=(blk&&blk.rows)?blk.rows:L.rows;
 var rowHs=(blk&&blk.rowHs)?blk.rowHs:L.rowHs;
 var kw=(blk&&blk.kw)||L.kw||s.infoKW;
 if(!rows||!rows.length)return;
 var w2=(typeof w==='number')?w:L.cw;
 /* 卡化版式（card/frame/soft）：卡自带边框，块内不再画顶部通栏线 */
 if(!pCardOf(p)){c.fillStyle=T.line;c.fillRect(x,y,w2,1);}
 var cy=y+(pCardOf(p)?0:1)+s.infoPT,i,kb;
 for(i=0;i<rows.length;i++){
  var r=rows[i];
  kb=cy+(pBase(c,s.info,'',F_YH,s.info*s.infoLH)-pBase(c,s.infoK,'',F_MONO,s.infoK*1.55));
  pText(c,r.k||'',x,kb,s.infoK,'',F_MONO,2,T.ac,'left',0,s.infoK*1.55);
  pLines(c,pWrap(r.v,w2-kw-8,s.info,'',F_YH,0),x+kw+8,cy,s.info,s.info*s.infoLH,T.fg2);
  cy+=rowHs[i].h;
 }
}

/* ---- 海报：页脚 ---- */
/* 页脚排版计算：字号保持原始值不缩小；列宽按内容自然宽度分配、整行两端对齐
   （列间距≥最小值）；放不下时按需求分配列宽并折行，页脚高度随行数增高 */
function pFootCalc(p,s,W){
 var cols=(p.foot||[]).filter(function(f){return f&&(f.k||f.v);});
 if(!cols.length)return null;
 var n=Math.min(cols.length,3),gap0=Math.round(s.footV*1.7),lhK=s.footK*1.45;
 var availW=W-2*s.padX,i,gap=0,buf=Math.round(s.footV*0.3),fs=s.footV;
 var widths=[],lines=[],ml=1,total=0;
 /* 单行：先按原始字号测各列自然宽度 */
 for(i=0;i<n;i++){
  var v=String(cols[i].v||'');
  var kw=cols[i].k?pWidth(cols[i].k,s.footK,'400',F_MONO,3):0;
  widths[i]=Math.max(pWidth(v,fs,'700',F_YH,2),kw)+buf;
  total+=widths[i];lines[i]=[v];
 }
 if(total+gap0*(n-1)>availW){ /* 放不下：保持字号折行；列宽按需求分配（短列拿满，长列平分余量） */
  var nat=widths.slice(),avail2=availW-gap0*(n-1),lo=0,hi=avail2,t,k,s2;
  /* 二分求阈值 t：每列 ≤ min(自然宽度, t)，总和恰为可用宽度 */
  for(k=0;k<40;k++){
   t=(lo+hi)/2;s2=0;
   for(i=0;i<n;i++)s2+=Math.min(nat[i],t);
   if(s2<avail2)lo=t;else hi=t;
  }
  t=(lo+hi)/2;gap=gap0;widths=[];lines=[];ml=1;
  for(i=0;i<n;i++){
   widths[i]=Math.floor(Math.min(nat[i],t));
   lines[i]=pWrap(String(cols[i].v||''),widths[i],fs,'700',F_YH,2);
   if(lines[i].length>ml)ml=lines[i].length;
  }
 }else if(n>1){ /* 两端对齐：剩余空间均摊进列间距 */
  gap=Math.floor((availW-total)/(n-1));
 }
 var lhV=fs*1.32;
 var bh=lhK+s.footKMB+ml*lhV;
 /* 上下留白不对称：上方贴近分隔线，下方与海报底边拉开距离 */
 var padT=Math.round(s.footV*0.8),padB=Math.round(s.footV*1.6);
 return {cols:cols,n:n,gap:gap,gap0:gap0,widths:widths,lines:lines,fs:fs,lhK:lhK,lhV:lhV,bh:bh,padT:padT,padB:padB,H:bh+padT+padB};
}
function posterFoot(c,p,T,s,W,H){
 var ft=pFootCalc(p,s,W);
 if(!ft)return;
 var y=H-ft.H;
 c.fillStyle=T.line;c.fillRect(0,y,W,1);
 var x=s.padX,ty=y+ft.padT,i,j;
 for(i=0;i<ft.n;i++){
  if(ft.cols[i].k)pText(c,ft.cols[i].k,x,ty,s.footK,'',F_MONO,3,T.fg2,'left',0,ft.lhK);
  for(j=0;j<ft.lines[i].length;j++)
   pText(c,ft.lines[i][j],x,ty+ft.lhK+s.footKMB+j*ft.lhV,ft.fs,'700',F_YH,2,T.fg,'left',0,ft.lhV);
  x+=ft.widths[i]+ft.gap;
 }
}

/* ---- 海报总绘制 ---- */
var grainCv=null;
function pGrain(c,W,H){
 if(!grainCv){
  grainCv=document.createElement('canvas');grainCv.width=140;grainCv.height=140;
  var g=grainCv.getContext('2d'),id=g.createImageData(140,140),d=id.data,i,v;
  for(i=0;i<d.length;i+=4){
   v=Math.random()*255;
   d[i]=v;d[i+1]=v;d[i+2]=v;d[i+3]=Math.random()<0.5?70:0;
  }
  g.putImageData(id,0,0);
 }
 var pat;
 try{pat=c.createPattern(grainCv,'repeat');}catch(e){return;}
 if(!pat)return;
 c.save();
 c.globalAlpha=0.03;c.globalCompositeOperation='overlay';
 c.fillStyle=pat;c.fillRect(0,0,W,H);
 c.restore();
}
function posterPaint(c,p){
 pNorm(p);
 var s0=pEffSpec(p),T=getPTheme(p.theme);
 /* 第二强调色缺省兜底；装饰/渐变一律读主题色，保证换配色=换观感 */
 if(!T.ac2)T.ac2=T.ac;
 var st=pStyle(p);
 /* 每个图版积木各自一张图（b.src）；旧文档的全局 p.img 已在 pNorm 迁移 */
 var nats=pHeroNats(p,s0),has=pHeroHasImg(p);
 var heroBlk=null,hbi;
 for(hbi=0;hbi<p.blocks.length;hbi++)if(p.blocks[hbi].k==='hero'){heroBlk=p.blocks[hbi];break;}
 var L=posterLayout(p,s0,nats,has),s=L.s,y=s.padT,i,b;
 /* 卡化版式：cpad 与 pLayoutTry 保持一致 */
 var cd=pCardOf(p),cpad=cd?Math.round(s.cardPad*(cd.pk||1)):0;
 c.save();c.textBaseline='top';c.textAlign='left';
 posterBack(c,T,L,s,p);
 y=posterHeader(c,p,T,s,s.padX,y,L.cw);
 /* 引线属于页头装饰：固定在页头下方 beamMT 处，横向对齐版心（不随图版上下浮动）。
    editorial/gala/official/pop 不画引线 */
 if(heroBlk&&st!=='editorial'&&st!=='gala'&&st!=='official'&&st!=='pop'){
  var by=y+s.beamMT;
  c.fillStyle=pLinRect(c,s.padX,by,L.cw,1,90,[[0,rgba(T.ac,0.55)],[0.62,rgba(T.ac,0.10)],[1,rgba(T.ac,0)]]);
  c.fillRect(s.padX,by,L.cw,1);
 }
 /* 线框工程风：页头区四角 L 形角标（工程图纸感） */
 if(st==='frame'){
  var fx1=s.padX-12,fx2=s.padX+L.cw+12,fy1=s.padT-12,fy2=y+10,tk2=20;
  c.save();c.strokeStyle=rgba(T.ac,0.95);c.lineWidth=2;
  c.beginPath();c.moveTo(fx1,fy1+tk2);c.lineTo(fx1,fy1);c.lineTo(fx1+tk2,fy1);c.stroke();
  c.beginPath();c.moveTo(fx2-tk2,fy1);c.lineTo(fx2,fy1);c.lineTo(fx2,fy1+tk2);c.stroke();
  c.beginPath();c.moveTo(fx1,fy2-tk2);c.lineTo(fx1,fy2);c.lineTo(fx1+tk2,fy2);c.stroke();
  c.beginPath();c.moveTo(fx2-tk2,fy2);c.lineTo(fx2,fy2);c.lineTo(fx2,fy2-tk2);c.stroke();
  c.restore();
 }
 for(i=0;i<L.blocks.length;i++){
  b=L.blocks[i];y=b.py;
  var bxx=(typeof b.cx==='number')?b.cx:s.padX;
  var bww=(typeof b.cwpx==='number')?b.cwpx:L.cw;
  /* 卡化版式：先画卡片底（hero 不套卡），内容整体内缩 cpad（上下同距，与导出端 padding 一致） */
  if(cd&&b.k!=='hero'){
   var kst=st;
   if(kst==='soft'){
    /* 柔光风：亮面渐变卡 + 大柔影，确保在深色底上浮起来 */
    c.save();
    c.shadowColor=T.light?'rgba(11,37,64,0.12)':'rgba(0,0,0,0.45)';
    c.shadowBlur=30;c.shadowOffsetY=12;
    c.fillStyle=pLinRect(c,bxx,y,bww,b.h,160,
     [[0,T.light?'rgba(255,255,255,0.96)':'rgba(255,255,255,0.13)'],
      [1,T.light?'rgba(255,255,255,0.72)':'rgba(255,255,255,0.045)']]);
    pRound(c,bxx,y,bww,b.h,cd.r);c.fill();c.restore();
    c.strokeStyle=T.light?'rgba(255,255,255,0.9)':'rgba(255,255,255,0.10)';
    c.lineWidth=1;pRound(c,bxx+0.5,y+0.5,bww-1,b.h-1,cd.r);c.stroke();
   }else if(kst==='frame'){
    /* 线框工程风：直角 + 双层细框，与背景网格拉开层次 */
    c.fillStyle=T.light?'rgba(255,255,255,0.5)':'rgba(255,255,255,0.05)';
    c.fillRect(bxx,y,bww,b.h);
    c.strokeStyle=rgba(T.ac,0.34);c.lineWidth=1;c.strokeRect(bxx+0.5,y+0.5,bww-1,b.h-1);
    c.strokeStyle=rgba(T.ac,0.16);c.strokeRect(bxx+3.5,y+3.5,bww-7,b.h-7);
   }else{
    /* 简报卡片风：实色卡面 + 左侧强调竖条 + 轻投影 */
    c.save();
    c.shadowColor=T.light?'rgba(11,37,64,0.12)':'rgba(0,0,0,0.35)';
    c.shadowBlur=20;c.shadowOffsetY=8;
    c.fillStyle=T.light?'#FFFFFF':'rgba(6,14,24,0.88)';
    pRound(c,bxx,y,bww,b.h,cd.r);c.fill();
    c.restore();
    c.save();pRound(c,bxx+1,y+1,bww-2,b.h-2,cd.r-1);c.clip();
    c.fillStyle=rgba(T.ac,0.85);c.fillRect(bxx,y,4,b.h);c.restore();
    c.strokeStyle=rgba(T.ac,T.light?0.14:0.26);c.lineWidth=1;
    pRound(c,bxx+0.5,y+0.5,bww-1,b.h-1,cd.r);c.stroke();
   }
  }
  var bx=bxx+(cd&&b.k!=='hero'?cpad:0);
  var bw=bww-(cd&&b.k!=='hero'?2*cpad:0);
  var by4=y+(cd&&b.k!=='hero'?cpad:0);
  if(b.k==='hero'){
   var himg=getImg(b.src||p.img||''),hhas=!!(himg&&himg.naturalWidth>0);
   posterHero(c,p,T,s,L,y,himg,hhas,b);
  }
  else if(b.k==='list')posterIndex(c,p,T,s,bx,by4,L,b,bw);
  else if(b.k==='info')posterInfo(c,p,T,s,bx,by4,L,b,bw);
  else if(b.k==='table')posterTable(c,p,T,s,bx,by4,L,b,bw);
  else if(b.k==='para')posterPara(c,p,T,s,bx,by4,L,b,bw);
  else if(b.k==='alert')posterAlert(c,p,T,s,bx,by4,L,b,bw);
  else if(b.k==='sign')posterSign(c,p,T,s,bx,by4,L,b,bw);
 }
 /* 国风雅致：页脚右侧外白边盖一枚主题色印章（竖排「通知」二字，不压正文） */
 if(st==='ink'){
  var ftI=pFootCalc(p,s,L.W),fh=ftI?ftI.H:s.footH;
  var sq=Math.round(s.idxNo*0.78);
  if(ftI){
   var sx5=L.W-5-sq,sy5=L.H-fh/2-sq/2;
   c.save();c.globalAlpha=0.82;
   c.fillStyle=T.ac;pRound(c,sx5,sy5,sq,sq,4);c.fill();
   c.strokeStyle='rgba(255,255,255,0.45)';c.lineWidth=1;
   c.strokeRect(sx5+2.5,sy5+2.5,sq-5,sq-5);
   var scf=Math.round(sq*0.40);
   var scc=(String(T.ac).toLowerCase()==='#ffffff')?'#0b1d3a':'#ffffff';
   pText(c,'通',sx5,sy5+sq*0.075,scf,'700',F_YH,0,scc,'center',sq);
   pText(c,'知',sx5,sy5+sq*0.075+scf*1.05,scf,'700',F_YH,0,scc,'center',sq);
   c.restore();
  }
 }
 posterFoot(c,p,T,s,L.W,L.H);
 pGrain(c,L.W,L.H);
 c.restore();
 return L;
}

