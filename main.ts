import*as fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const er=v=>v&&v.e,N=Math.min,X=Math.max;
const E=s=>({e:s}),V=E('#VALUE!'),Z=E('#DIV/0!'),R=E('#REF!'),M=E('#NAME?'),A=E('#N/A'),U=E('#NUM!'),H=E('#CIRC!');
const Y=v=>typeof v=='number',T=v=>typeof v=='string',B=v=>typeof v=='boolean';
let m,y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const t=[...s.matchAll(K)];let i=0;
const o=v=>t[i]?.[5]===v,LV=['<=<>=','&','+-','*/','^'];
const q=()=>{const w=t[i++];if(w[1]||w[2])return['l',w[1]?+w[1]:w[2].slice(1,-1).replaceAll('""','"')];
if(w[3]){const a=w[3].replaceAll('$','').split(':'),p=at(a[0]),x=a[1]?at(a[1]):p;return['g',[N(p[0],x[0]),N(p[1],x[1]),X(p[0],x[0]),X(p[1],x[1])],a[1]?0:1]}
if(w[4]){const W=w[4].toUpperCase();if(o('(')){i++;const a=[];while(!o(')'))a.push(ex(0)),o(',')&&i++;i++;return['f',W,a]}return['n',W]}
const g=ex(0);return i++,g};
const un=()=>{let a=o('-')||o('+')?['u',t[i++][5],un()]:q();for(;o('%');i++)a=['p',a];return a};
const ex=l=>{let a=l>3?un():ex(l+1);while(LV[l].includes(t[i]?.[5]))a=['b',t[i++][5],a,l>3?un():ex(l+1)];return a};
return ex(0)}
function wb(text){const C=new Map(),od=[];
for(const l of text.split('\n').filter(Boolean)){const p=l.split('\t'),[c,r]=at(p[0]),s=p[1],x={c,r};
if(s[0]==='='){x.a=P(s.slice(1));od.push([p[0],c,r])}else x.v={TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s[0]==="'"?s.slice(1):s);C.set(r*32+c,x)}
const F=[...C.values()].filter(x=>x.a),dp=new Map();
const nm=(n,s,g)=>{if(n[0]==='g'){n[2]?s.push(n[1][1]*32+n[1][0]):g.push(n[1])}else for(const a of n)a?.map&&nm(a,s,g)};
for(const f of F){const s=[],g=[];nm(f.a,s,g);const o=new Set();
for(const k of s){const y=C.get(k);y?.a&&o.add(y)}
for(const q of g)for(const y of F)y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3]&&o.add(y);dp.set(f,o)}
const ci=new Set();
const cy=v=>{const s=new Set([v]),q=[v];let x;while(x=q.pop()){for(const w of dp.get(x)){if(w===v)return 1;if(!s.has(w))s.add(w),q.push(w)}}return 0};
for(const f of F)if(cy(f))ci.add(f);
const gv=(c,r)=>{const x=C.get(r*32+c);return!x?null:!x.a?x.v:ci.has(x)?H:x.v??(x.v=(y=ev(x.a))==null?0:y)};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>Y(v)?v:er(v)?v:v==null?0:B(v)?v?1:0:(m=NT.exec(v))?+m[1]/(m[2]?100:1):V;
const tt=v=>T(v)?v:v==null?'':er(v)?v:B(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const tb=v=>B(v)?v:er(v)?v:v==null?false:Y(v)?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??V;
const rk=v=>Y(v)?0:T(v)?1:2;
const bl=v=>Y(v)?0:T(v)?'':false;
const ord=(a,b)=>{a==null&&(a=bl(b));b==null&&(b=bl(a));let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){m=b.toLowerCase();y=a.toLowerCase();return(y>m)-(y<m)}return(a>b)-(a<b)};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||er(x)||er(v)||rk(x)!==rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k}else if(o*t<=0)f=k;else break}return f};
const rc=n=>n[0]==='g'?n[1]:null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n),vs=q?co(q):[tn(ev(n))];for(const v of vs)if(er(v))return v;else if(Y(v)||!q)o.push(v)}return o};
const wh=v=>er(v)?v:Math.trunc(v),fi=x=>isFinite(x)?x:U,we=a=>wh(tn(ev(a)));
const ag=(a,f)=>{const x=ns(a);return er(x)?x:f(x)};
const W=(f,l,h)=>a=>a.length>=l&&a.length<=h?f(a):V;
const g0=a=>((y=ev(a[0])),er(y)?y:y??A);
const sd=l=>W(a=>{const t=tt(ev(a[0]));if(er(t))return t;const n=a[1]?we(a[1]):1;if(er(n))return n;return n<0?V:l?t.slice(0,n):n?t.slice(-n):''},1,2);
const pt=k=>W(a=>{let n=we(a[0]);if(er(n))return n;return n<61||n>2958465?U:+new Date((n-25569)*864e5).toISOString().split(/[-T]/)[k]},1,1);
const Fs={SUM:a=>ag(a,x=>fi(x.reduce((s,v)=>s+v,0))),AVERAGE:a=>ag(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):Z),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),COUNT:a=>a.reduce((n,x)=>{const q=rc(x);if(q)return n+co(q).filter(Y).length;const v=ev(x);return n+(Y(v)||B(v)||T(v)&&NT.test(v))},0),IF:W(a=>(m=tb(ev(a[0])),er(m)?m:m?ev(a[1]):a[2]?ev(a[2]):false),2,3),VLOOKUP:W(a=>{const v=g0(a);if(er(v))return v;const q=rc(a[1]);if(!q)return V;const c=we(a[2]);if(er(c))return c;const p=a[3]?tb(ev(a[3])):true;if(er(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=lk(v,co([q[0],q[1],q[0],q[3]]),+p);return k<0?A:gv(q[0]+c-1,q[1]+k)},3,4),INDEX:W(a=>{const q=rc(a[0]);if(!q)return V;let r=we(a[1]);if(er(r))return r;let c=a[2]?we(a[2]):q[1]===q[3]&&q[2]>q[0]?(y=r,r=1,y):1;if(er(c))return c;if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return gv(q[0]+c-1,q[1]+r-1)},2,3),MATCH:W(a=>{const v=g0(a);if(er(v))return v;const q=rc(a[1]);if(!q)return V;let t=a[2]?we(a[2]):1;if(er(t))return t;if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=lk(v,co(q),Math.sign(t));return k<0?A:k+1},2,3),CONCAT:a=>{let s='',t;for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)])if(er(t=tt(v)))return t;else s+=t}return s},LEFT:sd(1),RIGHT:sd(0),LEN:W(a=>{const t=tt(ev(a[0]));return er(t)?t:t.length},1,1),DATE:W(a=>{const p=a.map(we),e=p.find(er);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return U;const n=y*12+(m-1),yy=n/12|0;if(yy>=0&&yy<100)return U;const s=Date.UTC(yy,n-yy*12,d)/864e5+25569;return s<61||s>2958465?U:s},3,3),YEAR:pt(0),MONTH:pt(1),DAY:pt(2)};
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?gv(n[1][0],n[1][1]):V;if(k==='n')return{TRUE:true,FALSE:false}[n[1]]??M;
if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;return(m=tn(v),er(m)?m:-m||0)}
if(k==='p')return(m=tn(ev(n[1])),er(m)?m:m/100);
if(k==='f'){const f=Fs[n[1]];return f?.call?f(n[2]):M}
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){if(o==='&')return(m=tt(a),er(m)?m:(y=tt(b),er(y)?y:m+y));
if('<=>'.includes(o[0])){if(er(a))return a;if(er(b))return b;const d=ord(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}
const x=tn(a);if(er(x))return x;const w=tn(b);if(er(w))return w;
if(o==='/')return w===0?Z:fi(x/w);
if(o==='^'){if(x===0&&w===0)return U;if(x===0&&w<0)return Z;const p=x**w;return p!==p?U:fi(p)}
return fi(o==='+'?x+w:o==='-'?x-w:x*w)}
const fm=v=>er(v)?v.e:B(v)?v?'TRUE':'FALSE':T(v)?JSON.stringify(v):''+v;
return od.map(a=>a[0]+'\t'+fm(gv(a[1],a[2]))+'\n').join('')}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
