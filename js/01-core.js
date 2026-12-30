/* ================= 基础工具 ================= */
/* EXAMPLE_IMG 见 00-assets.js */
var F_YH='"Microsoft YaHei","PingFang SC","Noto Sans CJK SC","Source Han Sans SC","WenQuanYi Micro Hei","WenQuanYi Zen Hei",SimHei,sans-serif';
var F_HEI='SimHei,"Microsoft YaHei","Noto Sans CJK SC","Source Han Sans SC",sans-serif';
var F_SONG='"FZXiaoBiaoSong-B05","方正小标宋_GBK","方正小标宋简体","STZhongsong",SimSun,"Noto Serif CJK SC",serif';
var F_FANG='"FangSong_GB2312","仿宋_GB2312","FangSong","仿宋","STFangsong",SimSun,serif';

function $(id){return document.getElementById(id);}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r);c.lineTo(x+w,y+h-r);c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath();}
function ell(c,x,y,rx,ry){c.save();c.translate(x,y);c.scale(rx/ry,1);c.beginPath();c.arc(0,0,ry,0,Math.PI*2,false);c.restore();}
function setF(c,size,weight,fam){c.font=(weight?weight+' ':'')+size+'px '+fam;}
function mw(text,size,weight,fam){setF(mctx,size,weight,fam);return mctx.measureText(text).width;}
function cnNum(n){var d=['一','二','三','四','五','六','七','八','九','十'];if(n<=10)return d[n-1];if(n<20)return '十'+d[n-11];var t=Math.floor(n/10),o=n%10;return d[t-1]+'十'+(o?d[o-1]:'');}
function star5(c,x,y,r){var i,a,p;c.beginPath();for(i=0;i<10;i++){a=-Math.PI/2+i*Math.PI/5;p=(i%2===0)?r:r*0.42;if(i===0)c.moveTo(x+Math.cos(a)*p,y+Math.sin(a)*p);else c.lineTo(x+Math.cos(a)*p,y+Math.sin(a)*p);}c.closePath();c.fill();}

