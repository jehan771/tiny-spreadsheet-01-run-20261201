import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^'],[]];
const EP=Date.UTC(1899,11,30);
const ERR=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const E=v=>v&&typeof v==='object'&&v.e;
const F=i=>{throw{e:ERR[i]}};
const N=x=>isFinite(x)?x:F(5);
const W=Math.trunc;
const tr=a=>W(A(e(a)));
let m;
function A(v){if(typeof v==='number')return v;if(v===null)return 0;if(typeof v==='boolean')return v?1:0;m=NT.exec(v)||F(1);return m[4]?+m[1]/100:+m[1]}
function T(v){return typeof v==='string'?v:v===null?'':typeof v==='boolean'?v?'TRUE':'FALSE':''+(v===0?0:+v.toPrecision(15))}
function B(v){return typeof v==='boolean'?v:v===null?false:typeof v==='number'?v!==0:(v=v.toUpperCase(),v==='TRUE'||v==='FALSE'?v==='TRUE':F(1))}
const zv=v=>typeof v==='number'?0:typeof v==='string'?'':false;
function Q(a,b){if(a===null)a=zv(b);if(b===null)b=zv(a);if(typeof a!==typeof b)return typeof a==='number'||typeof a==='string'&&typeof b==='boolean'?-1:1;if(typeof a==='string')a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
function L(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(typeof x!==typeof v)continue;const o=Q(x,v);if(!t?o===0:o*t<=0){if(!t)return k;f=k}else if(t)break}return f}
function P(w,k){ck(w,1,1);const n=Math.floor(A(e(w[0]))),d=new Date(EP+n*864e5);if(n<61||n>2958465)F(5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function D(w,l){ck(w,1,2);const t=T(e(w[0])),n=w[1]?W(A(e(w[1]))):1;if(n<0)F(1);return l?t.slice(0,n):n?t.slice(-n):''}
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function G(src){
const T=[];
while(m=R.exec(src))T.push(m);
let i=0;
const o=v=>T[i]?.[5]===v;
const r=()=>{const t=T[i++];if(!t)throw 0;if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];if(t[3]){const s=t[3].replaceAll('$','').split(':'),a=C(s[0]),q=C(s[1]||s[0]);return['g',Math.min(a[0],q[0]),Math.min(a[1],q[1]),Math.max(a[0],q[0]),Math.max(a[1],q[1]),s[1]?0:1]}if(t[4]){const w=t[4].toUpperCase();if(o('(')){i++;const A=[];while(!o(')')){A.push(pr(0));if(o(','))i++;else break}if(!o(')'))throw 0;i++;return['f',w,A]}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w]}if(t[5]==='('){const a=pr(0);if(!o(')'))throw 0;i++;return a}throw 0};
const u=()=>o('-')||o('+')?['n',T[i++][5],u()]:r();
const pc=()=>{let a=u();while(o('%')){i++;a=['n','%',a]}return a};
const pr=l=>{let a=l===5?pc():pr(l+1);while((m=T[i])&&LV[l].includes(m[5]))a=['b',T[i++][5],a,pr(l+1)];return a};
const t=pr(0);
if(T[i])throw 0;
return t;
}
let M;
function g(c,r){const x=M[r*32+c];if(!x)return null;if(x.v!=null||!x.f)return x.v;try{x.v=e(x.a)??0}catch(o){x.v=o}return x.v}
const $=(c,r)=>{const v=g(c,r);if(E(v))throw v;return v};
function e(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='m')F(3);
if(k==='g')return n[5]?$(n[1],n[2]):F(1);
if(k==='n'){let v=e(n[2]);return n[1]==='+'?v:(v=A(v),n[1]==='%'?v/100:-v||0)}
if(k==='f'){const f=n[1],h=FN[f];if(!h)F(3);return h(n[2])}
const a=e(n[2]),b=e(n[3]),op=n[1];
if(op==='&')return T(a)+T(b);
const o=Q(a,b),ci=LV[0].indexOf(op);
if(ci>=0)return[o===0,o!==0,o<0,o>0,o<=0,o>=0][ci];
const x=A(a),y=A(b);
return op==='+'?N(x+y):op==='-'?N(x-y):op==='*'?N(x*y):op==='/'?y?N(x/y):F(0):!x&&!y?F(5):!x&&y<0?F(0):N(x**y);
}
const k=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:null;
const U=n=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(g(c,r));return o};
const H=w=>w.flatMap(a=>(a[0]==='g'?U(a):[A(e(a))]).filter(v=>{if(E(v))throw v;return typeof v==='number'}));
const ck=(w,a,b)=>w.length<a||w.length>b?F(1):0;
const FN={__proto__:null,
SUM:w=>N(H(w).reduce((a,b)=>a+b,0)),
AVERAGE:w=>{const x=H(w);return x.length?N(x.reduce((a,b)=>a+b,0)/x.length):F(0)},
MIN:w=>{const x=H(w);return x.length?Math.min(...x):0},
MAX:w=>{const x=H(w);return x.length?Math.max(...x):0},
COUNT:w=>w.reduce((n,a)=>{if(a[0]==='g')return n+U(a).filter(v=>typeof v==='number').length;try{const v=e(a);if(typeof v==='number'||typeof v==='boolean')return n+1;if(typeof v==='string'){A(v);return n+1}}catch{}return n},0),
IF:w=>{ck(w,2,3);return B(e(w[0]))?e(w[1]):w[2]?e(w[2]):false},
VLOOKUP:w=>{ck(w,3,4);const v=e(w[0]);if(v===null)F(4);const q=k(w[1]);if(!q)F(1);const c=tr(w[2]),p=w[3]?B(e(w[3])):true;if(c<1||c>q[2]-q[0]+1)F(c<1?1:2);const n=L(v,U(['g',q[0],q[1],q[0],q[3],0]),p?1:0);return n<0?F(4):$(q[0]+c-1,q[1]+n)},
INDEX:w=>{ck(w,2,3);const q=k(w[0]);if(!q)F(1);let r=tr(w[1]),c=1;if(w[2])c=tr(w[2]);else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)F(r<1||c<1?1:2);return $(q[0]+c-1,q[1]+r-1)},
MATCH:w=>{ck(w,2,3);const v=e(w[0]);if(v===null)F(4);const q=k(w[1]);if(!q)F(1);let t=1;if(w[2])t=Math.sign(tr(w[2]));if(q[1]!==q[3]&&q[0]!==q[2])F(4);const n=L(v,U(w[1]),t);return n<0?F(4):n+1},
CONCAT:w=>{let s='';for(const a of w)for(const v of a[0]==='g'?U(a):[e(a)]){if(E(v))throw v;s+=T(v)}return s},
LEFT:w=>D(w,true),
RIGHT:w=>D(w,false),
LEN:w=>w.length-1?F(1):T(e(w[0])).length,
DATE:w=>{ck(w,3,3);const p=w.map(tr);let s;if(p[0]<1900||p[0]>9999||(s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5)<61||s>2958465)F(5);return s},
YEAR:w=>P(w,0),
MONTH:w=>P(w,1),
DAY:w=>P(w,2),
};
function Y(s){return s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}
function V(v){return E(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':''+(v+0)}
function X(n,cb){const t=n[0];if(t==='g'){if(n[5])cb(n[1],n[2]);else for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)cb(c,r)}else if(t==='b'){X(n[2],cb);X(n[3],cb)}else if(t==='n')X(n[2],cb);else if(t==='f')for(const a of n[2])X(a,cb)}
function J(x,t,s){let c=false;X(x.a,(cc,rr)=>{const y=M[rr*32+cc];if(y&&y.f&&!s.has(y)&&s.add(y)&&(y===t||J(y,t,s)))c=true});return c}
function Z(text){M={};const C=[];for(const line of text.split('\n')){if(!line)continue;const[a,s]=line.split('\t'),c=a.charCodeAt(0)-64,r=+a.slice(1),f=s[0]==='=';const x={c,r,t:a,f,a:null};if(f)x.a=G(s.slice(1));else x.v=Y(s);M[r*32+c]=x;C.push(x)}const d=C.filter(x=>x.f);for(const x of d)if(J(x,x,new Set())){x.v={e:ERR[6]};x.f=false}return d.map(x=>x.t+'\t'+V(g(x.c,x.r))+'\n').join('')}
fs.readdirSync(I).forEach(id=>{fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',Z(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))})
