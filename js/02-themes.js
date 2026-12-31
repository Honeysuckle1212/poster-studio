/* ================= 风格模板 ================= */
var THEMES=[
{id:'space',name:'航天蓝·系统发布',use:'系统/平台发布通知（推荐默认）',
 bg:['#eff3fa','#e3e9f4'],header:['#0a2a63','#1552a8','#0b2350'],glow:'rgba(96,164,255,0.42)',orn:'line',
 title:'#ffffff',accent:'#2f7ef0',accent2:'#1c63d6',badgeText:'#ffffff',heading:'#10294d',
 body:'#35455f',sal:'#1f2d47',card:'#ffffff',cardBorder:'rgba(255,255,255,0.9)',shadow:'rgba(10,40,95,0.13)',
 kvPanel:'#f4f8ff',kvBorder:'#dde8fa',value:'#122b52',caption:'#5b6b85',footer:'#16294a',
 solidBg:'rgba(47,126,240,0.07)',solidBorder:'#d7e5fb',
 titleSize:62,headSize:40,cardR:26,decor:'space',footerMode:'plain',bottomH:168,frame:false,titleFont:F_YH,headFont:F_YH,bodyFont:F_YH},

{id:'white',name:'简约白·通用',use:'一般性事务通知 / 可打印',
 bg:['#f8fafc','#f2f5fa'],header:['#f8fafc','#f8fafc'],glow:null,orn:'line2',
 title:'#0f172a',accent:'#2563eb',accent2:'#1d4ed8',badgeText:'#ffffff',heading:'#0f172a',
 body:'#334155',sal:'#1e293b',card:'#ffffff',cardBorder:'#e4e9f2',shadow:'rgba(30,50,90,0.07)',
 kvPanel:'#f2f6ff',kvBorder:'#dfe7f5',value:'#0f172a',caption:'#64748b',footer:'#334155',
 solidBg:'rgba(37,99,235,0.06)',solidBorder:'#dce6f8',
 titleSize:58,headSize:38,cardR:14,decor:'white',footerMode:'plain',bottomH:96,frame:false,titleFont:F_YH,headFont:F_YH,bodyFont:F_YH},

{id:'night',name:'深空青·数据发布',use:'系统发布 / 数据平台类（深色科技）',
 bg:['#0a1422','#0d1b2e'],header:['#06101a','#0c1f36'],glow:'rgba(34,211,238,0.30)',orn:'glow',
 title:'#ffffff',accent:'#22d3ee',accent2:'#0891b2',badgeText:'#04222a',heading:'#67e8f9',
 body:'#c3d4e8',sal:'#dbe7f5',card:'#11233a',cardBorder:'#1f3d5c',shadow:'rgba(0,0,0,0.45)',
 kvPanel:'#0d1e33',kvBorder:'#23506f',value:'#e2f3fb',caption:'#8aa5c4',footer:'#9fbcd8',
 solidBg:'rgba(34,211,238,0.08)',solidBorder:'#1f3d5c',
 titleSize:60,headSize:38,cardR:18,decor:'night',footerMode:'plain',bottomH:150,frame:false,titleFont:F_YH,headFont:F_YH,bodyFont:F_YH},

{id:'secure',name:'保密红·安全警示',use:'信息化安全保密常识 / 警示提醒',
 bg:['#faf6f3','#f6efeb'],header:['#7d1214','#a81a1d'],glow:'rgba(255,190,120,0.25)',orn:'gold',
 title:'#ffffff',accent:'#b0181b',accent2:'#8e1416',badgeText:'#ffe9c9',heading:'#8c1616',
 body:'#443a38',sal:'#3a2f2d',card:'#ffffff',cardBorder:'#efdad4',shadow:'rgba(120,30,25,0.12)',
 kvPanel:'#fdf5f3',kvBorder:'#eed7d1',value:'#2f2524',caption:'#8a7a76',footer:'#701515',
 solidBg:'rgba(176,24,27,0.06)',solidBorder:'#eed7d1',
 titleSize:58,headSize:38,cardR:16,decor:'secure',footerMode:'plain',bottomH:150,frame:true,titleFont:F_HEI,headFont:F_HEI,bodyFont:F_YH},

{id:'amber',name:'值班暖橙·保障',use:'档案 / 节假日值班通知',
 bg:['#fffaf3','#fff3e4'],header:['#b45309','#f59e0b'],glow:'rgba(255,236,200,0.55)',orn:'line',
 title:'#ffffff',accent:'#ea580c',accent2:'#c2410c',badgeText:'#ffffff',heading:'#92400e',
 body:'#4a3f36',sal:'#41342a',card:'#ffffff',cardBorder:'#fbe3c4',shadow:'rgba(194,65,12,0.12)',
 kvPanel:'#fff8ee',kvBorder:'#f6ddb9',value:'#4a3a2e',caption:'#9a8b7c',footer:'#7c4a1e',
 solidBg:'rgba(234,88,12,0.07)',solidBorder:'#f6ddb9',
 titleSize:56,headSize:38,cardR:18,decor:'amber',footerMode:'plain',bottomH:130,frame:false,titleFont:F_YH,headFont:F_YH,bodyFont:F_YH},

{id:'party',name:'党政红·公文风',use:'党政 / 党务通知',
 bg:['#fffdf8','#fdf7ee'],header:['#a8111b','#7d0b13'],glow:'rgba(255,200,120,0.30)',orn:'star',
 title:'#ffffff',accent:'#c1121f',accent2:'#9e0c18',badgeText:'#ffffff',heading:'#a4131c',
 body:'#3c3431',sal:'#342c29',card:'#fffefb',cardBorder:'#ecd9b0',shadow:'rgba(140,80,20,0.10)',
 kvPanel:'#fdf6f3',kvBorder:'#e8d4c2',value:'#463c39',caption:'#8b7f7a',footer:'#ffffff',
 solidBg:'rgba(193,18,31,0.05)',solidBorder:'#ecd9b0',
 titleSize:60,headSize:40,cardR:6,decor:'party',footerMode:'band',bottomH:0,frame:true,titleFont:F_SONG,headFont:F_HEI,bodyFont:F_FANG},

{id:'navy',name:'藏青金·正式公文',use:'正式发文 / 带文号的通知（稳重庄重）',
 bg:['#f4f6fb','#e9edf6'],header:['#0c1f42','#1d3a6e','#0a1a38'],glow:'rgba(212,175,55,0.22)',orn:'gold',
 title:'#ffffff',accent:'#1e4fa3',accent2:'#12305f',badgeText:'#f3d789',heading:'#12274d',
 body:'#333d52',sal:'#1d2942',card:'#ffffff',cardBorder:'#e3e8f2',shadow:'rgba(15,35,80,0.14)',
 kvPanel:'#f5f8fd',kvBorder:'#dbe4f2',value:'#10203d',caption:'#6b7891',footer:'#122444',
 solidBg:'rgba(30,79,163,0.06)',solidBorder:'#d7e0f0',
 titleSize:58,headSize:38,cardR:10,decor:'navy',footerMode:'plain',bottomH:120,frame:true,titleFont:F_SONG,headFont:F_HEI,bodyFont:F_YH},

{id:'mint',name:'清新薄荷·简报',use:'日常简报 / 活动与温馨提示',
 bg:['#f2faf6','#e6f4ee'],header:['#0b7a5c','#16a07a','#0a5c46'],glow:'rgba(120,255,200,0.25)',orn:'line2',
 title:'#ffffff',accent:'#0e9e73',accent2:'#0a7a58',badgeText:'#ffffff',heading:'#0b5c44',
 body:'#3c4a44',sal:'#26403a',card:'#ffffff',cardBorder:'#dcefe6',shadow:'rgba(20,90,60,0.10)',
 kvPanel:'#f0faf5',kvBorder:'#d2ebdf',value:'#123f30',caption:'#6f8a80',footer:'#14543f',
 solidBg:'rgba(14,158,115,0.07)',solidBorder:'#d2ebdf',
 titleSize:56,headSize:38,cardR:18,decor:'mint',footerMode:'plain',bottomH:90,frame:false,titleFont:F_YH,headFont:F_YH,bodyFont:F_YH},

{id:'violet',name:'星云紫·数智发布',use:'数字化 / 智能化创新平台发布（深色科技）',
 bg:['#0e0a1f','#140f2e'],header:['#170f33','#3b1d7a','#1a1038'],glow:'rgba(167,139,250,0.35)',orn:'glow',
 title:'#ffffff',accent:'#a78bfa',accent2:'#7c3aed',badgeText:'#f3efff',heading:'#c4b5fd',
 body:'#c9c3e8',sal:'#e0dbf7',card:'#1a1440',cardBorder:'#2e2258',shadow:'rgba(0,0,0,0.5)',
 kvPanel:'#171238',kvBorder:'#38296b',value:'#efeafd',caption:'#9d94c8',footer:'#b9aee4',
 solidBg:'rgba(167,139,250,0.10)',solidBorder:'#2e2258',
 titleSize:60,headSize:38,cardR:18,decor:'violet',footerMode:'plain',bottomH:140,frame:false,titleFont:F_YH,headFont:F_YH,bodyFont:F_YH},

{id:'ink',name:'石墨红章·极简',use:'严肃事项 / 干部人事与制度类通知',
 bg:['#fafaf7','#f2f1ec'],header:['#232a36','#39434f','#1c2330'],glow:null,orn:'line2',
 title:'#ffffff',accent:'#c0392b',accent2:'#96281b',badgeText:'#ffffff',heading:'#20262f',
 body:'#3a4149',sal:'#262c34',card:'#ffffff',cardBorder:'#e6e4dc',shadow:'rgba(40,45,55,0.12)',
 kvPanel:'#f7f6f2',kvBorder:'#e2e0d6',value:'#232a33',caption:'#7d838c',footer:'#2a313b',
 solidBg:'rgba(192,57,43,0.05)',solidBorder:'#e4ddd2',
 titleSize:58,headSize:38,cardR:8,decor:'ink',footerMode:'plain',bottomH:110,frame:false,titleFont:F_SONG,headFont:F_HEI,bodyFont:F_YH},

{id:'sunset',name:'落日橙红·喜报',use:'喜报 / 表彰 / 文体活动（热烈活力）',
 bg:['#fff7ed','#ffedd5'],header:['#b91c1c','#ea580c','#f97316'],glow:'rgba(251,191,36,0.3)',orn:'line2',
 title:'#ffffff',accent:'#ea580c',accent2:'#c2410c',badgeText:'#ffffff',heading:'#9a3412',
 body:'#57442e',sal:'#7c2d12',card:'#ffffff',cardBorder:'#fde3c8',shadow:'rgba(180,80,30,0.14)',
 kvPanel:'#fff4e6',kvBorder:'#fbe0bd',value:'#7c2d12',caption:'#a1866b',footer:'#9a3412',
 solidBg:'rgba(234,88,12,0.07)',solidBorder:'#fbe0bd',
 titleSize:60,headSize:38,cardR:18,decor:'sunset',footerMode:'plain',bottomH:100,frame:false,titleFont:F_YH,headFont:F_YH,bodyFont:F_YH},

{id:'aurora',name:'极光炫彩·重磅',use:'重磅发布 / 年度成果（炫彩夺目）',
 bg:['#050e22','#0a1a3a'],header:['#020617','#0e2a5c','#123a7a'],glow:'rgba(34,211,238,0.3)',orn:'glow',
 title:'#ffffff',accent:'#22d3ee',accent2:'#a855f7',badgeText:'#e0f7ff',heading:'#a5f3fc',
 body:'#c3d3ee',sal:'#dbe7fb',card:'#0d1c3d',cardBorder:'#1e3a6e',shadow:'rgba(0,0,0,0.5)',
 kvPanel:'#0b1834',kvBorder:'#24488a',value:'#e8f3ff',caption:'#8ea6cc',footer:'#a5d8ff',
 solidBg:'rgba(34,211,238,0.10)',solidBorder:'#1e3a6e',
 titleSize:60,headSize:38,cardR:18,decor:'aurora',footerMode:'plain',bottomH:130,frame:false,titleFont:F_YH,headFont:F_YH,bodyFont:F_YH}
];
function getTheme(id){for(var i=0;i<THEMES.length;i++)if(THEMES[i].id===id)return THEMES[i];return THEMES[0];}

