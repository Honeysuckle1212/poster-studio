/* ================= 文档模型 ================= */
function defaultDoc(){
 return {
  mode:'doc',poster:defaultPoster(),
  tmpl:'space',width:1080,bodyFont:28,lineGap:1.75,cardStyle:'card',accent:'',bodyAlign:'justify',bodyIndent:'indent',
  eyebrow:'',
  title1:'关于NQMS落地项目进展可视化看板',
  title2:'上线试运行的通知',
  salutation:'机关各部门、各部、各单位：',
  lead:'为推进新时代质量管理体系（以下简称\u201cNQMS\u201d)落地项目有序实施，加强对项目实施进展管控分析，信息档案部开展NQMS落地项目进展可视化看板建设，现已完成系统功能测试，具备上线试运行条件。为保障试运行工作的顺利开展，现将有关事宜通知如下：',
  blocks:[
   {type:'heading',title:'系统主要涉及的功能'},
   {type:'paragraph',text:'为了确保在拉通端到端流程过程中识别的问题能有效落地，建立了问题闭环管控机制：基于问题清单，编制专项优化方案，分解成相应的工作事项。每个工作事项分解到责任部门和责任人，并明确完成时间。在ERP系统建立\u201c问题清单-优化方案-工作事项清单-信息系统问题反馈单\u201d的问题追踪闭环管理机制（已上线）。在可视化平台可查看各部门梳理的端到端流程、识别的断点问题、分解的工作事项及其完成情况。通过上述系统功能，实现对NQMS落地项目进度信息查询，实现对落地项目的统一管理和高效利用。'},
   {type:'image',src:'',caption:'具体操作可查看附件内容。',wPct:100},
   {type:'heading',title:'试运行时间及范围'},
   {type:'kv',items:[{label:'上线试运行时间：',value:'2026年10月22日。'},{label:'上线试运行范围：',value:'所领导、所长助理、信息化总工程师、总质量师、机关各部门。'}]},
   {type:'heading',title:'系统登录方式'},
   {type:'paragraph',text:'所门户-所领导门户/个人门户/设计师门户-数据可视化平台-数字化例会汇报-NQMS体系落地推进情况。'},
   {type:'heading',title:'系统试运行期间联系支持'},
   {type:'paragraph',text:'系统试运行期间如有疑问，请咨询：\n信息档案部：陈颖（8377）'}
  ],
  footer:{org:'信息档案部',date:'2026年10月22日'}
 };
}
function blankDoc(){
 return {mode:'doc',poster:defaultPoster(),
  tmpl:defaultDoc().tmpl,width:1080,bodyFont:28,lineGap:1.75,cardStyle:'card',accent:'',bodyAlign:'justify',bodyIndent:'indent',
  eyebrow:'',title1:'',title2:'',salutation:'',lead:'',
  blocks:[{type:'heading',title:''},{type:'paragraph',text:''}],
  footer:{org:'',date:''}};
}
var doc=defaultDoc();
doc.blocks[2].src=EXAMPLE_IMG;

/* ================= 图片缓存 ================= */
var imgCache={};
function getImg(src){
 if(!src)return null;
 var o=imgCache[src];
 if(!o){o={img:new Image(),ok:false};o.img.onload=function(){o.ok=true;render();};o.img.src=src;imgCache[src]=o;}
 return o.ok?o.img:null;
}

/* ================= 渲染引擎 ================= */
var cv=document.getElementById('cv'),ctx=cv.getContext('2d');
var mcv=document.createElement('canvas'),mctx=mcv.getContext('2d');

function accent(t,d){return d.accent||t.accent;}
function accent2(t,d){return d.accent?d.accent:t.accent2;}
function grad(c,x0,y0,x1,y1,stops){var g=c.createLinearGradient(x0,y0,x1,y1),i;for(i=0;i<stops.length;i++)g.addColorStop(stops[i][0],stops[i][1]);return g;}