/* ---- 分词与换行（中英混排，遵循中文避头尾） ---- */
var NO_START='，。、；：！？”’）】》」』…·%℃‰℃、";,.;:!?)]}>';   /* 不在行首 */
var NO_END='（【《「『“‘([{\u201c\u2018';                         /* 不在行尾 */
function isWordChar(ch){var c=ch.charCodeAt(0);return (c>=48&&c<=57)||(c>=65&&c<=90)||(c>=97&&c<=122)||ch==='-'||ch==='_'||ch==='.'||ch==='/'||ch==='@'||ch==='+'||ch==='='||ch==='~';}
function tokenize(seg){var out=[],buf='',i,ch;for(i=0;i<seg.length;i++){ch=seg.charAt(i);if(isWordChar(ch)){buf+=ch;}else{if(buf){out.push(buf);buf='';}out.push(ch);}}if(buf)out.push(buf);return out;}
function wrapSeg(seg,maxW,size,weight,fam,indentW){
 if(!seg)return [''];
 setF(mctx,size,weight,fam);
 var lines=[],line='';
 function fit(t){
  var wLimit=(lines.length===0&&indentW)?(maxW-indentW):maxW;
  if(line===''){line=t;return;}
  if(mctx.measureText(line+t).width<=wLimit){line+=t;return;}
  var lastC=line.charAt(line.length-1),firstC=t.charAt(0),mv,k2;
  if(NO_START.indexOf(firstC)>=0){
   /* 标点不落行首：连同本行末字符一起移到下一行 */
   mv='';
   while(line.length>1&&NO_END.indexOf(line.charAt(line.length-1))>=0){mv=line.charAt(line.length-1)+mv;line=line.slice(0,-1);}
   if(line.length>1){mv=line.charAt(line.length-1)+mv;line=line.slice(0,-1);}
   lines.push(line);line=mv+t;return;
  }
  if(NO_END.indexOf(lastC)>=0){
   /* 开引号/开括号不留行尾：连同其后内容移到下一行 */
   k2=line.length;
   while(k2>0&&NO_END.indexOf(line.charAt(k2-1))>=0)k2--;
   mv=line.slice(k2);
   lines.push(line.slice(0,k2));line=mv+t;return;
  }
  lines.push(line);line=t;
 }
 function hardTok(tok){ /* 超长词元（长URL等）逐字硬拆 */
  var cur='',c2;
  for(c2=0;c2<tok.length;c2++){cur+=tok.charAt(c2);if(mctx.measureText(cur).width>=maxW){fit(cur);cur='';}}
  if(cur)fit(cur);
 }
 var toks=tokenize(seg),i;
 for(i=0;i<toks.length;i++){
  if(mctx.measureText(toks[i]).width>maxW)hardTok(toks[i]);
  else fit(toks[i]);
 }
 if(line!=='')lines.push(line);
 /* 兜底：任何仍超宽的行二分查找强制断行，拆剩部分并入下一行（不留孤行） */
 var out=[],L,wLimit,cut,lo,hi,mid,carry='',split;
 for(i=0;i<lines.length;i++){
  L=carry+lines[i];carry='';split=false;
  wLimit=(out.length===0&&indentW)?(maxW-indentW):maxW;
  while(mctx.measureText(L).width>wLimit&&L.length>1){
   lo=1;hi=L.length;cut=1;
   while(lo<=hi){mid=(lo+hi)>>1;if(mctx.measureText(L.slice(0,mid)).width<=wLimit){cut=mid;lo=mid+1;}else{hi=mid-1;}}
   if(cut>=L.length)break;
   out.push(L.slice(0,cut));L=L.slice(cut);split=true;
  }
  if(i===lines.length-1||!split)out.push(L);
  else carry=L;
 }
 if(carry!=='')out.push(carry);
 return out;
}
function wrapPara(text,maxW,size,weight,fam,indent){
 var out=[],segs=String(text==null?'':text).split('\n'),i,ls;
 for(i=0;i<segs.length;i++){ls=wrapSeg(segs[i],maxW,size,weight,fam,i===0?indent:0);out=out.concat(ls);}
 return out;
}
function rgba(hex,a){
 if(hex&&hex.charAt(0)==='#'){
  var r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
  return 'rgba('+r+','+g+','+b+','+a+')';
 }
 return hex;
}
/* 绘制段落：ctx=null 时仅测量。返回高度。align: left/justify/center/right */
function para(ctx,text,x,y,w,o){
 var indent=o.indent||0,align=o.align||'left';
 var lines=wrapPara(text,w,o.size,o.weight||'',o.family,indent);
 var lh=o.size*(o.lh||1.5),i,lw,xx,yy=y;
 if(ctx){
  ctx.fillStyle=o.color;ctx.textAlign='left';ctx.textBaseline='top';
  setF(ctx,o.size,o.weight||'',o.family);
  for(i=0;i<lines.length;i++){
   lw=mctx.measureText(lines[i]).width;
   xx=x;
   if(i===0&&indent&&align!=='center'&&align!=='right')xx=x+indent;
   if(align==='center'){xx=x+(w-lw)/2;}
   else if(align==='right'){xx=x+w-lw;}
   else if(align==='justify'&&i<lines.length-1&&lw<w-(i===0?indent:0)-1){
    /* 两端对齐：非末行按词元均分间隙 */
    var avail=w-(i===0?indent:0),toks=tokenize(lines[i]),n=toks.length,k,gx=xx,gap;
    if(n>1){
     gap=(avail-lw)/(n-1);
     for(k=0;k<n;k++){ctx.fillText(toks[k],gx,yy);gx+=mctx.measureText(toks[k]).width+gap;}
     yy+=lh;continue;
    }
   }
   ctx.fillText(lines[i],xx,yy);
   yy+=lh;
  }
 }
 return lines.length*lh;
}