/* ================= 精修海报：配色 Token 化 =================
   21 套内置配色压缩为「核心种子」（6-8 个语义色 + 几何参数），
   全量 30+ 字段由 derivePosterTheme() 确定性派生。
   用户自定义配色与内置预设走同一套种子 + 派生机制。 */
var F_MONO='Consolas,"SF Mono",Menlo,Monaco,"Courier New",monospace';

/* ---- 颜色数学（ES5，零依赖） ---- */
function _h2r(h){h=String(h||'').replace('#','');if(h.length===3)h=h.charAt(0)+h.charAt(0)+h.charAt(1)+h.charAt(1)+h.charAt(2)+h.charAt(2);var n=parseInt(h,16);return [(n>>16)&255,(n>>8)&255,n&255];}
function _r2h(r,g,b){function x(v){v=Math.max(0,Math.min(255,Math.round(v)));return (v<16?'0':'')+(v||0).toString(16);}return '#'+x(r)+x(g)+x(b);}
function mixH(a,b,t){var A=_h2r(a),B=_h2r(b);return _r2h(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,A[2]+(B[2]-A[2])*t);}
function litH(h,t){return mixH(h,'#FFFFFF',t);}
function dkH(h,t){return mixH(h,'#000000',t);}
function rgbOf(h){var c=_h2r(h);return c[0]+','+c[1]+','+c[2];}
function lumOf(h){var c=_h2r(h);return (0.2126*c[0]+0.7152*c[1]+0.0722*c[2])/255;}
function hexToHsl(h){var c=_h2r(h),r=c[0]/255,g=c[1]/255,b=c[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),hh,ss,ll=(mx+mn)/2;
 if(mx===mn){hh=0;ss=0;}else{var d=mx-mn;ss=ll>0.5?d/(2-mx-mn):d/(mx+mn);
  if(mx===r)hh=((g-b)/d+(g<b?6:0));else if(mx===g)hh=((b-r)/d+2);else hh=((r-g)/d+4);hh*=60;}
 return [hh,ss,ll];}