/* ---- 区块绘制（ctx=null 仅测量） ---- */
function bHeading(ctx,x,y,w,d,t,S,b,num){
 var hs=t.headSize*S,bs=46*S,txt=b.title||'';
 var th=hs*1.25,h=Math.max(bs,th)+24*S;
 if(ctx){
  var ax=x;
  var by=y+(Math.max(bs,th)-bs)/2;
  ctx.fillStyle=grad(ctx,ax,by,ax+bs,by+bs,[[0,accent(t,d)],[1,accent2(t,d)]]);
  rr(ctx,ax,by,bs,bs,13*S);ctx.fill();
  ctx.fillStyle=t.badgeText;ctx.textAlign='center';ctx.textBaseline='middle';
  setF(ctx,25*S,'bold',t.headFont);
  ctx.fillText(cnNum(num),ax+bs/2,by+bs/2+1*S);
  if(txt){
   ctx.fillStyle=t.heading;ctx.textAlign='left';ctx.textBaseline='top';
   setF(ctx,hs,'bold',t.headFont);
   var ty=by+(bs-th)/2+ (t.headFont===F_SONG?0:0);
   ctx.fillText('、'+txt,ax+bs+16*S,ty);
   /* 渐变下划线：随文字长度 */
   var uw=ctx.measureText('、'+txt).width,ux=ax+bs+16*S,uy=ty+th+5*S;
   ctx.fillStyle=grad(ctx,ux,uy,ux+uw,uy,[[0,rgba(accent(t,d),0.75)],[1,rgba(accent(t,d),0)]]);
   ctx.fillRect(ux,uy,uw,3.2*S);
  }
 }
 return h;
}
function bParagraph(ctx,x,y,w,d,t,S,b){
 var fs=d.bodyFont*S;
 var align=b.align||d.bodyAlign||'left';
 var ind=(b.indent==='none'||(b.indent==null&&d.bodyIndent==='none'))?0:fs*2;
 return para(ctx,b.text||'',x,y,w,{size:fs,lh:d.lineGap,color:t.body,family:t.bodyFont,indent:ind,align:align});
}
function bNote(ctx,x,y,w,d,t,S,b){
 var fs=Math.round(d.bodyFont*S*0.86);
 var ind=(b.indent==='auto')?fs*2:0;
 return para(ctx,b.text||'',x,y,w,{size:fs,lh:1.6,color:t.caption,family:t.bodyFont,indent:ind,align:b.align||'left'});
}
function bKv(ctx,x,y,w,d,t,S,b){
 var fs=d.bodyFont*S,items=b.items||[],i,total=0,pad=24*S,gap=20*S,it,ih;
 for(i=0;i<items.length;i++){
  it=items[i];
  var chipFs=Math.round(fs*0.93),chipH=chipFs+22*S;
  var chipW=mw(it.label||'',chipFs,'bold',t.bodyFont)+2*chipFs*0.7;
  var valFs=Math.round(fs*1.06);
  var vAlign=it.align||b.align||'center';
  var vInd=(it.indent==='2')?valFs*2:0;
  var valLines=wrapPara(it.value||'',w-2*pad,valFs,'bold',t.bodyFont,vInd);
  ih=pad+chipH+30*S+valLines.length*(valFs*1.5)+pad;
  if(ctx){
   ctx.fillStyle=t.kvPanel;rr(ctx,x,y+total,w,ih,16*S);ctx.fill();
   ctx.strokeStyle=t.kvBorder;ctx.lineWidth=1.4*S;rr(ctx,x+0.7*S,y+total+0.7*S,w-1.4*S,ih-1.4*S,16*S);ctx.stroke();
   ctx.fillStyle=grad(ctx,x+pad,y+total+pad,x+pad+chipW,y+total+pad+chipH,[[0,accent(t,d)],[1,accent2(t,d)]]);
   rr(ctx,x+pad,y+total+pad,chipW,chipH,10*S);ctx.fill();
   ctx.fillStyle=t.badgeText;ctx.textAlign='left';ctx.textBaseline='top';
   setF(ctx,chipFs,'bold',t.bodyFont);
   ctx.fillText(it.label||'',x+pad+chipFs*0.7,y+total+pad+11*S);
   para(ctx,it.value||'',x+pad,y+total+pad+chipH+30*S,w-2*pad,{size:valFs,lh:1.5,weight:'bold',color:t.value,family:t.bodyFont,align:vAlign,indent:vInd});
  }
  total+=ih+(i<items.length-1?gap:0);
 }
 return total;
}
function bList(ctx,x,y,w,d,t,S,b){
 var fs=d.bodyFont*S,hang=Math.round(fs*1.55),lh=fs*d.lineGap,items=b.items||[],i,total=0;
 for(i=0;i<items.length;i++){
  setF(mctx,fs,'',t.bodyFont);
  var lines=wrapPara(items[i]||'',w-hang,fs,'',t.bodyFont,0);
  var ih=lines.length*lh+8*S;
  if(ctx){
   ctx.textAlign='left';ctx.textBaseline='top';
   setF(ctx,fs,'bold',t.bodyFont);
   ctx.fillStyle=accent(t,d);
   ctx.fillText(b.ordered?(i+1)+'.':'•',x,y+total);
   ctx.fillStyle=t.body;setF(ctx,fs,'',t.bodyFont);
   for(var li=0;li<lines.length;li++)ctx.fillText(lines[li],x+hang,y+total+li*lh);
  }
  total+=ih;
 }
 return Math.max(0,total-8*S);
}
function bTable(ctx,x,y,w,d,t,S,b){
 var fs=Math.round(d.bodyFont*S*0.84),pad=10*S,lh=fs*1.45;
 var head=b.head||[],rows=b.rows||[],cols=Math.max(1,head.length),cw=w/cols,i,j,ci;
 if(!head.length&&!rows.length)return 0;
 var headLines=[];var maxH=1;
 for(j=0;j<cols;j++){headLines[j]=wrapPara(head[j]||'',cw-2*pad,fs,'bold',t.bodyFont,0);maxH=Math.max(maxH,headLines[j].length);}
 var headH=maxH*lh+2*pad;
 var rowLines=[],rowTop=[],rowH=[],acc=0;
 for(i=0;i<rows.length;i++){
  var mr=1;rowLines[i]=[];
  for(j=0;j<cols;j++){rowLines[i][j]=wrapPara((rows[i]&&rows[i][j])||'',cw-2*pad,fs,'',t.bodyFont,0);mr=Math.max(mr,rowLines[i][j].length);}
  rowLines[i].mr=mr;rowTop[i]=acc;rowH[i]=mr*lh+2*pad;acc+=rowH[i];
 }
 var total=headH+acc;
 if(ctx){
  ctx.fillStyle=t.kvPanel;rr(ctx,x,y,w,total,8*S);ctx.fill();
  ctx.save();rr(ctx,x,y,w,total,8*S);ctx.clip();
  ctx.fillStyle=grad(ctx,x,y,x+w,y+headH,[[0,accent(t,d)],[1,accent2(t,d)]]);
  ctx.fillRect(x,y,w,headH);
  for(i=0;i<rows.length;i++){
   if(i%2===1){ctx.fillStyle='rgba(127,127,127,0.06)';ctx.fillRect(x,y+headH+rowTop[i],w,rowH[i]);}
  }
  ctx.strokeStyle=t.kvBorder;ctx.lineWidth=1*S;
  for(i=0;i<rows.length;i++){
   ctx.beginPath();ctx.moveTo(x+0.7*S,y+headH+rowTop[i]+0.5*S);ctx.lineTo(x+w-0.7*S,y+headH+rowTop[i]+0.5*S);ctx.stroke();
  }
  ctx.restore();
  /* 表头文字 */
  ctx.textAlign='left';ctx.textBaseline='top';
  for(j=0;j<cols;j++){
   var hl=headLines[j],hy=y+pad+(maxH-hl.length)*lh/2;
   ctx.fillStyle=t.badgeText;setF(ctx,fs,'bold',t.bodyFont);
   for(i=0;i<hl.length;i++)ctx.fillText(hl[i],x+j*cw+pad,hy+i*lh);
  }
  /* 单元格文字（垂直居中） */
  for(i=0;i<rows.length;i++){
   for(j=0;j<cols;j++){
    var cl=rowLines[i][j],cy0=y+headH+rowTop[i]+pad+(rowLines[i].mr-cl.length)*lh/2;
    ctx.fillStyle=t.body;setF(ctx,fs,'',t.bodyFont);
    for(ci=0;ci<cl.length;ci++)ctx.fillText(cl[ci],x+j*cw+pad,cy0+ci*lh);
   }
  }
 }
 return total;
}
function bCallout(ctx,x,y,w,d,t,S,b){
 var fs=d.bodyFont*S,pad=18*S,bar=6*S;
 var lines=wrapPara(b.text||'',w-2*pad-bar,fs,'',t.bodyFont,0);
 var ih=lines.length*fs*1.6+2*pad;
 if(ctx){
  var col=b.tone==='warn'?'#c0392b':accent(t,d);
  ctx.fillStyle=rgba(col,0.09);
  rr(ctx,x,y,w,ih,10*S);ctx.fill();
  ctx.fillStyle=col;
  rr(ctx,x+0.8*S,y+0.8*S,bar,ih-1.6*S,3*S);ctx.fill();
  ctx.textAlign='left';ctx.textBaseline='top';
  ctx.fillStyle=t.body;setF(ctx,fs,'',t.bodyFont);
  for(var li=0;li<lines.length;li++)ctx.fillText(lines[li],x+pad+bar,y+pad+li*fs*1.6);
 }
 return ih;
}
function bDivider(ctx,x,y,w,d,t,S,b){
 var ih=26*S;
 if(ctx){
  var g=grad(ctx,x+w*0.08,y,x+w*0.92,y,[[0,rgba(accent(t,d),0)],[0.5,rgba(accent(t,d),0.55)],[1,rgba(accent(t,d),0)]]);
  ctx.fillStyle=g;ctx.fillRect(x+w*0.08,y+ih/2,w*0.84,2.2*S);
  ctx.fillStyle=accent(t,d);
  ctx.save();ctx.translate(x+w*0.5,y+ih/2);ctx.rotate(Math.PI/4);ctx.fillRect(-3.4*S,-3.4*S,6.8*S,6.8*S);ctx.restore();
 }
 return ih;
}
function bImage(ctx,x,y,w,d,t,S,b){
 var src=b.src||'',img=getImg(src);
 var iw=w*(b.wPct==null?100:b.wPct)/100,ix=x+(w-iw)/2,ih;
 if(img&&img.naturalWidth>0){ih=iw*img.naturalHeight/img.naturalWidth;}
 else{ih=iw*0.56;}
 if(ctx){
  if(img&&img.naturalWidth>0){
   ctx.save();rr(ctx,ix,y,iw,ih,12*S);ctx.clip();
   ctx.drawImage(img,ix,y,iw,ih);ctx.restore();
   ctx.strokeStyle=t.kvBorder;ctx.lineWidth=1.6*S;rr(ctx,ix+0.8*S,y+0.8*S,iw-1.6*S,ih-1.6*S,12*S);ctx.stroke();
  }else{
   ctx.fillStyle=(t.id==='night'||t.id==='party')?'rgba(255,255,255,0.04)':'#eef2f8';
   rr(ctx,ix,y,iw,ih,12*S);ctx.fill();
   ctx.setLineDash([10*S,8*S]);ctx.strokeStyle=(t.id==='night')?'#2a4c6e':'#c6d2e4';ctx.lineWidth=1.6*S;
   rr(ctx,ix,y,iw,ih,12*S);ctx.stroke();ctx.setLineDash([]);
   ctx.fillStyle=(t.id==='night')?'#6f8dae':'#8fa2bd';ctx.textAlign='center';ctx.textBaseline='middle';
   setF(ctx,24*S,'',t.bodyFont);
   ctx.fillText(src?'图片载入中…':'（在左侧“选择图片”上传，或直接 Ctrl+V 粘贴截图）',ix+iw/2,y+ih/2);
  }
 }
 var ch=ih;
 if(b.caption){
  ch+=14*S+para(ctx,b.caption,x,y+ih+14*S,w,{size:Math.round(d.bodyFont*S*0.88),lh:1.55,color:t.caption,family:t.bodyFont,align:'center'});
 }
 return ch;
}
function blockH(b,ctx,x,y,w,d,t,S,num){
 if(b.type==='heading')return bHeading(ctx,x,y,w,d,t,S,b,num);
 if(b.type==='paragraph')return bParagraph(ctx,x,y,w,d,t,S,b);
 if(b.type==='kv')return bKv(ctx,x,y,w,d,t,S,b);
 if(b.type==='image')return bImage(ctx,x,y,w,d,t,S,b);
 if(b.type==='note')return bNote(ctx,x,y,w,d,t,S,b);
 if(b.type==='list')return bList(ctx,x,y,w,d,t,S,b);
 if(b.type==='table')return bTable(ctx,x,y,w,d,t,S,b);
 if(b.type==='callout')return bCallout(ctx,x,y,w,d,t,S,b);
 if(b.type==='divider')return bDivider(ctx,x,y,w,d,t,S,b);
 return 0;
}

/* ---- 分组：导语卡 + 各章节卡 ---- */
function buildGroups(d){
 var pre=[],gs=[],cur=null,i,b,num=0;
 for(i=0;i<d.blocks.length;i++){
  b=d.blocks[i];
  if(b.type==='heading'){num++;cur={num:num,heading:b,blocks:[]};gs.push(cur);}
  else{if(cur)cur.blocks.push(b);else pre.push(b);}
 }
 return {pre:pre,groups:gs};
}

