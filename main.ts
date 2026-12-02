import{mkdirSync as K,readdirSync as D,readFileSync as J,writeFileSync as Y}from'node:fs';
const I='/input',O='/output',fl=Math.floor;
const[eV,eD,eR,eN,eA,eU]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!'].map(c=>({e:c}));
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
let C,ci;
const P=s=>{const t=[...s.matchAll(T)];let i=0;
const R=[],op=v=>t[i]&&t[i][5]===v,LV={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ex=p=>{let a=pr();while(op('%')){i++;const b=a;a=()=>{const x=tN(b());return x&&x.e?x:x/100}}for(;;){const u=t[i],l=u&&LV[u[5]];if(!l||l<p)break;i++;const o=u[5],b=a,c=ex(l+1);a=()=>bn(o,b(),c())}return a}
const pr=()=>{if(op('-')||op('+')){const o=t[i++][5],b=pr();return()=>{if(o==='+')return b();const x=tN(b());return x&&x.e?x:x===0?0:-x}}const u=t[i++];if(u[1])return()=>+u[1];if(u[2])return()=>u[2].slice(1,-1).replaceAll('""','"');
if(u[3]){const s=u[3].replaceAll('$','').split(':'),a=at(s[0]),b=s[1]?at(s[1]):a,q=[a[0],a[1],b[0],b[1]];R.push(q);const f=()=>s[1]?eV:gt(q[0],q[1]);f.q=q;return f}
if(u[4]){const w=u[4].toUpperCase();if(op('(')){i++;const a=[];if(!op(')')){a.push(ex(1));while(op(',')){i++;a.push(ex(1))}}i++;return()=>{const f=FN[w];return f?f(a):eN}}return()=>w==='TRUE'?true:w==='FALSE'?false:eN}
if(u[5]==='('){const e=ex(1);i++;return e}}
const r=ex(1);r.refs=R;return r}
const EP=Date.UTC(1899,11,30);
const RX=/^\s*([+-]?(\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(v&&v.e)return v;if(typeof v==='boolean')return v?1:0;const m=RX.exec(v);return m?m[3]==='%'?+m[1]/100:+m[1]:eV};
const tT=v=>typeof v==='string'?v:v===null?'':v&&v.e?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const tB=v=>{if(typeof v==='boolean')return v;if(v&&v.e)return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:eV};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const nz=(v,o)=>v===null?typeof o==='number'?0:typeof o==='string'?'':false:v;
const od2=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return+a<+b?-1:+a>+b?1:0};
const gt=(c,r)=>{const x=C[r*32+c];if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return{e:'#CIRC!'};if(x.v===undefined){const v=x.a();x.v=v===null?0:v}return x.v};
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gt(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=n.q;if(q){for(const v of al(q)){if(v&&v.e)return v;if(typeof v==='number')o.push(v)}}else{const v=tN(n());if(v&&v.e)return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;const q=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||x&&x.e||rk(x)!==q)continue;const o=od2(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const fi=x=>Number.isFinite(x)?x:eU,wh=v=>v&&v.e?v:Math.trunc(v),cn=(a,l,h)=>a.length>=l&&a.length<=h,wn=a=>wh(tN(a()));
const ag=(a,f)=>{const x=ns(a);return x&&x.e?x:f(x)};
const lu=(a,l,h)=>{if(!cn(a,l,h))return eV;const v=a[0]();if(v&&v.e)return v;if(v===null)return eA;const q=a[1].q;return q?[v,q]:eV};
function sd(a,l){if(!cn(a,1,2))return eV;const t=tT(a[0]());if(t&&t.e)return t;const n=a.length===2?wn(a[1]):1;if(n&&n.e)return n;if(n<0)return eV;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){if(!cn(a,1,1))return eV;let n=tN(a[0]());if(n&&n.e)return n;n=fl(n);if(n<61||n>2958465)return eU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const FN={
SUM:a=>ag(a,x=>fi(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):eD),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT(a){let n=0;for(const x of a){const q=x.q;if(q){for(const v of al(q))if(typeof v==='number')n++;continue}const v=x();n+=typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!(tN(v)&&tN(v).e)}return n},
IF(a){if(!cn(a,2,3))return eV;const c=tB(a[0]());if(c&&c.e)return c;if(c)return a[1]();return a.length===3?a[2]():false},
VLOOKUP(a){const z=lu(a,3,4);if(z&&z.e)return z;const[v,q]=z;const c=wn(a[2]);if(c&&c.e)return c;const p=a.length===4?tB(a[3]()):true;if(p&&p.e)return p;if(c<1)return eV;if(c>q[2]-q[0]+1)return eR;const k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return eA;return gt(q[0]+c-1,q[1]+k)},
INDEX(a){if(!cn(a,2,3))return eV;const q=a[0].q;if(!q)return eV;let r=wn(a[1]);if(r&&r.e)return r;let c=1;if(a.length===3){c=wn(a[2]);if(c&&c.e)return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return eV;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return eR;return gt(q[0]+c-1,q[1]+r-1)},
MATCH(a){const z=lu(a,2,3);if(z&&z.e)return z;const[v,q]=z;let t=1;if(a.length===3){t=wn(a[2]);if(t&&t.e)return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return eA;const k=lk(v,al(q),t);return k<0?eA:k+1},
CONCAT(a){let s='';for(const n of a){const q=n.q;for(const v of q?al(q):[n()]){const t=tT(v);if(t&&t.e)return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN(a){if(!cn(a,1,1))return eV;const t=tT(a[0]());return t&&t.e?t:t.length},
DATE(a){if(!cn(a,3,3))return eV;const p=a.map(wn);for(const x of p)if(x&&x.e)return x;const[y,m,d]=p;if(y<1900||y>9999)return eU;const mo=y*12+m-1,yy=fl(mo/12),s=(Date.UTC(yy,mo-yy*12,d)-EP)/864e5;if(!(s>=61&&s<=2958465))return eU;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(op,a,b){if(op==='&'){const s=tT(a);if(s&&s.e)return s;const t=tT(b);return t&&t.e?t:s+t}if(op==='='||op==='<'||op==='>'||op[1]){if(a&&a.e)return a;if(b&&b.e)return b;const o=od2(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=tN(a),y=tN(b);if(x&&x.e)return x;if(y&&y.e)return y;if(op==='/')return y===0?eD:fi(x/y);if(op==='^'&&x===0&&y<=0)return y===0?eU:eD;const p=op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:Math.pow(x,y);return p!==p?eU:fi(p)}
const fm=v=>v&&v.e?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;
const W=txt=>{C={};ci=new Set();const od=[];for(const ln of txt.trim().split('\n')){const[f,s]=ln.split('\t'),[c,r]=at(f),x={c,r,ref:f};
if(s[0]==='='){od.push(x);x.a=P(s.slice(1))}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C[r*32+c]=x}
for(const f of od){const d=new Set();for(const q of f.a.refs)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const g=C[r*32+c];if(g&&g.a)d.add(g)}f.ds=[...d]}
for(const f of od){const s=new Set();let y=false;const d=x=>{s.add(x);for(const z of x.ds)if(z===f)y=true;else if(!s.has(z))d(z)};d(f);if(y)ci.add(f)}
return od.map(x=>x.ref+'\t'+fm(gt(x.c,x.r))+'\n').join('')}
for(const id of D(I)){const t=J(I+'/'+id+'/workbook.txt','utf8');let o='';try{o=W(t)}catch{}K(O+'/'+id,{recursive:true});Y(O+'/'+id+'/values.txt',o)}