function hslToHex(h,s,l){function f(n){var k=(n+h/30)%12,a=s*Math.min(l,1-l),v=l-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(v*255);}return _r2h(f(0),f(8),f(4));}
function hueShift(h,deg){var a=hexToHsl(h);return hslToHex((a[0]+deg+360)%360,a[1],a[2]);}

/* ---- 内置配色核心种子 ----
   字段：light 明暗基调 / c0 背景主色 / c1 背景深色 / ac 强调色 / ac2 第二强调色 /
        ink 浅色底文字色 / decor 装饰 / recStyle 推荐版式 / opt 背景几何（可选） / over 逐字段微调（可选） */
var POSTER_THEMES=[
{id:'deep',name:'深空蓝',use:'科技发布 / 系统上线（深色沉稳）',light:false,c0:'#17507F',c1:'#04101C',ac:'#4FC3F7',ac2:'#7B6CFF',decor:'grid',recStyle:'tech',
 opt:{cx:0.5,cy:-0.10,rx:1.25,ry:0.72,stop:0.44},over:{glow:'29,99,214',glowA:0.34,grid:'255,255,255'}},

{id:'data',name:'数据流光',use:'数据平台 / 看板类（青蓝科技）',light:false,c0:'#0B2A44',c1:'#02040A',ac:'#22D3EE',ac2:'#3B82F6',decor:'stars',recStyle:'gala',
 opt:{cx:0.62,cy:-0.10,rx:1.25,ry:0.72,stop:0.52}},

{id:'mission',name:'航天橙',use:'重大项目 / 任务动员（航天气质）',light:false,c0:'#0E2C4E',c1:'#030B14',ac:'#FF7A30',ac2:'#FFC53D',decor:'rays',recStyle:'gala',
 opt:{cx:0.82,cy:-0.06,rx:1.20,ry:0.72,stop:0.52}},

{id:'biz',name:'明亮商务',use:'常规业务 / 对外通报（通用白底）',light:true,c0:'#F4F9FF',c1:'#E6EFFC',ac:'#2F7EF0',ac2:'#7FB5FF',ink:'#0B2540',decor:'none',recStyle:'tech',
 opt:{bg:'linear',deg:172,stop:0.48},over:{line:'rgba(24,64,140,0.15)'}},

{id:'light',name:'清透青',use:'内部简报 / 温馨提示（清爽白底）',light:true,c0:'#F1F6FB',c1:'#EAF3F8',ac:'#0EA5B7',ac2:'#38BDF8',ink:'#0E2B3A',decor:'waves',recStyle:'editorial',
 opt:{bg:'linear',deg:168,stop:0.60},over:{line:'rgba(14,165,183,0.20)'}},

{id:'vivid',name:'活力渐变',use:'活动 / 青年与文体（潮流渐变）',light:false,c0:'#6330E8',c1:'#19C8D8',ac:'#FFFFFF',ac2:'#FFE066',decor:'stars',recStyle:'gala',
 opt:{bg:'linear',deg:158,stops:[[0,'#6330E8'],[0.42,'#3B5BF0'],[0.72,'#1E9BE8'],[1,'#19C8D8']]},
 over:{shadow:'rgba(20,20,60,0.40)',ground:'rgba(0,0,0,0.35)',fg2:'rgba(255,255,255,0.74)'}},

{id:'red',name:'红金庄重',use:'表彰 / 重要事项（红金仪式感）',light:false,c0:'#9B1B22',c1:'#4F090E',ac:'#D8B36A',ac2:'#F2CC6B',decor:'rays',recStyle:'gala',
 opt:{cx:0.5,cy:-0.04,rx:1.10,ry:0.64,stop:0.55}},

{id:'mono',name:'极简黑白',use:'严肃制度 / 人事类（无彩色）',light:true,c0:'#FFFFFF',c1:'#EDEDE9',ac:'#121212',ac2:'#555555',ink:'#121212',decor:'none',recStyle:'editorial',
 opt:{bg:'linear',deg:170,stop:0.60},over:{cap:'rgba(18,18,18,0.60)',num:'rgba(18,18,18,0.90)'}},

{id:'blueprint',name:'工程蓝图',use:'工程 / 技术方案（蓝图感）',light:false,c0:'#0F5493',c1:'#062A4E',ac:'#7FD8FF',ac2:'#3E8FD8',decor:'grid',recStyle:'tech',
 opt:{cx:0.30,cy:-0.10,rx:1.20,ry:0.72,stop:0.55},over:{grid:'255,255,255',ga:0.08,line:'rgba(160,220,255,0.28)',fg2:'rgba(255,255,255,0.70)'}},

{id:'cyber',name:'霓虹紫',use:'创新 / 数字化专题（夜场感）',light:false,c0:'#2A0B3E',c1:'#05020A',ac:'#FF2E88',ac2:'#A855F7',decor:'stars',recStyle:'gala',
 opt:{cx:0.72,cy:-0.08,rx:1.20,ry:0.66,stop:0.52},over:{grid:'160,90,255',ga:0.07,fg2:'rgba(255,235,250,0.66)'}},

{id:'sunny',name:'暖阳橙',use:'服务 / 关怀类（暖白亲和）',light:true,c0:'#FFF3E6',c1:'#FFE9D6',ac:'#E8663B',ac2:'#F59E0B',ink:'#2B1A0C',decor:'halftone',recStyle:'tech',
 opt:{bg:'linear',deg:170,stop:0.55},over:{cap:'rgba(194,74,34,0.78)'}},

{id:'forest',name:'墨绿金',use:'质量 / 体系建设（沉稳高级）',light:false,c0:'#124A3C',c1:'#04180F',ac:'#C9A227',ac2:'#E8D48A',decor:'waves',recStyle:'tech',
 opt:{cx:0.25,cy:-0.08,rx:1.15,ry:0.66,stop:0.52}},

{id:'sky',name:'晴空蓝',use:'通用通知 / 公告（清透浅蓝）',light:true,c0:'#F2F8FF',c1:'#DCEEFF',ac:'#0E82D8',ac2:'#38BDF8',ink:'#0A2A45',decor:'waves',recStyle:'editorial',
 opt:{bg:'linear',deg:172,stop:0.52}},

{id:'rose',name:'珊瑚粉',use:'工会 / 活动 / 关怀类（温柔樱花粉）',light:true,c0:'#FFF2F6',c1:'#FFDCE7',ac:'#E0487F',ac2:'#F7A8C4',ink:'#3E1B2A',decor:'halftone',recStyle:'pop',
 opt:{bg:'linear',deg:168,stop:0.55}},

{id:'sage',name:'鼠尾草绿',use:'培训学习 / 健康与环保（自然清新）',light:true,c0:'#F3F8F2',c1:'#E1EDE0',ac:'#4C8C63',ac2:'#8FBF9A',ink:'#1E3227',decor:'waves',recStyle:'editorial',
 opt:{bg:'linear',deg:170,stop:0.58}},

{id:'sand',name:'暖沙金',use:'制度规范 / 正式通知（温润稳重）',light:true,c0:'#FAF5EA',c1:'#F0E6D2',ac:'#B08833',ac2:'#D9B25C',ink:'#3A2F1E',decor:'none',recStyle:'official',
 opt:{bg:'linear',deg:172,stop:0.55}},

{id:'lilac',name:'丁香紫',use:'青年 / 创新 / 文体活动（轻盈雅致）',light:true,c0:'#F6F3FE',c1:'#E8E2FA',ac:'#7B5CD6',ac2:'#C4B5FD',ink:'#2C2340',decor:'halftone',recStyle:'soft',
 opt:{bg:'linear',deg:166,stop:0.55}},

{id:'carbon',name:'曜石黑金',use:'表彰 / 严肃事项（黑金高级感）',light:false,c0:'#2A2E38',c1:'#050607',ac:'#D8B36A',ac2:'#F2CC6B',decor:'grid',recStyle:'bold',
 opt:{cx:0.5,cy:-0.06,rx:1.20,ry:0.70,stop:0.50}},

{id:'ocean',name:'深海蓝绿',use:'安全 / 保密 / 应急（冷静专业）',light:false,c0:'#0A3A4A',c1:'#021015',ac:'#3DDC97',ac2:'#22D3EE',decor:'waves',recStyle:'tech',
 opt:{cx:0.70,cy:-0.08,rx:1.20,ry:0.70,stop:0.52}},

{id:'plum',name:'绯夜梅',use:'人事 / 制度 / 专题发布（深沉雅致）',light:false,c0:'#3B1226',c1:'#0A0308',ac:'#F472B6',ac2:'#C084FC',decor:'stars',recStyle:'editorial',
 opt:{cx:0.30,cy:-0.08,rx:1.15,ry:0.68,stop:0.55}},

{id:'mist',name:'雾霭蓝',use:'阅读 / 文化 / 通用通知（高级灰蓝）',light:true,c0:'#F2F5F8',c1:'#DCE4EC',ac:'#5B7C99',ac2:'#93B4CC',ink:'#22303E',decor:'none',recStyle:'editorial',
 opt:{bg:'linear',deg:170,stop:0.55}}
];