/* ---- 页眉 ---- */
function drawHeader(ctx,d,t,S,W){
 var mx=70*S,innerW=W-2*mx;
 var titleSize=t.titleSize*S,lines=[],l1=String(d.title1||''),l2=String(d.title2||'');
 if(l1)lines.push(l1);if(l2)lines.push(l2);
 var fit=titleSize,min=38*S,i;
 if(lines.length){
  var ok=false;
  while(!ok&&fit>min){
   ok=true;setF(mctx,fit,'bold',t.titleFont);
   for(i=0;i<lines.length;i++){if(mctx.measureText(lines[i]).width>innerW-30*S){ok=false;fit-=2*S;break;}}
  }
  if(fit<min)fit=min;
 }
 var padT=88*S,padB=76*S,lh=fit*1.3,eyeH=d.eyebrow?44*S:0;
 var ornH=(lines.length)?58*S:0;
 var h=padT+eyeH+lines.length*lh+ornH+padB;
 if(ctx){
  /* 底色区 */
  if(t.id==='white'){/* 白底风格：顶部彩条 + 标题区底色与背景一致 */
   var bar=grad(ctx,0,0,W,0,[[0,accent2(t,d)],[0.5,accent(t,d)],[1,'#59a0ff']]);
   ctx.fillStyle=bar;ctx.fillRect(0,0,W,10*S);
  }else{
   var hg=grad(ctx,0,0,W*0.85,h,t.header.map(function(p,i,a){return [i/(a.length-1),p];}));
   ctx.fillStyle=hg;ctx.fillRect(0,0,W,h);
   if(t.glow){var rg=ctx.createRadialGradient(W/2,-h*0.15,10,W/2,-h*0.15,h*1.45);rg.addColorStop(0,t.glow);rg.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=rg;ctx.fillRect(0,0,W,h);}
   /* 风格化装饰 */
   if(t.decor==='space')decorHeaderSpace(ctx,W,h,S);
   if(t.decor==='night')decorHeaderNight(ctx,W,h,S);
   if(t.decor==='party')decorHeaderParty(ctx,W,h,S);
   if(t.decor==='secure')decorHeaderSecure(ctx,W,h,S);
   if(t.decor==='amber')decorHeaderAmber(ctx,W,h,S);
   if(t.decor==='navy')decorHeaderNavy(ctx,W,h,S);
   if(t.decor==='mint')decorHeaderMint(ctx,W,h,S);
   if(t.decor==='violet')decorHeaderViolet(ctx,W,h,S);
   if(t.decor==='ink')decorHeaderInk(ctx,W,h,S);
   if(t.decor==='sunset')decorHeaderSunset(ctx,W,h,S);
   if(t.decor==='aurora')decorHeaderAurora(ctx,W,h,S);
  }
  /* 眉标 */
  if(d.eyebrow){
   var efs=Math.round(26*S),tr=efs*0.35;
   setF(mctx,efs,'bold',t.titleFont);
   var total=mctx.measureText(d.eyebrow).width+(d.eyebrow.length-1)*tr;
   var ex=(W-total)/2,ey=padT-6*S,k,cw;
   ctx.fillStyle='rgba(255,255,255,0.92)';ctx.textAlign='left';ctx.textBaseline='top';
   if(t.id==='white')ctx.fillStyle=accent(t,d);
   for(k=0;k<d.eyebrow.length;k++){cw=mctx.measureText(d.eyebrow.charAt(k)).width;ctx.fillText(d.eyebrow.charAt(k),ex,ey);ex+=cw+tr;}
  }
  /* 标题 */
  var ty=padT+eyeH;
  if(lines.length){
   ctx.fillStyle=t.title;ctx.textAlign='center';ctx.textBaseline='top';
   setF(ctx,fit,'bold',t.titleFont);
   if(t.id!=='white'){ctx.shadowColor='rgba(0,0,0,0.28)';ctx.shadowBlur=8*S;ctx.shadowOffsetY=2*S;}
   for(i=0;i<lines.length;i++){ctx.fillText(lines[i],W/2,ty);ty+=lh;}
   ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetY=0;
  }
  /* 分隔装饰 */
  if(lines.length){
   var oy=ty+6*S,ow=Math.min(360*S,innerW*0.42),ox=(W-ow)/2,oc=accent(t,d);
   if(t.id==='space'||t.id==='amber')oc=t.orn==='glow'?'#8fd0ff':'rgba(255,255,255,0.95)';
   if(t.id==='white')oc=accent(t,d);
   drawOrnament(ctx,t,W,oy,ow,oc,S);
  }
  /* 页眉底缘 */
  if(t.id==='space'){ctx.fillStyle='rgba(143,208,255,0.85)';ctx.fillRect(0,h-2*S,W,2*S);}
  if(t.id==='night'){ctx.fillStyle='rgba(34,211,238,0.75)';ctx.fillRect(0,h-2*S,W,2*S);}
  if(t.id==='secure'){ctx.fillStyle='#c9a24d';ctx.fillRect(0,h-6*S,W,3*S);ctx.fillStyle='rgba(201,162,77,0.75)';ctx.fillRect(0,h-1*S,W,1.6*S);}
  if(t.id==='white'){ctx.fillStyle='#e2e8f2';ctx.fillRect(0,h-1*S,W,1*S);}
  if(t.id==='party'){ctx.fillStyle='#c9a24d';ctx.fillRect(0,h-6*S,W,3*S);ctx.fillStyle='rgba(201,162,77,0.8)';ctx.fillRect(0,h-1*S,W,1.6*S);}
  if(t.id==='navy'){ctx.fillStyle='#c9a24d';ctx.fillRect(0,h-4*S,W,2.6*S);ctx.fillStyle='rgba(201,162,77,0.6)';ctx.fillRect(0,h-0.8*S,W,0.8*S);}
  if(t.id==='mint'){ctx.fillStyle='rgba(255,255,255,0.55)';ctx.fillRect(0,h-2*S,W,2*S);}
  if(t.id==='violet'){ctx.fillStyle='rgba(167,139,250,0.75)';ctx.fillRect(0,h-2*S,W,2*S);}
  if(t.id==='ink'){ctx.fillStyle='rgba(192,57,43,0.85)';ctx.fillRect(0,h-3*S,W,3*S);}
  if(t.id==='sunset'){ctx.fillStyle='rgba(253,224,71,0.9)';ctx.fillRect(0,h-3*S,W,3*S);}
  if(t.id==='aurora'){ctx.fillStyle='rgba(34,211,238,0.7)';ctx.fillRect(0,h-2*S,W,2*S);}
  if(t.decor==='amber'){/* 暖橙波浪底缘 */
   ctx.save();ctx.beginPath();ctx.rect(0,h-46*S,W,46*S);ctx.clip();
   ctx.fillStyle='rgba(255,255,255,0.20)';ell(ctx,W*0.28,h+6*S,W*0.55,44*S);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,0.16)';ell(ctx,W*0.82,h+2*S,W*0.5,40*S);ctx.fill();
   ctx.restore();
  }
 }
 return h;
}
function drawOrnament(ctx,t,W,y,ow,c,S){
 var x=(W-ow)/2,mid=W/2,i;
 ctx.fillStyle=c;ctx.strokeStyle=c;
 if(t.orn==='star'){
  ctx.lineWidth=2.2*S;ctx.globalAlpha=0.95;
  ctx.beginPath();ctx.moveTo(x,y+6*S);ctx.lineTo(mid-30*S,y+6*S);ctx.stroke();
  ctx.beginPath();ctx.moveTo(mid+30*S,y+6*S);ctx.lineTo(x+ow,y+6*S);ctx.stroke();
  ctx.globalAlpha=1;star5(ctx,mid,y+6*S,13*S);
  return;
 }
 if(t.orn==='gold'){
  ctx.lineWidth=1.6*S;ctx.globalAlpha=0.9;
  ctx.beginPath();ctx.moveTo(x,y+2*S);ctx.lineTo(mid-16*S,y+2*S);ctx.stroke();
  ctx.beginPath();ctx.moveTo(mid+16*S,y+2*S);ctx.lineTo(x+ow,y+2*S);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x,y+8*S);ctx.lineTo(mid-16*S,y+8*S);ctx.stroke();
  ctx.beginPath();ctx.moveTo(mid+16*S,y+8*S);ctx.lineTo(x+ow,y+8*S);ctx.stroke();
  ctx.globalAlpha=1;
  ctx.save();ctx.translate(mid,y+5*S);ctx.rotate(Math.PI/4);ctx.fillRect(-6*S,-6*S,12*S,12*S);ctx.restore();
  return;
 }
 if(t.orn==='glow'){
  ctx.globalAlpha=0.35;ctx.fillStyle=c;ctx.fillRect(x,y+4*S,ow*0.30,2.4*S);ctx.fillRect(x+ow*0.70,y+4*S,ow*0.30,2.4*S);
  ctx.globalAlpha=1;ctx.fillStyle=c;ctx.fillRect(x+ow*0.30,y+4*S,ow*0.40,2.4*S);
  ctx.beginPath();ctx.arc(mid,y+5.2*S,7*S,0,Math.PI*2);ctx.fill();
  return;
 }
 if(t.orn==='line2'){
  ctx.globalAlpha=0.9;ctx.fillRect(x,y+5*S,ow,2*S);ctx.globalAlpha=1;
  ctx.save();ctx.translate(mid,y+6*S);ctx.rotate(Math.PI/4);ctx.fillRect(-7*S,-7*S,14*S,14*S);ctx.restore();
  return;
 }
 /* line：细线+菱形 */
 ctx.globalAlpha=0.92;
 ctx.fillRect(x,y+5*S,ow*0.44,2*S);
 ctx.fillRect(mid+ow*0.06,y+5*S,ow*0.44,2*S);
 ctx.globalAlpha=1;
 ctx.save();ctx.translate(mid,y+6*S);ctx.rotate(Math.PI/4);ctx.fillRect(-7*S,-7*S,14*S,14*S);ctx.restore();
}
function decorHeaderSpace(ctx,W,h,S){
 var i,x,y,r;
 ctx.fillStyle='rgba(255,255,255,0.55)';
 for(i=0;i<26;i++){x=((i*173)%97)/97*W;y=((i*89)%(Math.round(h*0.9)))+8*S;r=((i%3)+1)*0.9*S;ctx.globalAlpha=0.16+((i%5)*0.06);ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
 ctx.globalAlpha=1;
 /* 轨道弧 */
 ctx.strokeStyle='rgba(255,255,255,0.16)';ctx.lineWidth=2*S;
 ctx.beginPath();if(ctx.ellipse)ctx.ellipse(W*0.78,h*1.7,W*0.62,h*1.55,-0.32,Math.PI*1.08,Math.PI*1.62);ctx.stroke();
 ctx.fillStyle='rgba(143,208,255,0.9)';ctx.beginPath();ctx.arc(W*0.885,h*0.68,5*S,0,Math.PI*2);ctx.fill();
 /* 右上角科技折线 */
 ctx.strokeStyle='rgba(143,208,255,0.4)';ctx.lineWidth=1.6*S;
 ctx.beginPath();ctx.moveTo(W-30*S,24*S);ctx.lineTo(W-30*S,64*S);ctx.lineTo(W-96*S,64*S);ctx.stroke();
 ctx.fillStyle='rgba(143,208,255,0.75)';ctx.beginPath();ctx.arc(W-96*S,64*S,3.4*S,0,Math.PI*2);ctx.fill();
 /* 数字网络球（信息化·数字化·智能化主视觉） */
 var ncx=W*0.85,ncy=h*0.62,nR=54*S,i2,j2;
 /* 内部柔光 */
 var rg=ctx.createRadialGradient(ncx,ncy,4,ncx,ncy,nR*1.35);
 rg.addColorStop(0,'rgba(47,126,240,0.4)');rg.addColorStop(1,'rgba(47,126,240,0)');
 ctx.fillStyle=rg;ctx.beginPath();ctx.arc(ncx,ncy,nR*1.35,0,Math.PI*2);ctx.fill();
 /* 外圈数据轨道（双弧+光点） */
 ctx.strokeStyle='rgba(143,208,255,0.45)';ctx.lineWidth=1.6*S;
 ctx.beginPath();ctx.arc(ncx,ncy,nR*1.32,-0.7,0.6);ctx.stroke();
 ctx.beginPath();ctx.arc(ncx,ncy,nR*1.32,Math.PI-0.5,Math.PI+0.8);ctx.stroke();
 ctx.setLineDash([4*S,6*S]);
 ctx.strokeStyle='rgba(143,208,255,0.28)';ctx.lineWidth=1.2*S;
 ctx.beginPath();ctx.arc(ncx,ncy,nR*1.18,0,Math.PI*2);ctx.stroke();
 ctx.setLineDash([]);
 /* 网络节点与连线 */
 var npts=[[0,-1],[0.72,-0.7],[1,-0.05],[0.75,0.66],[0.05,1],[-0.7,0.72],[-1,0.06],[-0.72,-0.69],[0.38,-0.4],[-0.4,0.3],[0.42,0.45],[-0.34,-0.42]];
 ctx.strokeStyle='rgba(143,208,255,0.4)';ctx.lineWidth=1.1*S;
 for(i2=0;i2<npts.length;i2++){
  for(j2=i2+1;j2<npts.length;j2++){
   var ddx=(npts[i2][0]-npts[j2][0])*nR,ddy=(npts[i2][1]-npts[j2][1])*nR;
   if(ddx*ddx+ddy*ddy<nR*nR*0.62){
    ctx.beginPath();ctx.moveTo(ncx+npts[i2][0]*nR,ncy+npts[i2][1]*nR);ctx.lineTo(ncx+npts[j2][0]*nR,ncy+npts[j2][1]*nR);ctx.stroke();
   }
  }
 }
 for(i2=0;i2<npts.length;i2++){
  var nx=ncx+npts[i2][0]*nR,ny=ncy+npts[i2][1]*nR,nr=(i2%3)*1.3*S+1.8*S;
  ctx.fillStyle='rgba(59,130,246,0.9)';ctx.beginPath();ctx.arc(nx,ny,nr+1.6*S,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='rgba(190,228,255,0.95)';ctx.beginPath();ctx.arc(nx,ny,nr*0.55,0,Math.PI*2);ctx.fill();
 }
 /* 数据流光点沿轨道 */
 ctx.fillStyle='rgba(190,228,255,0.95)';
 ctx.beginPath();ctx.arc(ncx+nR*1.32*Math.cos(-0.7),ncy+nR*1.32*Math.sin(-0.7),3.2*S,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.arc(ncx+nR*1.32*Math.cos(Math.PI-0.5),ncy+nR*1.32*Math.sin(Math.PI-0.5),3.2*S,0,Math.PI*2);ctx.fill();
 /* 二进制数据流（左下淡淡点缀） */
 ctx.fillStyle='rgba(143,208,255,0.30)';setF(ctx,11*S,'bold','Consolas,monospace');
 ctx.fillText('0 1 0 0 1 1 0 1',24*S,h-44*S);
 ctx.fillText('1 0 1 1 0 0 1 0',24*S,h-28*S);
}
function decorHeaderNight(ctx,W,h,S){
 var i,x,y;
 ctx.fillStyle='rgba(120,230,246,0.5)';
 for(i=0;i<40;i++){x=((i*137)%100)/100*W;y=((i*61)%(Math.round(h*0.95)))+6*S;ctx.globalAlpha=0.10+(i%4)*0.05;ctx.fillRect(x,y,2*S,2*S);}
 ctx.globalAlpha=1;
 ctx.strokeStyle='rgba(34,211,238,0.35)';ctx.lineWidth=1.6*S;
 ctx.beginPath();ctx.moveTo(W-26*S,22*S);ctx.lineTo(W-26*S,70*S);ctx.lineTo(W-120*S,70*S);ctx.stroke();
 ctx.fillStyle='rgba(34,211,238,0.9)';ctx.beginPath();ctx.arc(W-120*S,70*S,4*S,0,Math.PI*2);ctx.fill();
 var g=ctx.createRadialGradient(W-70*S,h-40*S,4,W-70*S,h-40*S,120*S);
 g.addColorStop(0,'rgba(34,211,238,0.30)');g.addColorStop(1,'rgba(34,211,238,0)');
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(W-70*S,h-40*S,120*S,0,Math.PI*2);ctx.fill();
 /* 流星两道（生动感） */
 var stars=[[W*0.30,h*0.18,W*0.46,h*0.40],[W*0.62,h*0.10,W*0.75,h*0.28]];
 stars.forEach(function(sd){
  var gs=ctx.createLinearGradient(sd[0],sd[1],sd[2],sd[3]);
  gs.addColorStop(0,'rgba(255,255,255,0)');gs.addColorStop(1,'rgba(255,255,255,0.85)');
  ctx.strokeStyle=gs;ctx.lineWidth=1.8*S;
  ctx.beginPath();ctx.moveTo(sd[0],sd[1]);ctx.lineTo(sd[2],sd[3]);ctx.stroke();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(sd[2],sd[3],2.6*S,0,Math.PI*2);ctx.fill();
 });
}
function decorHeaderParty(ctx,W,h,S){
 ctx.strokeStyle='rgba(255,214,140,0.35)';ctx.lineWidth=1.4*S;
 var i;for(i=0;i<3;i++){ctx.strokeRect(16*S+i*7*S,16*S+i*7*S,W-32*S-i*14*S,h-32*S-i*14*S);}
}
function decorHeaderSecure(ctx,W,h,S){
 ctx.fillStyle='rgba(255,215,140,0.16)';
 var i;for(i=0;i<4;i++){ctx.beginPath();ctx.arc(30*S+i*14*S,30*S+i*14*S,3*S,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(W-30*S-i*14*S,30*S+i*14*S,3*S,0,Math.PI*2);ctx.fill();}
 /* 警示斜纹带 */
 var bh=10*S,by=h-18*S;
 ctx.save();ctx.beginPath();ctx.rect(0,by,W,bh);ctx.clip();
 for(i=0;i*16*S<W+40*S;i++){
  ctx.save();ctx.translate(i*16*S,by);ctx.transform(1,0,-0.6,1,0,0);
  ctx.fillStyle=(i%2)?'#e2b455':'#7d1214';
  ctx.fillRect(0,-2*S,8*S,bh+4*S);ctx.restore();
 }
 ctx.restore();
}
function decorHeaderAmber(ctx,W,h,S){
 ctx.strokeStyle='rgba(255,255,255,0.5)';ctx.lineWidth=1.8*S;
 ctx.beginPath();ctx.moveTo(W-28*S,26*S);ctx.lineTo(W-28*S,66*S);ctx.lineTo(W-92*S,66*S);ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,0.8)';ctx.beginPath();ctx.arc(W-92*S,66*S,4*S,0,Math.PI*2);ctx.fill();
 /* 右上暖阳+光芒 */
 var acx=W*0.9,acy=h*0.32,ar=18*S;
 ctx.fillStyle='rgba(255,255,255,0.22)';ctx.beginPath();ctx.arc(acx,acy,ar*1.6,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='rgba(255,237,213,0.9)';ctx.beginPath();ctx.arc(acx,acy,ar,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,0.55)';ctx.lineWidth=1.6*S;
 var ai;for(ai=0;ai<8;ai++){var an=ai*Math.PI/4,r1=ar*1.7,r2=ar*2.4;
  ctx.beginPath();ctx.moveTo(acx+Math.cos(an)*r1,acy+Math.sin(an)*r1);ctx.lineTo(acx+Math.cos(an)*r2,acy+Math.sin(an)*r2);ctx.stroke();}
 /* 飘落的暖色圆点 */
 ctx.fillStyle='rgba(255,255,255,0.3)';
 var di;for(di=0;di<10;di++){var dx=((di*211)%97)/97*W,dy=((di*173)%(Math.round(h*0.85)))+10*S;ctx.beginPath();ctx.arc(dx,dy,(di%3)*1.6*S+1*S,0,Math.PI*2);ctx.fill();}
}
function decorHeaderNavy(ctx,W,h,S){
 ctx.strokeStyle='rgba(212,175,55,0.75)';ctx.lineWidth=2*S;
 ctx.beginPath();ctx.moveTo(W-26*S,20*S);ctx.lineTo(W-26*S,58*S);ctx.lineTo(W-64*S,58*S);ctx.stroke();
 ctx.fillStyle='rgba(212,175,55,0.9)';ctx.beginPath();ctx.arc(W-64*S,58*S,3.6*S,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,0.10)';
 ctx.beginPath();ctx.arc(W*0.12,h*0.85,26*S,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.arc(W*0.2,h*0.6,12*S,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='rgba(212,175,55,0.35)';ctx.lineWidth=1.2*S;
 ctx.beginPath();ctx.moveTo(20*S,h-12*S);ctx.lineTo(W-20*S,h-12*S);ctx.stroke();
 /* 金色罗盘星芒 */
 var ncx=W*0.115,ncy=h*0.36;
 ctx.strokeStyle='rgba(212,175,55,0.55)';ctx.lineWidth=1.4*S;
 var ni;for(ni=0;ni<8;ni++){var nan=ni*Math.PI/4+0.21,nl=(ni%2?15:24)*S;
  ctx.beginPath();ctx.moveTo(ncx+Math.cos(nan)*nl*0.42,ncy+Math.sin(nan)*nl*0.42);ctx.lineTo(ncx+Math.cos(nan)*nl,ncy+Math.sin(nan)*nl);ctx.stroke();}
 ctx.fillStyle='rgba(243,215,137,0.9)';ctx.beginPath();ctx.arc(ncx,ncy,4.5*S,0,Math.PI*2);ctx.fill();
}
function decorHeaderMint(ctx,W,h,S){
 ctx.fillStyle='rgba(255,255,255,0.14)';ell(ctx,W*0.85,h*0.75,90*S,60*S);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,0.10)';ell(ctx,W*0.68,h*1.05,70*S,42*S);ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,0.4)';ctx.lineWidth=1.8*S;
 ctx.beginPath();ctx.arc(W*0.9,h*0.3,16*S,Math.PI*0.7,Math.PI*1.9);ctx.stroke();
 ctx.beginPath();ctx.arc(W*0.9,h*0.3,9*S,Math.PI*0.9,Math.PI*2.1);ctx.stroke();
 /* 漂浮叶片（生动感） */
 [[0.14,0.5,0.5],[0.2,0.78,-0.4],[0.33,0.32,0.9],[0.44,0.7,-0.8]].forEach(function(p){
  var x=W*p[0],y=h*p[1];ctx.save();ctx.translate(x,y);ctx.rotate(p[2]);
  ctx.fillStyle='rgba(255,255,255,0.4)';
  ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(10*S,-9*S,24*S,0);ctx.quadraticCurveTo(10*S,9*S,0,0);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,0.5)';ctx.lineWidth=1*S;
  ctx.beginPath();ctx.moveTo(2*S,0);ctx.quadraticCurveTo(12*S,-1*S,22*S,0);ctx.stroke();
  ctx.restore();
 });
}
function decorHeaderViolet(ctx,W,h,S){
 var i,x,y;
 ctx.fillStyle='rgba(196,181,253,0.7)';
 for(i=0;i<30;i++){x=((i*151)%100)/100*W;y=((i*79)%(Math.round(h*0.9)))+8*S;ctx.globalAlpha=0.12+(i%5)*0.06;ctx.beginPath();ctx.arc(x,y,(i%3)*0.9*S+0.8*S,0,Math.PI*2);ctx.fill();}
 ctx.globalAlpha=1;
 ctx.strokeStyle='rgba(167,139,250,0.4)';ctx.lineWidth=1.6*S;
 ctx.beginPath();ctx.moveTo(W-26*S,22*S);ctx.lineTo(W-26*S,66*S);ctx.lineTo(W-104*S,66*S);ctx.stroke();
 ctx.fillStyle='rgba(196,181,253,0.9)';ctx.beginPath();ctx.arc(W-104*S,66*S,3.6*S,0,Math.PI*2);ctx.fill();
 /* 紫色光晕星球 */
 var vcx=W*0.845,vcy=h*0.62,vr=36*S;
 var vg=ctx.createRadialGradient(vcx,vcy,4,vcx,vcy,vr*1.9);
 vg.addColorStop(0,'rgba(167,139,250,0.5)');vg.addColorStop(1,'rgba(167,139,250,0)');
 ctx.fillStyle=vg;ctx.beginPath();ctx.arc(vcx,vcy,vr*1.9,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='rgba(124,58,237,0.8)';ctx.beginPath();ctx.arc(vcx,vcy,vr,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='rgba(196,181,253,0.85)';ctx.beginPath();ctx.arc(vcx-vr*0.25,vcy-vr*0.25,vr*0.5,0,Math.PI*2);ctx.fill();
 /* 流星 */
 var vss=[W*0.32,h*0.14,W*0.46,h*0.34];
 var vsg=ctx.createLinearGradient(vss[0],vss[1],vss[2],vss[3]);
 vsg.addColorStop(0,'rgba(255,255,255,0)');vsg.addColorStop(1,'rgba(233,213,255,0.9)');
 ctx.strokeStyle=vsg;ctx.lineWidth=1.8*S;
 ctx.beginPath();ctx.moveTo(vss[0],vss[1]);ctx.lineTo(vss[2],vss[3]);ctx.stroke();
 ctx.fillStyle='#f3efff';ctx.beginPath();ctx.arc(vss[2],vss[3],2.4*S,0,Math.PI*2);ctx.fill();
}
function decorHeaderInk(ctx,W,h,S){
 var sx=W-88*S,sy=20*S,ss=58*S;
 ctx.save();ctx.translate(sx+ss/2,sy+ss/2);ctx.rotate(-0.06);ctx.translate(-(sx+ss/2),-(sy+ss/2));
 ctx.fillStyle='rgba(192,57,43,0.92)';rr(ctx,sx,sy,ss,ss,8*S);ctx.fill();
 ctx.fillStyle='#ffffff';ctx.textAlign='center';ctx.textBaseline='middle';
 setF(ctx,25*S,'bold',F_SONG);
 ctx.fillText('通',sx+ss/2,sy+ss*0.28);ctx.fillText('知',sx+ss/2,sy+ss*0.72);
 ctx.restore();
}
function decorHeaderSunset(ctx,W,h,S){
 /* 大太阳+双层光晕 */
 var cx=W*0.84,cy=h*0.6,r=46*S;
 ctx.fillStyle='rgba(251,191,36,0.22)';ctx.beginPath();ctx.arc(cx,cy,r*1.85,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='rgba(251,191,36,0.45)';ctx.beginPath();ctx.arc(cx,cy,r*1.32,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='rgba(253,224,71,0.95)';ctx.beginPath();ctx.arc(cx,cy,r*0.85,0,Math.PI*2);ctx.fill();
 /* 斜向光带 */
 ctx.save();ctx.globalAlpha=0.13;ctx.fillStyle='#fef3c7';
 ctx.translate(cx,cy);ctx.rotate(-0.5);
 ctx.fillRect(-W,-r*0.35,W*2,r*0.7);
 ctx.fillRect(-W,r*0.9,W*2,r*0.45);
 ctx.restore();
 /* 飞鸟三只 */
 ctx.strokeStyle='rgba(255,255,255,0.75)';ctx.lineWidth=1.8*S;
 [[0.16,0.3,10],[0.22,0.22,7],[0.3,0.34,8]].forEach(function(p){
  var x=W*p[0],y=h*p[1],s=p[2]*S;
  ctx.beginPath();ctx.moveTo(x-s,y);ctx.quadraticCurveTo(x-s*0.5,y-s*0.75,x,y);
  ctx.quadraticCurveTo(x+s*0.5,y-s*0.75,x+s,y);ctx.stroke();
 });
 /* 云带 */
 ctx.fillStyle='rgba(255,255,255,0.12)';
 ell(ctx,W*0.3,h*0.85,110*S,26*S);ctx.fill();
 ell(ctx,W*0.55,h*0.95,140*S,30*S);ctx.fill();
}
function decorHeaderAurora(ctx,W,h,S){
 /* 极光飘带三条 */
 var bands=[['rgba(34,211,238,',0.45,0.2,26],['rgba(168,85,247,',0.38,0.4,20],['rgba(16,185,129,',0.32,0.56,15]];
 bands.forEach(function(bd){
  var col=bd[0],a1=bd[1],yy=h*bd[2],amp=bd[3]*S;
  var g=grad(ctx,0,yy-amp,W,yy+amp*2,[[0,col+'0)'],[0.5,col+a1+')'],[1,col+'0)']]);
  ctx.fillStyle=g;
  ctx.beginPath();
  ctx.moveTo(0,yy);
  ctx.bezierCurveTo(W*0.25,yy-amp*1.6,W*0.4,yy+amp,W*0.55,yy-amp*0.4);
  ctx.bezierCurveTo(W*0.72,yy-amp*1.8,W*0.88,yy+amp*0.6,W,yy-amp*0.2);
  ctx.lineTo(W,yy+amp*0.9);
  ctx.bezierCurveTo(W*0.8,yy+amp*1.5,W*0.5,yy+amp*2.1,W*0.3,yy+amp);
  ctx.bezierCurveTo(W*0.15,yy+amp*0.4,W*0.05,yy+amp*0.8,0,yy+amp*1.2);
  ctx.closePath();ctx.fill();
 });
 /* 星点 */
 var i,x,y;ctx.fillStyle='rgba(255,255,255,0.85)';
 for(i=0;i<24;i++){x=((i*137)%100)/100*W;y=((i*61)%45)/100*h+6*S;ctx.globalAlpha=0.2+(i%4)*0.15;ctx.beginPath();ctx.arc(x,y,1.1*S,0,Math.PI*2);ctx.fill();}
 ctx.globalAlpha=1;
}

/* ---- 卡片组 ---- */
function drawGroup(ctx,g,y,w,d,t,S,pad,preSal,preLead){
 var x=(d.width-w)/2,blocks=[],i,b,num=g.num||0,hs=0;
 if(preSal)hs+=para(null,d.salutation,0,0,w-2*pad,{size:Math.round(d.bodyFont*S*1.08),lh:1.6,color:t.sal,family:t.bodyFont});
 if(preSal&&preLead)hs+=14*S;
 if(preLead)hs+=para(null,d.lead,0,0,w-2*pad,{size:d.bodyFont*S,lh:d.lineGap,color:t.body,family:t.bodyFont,indent:(d.bodyIndent==='none'?0:d.bodyFont*S*2),align:d.bodyAlign||'left'});
 if((preSal||preLead)&&g.blocks.length)hs+=30*S;
 if(g.heading){
  hs+=bHeading(null,x+pad,0,w-2*pad,d,t,S,g.heading,num);
 }
 for(i=0;i<g.blocks.length;i++){
  if(g.blocks[i].type==='heading')continue;
  hs+=blockH(g.blocks[i],null,0,0,w-2*pad,d,t,S,num);
  if(i<g.blocks.length-1)hs+=26*S;
 }
 if((preSal||preLead)&&g.blocks.length&&!g.heading){/* no-op */}
 var totalH=hs+2*pad;
 if(ctx&&d.cardStyle!=='plain'){
  if(d.cardStyle==='card'){
   ctx.save();ctx.shadowColor=t.shadow;ctx.shadowBlur=26*S;ctx.shadowOffsetY=9*S;
   ctx.fillStyle=t.card;rr(ctx,x,y,w,totalH,t.cardR*S);ctx.fill();ctx.restore();
   ctx.strokeStyle=t.cardBorder;ctx.lineWidth=1.4*S;rr(ctx,x+0.7*S,y+0.7*S,w-1.4*S,totalH-1.4*S,t.cardR*S);ctx.stroke();
  }else{
   ctx.fillStyle=t.solidBg;rr(ctx,x,y,w,totalH,t.cardR*S);ctx.fill();
   ctx.strokeStyle=t.solidBorder;ctx.lineWidth=1.4*S;rr(ctx,x+0.7*S,y+0.7*S,w-1.4*S,totalH-1.4*S,t.cardR*S);ctx.stroke();
  }
 }
 /* 内容 */
 var cy=y+pad,ix=x+pad,iw=w-2*pad,bn=0;
 if(preSal){
  cy+=para(ctx,d.salutation,ix,cy,iw,{size:Math.round(d.bodyFont*S*1.08),lh:1.6,color:t.sal,family:t.bodyFont});
 }
 if(preSal&&preLead)cy+=14*S;
 if(preLead){
  cy+=para(ctx,d.lead,ix,cy,iw,{size:d.bodyFont*S,lh:d.lineGap,color:t.body,family:t.bodyFont,indent:(d.bodyIndent==='none'?0:d.bodyFont*S*2),align:d.bodyAlign||'left'});
 }
 if((preSal||preLead)&&g.blocks.length)cy+=30*S;
 if(g.heading){cy+=bHeading(ctx,ix,cy,iw,d,t,S,g.heading,num);}
 for(i=0;i<g.blocks.length;i++){
  b=g.blocks[i];
  if(b.type==='heading'){bn++;continue;}
  cy+=blockH(b,ctx,ix,cy,iw,d,t,S,num);
  if(i<g.blocks.length-1)cy+=26*S;
 }
 return y+totalH;
}

/* ---- 页脚与底饰 ---- */
function drawFooter(ctx,y,d,t,S,W,totalKnown){
 var mx=70*S,org=String(d.footer.org||''),date=String(d.footer.date||'');
 var orgFs=Math.round(d.bodyFont*S*1.14),dateFs=Math.round(d.bodyFont*S*1.05);
 var textH=0;
 if(org)textH+=orgFs*1.5;
 if(org&&date)textH+=8*S;
 if(date)textH+=dateFs*1.5;
 var h=0;
 if(!org&&!date){h=0;}
 else if(t.footerMode==='band'){
  h=textH+46*S+46*S;
  if(ctx){
   var bg=grad(ctx,0,y,W,y+h,t.header.map(function(p,i,a){return [i/(a.length-1),p];}));
   ctx.fillStyle=bg;ctx.fillRect(0,y,W,h);
   ctx.fillStyle='#c9a24d';ctx.fillRect(0,y,W,3.4*S);
   ctx.fillStyle='rgba(201,162,77,0.85)';ctx.fillRect(0,y+9*S,W,1.6*S);
   ctx.fillStyle='#e9c46a';star5(ctx,mx+26*S,y+h/2,20*S);
   var tx=W-mx,ty=y+46*S;
   ctx.fillStyle='#ffffff';ctx.textAlign='right';ctx.textBaseline='top';
   setF(ctx,orgFs,'bold',t.titleFont);
   if(org){ctx.fillText(org,tx,ty);ty+=orgFs*1.5+8*S;}
   if(date){setF(ctx,dateFs,'',t.titleFont);ctx.fillText(date,tx,ty);}
  }
 }else{
  h=textH+40*S;
  if(ctx){
   var tx2=W-mx,ty2=y+40*S;
   if(org){ctx.fillStyle=t.footer;ctx.textAlign='right';ctx.textBaseline='top';setF(ctx,orgFs,'bold',t.bodyFont);ctx.fillText(org,tx2,ty2);ty2+=orgFs*1.5+8*S;}
   if(date){ctx.fillStyle=t.footer;ctx.textAlign='right';ctx.textBaseline='top';setF(ctx,dateFs,'',t.bodyFont);ctx.fillText(date,tx2,ty2);}
   if(t.id==='party'||t.id==='secure'){ctx.fillStyle='rgba(201,162,77,0.9)';ctx.fillRect(W-mx-180*S,y+24*S,180*S,2.4*S);}
   if(t.id==='white'){ctx.fillStyle='#dfe6f0';ctx.fillRect(mx,y+18*S,W-2*mx,1.4*S);}
  }
 }
 return h;
}
function drawBottomDecor(ctx,y,d,t,S,W){
 var h=(t.bottomH||0)*S;
 if(!ctx)return h;
 var mx=70*S;
 if(t.decor==='space'){
  ctx.strokeStyle='rgba(47,126,240,0.55)';ctx.lineWidth=2*S;
  ctx.beginPath();ctx.moveTo(mx-40*S,y+34*S);ctx.lineTo(mx-40*S,y+h-46*S);ctx.lineTo(mx+60*S,y+h-46*S);ctx.stroke();
  ctx.fillStyle='rgba(47,126,240,0.8)';ctx.beginPath();ctx.arc(mx+60*S,y+h-46*S,4*S,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='rgba(47,126,240,0.45)';ctx.lineWidth=2*S;
  ctx.beginPath();ctx.moveTo(W-mx+40*S,y+26*S);ctx.lineTo(W-mx+40*S,y+h-60*S);ctx.lineTo(W-mx-80*S,y+h-60*S);ctx.stroke();
  ctx.fillStyle='rgba(47,126,240,0.7)';ctx.beginPath();ctx.arc(W-mx-80*S,y+h-60*S,4*S,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='rgba(47,126,240,0.35)';
  ctx.beginPath();ctx.arc(mx+150*S,y+h-20*S,3*S,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(W/2,y+h-34*S,3.4*S,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(W-mx-160*S,y+h-18*S,3*S,0,Math.PI*2);ctx.fill();
 }
 if(t.decor==='white'){
  var w2=Math.min(300*S,W*0.3),x=(W-w2)/2;
  ctx.fillStyle='#c9d5ea';ctx.fillRect(x,y+h*0.42,w2,2*S);
  ctx.fillStyle=accent(t,d);
  ctx.save();ctx.translate(W/2,y+h*0.42+1*S);ctx.rotate(Math.PI/4);ctx.fillRect(-5*S,-5*S,10*S,10*S);ctx.restore();
  ctx.fillStyle='#c9d5ea';ctx.fillRect(x,y+h*0.42,w2*0.42,2*S);ctx.fillRect(x+w2*0.58,y+h*0.42,w2*0.42,2*S);
 }
 if(t.decor==='night'){
  ctx.strokeStyle='rgba(34,211,238,0.5)';ctx.lineWidth=2*S;
  ctx.beginPath();ctx.moveTo(mx-40*S,y+30*S);ctx.lineTo(mx-40*S,y+h-50*S);ctx.lineTo(mx+70*S,y+h-50*S);ctx.stroke();
  ctx.beginPath();ctx.moveTo(W-mx+40*S,y+24*S);ctx.lineTo(W-mx+40*S,y+h-64*S);ctx.lineTo(W-mx-70*S,y+h-64*S);ctx.stroke();
  ctx.fillStyle='rgba(120,230,246,0.55)';
  var pts=[[0.3,0.5],[0.45,0.3],[0.55,0.62],[0.68,0.36],[0.8,0.55]],i;
  for(i=0;i<pts.length;i++){ctx.beginPath();ctx.arc(W*pts[i][0],y+h*pts[i][1],2.6*S,0,Math.PI*2);ctx.fill();}
  ctx.strokeStyle='rgba(34,211,238,0.25)';ctx.lineWidth=1.2*S;
  ctx.beginPath();ctx.moveTo(W*0.3,y+h*0.5);ctx.lineTo(W*0.45,y+h*0.3);ctx.lineTo(W*0.55,y+h*0.62);ctx.lineTo(W*0.68,y+h*0.36);ctx.lineTo(W*0.8,y+h*0.55);ctx.stroke();
 }
 if(t.decor==='secure'){
  ctx.strokeStyle='rgba(201,162,77,0.85)';ctx.lineWidth=2.4*S;
  ctx.beginPath();ctx.moveTo(mx-40*S,y+h-16*S);ctx.lineTo(mx-40*S,y+h-66*S);ctx.stroke();
  ctx.beginPath();ctx.moveTo(W-mx+40*S,y+h-16*S);ctx.lineTo(W-mx+40*S,y+h-66*S);ctx.stroke();
  ctx.fillStyle='rgba(176,24,27,0.75)';
  ctx.fillRect(mx-46*S,y+h-74*S,13*S,13*S);ctx.fillRect(W-mx+33*S,y+h-74*S,13*S,13*S);
  ctx.strokeStyle='rgba(201,162,77,0.5)';ctx.lineWidth=1.4*S;
  ctx.beginPath();ctx.moveTo(W/2-140*S,y+h-34*S);ctx.lineTo(W/2+140*S,y+h-34*S);ctx.stroke();
 }
 if(t.decor==='amber'){
  ctx.fillStyle='rgba(245,158,11,0.20)';ell(ctx,W*0.30,y+h*0.55,W*0.62,58*S);ctx.fill();
  ctx.fillStyle='rgba(234,88,12,0.16)';ell(ctx,W*0.78,y+h*0.72,W*0.5,50*S);ctx.fill();
 }
 if(t.decor==='navy'){
  var w3=Math.min(320*S,W*0.32),x3=(W-w3)/2;
  ctx.fillStyle='rgba(180,150,70,0.5)';ctx.fillRect(x3,y+h*0.5,w3,1.6*S);
  ctx.fillStyle='#b48b2c';ctx.save();ctx.translate(W/2,y+h*0.5+0.8*S);ctx.rotate(Math.PI/4);ctx.fillRect(-4.5*S,-4.5*S,9*S,9*S);ctx.restore();
 }
 if(t.decor==='mint'){
  var w4=Math.min(260*S,W*0.28),x4=(W-w4)/2;
  ctx.fillStyle='rgba(14,158,115,0.35)';ctx.fillRect(x4,y+h*0.5,w4,2*S);
  ctx.fillStyle=accent(t,d);ctx.beginPath();ctx.arc(W/2,y+h*0.5+1*S,4.5*S,0,Math.PI*2);ctx.fill();
 }
 if(t.decor==='violet'){
  var vp=[[0.3,0.55],[0.42,0.3],[0.52,0.62],[0.64,0.34],[0.74,0.5]],vi;
  ctx.strokeStyle='rgba(167,139,250,0.45)';ctx.lineWidth=1.4*S;
  ctx.beginPath();ctx.moveTo(W*0.3,y+h*0.55);ctx.lineTo(W*0.42,y+h*0.3);ctx.lineTo(W*0.52,y+h*0.62);ctx.lineTo(W*0.64,y+h*0.34);ctx.lineTo(W*0.74,y+h*0.5);ctx.stroke();
  ctx.fillStyle='rgba(196,181,253,0.8)';
  for(vi=0;vi<vp.length;vi++){ctx.beginPath();ctx.arc(W*vp[vi][0],y+h*vp[vi][1],2.6*S,0,Math.PI*2);ctx.fill();}
 }
 if(t.decor==='ink'){
  var w5=Math.min(220*S,W*0.24),x5=(W-w5)/2;
  ctx.fillStyle='rgba(192,57,43,0.6)';ctx.fillRect(x5,y+h*0.5,w5,2.2*S);
 }
 if(t.decor==='sunset'){
  /* 落日弧+暖色菱形 */
  ctx.strokeStyle='rgba(234,88,12,0.4)';ctx.lineWidth=2*S;
  ctx.beginPath();ctx.arc(W/2,y+h+26*S,W*0.16,Math.PI*1.15,Math.PI*1.85);ctx.stroke();
  ctx.fillStyle='#ea580c';ctx.save();ctx.translate(W/2,y+h*0.42);ctx.rotate(Math.PI/4);ctx.fillRect(-4*S,-4*S,8*S,8*S);ctx.restore();
 }
 if(t.decor==='aurora'){
  /* 三色小飘带 */
  [[0.34,'rgba(34,211,238,0.5)'],[0.46,'rgba(168,85,247,0.5)'],[0.58,'rgba(16,185,129,0.5)']].forEach(function(bd){
   var bx=W*bd[0];ctx.strokeStyle=bd[1];ctx.lineWidth=2.2*S;
   ctx.beginPath();ctx.moveTo(bx-36*S,y+h*0.5+8*S);ctx.quadraticCurveTo(bx,y+h*0.5-14*S,bx+36*S,y+h*0.5+8*S);ctx.stroke();
  });
 }
 return h;
}
function drawFrame(ctx,d,t,S,W,H){
 if(!t.frame)return;
 var in1=16*S;
 ctx.strokeStyle='#c9a24d';ctx.lineWidth=3*S;ctx.strokeRect(in1,in1,W-2*in1,H-2*in1);
 ctx.strokeStyle='rgba(201,162,77,0.7)';ctx.lineWidth=1.4*S;ctx.strokeRect(in1+8*S,in1+8*S,W-2*(in1+8*S),H-2*(in1+8*S));
 if(t.id==='secure'){
  ctx.fillStyle='#b0181b';
  var s=13*S,cor=[[in1,in1],[W-in1-s,in1],[in1,H-in1-s],[W-in1-s,H-in1-s]],i;
  for(i=0;i<4;i++)ctx.fillRect(cor[i][0],cor[i][1],s,s);
 }
}
function drawShieldMark(ctx,d,t,S,W,H){
 if(t.id!=='secure')return;
 var cx=W/2,cy=H*0.52,sh=H*0.42,sw=sh*0.78;
 ctx.save();ctx.globalAlpha=0.05;ctx.fillStyle='#8e1614';
 ctx.beginPath();
 ctx.moveTo(cx,cy-sh/2);
 ctx.bezierCurveTo(cx+sw/2,cy-sh/2,cx+sw/2,cy-sh*0.1,cx+sw/2,cy-sh*0.02);
 ctx.bezierCurveTo(cx+sw/2,cy+sh*0.3,cx+sw*0.28,cy+sh*0.42,cx,cy+sh/2);
 ctx.bezierCurveTo(cx-sw*0.28,cy+sh*0.42,cx-sw/2,cy+sh*0.3,cx-sw/2,cy-sh*0.02);
 ctx.bezierCurveTo(cx-sw/2,cy-sh*0.1,cx-sw/2,cy-sh/2,cx,cy-sh/2);
 ctx.closePath();ctx.fill();
 ctx.restore();
}

/* ---- 主渲染 ---- */
function flow(c,d){
 var t=getTheme(d.tmpl),S=d.width/1080,W=d.width,innerW=W-2*70*S;
 var y=drawHeader(c,d,t,S,W);
 var G=buildGroups(d),gap=34*S,pad=(d.cardStyle==='plain'?8*S:40*S),i,hasPre=(G.pre.length>0)||(!!d.salutation)||(!!d.lead);
 if(c){c.textBaseline='top';}
 if(hasPre){
  y+=gap;
  y=drawGroup(c,{num:0,heading:null,blocks:G.pre},y,innerW,d,t,S,pad,true,true);
 }
 for(i=0;i<G.groups.length;i++){
  y+=gap;
  y=drawGroup(c,G.groups[i],y,innerW,d,t,S,pad,false,false);
 }
 var fh=measureFooter(d,t,S,W);
 var bh=(t.bottomH||0)*S;
 var total=y+fh+bh;
 if(c){
  drawFooter(c,y,d,t,S,W,total);
  drawBottomDecor(c,y+fh,d,t,S,W);
  if(t.frame)drawFrame(c,d,t,S,W,total);
 }
 return total;
}
function drawBG(c,d,t,S,W,H){
 var g=grad(c,0,0,0,H,[[0,t.bg[0]],[1,t.bg[1]]]);
 c.fillStyle=g;c.fillRect(0,0,W,H);
 if(t.decor==='space'){
  var i,yy;
  c.strokeStyle='rgba(47,126,240,0.35)';c.lineWidth=1.6*S;
  c.beginPath();c.moveTo(26*S,0);c.lineTo(26*S,H);c.stroke();
  c.beginPath();c.moveTo(44*S,0);c.lineTo(44*S,H*0.62);c.lineTo(74*S,H*0.62);c.stroke();
  for(i=1;i<8;i++){yy=H*i/9;c.beginPath();c.moveTo(20*S,yy);c.lineTo(32*S,yy);c.stroke();}
  c.fillStyle='rgba(47,126,240,0.5)';
  c.beginPath();c.arc(74*S,H*0.62,3.4*S,0,Math.PI*2);c.fill();
  c.beginPath();c.arc(26*S,H*0.3,3*S,0,Math.PI*2);c.fill();
 }
 if(t.decor==='night'){
  var k=46*S,px,py;
  c.fillStyle='rgba(120,190,235,0.10)';
  for(px=k;px<W;px+=k){for(py=k;py<H;py+=k){c.beginPath();c.arc(px,py,1.4*S,0,Math.PI*2);c.fill();}}
 }
 if(t.decor==='violet'){
  var kv=52*S,vx,vy;
  c.fillStyle='rgba(167,139,250,0.08)';
  for(vx=kv;vx<W;vx+=kv){for(vy=kv;vy<H;vy+=kv){c.beginPath();c.arc(vx,vy,1.3*S,0,Math.PI*2);c.fill();}}
 }
 if(t.decor==='mint'){
  c.fillStyle='rgba(16,158,115,0.06)';ell(c,W*0.2,H-40*S,W*0.5,70*S);c.fill();
  c.fillStyle='rgba(16,158,115,0.05)';ell(c,W*0.85,H*0.75,W*0.4,60*S);c.fill();
 }
 if(t.decor==='sunset'){
  c.fillStyle='rgba(234,88,12,0.05)';ell(c,W*0.18,H*0.3,W*0.5,80*S);c.fill();
  c.fillStyle='rgba(234,88,12,0.05)';ell(c,W*0.85,H*0.72,W*0.45,70*S);c.fill();
 }
 if(t.decor==='aurora'){
  var ga=c.createRadialGradient(W*0.3,H*0.35,10,W*0.3,H*0.35,W*0.5);
  ga.addColorStop(0,'rgba(34,211,238,0.07)');ga.addColorStop(1,'rgba(34,211,238,0)');
  c.fillStyle=ga;c.fillRect(0,0,W,H);
  var gb=c.createRadialGradient(W*0.75,H*0.6,10,W*0.75,H*0.6,W*0.5);
  gb.addColorStop(0,'rgba(168,85,247,0.07)');gb.addColorStop(1,'rgba(168,85,247,0)');
  c.fillStyle=gb;c.fillRect(0,0,W,H);
 }
 drawShieldMark(c,d,t,S,W,H);
}
function paint(c,d){
 var t=getTheme(d.tmpl),S=d.width/1080,W=d.width;
 var H=flow(null,d);
 if(!c)return H;
 drawBG(c,d,t,S,W,H);
 flow(c,d);
 return H;
}
function measureFooter(d,t,S,W){
 var org=String(d.footer.org||''),date=String(d.footer.date||'');
 var orgFs=Math.round(d.bodyFont*S*1.14),dateFs=Math.round(d.bodyFont*S*1.05);
 var textH=0;
 if(org)textH+=orgFs*1.5;
 if(org&&date)textH+=8*S;
 if(date)textH+=dateFs*1.5;
 if(!org&&!date)return 0;
 if(t.footerMode==='band')return textH+92*S;
 return textH+40*S;
}
/* ---- 预览画布分辨率 ----
   直接把 1080 位图交给 CSS 缩小，浏览器会整体重采样，1px 线与小字发虚；
   改为按实际显示尺寸 × 设备像素比出图，预览与高清导出保持同样清晰。 ---- */
function dprFit(w){
 var st=document.getElementById('stage');
 /* 预留左右内边距（52）与纵向滚动条（18），避免画布顶出横向滚动条 */
 var avail=(st&&st.clientWidth)?st.clientWidth-52-18:0;
 var disp=(avail>240)?Math.min(1,avail/w):1;
 return {disp:disp,k:Math.max(0.3,disp*(window.devicePixelRatio||1))};
}
function paintScaled(w,h,fn){
 var q=dprFit(w);
 cv.width=Math.max(1,Math.round(w*q.k));
 cv.height=Math.max(1,Math.round(h*q.k));
 cv.style.width=Math.round(w*q.disp)+'px';
 cv.style.height='auto';
 ctx=cv.getContext('2d');
 ctx.setTransform(q.k,0,0,q.k,0,0);
 fn(ctx);
}
/* 原始分辨率绘制（导出用，保证尺寸不受预览缩放影响） */
function paintFull(w,h,fn){
 cv.width=w;cv.height=h;
 cv.style.width='';cv.style.height='';
 ctx=cv.getContext('2d');
 ctx.setTransform(1,0,0,1,0,0);
 fn(ctx);
}
function render(full){
 if(doc.mode==='poster'){
  try{
   var p=doc.poster||defaultPoster(),ps=pEffSpec(p);
   /* 多个图版：每个图版按自己的图片算自然高度 */
   var nats=pHeroNats(p,ps),has=pHeroHasImg(p);
   var L=posterLayout(p,ps,nats,has);
   var ph=L.H; /* 高度自适应：内容超出默认规格时增高 */
   window.__pL=L;window.__pP=p;window.__pFull=!!full;
   var pf=function(g){posterPaint(g,p);};
   if(full)paintFull(ps.w,ph,pf);else paintScaled(ps.w,ph,pf);
  }catch(e){setStatus('渲染出错：'+(e&&e.message?e.message:e));if(window.console)console.error(e);}
  /* 预览拖动层跟随画布重绘（导出到全分辨率时也会同步，但不参与出图） */
  if(window.pOverlaySync)pOverlaySync();
  return;
 }
 try{
  var H=Math.max(paint(null,doc),600);
  var pd=function(g){g.textBaseline='top';paint(g,doc);};
  if(full)paintFull(doc.width,Math.ceil(H),pd);else paintScaled(doc.width,Math.ceil(H),pd);
 }catch(e){setStatus('渲染出错：'+(e&&e.message?e.message:e));if(window.console)console.error(e);}
 /* 公文长图模式：隐藏海报拖动层，避免残留上一次的选中框 */
 if(window.pOverlaySync)pOverlaySync();
}
