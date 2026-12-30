/* ================= 状态与自动保存 ================= */
var LS_KEY='notice_poster_studio_v1',saveTimer=null;
function setStatus(msg){$('status').textContent=msg;}
function save(){
 clearTimeout(saveTimer);
 saveTimer=setTimeout(function(){
  try{localStorage.setItem(LS_KEY,JSON.stringify(doc));}catch(e){setStatus('提示：内容过大，未能自动暂存（不影响导出）。');}
 },400);
}
function renderAndSave(){render();save();}
function loadSaved(){
 try{var s=localStorage.getItem(LS_KEY);if(s){var o=JSON.parse(s);if(o&&o.blocks&&o.tmpl)return o;}}catch(e){}
 return null;
}

/* ================= 左侧面板 ================= */
function el(tag,attrs,child){
 var e=document.createElement(tag),k;
 if(attrs)for(k in attrs){if(!Object.prototype.hasOwnProperty.call(attrs,k))continue;
  if(k==='text')e.textContent=attrs[k];else if(k==='html')e.innerHTML=attrs[k];else e.setAttribute(k,attrs[k]);}
 if(child){var i;for(i=0;i<child.length;i++)if(child[i])e.appendChild(child[i]);}
 return e;
}
function row(label,node){
 return el('div',{class:'row'},[el('label',{text:label}),el('div',{class:'ctl'},[node])]);
}
function bindText(input,get,set){
 input.value=get();
 input.addEventListener('input',function(){set(input.value);renderAndSave();});
}
function mkSelect(opts,get,set){
 var s=el('select'),i;
 for(i=0;i<opts.length;i++){var op=el('option',{value:opts[i][0],text:opts[i][1]});s.appendChild(op);}
 s.value=get();
 s.addEventListener('change',function(){set(s.value);renderAndSave();});
 return s;
}
var TYPE_NAME={heading:'章节标题',paragraph:'正文段落',kv:'条目卡',image:'图片',note:'附注',list:'列表',table:'表格',callout:'重点提示',divider:'分割线'};