/* ---- 派生引擎：核心种子 → 全量主题字段（预览 Canvas 与高清导出共用同一结果） ---- */
function derivePosterTheme(seed){
 var L=!!seed.light,o=seed.opt||{},
     c0=seed.c0||'#17507F',c1=seed.c1||'#04101C',
     ac=seed.ac||'#2F7EF0',wAc=lumOf(ac)>0.82,
     ac2=seed.ac2||hueShift(wAc?c0:ac,36),
     ink=(L?(seed.ink||mixH(ac,'#0B0F14',0.80)):'');
 /* 浅色底文字色自动保底：亮度偏高时压暗，保证可读 */
 if(L&&lumOf(ink)>0.45)ink=dkH(ink,0.4);
 var bg;
 if(o.bg==='linear'||L){
  bg={t:'linear',deg:(o.deg!=null?o.deg:170),
      stops:o.stops?o.stops.slice():
       (L?[[0,mixH('#FFFFFF',c0,0.12)],[o.stop||0.52,c0],[1,c1]]
         :[[0,c0],[o.stop||0.5,mixH(c0,c1,0.5)],[1,c1]])};
 }else{
  bg={t:'radial',cx:(o.cx!=null?o.cx:0.5),cy:(o.cy!=null?o.cy:-0.08),rx:(o.rx||1.20),ry:(o.ry||0.70),
      stops:o.stops?o.stops.slice():[[0,c0],[o.stop||0.5,mixH(c0,c1,0.5)],[1,c1]]};
 }
 var T={id:seed.id,name:seed.name,use:seed.use||'自定义配色',
  light:L,c0:c0,c1:c1,ac:ac,ac2:ac2,ink:ink,decor:seed.decor||'grid',recStyle:seed.recStyle||'tech',bg:bg};
 if(L){
  T.fg=ink;T.fg2='rgba('+rgbOf(ink)+',0.56)';T.title=ink;
  T.line='rgba('+rgbOf(ac)+',0.18)';
  T.cap='rgba('+rgbOf(dkH(ac,0.15))+',0.80)';
  T.num='rgba('+rgbOf(ac)+',0.94)';
  T.grid=rgbOf(dkH(ac,0.10));T.ga=0.05;
  T.ring=rgbOf(ac);T.ringA=0.13;
  T.glow=rgbOf(ac);T.glowA=0.16;
  T.panel=['#FFFFFF','#FFFFFF'];
  T.panelbd=mixH(ac,'#FFFFFF',0.78);T.pbd2=mixH(ac,'#FFFFFF',0.90);
  T.shotbd='rgba('+rgbOf(ink)+',0.47)';T.inl='rgba('+rgbOf(ink)+',0.12)';T.plate='rgba('+rgbOf(ink)+',0.045)';
  T.ground='rgba('+rgbOf(ink)+',0.24)';T.shadow='rgba('+rgbOf(ink)+',0.30)';
 }else if(wAc){
  /* 白色强调色（满版彩色渐变底）：全部改用白色透明度体系 */
  T.fg='#FFFFFF';T.fg2='rgba(255,255,255,0.74)';T.title='#FFFFFF';
  T.line='rgba(255,255,255,0.28)';T.cap='rgba(255,255,255,0.82)';T.num='rgba(255,255,255,0.95)';
  T.grid='255,255,255';T.ga=0.06;T.ring='255,255,255';T.ringA=0.20;T.glow='255,255,255';T.glowA=0.18;
  T.panel=['rgba(255,255,255,0.16)','rgba(255,255,255,0.05)'];
  T.panelbd='rgba(255,255,255,0.42)';T.pbd2='rgba(255,255,255,0.30)';
  T.shotbd='rgba(255,255,255,0.55)';T.inl='rgba(255,255,255,0.20)';T.plate='rgba(255,255,255,0.08)';
  T.ground='rgba(0,0,0,0.35)';T.shadow='rgba(20,20,60,0.40)';
 }else{
  T.fg='#FFFFFF';T.fg2='rgba(255,255,255,0.66)';T.title='#FFFFFF';
  T.line='rgba('+rgbOf(ac)+',0.24)';
  T.cap='rgba('+rgbOf(litH(ac,0.40))+',0.78)';
  T.num='rgba('+rgbOf(ac)+',0.95)';
  T.grid=rgbOf(ac);T.ga=0.045;
  T.ring=rgbOf(ac);T.ringA=0.18;
  T.glow=rgbOf(ac);T.glowA=0.24;
  T.panel=['rgba(255,255,255,0.10)','rgba(255,255,255,0.028)'];
  T.panelbd='rgba('+rgbOf(ac)+',0.32)';T.pbd2='rgba('+rgbOf(ac)+',0.18)';
  T.shotbd='rgba(255,255,255,0.40)';T.inl='rgba(255,255,255,0.12)';T.plate='rgba(255,255,255,0.035)';
  T.ground='rgba(0,0,0,0.55)';T.shadow='rgba(0,0,0,0.58)';
 }
 var k;
 if(seed.over)for(k in seed.over)if(Object.prototype.hasOwnProperty.call(seed.over,k))T[k]=seed.over[k];
 return T;
}

