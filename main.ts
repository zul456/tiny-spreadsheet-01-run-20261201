import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',U=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),Y=v=>v!==null&&typeof v==='object'&&typeof v.e==='string';
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function S(s){const t=[];let m;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);let i=0;const o=v=>t[i]&&t[i][5]===v;const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};const q=()=>{const e=t[i++];if(e[1])return['l',+e[1]];if(e[2])return['l',e[2].slice(1,-1).replaceAll('""','"')];if(e[3]){const[a,c=a]=e[3].replaceAll('$','').split(':').map(v=>[v.charCodeAt(0)-64,+v.slice(1)]);return a===c?['r',a[0],a[1]]:['g',{c1:Math.min(a[0],c[0]),r1:Math.min(a[1],c[1]),c2:Math.max(a[0],c[0]),r2:Math.max(a[1],c[1])}]}if(e[4]){const w=e[4].toUpperCase(),a=[];if(o('(')){for(i++;!o(')');o(',')&&i++)a.push(k());i++;return['f',w,a]}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['n',w]}const y=k();i++;return y};const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:q();const p=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};const k=b(b(b(b(b(p,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return k()}
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function W(x){
const M=new Map,L=[];
for(const l of x.split('\n')){if(!l)continue;const t=l.indexOf('\t'),r=l.slice(0,t),s=l.slice(t+1),c={c:r.charCodeAt(0)-64,r:+r.slice(1)};if(s[0]==='='){c.a=S(s.slice(1));L.push(r)}else c.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(c.r*32+c.c,c)}
const A=[...M.values()].filter(v=>v.a);
const G=f=>{if(f.d)return f.d;const o=new Set();const w=n=>{if(n[0]==='r'){const g=M.get(n[2]*32+n[1]);if(g&&g.a)o.add(g)}else if(n[0]==='g'){for(const g of A)if(g.c>=n[1].c1&&g.c<=n[1].c2&&g.r>=n[1].r1&&g.r<=n[1].r2)o.add(g)}else if(n[0]==='b'){w(n[2]);w(n[3])}else if(n[0]==='u')w(n[2]);else if(n[0]==='p')w(n[1]);else if(n[0]==='f')for(const a of n[2])w(a)};w(f.a);return f.d=o};
const K=new Set();
for(const f of A){const s=new Set(),t=[...G(f)];while(t.length){const y=t.pop();if(y===f){K.add(f);break}if(s.has(y))continue;s.add(y);t.push(...G(y))}}
const g=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(K.has(x))return E('#CIRC!');if(x.v===undefined)x.v=V(x.a)??0;return x.v};
const J=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(Y(v))return v;if(typeof v==='boolean')return v?1:0;const m=N.exec(v);return m===null?E('#VALUE!'):m[2]?+m[1]/100:+m[1]};
const tx=v=>typeof v==='string'?v:v===null?'':Y(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const B=v=>{if(typeof v==='boolean')return v;if(Y(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:E('#VALUE!')};
const f=x=>Number.isFinite(x)?x:E('#NUM!');
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const O=(a,b)=>{if(a===null&&b===null)return 0;if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}return a<b?-1:a>b?1:0};
const h=q=>q[0]==='g'?q[1]:q[0]==='r'?{c1:q[1],r1:q[2],c2:q[1],r2:q[2]}:null;
const z=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(g(c,r));return o};
const H=a=>{const o=[];for(const x of a){const q=h(x);if(q){for(const v of z(q)){if(Y(v))return v;if(typeof v==='number')o.push(v)}}else{const v=J(V(x));if(Y(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let d=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||Y(x)||Y(v)||R(x)!==R(v))continue;const o=O(x,v);if(!t){if(o===0)return k}else if(t>0?o<=0:o>=0)d=k;else break}return d};
const wh=v=>Y(v)?v:Math.trunc(v);
const ct=(a,x,y)=>a.length>=x&&a.length<=y;
const mm=(a,s)=>{const x=H(a);if(Y(x))return x;let m=x.length?x[0]:0;for(const v of x)if(s?v<m:v>m)m=v;return m};
const FN={
SUM:a=>{const x=H(a);if(Y(x))return x;let s=0;for(const v of x)s+=v;return f(s)},
AVERAGE:a=>{const x=H(a);if(Y(x))return x;if(!x.length)return E('#DIV/0!');let s=0;for(const v of x)s+=v;return f(s/x.length)},
MIN:a=>mm(a,1),
MAX:a=>mm(a,0),
COUNT:a=>{let n=0;for(const x of a){const q=h(x);if(q){for(const v of z(q))if(typeof v==='number')n++;continue}const v=V(x);if(typeof v==='number'||typeof v==='boolean')n++;else if(typeof v==='string'&&!Y(J(v)))n++}return n},
IF:a=>{if(!ct(a,2,3))return E('#VALUE!');const c=B(V(a[0]));if(Y(c))return c;return c?V(a[1]):a.length===3?V(a[2]):false},
VLOOKUP:a=>{if(!ct(a,3,4))return E('#VALUE!');const v=V(a[0]);if(Y(v))return v;if(v===null)return E('#N/A');const q=h(a[1]);if(!q)return E('#VALUE!');const c=wh(J(V(a[2])));if(Y(c))return c;const p=a.length===4?B(V(a[3])):true;if(Y(p))return p;if(c<1)return E('#VALUE!');if(c>q.c2-q.c1+1)return E('#REF!');const k=lk(v,z({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);return k<0?E('#N/A'):g(q.c1+c-1,q.r1+k)},
INDEX:a=>{if(!ct(a,2,3))return E('#VALUE!');const q=h(a[0]);if(!q)return E('#VALUE!');let r=wh(J(V(a[1])));if(Y(r))return r;let c=1;if(a.length===3){c=wh(J(V(a[2])));if(Y(c))return c}else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return E('#REF!');return g(q.c1+c-1,q.r1+r-1)},
MATCH:a=>{if(!ct(a,2,3))return E('#VALUE!');const v=V(a[0]);if(Y(v))return v;if(v===null)return E('#N/A');const q=h(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length===3){t=wh(J(V(a[2])));if(Y(t))return t;t=Math.sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2)return E('#N/A');const k=lk(v,z(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let o='';for(const x of a){const q=h(x);for(const v of q?z(q):[V(x)]){const t=tx(v);if(Y(t))return t;o+=t}}return o},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!ct(a,1,1))return E('#VALUE!');const t=tx(V(a[0]));return Y(t)?t:t.length},
DATE:a=>{if(!ct(a,3,3))return E('#VALUE!');const p=[];for(const x of a){const v=wh(J(V(x)));if(Y(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:E('#NUM!')},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(!ct(a,1,2))return E('#VALUE!');const t=tx(V(a[0]));if(Y(t))return t;const m=a.length===2?wh(J(V(a[1]))):1;if(Y(m))return m;if(m<0)return E('#VALUE!');return l?t.slice(0,m):m?t.slice(-m):''}
function pt(a,k){if(!ct(a,1,1))return E('#VALUE!');let v=J(V(a[0]));if(Y(v))return v;v=Math.floor(v);if(v<61||v>2958465)return E('#NUM!');const t=new Date((v-25569)*864e5);return k===0?t.getUTCFullYear():k===1?t.getUTCMonth()+1:t.getUTCDate()}
function V(n){switch(n[0]){case'l':return n[1];case'r':return g(n[1],n[2]);case'g':case'n':return E(n[0]==='g'?'#VALUE!':'#NAME?');case'u':{const v=V(n[2]);if(n[1]==='+')return v;const x=J(v);return Y(x)?x:-x||0}case'p':{const x=J(V(n[1]));return Y(x)?x:x/100}case'f':{const e=FN[n[1]];return!e?E('#NAME?'):e(n[2])}case'b':return bn(n[1],V(n[2]),V(n[3]))}}
function bn(o,a,b){if(o==='&'){const x=tx(a);if(Y(x))return x;const y=tx(b);return Y(y)?y:x+y}if(o==='='||o[0]==='<'||o[0]==='>'){if(Y(a))return a;if(Y(b))return b;const d=O(a,b);return o==='='?d===0:o==='<>'?d!==0:o[0]==='>'?o[1]?d>=0:d>0:o[1]?d<=0:d<0}const x=J(a);if(Y(x))return x;const y=J(b);if(Y(y))return y;if(o!=='^')return o==='/'&&y===0?E('#DIV/0!'):f(o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:x/y);if(x===0)return y===0?E('#NUM!'):y<0?E('#DIV/0!'):0;const p=Math.pow(x,y);return Number.isNaN(p)?E('#NUM!'):f(p)}
const fm=v=>Y(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':''+v;
return L.map(r=>`${r}\t${fm(g(r.charCodeAt(0)-64,+r.slice(1)))}\n`).join('');
}
for(const id of readdirSync(I)){mkdirSync(U+'/'+id,{recursive:true});writeFileSync(U+'/'+id+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
