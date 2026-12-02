import fs from'fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
const D='#DIV/0!',V='#VALUE!',R='#REF!',N='#NAME?',A='#N/A',U='#NUM!';
const er=c=>({e:c}),at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let NM=[];
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![A-Za-z0-9_.(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(s){
 NM=[];TR.lastIndex=0;let m;const nx=()=>m=TR.exec(s);nx();
 const O=v=>m?.[5]===v?(nx(),v):0;
 const B=(n,o)=>()=>{let a=n();while(o.includes(m?.[5])){const p=m[5];nx();a=[7,p,a,n()];}return a;};
 const P=()=>{
  if(O('-'))return[5,'-',P()];if(O('+'))return P();
  const x=m;nx();
  if(x[1]!==undefined)return[0,+x[1]];
  if(x[2]!==undefined)return[0,x[2].slice(1,-1).replaceAll('""','"')];
  if(x[3]!==undefined){const[a,b=a]=x[3].replaceAll('$','').split(':').map(at),y=[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];NM.push(y);return y;}
  if(x[4]!==undefined){
   const w=x[4].toUpperCase();
   if(O('(')){const a=[];if(!O(')')){a.push(K());while(O(','))a.push(K());O(')');}return[4,w,a];}
   const b={TRUE:true,FALSE:false}[w];
   return b===undefined?[3,w]:[0,b];
  }
  const e=K();O(')');return e;
 };
 const Q=()=>{let a=P();while(O('%'))a=[6,a];return a;};
 let K=Q;for(const o of['^','*/','+-','&','=<><=>='])K=B(K,o);
 return K();
}
const EP=-22091616e5;
function wb(t){
 const BF={TRUE:true,FALSE:false},G={},F=[];
 for(const L of t.trimEnd().split('\n')){
  const[f,s]=L.split('\t'),[c,r]=at(f),x={c,r,f};
  if(s[0]==='='){x.a=ps(s.slice(1));x.n=NM;F.push(x);}
  else x.v=s[0]==="'"?s.slice(1):BF[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
  G[r*32+c]=x;
 }
 const cyc=f=>{const e=[f],q=[f];while(q.length){const w=q.pop();for(const s of w.n)for(const g of F)if(g.c>=s[1]&&g.c<=s[3]&&g.r>=s[2]&&g.r<=s[4]){if(g===f)return 1;e.includes(g)||(e.push(g),q.push(g));}}return 0;};
 for(const f of F)if(cyc(f))f.y=1;
 const get=(c,r)=>{const x=G[r*32+c];if(!x)return null;if(!x.a||x.y)return x.y?er('#CIRC!'):x.v;try{x.v??=ev(x.a)??0;}catch(e){x.v=e}return x.v;};
 const NT=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/;
 const CT=[
  [v=>v,v=>{const m=NT.exec(v.trim());if(!m)throw er(V);return+m[1]/(m[2]?100:1);},v=>+v,0],
  [v=>''+v.toPrecision(15)*1,v=>v,v=>v?'TRUE':'FALSE',''],
  [v=>v!==0,v=>{const u=BF[v.toUpperCase()];if(u===undefined)throw er(V);return u;},v=>v,false],
 ];
 const cv=(v,m)=>{
  if(v?.e)throw v;
  if(v===null)return CT[m][3];
  return CT[m][rk(v)](v);
 };
 const rk=v=>v===+v?0:typeof v==='string'?1:2;
 const z=t=>t===0?0:t===1?'':false;
 const ord=(a,b)=>{
  if(b?.e)throw b;
  a??=z(rk(b));
  b??=z(rk(a));
  const x=rk(a),y=rk(b);
  if(x!==y)return x<y?-1:1;
  if(x===1){a=a.toLowerCase();b=b.toLowerCase();}
  return a<b?-1:a>b?1:0;
 };
 const co=(n,f)=>{const q=n[0]===2?n:null;if(!q)return null;const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=(f?q[1]:q[3]);c++)o.push(get(c,r));return o;};
 const lk=(v,l,t)=>{
  let f=-1,k=-1;const w=rk(v);
  for(const x of l){
   k++;
   if(x==null||x?.e||rk(x)!==w)continue;
   const o=ord(x,v);
   if(!t){if(!o)return k;}
   else if(t<0?o>=0:o<=0)f=k;
   else break;
  }
  return f;
 };
 const fin=x=>isFinite(x)?x:er(U);
 const wn=a=>~~cv(ev(a),0);
 const ck=(a,l,h)=>{if(a.length<l|a.length>h)throw er(V);};
 const ag=(a,k)=>{
  const x=[];
  for(const n of a)for(const v of co(n)??[cv(ev(n),0)]){if(v?.e)throw v;if(v===+v)x.push(v);}
  if(!x.length)return k===1?er(D):0;
  let s=0;for(const v of x)s+=v;
  return k===0?fin(s):k===1?fin(s/x.length):k===2?Math.min(...x):Math.max(...x);
 };
 const FN={
  SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
  COUNT:a=>{let n=0;for(const x of a){const c=co(x);if(c){for(const v of c)if(v===+v)n++;}else try{const v=ev(x);if(v!==null&&!v?.e){cv(v,0);n++;}}catch(e){}}return n;},
  IF:a=>{ck(a,2,3);const c=cv(ev(a[0]),2);return c?ev(a[1]):a[2]?ev(a[2]):false;},
  VLOOKUP:a=>vm(a,1),MATCH:a=>vm(a,0),
  INDEX:a=>{ck(a,2,3);const q=a[0];if(q[0]!==2)throw er(V);let r=wn(a[1]),c=1;if(a[2])c=wn(a[2]);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1|c<1)throw er(V);if(r>q[4]-q[2]+1|c>q[3]-q[1]+1)throw er(R);return get(q[1]+c-1,q[2]+r-1);},
  CONCAT:a=>{let s='';for(const x of a)for(const v of co(x)??[ev(x)])s+=cv(v,1);return s;},
  LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
  LEN:a=>{ck(a,1,1);return cv(ev(a[0]),1).length;},
  DATE:a=>{ck(a,3,3);const[y,m,d]=a.map(wn);if(y<1900|y>9999)return er(U);const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s>=61&s<=2958465?s:er(U);},
  YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
 };
 function vm(a,isV){
  ck(a,isV?3:2,isV?4:3);const v=ev(a[0]);if(v?.e)throw v;if(v===null)throw er(A);
  const q=a[1];if(q[0]!==2)throw er(V);
  let k,c,L,t;
  if(isV){
   c=wn(a[2]);const p=!a[3]||cv(ev(a[3]),2);
   if(c<1|c>q[3]-q[1]+1)throw er(c<1?V:R);
   L=co(q,1);t=p?1:0;
  }else{
   t=a[2]?Math.sign(wn(a[2])):1;
   if(q[2]-q[4]&&q[1]-q[3])throw er(A);
   L=co(q);
  }
  k=lk(v,L,t);
  if(k<0)throw er(A);
  return isV?get(q[1]+c-1,q[2]+k):k+1;
 }
 function sd(a,l){ck(a,1,2);const t=cv(ev(a[0]),1);const n=a[1]?wn(a[1]):1;if(n<0)throw er(V);return l?t.slice(0,n):t.slice(-n||1/0);}
 function pt(a,k){ck(a,1,1);let n=~~cv(ev(a[0]),0);if(n<61|n>2958465)return er(U);return+new Date(EP+n*864e5).toISOString().split('-')[k].slice(0,k?2:4);}
 function ev(n){
  const k=n[0];
  if(k===0)return n[1];
  if(k===2){if(n[3]-n[1]|n[4]-n[2])throw er(V);return get(n[1],n[2]);}
  if(k===3)throw er(N);
  if(k===5)return-cv(ev(n[2]),0)||0;
  if(k===6)return cv(ev(n[1]),0)/100;
  if(k===4){const f=FN[n[1]];if(!f)throw er(N);return f(n[2]);}
  const a=ev(n[2]);if(a?.e)return a;const o=n[1],b=ev(n[3]);
  if(o==='&')return cv(a,1)+cv(b,1);
  if('=<>'.includes(o[0])){const r=ord(a,b),d=o[0]==='<'?1:-1;return o==='='?r===0:o==='<>'?r!==0:o[1]==='='?r*d<=0:r*d<0;}
  const x=cv(a,0),y=cv(b,0);
  if(o==='^'){if(!x&&!y)throw er(U);if(!x&&y<0)throw er(D);const p=x**y;if(p!==p)throw er(U);return fin(p);}
  if(o==='/'){if(!y)throw er(D);return fin(x/y);}
  return fin(o==='+'?x+y:o==='-'?x-y:x*y);
 }
 const fmt=v=>v?.e||(typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v);
 return F.map(x=>x.f+'\t'+fmt(get(x.c,x.r))+'\n').join('');
}
for(const d of fs.readdirSync(I)){const p=O+'/'+d;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',wb(''+fs.readFileSync(I+'/'+d+'/workbook.txt')));}