/* ---- 用户自定义配色：localStorage 持久化 + 方案 JSON 随文档携带 ---- */
var LS_PTHEME='notice_poster_custom_themes_v1';
var USER_THEMES=(function(){try{var s=localStorage.getItem(LS_PTHEME),a=s?JSON.parse(s):[];return (a&&a.length&&a.join)?a:[];}catch(e){return [];}})();
function saveUserThemes(){try{localStorage.setItem(LS_PTHEME,JSON.stringify(USER_THEMES));}catch(e){}}
function findUserTheme(id){if(!id)return null;for(var i=0;i<USER_THEMES.length;i++)if(USER_THEMES[i].id===id)return USER_THEMES[i];return null;}
function registerUserTheme(seed){
 if(!seed||!seed.id)return null;
 var ex=findUserTheme(seed.id),cp=JSON.parse(JSON.stringify(seed)),i;
 if(ex){for(i in cp)if(Object.prototype.hasOwnProperty.call(cp,i))ex[i]=cp[i];}
 else USER_THEMES.push(cp);
 saveUserThemes();
 return cp;
}
function removeUserTheme(id){
 for(var i=0;i<USER_THEMES.length;i++)if(USER_THEMES[i].id===id){USER_THEMES.splice(i,1);saveUserThemes();return true;}
 return false;
}