function rebuildBlocks(){
 var box=$('blocks');box.innerHTML='';
 var dragIdx=-1;
 doc.blocks.forEach(function(b,idx){
  var head=el('div',{class:'blkhead',title:'按住此条拖动可上下排序'},[
   el('span',{class:'grip',text:'⠿'}),
   el('span',{class:'tag',text:TYPE_NAME[b.type]||b.type}),
   el('span',{class:'sp'}),
   mkBtn('↑','上移',function(){moveBlock(idx,-1);}),
   mkBtn('↓','下移',function(){moveBlock(idx,1);}),
   mkBtn('✕','删除',function(){delBlock(idx);},true)
  ]);
  var body=el('div',{class:'blkbody'});
  if(b.type==='heading'){
   var i1=el('input',{type:'text',placeholder:'章节标题文字（编号自动 一、二、三…）'});
   bindText(i1,function(){return b.title;},function(v){b.title=v;});
   body.appendChild(row('标题',i1));
  }else if(b.type==='paragraph'){
   var ta=el('textarea',{placeholder:'正文内容，回车分段'});
   bindText(ta,function(){return b.text;},function(v){b.text=v;});
   body.appendChild(ta);
   body.appendChild(row('对齐',mkSelect([['','跟随版面设置'],['justify','两端对齐'],['left','左对齐'],['center','居中'],['right','右对齐']],function(){return b.align||'';},function(v){b.align=v;})));
   body.appendChild(row('缩进',mkSelect([['','跟随版面设置'],['auto','缩进2字符'],['none','不缩进']],function(){return b.indent||'';},function(v){b.indent=v;})));
  }else if(b.type==='note'){
   var ta2=el('textarea',{style:'min-height:52px'});
   bindText(ta2,function(){return b.text;},function(v){b.text=v;});
   body.appendChild(ta2);
   body.appendChild(row('对齐',mkSelect([['left','左对齐'],['center','居中'],['right','右对齐']],function(){return b.align||'left';},function(v){b.align=v;})));
   body.appendChild(row('缩进',mkSelect([['none','不缩进'],['auto','缩进2字符']],function(){return b.indent||'none';},function(v){b.indent=v;})));
  }else if(b.type==='list'){
   var taL=el('textarea',{placeholder:'每行一条列表项'});
   taL.value=(b.items||[]).join('\n');
   taL.addEventListener('input',function(){b.items=taL.value.replace(/\r/g,'').split('\n');renderAndSave();});
   body.appendChild(taL);
   body.appendChild(row('样式',mkSelect([['0','圆点 •'],['1','数字 1. 2.']],function(){return b.ordered?'1':'0';},function(v){b.ordered=v==='1';})));
  }else if(b.type==='table'){
   var taT=el('textarea',{style:'min-height:90px',placeholder:'第一行为表头；每行一条记录，单元格用 | 分隔\n如：日期 | 值班人 | 电话'});
   taT.value=(b.head||[]).join(' | ')+(b.rows&&b.rows.length?'\n'+b.rows.map(function(r){return (r||[]).join(' | ');}).join('\n'):'');
   taT.addEventListener('input',function(){
    var ls=taT.value.replace(/\r/g,'').split('\n');
    b.head=(ls.length&&ls[0]?ls[0].split('|'):[]).map(function(s){return s.replace(/^\s+|\s+$/g,'');});
    b.rows=ls.slice(1).filter(function(l){return l.replace(/\s|\|/g,'')!=='';}).map(function(l){return l.split('|').map(function(s){return s.replace(/^\s+|\s+$/g,'');});});
    renderAndSave();
   });
   body.appendChild(el('div',{class:'kvnote',text:'提示：第一行为表头（用 | 分隔列），下面每行一条记录；行数不限。'}));
   body.appendChild(taT);
  }else if(b.type==='callout'){
   var taC=el('textarea',{placeholder:'重点提示文字'});
   bindText(taC,function(){return b.text;},function(v){b.text=v;});
   body.appendChild(taC);
   body.appendChild(row('色调',mkSelect([['info','主题色（信息）'],['warn','警示红（重要）']],function(){return b.tone||'info';},function(v){b.tone=v;})));
  }else if(b.type==='divider'){
   body.appendChild(el('div',{class:'kvnote',text:'分割线：在海报中插入一条居中渐变分隔线，无需设置内容。'}));
  }else if(b.type==='kv'){
   body.appendChild(row('对齐',mkSelect([['center','居中（默认）'],['left','左对齐'],['justify','两端对齐'],['right','右对齐']],function(){return b.align||'center';},function(v){b.align=v;})));
   body.appendChild(el('div',{class:'kvnote',text:'每个条目可单独设置对齐与缩进（默认跟随条目卡）：'}));
   (b.items||[]).forEach(function(it,j){
    var lb=el('input',{type:'text',placeholder:'如：上线试运行时间：'});
    bindText(lb,function(){return it.label;},function(v){it.label=v;});
    var vl=el('textarea',{style:'min-height:44px',placeholder:'条目内容'});
    bindText(vl,function(){return it.value;},function(v){it.value=v;});
    var al=mkSelect([['','跟随条目卡'],['center','居中'],['left','左对齐'],['justify','两端对齐'],['right','右对齐']],function(){return it.align||'';},function(v){it.align=v;});
    var ind=mkSelect([['','不缩进'],['2','缩进2字符']],function(){return it.indent||'';},function(v){it.indent=v;});
    var rm=el('button',{class:'rmv',title:'删除该条',text:'×'});
    rm.addEventListener('click',function(){b.items.splice(j,1);renderAndSave();rebuildBlocks();});
    var two=el('div',{class:'row2'},[row('对齐',al),row('缩进',ind)]);
    two.style.marginBottom='7px';
    body.appendChild(el('div',{class:'kvrow'},[rm,row('名目',lb),row('内容',vl),two]));
   });
   var add=el('button',{class:'minibtn',text:'＋添加条目'});
   add.addEventListener('click',function(){b.items=b.items||[];b.items.push({label:'',value:''});renderAndSave();rebuildBlocks();});
   body.appendChild(add);
  }else if(b.type==='image'){
   var th=el('div',{class:'th',id:'thumb'+idx});
   if(b.src)th.style.backgroundImage='url('+b.src+')';
   var fi=el('input',{type:'file',accept:'image/*'});
   fi.addEventListener('change',function(){pickImage(fi,function(dataUrl){b.src=dataUrl;renderAndSave();th.style.backgroundImage='url('+dataUrl+')';});});
   var cap=el('input',{type:'text',placeholder:'图片下方说明文字（可留空）'});
   bindText(cap,function(){return b.caption||'';},function(v){b.caption=v;});
   var wid=el('input',{type:'range',min:'50',max:'100',step:'1',value:String(b.wPct==null?100:b.wPct)});
   var wv=el('span',{class:'val',text:String(b.wPct==null?100:b.wPct)});
   wid.addEventListener('input',function(){b.wPct=parseInt(wid.value,10);wv.textContent=wid.value;renderAndSave();});
   body.appendChild(el('div',{class:'thumbs'},[th,el('div',{class:'hint',text:'支持点击选择文件，或在导出前用 Ctrl+V 直接粘贴截图'})]));
   body.appendChild(row('选择图片',fi));
   body.appendChild(row('图片宽度',el('div',{class:'ctl'},[wid,wv])));
   body.appendChild(row('图说',cap));
  }
  var blk=el('div',{class:'blk'},[head,body]);
  /* 拖拽排序：按住标题条拖动，落点以蓝色横线指示 */
  head.draggable=true;
  head.addEventListener('dragstart',function(e){
   dragIdx=idx;head.style.opacity='0.45';
   try{e.dataTransfer.setData('text/plain',String(idx));e.dataTransfer.effectAllowed='move';}catch(_e){}
  });
  head.addEventListener('dragend',function(){head.style.opacity='';dragIdx=-1;
   var ds=box.querySelectorAll('.blk');for(var di=0;di<ds.length;di++)ds[di].classList.remove('drop-before','drop-after');});
  blk.addEventListener('dragover',function(e){
   if(dragIdx<0)return;
   e.preventDefault();
   if(e.dataTransfer)e.dataTransfer.dropEffect='move';
   var r=blk.getBoundingClientRect();
   var bf=e.clientY<r.top+r.height/2;
   blk.classList.toggle('drop-before',bf);
   blk.classList.toggle('drop-after',!bf);
  });
  blk.addEventListener('dragleave',function(){blk.classList.remove('drop-before','drop-after');});
  blk.addEventListener('drop',function(e){
   e.preventDefault();
   blk.classList.remove('drop-before','drop-after');
   if(dragIdx<0||dragIdx===idx){dragIdx=-1;return;}
   var r=blk.getBoundingClientRect();
   var before=e.clientY<r.top+r.height/2;
   var mv=doc.blocks[dragIdx];
   doc.blocks.splice(dragIdx,1);
   var tgt=before?(idx>dragIdx?idx-1:idx):(idx>dragIdx?idx:idx+1);
   doc.blocks.splice(tgt,0,mv);
   dragIdx=-1;renderAndSave();rebuildBlocks();
  });
  box.appendChild(blk);
 });
}
function mkBtn(sym,title,fn,isDel){
 var b=el('button',{class:'ib'+(isDel?' del':''),title:title,text:sym});
 b.addEventListener('click',fn);return b;
}
function moveBlock(idx,dir){
 var j=idx+dir;if(j<0||j>=doc.blocks.length)return;
 var tmp=doc.blocks[idx];doc.blocks[idx]=doc.blocks[j];doc.blocks[j]=tmp;
 rebuildBlocks();renderAndSave();
}
function delBlock(idx){
 doc.blocks.splice(idx,1);rebuildBlocks();renderAndSave();setStatus('已删除区块（可用“导出方案JSON”提前备份）。');
}
function addBlock(type){
 var b;
 if(type==='heading')b={type:'heading',title:''};
 else if(type==='paragraph')b={type:'paragraph',text:''};
 else if(type==='kv')b={type:'kv',items:[{label:'',value:''}]};
 else if(type==='image')b={type:'image',src:'',caption:'',wPct:100};
 else if(type==='list')b={type:'list',ordered:false,items:['']};
 else if(type==='table')b={type:'table',head:['项目','说明'],rows:[['','']]};
 else if(type==='callout')b={type:'callout',tone:'info',text:''};
 else if(type==='divider')b={type:'divider'};
 else b={type:'note',text:''};
 doc.blocks.push(b);rebuildBlocks();renderAndSave();
 var box=$('blocks');box.scrollTop=box.scrollHeight;
}
var pendingImgFn=null;
function pickImage(input,fn){
 var f=input.files&&input.files[0];if(!f)return;
 readImageFile(f,fn);input.value='';
}
function readImageFile(f,fn){
 var fr=new FileReader();
 fr.onload=function(){
  var src=fr.result,im=new Image();
  im.onload=function(){
   var MAXW=1600,data=src;
   if(im.naturalWidth>MAXW){
    var c2=document.createElement('canvas');
    c2.width=MAXW;c2.height=Math.round(im.naturalHeight*MAXW/im.naturalWidth);
    var g=c2.getContext('2d');g.drawImage(im,0,0,c2.width,c2.height);
    try{data=(f.type==='image/png')?c2.toDataURL('image/png'):c2.toDataURL('image/jpeg',0.9);}
    catch(e){data=src;}
   }
   fn(data);
  };
  im.onerror=function(){setStatus('图片读取失败，请换一张试试。');};
  im.src=src;
 };
 fr.readAsDataURL(f);
}
/* 粘贴截图 */
document.addEventListener('paste',function(ev){
 var items=ev.clipboardData&&ev.clipboardData.items,i,f;
 if(!items)return;
 for(i=0;i<items.length;i++){
  if(items[i].type&&items[i].type.indexOf('image')===0){
   f=items[i].getAsFile();
   if(f){
    ev.preventDefault();
    readImageFile(f,function(dataUrl){
     if(doc.mode==='poster'){
      /* 粘贴到第一个还没图的图版；都有图则覆盖第一个，避免影响其他图版 */
      var p=doc.poster,hs=[],kh;
      for(kh=0;kh<p.blocks.length;kh++)if(p.blocks[kh].k==='hero')hs.push(p.blocks[kh]);
      if(!hs.length){hs.push({k:'hero',src:''});p.blocks.push(hs[0]);}
      var tgt=null,kj;
      for(kj=0;kj<hs.length;kj++)if(!hs[kj].src){tgt=hs[kj];break;}
      if(!tgt)tgt=hs[0];
      tgt.src=dataUrl;buildPosterPanel();renderAndSave();
      setStatus(hs.length>1?'已粘贴到当前图版（共 '+hs.length+' 个图版，各自独立）。':'已粘贴截图到海报图版。');
      return;
     }
     var b=null,gi;
     for(gi=0;gi<doc.blocks.length;gi++)if(doc.blocks[gi].type==='image'&&!doc.blocks[gi].src){b=doc.blocks[gi];break;}
     if(!b){b={type:'image',src:'',caption:'',wPct:100};doc.blocks.push(b);}
     b.src=dataUrl;rebuildBlocks();renderAndSave();setStatus('已粘贴截图到图片区块。');
    });
    break;
   }
  }
 }
});
/* ================= 导出 ================= */
function exportName(ext){
 if(doc.mode==='poster'){
  var pp=doc.poster||defaultPoster(),sp=pSpec(pp);
  var pb=(String(pp.big||'')+(pp.sub?'-'+pp.sub:'')).replace(/[\\\/:*?"<>|\s]+/g,'');
  if(!pb)pb='通知海报';
  return pb.substring(0,24)+'-'+getPTheme(pp.theme).name+'-'+sp.w+'x'+sp.h+'.'+ext;
 }
 var base=(String(doc.title1||'')+String(doc.title2||'')).replace(/[\\\/:*?"<>|\s]+/g,'');
 if(!base)base='通知海报';
 base=base.substring(0,30);
 var t=getTheme(doc.tmpl);
 return base+'-'+t.name.replace(/[\\\/:*?"<>|\s·]+/g,'')+'.'+ext;
}
function downloadData(dataUrl,name){
 var a=document.createElement('a');
 if(typeof a.download==='undefined'){window.open(dataUrl,'_blank');setStatus('浏览器不支持直接下载，请在新页签中右键图片→图片另存为。');return;}
 a.href=dataUrl;a.download=name;document.body.appendChild(a);a.click();document.body.removeChild(a);
}
function doExport(ext){
 var ew=0,eh=0,url='';
 try{
  /* 导出按原始设计尺寸重绘，不受预览缩放影响 */
  render(true);
  ew=cv.width;eh=cv.height;
  url=(ext==='jpg')?cv.toDataURL('image/jpeg',0.92):cv.toDataURL('image/png');
 }catch(e){
  setStatus('导出失败：'+(e&&e.message?e.message:e));
  return;
 }finally{
  /* 无论成功失败都恢复预览尺寸，避免停留在全分辨率状态 */
  render();
 }
 try{
  downloadData(url,exportName(ext));
  setStatus('已导出 '+ext.toUpperCase()+'：'+exportName(ext)+'（尺寸 '+ew+'×'+eh+'，可直接上传内网通知板块）。');
 }catch(e2){setStatus('导出失败：'+(e2&&e2.message?e2.message:e2));}
}

/* ================= 高清导出（本地渲染服务 · 样片版式） ================= */
/* 渲染服务地址：本地 file:// 打开走本机 8787；服务器部署时页面与 /render 同源，走相对路径。
   如只部署渲染服务而网页本地打开，可在页面中预先设置 window.POSTER_RENDER_API 覆盖。 */
var RENDER_API=(typeof window.POSTER_RENDER_API!=='undefined')?window.POSTER_RENDER_API:
 ((location.protocol==='http:'||location.protocol==='https:')?'':'http://127.0.0.1:8787');
function posterHDPayload(p){
 pNorm(p);
 var sp=pEffSpec(p),blocks=[],i,b;
 var lead=pTrim(p.lead||'');
 if(lead)blocks.push({k:'para',text:lead});
 for(i=0;i<p.blocks.length;i++){
  b=p.blocks[i];
  var bw=(b.w===50?50:(b.w===33?33:100)); /* 栅格宽度：100 整行 / 50 半宽 / 33 三分之一 */
  /* 图注 / 区标题 / 图片只取积木级的值：没填写就导出空内容（不再回退默认） */
  if(b.k==='hero')blocks.push({k:'hero',w:bw,img:b.src||'',capL:b.capL||'',capR:b.capR||'',hw:b.hw>0?b.hw:100,showCap:b.showCap!==false});
  else if(b.k==='list')blocks.push({k:'list',w:bw,noStyle:b.noStyle||(b.plain?'none':'num'),hdL:b.hdL||'',hdR:b.hdR||''});
  else if(b.k==='info')blocks.push({k:'info',w:bw});
  else if(b.k==='table')blocks.push({k:'table',w:bw,hd:b.hd||'',head:b.head||'',rows:b.rows||[],colFit:b.colFit||'equal'});
  else if(b.k==='para')blocks.push({k:'para',w:bw,hd:b.hd||'',text:b.text||''});
  else if(b.k==='alert')blocks.push({k:'alert',w:bw,hd:b.hd||'',text:b.text||''});
  else if(b.k==='sign')blocks.push({k:'sign',w:bw,org:b.org||'',date:b.date||''});
 }
 var heroBlk=null,hbi;
 for(hbi=0;hbi<p.blocks.length;hbi++)if(p.blocks[hbi].k==='hero'){heroBlk=p.blocks[hbi];break;}
 var nats=pHeroNats(p,sp),has=pHeroHasImg(p);
 var ph=posterLayout(p,sp,nats,has).H; /* 高度自适应预估，渲染端会按 DOM 实测再校正 */
 var subLines=pSubLines(p,sp); /* 与画布同一组分行的结果，导出端按行插入 <br>，避免两端折行位置不同 */
 return {spec:{w:sp.w,h:ph},theme:p.theme||'deep',style:p.style||'tech',decor:p.decor||'auto',ovr:p.ovr||{},
  /* 自定义配色随载荷下发：渲染端不再依赖本机主题表，预览与高清导出永远一致 */
  themeData:posterThemeExport(getPTheme(p.theme),sp.w,ph),
  eyebrow:p.eyebrow||'',big:p.big||'',bigSize:p.bigSize||0,sub:p.sub||'',subLines:subLines,sub2:p.sub2||'',
  img:'',capL:'',capR:'',
  blocks:blocks,items:p.items||[],info:p.info||[],
  foot:p.foot||[]};
}
function doExportHD(mode){
 var p=doc.poster||defaultPoster(),sp=pSpec(p),btn=$('btnPngHD');
 if(!window.fetch){setStatus('当前浏览器不支持高清导出，已改用普通导出。');doExport('png');return;}
 /* 易拉宝规格（1000×2500 = 80×200cm）：scale 5 出 5000×12500px ≈ 150dpi。
    两个按钮各管一种交付：默认按钮出 JPG（内嵌 dpi 元数据，打印按物理尺寸出图），
    「高清 PNG」按钮出无损 PNG（打印店要求 PNG/TIFF 时用）；竖版海报保持 scale 2 PNG */
 var isE=(sp.w===1000),hdScale=(isE?5:2);
 var lossless=(!isE)||(mode==='png');
 var hdExt=(lossless?'png':'jpg');
 setStatus('正在调用渲染服务生成高清图（首次约 5—20 秒）…');
 btn.disabled=true;
 fetch(RENDER_API+'/render',{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({data:posterHDPayload(p),scale:hdScale,fmt:hdExt,dpi:150})})
 .then(function(r){
  if(!r.ok)return r.text().then(function(t){throw new Error(t||('HTTP '+r.status));});
  /* 服务端可能因缺 Pillow 回退 PNG：按实际返回格式命名，避免扩展名与内容不符 */
  var ct=(r.headers.get('Content-Type')||'');
  return r.blob().then(function(b){return {blob:b,ext:ct.indexOf('jpeg')>=0?'jpg':'png'};});
 })
 .then(function(res){
  var url=URL.createObjectURL(res.blob),name=exportName(res.ext).replace('.'+res.ext,'-高清.'+res.ext);
  downloadData(url,name);
  setTimeout(function(){URL.revokeObjectURL(url);},6000);
  setStatus('已导出高清图：'+name+'（'+sp.w*hdScale+'×'+sp.h*hdScale+
   (isE?(lossless?'，80×200cm 无损 PNG':'，80×200cm @150dpi'):'')+'，与样片同版式）。');
 })
 .catch(function(e){
  setStatus('高清导出失败（'+(e&&e.message?e.message:e)+'）。请确认渲染服务已启动（本地版双击 poster-render.exe / 启动渲染服务.bat；服务器版检查渲染服务状态）；已自动改用普通导出。');
  doExport('png');
 })
 .then(function(){btn.disabled=false;});
}

/* ================= 自定义海报配色（种子编辑 + 派生预览） =================
   种子 = 6-8 个核心色 + 几何参数；全量字段由 02-themes.js 的 derivePosterTheme() 派生。
   编辑过程中以 'preview' 主题实时预览，保存后写入 localStorage 并随方案 JSON 携带。 */
var pEd={editing:false,seed:null,baseId:''};
function pEdClone(o){return JSON.parse(JSON.stringify(o));}
function pEdSnapshot(id){
 var s=pEd.seed?pEdClone(pEd.seed):{};
 s.id=id;
 if(!s.name)s.name='我的配色';
 s.use='自定义配色';
 return s;
}
function pEdCleanupPreview(){
 for(var i=USER_THEMES.length-1;i>=0;i--)if(USER_THEMES[i].id==='preview'){USER_THEMES.splice(i,1);saveUserThemes();}
}
function pEdApply(){ /* 编辑中实时预览：只重绘画布，不重建面板（避免输入框失焦） */
 if(!pEd.editing||!pEd.seed)return;
 registerUserTheme(pEdSnapshot('preview'));
 doc.poster.theme='preview';
 render();save();
}
function pEdStart(blank){
 var p=doc.poster,seed;
 pEdCleanupPreview();
 if(blank){
  seed={name:'我的配色',light:false,c0:'#17507F',c1:'#04101C',ac:'#4FC3F7',ac2:'#7B6CFF',decor:'grid',recStyle:'tech',opt:{}};
  pEd.baseId='';
 }else{
  var src=findUserTheme(p.theme),i,found=null;
  if(!src){for(i=0;i<POSTER_THEMES.length;i++)if(POSTER_THEMES[i].id===p.theme){found=POSTER_THEMES[i];break;}}
  src=src||found;
  if(!src){setStatus('未找到当前配色，请先选择一套配色再编辑。');return;}
  seed={name:(src.name||'我的配色')+(findUserTheme(p.theme)?'':'（自定义）'),light:!!src.light,
   c0:src.c0,c1:src.c1,ac:src.ac,ac2:src.ac2||src.ac,decor:src.decor||'grid',recStyle:src.recStyle||'tech',
   opt:src.opt?pEdClone(src.opt):{}};
  if(src.ink)seed.ink=src.ink;
  /* 几何参数保留（cx/cy/deg/stop）；带颜色的 stops 不带走，全部按新核心色重新派生 */
  if(seed.opt)delete seed.opt.stops;
  pEd.baseId=findUserTheme(p.theme)?p.theme:'';
 }
 pEd.seed=seed;pEd.editing=true;
 buildPosterPanel();
 setStatus('进入配色编辑：左侧改动即时生效，满意后点「保存」。');
}
function pEdSave(asNew){
 if(!pEd.seed)return;
 var keep=(pEd.baseId&&findUserTheme(pEd.baseId))?pEd.baseId:'';
 var id=(asNew||!keep)?('u'+(new Date().getTime())):keep;
 var s=pEdSnapshot(id);
 registerUserTheme(s);
 pEdCleanupPreview();
 var p=doc.poster;
 p.theme=id;p.customSeed=pEdClone(s);p.decor='auto';p.style=s.recStyle||p.style;
 pEd.editing=false;pEd.seed=null;pEd.baseId='';
 buildPosterPanel();renderAndSave();
 setStatus('自定义配色已保存：'+s.name+'。配色随方案 JSON 一起导出，可分享给其他人。');
}
function pEdCancel(){
 var back=(pEd.baseId&&findUserTheme(pEd.baseId))?pEd.baseId:'deep';
 pEdCleanupPreview();
 if(doc.poster.theme==='preview')doc.poster.theme=back;
 pEd.editing=false;pEd.seed=null;pEd.baseId='';
 buildPosterPanel();renderAndSave();
 setStatus('已退出配色编辑。');
}
function pEdDelete(){
 if(!(pEd.baseId&&findUserTheme(pEd.baseId)))return;
 if(!window.confirm('删除自定义配色「'+((pEd.seed&&pEd.seed.name)||'')+'」？'))return;
 removeUserTheme(pEd.baseId);
 pEdCleanupPreview();
 doc.poster.theme='deep';doc.poster.customSeed='';
 pEd.editing=false;pEd.seed=null;pEd.baseId='';
 buildPosterPanel();renderAndSave();
 setStatus('已删除自定义配色。');
}
function pColorRow(label,get,set){ /* 色值 = 原生取色器 + 十六进制输入 */
 var ci=el('input',{type:'color',style:'width:40px;height:26px;padding:0;border:1px solid #d5dde8;background:none;cursor:pointer;border-radius:4px'});
 var ti=el('input',{type:'text',style:'width:82px;margin-left:8px;font-family:Consolas,monospace'});
 var wrap=el('div',{style:'display:flex;align-items:center'});
 wrap.appendChild(ci);wrap.appendChild(ti);
 function paint(){var v=get()||'#000000';ci.value=v;ti.value=v;}
 function apply(v){
  v=String(v||'').trim();
  if(/^#[0-9a-fA-F]{6}$/.test(v)||/^#[0-9a-fA-F]{3}$/.test(v)){
   if(v.length===4)v='#'+v.charAt(1)+v.charAt(1)+v.charAt(2)+v.charAt(2)+v.charAt(3)+v.charAt(3);
   v=v.toUpperCase();
   set(v);paint();pEdApply();
  }
 }
 ci.addEventListener('input',function(){apply(ci.value);});
 ti.addEventListener('change',function(){apply(ti.value);});
 paint();
 return row(label,wrap);
}
function pEdSelectRow(label,opts,get,set){
 var s=el('select',{class:'inp'});
 for(var i=0;i<opts.length;i++)s.appendChild(el('option',{value:opts[i][0],text:opts[i][1]}));
 s.value=String(get());
 if(s.selectedIndex<0)s.selectedIndex=0;
 s.addEventListener('change',function(){set(s.value);pEdApply();});
 return row(label,s);
}
function pEdExport(){
 try{
  var data=(pEd.editing&&pEd.seed)?[pEdSnapshot(pEd.baseId||'u0')]:USER_THEMES;
  if(!data.length){setStatus('还没有可导出的自定义配色。');return;}
  var blob=new Blob([JSON.stringify(data)],{type:'application/json'});
  var url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='自定义配色.json';
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  setTimeout(function(){URL.revokeObjectURL(url);},2000);
  setStatus('已导出'+(pEd.editing?'当前':'全部 '+data.length+' 套')+'自定义配色 JSON。');
 }catch(e){setStatus('导出失败：'+e.message);}
}
function pEdImportFile(input){
 var f=input.files&&input.files[0];if(!f)return;input.value='';
 var fr=new FileReader();
 fr.onload=function(){
  try{
   var o=JSON.parse(fr.result),arr=(o&&o.length!==undefined&&o.join)?o:[o],n=0,i,s2;
   for(i=0;i<arr.length;i++){
    s2=arr[i];
    if(!s2||!s2.c0||!s2.ac)continue;
    if(!s2.id||findUserTheme(s2.id))s2.id='u'+(new Date().getTime())+i;
    s2.use='自定义配色';
    if(!s2.name)s2.name='导入配色';
    registerUserTheme(s2);n++;
   }
   buildPosterPanel();
   setStatus('已导入 '+n+' 套自定义配色。');
  }catch(e){setStatus('导入失败：不是本工具导出的配色 JSON。');}
 };
 fr.readAsText(f,'utf-8');
}

/* ================= 风格面板 ================= */
function buildThemePanel(){
 var box=$('themes');box.innerHTML='';
 THEMES.forEach(function(t){
  var sw=el('div',{class:'sw'});
  sw.style.background='linear-gradient(135deg,'+t.header[0]+' 20%,'+t.accent+')';
  var b=el('button',{class:'tbtn'+(doc.tmpl===t.id?' on':''),title:t.name+'｜'+t.use},[
   sw,
   el('div',{class:'tn',text:t.name}),
   el('div',{class:'tt',text:t.use})
  ]);
  b.addEventListener('click',function(){
   doc.tmpl=t.id;doc.accent='';
   $('fAccent').value=t.accent;
   buildThemePanel();renderAndSave();
   setStatus('已切换风格：'+t.name+'（'+t.use+'）');
  });
  box.appendChild(b);
 });
}

/* ================= 海报面板 ================= */
function pField(obj,key,ph){
 var i=el('input',{type:'text',placeholder:ph||''});
 bindText(i,function(){return obj[key]||'';},function(v){obj[key]=v;});
 return i;
}
function pArea(obj,key,ph,h){
 var t=el('textarea',{placeholder:ph||''});
 if(h)t.style.minHeight=h;
 bindText(t,function(){return obj[key]||'';},function(v){obj[key]=v;});
 return t;
}
/* 数值覆盖项：空/0 = 用默认值（与 p.ovr 覆盖层一致） */
function pNum(obj,key,ph,min,max){
 var i=el('input',{type:'number',min:String(min||0),max:String(max||999),step:'1',placeholder:ph||'默认'});
 if(obj[key]>0)i.value=obj[key];
 i.addEventListener('input',function(){
  var n=parseInt(i.value,10);obj[key]=(n>0?n:0);renderAndSave();
 });
 return i;
}
function pNewBlock(k){
 if(k==='table')return {k:'table',hd:'',head:'列1 | 列2',rows:[['','']]};
 if(k==='list')return {k:'list',plain:false,hdL:'',hdR:''};
 if(k==='para')return {k:'para',hd:'',text:''};
 if(k==='alert')return {k:'alert',hd:'',text:''};
 if(k==='sign')return {k:'sign',org:'',date:''};
 if(k==='info')return {k:'info'};
 return {k:'hero',src:'',capL:'',capR:''};
}
function pMoveBlock(idx,dir){
 var p=doc.poster,arr=p.blocks,j=idx+dir;
 if(j<0||j>=arr.length)return;
 var t=arr[idx];arr[idx]=arr[j];arr[j]=t;
 buildPosterPanel();renderAndSave();
}
function pDelBlock(idx){
 var p=doc.poster;p.blocks.splice(idx,1);buildPosterPanel();renderAndSave();
 setStatus('已删除内容积木（可用“导出方案JSON”提前备份）。');
}
function pAddPosterBlock(k){
 var p=doc.poster;p.blocks=p.blocks||[];p.blocks.push(pNewBlock(k));
 buildPosterPanel();renderAndSave();
 var box=$('posterPanel');if(box)box.scrollTop=box.scrollHeight;
}
function buildPosterPanel(){
 var box=$('posterPanel');if(!box)return;
 var p=doc.poster||(doc.poster=defaultPoster());
 pNorm(p);p.items=p.items||[];p.info=p.info||[];p.foot=p.foot||[];
 box.innerHTML='';
 /* 一、通知类型 */
 var g0=el('div',{class:'grp'},[el('h3',{text:'一、通知类型（一键套用）'})]);
 var tg=el('div',{class:'themes'});
 PTYPES.forEach(function(t){
  var b=el('button',{class:'tbtn'+(p.type===t.id?' on':''),title:t.name+'｜'+t.use},[
   el('div',{class:'tn',text:t.name}),
   el('div',{style:'font-size:10px;color:#7b8ba1;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;',text:t.use})]);
  b.addEventListener('click',function(){applyPosterType(t.id);});
  tg.appendChild(b);
 });
 g0.appendChild(tg);box.appendChild(g0);
 /* 二、配色：内置种子 + 用户自定义（同一套种子/派生机制） */
 var g1=el('div',{class:'grp'},[el('h3',{text:'二、海报配色（内置 ＋ 自定义）'})]);
 var grid=el('div',{class:'themes'});
 var ALL_SEEDS=POSTER_THEMES.concat(USER_THEMES);
 ALL_SEEDS.forEach(function(t){
  var sw=el('div',{class:'sw'});
  sw.style.background='linear-gradient(135deg,'+t.c0+','+t.c1+')';
  sw.style.boxShadow='inset 0 -3px 0 '+t.ac;
  var isUser=!!findUserTheme(t.id);
  var b=el('button',{class:'tbtn'+(p.theme===t.id?' on':''),title:t.name+'｜'+t.use},[
   sw,el('div',{class:'tn',text:(isUser?'★ ':'')+t.name}),el('div',{class:'tt',text:t.use})]);
  b.addEventListener('click',function(){
   if(pEd.editing){pEdCleanupPreview();pEd.editing=false;pEd.seed=null;pEd.baseId='';}
   p.theme=t.id;
   if(isUser)p.customSeed=pEdClone(t);else p.customSeed='';
   /* 自动套用该配色的推荐组合（装饰+版式），用户可再手动调整 */
   p.decor='auto';p.style=t.recStyle||p.style;
   buildPosterPanel();renderAndSave();
   var dn=pDecorName(t.decor);
   setStatus('已切换配色：'+t.name+'，并套用推荐组合（装饰：'+dn+' ＋ 版式：'+pStyleName(t.recStyle)+'）。可在下方手动改装饰与版式。');
 });
  grid.appendChild(b);
 });
 g1.appendChild(grid);
 /* 工具条：新建 / 以当前配色为基础编辑 / 导入 / 导出 */
 var tb=el('div',{class:'ctl styles'});
 function tbBtn(txt,fn){var x=el('button',{class:'minibtn',text:txt});x.addEventListener('click',fn);tb.appendChild(x);return x;}
 tbBtn('＋ 新建配色',function(){pEdStart(true);});
 tbBtn('✎ 编辑当前配色',function(){pEdStart(false);});
 var imp=el('input',{type:'file',accept:'application/json,.json',style:'display:none'});
 imp.addEventListener('change',function(){pEdImportFile(imp);});
 tbBtn('导入',function(){imp.click();});
 tbBtn('导出',function(){pEdExport();});
 g1.appendChild(tb);
 g1.appendChild(el('div',{class:'hint',text:'自定义配色与内置配色同一机制：改 5—6 个核心色，描边 / 光晕 / 面板 / 对比度由派生引擎自动配好。「编辑当前配色」以内置或自定义配色为基础另存。'}));
 box.appendChild(g1);
 /* 二·补：背景装饰（与配色/版式解耦；auto=跟配色推荐走） */
 var DECOR_OPTS=[['auto','跟随配色推荐'],['grid','网格主环（科技）'],['stars','星空光泡（璀璨）'],
  ['rays','放射光芒（庆典）'],['halftone','波普点阵（活泼）'],['waves','波浪光带（柔和）'],['none','极简无装饰']];
 function pDecorName(d){for(var i2=0;i2<DECOR_OPTS.length;i2++)if(DECOR_OPTS[i2][0]===d)return DECOR_OPTS[i2][1];return d;}
 var PSTYLE_OPTS=[
  ['tech','科技风（默认）','发光圆点眉标/网格环/玻璃面板图版/大编号竖线'],
  ['gala','璀璨渐变风','光晕圆点/渐变大字/发光细线/渐变徽章/渐变描边图版'],
  ['editorial','杂志编辑风','短横线眉标/通栏细线/整宽无编号/短色条节奏'],
  ['card','简报卡片风','实色圆角卡片/左侧强调竖条/小方块编号/信息分区清晰'],
  ['official','公文红头风','居中标题（限宽）/通栏粗主线+细副线/三线表/庄重正式'],
  ['bold','冲击大字风','粗竖条眉标/反白色带副标题/大方块编号/粗描边图版'],
  ['ink','国风雅致风','宣纸托裱图版/大写汉字编号/虚线分隔/页边印章'],
  ['frame','线框工程风','直角双线框积木/方框编号/页头四角角标'],
  ['pop','活泼拼贴风','胶囊眉标/硬阴影大字/硬影圆徽章/贴纸图版'],
  ['soft','柔光渐变风','淡底胶囊眉标/渐变大字/亮面柔影卡片/渐变徽章']];
 function pStyleName(st){for(var i4=0;i4<PSTYLE_OPTS.length;i4++)if(PSTYLE_OPTS[i4][0]===st)return PSTYLE_OPTS[i4][1];return '科技风';}
 /* ---- 自定义配色编辑器（改动即时预览，保存写入本机并随方案携带） ---- */
 if(pEd.editing&&pEd.seed){
  var ed=el('div',{class:'blk',style:'margin-top:10px'});
  var edBody=el('div',{class:'blkbody'});
  var nm=el('input',{type:'text',placeholder:'配色名称'});
  nm.value=pEd.seed.name||'';
  nm.addEventListener('input',function(){pEd.seed.name=nm.value;save();});
  edBody.appendChild(row('名称',nm));
  edBody.appendChild(pEdSelectRow('基调',[['d','深色背景'],['l','浅色背景']],
   function(){return pEd.seed.light?'l':'d';},
   function(v){pEd.seed.light=(v==='l');pEdApply();buildPosterPanel();}));
  edBody.appendChild(pColorRow('背景主色',function(){return pEd.seed.c0;},function(v){pEd.seed.c0=v;}));
  edBody.appendChild(pColorRow('背景深色',function(){return pEd.seed.c1;},function(v){pEd.seed.c1=v;}));
  edBody.appendChild(pColorRow('强调色',function(){return pEd.seed.ac;},function(v){pEd.seed.ac=v;}));
  edBody.appendChild(pColorRow('强调色 2',function(){return pEd.seed.ac2||pEd.seed.ac;},function(v){pEd.seed.ac2=v;}));
  if(pEd.seed.light)edBody.appendChild(pColorRow('文字色',function(){return pEd.seed.ink||'#0B2540';},function(v){pEd.seed.ink=v;}));
  /* 装饰 / 版式：编辑器内改动直接应用到当前文档（版式即用所选值；装饰回到「自动跟随配色」） */
  edBody.appendChild(pEdSelectRow('装饰',DECOR_OPTS,function(){return pEd.seed.decor||'grid';},
   function(v){pEd.seed.decor=v;doc.poster.decor='auto';pEdApply();buildPosterPanel();}));
  edBody.appendChild(pEdSelectRow('推荐版式',PSTYLE_OPTS.map(function(o){return [o[0],o[1]];}),
   function(){return pEd.seed.recStyle||'tech';},
   function(v){pEd.seed.recStyle=v;doc.poster.style=v;pEdApply();buildPosterPanel();}));
  /* 图片取色：主视觉 / LOGO → 自动基调与强调色 */
  var pfi=el('input',{type:'file',accept:'image/*',style:'display:none'});
  pfi.addEventListener('change',function(){
   var f=pfi.files&&pfi.files[0];if(!f)return;pfi.value='';
   var fr=new FileReader();
   fr.onload=function(){
    var im=new Image();
    im.onload=function(){
     var s2=paletteFromImage(im);
     if(!s2){setStatus('图片取色失败，请换一张试试。');return;}
     pEd.seed.light=s2.light;pEd.seed.c0=s2.c0;pEd.seed.c1=s2.c1;
     pEd.seed.ac=s2.ac;pEd.seed.ac2=s2.ac2;
     if(s2.light)pEd.seed.ink=s2.ink;
     pEdApply();buildPosterPanel();
     setStatus('已从图片提取基调与强调色，可继续微调。');
    };
    im.onerror=function(){setStatus('图片读取失败。');};
    im.src=fr.result;
   };
   fr.readAsDataURL(f);
  });
  edBody.appendChild(row('图片取色',pfi));
  edBody.appendChild(el('div',{class:'hint',text:'选一张主视觉图 / LOGO，自动提取背景基调与强调色，再手动微调。'}));
  var edBtns=el('div',{class:'ctl styles'});
  function edBtn(txt,fn){var x=el('button',{class:'minibtn',text:txt});x.addEventListener('click',fn);edBtns.appendChild(x);}
  edBtn('✔ 保存',function(){pEdSave(false);});
  edBtn('另存为新配色',function(){pEdSave(true);});
  if(pEd.baseId&&findUserTheme(pEd.baseId))edBtn('删除',function(){pEdDelete();});
  edBtn('取消',function(){pEdCancel();});
  edBody.appendChild(edBtns);
  edBody.appendChild(el('div',{class:'hint',text:'编辑期间以「预览」配色实时生效；保存后写入本机，并随方案 JSON 一起携带（分享后他人无需重建配色）。'}));
  ed.appendChild(el('div',{class:'blkhead'},[el('span',{class:'tag',text:'编辑配色：'+(pEd.seed.name||'')}),el('span',{class:'sp'})]));
  ed.appendChild(edBody);
  g1.appendChild(ed);
 }
 var gd=el('div',{class:'grp'},[el('h3',{text:'背景装饰（跟配色走，可换）'})]);
 var dSel=el('select',{class:'inp'});
 DECOR_OPTS.forEach(function(o3){
  var op=el('option',{value:o3[0],text:o3[1]});
  if((p.decor||'auto')===o3[0])op.selected=true;
  dSel.appendChild(op);
 });
 dSel.addEventListener('change',function(){p.decor=dSel.value;renderAndSave();setStatus('背景装饰：'+pDecorName(dSel.value));});
 gd.appendChild(row('装饰包',dSel));
 gd.appendChild(el('div',{class:'hint',text:'装饰颜色全部取自当前配色（含第二强调色）。切换配色会自动套用该配色推荐的装饰与版式，此处可再手动改。'}));
 box.appendChild(gd);
 /* 二·补：版式风格（与配色解耦） */
 var gs=el('div',{class:'grp'},[el('h3',{text:'版式风格'})]);
 var stWrap=el('div',{class:'ctl styles'});
 PSTYLE_OPTS.forEach(function(o2){
  var bt=el('button',{class:'minibtn'+(pStyle(p)===o2[0]?' on':''),title:o2[2],text:o2[1]});
  bt.addEventListener('click',function(){
   p.style=o2[0];buildPosterPanel();renderAndSave();
   setStatus('版式风格：'+o2[1]);
  });
  stWrap.appendChild(bt);
 });
 gs.appendChild(row('风格',stWrap));
 gs.appendChild(el('div',{class:'hint',text:'风格与配色、装饰互相独立：21 套配色 × 7 种装饰 × 10 种版式自由组合。切换配色时会自动套用推荐组合（推荐组合仅含科技/璀璨/编辑三种，其余可在上方按钮手动选）。'}));
 box.appendChild(gs);
 /* 三、标题文案 */
 var g2=el('div',{class:'grp'},[el('h3',{text:'三、标题文案'})]);
 g2.appendChild(row('眉标',pField(p,'eyebrow','如：新时代质量管理体系 / 信息档案部')));
 g2.appendChild(row('大字',pField(p,'big','如：NQMS（建议 2—5 个字符）')));
 var bsz=el('input',{type:'number',min:'0',max:'280',step:'1',placeholder:'自动',
  title:'填 0 或留空 = 自动（超宽时仍会自动收缩）；填具体数值 = 指定大字字号（px）'});
 bsz.value=p.bigSize||'';
 bsz.addEventListener('input',function(){
  var v=parseInt(bsz.value,10);
  p.bigSize=(v>0?v:0);
  renderAndSave();
 });
 g2.appendChild(row('大字字号(px)',bsz));
 g2.appendChild(row('主标题',pField(p,'sub','如：落地项目进展')));
 g2.appendChild(row('副标题',pField(p,'sub2','如：可视化看板 · 上线试运行')));
 var leadTa=el('textarea',{placeholder:'导语段落（可选）：标题下的一段说明文字，预览与高清导出均显示',style:'min-height:58px'});
 bindText(leadTa,function(){return p.lead||'';},function(v){p.lead=v;});
 g2.appendChild(row('导语',leadTa));
 box.appendChild(g2);
 /* 四、内容积木 */
 var g3=el('div',{class:'grp'},[el('h3',{text:'四、内容积木（可增删、上下移动）'})]);
 g3.appendChild(el('div',{class:'hint',text:'预览图中也能直接编辑：单击积木选中并定位到这里；拖动积木调整顺序（拖到另一块左/右会自动并排）；拖积木左右边缘可在 整行 / 1/2 / 1/3 宽度间吸附。'}));
 p.blocks.forEach(function(b,idx){
  var head=el('div',{class:'blkhead'},[
   el('span',{class:'grip',text:'⠿'}),
   el('span',{class:'tag',text:PBLOCK_NAME[b.k]||b.k}),
   el('span',{class:'sp'}),
   mkBtn('↑','上移',function(){pMoveBlock(idx,-1);}),
   mkBtn('↓','下移',function(){pMoveBlock(idx,1);}),
   mkBtn('✕','删除',function(){pDelBlock(idx);},true)
  ]);
  var body=el('div',{class:'blkbody'});
  /* 栅格宽度：相邻积木宽度累加 ≤100% 时自动并排成一行（行内等高拉伸） */
  var wSel=el('select',{title:'栅格宽度：同一行相邻积木宽度累加不超过 100% 时自动并排'});
  [[100,'整行 100%（默认）'],[50,'1/2 行'],[33,'1/3 行']].forEach(function(o2){
   wSel.appendChild(el('option',{value:String(o2[0]),text:o2[1]}));
  });
  wSel.value=String(b.w===50?50:(b.w===33?33:100));
  wSel.addEventListener('change',function(){b.w=parseInt(wSel.value,10)||100;renderAndSave();});
  body.appendChild(row('栅格宽度',wSel));
  if(b.k==='hero'){
   /* 每个图版积木各自一张图（b.src），互不影响 */
   var th=el('div',{class:'th'});
   if(b.src)th.style.backgroundImage='url('+b.src+')';
   var fi=el('input',{type:'file',accept:'image/*'});
   fi.addEventListener('change',function(){pickImage(fi,function(u){b.src=u;buildPosterPanel();renderAndSave();setStatus('已更新本图版图片。');});});
   var clr=el('button',{class:'minibtn',text:'清除本图版图片'});
   clr.addEventListener('click',function(){b.src='';buildPosterPanel();renderAndSave();setStatus('已清除本图版图片。');});
   body.appendChild(el('div',{class:'thumbs'},[th,el('div',{class:'hint',text:'本图版独立图片（看板截图、产品图、照片等），建议宽度 ≥1000px；也可 Ctrl+V 粘贴。只影响当前图版。'})]));
   body.appendChild(row('选择图片',fi));
   body.appendChild(row('操作',clr));
   var hwSel=el('select');
   [[100,'100%（默认）'],[90,'90%'],[80,'80%'],[70,'70%'],[60,'60%']].forEach(function(o2){
    hwSel.appendChild(el('option',{value:String(o2[0]),text:o2[1]}));
   });
   hwSel.value=String(b.hw>0?b.hw:100);
   hwSel.addEventListener('change',function(){b.hw=parseInt(hwSel.value,10)||100;renderAndSave();});
   body.appendChild(row('图宽',hwSel));
   var capCb=el('input',{type:'checkbox'});
   capCb.checked=b.showCap!==false;
   capCb.addEventListener('change',function(){b.showCap=capCb.checked;renderAndSave();});
   body.appendChild(row('图注',el('span',{class:'ctl'},[capCb,el('span',{style:'font-size:12px;color:#5a6b83;margin-left:6px;',text:'显示图注（勾选 = 显示）'})])));
   body.appendChild(row('图注左',pField(b,'capL','如：NQMS 可视化看板 / 界面预览')));
   body.appendChild(row('图注右',pField(b,'capR','如：DASHBOARD PREVIEW')));
  }else if(b.k==='list'){
   body.appendChild(row('区标题左',pField(b,'hdL','如：核心能力 / CORE CAPABILITY')));
   body.appendChild(row('区标题右',pField(b,'hdR','如：三类能力 · 一个入口')));
   var nsSel=el('select');
   [['num','大编号（默认）'],['dot','圆点'],['none','无编号（整宽排列）']].forEach(function(o2){
    nsSel.appendChild(el('option',{value:o2[0],text:o2[1]}));
   });
   nsSel.value=b.noStyle||(b.plain?'none':'num');
   nsSel.addEventListener('change',function(){b.noStyle=nsSel.value;b.plain=(nsSel.value==='none');renderAndSave();});
   body.appendChild(row('编号样式',nsSel));
   p.items.forEach(function(it,j){
    var rm=el('button',{class:'rmv',title:'删除该条',text:'×'});
    rm.addEventListener('click',function(){p.items.splice(j,1);buildPosterPanel();renderAndSave();});
    body.appendChild(el('div',{class:'kvrow'},[rm,
     row('标题',pField(it,'t','如：问题闭环')),
     row('说明',pArea(it,'d','一句话说明，建议 20—40 字','44px'))]));
   });
   var add1=el('button',{class:'minibtn',text:'＋添加一条'});
   add1.addEventListener('click',function(){p.items.push({t:'',d:''});buildPosterPanel();renderAndSave();});
   body.appendChild(add1);
  }else if(b.k==='table'){
   body.appendChild(row('区标题',pField(b,'hd','如：值班安排 / DUTY SCHEDULE')));
   body.appendChild(row('表头',pField(b,'head','如：日期 | 值班人 | 电话')));
   var cfSel=el('select');
   [['equal','均分列宽（默认）'],['auto','按内容自适应']].forEach(function(o2){
    cfSel.appendChild(el('option',{value:o2[0],text:o2[1]}));
   });
   cfSel.value=b.colFit||'equal';
   cfSel.addEventListener('change',function(){b.colFit=cfSel.value;renderAndSave();});
   body.appendChild(row('列宽',cfSel));
   var taT=el('textarea',{style:'min-height:90px',placeholder:'每行一条记录，单元格用 | 分隔\n如：11-10 周一 | 张伟 | 8301'});
   bindText(taT,function(){return (b.rows||[]).map(function(r){return r.join(' | ');}).join('\n');},function(v){
    b.rows=String(v).replace(/\r/g,'').split('\n').filter(function(l){return l.replace(/\s|\|/g,'')!=='';}).map(function(l){return l.split('|').map(pTrim);});
   });
   body.appendChild(el('div',{class:'hint',text:'每行一条记录，用 | 分列；表头单列在“表头”输入框，列宽自动均分。'}));
   body.appendChild(taT);
   var addR=el('button',{class:'minibtn',text:'＋添加一行'});
   addR.addEventListener('click',function(){
    var n=pTblCols(b).length,row=[];
    for(var i2=0;i2<n;i2++)row.push('');
    b.rows=b.rows||[];b.rows.push(row);buildPosterPanel();renderAndSave();
   });
   body.appendChild(addR);
  }else if(b.k==='para'){
   body.appendChild(row('区标题',pField(b,'hd','可留空')));
   body.appendChild(pArea(b,'text','正文内容，回车分段'));
  }else if(b.k==='alert'){
   body.appendChild(row('区标题',pField(b,'hd','如：保密红线')));
   body.appendChild(pArea(b,'text','提示 / 警示文字，回车分段'));
  }else if(b.k==='sign'){
   body.appendChild(row('单位',pField(b,'org','如：中共××研究所委员会')));
   body.appendChild(row('日期',pField(b,'date','如：2026 年 11 月 9 日')));
  }else if(b.k==='info'){
   p.info.forEach(function(r,j){
    var rm=el('button',{class:'rmv',title:'删除该条',text:'×'});
    rm.addEventListener('click',function(){p.info.splice(j,1);buildPosterPanel();renderAndSave();});
    body.appendChild(el('div',{class:'kvrow'},[rm,
     row('标签',pField(r,'k','如：TRIAL')),
     row('内容',pArea(r,'v','如：2026 年 10 月 22 日','44px'))]));
   });
   var add2=el('button',{class:'minibtn',text:'＋添加一条信息'});
   add2.addEventListener('click',function(){p.info.push({k:'',v:''});buildPosterPanel();renderAndSave();});
   body.appendChild(add2);
  }
  g3.appendChild(el('div',{class:'blk','data-bi':String(idx)},[head,body]));
 });
 var sel=el('select');
 PBLOCK_ORDER.forEach(function(k){sel.appendChild(el('option',{value:k,text:PBLOCK_NAME[k]}));});
 var addB=el('button',{class:'minibtn',text:'＋添加积木',style:'flex:none;margin-left:8px;'});
 addB.addEventListener('click',function(){pAddPosterBlock(sel.value);});
 g3.appendChild(el('div',{class:'row2'},[sel,addB]));
 box.appendChild(g3);
 /* 五、页脚 */
 var g4=el('div',{class:'grp'},[el('h3',{text:'五、页脚（最多 3 组）'})]);
 p.foot.forEach(function(f,j){
  var rm=el('button',{class:'rmv',title:'删除该组',text:'×'});
  rm.addEventListener('click',function(){p.foot.splice(j,1);buildPosterPanel();renderAndSave();});
  g4.appendChild(el('div',{class:'kvrow'},[rm,
   row('标签',pField(f,'k','如：发布')),
   row('内容',pField(f,'v','如：信息档案部'))]));
 });
 var add3=el('button',{class:'minibtn',text:'＋添加一组'});
 add3.addEventListener('click',function(){p.foot.push({k:'',v:''});buildPosterPanel();renderAndSave();});
 g4.appendChild(add3);
 box.appendChild(g4);
 /* 高级设置：字号 + 版面微调（0 / 留空 = 默认值） */
 var g5=el('div',{class:'grp'},[el('h3',{text:'字号与版面（留空 = 默认）'})]);
 var ovr=p.ovr||(p.ovr={});
 var dv=pSpec(p);
 g5.appendChild(el('div',{class:'hint',text:'所有文字都可单独指定字号（px）。大字字号在「三、标题文案」里设置；留空或 0 = 用当前规格默认值。'}));
 g5.appendChild(row('眉标字号',pNum(ovr,'eyebrow','默认 '+dv.eyebrow,6,60)));
 g5.appendChild(row('主标题字号',pNum(ovr,'sub','默认 '+dv.sub,10,160)));
 g5.appendChild(row('副标题字号',pNum(ovr,'sub2','默认 '+dv.sub2,6,80)));
 g5.appendChild(row('图注字号',pNum(ovr,'cap','默认 '+dv.cap,6,40)));
 g5.appendChild(row('小节标题字号',pNum(ovr,'capHd','默认 '+dv.capHd,6,40)));
 g5.appendChild(row('编号字号',pNum(ovr,'idxNo','默认 '+dv.idxNo,10,180)));
 g5.appendChild(row('条目标题字号',pNum(ovr,'idxH3','默认 '+dv.idxH3,8,90)));
 g5.appendChild(row('正文字号',pNum(ovr,'idxP','默认 '+dv.idxP,8,60)));
 g5.appendChild(row('信息条字号',pNum(ovr,'info','默认 '+dv.info,8,60)));
 g5.appendChild(row('信息条标签字号',pNum(ovr,'infoK','默认 '+dv.infoK,6,40)));
 g5.appendChild(row('页脚字号',pNum(ovr,'footV','默认 '+dv.footV,8,60)));
 g5.appendChild(row('页脚标签字号',pNum(ovr,'footK','默认 '+dv.footK,6,40)));
 g5.appendChild(row('左右边距(px)',pNum(ovr,'padX','默认 '+dv.padX,20,140)));
 g5.appendChild(row('积木间距(px)',pNum(ovr,'minGap','默认 '+dv.minGap,8,120)));
 g5.appendChild(el('div',{class:'hint',text:'大字号可能触发正文放大或海报增高，与默认策略一致；编号字号会自动放宽编号列宽。'}));
 box.appendChild(g5);
 pOvPanelSel(false);
}
/* ================= 预览拖动编辑（排序 + 拖边缘改宽度） ================= */
/* 覆盖层画在 #cv 之上（同一尺寸），只负责选中框 / 拖放指示线 / 边缘手柄；
   不是画布内容，导出 PNG 直接读 #cv，不会被带出。
   交互范围：单击积木 = 选中并在右侧面板定位；拖动积木 = 调整顺序，落点在某块
   左/右则自动并排（两块改为 1/2 行）；拖左右边缘 = 在 整行 / 1/2 / 1/3 三档吸附。 */
var pOv=null,pOvCtx=null,pOvWrap=null,pSel=-1,pDrag=null,pOvRaf=0;
function pOvInit(){
 var stage=$('stage'),cvs=$('cv');
 if(!stage||!cvs||pOv)return;
 var wrap=document.createElement('div');
 wrap.id='cvWrap';
 wrap.style.cssText='position:relative;display:inline-block;line-height:0;max-width:100%;';
 stage.insertBefore(wrap,cvs);
 wrap.appendChild(cvs);
 var ov=document.createElement('canvas');
 ov.id='cvov';
 ov.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;cursor:default;touch-action:none;';
 wrap.appendChild(ov);
 pOvWrap=wrap;pOv=ov;pOvCtx=ov.getContext('2d');
 ov.addEventListener('pointerdown',pOvDown);
 ov.addEventListener('pointermove',pOvMove);
 ov.addEventListener('pointerup',pOvUp);
 ov.addEventListener('pointercancel',pOvUp);
 ov.addEventListener('pointerleave',function(){if(!pDrag&&pOv)pOv.style.cursor='default';});
}
function pOvPt(e){
 var L=window.__pL,r=pOv.getBoundingClientRect();
 return {x:(e.clientX-r.left)*(L?L.W:1)/Math.max(1,r.width),
         y:(e.clientY-r.top)*(L?L.H:1)/Math.max(1,r.height)};
}
function pOvHit(px,py){
 var L=window.__pL;if(!L)return null;
 for(var i=L.blocks.length-1;i>=0;i--){
  var b=L.blocks[i],h=Math.max(b.h||0,b.rowH||0);
  if(px>=b.cx-3&&px<=b.cx+b.cwpx+3&&py>=b.py-3&&py<=b.py+h+3)return {b:b,x:b.cx,y:b.py,w:b.cwpx,h:h};
 }
 return null;
}
/* 边缘判定：左右各 16 个海报像素内为“改宽度”手柄 */
function pOvEdge(hit,px){
 var z=Math.min(16,hit.w*0.14);
 if(px-hit.x<=z)return 'left';
 if(hit.x+hit.w-px<=z)return 'right';
 return '';
}
function pOvWLabel(w){return w===50?'1/2 行':(w===33?'1/3 行':'整行');}
/* 右侧面板定位：给对应积木卡加高亮，必要时滚动到可视区 */
function pOvPanelSel(scroll){
 var box=$('posterPanel');if(!box)return;
 var ns=box.querySelectorAll('.blk'),i;
 for(i=0;i<ns.length;i++){
  var on=pSel>=0&&parseInt(ns[i].getAttribute('data-bi'),10)===pSel;
  if(on)ns[i].classList.add('sel');else ns[i].classList.remove('sel');
  if(on&&scroll&&ns[i].scrollIntoView)ns[i].scrollIntoView({block:'nearest'});
 }
}
function pOvSync(){
 if(!pOv)return;
 var cvs=$('cv'),L=window.__pL;
 if(doc.mode!=='poster'||!L||window.__pFull){
  pOv.style.display='none';
  if(doc.mode!=='poster'){pSel=-1;pDrag=null;pOvPanelSel(false);}
  return;
 }
 if(pSel>=0&&(!doc.poster||!doc.poster.blocks[pSel]))pSel=-1;
 pOv.style.display='';
 if(pOv.width!==cvs.width||pOv.height!==cvs.height){pOv.width=cvs.width;pOv.height=cvs.height;}
 pOvDraw();
}
function pOvDraw(){
 if(!pOv)return;
 var c=pOvCtx,L=window.__pL;
 c.setTransform(1,0,0,1,0,0);
 c.clearRect(0,0,pOv.width,pOv.height);
 if(!L||doc.mode!=='poster')return;
 var kx=pOv.width/L.W,ky=pOv.height/L.H;
 c.setTransform(kx,0,0,ky,0,0);
 var i,b,sel=null;
 for(i=0;i<L.blocks.length;i++)if(L.blocks[i].bi===pSel){sel=L.blocks[i];break;}
 if(sel){
  var bh=Math.max(sel.h||0,sel.rowH||0);
  c.save();
  c.globalAlpha=(pDrag&&pDrag.mode==='move')?0.6:1;
  c.strokeStyle='#2f7ef0';c.lineWidth=3;
  pRound(c,sel.cx-4,sel.py-4,sel.cwpx+8,bh+8,10);c.stroke();
  c.strokeStyle='rgba(255,255,255,0.9)';c.lineWidth=1;
  pRound(c,sel.cx-4,sel.py-4,sel.cwpx+8,bh+8,10);c.stroke();
  /* 左右边缘手柄 */
  var hh=Math.min(120,Math.max(46,bh*0.42)),hy=sel.py+bh/2-hh/2;
  c.fillStyle='#2f7ef0';
  pRound(c,sel.cx-9,hy,10,hh,5);c.fill();
  pRound(c,sel.cx+sel.cwpx-1,hy,10,hh,5);c.fill();
  /* 名称 + 宽度标签 */
  var bw=doc.poster&&doc.poster.blocks[sel.bi]?(doc.poster.blocks[sel.bi].w||100):100;
  var tx=PBLOCK_NAME[sel.k]||sel.k;
  tx+=' · '+pOvWLabel(bw===50?50:(bw===33?33:100));
  c.font='600 22px '+F_YH;
  var tw=c.measureText(tx).width+24,tby=sel.py-8;
  if(tby-34<0)tby=sel.py+bh+42;
  c.fillStyle='#2f7ef0';pRound(c,sel.cx-4,tby-34,tw,32,7);c.fill();
  c.fillStyle='#ffffff';c.textBaseline='top';c.textAlign='left';
  c.fillText(tx,sel.cx+8,tby-28);
  c.restore();
 }
 /* 拖动排序落点指示线 */
 if(pDrag&&pDrag.mode==='move'&&pDrag.target){
  var t=pDrag.target;
  c.save();
  c.strokeStyle='#ff8a1f';c.lineWidth=4;
  c.beginPath();c.moveTo(t.x,t.y1-8);c.lineTo(t.x,t.y2+8);c.stroke();
  c.fillStyle='#ff8a1f';
  c.beginPath();c.arc(t.x,t.y1-8,6,0,Math.PI*2);c.fill();
  c.beginPath();c.arc(t.x,t.y2+8,6,0,Math.PI*2);c.fill();
  c.restore();
 }
}
window.pOverlaySync=pOvSync;
/* 找落点：先按纵坐标定位行，再按横坐标定位块与左右侧 */
function pOvDropTarget(px,py,srcBi){
 var L=window.__pL;if(!L||!L.rowList)return null;
 var rows=L.rowList,ri,best=-1,bestD=1e9;
 for(ri=0;ri<rows.length;ri++){
  var it0=rows[ri].items;if(!it0.length)continue;
  var top=it0[0].py,h=rows[ri].h||it0[0].h;
  var d=py<top?top-py:(py>top+h?py-(top+h):0);
  if(d<bestD){bestD=d;best=ri;if(!d)break;}
 }
 if(best<0)return null;
 var items=rows[best].items,hit=null,ci;
 for(ci=0;ci<items.length;ci++){
  var b=items[ci];
  if(typeof b.bi!=='number')continue; /* 导语虚拟块：不作落点目标 */
  if(px>=b.cx&&px<=b.cx+b.cwpx){hit=b;break;}
 }
 if(!hit){
  var nd=1e9;
  for(ci=0;ci<items.length;ci++){
   var b2=items[ci],dd=Math.abs(px-(b2.cx+b2.cwpx/2));
   if(typeof b2.bi!=='number')continue;
   if(dd<nd){nd=dd;hit=b2;}
  }
 }
 if(!hit||hit.bi===srcBi)return null;
 var side=(px<hit.cx+hit.cwpx/2)?'before':'after';
 var gx=L.s.minGap;
 var top2=items[0].py,hh=rows[best].h||items[0].h;
 return {bi:hit.bi,side:side,row:best,
  x:side==='before'?hit.cx-gx/2:hit.cx+hit.cwpx+gx/2,y1:top2,y2:top2+hh};
}
/* 落点应用：先摘出源积木，再插到目标块左/右；两块合计超 100% 时改为 1/2 + 1/2 并排 */
function pOvApplyMove(srcBi,tgt){
 var p=doc.poster,arr=p.blocks;
 var src=arr[srcBi];if(!src||tgt.bi===srcBi)return srcBi;
 arr.splice(srcBi,1);
 var ti=tgt.bi;if(ti>srcBi)ti--;
 if(ti<0)ti=0;
 var at=(tgt.side==='before')?ti:ti+1;
 var tb=arr[ti];
 if(tb){
  var sw=(src.w===50?50:(src.w===33?33:100));
  var tw=(tb.w===50?50:(tb.w===33?33:100));
  if(sw+tw>100){src.w=50;tb.w=50;}
 }
 arr.splice(at,0,src);
 return at;
}
function pOvResize(px,side){
 var L=window.__pL,p=doc.poster,b=p.blocks[pDrag.bi];
 if(!L||!b)return;
 var cw=L.cw,left=L.s.padX,right=left+cw;
 var frac=side==='right'?((px-left)/cw):((right-px)/cw);
 var w=frac<0.42?33:(frac<0.78?50:100);
 if(w!==(b.w||100)){
  b.w=w;
  setStatus('积木宽度：'+pOvWLabel(w)+'（松开鼠标完成）');
  if(!pOvRaf)pOvRaf=requestAnimationFrame(function(){pOvRaf=0;render();});
 }
}
function pOvDown(e){
 if(doc.mode!=='poster'||!window.__pL)return;
 if(e.button!==undefined&&e.button!==0)return;
 var pt=pOvPt(e),hit=pOvHit(pt.x,pt.y);
 /* 导语是虚拟积木（无 bi）：点中按「点空白」处理，不参与选中/拖动 */
 if(!hit||typeof hit.b.bi!=='number'){
  pSel=-1;pOvDraw();pOvPanelSel(false);return;
 }
 e.preventDefault();
 try{pOv.setPointerCapture(e.pointerId);}catch(_e){}
 var edge=pOvEdge(hit,pt.x);
 pSel=hit.b.bi;
 pDrag={bi:pSel,mode:edge||'move',startX:pt.x,startY:pt.y,moved:false,target:null};
 pOvPanelSel(true);
 pOvDraw();
}
function pOvMove(e){
 if(!pDrag){
  var p0=pOvPt(e),h0=pOvHit(p0.x,p0.y);
  if(!h0)pOv.style.cursor='default';
  else pOv.style.cursor=pOvEdge(h0,p0.x)?'ew-resize':'move';
  return;
 }
 var pt=pOvPt(e);
 if(!pDrag.moved&&(Math.abs(pt.x-pDrag.startX)>3||Math.abs(pt.y-pDrag.startY)>3))pDrag.moved=true;
 if(!pDrag.moved)return;
 if(pDrag.mode==='move'){
  pDrag.target=pOvDropTarget(pt.x,pt.y,pDrag.bi);
  pOvDraw();
 }else{
  pOvResize(pt.x,pDrag.mode);
 }
}
function pOvUp(e){
 if(!pDrag)return;
 var d=pDrag;pDrag=null;
 try{pOv.releasePointerCapture(e.pointerId);}catch(_e){}
 if(!d.moved){pOvDraw();return;}
 var msg='';
 if(d.mode==='move'&&d.target){
  var bk=doc.poster.blocks[d.bi]?PBLOCK_NAME[doc.poster.blocks[d.bi].k]:'';
  var ni=pOvApplyMove(d.bi,d.target);
  pSel=ni;
  msg='已调整「'+(bk||'积木')+'」顺序，并与目标积木自动并排（可在面板改回整行）。';
  pOvRebuildPanel();
  renderAndSave();
  setStatus(msg);
 }else if(d.mode!=='move'){
  pOvRebuildPanel();
  renderAndSave();
  setStatus('积木宽度已调整为 '+pOvWLabel(doc.poster.blocks[d.bi]?doc.poster.blocks[d.bi].w:100)+'。');
 }else{
  pOvDraw();
 }
}
/* 重排后右侧面板顺序会变：重建面板但保持滚动位置 */
function pOvRebuildPanel(){
 var box=$('posterPanel'),st=box?box.scrollTop:0;
 buildPosterPanel();
 if(box)box.scrollTop=st;
}
function applyMode(){
 var isP=doc.mode==='poster',ids=['gTheme','gLayout','gTitle','gBlocks','gFooter'],i;
 for(i=0;i<ids.length;i++)$(ids[i]).style.display=isP?'none':'';
 $('posterPanel').style.display=isP?'':'none';
 $('gSpecRow').style.display=isP?'':'none';
 $('fMode').value=isP?'poster':'doc';
 if(doc.poster)$('fSpec').value=doc.poster.spec||'v';
 /* 易拉宝规格下同时提供「高清 JPG / 高清 PNG」两个按钮；竖版只有默认的高清图按钮 */
 var isE=(isP&&doc.poster&&doc.poster.spec==='e');
 $('btnPngHDL').style.display=isE?'':'none';
 $('btnPngHD').textContent=isE?'导出高清 JPG（80×200cm @150dpi）':'导出高清图（样片版式 · 2 倍）';
 $('btnExample').textContent=isP?'载入当前类型预设':'载入NQMS示例';
 $('gExportTitle').textContent='六、导出与复用';
 if(isP)buildPosterPanel();
}

/* ================= 初始化 ================= */
function syncTopFields(){
 $('fEyebrow').value=doc.eyebrow||'';
 $('fT1').value=doc.title1||'';
 $('fT2').value=doc.title2||'';
 $('fSal').value=doc.salutation||'';
 $('fLead').value=doc.lead||'';
 $('fOrg').value=doc.footer.org||'';
 $('fDate').value=doc.footer.date||'';
 $('fWidth').value=String(doc.width);
 $('fBody').value=String(doc.bodyFont);$('vBody').textContent=String(doc.bodyFont);
 $('fLh').value=String(doc.lineGap);$('vLh').textContent=String(doc.lineGap);
 $('fCard').value=doc.cardStyle;
 $('fAlign').value=doc.bodyAlign||'justify';
 $('fIndent').value=doc.bodyIndent||'indent';
 $('fAccent').value=doc.accent||getTheme(doc.tmpl).accent;
}
function rebuildAll(){buildThemePanel();rebuildBlocks();syncTopFields();applyMode();}

function init(){
 var saved=loadSaved();
 if(saved){doc=saved;if(!doc.mode)doc.mode='doc';if(!doc.poster)doc.poster=defaultPoster();pNorm(doc.poster);}
 pOvInit();
 rebuildAll();
 render();

 $('fMode').addEventListener('change',function(){
  doc.mode=this.value;applyMode();renderAndSave();
  setStatus(doc.mode==='poster'?'已切换到精修海报模式（21 套配色，竖版/易拉宝）。':'已切换到公文长图模式。');
 });
 $('fSpec').addEventListener('change',function(){
  doc.poster.spec=this.value;applyMode();renderAndSave();
  setStatus('海报规格：'+(this.value==='e'?'易拉宝 1000×2500':'竖版 1080×1620')+'。');
 });

 bindText($('fEyebrow'),function(){return doc.eyebrow||'';},function(v){doc.eyebrow=v;});
 bindText($('fT1'),function(){return doc.title1||'';},function(v){doc.title1=v;});
 bindText($('fT2'),function(){return doc.title2||'';},function(v){doc.title2=v;});
 bindText($('fSal'),function(){return doc.salutation||'';},function(v){doc.salutation=v;});
 bindText($('fLead'),function(){return doc.lead||'';},function(v){doc.lead=v;});
 bindText($('fOrg'),function(){return doc.footer.org||'';},function(v){doc.footer.org=v;});
 bindText($('fDate'),function(){return doc.footer.date||'';},function(v){doc.footer.date=v;});

 $('fWidth').addEventListener('change',function(){doc.width=parseInt(this.value,10);renderAndSave();});
 $('fBody').addEventListener('input',function(){doc.bodyFont=parseInt(this.value,10);$('vBody').textContent=this.value;renderAndSave();});
 $('fLh').addEventListener('input',function(){doc.lineGap=parseFloat(this.value);$('vLh').textContent=this.value;renderAndSave();});
 $('fCard').addEventListener('change',function(){doc.cardStyle=this.value;renderAndSave();});
 $('fAlign').addEventListener('change',function(){doc.bodyAlign=this.value;renderAndSave();});
 $('fIndent').addEventListener('change',function(){doc.bodyIndent=this.value;renderAndSave();});
 $('fAccent').addEventListener('input',function(){doc.accent=this.value;renderAndSave();});
 $('btnAccentReset').addEventListener('click',function(){doc.accent='';$('fAccent').value=getTheme(doc.tmpl).accent;renderAndSave();setStatus('强调色已恢复为风格默认。');});

 var adds=document.querySelectorAll('[data-add]'),i;
 for(i=0;i<adds.length;i++){(function(btn){btn.addEventListener('click',function(){addBlock(btn.getAttribute('data-add'));});})(adds[i]);}

 $('btnPng').addEventListener('click',function(){doExport('png');});
 $('btnPngHD').addEventListener('click',function(){doExportHD('jpg');});
 $('btnPngHDL').addEventListener('click',function(){doExportHD('png');});
 $('btnJpg').addEventListener('click',function(){doExport('jpg');});
 /* 窗口尺寸变化时按新的显示宽度重绘预览，避免缩放后发虚 */
 var rsTimer=null;
 window.addEventListener('resize',function(){
  clearTimeout(rsTimer);
  rsTimer=setTimeout(function(){render();},150);
 });
 $('btnExample').addEventListener('click',function(){
  if(doc.mode==='poster'){
   applyPosterType(doc.poster.type||'system',true);
   setStatus('已载入「'+pTypeName(doc.poster.type||'system')+'」预设（保留当前配色、规格与截图）。');
   return;
  }
  doc=defaultDoc();doc.blocks[2].src=EXAMPLE_IMG;
  rebuildAll();renderAndSave();setStatus('已载入 NQMS 示例（文字与原文档一致）。');
 });
 $('btnClear').addEventListener('click',function(){
  if(!window.confirm('将清空当前全部内容（建议先导出方案JSON备份）。继续？'))return;
  if(doc.mode==='poster'){
   /* 清空时不保留图片：图版图片已改为各积木独立（b.src），保留会串到新图版 */
   var keepPT=doc.poster.theme,keepPS=doc.poster.spec,keepPY=doc.poster.type;
   doc.poster=blankPoster();doc.poster.theme=keepPT;doc.poster.spec=keepPS;doc.poster.type=keepPY||'system';
   applyMode();renderAndSave();setStatus('已清空海报文案，请输入新内容。');
   return;
  }
  var keepT=doc.tmpl,keepW=doc.width;
  doc=blankDoc();doc.tmpl=keepT;doc.width=keepW;
  rebuildAll();renderAndSave();setStatus('已清空，请输入新通知内容。');
 });
 $('btnSaveJson').addEventListener('click',function(){
  try{
   var s=JSON.stringify(doc),blob=new Blob([s],{type:'application/json'});
   var url=URL.createObjectURL(blob),a=document.createElement('a');
   a.href=url;a.download=exportName('json').replace(/\.json$/,'')+'-方案.json';
   document.body.appendChild(a);a.click();document.body.removeChild(a);
   setTimeout(function(){URL.revokeObjectURL(url);},2000);
   setStatus('方案已导出，可留作同类通知的版式模板。');
  }catch(e){setStatus('导出方案失败：'+e.message);}
 });
 $('btnLoadJson').addEventListener('click',function(){$('fileJson').click();});
 $('fileJson').addEventListener('change',function(){
  var f=this.files&&this.files[0];if(!f)return;
  var fr=new FileReader();
  fr.onload=function(){
   try{
    var o=JSON.parse(fr.result);
    if(!o||!o.blocks||!o.tmpl)throw new Error('格式不符');
    if(!o.mode)o.mode='doc';if(!o.poster)o.poster=defaultPoster();pNorm(o.poster);
    doc=o;rebuildAll();renderAndSave();setStatus('方案已导入。');
   }catch(e){setStatus('导入失败：不是本工具导出的方案JSON。');}
  };
  fr.readAsText(f,'utf-8');this.value='';
 });
 $('btnHelp').addEventListener('click',function(){$('help').style.display='block';});
 $('helpClose').addEventListener('click',function(){$('help').style.display='none';});
 $('help').addEventListener('click',function(e){if(e.target===this)this.style.display='none';});

 if(saved)setStatus('已恢复上次编辑内容（自动暂存）。');
}
window.__app={
 getDoc:function(){return doc;},
 setDoc:function(o){doc=o;if(doc.poster)pNorm(doc.poster);rebuildAll();render();},
 setTheme:function(id){doc.tmpl=id;doc.accent='';rebuildAll();render();},
 setMode:function(m){doc.mode=(m==='poster'?'poster':'doc');rebuildAll();render();},
 setPosterTheme:function(id){doc.poster.theme=id;buildPosterPanel();render();},
 setPosterSpec:function(sp){doc.poster.spec=(sp==='e'?'e':'v');applyMode();render();},
 setPosterType:function(id){applyPosterType(id,true);},
 posterTypes:function(){var a=[],i;for(i=0;i<PTYPES.length;i++)a.push(PTYPES[i].id);return a;},
 posterThemes:function(){var a=[],i;for(i=0;i<POSTER_THEMES.length;i++)a.push(POSTER_THEMES[i].id);for(i=0;i<USER_THEMES.length;i++)a.push(USER_THEMES[i].id);return a;},
 loadExample:function(){doc=defaultDoc();doc.blocks[2].src=EXAMPLE_IMG;rebuildAll();render();},
 exportPNG:function(){try{render(true);return cv.toDataURL('image/png');}finally{render();}},
 themes:function(){var a=[],i;for(i=0;i<THEMES.length;i++)a.push(THEMES[i].id);return a;},
 ready:true
};
init();