/* 主题解析：内置种子 / 用户自定义 / 兜底；按种子内容缓存派生结果（编辑中实时生效） */
var _pTCache={};
function getPTheme(id){
 var seed=null,i;
 if(id)for(i=0;i<POSTER_THEMES.length;i++)if(POSTER_THEMES[i].id===id){seed=POSTER_THEMES[i];break;}
 if(!seed)seed=findUserTheme(id);
 if(!seed){for(i=0;i<POSTER_THEMES.length;i++)if(POSTER_THEMES[i].id==='deep'){seed=POSTER_THEMES[i];break;}}
 if(!seed)seed=POSTER_THEMES[0];
 var key=seed.id+'|'+JSON.stringify(seed);
 if(!_pTCache[key])_pTCache[key]=derivePosterTheme(seed);
 return _pTCache[key];
}

/* Canvas 主题 → 高清导出（template.html）格式：bg 转 CSS 渐变串、panel 摊平 */
function posterThemeExport(T,W,H){
 function stopsCss(st){var a=[],i;for(i=0;i<st.length;i++)a.push(st[i][1]+' '+Math.round(st[i][0]*100)+'%');return a.join(',');}
 var bg;
 if(T.bg&&T.bg.t==='radial'){
  bg='radial-gradient('+Math.round(T.bg.rx*W)+'px '+Math.round(T.bg.ry*H)+'px at '+Math.round(T.bg.cx*W)+'px '+Math.round(T.bg.cy*H)+'px,'+stopsCss(T.bg.stops)+')';
 }else if(T.bg&&T.bg.t==='linear'){
  bg='linear-gradient('+T.bg.deg+'deg,'+stopsCss(T.bg.stops)+')';
 }else{bg=String(T.bg||'');}
 return {bg:bg,fg:T.fg,fg2:T.fg2,ac:T.ac,ac2:T.ac2||T.ac,title:T.title,line:T.line,cap:T.cap,num:T.num,
  grid:T.grid,ga:T.ga,ring:T.ring,ringA:T.ringA,glow:T.glow,glowA:T.glowA,
  panel0:T.panel?T.panel[0]:'',panel1:T.panel?T.panel[1]:'',panelbd:T.panelbd,pbd2:T.pbd2,
  shotbd:T.shotbd,inl:T.inl,plate:T.plate,ground:T.ground,shadow:T.shadow,
  light:!!T.light,decor:T.decor,recStyle:T.recStyle};
}

/* ---- 从图片提取配色（编辑器「图片取色」用）：分桶统计 → 基调/主色/强调色 ---- */
function paletteFromImage(img){
 try{
  var n=48,c=document.createElement('canvas');c.width=n;c.height=n;
  var g=c.getContext('2d');g.drawImage(img,0,0,n,n);
  var d=g.getImageData(0,0,n,n).data,i,bk={},tot=0,sl=0,cnt=0;
  for(i=0;i<d.length;i+=4){
   var r=d[i],gg=d[i+1],b=d[i+2],a=d[i+3];
   if(a<120)continue;
   var lum=(0.2126*r+0.7152*gg+0.0722*b)/255;
   sl+=lum;cnt++;
   var key=((r>>4)<<8)|((gg>>4)<<4)|(b>>4);
   if(!bk[key])bk[key]={n:0,r:0,g:0,b:0};
   var B=bk[key];B.n++;B.r+=r;B.g+=gg;B.b+=b;tot++;
  }
  if(!cnt)return null;
  var list=[],k;
  for(k in bk)if(Object.prototype.hasOwnProperty.call(bk,k))list.push({r:Math.round(bk[k].r/bk[k].n),g:Math.round(bk[k].g/bk[k].n),b:Math.round(bk[k].b/bk[k].n),n:bk[k].n/cnt});
  list.sort(function(a,b2){return b2.n-a.n;});
  function sat(c3){var mx=Math.max(c3.r,c3.g,c3.b),mn=Math.min(c3.r,c3.g,c3.b);return (mx-mn)/255;}
  function lum2(c3){return (0.2126*c3.r+0.7152*c3.g+0.0722*c3.b)/255;}
  function hx(c3){return _r2h(c3.r,c3.g,c3.b);}
  /* 强调色：出现频次 × 饱和度最高（灰色调降权） */
  var acc=null,bs=-1,i2;
  for(i2=0;i2<list.length;i2++){
   var sc=list[i2].n*(0.25+sat(list[i2]));
   if(sc>bs&&sat(list[i2])>0.12&&lum2(list[i2])>0.15&&lum2(list[i2])<0.85){bs=sc;acc=list[i2];}
  }
  if(!acc)acc=list[0];
  /* 主色：频次最高且亮度适中 */
  var base=null;
  for(i2=0;i2<list.length;i2++){var l2=lum2(list[i2]);if(l2>0.12&&l2<0.88){base=list[i2];break;}}
  if(!base)base=list[0];
  var light=(sl/cnt)>0.6,acH=hx(acc),baseH=hx(base);
  /* 强调色与主色过近时轻微偏移色相，保证层级 */
  if(hexToHsl(acH)[0]!==0||hexToHsl(baseH)[0]!==0){
   var dHue=Math.abs(hexToHsl(acH)[0]-hexToHsl(baseH)[0]);
   if(dHue<18&&hexToHsl(acH)[1]<0.35)acH=hueShift(acH,26);
  }
  var seed={light:light,ac:acH,ac2:hueShift(acH,36)};
  if(light){seed.c0=mixH(baseH,'#FFFFFF',0.80);seed.c1=mixH(baseH,'#FFFFFF',0.62);seed.ink=mixH(acH,'#0B0F14',0.80);seed.decor='waves';seed.recStyle='editorial';}
  else{seed.c0=dkH(baseH,0.15);seed.c1=dkH(baseH,0.62);seed.decor='grid';seed.recStyle='tech';}
  return seed;
 }catch(e){return null;}
}
