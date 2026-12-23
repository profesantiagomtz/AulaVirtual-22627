// Simulador MySQL Server 8 + Workbench (motor sobre SQLite/sql.js). Lo usa la pestaña Simulador del aula.
/* ===== Simulador MySQL 8 (motor sobre SQLite/sql.js) ===== */
const WBM=(()=>{
const VER='8.0.40';
const q1=s=>"'"+String(s).replace(/'/g,"''")+"'";
const qi=s=>'"'+String(s).replace(/"/g,'""')+'"';
const bt=s=>'`'+s+'`';
const lc=s=>String(s).toLowerCase();
function E(code,msg,state){const e=new Error(msg);e.code=code;e.my=true;e.state=state||(code===1064?'42000':'HY000');return e}
const SYSDB=['information_schema','mysql','performance_schema','sys'];

/* ---------- léxico ---------- */
function lex(src){
  const T=[];let i=0;const n=src.length;
  while(i<n){
    const c=src[i],d=src[i+1];
    if(/\s/.test(c)){let j=i+1;while(j<n&&/\s/.test(src[j]))j++;T.push({t:'ws',v:src.slice(i,j),p:i});i=j;continue}
    if((c==='-'&&d==='-'&&(i+2>=n||/\s/.test(src[i+2])))||c==='#'){let j=src.indexOf('\n',i);if(j<0)j=n;T.push({t:'c',v:src.slice(i,j),p:i});i=j;continue}
    if(c==='/'&&d==='*'){let j=src.indexOf('*/',i+2);j=j<0?n:j+2;T.push({t:'c',v:src.slice(i,j),p:i});i=j;continue}
    if(c==="'"||c==='"'){let j=i+1,val='';
      while(j<n){const x=src[j];
        if(x==='\\'&&j+1<n){const y=src[j+1];val+=({n:'\n',t:'\t',r:'\r','0':'\0',b:'\b',Z:'\x1a'})[y]??((y==='%'||y==='_')?'\\'+y:y);j+=2;continue}
        if(x===c){if(src[j+1]===c){val+=c;j+=2;continue}break}
        val+=x;j++}
      T.push({t:'s',v:src.slice(i,j+1),s:val,p:i,open:j>=n});i=j+1;continue}
    if(c==='`'){let j=i+1,val='';while(j<n){if(src[j]==='`'){if(src[j+1]==='`'){val+='`';j+=2;continue}break}val+=src[j];j++}T.push({t:'id',v:src.slice(i,j+1),s:val,p:i});i=j+1;continue}
    if(/[0-9]/.test(c)||(c==='.'&&/[0-9]/.test(d||'')&&!(T.length&&/^(w|id)$/.test(T[T.length-1].t)))){
      const m=/^(0x[0-9a-f]+|[0-9]*\.?[0-9]+(e[+-]?[0-9]+)?)/i.exec(src.slice(i));let j=i+m[0].length;
      if(/[A-Za-z_$]/.test(src[j]||'')){let k=j;while(k<n&&/[\w$]/.test(src[k]))k++;T.push({t:'w',v:src.slice(i,k),p:i});i=k;continue}
      T.push({t:'n',v:m[0],p:i});i=j;continue}
    if(c==='@'){
      if(d==='@'){const m=/^@@(?:(?:global|session|local)\.)?[\w$]+/i.exec(src.slice(i));if(m){T.push({t:'sv',v:m[0],p:i});i+=m[0].length;continue}}
      const m=/^@(?:[\w.$]+|`[^`]*`)/.exec(src.slice(i));if(m){T.push({t:'v',v:m[0],p:i});i+=m[0].length;continue}}
    if(/[A-Za-z_$\u00C0-\uFFFF]/.test(c)){let j=i+1;while(j<n&&/[\w$\u00C0-\uFFFF]/.test(src[j]))j++;T.push({t:'w',v:src.slice(i,j),p:i});i=j;continue}
    const o=['<=>','<>','!=','<=','>=','||','&&',':=','<<','>>'].find(o=>src.startsWith(o,i));
    if(o){T.push({t:'op',v:o,p:i});i+=o.length;continue}
    T.push({t:'op',v:c,p:i});i++}
  return T}

/* ---------- separar instrucciones (con DELIMITER) ---------- */
function split(src){
  const out=[];let delim=';',i=0,st=-1;const n=src.length;
  const lineAt=p=>{let l=1;for(let k=0;k<p;k++)if(src.charCodeAt(k)===10)l++;return l};
  const push=(e,de)=>{if(st>=0){const sql=src.slice(st,e).trim();if(sql)out.push({sql,start:st,end:de,line:lineAt(st),delim});}st=-1};
  while(i<n){
    const c=src[i];
    if(st<0){const ls=src.lastIndexOf('\n',i-1)+1;
      if(/^[ \t]*$/.test(src.slice(ls,i))){const m=/^DELIMITER[ \t]+(\S+)[^\n]*/i.exec(src.slice(i,i+200));if(m){delim=m[1];i+=m[0].length;continue}}}
    if(/\s/.test(c)){i++;continue}
    if((c==='-'&&src[i+1]==='-'&&(i+2>=n||/\s/.test(src[i+2])))||c==='#'){const j=src.indexOf('\n',i);i=j<0?n:j;continue}
    if(c==='/'&&src[i+1]==='*'){const j=src.indexOf('*/',i+2);i=j<0?n:j+2;continue}
    if(src.startsWith(delim,i)){if(st<0)st=i;push(i,i+delim.length);i+=delim.length;continue}
    if(st<0)st=i;
    if(c==="'"||c==='"'||c==='`'){let j=i+1;while(j<n){if(src[j]==='\\'&&c!=='`'){j+=2;continue}if(src[j]===c){if(src[j+1]===c){j+=2;continue}break}j++}i=j+1;continue}
    i++}
  push(n,n);return out}

/* ---------- utilidades de fecha y funciones MySQL ---------- */
const p2=x=>String(x).padStart(2,'0');
const fmtD=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const fmtT=d=>`${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`;
const fmtDT=d=>fmtD(d)+' '+fmtT(d);
function pd(v){if(v==null)return null;const m=/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/.exec(String(v));if(!m)return null;
  const d=new Date(+m[1],+m[2]-1,+m[3],+(m[4]||0),+(m[5]||0),+(m[6]||0));return isNaN(d)?null:d}
const hasTime=v=>/\d{1,2}:\d{2}/.test(String(v));
const DN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
function addI(v,n,u,sg){const d=pd(v);if(!d)return null;n=+n*sg;u=String(u).toUpperCase();
  if(u==='DAY')d.setDate(d.getDate()+n);else if(u==='WEEK')d.setDate(d.getDate()+7*n);else if(u==='MONTH')d.setMonth(d.getMonth()+n);else if(u==='QUARTER')d.setMonth(d.getMonth()+3*n);else if(u==='YEAR')d.setFullYear(d.getFullYear()+n);
  else if(u==='HOUR')d.setHours(d.getHours()+n);else if(u==='MINUTE')d.setMinutes(d.getMinutes()+n);else if(u==='SECOND')d.setSeconds(d.getSeconds()+n);
  return hasTime(v)||/HOUR|MINUTE|SECOND/.test(u)?fmtDT(d):fmtD(d)}
function dfmt(v,f){const d=pd(v);if(!d||f==null)return null;
  return String(f).replace(/%([a-zA-Z%])/g,(_,k)=>({Y:d.getFullYear(),y:String(d.getFullYear()).slice(2),m:p2(d.getMonth()+1),c:d.getMonth()+1,d:p2(d.getDate()),e:d.getDate(),H:p2(d.getHours()),h:p2(d.getHours()%12||12),i:p2(d.getMinutes()),s:p2(d.getSeconds()),S:p2(d.getSeconds()),p:d.getHours()<12?'AM':'PM',M:MN[d.getMonth()],b:MN[d.getMonth()].slice(0,3),W:DN[d.getDay()],a:DN[d.getDay()].slice(0,3),j:String(Math.floor((d-new Date(d.getFullYear(),0,1))/864e5)+1).padStart(3,'0'),T:fmtT(d),'%':'%'})[k]??k)}
/* SHA-256 (para SHA2) */
function sha256(str){
  const b=typeof str==='string'?new TextEncoder().encode(str):str;
  const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  let H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const l=b.length,m=new Uint8Array(((l+9+63)>>6)<<6);m.set(b);m[l]=0x80;const bits=l*8;m[m.length-4]=bits>>>24;m[m.length-3]=bits>>>16;m[m.length-2]=bits>>>8;m[m.length-1]=bits;
  const w=new Array(64),r=(x,k)=>(x>>>k)|(x<<(32-k));
  for(let o=0;o<m.length;o+=64){for(let t=0;t<16;t++)w[t]=(m[o+4*t]<<24)|(m[o+4*t+1]<<16)|(m[o+4*t+2]<<8)|m[o+4*t+3];
    for(let t=16;t<64;t++){const s0=r(w[t-15],7)^r(w[t-15],18)^(w[t-15]>>>3),s1=r(w[t-2],17)^r(w[t-2],19)^(w[t-2]>>>10);w[t]=(w[t-16]+s0+w[t-7]+s1)|0}
    let [a,bb,c,d,e,f,g,h]=H;
    for(let t=0;t<64;t++){const S1=r(e,6)^r(e,11)^r(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[t]+w[t])|0,S0=r(a,2)^r(a,13)^r(a,22),mj=(a&bb)^(a&c)^(bb&c),t2=(S0+mj)|0;h=g;g=f;f=e;e=(d+t1)|0;d=c;c=bb;bb=a;a=(t1+t2)|0}
    H=H.map((x,k)=>(x+[a,bb,c,d,e,f,g,h][k])|0)}
  return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')}
function aes(v,k,dec){if(v==null||k==null)return null;const key=new TextEncoder().encode(sha256(String(k)));
  const xo=b=>b.map((x,i)=>x^key[i%key.length]);
  if(!dec){const b=new TextEncoder().encode(String(v));const out=new Uint8Array(b.length+8);out.set(new TextEncoder().encode(sha256(String(k)).slice(0,8)));out.set(xo(b),8);return out}
  const b=v instanceof Uint8Array?v:new TextEncoder().encode(String(v));if(b.length<8)return null;
  if(new TextDecoder().decode(b.slice(0,8))!==sha256(String(k)).slice(0,8))return null;return xo(b.slice(8))}
function variadic(f){Object.defineProperty(f,'length',{value:-1});return f}
function regFns(D,S){
  const now=()=>new Date();
  const F={
    now:()=>fmtDT(now()),utc_now:()=>new Date().toISOString().slice(0,19).replace('T',' '),curdate:()=>fmtD(now()),curtime:()=>fmtT(now()),
    year:v=>{const d=pd(v);return d?d.getFullYear():null},month:v=>{const d=pd(v);return d?d.getMonth()+1:null},day:v=>{const d=pd(v);return d?d.getDate():null},
    dayofmonth:v=>{const d=pd(v);return d?d.getDate():null},hour:v=>{const m=/(\d{1,2}):(\d{2})/.exec(v??'');return m?+m[1]:null},minute:v=>{const m=/(\d{1,2}):(\d{2})/.exec(v??'');return m?+m[2]:null},
    dayname:v=>{const d=pd(v);return d?DN[d.getDay()]:null},monthname:v=>{const d=pd(v);return d?MN[d.getMonth()]:null},dayofweek:v=>{const d=pd(v);return d?d.getDay()+1:null},weekday:v=>{const d=pd(v);return d?(d.getDay()+6)%7:null},
    datediff:(a,b)=>{const x=pd(a),y=pd(b);if(!x||!y)return null;return Math.round((Date.UTC(x.getFullYear(),x.getMonth(),x.getDate())-Date.UTC(y.getFullYear(),y.getMonth(),y.getDate()))/864e5)},
    date_add_:(v,n,u)=>addI(v,n,u,1),date_sub_:(v,n,u)=>addI(v,n,u,-1),
    timestampdiff_:(u,a,b)=>{const x=pd(a),y=pd(b);if(!x||!y)return null;u=String(u).toUpperCase();const ms=y-x;
      if(u==='YEAR'||u==='MONTH'||u==='QUARTER'){let m=(y.getFullYear()-x.getFullYear())*12+(y.getMonth()-x.getMonth());if(y.getDate()<x.getDate())m-=(m>0?1:0);return u==='YEAR'?Math.trunc(m/12):u==='QUARTER'?Math.trunc(m/3):m}
      return Math.trunc(ms/({DAY:864e5,WEEK:6048e5,HOUR:36e5,MINUTE:6e4,SECOND:1e3})[u]||ms)},
    last_day:v=>{const d=pd(v);return d?fmtD(new Date(d.getFullYear(),d.getMonth()+1,0)):null},
    date_format:(v,f)=>dfmt(v,f),
    left_:(s,n)=>s==null?null:String(s).slice(0,Math.max(0,n)),right_:(s,n)=>s==null?null:(n>0?String(s).slice(-n):''),
    lpad:(s,n,p)=>s==null?null:(String(s).length>=n?String(s).slice(0,n):String(s).padStart(n,p)),rpad:(s,n,p)=>s==null?null:(String(s).length>=n?String(s).slice(0,n):String(s).padEnd(n,p)),
    reverse:s=>s==null?null:[...String(s)].reverse().join(''),repeat_:(s,n)=>s==null?null:String(s).repeat(Math.max(0,n)),space:n=>' '.repeat(Math.max(0,n)),
    truncate_:(x,d)=>{if(x==null)return null;const f=10**d;return Math.trunc(x*f)/f},
    format_:(x,d)=>{if(x==null)return null;return Number(x).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})},
    ceil:x=>x==null?null:Math.ceil(x),ceiling:x=>x==null?null:Math.ceil(x),floor:x=>x==null?null:Math.floor(x),pow:(a,b)=>a==null||b==null?null:a**b,power:(a,b)=>a==null||b==null?null:a**b,
    sqrt:x=>x==null||x<0?null:Math.sqrt(x),mod:(a,b)=>a==null||b==null||b==0?null:a%b,rand:()=>Math.random(),pi:()=>3.141593,sign:x=>x==null?null:Math.sign(x),
    exp:x=>x==null?null:Math.exp(x),ln:x=>x>0?Math.log(x):null,log10:x=>x>0?Math.log10(x):null,log2:x=>x>0?Math.log2(x):null,
    isnull:x=>x==null?1:0,version:()=>VER,database_:()=>S.cur||null,current_user_:()=>S.user?S.user.user+'@'+S.user.host:'root@localhost',
    connection_id:()=>S.cid||8,uuid:()=>'xxxxxxxx-xxxx-11ef-xxxx-xxxxxxxxxxxx'.replace(/x/g,()=>(Math.random()*16|0).toString(16)),
    current_role_:()=>S.roles&&S.roles.length?S.roles.map(r=>bt(r.split('@')[0])+'@'+bt(r.split('@')[1])).join(','):'NONE',
    sha2:(s,n)=>s==null?null:sha256(String(s)),sha1:s=>s==null?null:sha256(String(s)).slice(0,40),sha:s=>s==null?null:sha256(String(s)).slice(0,40),md5:s=>s==null?null:sha256(String(s)).slice(0,32),
    aes_encrypt:(v,k)=>aes(v,k),aes_decrypt:(v,k)=>aes(v,k,1),
    regexp:(re,s)=>{if(re==null||s==null)return null;try{return new RegExp(re,'i').test(s)?1:0}catch{return 0}},
    str_to_date:(s,f)=>{if(s==null)return null;const m=/(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s);if(m&&/%d\/%m\/%Y/.test(f))return `${m[3]}-${p2(m[2])}-${p2(m[1])}`;const d=pd(s);return d?fmtD(d):null},
    to_days:v=>{const d=pd(v);return d?Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)+719528:null},
  };
  F.upper=s=>s==null?null:typeof s==='string'?s.toUpperCase():s;F.lower=s=>s==null?null:typeof s==='string'?s.toLowerCase():s;F.ucase=F.upper;F.lcase=F.lower;
  for(const k in F)D.create_function(k,F[k]);
  D.create_function('concat',variadic((...a)=>a.some(x=>x==null)?null:a.map(x=>x instanceof Uint8Array?new TextDecoder().decode(x):String(x)).join('')));
  D.create_function('concat_ws',variadic((sep,...a)=>sep==null?null:a.filter(x=>x!=null).join(sep)));
  D.create_function('greatest',variadic((...a)=>a.some(x=>x==null)?null:a.reduce((m,x)=>x>m?x:m)));
  D.create_function('least',variadic((...a)=>a.some(x=>x==null)?null:a.reduce((m,x)=>x<m?x:m)));
  D.create_function('locate',variadic((sub,s,pos)=>sub==null||s==null?null:String(s).toLowerCase().indexOf(String(sub).toLowerCase(),(pos||1)-1)+1));
  D.create_function('round_',variadic((x,d)=>{if(x==null)return null;d=d||0;const f=10**d;return Math.sign(x)*Math.round(Math.abs(x)*f+1e-9)/f}));
  if(S&&S.regRoutines)S.regRoutines(D);
}

/* ---------- traducción de expresiones MySQL → SQLite ---------- */
const FN={IF:'iif',LEFT:'left_',RIGHT:'right_',TRUNCATE:'truncate_',DATABASE:'database_',SCHEMA:'database_',LCASE:'lower',UCASE:'upper',MID:'substr',SUBSTRING:'substr',
  CHAR_LENGTH:'length',CHARACTER_LENGTH:'length',CEILING:'ceil',POWER:'pow',CURRENT_USER:'current_user_',USER:'current_user_',SESSION_USER:'current_user_',SYSTEM_USER:'current_user_',
  REPEAT:'repeat_',NOW:'now',SYSDATE:'now',CURRENT_TIMESTAMP:'now',LOCALTIME:'now',LOCALTIMESTAMP:'now',CURRENT_DATE:'curdate',CURRENT_TIME:'curtime',UTC_TIMESTAMP:'utc_now',
  FORMAT:'format_',DATE_ADD:'date_add_',ADDDATE:'date_add_',DATE_SUB:'date_sub_',SUBDATE:'date_sub_',TIMESTAMPDIFF:'timestampdiff_',LAST_INSERT_ID:'last_insert_rowid',
  CURRENT_ROLE:'current_role_',ROUND:'round_',POSITION:'locate'};
const NOPAREN=new Set(['CURRENT_TIMESTAMP','CURRENT_DATE','CURRENT_TIME','LOCALTIME','LOCALTIMESTAMP','CURRENT_USER','UTC_TIMESTAMP']);
const UNITS=new Set(['DAY','WEEK','MONTH','QUARTER','YEAR','HOUR','MINUTE','SECOND']);
function lit(v){return v==null?'NULL':typeof v==='number'?String(v):q1(v)}
function tx(src,S,opt={}){
  const T=lex(src).filter(t=>t.t!=='c');
  const out=[];let depth=0,interval=0,unitNext=false;const castAt=[];
  const sig=k=>{for(let j=k+1;j<T.length;j++)if(T[j].t!=='ws')return j;return -1};
  const prevSig=k=>{for(let j=k-1;j>=0;j--)if(T[j].t!=='ws')return j;return -1};
  for(let k=0;k<T.length;k++){const t=T[k];
    if(t.t==='ws'){out.push(' ');continue}
    if(t.t==='s'){out.push(q1(t.s.replace(/\\([%_])/g,'$1')));continue}
    if(t.t==='v'){const nm=lc(t.v.slice(1).replace(/`/g,''));const j=sig(k);
      if(j>=0&&T[j].t==='op'&&T[j].v===':='){throw E(1064,'Simulador: las asignaciones := dentro de consultas no están disponibles. Usa SET @variable = valor;')}
      out.push(lit(S.uvars?S.uvars[nm]:null));continue}
    if(t.t==='sv'){out.push(lit(sysvar(S,t.v)));continue}
    if(t.t==='n'){out.push(t.v);continue}
    if(t.t==='op'){
      if(t.v==='('){depth++;out.push('(');continue}
      if(t.v===')'){depth--;out.push(')');if(castAt.length&&castAt[castAt.length-1]===depth+1)castAt.pop();continue}
      if(t.v==='/'){out.push(' * 1.0 / ');continue}
      if(t.v==='&&'){out.push(' AND ');continue}
      if(t.v==='||'){out.push(' OR ');continue}
      if(t.v==='<=>'){out.push(' IS ');continue}
      if(t.v==='!'){const j=sig(k);if(!(j>=0&&T[j].v==='=')){out.push(' NOT ');continue}}
      if(t.v===','&&interval&&depth<interval){interval=0}
      out.push(t.v);continue}
    // palabras e identificadores
    let name=t.t==='id'?t.s:t.v;const U=t.t==='w'?t.v.toUpperCase():null;const j=sig(k);const nx=j>=0?T[j]:null;
    const paren=nx&&nx.t==='op'&&nx.v==='(';
    // calificado db.tabla
    if(nx&&nx.t==='op'&&nx.v==='.'&&(t.t==='w'||t.t==='id')){
      const j2=sig(j);const t2=j2>=0?T[j2]:null;
      if(t2&&(t2.t==='w'||t2.t==='id')){const dbn=lc(name),tn=t2.t==='id'?t2.s:t2.v;
        const pj=prevSig(k);const afterDot=pj>=0&&T[pj].v==='.';
        if(!afterDot&&S.srv&&(S.srv.dbs[dbn]||SYSDB.includes(dbn))&&!(opt.aliases&&opt.aliases.has(lc(name)))){
          const j3=sig(j2);const thirdDot=j3>=0&&T[j3].v==='.';
          if(dbn==='mysql'&&lc(tn)==='user'&&!thirdDot){S.needUserTable=true;out.push('temp._wb_mysql_user');k=j2;continue}
          if(dbn===S.cur||thirdDot&&dbn===S.cur){out.push(qi(tn));k=j2;continue}
          if(!thirdDot)throw E(1105,`Simulador: solo se pueden consultar tablas de la base en uso (${S.cur||'ninguna'}). Ejecuta USE ${dbn}; primero.`);
        }}
    }
    if(t.t==='id'){out.push(qi(name));continue}
    if(U==='INTERVAL'){interval=depth||1;continue}
    if(interval&&UNITS.has(U)){out.push(`, '${U}'`);interval=0;continue}
    if(unitNext&&UNITS.has(U)){out.push(q1(U));unitNext=false;continue}
    if(U==='TIMESTAMPDIFF'&&paren){out.push('timestampdiff_');unitNext=true;continue}
    if(U==='SEPARATOR'){out.push(',');continue}
    if(U==='DIV'){out.push('/');continue}
    if(U==='MOD'&&!paren){out.push('%');continue}
    if(U==='RLIKE'){out.push('REGEXP');continue}
    if(U==='BINARY'&&!paren){continue}
    if(U==='XOR'){out.push('<>');continue}
    if(U==='FROM'&&nx&&nx.t==='w'&&nx.v.toUpperCase()==='DUAL'){k=j;continue}
    if(U==='FOR'&&nx&&nx.t==='w'&&/^(UPDATE|SHARE)$/i.test(nx.v)){k=j;let j2=sig(k);while(j2>=0&&T[j2].t==='w'&&/^(NOWAIT|SKIP|LOCKED|OF)$/i.test(T[j2].v)){k=j2;j2=sig(k)}continue}
    if(U==='LOCK'&&nx&&nx.t==='w'&&nx.v.toUpperCase()==='IN'){let c=0,kk=k;while(c<3){kk=sig(kk);c++}k=kk;continue}
    if(U==='CAST'&&paren){castAt.push(depth+1);out.push('CAST');continue}
    if(U==='AS'&&castAt.length&&castAt[castAt.length-1]===depth&&nx&&nx.t==='w'){
      const ty=nx.v.toUpperCase();let k2=j;let m='TEXT';
      if(/^(SIGNED|UNSIGNED)$/.test(ty)){m='INTEGER';const j3=sig(k2);if(j3>=0&&/^(INT|INTEGER)$/i.test(T[j3].v))k2=j3}
      else if(/^(DECIMAL|DOUBLE|FLOAT|REAL)$/.test(ty))m='REAL';else if(/^(BINARY)$/.test(ty))m='BLOB';
      const j4=sig(k2);if(j4>=0&&T[j4].v==='('){let d=0,kk=j4;for(;kk<T.length;kk++){if(T[kk].v==='(')d++;if(T[kk].v===')'){d--;if(!d)break}}k2=kk}
      out.push('AS '+m);k=k2;continue}
    if(U&&FN[U]&&(paren||NOPAREN.has(U))){out.push(FN[U]+(paren?'':'()'));if(paren&&NOPAREN.has(U)){const j2=sig(j);if(j2>=0&&T[j2].v===')'){out.push('()');k=j2;continue}}continue}
    out.push(t.t==='w'?t.v:qi(name));
  }
  return out.join('').replace(/\s+/g,' ').trim()}

function sysvar(S,v){const n=lc(v.replace(/^@@(global\.|session\.|local\.)?/i,''));
  const V={version:VER,version_comment:'MySQL Community Server - GPL',autocommit:S.autocommit?1:0,sql_safe_updates:S.safe?1:0,transaction_isolation:S.iso||'REPEATABLE-READ',tx_isolation:S.iso||'REPEATABLE-READ',
    port:S.srv?S.srv.cfg.port:3306,hostname:'LAB-PC',datadir:'C:\\ProgramData\\MySQL\\MySQL Server 8.0\\Data\\',basedir:'C:\\Program Files\\MySQL\\MySQL Server 8.0\\',
    character_set_server:'utf8mb4',character_set_database:'utf8mb4',collation_server:'utf8mb4_0900_ai_ci',default_storage_engine:'InnoDB',time_zone:'SYSTEM',max_connections:151,
    lower_case_table_names:1,foreign_key_checks:S.fkOff?0:1,sql_mode:'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION',
    innodb_lock_wait_timeout:50,log_bin:1,server_id:1,version_compile_os:'Win64',default_password_lifetime:0};
  if(n in V)return V[n];if(S.svars&&n in S.svars)return S.svars[n];throw E(1193,`Unknown system variable '${n}'`)}

/* ---------- cursor de tokens ---------- */
class P{constructor(sql){this.sql=sql;this.T=lex(sql).filter(t=>t.t!=='ws'&&t.t!=='c');this.i=0}
  get t(){return this.T[this.i]}
  U(k=0){const t=this.T[this.i+k];return t&&t.t==='w'?t.v.toUpperCase():t&&t.t==='op'?t.v:null}
  is(...w){return w.includes(this.U())}
  isSeq(...w){return w.every((x,k)=>this.U(k)===x)}
  acc(...w){if(this.is(...w)){return this.T[this.i++]}return null}
  accSeq(...w){if(this.isSeq(...w)){this.i+=w.length;return true}return false}
  end(){return this.i>=this.T.length}
  near(){const t=this.t;return t?this.sql.slice(t.p,t.p+80):''}
  err(){throw E(1064,`You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near '${this.near()}' at line ${this.t?this.sql.slice(0,this.t.p).split('\n').length:1}`)}
  exp(...w){const r=this.acc(...w);if(!r)this.err();return r}
  name(){const t=this.t;if(!t)this.err();if(t.t==='id'||t.t==='w'){this.i++;return t.t==='id'?t.s:t.v}if(t.t==='s'){this.i++;return t.s}this.err()}
  qname(){let a=this.name();if(this.U()==='.'){this.i++;const b=this.name();return {db:lc(a),n:b}}return {db:null,n:a}}
  str(){const t=this.t;if(t&&t.t==='s'){this.i++;return t.s}this.err()}
  group(){if(this.U()!=='(')this.err();const a=this.i;let d=0;for(;this.i<this.T.length;this.i++){const v=this.U();if(v==='(')d++;if(v===')'){d--;if(!d)break}}if(this.i>=this.T.length)this.err();const b=this.i++;return {a,b,text:this.sql.slice(this.T[a].p+1,this.T[b].p)}}
  rest(){return this.t?this.sql.slice(this.t.p):''}
  textFrom(a){return this.sql.slice(this.T[a].p,this.t?this.t.p:this.sql.length).trim()}
  list(fn){const r=[fn()];while(this.acc(','))r.push(fn());return r}
  cols(){const g=this.group();const p=new P(g.text);const r=p.list(()=>{const n=p.name();if(p.U()==='(')p.group();p.acc('ASC','DESC');return n});return r}
}
function splitTop(text){const T=lex(text);const parts=[];let d=0,s=0;for(const t of T){if(t.t==='op'){if(t.v==='(')d++;else if(t.v===')')d--;else if(t.v===','&&d===0){parts.push(text.slice(s,t.p));s=t.p+1}}}parts.push(text.slice(s));return parts.map(x=>x.trim()).filter(Boolean)}

/* ---------- tipos ---------- */
const INTR={TINYINT:[-128,127,255],SMALLINT:[-32768,32767,65535],MEDIUMINT:[-8388608,8388607,16777215],INT:[-2147483648,2147483647,4294967295],BIGINT:null};
const TYPES=new Set(['TINYINT','SMALLINT','MEDIUMINT','INT','BIGINT','DECIMAL','FLOAT','DOUBLE','BIT','CHAR','VARCHAR','TINYTEXT','TEXT','MEDIUMTEXT','LONGTEXT','BINARY','VARBINARY','TINYBLOB','BLOB','MEDIUMBLOB','LONGBLOB','DATE','DATETIME','TIMESTAMP','TIME','YEAR','ENUM','SET','JSON']);
function parseType(p,col){
  let b=p.U();if(!b||!/^[A-Z]/.test(b))p.err();p.i++;
  const al={INTEGER:'INT',BOOL:'TINYINT',BOOLEAN:'TINYINT',DEC:'DECIMAL',NUMERIC:'DECIMAL',FIXED:'DECIMAL',REAL:'DOUBLE',NCHAR:'CHAR',NVARCHAR:'VARCHAR',CHARACTER:'CHAR',INT4:'INT',INT8:'BIGINT',INT2:'SMALLINT',INT1:'TINYINT',MIDDLEINT:'MEDIUMINT',SERIAL:'BIGINT'};
  let args=null,uns=false,serial=b==='SERIAL';const boolT=b==='BOOL'||b==='BOOLEAN';
  if(b==='DOUBLE'&&p.is('PRECISION'))p.i++;
  if((b==='CHARACTER'||b==='CHAR'||b==='NATIONAL')&&p.is('VARYING')){p.i++;b='VARCHAR'}
  if(b==='NATIONAL'){b=p.U();p.i++}
  b=al[b]||b;
  if(!TYPES.has(b))p.i--,p.err();
  if(p.U()==='('){const g=p.group();const q=new P(g.text);args=q.list(()=>{const t=q.t;if(!t)q.err();q.i++;if(t.t==='s')return t.s;if(t.t==='n')return +t.v;q.i--;q.err()})}
  if(boolT)args=[1];
  while(p.is('UNSIGNED','SIGNED','ZEROFILL')){const w=p.U();p.i++;if(w!=='SIGNED')uns=true}
  if(serial)uns=true;
  if(b==='VARCHAR'||b==='VARBINARY'){if(!args)p.err()}
  if((b==='CHAR'||b==='BINARY')&&!args)args=[1];
  if(b==='DECIMAL'){args=args||[10,0];if(args.length===1)args.push(0);if(args[0]>65)throw E(1426,`Too-big precision ${args[0]} specified for '${col}'. Maximum is 65.`);if(args[1]>args[0])throw E(1427,`For float(M,D), double(M,D) or decimal(M,D), M must be >= D (column '${col}').`)}
  if(b==='CHAR'&&args[0]>255)throw E(1074,`Column length too big for column '${col}' (max = 255); use BLOB or TEXT instead`);
  if(b==='VARCHAR'&&args[0]>16383)throw E(1074,`Column length too big for column '${col}' (max = 16383); use BLOB or TEXT instead`);
  if((b==='ENUM'||b==='SET')&&(!args||args.some(a=>typeof a!=='string')))p.err();
  return {b,args,uns,serial}}
function typeStr(c){const b=c.b.toLowerCase();
  if(INTR.hasOwnProperty(c.b))return b+(c.b==='TINYINT'&&c.args&&c.args[0]===1?'(1)':'')+(c.uns?' unsigned':'');
  if(c.b==='DECIMAL')return `decimal(${c.args[0]},${c.args[1]})`+(c.uns?' unsigned':'');
  if(c.b==='ENUM'||c.b==='SET')return b+'('+c.args.map(a=>q1(a)).join(',')+')';
  if(c.args&&/CHAR|BINARY|FLOAT|DOUBLE|BIT/.test(c.b))return `${b}(${c.args.join(',')})`;
  return b}
const isText=c=>/CHAR|TEXT|ENUM|SET/.test(c.b);
const isInt=c=>INTR.hasOwnProperty(c.b)||c.b==='YEAR'||c.b==='BIT';
const fam=c=>isInt(c)?'int'+(c.uns?'u':''):c.b==='DECIMAL'?'dec'+c.args.join(','):/CHAR/.test(c.b)?'str':/TEXT/.test(c.b)?'text':c.b;

/* ---------- definiciones de tabla ---------- */
function parseDefault(p){
  if(p.U()==='('){const g=p.group();return '('+g.text+')'}
  const a=p.i;const t=p.t;if(!t)p.err();
  if(t.v==='-'||t.v==='+'){p.i++}
  p.i++;
  if(p.U()==='('){p.group()}
  return p.sql.slice(p.T[a].p,p.T[p.i-1].p+p.T[p.i-1].v.length)}
function parseColumn(p,tm){
  const name=p.name();
  const ty=parseType(p,name);
  const c={name,...ty,nn:false,def:undefined,ai:false,uq:false,pk:false,cmt:null,gen:null,onupd:null};
  if(ty.serial){c.nn=true;c.ai=true;c.uq=true}
  for(;;){
    if(p.end()||p.U()===','||p.U()===')'||p.is('AFTER','FIRST'))break;
    if(p.accSeq('NOT','NULL')){c.nn=true;continue}
    if(p.acc('NULL')){c.nn=false;continue}
    if(p.acc('DEFAULT')){c.def=parseDefault(p);continue}
    if(p.acc('AUTO_INCREMENT')){c.ai=true;continue}
    if(p.accSeq('PRIMARY','KEY')){c.pk=true;continue}
    if(p.acc('KEY')){c.pk=true;continue}
    if(p.acc('UNIQUE')){p.acc('KEY');c.uq=true;continue}
    if(p.acc('COMMENT')){c.cmt=p.str();continue}
    if(p.acc('COLLATE')){p.name();continue}
    if(p.accSeq('CHARACTER','SET')||p.acc('CHARSET')){p.name();continue}
    if(p.accSeq('ON','UPDATE')){c.onupd=parseDefault(p);continue}
    if(p.acc('VISIBLE','INVISIBLE')){continue}
    if(p.acc('CONSTRAINT')){if(!p.is('CHECK'))p.name();continue}
    if(p.acc('CHECK')){const g=p.group();tm.checks.push({name:null,expr:g.text});if(p.accSeq('NOT','ENFORCED'))tm.checks[tm.checks.length-1].off=true;else p.acc('ENFORCED');continue}
    if(p.acc('REFERENCES')){p.qname();if(p.U()==='(')p.group();while(p.acc('ON')){p.exp('DELETE','UPDATE');refOpt(p)}p.acc('MATCH')&&p.name();continue}
    if(p.accSeq('GENERATED','ALWAYS')||p.U()==='AS'){p.exp('AS');const g=p.group();c.gen={expr:g.text,stored:false};if(p.acc('STORED'))c.gen.stored=true;else p.acc('VIRTUAL');continue}
    if(p.acc('SERIAL')){p.exp('DEFAULT');p.exp('VALUE');c.nn=true;c.ai=true;c.uq=true;continue}
    p.err()}
  return c}
function refOpt(p){if(p.acc('RESTRICT'))return 'RESTRICT';if(p.acc('CASCADE'))return 'CASCADE';if(p.accSeq('SET','NULL'))return 'SET NULL';if(p.accSeq('NO','ACTION'))return 'NO ACTION';if(p.accSeq('SET','DEFAULT'))return 'SET DEFAULT';p.err()}
function parseTableElem(p,tm){
  let cname=null;
  if(p.acc('CONSTRAINT')){if(!p.is('PRIMARY','UNIQUE','FOREIGN','CHECK'))cname=p.name()}
  if(p.accSeq('PRIMARY','KEY')){p.acc('USING')&&p.name();if(tm.pk)throw E(1068,'Multiple primary key defined');tm.pk=p.cols();return}
  if(p.acc('UNIQUE')){p.acc('KEY','INDEX');let n=null;if(p.U()!=='(')n=p.name();tm.uniq.push({name:cname||n,cols:p.cols()});return}
  if(p.accSeq('FOREIGN','KEY')){let n=null;if(p.U()!=='(')n=p.name();const cols=p.cols();p.exp('REFERENCES');const r=p.qname();const rc=p.U()==='('?p.cols():null;
    const fk={name:cname||n,cols,rt:lc(r.n),rdb:r.db,rc,del:'RESTRICT',upd:'RESTRICT',dflt:true};
    while(p.acc('ON')){const w=p.exp('DELETE','UPDATE').v.toUpperCase();const o=refOpt(p);if(w==='DELETE')fk.del=o;else fk.upd=o;fk[w==='DELETE'?'sd':'su']=true}
    if(!rc)p.err();tm.fks.push(fk);return}
  if(p.acc('CHECK')){const g=p.group();const ck={name:cname,expr:g.text};if(p.accSeq('NOT','ENFORCED'))ck.off=true;else p.acc('ENFORCED');tm.checks.push(ck);return}
  if(p.acc('INDEX','KEY')){let n=null;if(p.U()!=='(')n=p.name();tm.idx.push({name:n,cols:p.cols()});return}
  if(p.acc('FULLTEXT','SPATIAL')){p.acc('INDEX','KEY');let n=null;if(p.U()!=='(')n=p.name();tm.idx.push({name:n,cols:p.cols()});return}
  if(cname)p.err();
  tm.cols.push(parseColumn(p,tm))}
function normModel(tm,D){
  // reglas MySQL: PK implica NOT NULL, nombres de restricciones
  const names=new Set(tm.cols.map(c=>lc(c.name)));
  const ccol=n=>{const c=tm.cols.find(c=>lc(c.name)===lc(n));if(!c)throw E(1072,`Key column '${n}' doesn't exist in table`);return c.name};
  const inl=tm.cols.filter(c=>c.pk);
  if(inl.length>1||(inl.length&&tm.pk))throw E(1068,'Multiple primary key defined');
  if(inl.length){tm.pk=[inl[0].name];inl[0].pk=false}
  if(tm.pk)tm.pk=tm.pk.map(ccol);
  for(const c of tm.cols)if(c.uq){tm.uniq.push({name:null,cols:[c.name]});c.uq=false}
  tm.uniq.forEach(u=>{u.cols=u.cols.map(ccol);if(!u.name){let b=u.cols[0],n=b,k=2;while(tm.uniq.some(x=>x!==u&&x.name===n))n=b+'_'+k++;u.name=n}});
  tm.idx.forEach(u=>{u.cols=u.cols.map(ccol);if(!u.name){let b=u.cols[0],n=b,k=2;while(tm.idx.some(x=>x!==u&&x.name===n)||tm.uniq.some(x=>x.name===n))n=b+'_'+k++;u.name=n}});
  if(tm.pk)tm.cols.forEach(c=>{if(tm.pk.some(x=>lc(x)===lc(c.name)))c.nn=true});
  let k=0;tm.fks.forEach(f=>{f.cols=f.cols.map(ccol);if(!f.name){do{k++;f.name=`${tm.name}_ibfk_${k}`}while(tm.fks.some(x=>x!==f&&x.name===f.name))}});
  let ch=0;tm.checks.forEach(c=>{if(!c.name){do{ch++;c.name=`${tm.name}_chk_${ch}`}while(tm.checks.some(x=>x!==c&&x.name===c.name))}});
  const ai=tm.cols.filter(c=>c.ai);
  if(ai.length>1)throw E(1075,'Incorrect table definition; there can be only one auto column and it must be defined as a key');
  if(ai.length){const a=ai[0];if(!isInt(a))throw E(1063,`Incorrect column specifier for column '${a.name}'`);
    if(!(tm.pk&&tm.pk.length===1&&lc(tm.pk[0])===lc(a.name))){const isKey=(tm.pk&&lc(tm.pk[0])===lc(a.name))||tm.uniq.some(u=>lc(u.cols[0])===lc(a.name))||tm.idx.some(u=>lc(u.cols[0])===lc(a.name));
      if(!isKey)throw E(1075,'Incorrect table definition; there can be only one auto column and it must be defined as a key');
      throw E(1105,`Simulador: AUTO_INCREMENT solo está disponible cuando '${a.name}' es la clave primaria (sola) de la tabla.`)}}
  if(tm.cols.length===0)throw E(4028,'A table must have at least one visible column.');
  const seen=new Set();for(const c of tm.cols){if(seen.has(lc(c.name)))throw E(1060,`Duplicate column name '${c.name}'`);seen.add(lc(c.name))}
  for(const f of tm.fks)if(f.del==='SET NULL'||f.upd==='SET NULL')for(const cn of f.cols){const c=tm.cols.find(x=>x.name===cn);if(c.nn)throw E(1830,`Column '${c.name}' cannot be NOT NULL: needed in a foreign key constraint '${f.name}' SET NULL`)}
  return tm}

/* SQL de SQLite a partir del modelo */
function colSQL(c,S,tm){
  const C=qi(c.name);
  let ty=c.ai?'INTEGER':isInt(c)?'INT':c.b==='DECIMAL'?'NUMERIC':/FLOAT|DOUBLE/.test(c.b)?'REAL':/BLOB|BINARY/.test(c.b)?'BLOB':'TEXT';
  let s=`${C} ${ty}`;
  if(c.ai)s+=' PRIMARY KEY AUTOINCREMENT';
  if(c.nn)s+=' NOT NULL';
  if(c.gen)s+=` GENERATED ALWAYS AS (${tx(c.gen.expr,S)}) ${c.gen.stored?'STORED':'VIRTUAL'}`;
  else if(c.def!==undefined)s+=' DEFAULT '+defSQL(c.def,S);
  if(isText(c))s+=' COLLATE NOCASE';
  const ck=(k,e)=>{s+=` CONSTRAINT ${qi('_wbck_'+k+'_'+c.name)} CHECK (${C} IS NULL OR (${e}))`};
  if(isInt(c)&&!c.ai){ck('int',`typeof(${C}) IN ('integer','real')`);const r=INTR[c.b];if(r)ck('rng',c.uns?`${C} BETWEEN 0 AND ${r[2]}`:`${C} BETWEEN ${r[0]} AND ${r[1]}`);if(c.b==='YEAR')ck('rng',`${C} BETWEEN 1901 AND 2155`)}
  if(c.ai)ck('rng',`${C} BETWEEN ${c.uns?0:INTR[c.b]?INTR[c.b][0]:-9e18} AND ${INTR[c.b]?INTR[c.b][c.uns?2:1]:9e18}`);
  if(c.b==='DECIMAL'){ck('dec',`typeof(${C}) IN ('integer','real')`);ck('rng',c.uns?`${C} >= 0 AND ${C} < ${10**(c.args[0]-c.args[1])}`:`abs(${C}) < ${10**(c.args[0]-c.args[1])}`)}
  if(/FLOAT|DOUBLE/.test(c.b))ck('dec',`typeof(${C}) IN ('integer','real')`);
  if((c.b==='CHAR'||c.b==='VARCHAR')&&c.args)ck('len',`length(${C}) <= ${c.args[0]}`);
  if(c.b==='TINYTEXT')ck('len',`length(${C}) <= 255`);
  if(c.b==='DATE')ck('date',`date(${C}) IS NOT NULL`);
  if(c.b==='DATETIME'||c.b==='TIMESTAMP')ck('date',`datetime(${C}) IS NOT NULL`);
  if(c.b==='TIME')ck('date',`time(${C}) IS NOT NULL`);
  if(c.b==='ENUM')ck('enum',`${C} IN (${c.args.map(q1).join(',')})`);
  return s}
function defSQL(d,S){const u=d.toUpperCase().replace(/\s/g,'');
  if(/^(CURRENT_TIMESTAMP|NOW|LOCALTIME|LOCALTIMESTAMP)(\(\d*\))?$/.test(u))return "(datetime('now','localtime'))";
  if(/^(CURRENT_DATE|CURDATE)(\(\))?$/.test(u))return "(date('now','localtime'))";
  return '('+tx(d,S)+')'}
function tableSQL(tm,S,name){
  const parts=tm.cols.map(c=>colSQL(c,S,tm));
  const ai=tm.cols.find(c=>c.ai);
  if(tm.pk&&!ai)parts.push(`PRIMARY KEY (${tm.pk.map(qi).join(', ')})`);
  for(const u of tm.uniq)parts.push(`CONSTRAINT ${qi(u.name)} UNIQUE (${u.cols.map(qi).join(', ')})`);
  for(const f of tm.fks)parts.push(`CONSTRAINT ${qi(f.name)} FOREIGN KEY (${f.cols.map(qi).join(', ')}) REFERENCES ${qi(f.rt)} (${f.rc.map(qi).join(', ')}) ON DELETE ${f.del==='RESTRICT'?'NO ACTION':f.del} ON UPDATE ${f.upd==='RESTRICT'?'NO ACTION':f.upd}`);
  for(const c of tm.checks)if(!c.off)parts.push(`CONSTRAINT ${qi(c.name)} CHECK (${tx(c.expr,S)})`);
  return `CREATE TABLE ${qi(name||tm.name)} (\n  ${parts.join(',\n  ')}\n)`}
function showCreate(tm,D){
  const L=[];
  for(const c of tm.cols){let s=`  ${bt(c.name)} ${typeStr(c)}`;
    if(c.gen)s+=` GENERATED ALWAYS AS (${c.gen.expr}) ${c.gen.stored?'STORED':'VIRTUAL'}`;
    if(c.nn)s+=' NOT NULL';
    if(!c.gen){if(c.def!==undefined)s+=' DEFAULT '+(/^\(/.test(c.def)?c.def:/^(now|current_timestamp)/i.test(c.def)?'CURRENT_TIMESTAMP':c.def);else if(!c.nn&&!c.ai)s+=' DEFAULT NULL'}
    if(c.onupd)s+=' ON UPDATE CURRENT_TIMESTAMP';
    if(c.ai)s+=' AUTO_INCREMENT';
    if(c.cmt)s+=` COMMENT ${q1(c.cmt)}`;
    L.push(s)}
  if(tm.pk)L.push(`  PRIMARY KEY (${tm.pk.map(bt).join(',')})`);
  for(const u of tm.uniq)L.push(`  UNIQUE KEY ${bt(u.name)} (${u.cols.map(bt).join(',')})`);
  for(const k of fkIdx(tm))L.push(`  KEY ${bt(k.name)} (${k.cols.map(bt).join(',')})`);
  for(const f of tm.fks)L.push(`  CONSTRAINT ${bt(f.name)} FOREIGN KEY (${f.cols.map(bt).join(', ')}) REFERENCES ${bt(f.rt)} (${f.rc.map(bt).join(', ')})${f.del!=='RESTRICT'||f.sd?' ON DELETE '+f.del:''}${f.upd!=='RESTRICT'||f.su?' ON UPDATE '+f.upd:''}`);
  for(const c of tm.checks)L.push(`  CONSTRAINT ${bt(c.name)} CHECK ((${c.expr}))${c.off?' /*!80016 NOT ENFORCED */':''}`);
  let ai='';const a=tm.cols.find(c=>c.ai);if(a&&D){try{const r=D.exec(`SELECT seq FROM sqlite_sequence WHERE name=${q1(tm.name)}`);if(r.length)ai=` AUTO_INCREMENT=${r[0].values[0][0]+1}`}catch{}}
  return `CREATE TABLE ${bt(tm.name)} (\n${L.join(',\n')}\n) ENGINE=InnoDB${ai} DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci`}
function fkIdx(tm){ // índices implícitos de MySQL para las claves foráneas y los índices normales
  const r=[...tm.idx];
  const covered=cols=>[tm.pk||[],...tm.uniq.map(u=>u.cols),...r.map(u=>u.cols)].some(k=>cols.every((c,i)=>k[i]&&lc(k[i])===lc(c)));
  for(const f of tm.fks)if(!covered(f.cols))r.push({name:f.name,cols:f.cols,auto:true});
  return r}

/* ---------- servidor ---------- */
function Server(SQL,saved){
  const srv={SQL,dbs:{},cfg:{port:3306,pass:'',svc:'MySQL80',running:true,configured:false},users:{},binlogs:[{n:'binlog.000001',s:157}],cid:7,saved:saved||{}};
  const sv=srv.saved;
  if(sv.cfg)Object.assign(srv.cfg,sv.cfg);
  srv.users=sv.users||{};
  if(sv.binlogs)srv.binlogs=sv.binlogs;
  function setup(D){D.exec('PRAGMA foreign_keys=ON;PRAGMA recursive_triggers=OFF;');}
  function openDb(name,bytes){const D=bytes?new SQL.Database(bytes):new SQL.Database();
    const o={name,D,models:{t:{},v:{},tr:{},pr:{},fn:{}},dirty:false};setup(D);
    D.exec('CREATE TABLE IF NOT EXISTS _wb_meta(k TEXT PRIMARY KEY, v TEXT);CREATE TABLE IF NOT EXISTS _wb_flag(v INT);');
    for(const [k,v] of (D.exec('SELECT k,v FROM _wb_meta')[0]||{values:[]}).values){const [kind,n]=[k.slice(0,k.indexOf(':')),k.slice(k.indexOf(':')+1)];if(o.models[kind])o.models[kind][n]=JSON.parse(v)}
    srv.dbs[name]=o;return o}
  const b64e=u=>{let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
  const b64d=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
  for(const [n,b] of Object.entries(sv.dbs||{}))try{openDb(n,b64d(b))}catch(e){console.warn('db',n,e)}
  if(!srv.users['root@localhost'])srv.users['root@localhost']={user:'root',host:'localhost',pass:srv.cfg.pass,grants:{'*.*':{p:['ALL'],go:true}},roles:[],defroles:[],opts:{},sys:true};
  for(const u of ['mysql.infoschema','mysql.session','mysql.sys'])if(!srv.users[u+'@localhost'])srv.users[u+'@localhost']={user:u,host:'localhost',pass:null,grants:{},roles:[],defroles:[],opts:{locked:true},sys:true,hidden:true};
  srv.openDb=openDb;srv.setup=setup;
  srv.save=function(){const out={cfg:srv.cfg,users:srv.users,binlogs:srv.binlogs,dbs:{}};
    for(const [n,o] of Object.entries(srv.dbs)){if(o.dirty||!o.b64){o.b64=b64e(o.D.export());setup(o.D);regFns(o.D,o.S||{});o.dirty=false}out.dbs[n]=o.b64}
    return out};
  srv.exportBytes=n=>{const o=srv.dbs[n];const u=o.D.export();setup(o.D);regFns(o.D,o.S||{});return u};
  return srv}

/* ---------- sesión ---------- */
function Session(srv,uk){
  const S={srv,cur:null,autocommit:true,safe:true,inTx:false,uvars:{},svars:{},iso:'REPEATABLE-READ',fkOff:false,cid:++srv.cid,ukey:uk,user:srv.users[uk],roles:[]};
  S.roles=[...(S.user.defroles||[])];
  const scratch=new srv.SQL.Database();regFns(scratch,S);
  for(const o of Object.values(srv.dbs)){regFns(o.D,S);o.S=S}
  const isRoot=()=>S.user.grants['*.*']&&S.user.grants['*.*'].p.includes('ALL');
  const DB=()=>{if(!S.cur)throw E(1046,'No database selected','3D000');if(SYSDB.includes(S.cur))throw E(1105,`Simulador: la base de sistema '${S.cur}' es de solo lectura aquí.`);return srv.dbs[S.cur]};
  const D=()=>S.cur&&srv.dbs[S.cur]?srv.dbs[S.cur].D:scratch;
  const M=()=>DB().models;
  const tbl=(n,must=true)=>{const o=DB();const t=o.models.t[lc(n)];if(!t&&must){if(o.models.v[lc(n)])throw E(1347,`'${S.cur}.${lc(n)}' is not BASE TABLE`);throw E(1146,`Table '${S.cur}.${lc(n)}' doesn't exist`,'42S02')}return t};
  const saveMeta=(o,kind,name,val)=>{if(val==null){o.D.run('DELETE FROM _wb_meta WHERE k=?',[kind+':'+name]);delete o.models[kind][name]}else{o.D.run('INSERT OR REPLACE INTO _wb_meta VALUES (?,?)',[kind+':'+name,JSON.stringify(val)]);o.models[kind][name]=val}o.dirty=true};
  const implicitCommit=()=>{if(S.inTx){try{D().exec('COMMIT')}catch{}S.inTx=false}};
  const beginIfNeeded=()=>{if(!S.autocommit&&!S.inTx&&S.cur&&srv.dbs[S.cur]){D().exec('BEGIN');S.inTx=true}};
  const ok=(n,extra)=>({type:'ok',msg:`${n} row(s) affected${extra?' '+extra:''}`,n});
  /* --- privilegios --- */
  function grantsOf(){const g=[S.user.grants];for(const r of S.roles){const ro=srv.users[r];if(ro)g.push(ro.grants)}return g}
  function has(priv,db,t,col){if(isRoot())return true;
    for(const G of grantsOf()){for(const [k,v] of Object.entries(G)){const [d,tb]=k.split('.');
      if(!(d==='*'||lc(d)===lc(db||'')))continue;if(!(tb==='*'||t&&lc(tb)===lc(t)))continue;
      if(v.p.includes('ALL')||v.p.includes(priv))return true;
      if(col&&v.c&&v.c[priv]&&v.c[priv].some(c=>lc(c)===lc(col)))return true;
      if(col===undefined&&v.c&&v.c[priv]&&v.c[priv].length&&t)return 'cols'}}
    return false}
  function anyPriv(db){if(isRoot())return true;for(const G of grantsOf())for(const [k,v] of Object.entries(G)){const d=k.split('.')[0];if((d==='*'&&v.p.some(x=>x!=='USAGE'))||lc(d)===lc(db))return true}return false}
  const uname=()=>`'${S.user.user}'@'${S.user.host}'`;
  function need(priv,t,cols){const db=S.cur;const h=has(priv,db,t);if(h===true)return;
    if(h==='cols'&&cols){for(const c of cols){if(c==='*')throw E(1142,`${priv} command denied to user ${uname()} for table '${lc(t)}'`);if(has(priv,db,t,c)!==true){const tm=srv.dbs[db]&&srv.dbs[db].models.t[lc(t)];if(!tm||tm.cols.some(x=>lc(x.name)===lc(c)))throw E(1143,`${priv} command denied to user ${uname()} for column '${c}' in table '${lc(t)}'`)}}return}
    throw E(1142,`${priv} command denied to user ${uname()} for table '${lc(t||'')}'`,'42000')}
  function needDb(priv,db){if(has(priv,db,null)===true)return;throw E(1044,`Access denied for user ${uname()} to database '${db}'`,'42000')}
  function needGlobal(priv){if(has(priv,'*','*')===true||isRoot())return;throw E(1227,`Access denied; you need (at least one of) the ${priv} privilege(s) for this operation`,'42000')}
  function tableRefs(sql){const T=lex(sql).filter(t=>t.t!=='ws'&&t.t!=='c');const r=[];
    for(let k=0;k<T.length;k++){const U=T[k].t==='w'?T[k].v.toUpperCase():'';
      if(['FROM','JOIN','INTO','UPDATE','TABLE'].includes(U)||(U===','&&false)){let j=k+1;
        for(;;){const t=T[j];if(!t||t.t==='op'&&t.v==='(')break;if(t.t!=='w'&&t.t!=='id')break;
          let n=t.t==='id'?t.s:t.v;if(T[j+1]&&T[j+1].v==='.'&&T[j+2]&&(T[j+2].t==='w'||T[j+2].t==='id')){n=T[j+2].t==='id'?T[j+2].s:T[j+2].v;j+=2}
          if(!/^(SELECT|DUAL|LATERAL|IGNORE|LOW_PRIORITY)$/i.test(n))r.push(lc(n));
          j++;if(T[j]&&T[j].t==='w'&&T[j].v.toUpperCase()==='AS')j++;if(T[j]&&(T[j].t==='w'&&!/^(WHERE|JOIN|INNER|LEFT|RIGHT|CROSS|ON|GROUP|ORDER|LIMIT|SET|VALUES|SELECT|UNION|HAVING|NATURAL|STRAIGHT_JOIN|USING|FOR|WINDOW|STRAIGHT_JOIN)$/i.test(T[j].v)||T[j].t==='id'))j++;
          if(T[j]&&T[j].v===','&&U==='FROM'){j++;continue}break}}}
    return [...new Set(r)]}
  function idents(sql){return lex(sql).filter(t=>t.t==='w'||t.t==='id').map(t=>t.t==='id'?t.s:t.v)}
  function checkRead(sql){if(isRoot()||!S.cur)return;const o=srv.dbs[S.cur];if(!o)return;
    for(const t of tableRefs(sql)){if(!o.models.t[t]&&!o.models.v[t])continue;const h=has('SELECT',S.cur,t);if(h===true)continue;
      const tm=o.models.t[t];const used=/\*/.test(sql)&&lex(sql).some(x=>x.t==='op'&&x.v==='*')?['*']:idents(sql).filter(c=>tm&&tm.cols.some(x=>lc(x.name)===lc(c)));need('SELECT',t,used)}}
  /* --- errores SQLite → MySQL --- */
  function mapErr(e,ctx={}){if(e.my)return e;const m=String(e.message||e);let r;
    if(r=/no such table: (?:\w+\.)?(\S+)/.exec(m))return S.cur?E(1146,`Table '${S.cur}.${lc(r[1])}' doesn't exist`,'42S02'):E(1046,'No database selected','3D000');
    if(r=/no such column: (.+)/.exec(m))return E(1054,`Unknown column '${r[1].replace(/^"|"$/g,'')}' in '${ctx.where||'field list'}'`,'42S22');
    if(r=/ambiguous column name: (.+)/.exec(m))return E(1052,`Column '${r[1]}' in field list is ambiguous`,'23000');
    if(r=/UNIQUE constraint failed: (\w+)\.([\w, .]+)/.exec(m)){const t=lc(r[1]);const cols=r[2].split(',').map(x=>x.trim().split('.').pop());const tm=S.cur&&srv.dbs[S.cur]&&srv.dbs[S.cur].models.t[t];
      let key='PRIMARY';if(tm){const u=tm.uniq.find(u=>u.cols.length===cols.length&&u.cols.every((c,i)=>lc(c)===lc(cols[i])));if(u)key=u.name}
      const val=ctx.dup?ctx.dup(t,cols):null;
      return E(1062,`Duplicate entry ${val!=null?q1(val)+' ':''}for key '${t}.${key}'`,'23000')}
    if(r=/NOT NULL constraint failed: (\w+)\.(\w+)/.exec(m)){if(ctx.insCols&&!ctx.insCols.some(c=>lc(c)===lc(r[2])))return E(1364,`Field '${r[2]}' doesn't have a default value`);if(ctx.alter)return E(1138,'Invalid use of NULL value','22004');return E(1048,`Column '${r[2]}' cannot be null`,'23000')}
    if(r=/CHECK constraint failed: (.+)/.exec(m)){const n=r[1].trim().replace(/^"|"$/g,'');const mm=/^_wbck_(\w+?)_(.+)$/.exec(n);const row=ctx.row||1;
      if(mm){const [_,k,col]=mm;const v=ctx.valOf?ctx.valOf(col):undefined;const vs=v!==undefined&&v!==null?`: ${q1(v)}`:'';
        if(ctx.alter&&(k==='len'||k==='rng'||k==='enum'))return E(1265,`Data truncated for column '${col}' at row ${row}`,'01000');
        if(k==='int')return E(1366,`Incorrect integer value${vs} for column '${col}' at row ${row}`);
        if(k==='dec')return E(1366,`Incorrect decimal value${vs} for column '${col}' at row ${row}`);
        if(k==='rng')return E(1264,`Out of range value for column '${col}' at row ${row}`,'22003');
        if(k==='len')return E(1406,`Data too long for column '${col}' at row ${row}`,'22001');
        if(k==='date')return E(1292,`Incorrect date value${vs} for column '${col}' at row ${row}`,'22007');
        if(k==='enum')return E(1265,`Data truncated for column '${col}' at row ${row}`,'01000');}
      return E(3819,`Check constraint '${n}' is violated.`)}
    if(/datatype mismatch/.test(m))return E(1366,`Incorrect integer value for column at row ${ctx.row||1}`);
    if(r=/^§(\d+)§(?:([0-9A-Z]{5})§)?([\s\S]*)$/.exec(m))return E(+r[1],r[3],r[2]||'45000');
    if(r=/table (\S+) has (\d+) columns but (\d+) values were supplied/.exec(m))return E(1136,`Column count doesn't match value count at row ${ctx.row||1}`,'21S01');
    if(/(\d+) values for (\d+) columns/.test(m))return E(1136,`Column count doesn't match value count at row ${ctx.row||1}`,'21S01');
    if(r=/near "([^"]*)": syntax error/.exec(m)){const src=ctx.src||'';let pos=src.toLowerCase().indexOf(r[1].toLowerCase());if(pos<0)pos=0;return E(1064,`You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near '${src.slice(pos,pos+80)}' at line ${src.slice(0,pos).split('\n').length}`)}
    if(/incomplete input|unrecognized token/.test(m))return E(1064,`You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near '' at line ${(ctx.src||'').split('\n').length}`);
    if(/misuse of aggregate/.test(m))return E(1111,'Invalid use of group function');
    if(r=/no such function: (\w+)/.exec(m))return E(1305,`FUNCTION ${S.cur||'mysql'}.${lc(r[1])} does not exist`);
    if(r=/wrong number of arguments to function (\w+)/.exec(m))return E(1582,`Incorrect parameter count in the call to native function '${r[1].replace(/_$/,'').toUpperCase()}'`);
    if(r=/cannot modify (\w+) because it is a view/.exec(m))return E(1471,`The target table ${r[1]} of the ${ctx.kind||'INSERT'} is not insertable-into`);
    if(r=/duplicate column name: (\S+)/.exec(m))return E(1060,`Duplicate column name '${r[1]}'`);
    if(/FOREIGN KEY constraint failed/.test(m))return E(1452,'Cannot add or update a child row: a foreign key constraint fails','23000');
    if(/foreign key mismatch/.test(m))return E(1822,'Failed to add the foreign key constraint. Missing index for constraint in the referenced table');
    if(/interrupted|out of memory/.test(m))return E(2013,'Lost connection to MySQL server during query');
    return E(1105,'Simulador: '+m)}
  function fkMsg(o,child,fkname,parent){const tm=o.models.t[child];const f=tm&&tm.fks.find(x=>x.name===fkname);
    const d=f?` FOREIGN KEY (${f.cols.map(bt).join(', ')}) REFERENCES ${bt(f.rt)} (${f.rc.map(bt).join(', ')})${f.sd?' ON DELETE '+f.del:''}${f.su?' ON UPDATE '+f.upd:''}`:'';
    return `(${bt(S.cur)}.${bt(child)}, CONSTRAINT ${bt(fkname)}${d})`}
  function fkFind(o,child,fkid){const L=o.D.exec(`PRAGMA foreign_key_list(${qi(child)})`);if(!L.length)return null;const rows=L[0].values.filter(r=>r[0]===fkid);const from=rows.map(r=>lc(r[3]));
    const tm=o.models.t[child];if(!tm)return null;const f=tm.fks.find(f=>f.cols.length===from.length&&f.cols.every(c=>from.includes(lc(c))));return f?f.name:null}
  /* --- ejecutar DML con diagnóstico de claves foráneas --- */
  function dml(sql,kind,table,ctx){const o=DB();const Dd=o.D;beginIfNeeded();
    Dd.exec('SAVEPOINT wb_dml');let n=0;
    try{if(!S.fkOff)Dd.exec('PRAGMA defer_foreign_keys=ON');
      const isV=!!DB().models.v[lc(table)];const tc0=isV?Dd.exec('SELECT total_changes()')[0].values[0][0]:0;
      Dd.run(sql);n=isV?Dd.exec('SELECT total_changes()')[0].values[0][0]-tc0:Dd.getRowsModified();
      if(!S.fkOff){const v=Dd.exec('PRAGMA foreign_key_check');
        if(v.length&&v[0].values.length){const [child,rowid,parent,fkid]=v[0].values[0];const fk=fkFind(o,lc(child),fkid)||'';
          if(lc(child)===lc(table)&&kind!=='DELETE')throw E(1452,`Cannot add or update a child row: a foreign key constraint fails ${fkMsg(o,lc(child),fk,parent)}`,'23000');
          throw E(1451,`Cannot delete or update a parent row: a foreign key constraint fails ${fkMsg(o,lc(child),fk,parent)}`,'23000')}}
      Dd.exec('RELEASE wb_dml');o.dirty=true;return n}
    catch(e){try{Dd.exec('ROLLBACK TO wb_dml');Dd.exec('RELEASE wb_dml')}catch{}throw mapErr(e,ctx)}
    finally{try{Dd.exec('PRAGMA defer_foreign_keys=OFF')}catch{}}}
  /* alias de columnas: MySQL nombra las columnas calculadas con su texto original */
  function aliasSelect(sql){const T=lex(sql);let d=0,start=-1,ins=[];
    for(let k=0;k<T.length;k++){const t=T[k];if(t.t==='op'){if(t.v==='(')d++;if(t.v===')')d--}
      if(d!==0||t.t!=='w')continue;const U=t.v.toUpperCase();
      if(U==='SELECT'){start=k+1;let j=start;while(T[j]&&(T[j].t==='ws'||(T[j].t==='w'&&/^(DISTINCT|ALL|DISTINCTROW|SQL_CALC_FOUND_ROWS|HIGH_PRIORITY)$/i.test(T[j].v))))j++;start=j;continue}
      if(start>=0&&/^(FROM|INTO|WHERE|GROUP|HAVING|ORDER|LIMIT|UNION|WINDOW|FOR)$/.test(U)){ins.push([start,k]);start=-1}}
    if(start>=0)ins.push([start,T.length]);
    let out=sql;for(const [a,b] of ins.reverse()){if(!T[a])continue;const s0=T[a].p,s1=b<T.length?T[b].p:sql.length;const seg=sql.slice(s0,s1);
      const items=[];let dd=0,ps=0;const TT=lex(seg);for(const t of TT){if(t.t==='op'){if(t.v==='(')dd++;else if(t.v===')')dd--;else if(t.v===','&&!dd){items.push(seg.slice(ps,t.p));ps=t.p+1}}}items.push(seg.slice(ps));
      const fixed=items.map(it=>{const tt=lex(it).filter(t=>t.t!=='ws'&&t.t!=='c');if(tt.length===0||tt.length===1&&(tt[0].t==='w'||tt[0].t==='id'||tt[0].v==='*'))return it;
        const last=tt[tt.length-1],prev=tt[tt.length-2];if(tt.length===1){const txt=it.trim();return it.replace(/\s+$/,'')+' AS '+qi(txt)}
        if(tt.length===3&&tt[1].v==='.'&&(tt[2].t==='w'||tt[2].t==='id'||tt[2].v==='*'))return it;
        if(prev&&prev.t==='w'&&prev.v.toUpperCase()==='AS')return it;
        if((last.t==='w'||last.t==='id'||last.t==='s')&&prev&&(prev.t==='op'&&prev.v===')'||prev.t==='w'||prev.t==='id'||prev.t==='n'||prev.t==='s')&&!(last.t==='w'&&/^(END|NULL|TRUE|FALSE)$/i.test(last.v)))return it;
        const txt=it.trim().replace(/\s+/g,' ').slice(0,256);return it.replace(/\s+$/,'')+' AS '+qi(txt)+(it.match(/\s+$/)||[''])[0]});
      out=out.slice(0,s0)+fixed.join(',')+out.slice(s1)}
    return out}
  function decimals(sql){const o=S.cur&&srv.dbs[S.cur];const r={};if(!o)return r;for(const t of tableRefs(sql)){const tm=o.models.t[t];if(tm)for(const c of tm.cols)if(c.b==='DECIMAL')r[lc(c.name)]=c.args[1]}return r}
  function query(sql,limit){
    const o=S.cur&&srv.dbs[S.cur];checkRead(sql);beginIfNeeded();
    const x=tx(aliasSelect(sql),S);const Dd=D();prepMysqlUser(Dd);
    let st;try{st=Dd.prepare(x)}catch(e){throw mapErr(e,{src:sql})}
    const cols=st.getColumnNames();const rows=[];let more=false;
    try{while(st.step()){if(limit&&rows.length>=limit){more=true;break}rows.push(st.get())}}catch(e){st.free();throw mapErr(e,{src:sql})}
    st.free();return {type:'rows',cols,rows,dec:decimals(sql),msg:`${rows.length} row(s) returned`,limited:more}}
  function prepMysqlUser(Dd){if(!S.needUserTable)return;S.needUserTable=false;
    Dd.exec('DROP TABLE IF EXISTS temp._wb_mysql_user;CREATE TEMP TABLE _wb_mysql_user(Host TEXT, User TEXT, Select_priv TEXT, Insert_priv TEXT, Update_priv TEXT, Delete_priv TEXT, Create_priv TEXT, Drop_priv TEXT, plugin TEXT, authentication_string TEXT, password_expired TEXT, password_lifetime INT, account_locked TEXT, Create_role_priv TEXT, User_attributes TEXT)');
    for(const u of Object.values(srv.users)){const g=u.grants['*.*'];const yn=p=>g&&(g.p.includes('ALL')||g.p.includes(p))?'Y':'N';
      Dd.run('INSERT INTO _wb_mysql_user VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',[u.host,u.user,yn('SELECT'),yn('INSERT'),yn('UPDATE'),yn('DELETE'),yn('CREATE'),yn('DROP'),u.isRole?'caching_sha2_password':'caching_sha2_password',u.pass?'$A$005$'+sha256(u.pass).slice(0,40):'',u.opts&&u.opts.expired?'Y':'N',u.opts&&u.opts.lifetime||null,u.opts&&u.opts.locked||u.isRole?'Y':'N',yn('CREATE ROLE'),u.opts&&u.opts.fla?JSON.stringify({Password_locking:{failed_login_attempts:u.opts.fla,password_lock_time_days:u.opts.plt||0}}):null])}}
  /* --- utilidades de filas --- */
  function rowsRes(cols,rows,msg){return {type:'rows',cols,rows,msg:msg||`${rows.length} row(s) returned`}}
  function filter(cols,rows,whereSql,like){if(!whereSql&&like==null)return rows;const Sd=new srv.SQL.Database();
    Sd.exec(`CREATE TABLE t(${cols.map(qi).join(',')})`);for(const r of rows)Sd.run(`INSERT INTO t VALUES (${cols.map(()=>'?').join(',')})`,r);
    const w=whereSql?tx(whereSql,S):`${qi(cols[0])} LIKE ${q1(like)}`;let res;try{res=Sd.exec(`SELECT * FROM t WHERE ${w}`)}catch(e){Sd.close();throw mapErr(e,{src:whereSql})}Sd.close();return res.length?res[0].values:[]}
  /* --- valores de INSERT ... VALUES para diagnosticar errores --- */
  function insInfo(sql){const p=new P(sql);p.acc('INSERT','REPLACE');while(p.acc('IGNORE','LOW_PRIORITY','HIGH_PRIORITY','DELAYED'));p.acc('INTO');const t=p.qname();let cols=null;
    if(p.U()==='('&&!/^\s*SELECT/i.test(p.sql.slice(p.t.p+1)))cols=p.cols();
    const tuples=[];if(p.acc('VALUES','VALUE')){do{if(p.acc('ROW'));const g=p.group();tuples.push(splitTop(g.text))}while(p.acc(','))}
    return {table:lc(t.n),cols,tuples,rest:p.rest()}}
  function evalLit(e){try{const r=D().exec('SELECT '+tx(e,S));return r.length?r[0].values[0][0]:null}catch{return undefined}}
  /* --- SHOW / DESCRIBE --- */
  function describe(tn){const o=DB();const v=o.models.v[lc(tn)];if(v){const r=D().exec(`PRAGMA table_info(${qi(lc(tn))})`);return rowsRes(['Field','Type','Null','Key','Default','Extra'],(r[0]?r[0].values:[]).map(x=>[x[1],'varchar(255)','YES','',null,'']))}
    const tm=tbl(tn);const fi=fkIdx(tm);
    return rowsRes(['Field','Type','Null','Key','Default','Extra'],tm.cols.map(c=>{
      const L=lc(c.name);let key='';if(tm.pk&&tm.pk.some(x=>lc(x)===L))key='PRI';else if(tm.uniq.some(u=>u.cols.length===1&&lc(u.cols[0])===L))key='UNI';else if(tm.uniq.some(u=>lc(u.cols[0])===L)||fi.some(u=>lc(u.cols[0])===L))key='MUL';
      let def=c.def===undefined?null:/^'.*'$/s.test(c.def)?c.def.slice(1,-1).replace(/''/g,"'"):/^(now|current_timestamp)/i.test(c.def)?'CURRENT_TIMESTAMP':/^null$/i.test(c.def)?null:c.def;
      const ex=[c.ai?'auto_increment':'',c.def&&/^(now|current_timestamp|curdate|current_date|\()/i.test(c.def)?'DEFAULT_GENERATED':'',c.onupd?'on update CURRENT_TIMESTAMP':'',c.gen?(c.gen.stored?'STORED GENERATED':'VIRTUAL GENERATED'):''].filter(Boolean).join(' ');
      return [c.name,typeStr(c),c.nn?'NO':'YES',key,def,ex]}))}
  function show(p,raw){
    const full=!!p.acc('FULL');
    if(p.acc('DATABASES','SCHEMAS')){let rows=[...SYSDB,...Object.keys(srv.dbs)].sort().filter(d=>SYSDB.includes(d)?(d!=='mysql'&&d!=='sys'||isRoot())||d==='information_schema'||d==='performance_schema':anyPriv(d)).map(d=>[d]);let like=null,w=null;if(p.acc('LIKE'))like=p.str();else if(p.acc('WHERE'))w=p.rest();return rowsRes(['Database'],filter(['Database'],rows,w,like))}
    if(p.acc('TABLES')){let db=S.cur;if(p.acc('FROM','IN'))db=lc(p.name());if(!db)throw E(1046,'No database selected','3D000');const o=srv.dbs[db];if(!o){if(SYSDB.includes(db))return rowsRes([`Tables_in_${db}`],db==='mysql'?[['db'],['tables_priv'],['user']]:[]);throw E(1049,`Unknown database '${db}'`,'42000')}
      const c=[`Tables_in_${db}`];if(full)c.push('Table_type');
      let rows=[...Object.keys(o.models.t).map(n=>[n,'BASE TABLE']),...Object.keys(o.models.v).map(n=>[n,'VIEW'])].filter(r=>isRoot()||has('SELECT',db,r[0])||anyPriv(db)&&has('SELECT',db,null)).sort((a,b)=>a[0]<b[0]?-1:1).map(r=>full?r:[r[0]]);
      let like=null,w=null;if(p.acc('LIKE'))like=p.str();else if(p.acc('WHERE'))w=p.rest();return rowsRes(c,filter(c,rows,w,like))}
    if(p.acc('COLUMNS','FIELDS')){p.exp('FROM','IN');const t=p.qname();if(p.acc('FROM','IN'))p.name();let like=null;if(p.acc('LIKE'))like=p.str();const r=describe(t.n);if(like!=null)r.rows=filter(r.cols,r.rows,null,like);return r}
    if(p.acc('CREATE')){
      if(p.acc('TABLE')){const t=p.qname();const o=DB();if(o.models.v[lc(t.n)])return showCreateView(lc(t.n));const tm=tbl(t.n);return rowsRes(['Table','Create Table'],[[tm.name,showCreate(tm,o.D)]],'1 row(s) returned')}
      if(p.acc('VIEW')){const t=p.qname();return showCreateView(lc(t.n))}
      if(p.acc('DATABASE','SCHEMA')){const n=lc(p.name());if(!srv.dbs[n]&&!SYSDB.includes(n))throw E(1049,`Unknown database '${n}'`);return rowsRes(['Database','Create Database'],[[n,`CREATE DATABASE ${bt(n)} /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */`]])}
      if(p.acc('PROCEDURE','FUNCTION')){const kind=p.T[p.i-1].v.toUpperCase();const q=p.qname();const db=q.db||S.cur;if(!db)throw E(1046,'No database selected','3D000');const o=srv.dbs[db];const r=o&&o.models[kind==='PROCEDURE'?'pr':'fn'][lc(q.n)];if(!r)throw E(1305,`${kind} ${db}.${lc(q.n)} does not exist`,'42000');
        const cap=kind==='PROCEDURE'?'Procedure':'Function';return rowsRes([cap,'sql_mode',`Create ${cap}`,'character_set_client','collation_connection','Database Collation'],[[r.name,'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION',routineSQL(r),'utf8mb4','utf8mb4_0900_ai_ci','utf8mb4_0900_ai_ci']],'1 row(s) returned')}
      if(p.acc('TRIGGER')){const n=lc(p.name());const tr=DB().models.tr[n];if(!tr)throw E(1360,'Trigger does not exist');return rowsRes(['Trigger','sql_mode','SQL Original Statement','character_set_client','collation_connection','Database Collation','Created'],[[n,'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES',tr.src,'utf8mb4','utf8mb4_0900_ai_ci','utf8mb4_0900_ai_ci',tr.at]])}
      if(p.acc('USER')){const u=userKey(p);const x=srv.users[u];if(!x)throw E(1396,`Operation SHOW CREATE USER failed for ${u}`);return rowsRes([`CREATE USER for ${u}`],[[`CREATE USER \`${x.user}\`@\`${x.host}\` IDENTIFIED WITH 'caching_sha2_password' AS '...' REQUIRE NONE PASSWORD EXPIRE ${x.opts.lifetime?'INTERVAL '+x.opts.lifetime+' DAY':'DEFAULT'} ACCOUNT ${x.opts.locked?'LOCK':'UNLOCK'}`]])}
      p.err()}
    if(p.acc('INDEX','INDEXES','KEYS')){p.exp('FROM','IN');const t=p.qname();const tm=tbl(t.n);const rows=[];
      const add=(name,cols,uniq)=>cols.forEach((c,i)=>rows.push([tm.name,uniq?0:1,name,i+1,c,'A',null,null,null,tm.cols.find(x=>x.name===c).nn?'':'YES','BTREE','','','YES',null]));
      if(tm.pk)add('PRIMARY',tm.pk,1);tm.uniq.forEach(u=>add(u.name,u.cols,1));fkIdx(tm).forEach(u=>add(u.name,u.cols,0));
      return rowsRes(['Table','Non_unique','Key_name','Seq_in_index','Column_name','Collation','Cardinality','Sub_part','Packed','Null','Index_type','Comment','Index_comment','Visible','Expression'],rows)}
    if(p.acc('TRIGGERS')){const o=DB();let rows=Object.entries(o.models.tr).map(([n,t])=>[n,t.event,t.table,t.body,t.timing,t.at,'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES','root@localhost','utf8mb4','utf8mb4_0900_ai_ci','utf8mb4_0900_ai_ci']);
      const c=['Trigger','Event','Table','Statement','Timing','Created','sql_mode','Definer','character_set_client','collation_connection','Database Collation'];let like=null,w=null;if(p.acc('LIKE'))like=p.str();else if(p.acc('WHERE'))w=p.rest();return rowsRes(c,filter(c,rows,w,like))}
    if(p.acc('GRANTS')){let u=S.ukey;if(p.acc('FOR')){u=userKey(p)}if(u!==S.ukey)needGlobal('SELECT');const x=srv.users[u];if(!x)throw E(1141,`There is no such grant defined for user '${u.split('@')[0]}' on host '${u.split('@')[1]}'`);return rowsRes([`Grants for ${u}`],grantLines(x).map(l=>[l]))}
    if(p.acc('VARIABLES')||(p.is('SESSION','GLOBAL')&&p.acc('SESSION','GLOBAL')&&p.acc('VARIABLES'))){const names=['autocommit','character_set_server','collation_server','datadir','default_storage_engine','foreign_key_checks','hostname','lower_case_table_names','max_connections','port','sql_mode','sql_safe_updates','time_zone','transaction_isolation','version','version_comment'];
      let rows=names.map(n=>[n,String(sysvar(S,'@@'+n))]);let like=null,w=null;if(p.acc('LIKE'))like=p.str();else if(p.acc('WHERE'))w=p.rest();return rowsRes(['Variable_name','Value'],filter(['Variable_name','Value'],rows,w,like))}
    if(p.acc('WARNINGS','ERRORS'))return rowsRes(['Level','Code','Message'],[]);
    if(p.acc('ENGINES'))return rowsRes(['Engine','Support','Comment','Transactions','XA','Savepoints'],[['InnoDB','DEFAULT','Supports transactions, row-level locking, and foreign keys','YES','YES','YES'],['MyISAM','YES','MyISAM storage engine','NO','NO','NO'],['MEMORY','YES','Hash based, stored in memory, useful for temporary tables','NO','NO','NO'],['CSV','YES','CSV storage engine','NO','NO','NO']]);
    if(p.acc('PROCESSLIST'))return rowsRes(['Id','User','Host','db','Command','Time','State','Info'],[[5,'event_scheduler','localhost',null,'Daemon',3600,'Waiting on empty queue',null],[S.cid,S.user.user,'localhost:51234',S.cur,'Query',0,'init','SHOW PROCESSLIST']]);
    if(p.acc('BINARY','MASTER')){if(p.acc('LOGS'))return rowsRes(['Log_name','File_size','Encrypted'],srv.binlogs.map(b=>[b.n,b.s,'No']));p.acc('STATUS');const b=srv.binlogs[srv.binlogs.length-1];return rowsRes(['File','Position','Binlog_Do_DB','Binlog_Ignore_DB','Executed_Gtid_Set'],[[b.n,b.s,'','','']])}
    if(p.acc('TABLE')){p.exp('STATUS');const o=DB();return rowsRes(['Name','Engine','Version','Row_format','Rows','Comment'],Object.keys(o.models.t).map(n=>[n,'InnoDB',10,'Dynamic',o.D.exec(`SELECT count(*) FROM ${qi(n)}`)[0].values[0][0],'']).concat(Object.keys(o.models.v).map(n=>[n,null,null,null,null,'VIEW'])))}
    if(p.acc('PROCEDURE','FUNCTION')){const kind=p.T[p.i-1].v.toUpperCase();p.exp('STATUS');const kk=kind==='PROCEDURE'?'pr':'fn';const c=['Db','Name','Type','Definer','Modified','Created','Security_type','Comment','character_set_client','collation_connection','Database Collation'];
      let rows=[];for(const [dn,o] of Object.entries(srv.dbs)){if(!anyPriv(dn))continue;for(const r of Object.values(o.models[kk]||{}))rows.push([dn,r.name,kind,r.definer,r.modified,r.created,r.ch.security,r.ch.comment,'utf8mb4','utf8mb4_0900_ai_ci','utf8mb4_0900_ai_ci'])}
      let like=null,w=null;if(p.acc('LIKE'))like=p.str();else if(p.acc('WHERE'))w=p.rest();return rowsRes(c,filter(c,rows,w,like))}
    if(p.acc('CHARACTER','CHARSET')){return rowsRes(['Charset','Description','Default collation','Maxlen'],[['utf8mb4','UTF-8 Unicode','utf8mb4_0900_ai_ci',4],['latin1','cp1252 West European','latin1_swedish_ci',1],['ascii','US ASCII','ascii_general_ci',1]])}
    if(p.acc('STATUS')){return rowsRes(['Variable_name','Value'],[['Threads_connected','1'],['Uptime',String(Math.round((Date.now()-(srv.cfg.since||Date.now()))/1000))],['Questions',String(srv.q||0)]])}
    p.err()}
  function showCreateView(n){const v=DB().models.v[n];if(!v)throw E(1146,`Table '${S.cur}.${n}' doesn't exist`);return rowsRes(['View','Create View','character_set_client','collation_connection'],[[n,`CREATE ALGORITHM=UNDEFINED DEFINER=\`root\`@\`localhost\` SQL SECURITY DEFINER VIEW ${bt(n)} AS ${v.sel}${v.check?' WITH CASCADED CHECK OPTION':''}`,'utf8mb4','utf8mb4_0900_ai_ci']])}
  /* --- usuarios y privilegios --- */
  function userKey(p,defHost='%'){const t=p.t;if(!t)p.err();let u;if(t.t==='s'||t.t==='id'||t.t==='w'){p.i++;u=t.t==='w'?t.v:t.s}else p.err();
    if(u.includes('@')&&t.t==='w'){}let h=defHost;const n=p.t;
    if(n&&n.t==='v'){p.i++;h=n.v.slice(1).replace(/^['`]|['`]$/g,'')}
    else if(n&&n.t==='op'&&n.v==='@'){p.i++;h=p.name()}
    if(lc(u)==='current_user'){return S.ukey}
    return `${u}@${h}`}
  const PRIVS=['ALL','SELECT','INSERT','UPDATE','DELETE','CREATE','DROP','ALTER','INDEX','REFERENCES','CREATE VIEW','SHOW VIEW','TRIGGER','EXECUTE','CREATE USER','RELOAD','PROCESS','GRANT OPTION','USAGE','CREATE ROUTINE','ALTER ROUTINE','EVENT','LOCK TABLES','CREATE TEMPORARY TABLES','FILE','SUPER','SHOW DATABASES','SHUTDOWN','CREATE ROLE','DROP ROLE'];
  function privList(p){const r=[];do{let w=p.U();if(!w)p.err();p.i++;
      if(w==='ALL'){p.acc('PRIVILEGES');r.push({p:'ALL'});continue}
      for(const two of ['VIEW','USER','ROUTINE','TABLES','OPTION','DATABASES','ROLE']){if(p.U()===two&&PRIVS.includes(w+' '+two)){w=w+' '+two;p.i++}}
      if(w==='CREATE'&&p.isSeq('TEMPORARY','TABLES')){p.i+=2;w='CREATE TEMPORARY TABLES'}
      if(!PRIVS.includes(w)){p.i--;p.err()}
      let cols=null;if(p.U()==='('&&/^(SELECT|INSERT|UPDATE|REFERENCES)$/.test(w))cols=p.cols();r.push({p:w,cols})}while(p.acc(','));return r}
  function privSpec(p){p.acc('TABLE');let db,t;if(p.acc('*')){if(p.acc('.')){p.exp('*');db='*';t='*'}else{db=S.cur||'*';t='*'}}else{const a=p.name();if(p.acc('.')){db=lc(a);t=p.acc('*')?'*':lc(p.name())}else{if(!S.cur)throw E(1046,'No database selected');db=S.cur;t=lc(a)}}
    if(t!=='*'){const o=srv.dbs[db];if(!o||!o.models.t[t]&&!o.models.v[t])throw E(1146,`Table '${db}.${t}' doesn't exist`,'42S02')}return `${db}.${t}`}
  function grantLines(x){const L=[];const who=`\`${x.user}\`@\`${x.host}\``;const g=x.grants;
    const glob=g['*.*'];L.push(`GRANT ${glob&&glob.p.length?(glob.p.includes('ALL')?'ALL PRIVILEGES':glob.p.join(', ')):'USAGE'} ON *.* TO ${who}${glob&&glob.go?' WITH GRANT OPTION':''}`);
    for(const [k,v] of Object.entries(g)){if(k==='*.*')continue;const [d,t]=k.split('.');const on=`${bt(d)}.${t==='*'?'*':bt(t)}`;const parts=[...v.p.map(x=>x==='ALL'?'ALL PRIVILEGES':x)];
      for(const [pp,cs] of Object.entries(v.c||{}))if(cs.length)parts.push(`${pp} (${cs.map(bt).join(', ')})`);
      if(parts.length)L.push(`GRANT ${parts.join(', ')} ON ${on} TO ${who}${v.go?' WITH GRANT OPTION':''}`)}
    if(x.roles.length)L.push(`GRANT ${x.roles.map(r=>{const [u,h]=r.split('@');return `\`${u}\`@\`${h}\``}).join(',')} TO ${who}`);
    return L}
  function doGrant(p,revoke){
    // ¿otorgar roles?
    const save=p.i;let roleMode=false;{const T=p.T.slice(p.i).map(t=>t.t==='w'?t.v.toUpperCase():t.v);roleMode=!T.includes('ON')}
    if(roleMode){const roles=p.list(()=>userKey(p));p.exp(revoke?'FROM':'TO');const users=p.list(()=>userKey(p));needGlobal('CREATE USER');
      for(const r of roles)if(!srv.users[r]||!srv.users[r].isRole)throw E(3523,`Unknown authorization ID \`${r.split('@')[0]}\`@\`${r.split('@')[1]}\``);
      for(const u of users){const x=srv.users[u];if(!x)throw E(3523,`Unknown authorization ID \`${u.split('@')[0]}\`@\`${u.split('@')[1]}\``);
        for(const r of roles){if(revoke){x.roles=x.roles.filter(y=>y!==r);x.defroles=x.defroles.filter(y=>y!==r)}else if(!x.roles.includes(r))x.roles.push(r)}}
      return ok(0)}
    const pl=privList(p);p.exp('ON');const spec=privSpec(p);p.exp(revoke?'FROM':'TO');const users=p.list(()=>userKey(p));let go=false;if(!revoke&&p.accSeq('WITH','GRANT','OPTION'))go=true;
    if(!isRoot()){const [d,t]=spec.split('.');const G=grantsOf();const okg=G.some(g=>Object.entries(g).some(([k,v])=>v.go&&(k==='*.*'||k===`${d}.*`||k===spec)));if(!okg)throw E(1044,`Access denied for user ${uname()} to database '${d}'`)}
    for(const u of users){const x=srv.users[u];if(!x){if(revoke)throw E(1141,`There is no such grant defined for user '${u.split('@')[0]}' on host '${u.split('@')[1]}'`);throw E(1410,'You are not allowed to create a user with GRANT')}
      const g=x.grants[spec]||(x.grants[spec]={p:[],c:{}});g.c=g.c||{};
      for(const {p:pp,cols} of pl){if(pp==='GRANT OPTION'){g.go=!revoke;continue}
        if(cols){const cur=g.c[pp]||[];if(revoke){g.c[pp]=cur.filter(c=>!cols.some(y=>lc(y)===lc(c)))}else g.c[pp]=[...new Set([...cur,...cols])];continue}
        if(revoke){if(pp==='ALL'){g.p=[];g.c={}}else{if(!g.p.includes(pp)&&!g.p.includes('ALL')){const [d,t]=spec.split('.');throw E(t==='*'?1141:1147,t==='*'?`There is no such grant defined for user '${x.user}' on host '${x.host}'`:`There is no such grant defined for user '${x.user}' on host '${x.host}' on table '${t}'`)}
          if(g.p.includes('ALL')){g.p=PRIVS.slice(1,8).filter(z=>z!==pp)}else g.p=g.p.filter(z=>z!==pp)}}
        else if(!g.p.includes(pp)&&!g.p.includes('ALL'))g.p.push(pp)}
      if(go)g.go=true;
      if(!g.p.length&&!Object.values(g.c).some(a=>a.length)&&!g.go&&spec!=='*.*')delete x.grants[spec]}
    return ok(0)}
  function userOpts(p,x){for(;;){
      if(p.acc('IDENTIFIED')){if(p.acc('WITH'))p.name();if(p.acc('BY')){x.pass=p.str()}else if(p.acc('AS'))p.str();continue}
      if(p.acc('PASSWORD')){if(p.acc('EXPIRE')){if(p.acc('INTERVAL')){x.opts.lifetime=+p.t.v;p.i++;p.exp('DAY')}else if(p.acc('NEVER'))x.opts.lifetime=0;else if(p.acc('DEFAULT'))x.opts.lifetime=null;else x.opts.expired=true}else if(p.acc('HISTORY','REUSE')){p.i++;p.acc('DAY')}else if(p.acc('REQUIRE')){p.exp('CURRENT');p.acc('DEFAULT','OPTIONAL')}else p.err();continue}
      if(p.acc('FAILED_LOGIN_ATTEMPTS')){x.opts.fla=+p.t.v;p.i++;continue}
      if(p.acc('PASSWORD_LOCK_TIME')){if(p.acc('UNBOUNDED'))x.opts.plt=-1;else{x.opts.plt=+p.t.v;p.i++}continue}
      if(p.acc('ACCOUNT')){if(p.acc('LOCK'))x.opts.locked=true;else{p.exp('UNLOCK');x.opts.locked=false;x.opts.fails=0;x.opts.lockUntil=0}continue}
      if(p.acc('REQUIRE')){p.acc('NONE','SSL','X509');continue}
      if(p.acc('WITH')){p.name();p.i++;continue}
      if(p.acc('COMMENT','ATTRIBUTE')){p.str();continue}
      if(p.acc('DEFAULT')){p.exp('ROLE');x.defroles=p.list(()=>userKey(p));continue}
      if(p.end())break;p.err()}}
  /* --- triggers --- */
  function compileTrigger(name,timing,event,table,body,tm){
    // body: texto del cuerpo (sin BEGIN/END). Devuelve lista de sentencias SQLite.
    const stmts=[];
    function walk(text,guard){
      const parts=split(text).map(s=>s.sql);let i=0;
      while(i<parts.length){const st=parts[i];const p=new P(st);
        if(p.U()==='IF'){ // reunir hasta END IF
          let depth=0,j=i;const buf=[];
          // reconstruir bloque IF ... END IF desde las partes
          for(;j<parts.length;j++){const s=parts[j];const pp=new P(s);if(pp.U()==='IF')depth++;buf.push(s);if(/END\s+IF\s*$/i.test(s)||/^END\s+IF$/i.test(s.trim())){depth--;if(!depth)break}
            const inner=s.match(/\bEND\s+IF\b/gi);}
          const block=buf.join(';\n');i=j+1;compileIf(block,guard);continue}
        compileStmt(st,guard);i++}}
    function compileIf(block,guard){
      // IF cond THEN ... [ELSEIF cond THEN ...] [ELSE ...] END IF
      const T=lex(block);const marks=[];let d=0;
      for(const t of T){if(t.t!=='w')continue;const U=t.v.toUpperCase();
        if(U==='IF'){const before=block.slice(0,t.p).trim();const isEndIf=/END$/i.test(before);if(isEndIf){d--;if(d===0)marks.push({k:'ENDIF',p:block.slice(0,t.p).search(/END\s*$/i)});continue}d++;if(d===1)marks.push({k:'IF',p:t.p+2})}
        else if(d===1&&(U==='ELSEIF'||U==='ELSE'||U==='THEN'))marks.push({k:U,p:t.p,e:t.p+U.length})}
      const endPos=block.search(/END\s+IF\s*$/i);let prevNot=[];let k=0;
      while(k<marks.length){const m=marks[k];
        if(m.k==='IF'||m.k==='ELSEIF'){const th=marks[k+1];const cond=block.slice(m.k==='IF'?m.p:m.e,th.p).trim();const nx=marks[k+2];const bodyTxt=block.slice(th.e,nx?nx.p:endPos);
          const g=[guard,...prevNot.map(c=>`NOT (${c})`),`(${cond})`].filter(Boolean).join(' AND ');walk(bodyTxt.replace(/^\s*;|;\s*$/g,''),g);prevNot.push(cond);k+=2;continue}
        if(m.k==='ELSE'){const nx=marks[k+1];const bodyTxt=block.slice(m.e,nx?nx.p:endPos);const g=[guard,...prevNot.map(c=>`NOT (${c})`)].filter(Boolean).join(' AND ');walk(bodyTxt,g);k++;continue}
        k++}}
    function compileStmt(st,guard){const p=new P(st);const G=guard?tx(guard,S):null;
      if(p.isSeq('SIGNAL','SQLSTATE')){p.i+=2;p.acc('VALUE');p.str();let msg='Unhandled user-defined exception condition';if(p.acc('SET')){p.exp('MESSAGE_TEXT');p.exp('=');msg=p.str()}
        stmts.push({phase:'before',sql:`SELECT RAISE(ABORT, ${q1('§1644§'+msg)})${G?' WHERE '+G:''}`});return}
      if(p.acc('SET')){const assigns=splitTop(p.rest());const sets=[];for(const a of assigns){const m=/^\s*NEW\s*\.\s*`?(\w+)`?\s*:?=\s*([\s\S]+)$/i.exec(a);if(!m)throw E(1105,'Simulador: en los disparadores solo se admite SET NEW.columna = valor;');
          if(timing!=='BEFORE')throw E(1362,'Updating of NEW row is not allowed in after trigger');if(event==='DELETE')throw E(1363,'There is no NEW row in on DELETE trigger');sets.push(`${qi(m[1])} = ${tx(m[2],S)}`)}
        stmts.push({phase:'after',sql:`INSERT INTO _wb_flag VALUES (1); UPDATE ${qi(table)} SET ${sets.join(', ')} WHERE rowid = NEW.rowid${G?' AND '+G:''}; DELETE FROM _wb_flag`});return}
      if(p.is('INSERT','REPLACE')){const x=tx(st,S);if(!G){stmts.push({phase:timing==='BEFORE'?'before':'after',sql:x});return}
        const m=/^([\s\S]*?)\bVALUES\s*\(([\s\S]*)\)\s*$/i.exec(x);if(!m)throw E(1105,'Simulador: INSERT dentro de IF debe usar VALUES (...)');stmts.push({phase:timing==='BEFORE'?'before':'after',sql:`${m[1]} SELECT ${m[2]} WHERE ${G}`});return}
      if(p.is('UPDATE','DELETE')){let x=tx(st,S);if(G)x=/\bWHERE\b/i.test(x)?x.replace(/\bWHERE\b/i,`WHERE (${G}) AND `):x+' WHERE '+G;stmts.push({phase:timing==='BEFORE'?'before':'after',sql:x});return}
      if(p.is('DECLARE','CALL','WHILE','LOOP','REPEAT','CASE','SELECT'))throw E(1105,`Simulador: ${p.U()} dentro de disparadores no está disponible; usa SET NEW, IF, SIGNAL, INSERT, UPDATE o DELETE.`);
      throw E(1064,`You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near '${st.slice(0,80)}' at line 1`)}
    walk(body,null);
    const out=[];const be=stmts.filter(s=>s.phase==='before'),af=stmts.filter(s=>s.phase==='after');
    const ev=event==='UPDATE'?'UPDATE':event;const wh=event==='UPDATE'?' WHEN NOT EXISTS (SELECT 1 FROM _wb_flag)':'';
    if(be.length)out.push(`CREATE TRIGGER ${qi('_wbtr_'+name+'_b')} BEFORE ${ev} ON ${qi(table)} FOR EACH ROW${wh} BEGIN ${be.map(s=>s.sql+';').join(' ')} END`);
    if(af.length)out.push(`CREATE TRIGGER ${qi('_wbtr_'+name+'_a')} AFTER ${ev} ON ${qi(table)} FOR EACH ROW${wh} BEGIN ${af.map(s=>s.sql+';').join(' ')} END`);
    return out}
  function installTriggers(o,table){for(const t of Object.values(o.models.tr))if(t.table===table)for(const s of t.sqls)o.D.exec(s)}
  /* --- vistas actualizables simples --- */
  function viewTriggers(o,name,sel,check){const p=new P(sel);if(!p.acc('SELECT'))return [];if(p.is('DISTINCT'))return [];
    const items=[];const a=p.i;let d=0;for(;!p.end();p.i++){const v=p.U();if(v==='(')d++;if(v===')')d--;if(!d&&v==='FROM')break}
    if(p.end())return [];const list=splitTop(p.sql.slice(p.T[a].p,p.t.p));p.i++;const t=p.qname();if(!p.end()&&!p.is('WHERE'))return [];const tn=lc(t.n);const tm=o.models.t[tn];if(!tm)return [];
    let where=null;if(p.acc('WHERE'))where=p.rest().replace(/\bWITH\s+(CASCADED\s+|LOCAL\s+)?CHECK\s+OPTION\s*$/i,'');
    const cols=[];for(const it of list){const m=/^`?(\w+)`?(?:\s+(?:AS\s+)?`?(\w+)`?)?$/i.exec(it.trim());if(it.trim()==='*'){tm.cols.forEach(c=>cols.push([c.name,c.name]));continue}if(!m||!tm.cols.some(c=>lc(c.name)===lc(m[1])))return [];cols.push([m[1],m[2]||m[1]])}
    const nw=w=>w?tx(lex(w).map(t=>(t.t==='w'||t.t==='id')&&cols.some(c=>lc(c[0])===lc(t.t==='id'?t.s:t.v))?'NEW.'+qi(cols.find(c=>lc(c[0])===lc(t.t==='id'?t.s:t.v))[1]):t.t==='s'?t.v:t.v).join(''),S):null;
    const chk=check&&where?`SELECT RAISE(ABORT, ${q1(`§1369§CHECK OPTION failed '${S.cur}.${name}'`)}) WHERE NOT (${nw(where)});`:'';
    const pkc=tm.pk&&tm.pk.every(k=>cols.some(c=>lc(c[0])===lc(k)))?tm.pk:null;const key=pkc?pkc.map(k=>`${qi(k)} = OLD.${qi(cols.find(c=>lc(c[0])===lc(k))[1])}`).join(' AND '):cols.map(c=>`${qi(c[0])} IS OLD.${qi(c[1])}`).join(' AND ');
    return [`CREATE TRIGGER ${qi('_wbvw_'+name+'_i')} INSTEAD OF INSERT ON ${qi(name)} FOR EACH ROW BEGIN ${chk} INSERT INTO ${qi(tn)} (${cols.map(c=>qi(c[0])).join(', ')}) VALUES (${cols.map(c=>'NEW.'+qi(c[1])).join(', ')}); END`,
      `CREATE TRIGGER ${qi('_wbvw_'+name+'_u')} INSTEAD OF UPDATE ON ${qi(name)} FOR EACH ROW BEGIN ${chk} UPDATE ${qi(tn)} SET ${cols.map(c=>`${qi(c[0])} = NEW.${qi(c[1])}`).join(', ')} WHERE ${key}; END`,
      `CREATE TRIGGER ${qi('_wbvw_'+name+'_d')} INSTEAD OF DELETE ON ${qi(name)} FOR EACH ROW BEGIN DELETE FROM ${qi(tn)} WHERE ${key}; END`]}
  /* --- reconstruir tabla (ALTER) --- */
  function rebuild(o,oldName,tm,colMap){const Dd=o.D;const tmp='_wb_tmp';
    Dd.exec('PRAGMA foreign_keys=OFF;PRAGMA legacy_alter_table=ON;');Dd.exec('BEGIN');
    try{Dd.exec(tableSQL(tm,S,tmp));
      const pairs=tm.cols.filter(c=>!c.gen&&colMap[c.name]).map(c=>[c.name,colMap[c.name]]);
      if(pairs.length){const st=Dd.prepare(`SELECT rowid,${pairs.map(x=>qi(x[1])).join(',')} FROM ${qi(oldName)}`);let row=0;
        try{while(st.step()){row++;const v=st.get();try{Dd.run(`INSERT INTO ${qi(tmp)} (rowid,${pairs.map(x=>qi(x[0])).join(',')}) VALUES (?,${pairs.map(()=>'?').join(',')})`,v)}catch(e){throw mapErr(e,{alter:true,row,dup:()=>null})}}}finally{st.free()}}
      Dd.exec(`DROP TABLE ${qi(oldName)}`);Dd.exec(`ALTER TABLE ${qi(tmp)} RENAME TO ${qi(tm.name)}`);
      for(const ix of tm.idx)Dd.exec(`CREATE INDEX ${qi(tm.name+'__'+ix.name)} ON ${qi(tm.name)} (${ix.cols.map(qi).join(',')})`);
      try{const s=Dd.exec(`SELECT seq FROM sqlite_sequence WHERE name=${q1(oldName)}`);}catch{}
      if(!S.fkOff){const v=Dd.exec(`PRAGMA foreign_key_check(${qi(tm.name)})`);if(v.length&&v[0].values.length){const fk=fkFind({D:Dd,models:{t:{[tm.name]:tm}}},tm.name,v[0].values[0][3])||'';throw E(1452,`Cannot add or update a child row: a foreign key constraint fails (${bt(S.cur)}.${bt('#sql-'+(Math.random()*1e4|0).toString(16)+'_8')}, CONSTRAINT ${bt(fk)} FOREIGN KEY (${(tm.fks.find(f=>f.name===fk)||{cols:[]}).cols.map(bt).join(', ')}) REFERENCES ${bt((tm.fks.find(f=>f.name===fk)||{}).rt||'')} (${((tm.fks.find(f=>f.name===fk)||{}).rc||[]).map(bt).join(', ')}))`,'23000')}}
      Dd.exec('COMMIT')}
    catch(e){try{Dd.exec('ROLLBACK')}catch{}Dd.exec('PRAGMA legacy_alter_table=OFF;PRAGMA foreign_keys=ON;');throw mapErr(e,{alter:true})}
    Dd.exec('PRAGMA legacy_alter_table=OFF;');if(!S.fkOff)Dd.exec('PRAGMA foreign_keys=ON;');
    if(lc(oldName)!==tm.name)saveMeta(o,'t',lc(oldName),null);saveMeta(o,'t',tm.name,tm);installTriggers(o,tm.name);
    for(const [vn,v] of Object.entries(o.models.v)){try{for(const s of v.trg||[])o.D.exec(s)}catch{}}
    o.dirty=true}
  function validateFks(o,tm){for(const f of tm.fks){
      if(f.rdb&&f.rdb!==S.cur)throw E(1105,'Simulador: las claves foráneas deben apuntar a tablas de la misma base de datos.');
      const self=f.rt===tm.name;const rt=self?tm:o.models.t[f.rt];
      if(!rt)throw E(1824,`Failed to open the referenced table '${f.rt}'`);
      if(f.cols.length!==f.rc.length)throw E(1239,`Incorrect foreign key definition for '${f.name}': Key reference and table reference don't match`);
      f.rc=f.rc.map(c=>{const x=rt.cols.find(y=>lc(y.name)===lc(c));if(!x)throw E(3734,`Failed to add the foreign key constraint. Missing column '${c}' for constraint '${f.name}' in the referenced table '${f.rt}'`);return x.name});
      const keyed=[rt.pk||[],...rt.uniq.map(u=>u.cols)].some(k=>k.length===f.rc.length&&k.every((c,i)=>lc(c)===lc(f.rc[i])));
      if(!keyed)throw E(1822,`Failed to add the foreign key constraint. Missing index for constraint '${f.name}' in the referenced table '${f.rt}'`);
      f.cols.forEach((c,i)=>{const a=tm.cols.find(x=>x.name===c),b=rt.cols.find(x=>x.name===f.rc[i]);const fa=fam(a),fb=fam(b);
        if(fa!==fb&&!(fa==='str'&&fb==='str'))throw E(3780,`Referencing column '${a.name}' and referenced column '${b.name}' in foreign key constraint '${f.name}' are incompatible.`)})}}
  function referencedBy(o,tn,except=[]){const r=[];for(const t of Object.values(o.models.t)){if(t.name===tn||except.includes(t.name))continue;for(const f of t.fks)if(f.rt===tn)r.push({t:t.name,f})}return r}
  function dbName(n){n=lc(n);if(!/^[\w$\u00C0-\uFFFF]+$/.test(n)||n.length>64)throw E(1102,`Incorrect database name '${n}'`);return n}
  /* ---------- despachador ---------- */
  /* --- rutinas almacenadas: procedimientos y funciones --- */
  const synErr=(src,t)=>E(1064,`You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near '${t?src.slice(t.p,t.p+80):''}' at line ${t?src.slice(0,t.p).split('\n').length:1}`);
  function parseBody(src){
    const T=lex(src).filter(t=>t.t!=='ws'&&t.t!=='c');let i=0;
    const U=(k=0)=>{const t=T[i+k];return t?(t.t==='w'?t.v.toUpperCase():t.t==='op'?t.v:null):null};
    const err=()=>{if(!T[i])throw E(1064,`You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near '' at line ${src.split('\n').length}`);throw synErr(src,T[i])};
    const exp=w=>{if(U()!==w)err();i++};
    const txt=(a,b)=>src.slice(T[a].p,b<T.length?T[b].p:src.length).trim();
    function expr(stops){const a=i;let d=0,c=0;for(;i<T.length;i++){const u=U();if(u==='(')d++;else if(u===')')d--;else if(d===0){if(u==='CASE')c++;else if(u==='END'&&c>0)c--;else if(c===0&&stops.includes(u))break}}if(i===a||i>=T.length)err();return txt(a,i)}
    function endLabel(label){const t=T[i];if(t&&(t.t==='w'||t.t==='id')&&U()!==';'&&!['END','ELSE','ELSEIF','WHEN','UNTIL'].includes(U())){const n=lc(t.t==='id'?t.s:t.v);if(n!==label)throw E(1310,`End-label ${n} without match`,'42000');i++}}
    function list(stops){const r=[];while(i<T.length&&!stops.includes(U())){r.push(stmt());if(U()===';')i++;else if(i<T.length&&!stops.includes(U()))err()}if(i>=T.length)err();return r}
    function cond(){if(U()==='SQLEXCEPTION'||U()==='SQLWARNING'){i++;return {k:T[i-1].v.toUpperCase()}}
      if(U()==='NOT'&&U(1)==='FOUND'){i+=2;return {k:'NOT FOUND'}}
      if(U()==='SQLSTATE'){i++;if(U()==='VALUE')i++;const t=T[i];if(!t||t.t!=='s')err();i++;return {k:'STATE',v:t.s}}
      const t=T[i];if(t&&t.t==='n'){i++;return {k:'CODE',v:+t.v}}
      if(t&&(t.t==='w'||t.t==='id')){i++;return {k:'NAME',v:lc(t.t==='id'?t.s:t.v)}}err()}
    function stmt(){let label=null;const t0=T[i];
      if(t0&&(t0.t==='w'||t0.t==='id')&&U(1)===':'&&['BEGIN','WHILE','REPEAT','LOOP'].includes(U(2))){label=lc(t0.t==='id'?t0.s:t0.v);i+=2}
      const u=U();const line=T[i]?src.slice(0,T[i].p).split('\n').length:1;
      if(u==='BEGIN'){i++;const b=list(['END']);exp('END');endLabel(label);return {k:'block',label,b,line}}
      if(u==='IF'){i++;const br=[];let els=null;for(;;){const c=expr(['THEN']);exp('THEN');br.push({c,b:list(['ELSEIF','ELSE','END'])});if(U()==='ELSEIF'){i++;continue}if(U()==='ELSE'){i++;els=list(['END'])}exp('END');exp('IF');break}return {k:'if',br,els,line}}
      if(u==='CASE'){i++;let base=null;if(U()!=='WHEN')base=expr(['WHEN']);const br=[];let els=null;while(U()==='WHEN'){i++;const c=expr(['THEN']);exp('THEN');br.push({c,b:list(['WHEN','ELSE','END'])})}if(!br.length)err();if(U()==='ELSE'){i++;els=list(['END'])}exp('END');exp('CASE');return {k:'case',base,br,els,line}}
      if(u==='WHILE'){i++;const c=expr(['DO']);exp('DO');const b=list(['END']);exp('END');exp('WHILE');endLabel(label);return {k:'while',label,c,b,line}}
      if(u==='REPEAT'){i++;const b=list(['UNTIL']);exp('UNTIL');const c=expr(['END']);exp('END');exp('REPEAT');endLabel(label);return {k:'repeat',label,c,b,line}}
      if(u==='LOOP'){i++;const b=list(['END']);exp('END');exp('LOOP');endLabel(label);return {k:'loop',label,b,line}}
      if(label)err();
      if(u==='DECLARE'&&['CONTINUE','EXIT','UNDO'].includes(U(1))&&U(2)==='HANDLER'){const ty=U(1);i+=3;exp('FOR');const cs=[cond()];while(U()===','){i++;cs.push(cond())}const body=stmt();return {k:'handler',ty,cs,body,line}}
      const a=i;let d=0,c=0;for(;i<T.length;i++){const v=U();if(v==='(')d++;else if(v===')')d--;else if(d===0){if(v===';')break;if(v==='CASE')c++;else if(v==='END'){if(c>0)c--;else err()}}}
      if(i===a)err();return simple(txt(a,i),line)}
    function simple(s,line){const p=new P(s);const u=p.U();
      if(u==='DECLARE'){p.i++;const n1=p.name();
        if(p.acc('CURSOR')){p.exp('FOR');return {k:'cursor',name:lc(n1),sel:p.rest(),line}}
        if(p.acc('CONDITION')){p.exp('FOR');return {k:'nop',line}}
        const names=[lc(n1)];while(p.acc(','))names.push(lc(p.name()));const ty=parseType(p,names[0]);let def=null;if(p.acc('DEFAULT'))def=p.rest();else if(!p.end()){while(!p.end()&&!p.is('DEFAULT'))p.i++;if(p.acc('DEFAULT'))def=p.rest()}
        return {k:'var',names,ty,def,line}}
      if(u==='SET'){p.i++;return {k:'set',items:splitTop(p.rest()),line}}
      if(u==='RETURN'){p.i++;if(p.end())p.err();return {k:'ret',e:p.rest(),line}}
      if(u==='LEAVE'||u==='ITERATE'){p.i++;const l=lc(p.name());if(!p.end())p.err();return {k:u==='LEAVE'?'leave':'iter',label:l,line}}
      if(u==='OPEN'||u==='CLOSE'){p.i++;const n=lc(p.name());if(!p.end())p.err();return {k:u.toLowerCase(),name:n,line}}
      if(u==='FETCH'){p.i++;if(p.acc('NEXT'))p.exp('FROM');else p.acc('FROM');const n=lc(p.name());p.exp('INTO');const vars=p.list(()=>{const t=p.t;if(t&&t.t==='v'){p.i++;return t.v}return lc(p.name())});if(!p.end())p.err();return {k:'fetch',name:n,vars,line}}
      if(u==='SIGNAL'||u==='RESIGNAL'){p.i++;let state=null,msg=null,errno=null;if(p.acc('SQLSTATE')){p.acc('VALUE');state=p.str()}else if(u==='SIGNAL'&&!p.end()&&!p.is('SET'))p.name();
        if(p.acc('SET')){do{const k=p.U();p.i++;p.exp('=');const a=p.i;let d=0;while(!p.end()&&!(d===0&&p.is(','))){if(p.is('('))d++;if(p.is(')'))d--;p.i++}const ex=p.sql.slice(p.T[a].p,p.t?p.t.p:p.sql.length).trim();if(k==='MESSAGE_TEXT')msg=ex;else if(k==='MYSQL_ERRNO')errno=ex}while(p.acc(','))}
        if(!p.end())p.err();if(state&&(state.length!==5||/^00/.test(state)))throw E(1407,`Bad SQLSTATE: '${state}'`,'42000');return {k:u.toLowerCase(),state,msg,errno,line}}
      if(u==='USE')throw E(1314,'USE is not allowed in stored procedures','0A000');
      if(u==='CREATE'&&(p.U(1)==='PROCEDURE'||p.U(1)==='FUNCTION'||new P(s.replace(/DEFINER\s*=\s*\S+/i,'')).U(1)==='PROCEDURE'))throw E(1303,`Can't create a ${p.U(1)} from within another stored routine`,'2F003');
      if(u==='CALL')return {k:'call',s,line};
      return {k:'sql',s,line}}
    const r=stmt();if(U()===';')i++;if(i<T.length)err();return r}

  // revisión al crear: etiquetas, RETURN y conjuntos de resultados en funciones
  function checkRoutine(kind,name,ast){let hasRet=false;
    (function walk(n,labels){if(!n)return;
      const lb=n.label?[...labels,n.label]:labels;
      if(n.k==='leave'&&!labels.includes(n.label))throw E(1308,`LEAVE with no matching label: ${n.label}`,'42000');
      if(n.k==='iter'&&!labels.includes(n.label))throw E(1308,`ITERATE with no matching label: ${n.label}`,'42000');
      if(n.k==='ret'){if(kind==='PROCEDURE')throw E(1313,'RETURN is only allowed in a FUNCTION','42000');hasRet=true}
      if(kind==='FUNCTION'&&n.k==='sql'){const u=new P(n.s).U();if((u==='SELECT'||u==='SHOW'||u==='DESCRIBE'||u==='DESC'||u==='('||u==='TABLE')&&!selInto(n.s))throw E(1415,'Not allowed to return a result set from a function','0A000');
        if(['COMMIT','ROLLBACK','START','BEGIN','CREATE','DROP','ALTER','TRUNCATE','RENAME','GRANT','REVOKE'].includes(u))throw E(1422,'Explicit or implicit commit is not allowed in stored function or trigger.','HY000')}
      for(const k of ['b','els'])if(Array.isArray(n[k]))n[k].forEach(x=>walk(x,lb));
      if(n.br)n.br.forEach(x=>x.b.forEach(y=>walk(y,lb)));
      if(n.body)walk(n.body,lb)})(ast,[]);
    if(kind==='FUNCTION'&&!hasRet)throw E(1320,`No RETURN found in FUNCTION ${S.cur}.${name}`,'42000')}

  // SELECT ... INTO var: devuelve {sql sin INTO, vars} o null
  function selInto(s){const T=lex(s);let d=0,a=-1;
    for(let k=0;k<T.length;k++){const t=T[k];if(t.t==='op'){if(t.v==='(')d++;if(t.v===')')d--}else if(d===0&&t.t==='w'&&t.v.toUpperCase()==='INTO'){a=k;break}}
    if(a<0)return null;const first=T.find(t=>t.t!=='ws'&&t.t!=='c');if(!first||!/^SELECT$/i.test(first.v))return null;
    let b=a+1;const vars=[];const stop=/^(FROM|WHERE|GROUP|HAVING|ORDER|LIMIT|FOR|LOCK|UNION|WINDOW)$/i;
    for(;b<T.length;b++){const t=T[b];if(t.t==='ws'||t.t==='c')continue;if(t.t==='op'&&t.v===',')continue;if(t.t==='w'&&stop.test(t.v))break;if(t.t==='v')vars.push(t.v);else if(t.t==='w'||t.t==='id')vars.push(lc(t.t==='id'?t.s:t.v));else break}
    const end=b<T.length?T[b].p:s.length;return {sql:(s.slice(0,T[a].p)+' '+s.slice(end)).trim(),vars}}

  // valor según el tipo declarado de la variable
  function coerce(v,ty){if(v==null||!ty)return v;const b=ty.b;
    if(INTR.hasOwnProperty(b)||b==='BIGINT'||b==='YEAR'||b==='BIT'){const n=Number(v);if(isNaN(n))return 0;return n<0?-Math.round(-n):Math.round(n)}
    if(b==='DECIMAL'){const n=Number(v);if(isNaN(n))return 0;const sc=ty.args?ty.args[1]:0;return Number(n.toFixed(sc))}
    if(b==='FLOAT'||b==='DOUBLE'){const n=Number(v);return isNaN(n)?0:n}
    if(b==='CHAR'||b==='VARCHAR'){let x=String(v);if(ty.args&&x.length>ty.args[0])x=x.slice(0,ty.args[0]);return x}
    if(/TEXT|DATE|TIME|ENUM|SET|JSON/.test(b))return String(v);
    return v}
  const truthy=v=>{if(v==null)return false;if(typeof v==='number')return v!==0;const n=parseFloat(v);return !isNaN(n)&&n!==0};

  let lvSeq=0;const lvName={};
  const fixCols=r=>{if(r&&r.cols)r.cols=r.cols.map(c=>String(c).replace(/@(__lv\d+)/g,(m,k)=>lvName[k]||m));return r};
  function Frame(parent){return {vars:new Map(),cursors:new Map(),handlers:[],conds:new Map(),parent}}
  function look(fr,n){for(let f=fr;f;f=f.parent)if(f.vars.has(n))return f.vars.get(n);return null}
  function lookCur(fr,n){for(let f=fr;f;f=f.parent)if(f.cursors.has(n))return f.cursors.get(n);return null}
  // sustituye las variables locales del texto por variables @ internas
  function subst(text,fr){if(!fr)return text;const T=lex(text);const sigI=[];T.forEach((t,k)=>{if(t.t!=='ws'&&t.t!=='c')sigI.push(k)});
    const first=sigI.length?String(T[sigI[0]].v).toUpperCase():'';let out='',last=0;let skipDepth=-1,d=0,inSet=false;
    for(let s=0;s<sigI.length;s++){const k=sigI[s];const t=T[k];const pv=s>0?T[sigI[s-1]]:null,nx=s+1<sigI.length?T[sigI[s+1]]:null;
      if(t.t==='op'){if(t.v==='('){d++;if(pv&&(pv.t==='w'||pv.t==='id')&&(first==='INSERT'||first==='REPLACE')&&skipDepth<0){const pp=s>1?T[sigI[s-2]]:null;if(pp&&(/^INTO$/i.test(pp.v)||/^(INSERT|REPLACE)$/i.test(pp.v)||pp.v==='.'))skipDepth=d}}if(t.v===')'){if(d===skipDepth)skipDepth=-1;d--}continue}
      if(t.t==='w'){const U=t.v.toUpperCase();if(first==='UPDATE'){if(U==='SET')inSet=true;if(U==='WHERE'||U==='ORDER'||U==='LIMIT')inSet=false}}
      if(t.t!=='w'&&t.t!=='id')continue;
      const nm=lc(t.t==='id'?t.s:t.v);const v=look(fr,nm);if(!v)continue;
      if(skipDepth>0)continue;
      if(pv&&pv.t==='op'&&pv.v==='.')continue;if(nx&&nx.t==='op'&&(nx.v==='.'||nx.v==='('))continue;
      if(pv&&pv.t==='w'&&/^(FROM|JOIN|INTO|UPDATE|TABLE|AS)$/i.test(pv.v))continue;
      if(inSet&&d===0&&nx&&nx.t==='op'&&nx.v==='='&&pv&&(/^SET$/i.test(pv.v)||pv.v===','))continue;
      const key='__lv'+v.id;S.uvars[key]=v.v;lvName[key]=t.t==='id'?t.v:t.v;out+=text.slice(last,t.p)+'@'+key;last=t.p+t.v.length}
    return out+text.slice(last)}
  function evalE(e,fr){const x=subst(e,fr);try{const r=D().exec('SELECT '+tx(x,S));return r.length?r[0].values[0][0]:null}catch(er){throw er.my?er:mapErr(er,{src:e})}}
  function assign(fr,name,val){if(name[0]==='@'){S.uvars[lc(name.slice(1).replace(/`/g,''))]=val;return}const v=look(fr,name);if(!v)throw E(1327,`Undeclared variable: ${name}`,'42000');v.v=coerce(val,v.ty)}
  function condClass(e){const st=e.state||'HY000';return st.slice(0,2)}
  function matches(h,e,fr){return h.cs.some(c=>{if(c.k==='SQLEXCEPTION')return !['00','01','02'].includes(condClass(e));if(c.k==='SQLWARNING')return condClass(e)==='01';if(c.k==='NOT FOUND')return condClass(e)==='02';if(c.k==='STATE')return e.state===c.v;if(c.k==='CODE')return e.code===c.v;return false})}
  function findHandler(fr,e){for(let f=fr;f;f=f.parent){const h=f.handlers.find(h=>matches(h,e,fr));if(h)return {h,f}}return null}
  const CTL=(k,label)=>({ctl:k,label});

  function execList(list,fr,cx){for(let idx=0;idx<list.length;idx++){const n=list[idx];
      try{execNode(n,fr,cx)}catch(e){if(e&&e.ctl)throw e;const er=e.my?e:mapErr(e,{});const hf=findHandler(fr,er);if(!hf)throw er;
        cx.lastErr=er;const hfr=Frame(hf.f);execNode(hf.h.body,hfr,cx);cx.lastErr=null;if(hf.h.ty==='EXIT')throw CTL('exit',hf.f);}}}
  function step(cx){if(++cx.steps>100000)throw E(1105,'Simulador: la rutina se detuvo porque pasó de 100 000 pasos. ¿Hay un ciclo que nunca termina?')}
  function execNode(n,fr,cx){step(cx);
    switch(n.k){
      case 'block':{const f=Frame(fr);try{const decl=[];for(const x of n.b){if(x.k==='var'||x.k==='cursor'||x.k==='handler'||x.k==='nop')decl.push(x)}
          let seenStmt=false;for(const x of n.b){const isD=x.k==='var'||x.k==='cursor'||x.k==='handler';if(!isD)seenStmt=true;else if(seenStmt)throw E(1337,'Variable or condition declaration after cursor or handler declaration','42000')}
          execList(n.b,f,cx)}catch(e){if(e&&e.ctl==='exit'&&e.label===f)return;if(e&&e.ctl==='leave'&&n.label&&e.label===n.label)return;throw e}return}
      case 'var':{if(fr.cursors.size||fr.handlers.length)throw E(1337,'Variable or condition declaration after cursor or handler declaration','42000');
        const dv=n.def!=null?evalE(n.def,fr):null;for(const nm of n.names){if(fr.vars.has(nm))throw E(1331,`Duplicate variable: ${nm}`,'42000');fr.vars.set(nm,{id:++lvSeq,v:coerce(dv,n.ty),ty:n.ty})}return}
      case 'cursor':{if(fr.handlers.length)throw E(1338,'Cursor declaration after handler declaration','42000');if(fr.cursors.has(n.name))throw E(1333,`Duplicate cursor: ${n.name}`,'42000');fr.cursors.set(n.name,{sel:n.sel,rows:null,pos:0});return}
      case 'handler':{fr.handlers.push(n);return}
      case 'nop':return;
      case 'set':{for(const it of n.items){const q=new P(it);const t=q.t;if(!t)q.err();
          if((t.t==='w'||t.t==='id')&&look(fr,lc(t.t==='id'?t.s:t.v))&&(q.U(1)==='='||q.U(1)===':=')){q.i+=2;assign(fr,lc(t.t==='id'?t.s:t.v),evalE(q.rest(),fr));continue}
          if(t.t==='v'){q.i++;if(!q.acc('=',':='))q.err();assign(fr,t.v,evalE(q.rest(),fr));continue}
          if((t.t==='w')&&!/^(@@|SESSION|GLOBAL|LOCAL|PERSIST|NAMES|CHARACTER|TRANSACTION|AUTOCOMMIT|SQL_SAFE_UPDATES|FOREIGN_KEY_CHECKS|PASSWORD|ROLE|DEFAULT)/i.test(t.v)&&(q.U(1)==='='||q.U(1)===':='))throw E(1193,`Unknown system variable '${t.v}'`);
          exec1('SET '+subst(it,fr))}return}
      case 'ret':{throw {ctl:'ret',v:evalE(n.e,fr)}}
      case 'leave':throw CTL('leave',n.label);
      case 'iter':throw CTL('iter',n.label);
      case 'if':{for(const b of n.br)if(truthy(evalE(b.c,fr))){execList(b.b,fr,cx);return}if(n.els)execList(n.els,fr,cx);return}
      case 'case':{const base=n.base!=null?evalE(n.base,fr):undefined;
        for(const b of n.br){const hit=n.base!=null?(()=>{const w=evalE(b.c,fr);return w!=null&&base!=null&&String(w)===String(base)||(typeof w==='number'||typeof base==='number')&&Number(w)===Number(base)})():truthy(evalE(b.c,fr));if(hit){execList(b.b,fr,cx);return}}
        if(n.els){execList(n.els,fr,cx);return}throw E(1339,'Case not found for CASE statement','20000')}
      case 'while':case 'repeat':case 'loop':{for(;;){step(cx);if(n.k==='while'&&!truthy(evalE(n.c,fr)))return;
          try{execList(n.b,fr,cx)}catch(e){if(e&&e.ctl==='leave'&&e.label===n.label)return;if(e&&e.ctl==='iter'&&e.label===n.label)continue;throw e}
          if(n.k==='repeat'&&truthy(evalE(n.c,fr)))return}}
      case 'open':{const c=lookCur(fr,n.name);if(!c)throw E(1324,`Undefined CURSOR: ${n.name}`,'42000');if(c.rows)throw E(1325,'Cursor is already open','24000');const r=exec1(subst(c.sel,fr),{});c.rows=r.rows||[];c.pos=0;return}
      case 'close':{const c=lookCur(fr,n.name);if(!c)throw E(1324,`Undefined CURSOR: ${n.name}`,'42000');if(!c.rows)throw E(1326,'Cursor is not open','24000');c.rows=null;return}
      case 'fetch':{const c=lookCur(fr,n.name);if(!c)throw E(1324,`Undefined CURSOR: ${n.name}`,'42000');if(!c.rows)throw E(1326,'Cursor is not open','24000');
        if(c.pos>=c.rows.length)throw E(1329,'No data - zero rows fetched, selected, or processed','02000');const row=c.rows[c.pos++];if(row.length!==n.vars.length)throw E(1328,'Incorrect number of FETCH variables','HY000');n.vars.forEach((v,k)=>assign(fr,v,row[k]));return}
      case 'signal':{const m=n.msg!=null?evalE(n.msg,fr):null;const st=n.state||'45000';const no=n.errno!=null?+evalE(n.errno,fr):(st==='45000'?1644:st.startsWith('02')?1643:1644);
        const e=E(no,m!=null?String(m):(st.startsWith('02')?'Unhandled user-defined not found condition':'Unhandled user-defined exception condition'),st);throw e}
      case 'resignal':{const base=cx.lastErr;if(!base)throw E(1645,'RESIGNAL when handler not active','0K000');const e=E(n.errno!=null?+evalE(n.errno,fr):base.code,n.msg!=null?String(evalE(n.msg,fr)):base.message,n.state||base.state);throw e}
      case 'call':{const r=doCall(new P(n.s),fr,cx);return}
      case 'sql':{const si=selInto(n.s);
        if(si){const r=exec1(subst(si.sql,fr),{});if(r.type!=='rows')return;if(r.cols.length!==si.vars.length)throw E(1222,'The used SELECT statements have a different number of columns','21000');
          if(r.rows.length>1)throw E(1172,'Result consisted of more than one row','42000');
          if(!r.rows.length){const nf=E(1329,'No data - zero rows fetched, selected, or processed','02000');if(findHandler(fr,nf))throw nf;cx.warn=(cx.warn||0)+1;return}
          si.vars.forEach((v,k)=>assign(fr,v,r.rows[0][k]));return}
        const r=exec1(subst(n.s,fr),{limit:cx.limit});if(r.type==='rows'){fixCols(r);if(cx.fn)throw E(1415,'Not allowed to return a result set from a function','0A000');cx.results.push(r)}else if(r.n!=null)cx.affected=r.n;if(r.warn)cx.warn=(cx.warn||0)+1;return}
    }}

  function findRoutine(kind,n,db){const o=srv.dbs[db];if(!o)return null;return o.models[kind==='PROCEDURE'?'pr':'fn'][lc(n)]||null}
  function bindArgs(r,args,fr,cx){const vals=[];r.params.forEach((pa,k)=>{const a=args[k];
      if(pa.mode==='IN')vals.push(evalE(a,fr));
      else{const q=new P(a);const t=q.t;let ok=false;if(t&&q.T.length===1){if(t.t==='v')ok=true;else if((t.t==='w'||t.t==='id')&&fr&&look(fr,lc(t.t==='id'?t.s:t.v)))ok=true}
        if(!ok)throw E(1414,`OUT or INOUT argument ${k+1} for routine ${r.db}.${r.name} is not a variable or NEW pseudo-variable in BEFORE trigger`,'42000');
        vals.push(pa.mode==='INOUT'?evalE(a,fr):null)}});return vals}
  function invoke(r,vals,cx){const stack=cx.stack;const key=r.kind+':'+r.db+'.'+r.name;
    if(stack.includes(key))throw r.kind==='FUNCTION'?E(1424,'Recursive stored functions and triggers are not allowed.','HY000'):E(1456,`Recursive limit 0 (as set by the max_sp_recursion_depth variable) was exceeded for routine ${r.name}`,'HY000');
    if(stack.length>=60)throw E(1436,'Thread stack overrun','HY000');
    const ast=r.ast||(r.ast=parseBody(r.body));const fr=Frame(null);r.params.forEach((pa,k)=>fr.vars.set(lc(pa.name),{id:++lvSeq,v:coerce(vals[k],pa.ty),ty:pa.ty}));
    const prevDb=S.cur;S.cur=r.db;stack.push(key);let ret;let returned=false;
    try{execList([ast],fr,cx)}catch(e){if(e&&e.ctl==='ret'){ret=e.v;returned=true}else if(e&&e.ctl)throw E(1105,'Simulador: control de flujo inesperado');else throw e}
    finally{stack.pop();S.cur=prevDb}
    if(r.kind==='FUNCTION'){if(!returned)throw E(1321,`FUNCTION ${r.db}.${r.name} ended without RETURN`,'2F005');return {ret:coerce(ret,r.ret),fr}}
    return {fr}}
  function doCall(p,callerFr,cx){p.i++;const q=p.qname();const db=q.db||S.cur;if(!db)throw E(1046,'No database selected','3D000');
    const r=findRoutine('PROCEDURE',q.n,db);if(!r)throw E(1305,`PROCEDURE ${db}.${lc(q.n)} does not exist`,'42000');
    if(!isRoot()&&has('EXECUTE',db,null)!==true)throw E(1370,`execute command denied to user ${uname()} for routine '${db}.${r.name}'`,'42000');
    let args=[];if(p.U()==='('){const g=p.group();args=g.text.trim()?splitTop(g.text):[]}if(!p.end())p.err();
    if(args.length!==r.params.length)throw E(1318,`Incorrect number of arguments for PROCEDURE ${db}.${r.name}; expected ${r.params.length}, got ${args.length}`,'42000');
    const vals=bindArgs(r,args,callerFr,cx);const res=invoke(r,vals,cx);
    r.params.forEach((pa,k)=>{if(pa.mode==='IN')return;const v=res.fr.vars.get(lc(pa.name)).v;const t=new P(args[k]).t;if(t.t==='v')S.uvars[lc(t.v.slice(1).replace(/`/g,''))]=v;else assign(callerFr,lc(t.t==='id'?t.s:t.v),v)});
    return res}
  function cleanLv(){for(const k of Object.keys(S.uvars))if(k.startsWith('__lv'))delete S.uvars[k]}
  function topCall(p,opt){const cx={results:[],stack:[],steps:0,affected:0,limit:opt.limit};
    try{doCall(p,null,cx)}finally{cleanLv()}
    const msg=`${cx.affected||0} row(s) affected${cx.warn?`, ${cx.warn} warning(s)`:''}`;
    if(!cx.results.length)return {type:'ok',msg,n:cx.affected||0,warn:!!cx.warn};
    if(cx.results.length===1){const r=cx.results[0];return r}
    return {type:'multi',parts:cx.results,msg}}
  // función almacenada usada dentro de una consulta (UDF de SQLite)
  function regRoutines(o){if(!o||!o.models.fn)return;for(const r of Object.values(o.models.fn)){const fnc=(...a)=>{
        if(a.length!==r.params.length)throw (`§1318§42000§Incorrect number of arguments for FUNCTION ${r.db}.${r.name}; expected ${r.params.length}, got ${a.length}`);
        if(!isRoot()&&has('EXECUTE',r.db,null)!==true)throw `§1370§42000§execute command denied to user ${uname()} for routine '${r.db}.${r.name}'`;
        const cx=S._fcx||{results:[],stack:[],steps:0,fn:true};const outer=!S._fcx;if(outer)S._fcx=cx;const keep={...S.uvars};
        try{const x=invoke(r,a,cx).ret;return x==null?null:x}catch(e){if(e.my)throw `§${e.code}§${e.state||'HY000'}§${e.message}`;throw e}finally{if(outer)S._fcx=null;for(const k of Object.keys(S.uvars))if(k.startsWith('__lv')&&!(k in keep))delete S.uvars[k]}};
      Object.defineProperty(fnc,'length',{value:r.params.length});try{o.D.create_function(r.name,fnc)}catch(e){console.warn('fn',r.name,e)}}}
  S.regRoutines=D=>{const o=Object.values(srv.dbs).find(x=>x.D===D);if(o)regRoutines(o)};
  for(const o of Object.values(srv.dbs))regRoutines(o);

  function createRoutine(p,sql,kind,orReplace){const ine=p.accSeq('IF','NOT','EXISTS');const q=p.qname();if(q.db&&q.db!==S.cur){if(!srv.dbs[q.db])throw E(1049,`Unknown database '${q.db}'`,'42000');throw E(1105,`Simulador: crea las rutinas dentro de la base en uso. Ejecuta USE ${q.db}; primero.`)}
    const o=DB();const name=lc(q.n);if(!isRoot()&&has('CREATE ROUTINE',S.cur,null)!==true)throw E(1044,`Access denied for user ${uname()} to database '${S.cur}'`,'42000');
    const kk=kind==='PROCEDURE'?'pr':'fn';
    if(kind==='FUNCTION'&&FN[name.toUpperCase()]||/^(count|sum|avg|min|max|concat|now|upper|lower|length|round|if)$/i.test(name))throw E(1585,`This function '${name}' has the same name as a native function`,'HY000');
    const g=p.group();const params=g.text.trim()?splitTop(g.text).map(x=>{const pp=new P(x);let mode='IN';if(kind==='PROCEDURE'){const m=pp.acc('IN','OUT','INOUT');if(m)mode=m.v.toUpperCase()}const n=pp.name();const ty=parseType(pp,n);while(!pp.end())pp.i++;return {mode,name:n,ty,tys:x.trim()}}):[];
    const seen=new Set();for(const pa of params){if(seen.has(lc(pa.name)))throw E(1330,`Duplicate parameter: ${pa.name}`,'42000');seen.add(lc(pa.name))}
    let ret=null,retS=null;if(kind==='FUNCTION'){p.exp('RETURNS');const a=p.i;ret=parseType(p,'RETURNS');while(p.is('CHARSET','COLLATE')||p.isSeq('CHARACTER','SET')){if(p.acc('CHARACTER'))p.i++;else p.i++;p.i++}retS=p.textFrom(a)}
    const ch={det:false,access:'CONTAINS SQL',security:'DEFINER',comment:''};
    for(;;){if(p.acc('DETERMINISTIC')){ch.det=true;continue}if(p.accSeq('NOT','DETERMINISTIC')){ch.det=false;continue}if(p.accSeq('CONTAINS','SQL')){ch.access='CONTAINS SQL';continue}if(p.accSeq('NO','SQL')){ch.access='NO SQL';continue}
      if(p.accSeq('READS','SQL','DATA')){ch.access='READS SQL DATA';continue}if(p.accSeq('MODIFIES','SQL','DATA')){ch.access='MODIFIES SQL DATA';continue}if(p.accSeq('SQL','SECURITY')){ch.security=p.exp('DEFINER','INVOKER').v.toUpperCase();continue}
      if(p.acc('COMMENT')){ch.comment=p.str();continue}if(p.accSeq('LANGUAGE','SQL'))continue;break}
    if(p.end())p.err();const body=p.rest().trim();
    const trust=['1','ON','TRUE'].includes(String(S.svars.log_bin_trust_function_creators||'').toUpperCase());
    if(kind==='FUNCTION'&&!ch.det&&ch.access!=='NO SQL'&&ch.access!=='READS SQL DATA'&&!trust)throw E(1418,'This function has none of DETERMINISTIC, NO SQL, or READS SQL DATA in its declaration and binary logging is enabled (you *might* want to use the less safe log_bin_trust_function_creators variable)','HY000');
    const ast=parseBody(body);checkRoutine(kind,name,ast);
    if(o.models[kk][name]){if(ine)return {type:'ok',msg:`0 row(s) affected, 1 warning(s): 1304 ${kind} ${name} already exists`,warn:true};if(!orReplace)throw E(1304,`${kind} ${name} already exists`,'42000')}
    implicitCommit();const now=fmtDT(new Date());
    const r={kind,name,db:S.cur,params:params.map(({mode,name,ty,tys})=>({mode,name,ty,tys})),ret,retS,body,ch,created:(o.models[kk][name]||{}).created||now,modified:now,definer:`${S.user.user}@${S.user.host}`};
    saveMeta(o,kk,name,r);if(kind==='FUNCTION')regRoutines(o);return {type:'ok',msg:'0 row(s) affected'}}
  function dropRoutine(p,kind){const ie=p.accSeq('IF','EXISTS');const q=p.qname();const db=q.db||S.cur;if(!db)throw E(1046,'No database selected','3D000');const o=srv.dbs[db];const n=lc(q.n);const kk=kind==='PROCEDURE'?'pr':'fn';
    if(!o||!o.models[kk][n]){if(ie)return {type:'ok',msg:`0 row(s) affected, 1 warning(s): 1305 ${kind} ${db}.${n} does not exist`,warn:true};throw E(1305,`${kind} ${db}.${n} does not exist`,'42000')}
    if(!isRoot()&&has('ALTER ROUTINE',db,null)!==true)throw E(1370,`alter routine command denied to user ${uname()} for routine '${db}.${n}'`,'42000');
    implicitCommit();saveMeta(o,kk,n,null);if(kind==='FUNCTION'){try{o.D.create_function(n,()=>{throw `§1305§42000§FUNCTION ${db}.${n} does not exist`})}catch{}}return {type:'ok',msg:'0 row(s) affected'}}
  function routineSQL(r){const ps=r.params.map(pa=>pa.tys).join(', ');
    const ch=[];if(r.kind==='FUNCTION'&&r.ch.det)ch.push('    DETERMINISTIC');if(r.ch.access!=='CONTAINS SQL')ch.push('    '+r.ch.access);if(r.ch.security!=='DEFINER')ch.push('    SQL SECURITY '+r.ch.security);if(r.ch.comment)ch.push(`    COMMENT '${r.ch.comment.replace(/'/g,"''")}'`);
    const [u,h]=r.definer.split('@');return `CREATE DEFINER=\`${u}\`@\`${h}\` ${r.kind} \`${r.name}\`(${ps})${r.kind==='FUNCTION'?' RETURNS '+r.retS.toLowerCase():''}\n${ch.length?ch.join('\n')+'\n':''}${r.body}`}
  S.routineSQL=routineSQL;
  function exec1(sql,opt={}){
    if(!srv.cfg.running)throw E(2013,'Lost connection to MySQL server during query');
    srv.q=(srv.q||0)+1;
    const p=new P(sql);const k=p.U();
    if(S.user.opts&&S.user.opts.expired&&!(k==='ALTER'&&p.U(1)==='USER')&&!(k==='SET'&&p.U(1)==='PASSWORD'))throw E(1820,'You must reset your password using ALTER USER statement before executing this statement.');
    if(k==='('||k==='SELECT'||k==='WITH'||k==='TABLE'||k==='VALUES'){
      if(k==='TABLE'){p.i++;const t=p.name();return query(`SELECT * FROM ${bt(t)}`,opt.limit)}
      return query(sql,opt.limit)}
    if(k==='USE'){p.i++;const n=lc(p.name());if(!srv.dbs[n]&&!SYSDB.includes(n))throw E(1049,`Unknown database '${n}'`,'42000');if(!SYSDB.includes(n)&&!anyPriv(n))throw E(1044,`Access denied for user ${uname()} to database '${n}'`);implicitCommit();S.cur=n;return {type:'ok',msg:'0 row(s) affected'}}
    if(k==='SHOW'){p.i++;return show(p,sql)}
    if(k==='DESCRIBE'||k==='DESC'||k==='EXPLAIN'){p.i++;if(p.is('SELECT','UPDATE','DELETE','INSERT','FORMAT','ANALYZE'))throw E(1105,'Simulador: EXPLAIN de consultas no está disponible.');const t=p.qname();checkRead('SELECT * FROM '+t.n);const r=describe(t.n);if(!p.end()){const c=p.name();r.rows=r.rows.filter(x=>lc(x[0])===lc(c))}return r}
    if(k==='START'||k==='BEGIN'){if(k==='START'){p.i++;p.exp('TRANSACTION')}else{p.i++;p.acc('WORK')}implicitCommit();if(S.cur&&srv.dbs[S.cur]){D().exec('BEGIN');S.inTx=true}else S.inTx=false;return {type:'ok',msg:'0 row(s) affected'}}
    if(k==='COMMIT'){if(S.inTx){D().exec('COMMIT');S.inTx=false;if(srv.dbs[S.cur])srv.dbs[S.cur].dirty=true}return {type:'ok',msg:'0 row(s) affected'}}
    if(k==='ROLLBACK'){p.i++;p.acc('WORK');if(p.acc('TO')){p.acc('SAVEPOINT');const n=p.name();try{D().exec(`ROLLBACK TO ${qi(n)}`)}catch{throw E(1305,`SAVEPOINT ${n} does not exist`,'42000')}return {type:'ok',msg:'0 row(s) affected'}}
      if(S.inTx){D().exec('ROLLBACK');S.inTx=false;const o=srv.dbs[S.cur];if(o){o.models={t:{},v:{},tr:{},pr:{},fn:{}};for(const [kk,v] of (o.D.exec('SELECT k,v FROM _wb_meta')[0]||{values:[]}).values){const i=kk.indexOf(':');if(o.models[kk.slice(0,i)])o.models[kk.slice(0,i)][kk.slice(i+1)]=JSON.parse(v)}}}return {type:'ok',msg:'0 row(s) affected'}}
    if(k==='SAVEPOINT'){p.i++;const n=p.name();if(!S.inTx){if(S.cur&&srv.dbs[S.cur]){D().exec('BEGIN');S.inTx=true}}D().exec(`SAVEPOINT ${qi(n)}`);return {type:'ok',msg:'0 row(s) affected'}}
    if(k==='RELEASE'){p.i++;p.exp('SAVEPOINT');const n=p.name();try{D().exec(`RELEASE ${qi(n)}`)}catch{throw E(1305,`SAVEPOINT ${n} does not exist`,'42000')}return {type:'ok',msg:'0 row(s) affected'}}
    if(k==='LOCK'||k==='UNLOCK'){return {type:'ok',msg:'0 row(s) affected'}}
    if(k==='FLUSH'){p.i++;if(p.accSeq('BINARY','LOGS')||p.accSeq('LOGS')){const n=srv.binlogs.length+1;srv.binlogs.push({n:'binlog.'+String(n).padStart(6,'0'),s:157});srv.binlogs[n-2].s+=Math.round(Math.random()*4000+500)}return {type:'ok',msg:'0 row(s) affected'}}
    if(k==='SET'){p.i++;return doSet(p,sql)}
    if(k==='CREATE')return doCreate(p,sql);
    if(k==='DROP')return doDrop(p,sql);
    if(k==='ALTER')return doAlter(p,sql);
    if(k==='TRUNCATE'){p.i++;p.acc('TABLE');const t=p.qname();const o=DB();const tm=tbl(t.n);need('DROP',tm.name);implicitCommit();const refs=referencedBy(o,tm.name);
      if(refs.length&&!S.fkOff)throw E(1701,`Cannot truncate a table referenced in a foreign key constraint (${bt(S.cur)}.${bt(refs[0].t)}, CONSTRAINT ${bt(refs[0].f.name)})`,'42000');
      o.D.exec(`DELETE FROM ${qi(tm.name)}`);try{o.D.exec(`DELETE FROM sqlite_sequence WHERE name=${q1(tm.name)}`)}catch{}o.dirty=true;return {type:'ok',msg:'0 row(s) affected'}}
    if(k==='RENAME'){p.i++;if(p.acc('USER')){needGlobal('CREATE USER');do{const a=userKey(p);p.exp('TO');const b=userKey(p);if(!srv.users[a]||srv.users[b])throw E(1396,`Operation RENAME USER failed for '${a.split('@')[0]}'@'${a.split('@')[1]}'`);const x=srv.users[a];delete srv.users[a];x.user=b.split('@')[0];x.host=b.split('@')[1];srv.users[b]=x}while(p.acc(','));return ok(0)}
      p.exp('TABLE');do{const a=p.qname();p.exp('TO');const b=p.qname();renameTable(a.n,b.n)}while(p.acc(','));return {type:'ok',msg:'0 row(s) affected'}}
    if(k==='INSERT'||k==='REPLACE')return doInsert(sql,k);
    if(k==='UPDATE'||k==='DELETE')return doUpdDel(p,sql,k);
    if(k==='GRANT'){p.i++;return doGrant(p,false)}
    if(k==='REVOKE'){p.i++;return doGrant(p,true)}
    if(k==='CALL')return topCall(p,opt);
    if(k==='ANALYZE'||k==='OPTIMIZE'||k==='CHECK'||k==='REPAIR'){p.i++;p.acc('TABLE');const t=p.name();tbl(t);return rowsRes(['Table','Op','Msg_type','Msg_text'],[[`${S.cur}.${lc(t)}`,lc(k),'status','OK']])}
    if(k==='HELP')return rowsRes(['name','is_it_category'],[['Contents','Y']]);
    p.err()}
  function doSet(p,sql){
    if(p.acc('PASSWORD')){let u=S.ukey;if(p.acc('FOR')){u=userKey(p);if(u!==S.ukey)needGlobal('CREATE USER')}p.exp('=');const pw=p.str();const x=srv.users[u];if(!x)throw E(1133,"Can't find any matching row in the user table");x.pass=pw;x.opts.expired=false;return ok(0)}
    if(p.accSeq('DEFAULT','ROLE')){let roles=[];if(p.acc('NONE'))roles=[];else if(p.acc('ALL'))roles='ALL';else roles=p.list(()=>userKey(p));p.exp('TO');const users=p.list(()=>userKey(p));
      for(const u of users){const x=srv.users[u];if(!x)throw E(3523,`Unknown authorization ID \`${u.split('@')[0]}\`@\`${u.split('@')[1]}\``);const rr=roles==='ALL'?[...x.roles]:roles;for(const r of rr)if(!x.roles.includes(r))throw E(3530,`\`${r.split('@')[0]}\`@\`${r.split('@')[1]}\` is not granted to \`${x.user}\`@\`${x.host}\``);x.defroles=rr}
      return ok(0)}
    if(p.acc('ROLE')){if(p.acc('DEFAULT'))S.roles=[...S.user.defroles];else if(p.acc('NONE'))S.roles=[];else if(p.acc('ALL'))S.roles=[...S.user.roles];else{const rr=p.list(()=>userKey(p));for(const r of rr)if(!S.user.roles.includes(r))throw E(3530,`\`${r.split('@')[0]}\`@\`${r.split('@')[1]}\` is not granted to \`${S.user.user}\`@\`${S.user.host}\``);S.roles=rr}return ok(0)}
    if(p.acc('NAMES')||p.accSeq('CHARACTER','SET')||p.acc('CHARSET')){return ok(0)}
    let scope=null;if(p.acc('SESSION','GLOBAL','LOCAL','PERSIST'))scope=1;
    if(p.accSeq('TRANSACTION','ISOLATION','LEVEL')){const L=[];while(!p.end()&&!p.is(','))L.push(p.t.v.toUpperCase()),p.i++;S.iso=L.join('-');if(!/^(READ-UNCOMMITTED|READ-COMMITTED|REPEATABLE-READ|SERIALIZABLE)$/.test(S.iso))p.err();return ok(0)}
    if(p.acc('TRANSACTION')){p.acc('READ');p.acc('ONLY','WRITE');return ok(0)}
    const items=splitTop(p.rest());
    for(const it of items){const q=new P(it);let name;const t=q.t;if(!t)q.err();
      if(t.t==='v'){q.i++;name='@'+lc(t.v.slice(1).replace(/`/g,''))}else if(t.t==='sv'){q.i++;name=lc(t.v.replace(/^@@(global\.|session\.|local\.)?/i,''))}else{q.acc('SESSION','GLOBAL','LOCAL');name=lc(q.name())}
      if(!q.acc('=',':='))q.err();const ex=q.rest();
      if(name[0]==='@'){const r=(()=>{try{const x=D().exec('SELECT '+tx(ex,S));return x.length?x[0].values[0][0]:null}catch(e){throw mapErr(e,{src:ex})}})();S.uvars[name.slice(1)]=r;continue}
      const v=ex.trim().replace(/^'|'$/g,'').toUpperCase();const on=v==='1'||v==='ON'||v==='TRUE';
      if(name==='autocommit'){if(on&&S.inTx){D().exec('COMMIT');S.inTx=false}S.autocommit=on;continue}
      if(name==='sql_safe_updates'){S.safe=on;continue}
      if(name==='foreign_key_checks'){S.fkOff=!on;implicitCommit();for(const o of Object.values(srv.dbs))o.D.exec(`PRAGMA foreign_keys=${on?'ON':'OFF'}`);continue}
      if(name==='transaction_isolation'||name==='tx_isolation'){S.iso=v.replace(/\s+/g,'-');continue}
      S.svars[name]=ex.trim().replace(/^'|'$/g,'')}
    return ok(0)}
  function doCreate(p,sql){p.i++;
    let orReplace=false;if(p.accSeq('OR','REPLACE'))orReplace=true;
    while(p.is('ALGORITHM','DEFINER','SQL')){if(p.acc('ALGORITHM')){p.exp('=');p.name()}else if(p.acc('DEFINER')){p.exp('=');userKey(p)}else{p.i++;p.exp('SECURITY');p.name()}}
    if(p.acc('DATABASE','SCHEMA')){let ine=p.accSeq('IF','NOT','EXISTS');const n=dbName(p.name());needDb('CREATE',n);if(srv.dbs[n]||SYSDB.includes(n)){if(ine)return {type:'ok',msg:'1 row(s) affected, 1 warning(s): 1007 Can\'t create database \''+n+'\'; database exists',n:1,warn:true};throw E(1007,`Can't create database '${n}'; database exists`)}
      implicitCommit();const o=srv.openDb(n);regFns(o.D,S);o.S=S;o.dirty=true;return ok(1)}
    if(p.acc('TEMPORARY'))throw E(1105,'Simulador: las tablas temporales no están disponibles.');
    if(p.acc('TABLE')){const ine=p.accSeq('IF','NOT','EXISTS');const t=p.qname();if(t.db&&t.db!==S.cur){if(!srv.dbs[t.db])throw E(1049,`Unknown database '${t.db}'`);throw E(1105,`Simulador: crea las tablas dentro de la base en uso. Ejecuta USE ${t.db}; primero.`)}
      const o=DB();const name=lc(t.n);need('CREATE',name);
      if(o.models.t[name]||o.models.v[name]){if(ine)return {type:'ok',msg:`0 row(s) affected, 1 warning(s): 1050 Table '${name}' already exists`,n:0,warn:true};throw E(1050,`Table '${name}' already exists`,'42S01')}
      if(p.acc('LIKE')){const src=tbl(p.name());const tm=JSON.parse(JSON.stringify(src));tm.name=name;tm.fks=[];implicitCommit();o.D.exec(tableSQL(tm,S));saveMeta(o,'t',name,tm);return ok(0)}
      if(p.U()!=='('||p.is('(')&&/^\(\s*SELECT/i.test(p.rest())){p.acc('AS');const sel=p.rest();const r=query(sel);const tm={name,cols:r.cols.map(c=>({name:c,b:'VARCHAR',args:[255],uns:false,nn:false,def:undefined})),pk:null,uniq:[],fks:[],checks:[],idx:[]};implicitCommit();o.D.exec(tableSQL(tm,S));for(const row of r.rows)o.D.run(`INSERT INTO ${qi(name)} VALUES (${row.map(()=>'?').join(',')})`,row);saveMeta(o,'t',name,tm);return ok(r.rows.length,`Records: ${r.rows.length}  Duplicates: 0  Warnings: 0`)}
      const g=p.group();const tm={name,cols:[],pk:null,uniq:[],fks:[],checks:[],idx:[]};
      for(const part of splitTop(g.text)){const q=new P(part);parseTableElem(q,tm);if(!q.end())q.err()}
      while(!p.end()){if(p.acc('ENGINE','CHARSET','COLLATE','COMMENT','AUTO_INCREMENT','ROW_FORMAT')){p.acc('=');p.i++;continue}if(p.acc('DEFAULT'))continue;if(p.accSeq('CHARACTER','SET')){p.acc('=');p.i++;continue}if(p.acc(','))continue;p.err()}
      normModel(tm);validateFks(o,tm);implicitCommit();
      try{o.D.exec(tableSQL(tm,S));for(const ix of tm.idx)o.D.exec(`CREATE INDEX ${qi(tm.name+'__'+ix.name)} ON ${qi(tm.name)} (${ix.cols.map(qi).join(',')})`)}catch(e){try{o.D.exec(`DROP TABLE IF EXISTS ${qi(name)}`)}catch{}throw mapErr(e,{src:sql})}
      saveMeta(o,'t',name,tm);return {type:'ok',msg:'0 row(s) affected'}}
    if(p.acc('VIEW')){const t=p.qname();const name=lc(t.n);const o=DB();need('CREATE VIEW',name);let vc=null;if(p.U()==='(')vc=p.cols();p.exp('AS');let sel=p.rest().trim();let check=false;
      const mm=/\s+WITH\s+(CASCADED\s+|LOCAL\s+)?CHECK\s+OPTION\s*$/i.exec(sel);if(mm){check=true;sel=sel.slice(0,mm.index)}
      if(o.models.t[name])throw E(1050,`Table '${name}' already exists`,'42S01');
      if(o.models.v[name]&&!orReplace)throw E(1050,`Table '${name}' already exists`,'42S01');
      checkRead(sel);implicitCommit();const x=tx(aliasSelect(sel),S);
      try{o.D.exec('SAVEPOINT wbv');if(o.models.v[name])o.D.exec(`DROP VIEW ${qi(name)}`);o.D.exec(`CREATE VIEW ${qi(name)}${vc?' ('+vc.map(qi).join(',')+')':''} AS ${x}`);o.D.prepare(`SELECT * FROM ${qi(name)} LIMIT 0`).free();
        const trg=vc?[]:viewTriggers(o,name,sel,check);for(const s of trg)o.D.exec(s);o.D.exec('RELEASE wbv');saveMeta(o,'v',name,{sel,check,trg,cols:vc})}
      catch(e){try{o.D.exec('ROLLBACK TO wbv');o.D.exec('RELEASE wbv')}catch{}throw mapErr(e,{src:sel})}
      return {type:'ok',msg:'0 row(s) affected'}}
    if(p.acc('TRIGGER')){p.accSeq('IF','NOT','EXISTS');const name=lc(p.name());const timing=p.exp('BEFORE','AFTER').v.toUpperCase();const event=p.exp('INSERT','UPDATE','DELETE').v.toUpperCase();p.exp('ON');const t=p.qname();const tm=tbl(t.n);p.exp('FOR');p.exp('EACH');p.exp('ROW');
      if(p.acc('FOLLOWS','PRECEDES'))p.name();const o=DB();need('TRIGGER',tm.name);
      if(o.models.tr[name])throw E(1359,'Trigger already exists');
      let body=p.rest().trim();if(/^BEGIN\b/i.test(body)){if(!/\bEND\s*$/i.test(body))throw E(1064,`You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near '' at line ${sql.split('\n').length}`);body=body.replace(/^BEGIN\b/i,'').replace(/\bEND\s*$/i,'')}
      const sqls=compileTrigger(name,timing,event,tm.name,body,tm);implicitCommit();
      try{o.D.exec('SAVEPOINT wbt');for(const s of sqls)o.D.exec(s);o.D.exec('RELEASE wbt')}catch(e){try{o.D.exec('ROLLBACK TO wbt');o.D.exec('RELEASE wbt')}catch{}throw mapErr(e,{src:sql})}
      saveMeta(o,'tr',name,{table:tm.name,timing,event,body:/^\s*BEGIN/i.test(p.rest())?p.rest().trim():body.trim(),src:sql,sqls,at:fmtDT(new Date())+'.00'});return {type:'ok',msg:'0 row(s) affected'}}
    if(p.acc('UNIQUE','INDEX','FULLTEXT','SPATIAL')){const uq=p.T[p.i-1].v.toUpperCase()==='UNIQUE';p.acc('INDEX');const n=p.name();p.exp('ON');const t=p.qname();const tm=JSON.parse(JSON.stringify(tbl(t.n)));need('INDEX',tm.name);const cols=p.cols();
      if([...tm.uniq,...tm.idx].some(x=>lc(x.name)===lc(n)))throw E(1061,`Duplicate key name '${n}'`);const ccols=cols.map(c=>{const x=tm.cols.find(y=>lc(y.name)===lc(c));if(!x)throw E(1072,`Key column '${c}' doesn't exist in table`);return x.name});
      if(uq)tm.uniq.push({name:n,cols:ccols});else tm.idx.push({name:n,cols:ccols});implicitCommit();const map={};tm.cols.forEach(c=>map[c.name]=c.name);rebuild(DB(),tm.name,tm,map);return {type:'ok',msg:'0 row(s) affected Records: 0  Duplicates: 0  Warnings: 0'}}
    if(p.acc('USER')){needGlobal('CREATE USER');const ine=p.accSeq('IF','NOT','EXISTS');const L=[];do{const u=userKey(p);const x={user:u.split('@')[0],host:u.split('@').slice(1).join('@'),pass:'',grants:{},roles:[],defroles:[],opts:{}};
        if(p.acc('IDENTIFIED')){if(p.acc('WITH'))p.name();if(p.acc('BY'))x.pass=p.str();else if(p.acc('AS'))p.str()}L.push([u,x])}while(p.acc(','));
      const tmp={opts:{},defroles:[]};userOpts(p,tmp);
      for(const [u,x] of L){if(srv.users[u]){if(ine)continue;throw E(1396,`Operation CREATE USER failed for '${x.user}'@'${x.host}'`)}Object.assign(x.opts,tmp.opts);if(tmp.defroles.length)x.defroles=tmp.defroles;srv.users[u]=x}
      return {type:'ok',msg:'0 row(s) affected'}}
    if(p.acc('ROLE')){needGlobal('CREATE USER');const ine=p.accSeq('IF','NOT','EXISTS');const rs=p.list(()=>userKey(p));for(const r of rs){if(srv.users[r]){if(ine)continue;throw E(1396,`Operation CREATE ROLE failed for '${r.split('@')[0]}'@'${r.split('@')[1]}'`)}srv.users[r]={user:r.split('@')[0],host:r.split('@')[1],pass:null,grants:{},roles:[],defroles:[],opts:{locked:true},isRole:true}}return {type:'ok',msg:'0 row(s) affected'}}
    if(p.acc('PROCEDURE','FUNCTION')){if(orReplace)p.err();return createRoutine(p,sql,p.T[p.i-1].v.toUpperCase(),false)}
    if(p.acc('EVENT'))throw E(1105,'Simulador: los eventos programados no están disponibles.');
    p.err()}
  function doDrop(p,sql){p.i++;
    if(p.acc('DATABASE','SCHEMA')){const ie=p.accSeq('IF','EXISTS');const n=lc(p.name());needDb('DROP',n);if(SYSDB.includes(n))throw E(3552,`Access to system schema '${n}' is rejected.`);if(!srv.dbs[n]){if(ie)return {type:'ok',msg:`0 row(s) affected, 1 warning(s): 1008 Can't drop database '${n}'; database doesn't exist`,warn:true};throw E(1008,`Can't drop database '${n}'; database doesn't exist`)}
      const cnt=Object.keys(srv.dbs[n].models.t).length;if(S.cur===n)implicitCommit();try{srv.dbs[n].D.close()}catch{}delete srv.dbs[n];srv.dropped=(srv.dropped||[]).concat(n);if(S.cur===n)S.cur=null;return ok(cnt)}
    if(p.acc('TEMPORARY'));
    if(p.acc('TABLE','TABLES')){const ie=p.accSeq('IF','EXISTS');const names=p.list(()=>lc(p.qname().n));p.acc('RESTRICT','CASCADE');const o=DB();
      const missing=names.filter(n=>!o.models.t[n]);if(missing.length&&!ie)throw E(1051,`Unknown table '${missing.map(n=>S.cur+'.'+n).join(',')}'`,'42S02');
      for(const n of names)if(o.models.t[n])need('DROP',n);
      if(!S.fkOff)for(const n of names){if(!o.models.t[n])continue;const r=referencedBy(o,n,names);if(r.length)throw E(3730,`Cannot drop table '${n}' referenced by a foreign key constraint '${r[0].f.name}' on table '${r[0].t}'.`)}
      implicitCommit();o.D.exec('PRAGMA foreign_keys=OFF');
      try{for(const n of names){if(!o.models.t[n])continue;o.D.exec(`DROP TABLE ${qi(n)}`);saveMeta(o,'t',n,null);for(const [tn,tr] of Object.entries(o.models.tr))if(tr.table===n)saveMeta(o,'tr',tn,null)}}finally{if(!S.fkOff)o.D.exec('PRAGMA foreign_keys=ON')}
      return {type:'ok',msg:missing.length?`0 row(s) affected, ${missing.length} warning(s): 1051 Unknown table '${S.cur}.${missing[0]}'`:'0 row(s) affected',warn:missing.length>0}}
    if(p.acc('VIEW')){const ie=p.accSeq('IF','EXISTS');const names=p.list(()=>lc(p.qname().n));const o=DB();const miss=names.filter(n=>!o.models.v[n]);if(miss.length&&!ie)throw E(1051,`Unknown table '${S.cur}.${miss[0]}'`,'42S02');
      implicitCommit();for(const n of names)if(o.models.v[n]){o.D.exec(`DROP VIEW ${qi(n)}`);saveMeta(o,'v',n,null)}return {type:'ok',msg:miss.length?`0 row(s) affected, 1 warning(s): 1051 Unknown table '${S.cur}.${miss[0]}'`:'0 row(s) affected',warn:miss.length>0}}
    if(p.acc('TRIGGER')){const ie=p.accSeq('IF','EXISTS');const n=lc(p.qname().n);const o=DB();const tr=o.models.tr[n];if(!tr){if(ie)return {type:'ok',msg:'0 row(s) affected, 1 warning(s): 1360 Trigger does not exist',warn:true};throw E(1360,'Trigger does not exist')}
      implicitCommit();o.D.exec(`DROP TRIGGER IF EXISTS ${qi('_wbtr_'+n+'_b')};DROP TRIGGER IF EXISTS ${qi('_wbtr_'+n+'_a')};`);saveMeta(o,'tr',n,null);return {type:'ok',msg:'0 row(s) affected'}}
    if(p.acc('INDEX')){const n=p.name();p.exp('ON');const t=p.qname();return doAlter(new P(`ALTER TABLE ${bt(t.n)} DROP INDEX ${bt(n)}`),sql,true)}
    if(p.acc('USER','ROLE')){const isRole=p.T[p.i-1].v.toUpperCase()==='ROLE';needGlobal('CREATE USER');const ie=p.accSeq('IF','EXISTS');const L=p.list(()=>userKey(p));
      for(const u of L){if(!srv.users[u]||(!!srv.users[u].isRole!==isRole&&!isRole)){if(ie)continue;throw E(1396,`Operation DROP ${isRole?'ROLE':'USER'} failed for '${u.split('@')[0]}'@'${u.split('@')[1]}'`)}if(srv.users[u].sys)throw E(1396,`Operation DROP USER failed for '${u.split('@')[0]}'@'${u.split('@')[1]}'`);delete srv.users[u];for(const x of Object.values(srv.users)){x.roles=x.roles.filter(r=>r!==u);x.defroles=x.defroles.filter(r=>r!==u)}}
      return {type:'ok',msg:'0 row(s) affected'}}
    if(p.acc('PROCEDURE','FUNCTION'))return dropRoutine(p,p.T[p.i-1].v.toUpperCase());
    if(p.acc('EVENT')){const ie=p.accSeq('IF','EXISTS');const n=p.name();if(ie)return {type:'ok',msg:'0 row(s) affected, 1 warning(s)',warn:true};throw E(1539,`Unknown event '${n}'`)}
    p.err()}
  function renameTable(a,b){const o=DB();a=lc(a);b=lc(b);const tm=tbl(a);if(o.models.t[b]||o.models.v[b])throw E(1050,`Table '${b}' already exists`,'42S01');need('ALTER',a);implicitCommit();
    o.D.exec(`ALTER TABLE ${qi(a)} RENAME TO ${qi(b)}`);tm.name=b;saveMeta(o,'t',a,null);saveMeta(o,'t',b,tm);
    for(const t of Object.values(o.models.t))if(t.fks.some(f=>f.rt===a)){t.fks.forEach(f=>{if(f.rt===a)f.rt=b});saveMeta(o,'t',t.name,t)}
    for(const [n,tr] of Object.entries(o.models.tr))if(tr.table===a){tr.table=b;saveMeta(o,'tr',n,tr)}}
  function doAlter(p,sql,fromDropIndex){p.i++;
    if(p.acc('USER')){const ie=p.accSeq('IF','EXISTS');const L=[];do{const u=userKey(p);if(u!==S.ukey)needGlobal('CREATE USER');L.push(u);if(p.acc('IDENTIFIED')){if(p.acc('WITH'))p.name();if(p.acc('BY')){const pw=p.str();const x=srv.users[u];if(x){x.pass=pw;x.opts.expired=false}}}}while(p.acc(','));
      for(const u of L){const x=srv.users[u];if(!x){if(ie)continue;throw E(1396,`Operation ALTER USER failed for '${u.split('@')[0]}'@'${u.split('@')[1]}'`)}userOpts(p,x)}
      return {type:'ok',msg:'0 row(s) affected'}}
    if(p.acc('DATABASE','SCHEMA')){return ok(1)}
    if(p.acc('VIEW')){return doCreate(new P('CREATE OR REPLACE VIEW '+p.rest()),sql)}
    p.exp('TABLE');const t=p.qname();const o=DB();const old=tbl(t.n);need('ALTER',old.name);
    const tm=JSON.parse(JSON.stringify(old));const colMap={};tm.cols.forEach(c=>colMap[c.name]=c.name);
    const ops=splitTop(p.rest());if(!ops.length)p.err();let renameTo=null;let addFk=false,addCk=false;
    const findCol=n=>{const c=tm.cols.find(x=>lc(x.name)===lc(n));return c};
    const place=(q,c)=>{if(q.acc('FIRST')){tm.cols.splice(tm.cols.indexOf(c),1);tm.cols.unshift(c)}else if(q.acc('AFTER')){const a=q.name();const ac=findCol(a);if(!ac)throw E(1054,`Unknown column '${a}' in '${old.name}'`,'42S22');tm.cols.splice(tm.cols.indexOf(c),1);tm.cols.splice(tm.cols.indexOf(ac)+1,0,c)}};
    const renameRefs=(a,b)=>{const r=x=>lc(x)===lc(a)?b:x;if(tm.pk)tm.pk=tm.pk.map(r);tm.uniq.forEach(u=>u.cols=u.cols.map(r));tm.idx.forEach(u=>u.cols=u.cols.map(r));tm.fks.forEach(f=>f.cols=f.cols.map(r));
      tm.checks.forEach(c=>c.expr=lex(c.expr).map(t=>(t.t==='w'||t.t==='id')&&lc(t.t==='id'?t.s:t.v)===lc(a)?bt(b):t.v).join(''));
      for(const ot of Object.values(o.models.t))for(const f of ot.fks)if(f.rt===old.name&&f.rc.some(x=>lc(x)===lc(a))){f.rc=f.rc.map(r);ot._chg=true}};
    const dropColCheck=n=>{const fk=tm.fks.find(f=>f.cols.some(c=>lc(c)===lc(n)));if(fk)throw E(1828,`Cannot drop column '${n}': needed in a foreign key constraint '${fk.name}'`);
      for(const ot of Object.values(o.models.t)){if(ot.name===tm.name)continue;const f=ot.fks.find(f=>f.rt===tm.name&&f.rc.some(c=>lc(c)===lc(n)));if(f)throw E(1829,`Cannot drop column '${n}': needed in a foreign key constraint '${f.name}' of table '${ot.name}'`)}};
    for(const op of ops){const q=new P(op);
      if(q.acc('ADD')){
        if(q.is('CONSTRAINT','PRIMARY','UNIQUE','FOREIGN','CHECK','INDEX','KEY','FULLTEXT','SPATIAL')){const before={fk:tm.fks.length,ck:tm.checks.length,uq:tm.uniq.length,ix:tm.idx.length};parseTableElem(q,tm);if(!q.end())q.err();
          if(tm.fks.length>before.fk)addFk=true;if(tm.checks.length>before.ck)addCk=true;
          // nombres automáticos
          const nm=normModel;let k=0;tm.fks.forEach(f=>{f.cols=f.cols.map(c=>{const x=findCol(c);if(!x)throw E(1072,`Key column '${c}' doesn't exist in table`);return x.name});if(!f.name){let n2;do{k++;n2=`${tm.name}_ibfk_${k}`}while(tm.fks.some(x=>x.name===n2));f.name=n2}});
          let ch=0;tm.checks.forEach(c=>{if(!c.name){let n2;do{ch++;n2=`${tm.name}_chk_${ch}`}while(tm.checks.some(x=>x.name===n2));c.name=n2}});
          tm.uniq.forEach(u=>{u.cols=u.cols.map(c=>{const x=findCol(c);if(!x)throw E(1072,`Key column '${c}' doesn't exist in table`);return x.name});if(!u.name){let b=u.cols[0],n2=b,kk=2;while(tm.uniq.some(x=>x!==u&&x.name===n2)||tm.idx.some(x=>x.name===n2))n2=b+'_'+kk++;u.name=n2}});
          tm.idx.forEach(u=>{u.cols=u.cols.map(c=>{const x=findCol(c);if(!x)throw E(1072,`Key column '${c}' doesn't exist in table`);return x.name});if(!u.name){let b=u.cols[0],n2=b,kk=2;while(tm.idx.some(x=>x!==u&&x.name===n2)||tm.uniq.some(x=>x.name===n2))n2=b+'_'+kk++;u.name=n2}});
          if(tm.pk){tm.pk=tm.pk.map(c=>{const x=findCol(c);if(!x)throw E(1072,`Key column '${c}' doesn't exist in table`);x.nn=true;return x.name})}
          continue}
        q.acc('COLUMN');const tmp={checks:[]};const c=parseColumn(q,tmp);if(findCol(c.name))throw E(1060,`Duplicate column name '${c.name}'`);
        if(c.nn&&c.def===undefined&&!c.ai&&!c.gen){const n=o.D.exec(`SELECT count(*) FROM ${qi(old.name)}`)[0].values[0][0];if(n>0){c.def=isInt(c)||c.b==='DECIMAL'?'0':/DATE|TIME/.test(c.b)?"'0000-00-00'":"''";c._tmpdef=true}}
        tm.cols.push(c);place(q,c);if(c.pk){if(tm.pk)throw E(1068,'Multiple primary key defined');tm.pk=[c.name];c.pk=false;c.nn=true}if(c.uq){tm.uniq.push({name:c.name,cols:[c.name]});c.uq=false}
        tmp.checks.forEach(ck=>{let ch=tm.checks.length;let n2;do{ch++;n2=`${tm.name}_chk_${ch}`}while(tm.checks.some(x=>x.name===n2));ck.name=n2;tm.checks.push(ck);addCk=true});
        if(!q.end())q.err();continue}
      if(q.acc('DROP')){
        if(q.accSeq('PRIMARY','KEY')){if(!tm.pk)throw E(1091,"Can't DROP 'PRIMARY'; check that column/key exists");for(const ot of Object.values(o.models.t))if(ot.name!==tm.name&&ot.fks.some(f=>f.rt===tm.name&&f.rc.every(c=>tm.pk.includes(c))))throw E(1553,`Cannot drop index 'PRIMARY': needed in a foreign key constraint`);if(tm.cols.some(c=>c.ai))throw E(1075,'Incorrect table definition; there can be only one auto column and it must be defined as a key');tm.pk=null;continue}
        if(q.accSeq('FOREIGN','KEY')){const n=q.name();const i=tm.fks.findIndex(f=>lc(f.name)===lc(n));if(i<0)throw E(1091,`Can't DROP '${n}'; check that column/key exists`);const f=tm.fks[i];tm.fks.splice(i,1);if(!tm.idx.some(x=>x.name===f.name)&&![tm.pk||[],...tm.uniq.map(u=>u.cols),...tm.idx.map(u=>u.cols)].some(k=>f.cols.every((c,j)=>k[j]===c)))tm.idx.push({name:f.name,cols:f.cols});continue}
        if(q.acc('INDEX','KEY')){const n=q.name();let i=tm.uniq.findIndex(u=>lc(u.name)===lc(n));if(i>=0){tm.uniq.splice(i,1);continue}i=tm.idx.findIndex(u=>lc(u.name)===lc(n));if(i>=0){const ix=tm.idx[i];if(tm.fks.some(f=>f.cols.every((c,j)=>ix.cols[j]===c)))throw E(1553,`Cannot drop index '${n}': needed in a foreign key constraint`);tm.idx.splice(i,1);continue}throw E(1091,`Can't DROP '${n}'; check that column/key exists`)}
        if(q.acc('CHECK','CONSTRAINT')){const n=q.name();let i=tm.checks.findIndex(c=>lc(c.name)===lc(n));if(i>=0){tm.checks.splice(i,1);continue}i=tm.fks.findIndex(f=>lc(f.name)===lc(n));if(i>=0){tm.fks.splice(i,1);continue}i=tm.uniq.findIndex(f=>lc(f.name)===lc(n));if(i>=0){tm.uniq.splice(i,1);continue}throw E(3940,`Constraint '${n}' does not exist.`)}
        q.acc('COLUMN');const n=q.name();const c=findCol(n);if(!c)throw E(1091,`Can't DROP '${n}'; check that column/key exists`);if(tm.cols.length===1)throw E(1090,"You can't delete all columns with ALTER TABLE; use DROP TABLE instead");dropColCheck(n);
        tm.cols.splice(tm.cols.indexOf(c),1);delete colMap[c.name];const rm=x=>lc(x)!==lc(n);if(tm.pk){tm.pk=tm.pk.filter(rm);if(!tm.pk.length)tm.pk=null}tm.uniq=tm.uniq.map(u=>({...u,cols:u.cols.filter(rm)})).filter(u=>u.cols.length);tm.idx=tm.idx.map(u=>({...u,cols:u.cols.filter(rm)})).filter(u=>u.cols.length);
        tm.checks=tm.checks.filter(ck=>!lex(ck.expr).some(t=>(t.t==='w'||t.t==='id')&&lc(t.t==='id'?t.s:t.v)===lc(n)));continue}
      if(q.acc('MODIFY')){q.acc('COLUMN');const tmp={checks:[]};const c=parseColumn(q,tmp);const oc=findCol(c.name);if(!oc)throw E(1054,`Unknown column '${c.name}' in '${old.name}'`,'42S22');
        c.name=oc.name;if(tm.pk&&tm.pk.includes(c.name))c.nn=true;if(c.pk){tm.pk=[c.name];c.pk=false;c.nn=true}if(c.uq){tm.uniq.push({name:c.name,cols:[c.name]});c.uq=false}
        tm.cols[tm.cols.indexOf(oc)]=c;place(q,c);tmp.checks.forEach(ck=>{let ch=tm.checks.length;let n2;do{ch++;n2=`${tm.name}_chk_${ch}`}while(tm.checks.some(x=>x.name===n2));ck.name=n2;tm.checks.push(ck)});
        for(const f of tm.fks)if(f.cols.includes(c.name)){const rt=f.rt===tm.name?tm:o.models.t[f.rt];if(rt){const rc=rt.cols.find(x=>x.name===f.rc[f.cols.indexOf(c.name)]);if(rc&&fam(rc)!==fam(c)&&!(fam(rc)==='str'&&fam(c)==='str'))throw E(3780,`Referencing column '${c.name}' and referenced column '${rc.name}' in foreign key constraint '${f.name}' are incompatible.`)}}
        for(const ot of Object.values(o.models.t))if(ot.name!==tm.name)for(const f of ot.fks)if(f.rt===tm.name&&f.rc.includes(c.name)){const cc=ot.cols.find(x=>x.name===f.cols[f.rc.indexOf(c.name)]);if(cc&&fam(cc)!==fam(c)&&!(fam(cc)==='str'&&fam(c)==='str'))throw E(3780,`Referencing column '${cc.name}' and referenced column '${c.name}' in foreign key constraint '${f.name}' are incompatible.`)}
        if(!q.end())q.err();continue}
      if(q.acc('CHANGE')){q.acc('COLUMN');const a=q.name();const oc=findCol(a);if(!oc)throw E(1054,`Unknown column '${a}' in '${old.name}'`,'42S22');const tmp={checks:[]};const c=parseColumn(q,tmp);
        if(lc(c.name)!==lc(oc.name)&&findCol(c.name))throw E(1060,`Duplicate column name '${c.name}'`);
        if(tm.pk&&tm.pk.includes(oc.name))c.nn=true;tm.cols[tm.cols.indexOf(oc)]=c;colMap[c.name]=colMap[oc.name];if(c.name!==oc.name)delete colMap[oc.name];renameRefs(oc.name,c.name);place(q,c);if(!q.end())q.err();continue}
      if(q.acc('RENAME')){if(q.acc('COLUMN')){const a=q.name();q.exp('TO');const b=q.name();const oc=findCol(a);if(!oc)throw E(1054,`Unknown column '${a}' in '${old.name}'`,'42S22');if(findCol(b))throw E(1060,`Duplicate column name '${b}'`);colMap[b]=colMap[oc.name];delete colMap[oc.name];oc.name=b;renameRefs(a,b);continue}
        if(q.acc('INDEX','KEY')){const a=q.name();q.exp('TO');const b=q.name();const u=[...tm.uniq,...tm.idx].find(x=>lc(x.name)===lc(a));if(!u)throw E(1176,`Key '${a}' doesn't exist in table '${old.name}'`);u.name=b;continue}
        q.acc('TO','AS');renameTo=lc(q.name());continue}
      if(q.acc('ALTER')){q.acc('COLUMN');const n=q.name();const c=findCol(n);if(!c)throw E(1054,`Unknown column '${n}' in '${old.name}'`,'42S22');if(q.accSeq('SET','DEFAULT')){c.def=parseDefault(q)}else if(q.accSeq('DROP','DEFAULT')){c.def=undefined}else q.err();continue}
      if(q.acc('ENGINE','CHARSET','COLLATE','COMMENT','AUTO_INCREMENT','ROW_FORMAT')){continue}
      if(q.acc('CONVERT','DEFAULT','CHARACTER','ALGORITHM','LOCK','FORCE'))continue;
      q.err()}
    implicitCommit();
    if(renameTo&&ops.length===1){renameTable(old.name,renameTo);return {type:'ok',msg:'0 row(s) affected'}}
    // validar el modelo nuevo
    const ai=tm.cols.filter(c=>c.ai);if(ai.length>1||(ai.length&&!(tm.pk&&tm.pk.length===1&&tm.pk[0]===ai[0].name)))throw E(1075,'Incorrect table definition; there can be only one auto column and it must be defined as a key');
    for(const f of tm.fks)if(f.del==='SET NULL'||f.upd==='SET NULL')for(const cn of f.cols){const c=tm.cols.find(x=>x.name===cn);if(c&&c.nn)throw E(1830,`Column '${c.name}' cannot be NOT NULL: needed in a foreign key constraint '${f.name}' SET NULL`)}
    if(addFk)validateFks(o,tm);
    const cnt=o.D.exec(`SELECT count(*) FROM ${qi(old.name)}`)[0].values[0][0];
    rebuild(o,old.name,tm,colMap);
    const tmpd=tm.cols.filter(c=>c._tmpdef);if(tmpd.length){tmpd.forEach(c=>{delete c._tmpdef;c.def=undefined});rebuild(o,tm.name,JSON.parse(JSON.stringify(tm)),Object.fromEntries(tm.cols.map(c=>[c.name,c.name])))}
    for(const ot of Object.values(o.models.t))if(ot._chg){delete ot._chg;saveMeta(o,'t',ot.name,ot)}
    if(renameTo)renameTable(tm.name,renameTo);
    return {type:'ok',msg:`${fromDropIndex?0:cnt} row(s) affected Records: ${fromDropIndex?0:cnt}  Duplicates: 0  Warnings: 0`}}
  function doInsert(sql,k){const info=insInfo(sql);const o=DB();const tm=o.models.t[info.table];const vw=o.models.v[info.table];
    if(!tm&&!vw)throw E(1146,`Table '${S.cur}.${info.table}' doesn't exist`,'42S02');
    need('INSERT',info.table,info.cols||['*'].filter(()=>false));if(info.cols&&tm)for(const c of info.cols)if(!tm.cols.some(x=>lc(x.name)===lc(c)))throw E(1054,`Unknown column '${c}' in 'field list'`,'42S22');
    if(/^\s*(SELECT|\()/i.test(info.rest)||/\bSELECT\b/i.test(info.rest.slice(0,40)))checkRead(info.rest);
    const cols=info.cols||(tm?tm.cols.map(c=>c.name):null);
    if(tm&&info.tuples.length)info.tuples.forEach((t,i)=>{if(t.length!==cols.length)throw E(1136,`Column count doesn't match value count at row ${i+1}`,'21S01')});
    if(tm&&cols)for(const c of tm.cols)if(c.gen&&cols.some(x=>lc(x)===lc(c.name)))throw E(3105,`The value specified for generated column '${c.name}' in table '${tm.name}' is not allowed.`);
    let x=tx(sql,S);x=x.replace(/^\s*INSERT\s+IGNORE\b/i,'INSERT OR IGNORE').replace(/^\s*REPLACE\b/i,'REPLACE');
    if(/\bON\s+DUPLICATE\s+KEY\s+UPDATE\b/i.test(sql))throw E(1105,'Simulador: ON DUPLICATE KEY UPDATE no está disponible; usa REPLACE INTO o UPDATE.');
    let row=1;
    const ctx={insCols:info.cols||(tm?tm.cols.map(c=>c.name):[]),src:sql,kind:'INSERT',get row(){return row},
      valOf:col=>{const i=(cols||[]).findIndex(c=>lc(c)===lc(col));if(i<0||!info.tuples[row-1])return undefined;return evalLit(info.tuples[row-1][i])},
      dup:(t,kc)=>{if(!cols)return null;const vals=kc.map(kcol=>{const i=cols.findIndex(c=>lc(c)===lc(kcol));return i<0?null:evalLit(info.tuples[row-1]?info.tuples[row-1][i]:'NULL')});return vals.some(v=>v===undefined)?null:vals.join('-')}};
    // localizar la fila con error en inserciones de varias filas
    const n0=info.tuples.length;
    try{const n=dml(x,'INSERT',info.table,ctx);return n0>1?ok(n,`Records: ${n}  Duplicates: 0  Warnings: 0`):ok(n)}
    catch(e){if(n0>1&&e.my&&e.code!==1136){const Dd=o.D;const pre=sql.slice(0,sql.search(/\bVALUES?\b/i));
        Dd.exec('SAVEPOINT wb_find');try{for(let i=0;i<n0;i++){row=i+1;try{Dd.run(tx(pre+' VALUES ('+info.tuples[i].join(',')+')',S));
          if(!S.fkOff){const v=Dd.exec('PRAGMA foreign_key_check');if(v.length&&v[0].values.length)break}}catch(e2){break}}}finally{Dd.exec('ROLLBACK TO wb_find');Dd.exec('RELEASE wb_find')}
        try{dml(x,'INSERT',info.table,ctx)}catch(e3){throw e3}}
      throw e}}
  function doUpdDel(p,sql,k){p.i++;while(p.acc('LOW_PRIORITY','IGNORE','QUICK'));if(k==='DELETE')p.exp('FROM');const t=p.qname();const name=lc(t.n);const o=DB();const tm=o.models.t[name];const vw=o.models.v[name];
    if(!tm&&!vw)throw E(1146,`Table '${S.cur}.${name}' doesn't exist`,'42S02');
    if(k==='DELETE'&&p.is(',','USING','JOIN','INNER','LEFT'))throw E(1105,'Simulador: DELETE con varias tablas no está disponible.');
    if(k==='UPDATE'&&!p.is('SET')&&!p.is('AS')&&!(p.t&&(p.t.t==='w'||p.t.t==='id')&&p.U(1)==='SET'))throw E(1105,'Simulador: UPDATE con varias tablas (JOIN) no está disponible.');
    // WHERE de primer nivel
    const T=lex(sql);let d=0,hasWhere=false,hasLimit=false,wpos=-1;for(const tk of T){if(tk.t==='op'){if(tk.v==='(')d++;if(tk.v===')')d--}if(!d&&tk.t==='w'){const U=tk.v.toUpperCase();if(U==='WHERE'){hasWhere=true;wpos=tk.p}if(U==='LIMIT')hasLimit=true}}
    if(S.safe&&tm){const keys=new Set([...(tm.pk||[]),...tm.uniq.flatMap(u=>u.cols),...fkIdx(tm).map(u=>u.cols[0])].map(lc));
      const usesKey=hasWhere&&lex(sql.slice(wpos)).some(t=>(t.t==='w'||t.t==='id')&&keys.has(lc(t.t==='id'?t.s:t.v)));
      if(!usesKey&&!hasLimit)throw E(1175,'You are using safe update mode and you tried to update a table without a WHERE that uses a KEY column.  To disable safe mode, toggle the option in Preferences -> SQL Editor and reconnect.');}
    need(k,name);if(hasWhere)checkRead(`SELECT * FROM x WHERE ${sql.slice(wpos+5)}`.replace('FROM x','FROM '+bt(name)).replace(/\*/,'1'));
    if(hasLimit&&!/^\s*$/.test('')){/* SQLite sin LIMIT en UPDATE: se aplica con rowid */}
    let x=tx(sql,S);
    if(hasLimit){const m=/\bLIMIT\s+(\d+)\s*$/i.exec(x);if(m){x=x.slice(0,m.index);const wm=/\bWHERE\b([\s\S]*?)(\bORDER\s+BY\b[\s\S]*)?$/i.exec(x);const base=wm?x.slice(0,wm.index):x.replace(/\bORDER\s+BY\b[\s\S]*$/i,'');
      x=`${base} WHERE rowid IN (SELECT rowid FROM ${qi(name)}${wm?' WHERE '+wm[1]:''}${wm&&wm[2]?' '+wm[2]:''} LIMIT ${m[1]})`}}
    const before=k==='UPDATE'?o.D.exec(`SELECT count(*) FROM ${qi(name)}${hasWhere?' WHERE '+tx(sql.slice(wpos+5).replace(/\bLIMIT\s+\d+\s*$/i,'').replace(/\bORDER\s+BY[\s\S]*$/i,''),S):''}`):null;
    const n=dml(x,k,name,{src:sql,kind:k,where:'where clause'});
    if(k==='UPDATE'){const m=before&&before.length?before[0].values[0][0]:n;return ok(n,`Rows matched: ${Math.max(m,n)}  Changed: ${n}  Warnings: 0`)}
    return ok(n)}
  /* --- ejecutar un guion --- */
  function run(script,opt={}){const parts=split(script);const out=[];
    let list=parts;if(opt.cursor!=null){let pick=parts.find(s=>opt.cursor>=s.start&&opt.cursor<=s.end);if(!pick){pick=[...parts].reverse().find(s=>s.start<=opt.cursor)||parts[0]}list=pick?[pick]:[]}
    for(const s of list){const t0=performance.now();let r;
      try{r=exec1(s.sql,opt)}catch(e){const er=e.my?e:mapErr(e,{src:s.sql});out.push({sql:s.sql,line:s.line,type:'err',code:er.code,msg:`Error Code: ${er.code}. ${er.message}`,ms:performance.now()-t0});if(opt.stopOnError!==false)break;continue}
      if(r.type==='multi'){const ms=performance.now()-t0;r.parts.forEach(x=>{x.sql=s.sql;x.line=s.line;x.ms=ms/r.parts.length;out.push(x)});continue}
      r.sql=s.sql;r.line=s.line;r.ms=performance.now()-t0;out.push(r)}
    if(!S.inTx)for(const o of Object.values(srv.dbs))if(o.dirty)o.persist=true;
    return out}
  S.run=run;S.exec1=exec1;S.isRoot=isRoot;S.close=()=>{if(S.inTx){try{D().exec('ROLLBACK')}catch{}S.inTx=false;for(const o of Object.values(srv.dbs)){o.models={t:{},v:{},tr:{},pr:{},fn:{}};for(const [kk,v] of (o.D.exec('SELECT k,v FROM _wb_meta')[0]||{values:[]}).values){const i=kk.indexOf(':');if(o.models[kk.slice(0,i)])o.models[kk.slice(0,i)][kk.slice(i+1)]=JSON.parse(v)}}}try{scratch.close()}catch{}};
  S.models=n=>srv.dbs[n]?srv.dbs[n].models:null;
  S.describe=describe;S.showCreate=(db,t)=>showCreate(srv.dbs[db].models.t[t],srv.dbs[db].D);S.grantLines=grantLines;S.anyPriv=anyPriv;
  S.dump=(db,opt={})=>dump(db,opt);
  function dump(db,opt){const o=srv.dbs[db];const L=[];const d=new Date();
    L.push(`-- MySQL dump 10.13  Distrib ${VER}, for Win64 (x86_64)\n--\n-- Host: 127.0.0.1    Database: ${db}\n-- ------------------------------------------------------\n-- Server version\t${VER}\n`);
    L.push('/*!40101 SET NAMES utf8 */;\n/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;\nSET FOREIGN_KEY_CHECKS=0;\n');
    if(opt.schema!==false)L.push(`--\n-- Current Database: \`${db}\`\n--\n\nCREATE DATABASE /*!32312 IF NOT EXISTS*/ \`${db}\` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */;\n\nUSE \`${db}\`;\n`);
    const tabs=opt.tables||Object.keys(o.models.t);
    for(const t of tabs){const tm=o.models.t[t];if(!tm)continue;
      if(opt.data!=='only'){L.push(`--\n-- Table structure for table \`${t}\`\n--\n\nDROP TABLE IF EXISTS \`${t}\`;\n${showCreate(tm,o.D)};\n`)}
      if(opt.data!=='none'){const r=o.D.exec(`SELECT ${tm.cols.filter(c=>!c.gen).map(c=>qi(c.name)).join(',')} FROM ${qi(t)}`);
        L.push(`--\n-- Dumping data for table \`${t}\`\n--\n\nLOCK TABLES \`${t}\` WRITE;`);
        if(r.length&&r[0].values.length)L.push(`INSERT INTO \`${t}\` (${tm.cols.filter(c=>!c.gen).map(c=>bt(c.name)).join(',')}) VALUES ${r[0].values.map(row=>'('+row.map(v=>v==null?'NULL':typeof v==='number'?v:v instanceof Uint8Array?'0x'+[...v].map(b=>b.toString(16).padStart(2,'0')).join(''):"'"+String(v).replace(/\\/g,'\\\\').replace(/'/g,"\\'")+"'").join(',')+')').join(',')};`);
        L.push('UNLOCK TABLES;\n')}}
    if(opt.views!==false)for(const [n,v] of Object.entries(o.models.v))L.push(`--\n-- View \`${n}\`\n--\n\nDROP VIEW IF EXISTS \`${n}\`;\nCREATE OR REPLACE VIEW \`${n}\`${v.cols?' ('+v.cols.map(bt).join(',')+')':''} AS ${v.sel}${v.check?' WITH CHECK OPTION':''};\n`);
    if(opt.triggers!==false&&Object.keys(o.models.tr).length){L.push('--\n-- Triggers\n--\n\nDELIMITER ;;');for(const [n,tr] of Object.entries(o.models.tr))L.push(`CREATE TRIGGER \`${n}\` ${tr.timing} ${tr.event} ON \`${tr.table}\` FOR EACH ROW ${/^BEGIN/i.test(tr.body)?tr.body:'BEGIN\n'+tr.body+'\nEND'} ;;`);L.push('DELIMITER ;\n')}
    if(opt.routines&&(Object.keys(o.models.pr).length||Object.keys(o.models.fn).length)){L.push('--\n-- Dumping routines for database \''+db+'\'\n--\n');for(const r of [...Object.values(o.models.fn),...Object.values(o.models.pr)]){L.push(`DROP ${r.kind} IF EXISTS \`${r.name}\`;\nDELIMITER ;;\n${routineSQL(r)} ;;\nDELIMITER ;\n`)}}
    L.push(`SET FOREIGN_KEY_CHECKS=1;\n/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;\n\n-- Dump completed on ${fmtDT(d)}\n`);
    return L.join('\n')}
  return S}
function login(srv,user,pass,host='localhost'){
  if(!srv.cfg.running)throw E(2003,`Can't connect to MySQL server on '127.0.0.1:${srv.cfg.port}' (10061)`);
  let k=`${user}@${host}`;if(!srv.users[k])k=`${user}@%`;const x=srv.users[k];
  if(!x||x.isRole)throw E(1045,`Access denied for user '${user}'@'localhost' (using password: ${pass?'YES':'NO'})`,'28000');
  if(x.opts.locked&&!x.opts.fla)throw E(3118,`Access denied for user '${user}'@'localhost'. Account is locked.`,'HY000');
  if(x.opts.lockUntil&&Date.now()<x.opts.lockUntil){const dd=x.opts.plt===-1?'unbounded':x.opts.plt;throw E(3955,`Access denied for user '${user}'@'localhost'. Account is blocked for ${dd} day(s) (${dd} day(s) remaining) due to ${x.opts.fla} consecutive failed logins.`)}
  if((x.pass||'')!==(pass||'')){if(x.opts.fla){x.opts.fails=(x.opts.fails||0)+1;if(x.opts.fails>=x.opts.fla){x.opts.lockUntil=Date.now()+(x.opts.plt===-1?1e13:(x.opts.plt||1)*864e5);x.opts.fails=0;const dd=x.opts.plt===-1?'unbounded':x.opts.plt||1;throw E(3955,`Access denied for user '${user}'@'localhost'. Account is blocked for ${dd} day(s) (${dd} day(s) remaining) due to ${x.opts.fla} consecutive failed logins.`)}}
    throw E(1045,`Access denied for user '${user}'@'localhost' (using password: ${pass?'YES':'NO'})`,'28000')}
  x.opts.fails=0;
  return Session(srv,k)}
return {Server,login,split,lex,VER,typeStr,fkIdx,sha256,E,regFns};
})();
if(typeof module!=='undefined')module.exports=WBM;

/* ===== Simulador MySQL Workbench (interfaz) ===== */
const WBUI=(()=>{
let KEY='wb-sim-v1';
let root=null,SQLlib=null,srv=null,S=null,conn=null,ui=null,loading=false;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const h=(html)=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild};
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch{return {}}};
let st;
function cargar(){st=load();st.conns=st.conns||[];st.tabs=st.tabs||[{id:1,kind:'q',title:'Query 1',sql:''}];st.ui=st.ui||{};st.vault=st.vault||{}}
cargar();
let saveT=null;
function persist(now){clearTimeout(saveT);const f=()=>{try{if(srv)st.srv=srv.save();localStorage.setItem(KEY,JSON.stringify(st))}catch(e){console.warn('wb save',e)}};if(now)f();else saveT=setTimeout(f,400)}
const ICON={
 proc:'<svg class="ic" viewBox="0 0 16 16"><rect x="2" y="2.5" width="12" height="11" rx="1.5" fill="#e4ecf7" stroke="#5a7aa6"/><path d="M4.5 6h7M4.5 8.5h5M4.5 11h6" stroke="#5a7aa6"/></svg>',
 fn:'<svg class="ic" viewBox="0 0 16 16"><rect x="2" y="2.5" width="12" height="11" rx="1.5" fill="#efe6f7" stroke="#7a5aa6"/><text x="8" y="11.3" font-size="8" text-anchor="middle" font-style="italic" fill="#7a5aa6" font-family="serif">f(x)</text></svg>',
 db:'<svg class="ic" viewBox="0 0 16 16"><ellipse cx="8" cy="3.5" rx="5.5" ry="2" fill="#8fb3e0" stroke="#4a6d9c"/><path d="M2.5 3.5v9c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2v-9" fill="#b8d0ef" stroke="#4a6d9c"/><path d="M2.5 8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2" fill="none" stroke="#4a6d9c"/></svg>',
 tbl:'<svg class="ic" viewBox="0 0 16 16"><rect x="1.5" y="2.5" width="13" height="11" rx="1" fill="#fff" stroke="#5a7aa6"/><rect x="1.5" y="2.5" width="13" height="3" fill="#86a8d4" stroke="#5a7aa6"/><path d="M1.5 9h13M6 5.5v8" stroke="#9db4d3"/></svg>',
 view:'<svg class="ic" viewBox="0 0 16 16"><rect x="1.5" y="2.5" width="13" height="11" rx="1" fill="#fff" stroke="#7a6aa6"/><circle cx="8" cy="8" r="2.5" fill="#b6a6e0" stroke="#7a6aa6"/></svg>',
 fold:'<svg class="ic" viewBox="0 0 16 16"><path d="M1.5 4.5h5l1.5 1.5h6.5v7.5h-13z" fill="#f2d48a" stroke="#c49a2c"/></svg>',
 pk:'<svg class="ic" viewBox="0 0 16 16"><circle cx="5" cy="8" r="3" fill="#f6c343" stroke="#b8860b"/><path d="M8 8h6.5M12 8v2.5M14 8v2" stroke="#b8860b" stroke-width="1.6"/></svg>',
 col:'<svg class="ic" viewBox="0 0 16 16"><path d="M8 3l5 5-5 5-5-5z" fill="#5d8fd6" stroke="#2f5f9e"/></svg>',
 coln:'<svg class="ic" viewBox="0 0 16 16"><path d="M8 3l5 5-5 5-5-5z" fill="#fff" stroke="#2f5f9e"/></svg>',
 fk:'<svg class="ic" viewBox="0 0 16 16"><path d="M8 3l5 5-5 5-5-5z" fill="#e05252" stroke="#9e2f2f"/></svg>',
 idx:'<svg class="ic" viewBox="0 0 16 16"><path d="M3 3h10v10H3z" fill="#e9f3e2" stroke="#5f8f3f"/><path d="M5 6h6M5 8h6M5 10h4" stroke="#5f8f3f"/></svg>',
 trg:'<svg class="ic" viewBox="0 0 16 16"><path d="M9 1.5 3.5 9h4l-1 5.5L12.5 7h-4z" fill="#f2b84b" stroke="#a7701a"/></svg>',
 bolt:'<svg class="bi" viewBox="0 0 18 18"><path d="M10.5 1.5 4 10h5l-1.5 6.5L14 8H9z" fill="#f4c20d" stroke="#a67c00" stroke-linejoin="round"/></svg>',
 boltI:'<svg class="bi" viewBox="0 0 18 18"><path d="M8.5 1.5 3 9.5h4.5L6.2 16.5 12 8H7.6z" fill="#f4c20d" stroke="#a67c00" stroke-linejoin="round"/><path d="M14.5 4v10M13 4h3M13 14h3" stroke="#333" stroke-width="1.3"/></svg>',
 open:'<svg class="bi" viewBox="0 0 18 18"><path d="M2 5h5l1.5 1.5H16v8.5H2z" fill="#f2d48a" stroke="#b08a2a"/></svg>',
 save:'<svg class="bi" viewBox="0 0 18 18"><rect x="2.5" y="2.5" width="13" height="13" rx="1.5" fill="#6d8fc7" stroke="#3d5f99"/><rect x="5" y="2.5" width="8" height="5" fill="#fff"/><rect x="5" y="10" width="8" height="5.5" fill="#dbe6f7"/></svg>',
 commit:'<svg class="bi" viewBox="0 0 18 18"><circle cx="9" cy="9" r="7" fill="#e6f4ea" stroke="#2e9d4f"/><path d="M5.5 9.2 8 11.6l4.6-5" fill="none" stroke="#2e9d4f" stroke-width="1.8"/></svg>',
 rollback:'<svg class="bi" viewBox="0 0 18 18"><circle cx="9" cy="9" r="7" fill="#fdecea" stroke="#d93025"/><path d="M6 6l6 6M12 6l-6 6" stroke="#d93025" stroke-width="1.8"/></svg>',
 auto:'<svg class="bi" viewBox="0 0 18 18"><path d="M3 9a6 6 0 0 1 10.5-4M15 9a6 6 0 0 1-10.5 4" fill="none" stroke="#2a6fdb" stroke-width="1.6"/><path d="M13.8 1.8v3.5h-3.5M4.2 16.2v-3.5h3.5" fill="none" stroke="#2a6fdb" stroke-width="1.6"/></svg>',
 stop:'<svg class="bi" viewBox="0 0 18 18"><path d="M6 2h6l4 4v6l-4 4H6l-4-4V6z" fill="#e57373" stroke="#b03a3a"/></svg>',
 erase:'<svg class="bi" viewBox="0 0 18 18"><path d="M3 12 9.5 5.5l4 4L8 15H4z" fill="#f3b6c3" stroke="#a85566"/><path d="M8 15h7" stroke="#777"/></svg>',
 nav:'<svg class="bi" viewBox="0 0 18 18"><path d="M3 5h12M3 9h12M3 13h12" stroke="#333" stroke-width="1.6"/></svg>',
 user:'<svg width="12" height="12" viewBox="0 0 12 12"><circle cx="6" cy="4" r="2.4" fill="currentColor"/><path d="M1.5 11c.6-2.4 2.4-3.6 4.5-3.6s3.9 1.2 4.5 3.6z" fill="currentColor"/></svg>',
 host:'<svg width="12" height="12" viewBox="0 0 12 12"><rect x="1" y="1.5" width="10" height="7" rx="1" fill="none" stroke="currentColor"/><path d="M4 10.5h4" stroke="currentColor"/></svg>',
 logo:'<svg class="lg" viewBox="0 0 18 18"><ellipse cx="9" cy="4" rx="6" ry="2.2" fill="#7fb0e8"/><path d="M3 4v9.5C3 14.8 5.7 16 9 16s6-1.2 6-2.5V4c0 1.3-2.7 2.3-6 2.3S3 5.3 3 4z" fill="#4f86c6"/><path d="M3 8.7c0 1.3 2.7 2.3 6 2.3s6-1 6-2.3" fill="none" stroke="#cfe2f8" stroke-width=".9"/></svg>',
 full:'<svg width="14" height="14" viewBox="0 0 14 14"><path d="M1 5V1h4M9 1h4v4M13 9v4H9M5 13H1V9" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
};
const KW=new Set('ADD ALL ALTER AND AS ASC AUTO_INCREMENT BEFORE AFTER BEGIN BETWEEN BY CASCADE CASE CHECK COLUMN COMMIT CONSTRAINT CREATE CROSS DATABASE DATABASES DEFAULT DELETE DESC DESCRIBE DISTINCT DROP EACH ELSE ELSEIF END ENGINE EXISTS FOREIGN FOR FROM FULL GRANT GROUP HAVING IF IN INDEX INNER INSERT INTO IS JOIN KEY KEYS LEFT LIKE LIMIT MODIFY NOT NULL ON OPTION OR ORDER OUTER PRIMARY PROCEDURE REFERENCES RENAME REPLACE RESTRICT REVOKE RIGHT ROLE ROLLBACK ROW SAVEPOINT SCHEMA SELECT SET SHOW SIGNAL SQLSTATE START TABLE TABLES THEN TO TRANSACTION TRIGGER TRIGGERS TRUNCATE UNION UNIQUE UNSIGNED UPDATE USE USER USING VALUES VIEW WHEN WHERE WITH DELIMITER INT INTEGER TINYINT SMALLINT MEDIUMINT BIGINT DECIMAL FLOAT DOUBLE CHAR VARCHAR TEXT DATE DATETIME TIMESTAMP TIME YEAR ENUM BOOLEAN BLOB VARBINARY IDENTIFIED GRANTS PRIVILEGES COLUMNS FIELDS CHARACTER UNIQUE NEW OLD LOCK UNLOCK READ WRITE SESSION GLOBAL ISOLATION LEVEL COMMITTED REPEATABLE PASSWORD EXPIRE INTERVAL DAY RELEASE WORK DUAL TRUE FALSE CALL FUNCTION RETURNS RETURN DECLARE DO NO ACTION'.split(' '));
function hl(text){if(!window.WBM)return esc(text);const T=WBM.lex(text);let o='';
  for(let i=0;i<T.length;i++){const t=T[i];const v=esc(t.v);
    if(t.t==='w'){const U=t.v.toUpperCase();const nx=T[i+1];if(KW.has(U))o+=`<span class="wb-hl-kw">${v}</span>`;else if(nx&&nx.v==='(')o+=`<span class="wb-hl-fn">${v}</span>`;else o+=v}
    else if(t.t==='s')o+=`<span class="wb-hl-s">${v}</span>`;else if(t.t==='n')o+=`<span class="wb-hl-n">${v}</span>`;else if(t.t==='c')o+=`<span class="wb-hl-c">${v}</span>`;
    else if(t.t==='id')o+=`<span class="wb-hl-id">${v}</span>`;else if(t.t==='v'||t.t==='sv')o+=`<span class="wb-hl-v">${v}</span>`;else o+=v}
  return o+'\n'}
/* ---------- carga del motor ---------- */
async function boot(){if(srv||loading)return;loading=true;
  try{if(!window.initSqlJs)throw new Error('sql.js no cargó');
    const el=document.getElementById('wb-wasm');let bin;if(el){bin=Uint8Array.from(atob(el.textContent.trim()),c=>c.charCodeAt(0))}else{const r=await fetch('js/sim/sql-wasm.wasm');if(!r.ok)throw new Error('no se pudo descargar el motor ('+r.status+')');bin=new Uint8Array(await r.arrayBuffer())}
    SQLlib=await initSqlJs({wasmBinary:bin});srv=WBM.Server(SQLlib,st.srv||{});if(!srv.cfg.since)srv.cfg.since=Date.now();
  }catch(e){loading=false;if(root)root.querySelector('.wb-stage').innerHTML=`<div class="wb-loading">No se pudo iniciar el simulador: ${esc(e.message)}</div>`;return}
  loading=false;draw()}
/* ---------- montaje ---------- */
function llave(){const k='wb-sim-v1'+(window.AULA_UID?'-'+window.AULA_UID:'');if(k!==KEY){if(srv)persist(true);KEY=k;cargar();srv=null;S=null;conn=null;ui=null;view='home'}}
/* Para que el aula revise las prácticas: estado del servidor simulado del alumno */
async function listo(){llave();if(!srv){await boot();let n=0;while(loading&&n++<200)await new Promise(r=>setTimeout(r,50))}return srv?{srv,conns:st.conns}:null}
function actual(){return srv?{srv,conns:st.conns}:null}
/* Ejecuta una consulta como root en una base, sin tocar la sesión del alumno */
function consulta(db,sql){if(!srv)return {error:'El simulador no está listo.'};let S2;
  const on=srv.cfg.running;srv.cfg.running=true;
  try{S2=WBM.login(srv,'root',srv.cfg.pass,'localhost')}catch(e){srv.cfg.running=on;return {error:e.message}}
  srv.cfg.running=on;
  try{const r=S2.run('USE '+db+';\n'+sql,{stopOnError:true});const last=r[r.length-1]||{};if(last.type==='err')return {error:last.msg};const rs=r.filter(x=>x.type==='rows');return rs.length?{cols:rs[rs.length-1].cols,rows:rs[rs.length-1].rows}:{error:'La consulta no devolvió filas.'}}
  catch(e){return {error:e.message}}finally{try{S2.close()}catch{}if(S)for(const o of Object.values(srv.dbs)){WBM.regFns(o.D,S);o.S=S}}}
function mount(host){if(!host)return;
  llave();
  if(!root){root=h(`<div class="wb"><div class="wb-win"><div class="wb-title">${ICON.logo}<span>MySQL Workbench</span><span class="wb-badge">SIMULADOR</span><span class="sp"></span><button data-a="info" title="Acerca del simulador">ⓘ <span>Acerca</span></button><button data-a="full" title="Pantalla completa">${ICON.full}<span class="lb">Pantalla completa</span></button></div>
    <div class="wb-tabs"></div><div class="wb-menu" hidden></div><div class="wb-stage"><div class="wb-loading">Iniciando el servidor MySQL…</div></div></div><div class="wb-modal" hidden></div></div>`);
    root.querySelector('[data-a="full"]').onclick=()=>{root.classList.toggle('full');root.querySelector('[data-a="full"] .lb').textContent=root.classList.contains('full')?'Salir de pantalla completa':'Pantalla completa';fitEditor()};
    root.querySelector('[data-a="info"]').onclick=about;
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('full')&&root.querySelector('.wb-modal').hidden){root.classList.remove('full')}});
    document.addEventListener('click',e=>{if(!root.contains(e.target)||!e.target.closest('.wb-dd,.wb-menu>button,[data-ctx]'))closeDD()},true);
  }
  host.appendChild(root);if(!srv)boot();else draw()}
function closeDD(){root&&root.querySelectorAll('.wb-dd').forEach(d=>d.remove());root&&root.querySelectorAll('.wb-menu>button').forEach(b=>b.setAttribute('aria-expanded','false'))}
/* ---------- vistas ---------- */
let view='home';
function draw(){if(!root||!srv)return;
  if(!srv.cfg.configured){view='home';drawTabs();drawHome();if(!instCerrado)installer();return}
  drawTabs();if(view==='conn'&&S)drawConn();else{view='home';drawHome()}}
function drawTabs(){const t=root.querySelector('.wb-tabs');t.innerHTML='';
  const home=h(`<button class="wb-tab" aria-selected="${view==='home'}" title="Inicio"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M1.5 7 7 2l5.5 5M3 6v6h3V9h2v3h3V6" fill="none" stroke="#333" stroke-width="1.3"/></svg></button>`);home.onclick=()=>{view='home';draw()};t.append(home);
  if(S&&conn){const c=h(`<button class="wb-tab" aria-selected="${view==='conn'}">${esc(conn.name)}<span class="x" title="Cerrar conexión">×</span></button>`);c.onclick=e=>{if(e.target.classList.contains('x')){disconnect();return}view='conn';draw()};t.append(c)}
  root.querySelector('.wb-menu').hidden=!(view==='conn'&&S)}
function drawHome(){const stg=root.querySelector('.wb-stage');
  const svc=srv.cfg.running;
  stg.innerHTML=`<div class="wb-home"><div><h2>Welcome to MySQL Workbench</h2></div>${srv.cfg.configured?'':`<div class="wb-noinst"><b>MySQL Server todavía no está instalado.</b> Sin el servidor no puedes conectarte ni crear bases de datos. <button class="wb-btn pri" data-a="inst">Abrir el instalador</button></div>`}
   <p>MySQL Workbench es la herramienta gráfica oficial de MySQL. Aquí puedes crear y explorar bases de datos, escribir y ejecutar instrucciones SQL y administrar el servidor. <b>Este simulador funciona dentro de la plataforma:</b> no se instala nada y tus bases de datos se guardan en este dispositivo.</p>
   ${srv.cfg.configured?`<div class="hh">MySQL Connections <button data-a="new" title="Nueva conexión">⊕</button></div>
   <div class="wb-tiles">${st.conns.map((c,i)=>`<div class="wb-tile" role="button" tabindex="0" data-c="${i}"><b>${esc(c.name)}</b><span>${ICON.user}${esc(c.user)}</span><span>${ICON.host}${esc(c.host)}:${c.port}</span><button class="tm" data-del="${i}" title="Eliminar conexión">⋯</button></div>`).join('')||'<p>No hay conexiones. Usa ⊕ para crear una.</p>'}</div>
   <div class="hh" style="font-size:15px">Servicios de Windows (services.msc)</div>
   <div class="wb-svc"><table><tr><th>Nombre</th><th>Descripción</th><th>Estado</th><th>Tipo de inicio</th><th></th></tr>
    <tr><td><b>${esc(srv.cfg.svc)}</b></td><td>MySQL Server 8.0</td><td class="${svc?'st-on':'st-off'}">${svc?'En ejecución':'Detenido'}</td><td>Automático</td><td><button class="wb-btn" data-a="svc">${svc?'Detener':'Iniciar'}</button></td></tr></table></div>
   <div class="wb-links"><button data-a="reset">↺ Volver a configurar el servidor (borra todo)</button></div>`:""}</div>`;
  {const b=stg.querySelector('[data-a="inst"]');if(b)b.onclick=installer}
  if(!srv.cfg.configured)return;
  stg.querySelector('[data-a="new"]').onclick=()=>connDialog();
  stg.querySelector('[data-a="svc"]').onclick=()=>{toggleServer(!srv.cfg.running);drawHome()};
  stg.querySelector('[data-a="reset"]').onclick=()=>confirmDlg('Volver a configurar el servidor','Se borrarán todas tus bases de datos, usuarios y conexiones del simulador en este dispositivo. ¿Continuar?','Borrar y configurar',()=>{try{localStorage.removeItem(KEY)}catch{}st={conns:[],tabs:[{id:1,kind:'q',title:'Query 1',sql:''}],ui:{},vault:{}};if(S)S.close();S=null;conn=null;srv=WBM.Server(SQLlib,{});srv.cfg.since=Date.now();view='home';instCerrado=false;draw()});
  stg.querySelectorAll('[data-c]').forEach(el=>{const go=e=>{if(e.target.closest('[data-del]'))return;connect(st.conns[+el.dataset.c])};el.onclick=go;el.onkeydown=e=>{if(e.key==='Enter')go(e)}});
  stg.querySelectorAll('[data-del]').forEach(b=>b.onclick=e=>{e.stopPropagation();const i=+b.dataset.del;menuAt(b,[['Edit Connection…',()=>connDialog(i)],['Delete Connection…',()=>confirmDlg('Delete Connection',`¿Eliminar la conexión “${st.conns[i].name}”?`,'Delete',()=>{st.conns.splice(i,1);persist();drawHome()})]])})}
function toggleServer(on){srv.cfg.running=on;if(on)srv.cfg.since=Date.now();persist()}
/* ---------- diálogos ---------- */
function modal(html,cls=''){const m=root.querySelector('.wb-modal');m.innerHTML='';const d=h(`<div class="wb-dlg ${cls}">${html}</div>`);m.append(d);m.hidden=false;const f=d.querySelector('input:not([type=checkbox]),select,button.pri');if(f)setTimeout(()=>f.focus(),30);return d}
function closeModal(){const m=root.querySelector('.wb-modal');m.hidden=true;m.innerHTML=''}
function confirmDlg(title,msg,okTxt,fn){const d=modal(`<div class="wb-dlgh">${esc(title)}</div><div class="wb-dlgb"><div>${esc(msg)}</div></div><div class="wb-dlgf"><button class="wb-btn" data-x>Cancel</button><button class="wb-btn pri" data-ok>${esc(okTxt)}</button></div>`);d.querySelector('[data-x]').onclick=closeModal;d.querySelector('[data-ok]').onclick=()=>{closeModal();fn()}}
function alertDlg(title,msg){const d=modal(`<div class="wb-dlgh">${esc(title)}</div><div class="wb-dlgb"><div class="wb-err">${esc(msg)}</div></div><div class="wb-dlgf"><button class="wb-btn pri" data-ok>OK</button></div>`);d.querySelector('[data-ok]').onclick=closeModal}
function about(){const d=modal(`<div class="wb-dlgh">${ICON.logo} Acerca del simulador</div><div class="wb-dlgb" style="font-size:13px">
  <p style="margin:0"><b>Simulador de MySQL Server ${WBM.VER} + MySQL Workbench</b> para el módulo Construcción de bases de datos. Funciona dentro de la plataforma, en computadora o celular, sin instalar nada.</p>
  <p style="margin:0">Las instrucciones SQL, los mensajes de error (con su número, por ejemplo <i>Error Code: 1452</i>) y la forma de trabajar son los de MySQL. Lo que practiques aquí lo puedes hacer igual en el software real.</p>
  <p style="margin:0"><b>Diferencias con el software real:</b></p><ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:3px">
  <li>Tus bases se guardan solo en este dispositivo y navegador.</li><li>Procedimientos almacenados y funciones: sí (variables, IF, CASE, WHILE, REPEAT, LOOP, cursores, handlers y SIGNAL). Los eventos programados no están disponibles.</li><li>Los disparadores admiten SET NEW, IF, SIGNAL, INSERT, UPDATE y DELETE.</li><li>Solo hay una sesión a la vez, así que los bloqueos entre dos usuarios no se pueden comprobar.</li><li>Dibujar un modelo nuevo y generar el script (ingeniería directa) todavía no está disponible; la ingeniería inversa sí.</li></ul></div><div class="wb-dlgf"><button class="wb-btn pri" data-ok>OK</button></div>`);d.querySelector('[data-ok]').onclick=closeModal}
function menuAt(anchor,items){closeDD();const r=anchor.getBoundingClientRect(),rr=root.getBoundingClientRect();const dd=h('<div class="wb-dd"></div>');
  for(const it of items){if(it==='-'){dd.append(h('<hr>'));continue}const b=h(`<button ${it[2]===false?'disabled':''}><span>${esc(it[0])}</span>${it[3]?`<kbd>${esc(it[3])}</kbd>`:''}</button>`);b.onclick=()=>{closeDD();it[1]()};dd.append(b)}
  root.append(dd);let x=r.left-rr.left,y=r.bottom-rr.top+2;dd.style.left=Math.max(4,Math.min(x,rr.width-dd.offsetWidth-4))+'px';dd.style.top=y+'px';
  if(root.classList.contains('full')){dd.style.position='fixed';dd.style.left=Math.max(4,Math.min(r.left,innerWidth-dd.offsetWidth-4))+'px';dd.style.top=(r.bottom+2)+'px'}}
/* ---------- instalador (primera vez) ---------- */
let instCerrado=false;
function installer(){instCerrado=false;let step=0;const cfg={port:3306,pass:'',pass2:'',svc:'MySQL80',auto:true,fw:true};
  const steps=['Type and Networking','Accounts and Roles','Windows Service','Apply Configuration'];
  const d=modal(`<div class="wb-dlgh">MySQL Installer · MySQL Server ${WBM.VER} · Product Configuration</div><div class="wb-inst"><ol></ol><div class="pg"></div></div><div class="wb-dlgf"><span class="sp" style="font-size:12px;color:#666">Simulación del paso de configuración del instalador</span><button class="wb-btn" data-r title="Borra lo que llevas y vuelve al primer paso">↺ Start Over</button><button class="wb-btn" data-b>&lt; Back</button><button class="wb-btn pri" data-n>Next &gt;</button><button class="wb-btn" data-x>Cancel</button></div>`,'wide');
  const ol=d.querySelector('ol'),pg=d.querySelector('.pg'),bb=d.querySelector('[data-b]'),bn=d.querySelector('[data-n]'),br=d.querySelector('[data-r]'),bx=d.querySelector('[data-x]');
  let corriendo=false;
  br.onclick=()=>{if(corriendo)return;step=0;Object.assign(cfg,{port:3306,pass:'',pass2:'',svc:'MySQL80',auto:true,fw:true});bn.disabled=false;paint()};
  bx.onclick=()=>{if(corriendo)return;instCerrado=true;closeModal();drawHome()};
  function strength(p){let s=0;if(p.length>=4)s++;if(p.length>=8)s++;if(/[A-Z]/.test(p)&&/[a-z]/.test(p))s++;if(/\d/.test(p))s++;if(/[^\w]/.test(p))s++;return s}
  function paint(){ol.innerHTML=steps.map((s,i)=>`<li class="${i===step?'on':i<step?'ok':''}">${s}</li>`).join('');bb.disabled=step===0||step===3;
    if(step===0){pg.innerHTML=`<h3>Type and Networking</h3><div class="wb-form"><label>Config Type</label><select><option>Development Computer</option><option>Server Computer</option><option>Dedicated Computer</option></select>
      <label><input type="checkbox" checked disabled> TCP/IP</label><span></span><label for="wbp">Port</label><input id="wbp" type="number" value="${cfg.port}" min="1" max="65535"><span></span><span class="hint">3306 es el puerto por defecto de MySQL.</span>
      <label>X Protocol Port</label><input value="33060" disabled><span></span><label><input type="checkbox" ${cfg.fw?'checked':''} data-fw> Open Windows Firewall ports for network access</label></div>`;
      pg.querySelector('#wbp').oninput=e=>cfg.port=+e.target.value||3306;pg.querySelector('[data-fw]').onchange=e=>cfg.fw=e.target.checked;bn.textContent='Next >'}
    if(step===1){pg.innerHTML=`<h3>Accounts and Roles</h3><p style="margin:0;font-size:12.5px">Root Account Password. Enter the password for the root account. Please remember to store this password in a secure place.</p>
      <div class="wb-form"><label for="wbr1">MySQL Root Password:</label><input id="wbr1" type="password" value="${esc(cfg.pass)}" autocomplete="new-password"><label for="wbr2">Repeat Password:</label><input id="wbr2" type="password" value="${esc(cfg.pass2)}" autocomplete="new-password">
      <span>Password strength:</span><div><div class="wb-meter"><i></i></div><small data-sl></small></div></div><div class="wb-err" data-e></div>`;
      const up=()=>{const s=strength(cfg.pass);const i=pg.querySelector('.wb-meter i');i.style.width=(s*20)+'%';i.style.background=['#d93025','#d93025','#f1b30a','#f1b30a','#2e9d4f','#2e9d4f'][s];pg.querySelector('[data-sl]').textContent=cfg.pass?['Weak','Weak','Medium','Medium','Strong','Strong'][s]:''};
      pg.querySelector('#wbr1').oninput=e=>{cfg.pass=e.target.value;up()};pg.querySelector('#wbr2').oninput=e=>cfg.pass2=e.target.value;up();bn.textContent='Next >'}
    if(step===2){pg.innerHTML=`<h3>Windows Service</h3><div class="wb-form"><label><input type="checkbox" checked disabled> Configure MySQL Server as a Windows Service</label><span></span>
      <label for="wbs">Windows Service Name:</label><input id="wbs" value="${esc(cfg.svc)}"><label><input type="checkbox" ${cfg.auto?'checked':''} data-au> Start the MySQL Server at System Startup</label><span></span></div>
      <p style="margin:0;font-size:12.5px;color:#555">Con este nombre aparece el servidor en “Servicios” de Windows. Ahí se inicia o se detiene.</p>`;pg.querySelector('#wbs').oninput=e=>cfg.svc=e.target.value.trim()||'MySQL80';pg.querySelector('[data-au]').onchange=e=>cfg.auto=e.target.checked;bn.textContent='Next >'}
    if(step===3){const L=['Writing configuration file','Updating Windows Firewall rules','Adjusting Windows service','Initializing database (may take a long time)','Updating permissions for the data folder and related server files','Starting the server','Applying security settings','Updating the Start menu link'];
      pg.innerHTML=`<h3>Apply Configuration</h3><p style="margin:0;font-size:12.5px">Click [Execute] to apply the changes</p><ul class="wb-steps">${L.map(x=>`<li>${x}</li>`).join('')}</ul><div class="wb-log" data-log hidden></div>`;bn.textContent='Execute'}}
  bb.onclick=()=>{if(step>0){step--;paint()}};
  bn.onclick=async()=>{const e=pg.querySelector('[data-e]');
    if(step===1){if(cfg.pass.length<4){e.textContent='La contraseña de root debe tener al menos 4 caracteres.';return}if(cfg.pass!==cfg.pass2){e.textContent='Las contraseñas no coinciden.';return}}
    if(step<3){step++;paint();return}
    if(bn.textContent==='Finish'){closeModal();finish();return}
    corriendo=true;bn.disabled=bb.disabled=br.disabled=bx.disabled=true;const lis=[...pg.querySelectorAll('.wb-steps li')];
    for(const li of lis){li.className='run';await new Promise(r=>setTimeout(r,matchMedia('(prefers-reduced-motion: reduce)').matches?40:260));li.className='ok'}
    const lg=pg.querySelector('[data-log]');lg.hidden=false;lg.textContent=`Beginning configuration step: Writing configuration file\nSaving my.ini configuration file...\nSaved my.ini configuration file.\nEnded configuration step: Writing configuration file\n...\nStarting MySQL as a service\nThe service '${cfg.svc}' was started successfully.\nThe configuration for MySQL Server ${WBM.VER} has succeeded.`;
    corriendo=false;bn.disabled=false;bx.disabled=true;bn.textContent='Finish'};
  function finish(){Object.assign(srv.cfg,{port:cfg.port,pass:cfg.pass,svc:cfg.svc,configured:true,running:true,since:Date.now()});srv.users['root@localhost'].pass=cfg.pass;
    st.conns=[{name:`Local instance ${cfg.svc}`,user:'root',host:'127.0.0.1',port:cfg.port,schema:''}];persist(true);draw()}
  paint()}
/* ---------- conexión ---------- */
function connDialog(idx){const c=idx!=null?{...st.conns[idx]}:{name:'',user:'root',host:'127.0.0.1',port:srv.cfg.port,schema:''};
  const d=modal(`<div class="wb-dlgh">${idx!=null?'Manage':'Setup New'} Connection</div><div class="wb-dlgb"><div class="wb-form">
    <label for="cn">Connection Name:</label><input id="cn" value="${esc(c.name)}" placeholder="Por ejemplo: Conexión cajero">
    <label>Connection Method:</label><select disabled><option>Standard (TCP/IP)</option></select>
    <label for="chh">Hostname:</label><input id="chh" value="${esc(c.host)}"><label for="cp">Port:</label><input id="cp" type="number" value="${c.port}">
    <label for="cu">Username:</label><input id="cu" value="${esc(c.user)}"><label for="cs">Default Schema:</label><input id="cs" value="${esc(c.schema||'')}" placeholder="(opcional)"></div><div class="wb-err" data-e></div></div>
    <div class="wb-dlgf"><button class="wb-btn" data-t>Test Connection</button><span class="sp"></span><button class="wb-btn" data-x>Cancel</button><button class="wb-btn pri" data-ok>OK</button></div>`);
  const get=()=>({name:d.querySelector('#cn').value.trim()||d.querySelector('#cu').value.trim()+'@'+d.querySelector('#chh').value.trim(),host:d.querySelector('#chh').value.trim(),port:+d.querySelector('#cp').value||3306,user:d.querySelector('#cu').value.trim(),schema:d.querySelector('#cs').value.trim()});
  d.querySelector('[data-x]').onclick=closeModal;
  d.querySelector('[data-ok]').onclick=()=>{const v=get();if(!v.user){d.querySelector('[data-e]').textContent='Escribe el nombre de usuario.';return}if(idx!=null)st.conns[idx]=v;else st.conns.push(v);persist();closeModal();drawHome()};
  d.querySelector('[data-t]').onclick=()=>{const v=get();pwdDialog(v,(pw)=>{try{const s=tryLogin(v,pw);s.close();alertDlg('MySQL Workbench',`Successfully made the MySQL connection\n\nInformation related to this connection:\n\nHost: ${v.host}\nPort: ${v.port}\nUser: ${v.user}\nSSL: not enabled\n\nA successful MySQL connection was made with the parameters defined for this connection.`)}catch(e){connErr(v,e)}},true)}}
function tryLogin(c,pw){if(!/^(127\.0\.0\.1|localhost)$/i.test(c.host))throw WBM.E(2005,`Unknown MySQL server host '${c.host}' (11001)`);if(+c.port!==+srv.cfg.port)throw WBM.E(2003,`Can't connect to MySQL server on '${c.host}:${c.port}' (10061)`);return WBM.login(srv,c.user,pw,'localhost')}
function connErr(c,e){persist();alertDlg('Cannot Connect to Database Server',`Your connection attempt failed for user '${c.user}' to the MySQL server at ${c.host}:${c.port}:\n  ${e.message}\n\nPlease:\n1 Check that MySQL is running on address ${c.host}\n2 Check that MySQL is reachable on port ${c.port} (note: 3306 is the default, but this can be changed)\n3 Check the user ${c.user} has rights to connect to ${c.host} from your address (MySQL rights define what clients can connect to the server and from which machines)\n4 Make sure you are both providing a password if needed and using the correct password for ${c.host} connecting from the host address you're connecting from`)}
function pwdDialog(c,fn,test){const vk=`${c.user}@${c.host}:${c.port}`;if(st.vault[vk]!=null&&!test){fn(st.vault[vk]);return}
  const d=modal(`<div class="wb-dlgh">Connect to MySQL Server</div><div class="wb-dlgb"><div style="font-size:12.5px">Please enter password for the following service:</div><div class="wb-form"><span>Service:</span><b>Mysql@${esc(c.host)}:${c.port}</b><span>User:</span><b>${esc(c.user)}</b><label for="pw">Password:</label><input id="pw" type="password" autocomplete="current-password"><span></span><label><input type="checkbox" data-v> Save password in vault</label></div></div><div class="wb-dlgf"><button class="wb-btn" data-x>Cancel</button><button class="wb-btn pri" data-ok>OK</button></div>`);
  const go=()=>{const pw=d.querySelector('#pw').value;if(d.querySelector('[data-v]').checked){st.vault[vk]=pw;persist()}closeModal();fn(pw)};
  d.querySelector('[data-x]').onclick=closeModal;d.querySelector('[data-ok]').onclick=go;d.querySelector('#pw').onkeydown=e=>{if(e.key==='Enter')go()}}
function connect(c){if(S&&conn===c){view='conn';draw();return}
  pwdDialog(c,pw=>{let s;try{s=tryLogin(c,pw)}catch(e){const vk=`${c.user}@${c.host}:${c.port}`;if(e.code===1045&&st.vault[vk]!=null){delete st.vault[vk]}connErr(c,e);return}
    if(S)S.close();S=s;conn=c;view='conn';ui={res:[],resSel:0,out:st.ui.out||[],nav:'schemas',open:new Set(),tab:st.tabs[0]?st.tabs[0].id:1,sel:null};
    if(c.schema){try{S.exec1('USE '+c.schema)}catch(e){}}
    if(S.user.opts&&S.user.opts.expired)setTimeout(()=>alertDlg('Password Expired','Your password has expired. To log in you must change it to a new one.\n\nEjecuta: ALTER USER USER() IDENTIFIED BY \'nueva_contraseña\';'),50);
    persist();draw()})}
function disconnect(){if(S){if(S.inTx){}S.close()}S=null;conn=null;view='home';persist();draw()}
/* ---------- menú principal ---------- */
function drawMenu(){const m=root.querySelector('.wb-menu');m.innerHTML='';
  const M={File:[['New Query Tab',()=>newTab(),true,'Ctrl+T'],['Open SQL Script…',openFile],['Save Script As…',saveFile],'-',['Close Tab',()=>closeTab(ui.tab)],['Close Connection',disconnect]],
    Edit:[['Clear Editor',()=>{const t=curTab();if(t&&t.kind==='q'){t.sql='';drawPane();persist()}}],['Format: UPPERCASE Keywords',upperKw]],
    View:[['Navigator',()=>{const n=root.querySelector('.wb-nav');n.classList.toggle('open')}],['Output',()=>{const o=root.querySelector('.wb-out');o.hidden=!o.hidden}]],
    Query:[['Execute (All or Selection)',()=>execute(false),true,'Ctrl+Shift+Enter'],['Execute Current Statement',()=>execute(true),true,'Ctrl+Enter'],'-',['Commit Transaction',()=>runSQL('COMMIT')],['Rollback Transaction',()=>runSQL('ROLLBACK')],[`Auto-Commit Transactions: ${S.autocommit?'ON':'OFF'}`,toggleAuto],'-',[`Safe Updates: ${S.safe?'ON':'OFF'}`,()=>{S.safe=!S.safe;toast(`Safe Updates ${S.safe?'activado':'desactivado'} (Preferences → SQL Editor)`);drawPane()}]],
    Database:[['Connect to Database…',()=>{view='home';draw()}],['Reverse Engineer…',reverseDlg],['Data Export',()=>adminTab('export')],['Data Import/Restore',()=>adminTab('import')]],
    Server:[['Server Status',()=>adminTab('status')],['Users and Privileges',()=>adminTab('users')],['Startup / Shutdown',()=>adminTab('startup')],'-',['Data Export',()=>adminTab('export')],['Data Import',()=>adminTab('import')]],
    Help:[['Acerca del simulador',about]]};
  for(const [k,items] of Object.entries(M)){const b=h(`<button aria-expanded="false">${k}</button>`);b.onclick=e=>{e.stopPropagation();const open=b.getAttribute('aria-expanded')==='true';closeDD();if(!open){b.setAttribute('aria-expanded','true');menuAt(b,items.map(x=>x==='-'?'-':[x[0],x[1],true,x[3]]));b.setAttribute('aria-expanded','true')}};m.append(b)}}
function toast(t){if(window.toast){try{window.toast(t,'check');return}catch{}}}
/* ---------- área de conexión ---------- */
function curTab(){return st.tabs.find(t=>t.id===ui.tab)||st.tabs[0]}
function drawConn(){drawMenu();const stg=root.querySelector('.wb-stage');
  stg.innerHTML=`<div class="wb-conn"><div class="wb-split"><aside class="wb-nav"><div class="wb-navh">Navigator<span class="sp"></span><button data-a="ref" title="Refresh All">⟳</button><button data-a="cn" class="navx" title="Cerrar">×</button></div>
    <div class="wb-navt"><button data-n="admin">Administration</button><button data-n="schemas">Schemas</button></div><div class="wb-navc" style="flex:1;min-height:0;display:flex;flex-direction:column"></div></aside>
    <section class="wb-work"><div class="wb-etabs"></div><div class="wb-pane"></div><div class="wb-out"><div class="wb-outh"><b>Output</b><select><option>Action Output</option></select><span class="sp"></span><button data-a="clr" title="Limpiar">Clear</button></div><div class="wb-outg"></div></div></section></div></div>`;
  stg.querySelector('[data-a="ref"]').onclick=drawNav;stg.querySelector('[data-a="cn"]').onclick=()=>stg.querySelector('.wb-nav').classList.remove('open');
  stg.querySelector('[data-a="clr"]').onclick=()=>{ui.out=[];st.ui.out=[];drawOut();persist()};
  stg.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{ui.nav=b.dataset.n;drawNav()});
  drawNav();drawETabs();drawPane();drawOut()}
function drawNav(){const nav=root.querySelector('.wb-navc');if(!nav)return;root.querySelectorAll('.wb-navt button').forEach(b=>b.setAttribute('aria-selected',b.dataset.n===ui.nav));
  if(ui.nav==='admin'){nav.innerHTML=`<div class="wb-adm" style="overflow:auto"><h4>MANAGEMENT</h4><button data-p="status">▸ Server Status</button><button data-p="users">▸ Users and Privileges</button><button data-p="export">▸ Data Export</button><button data-p="import">▸ Data Import/Restore</button><h4>INSTANCE</h4><button data-p="startup">▸ Startup / Shutdown</button></div>`;
    nav.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{adminTab(b.dataset.p);root.querySelector('.wb-nav').classList.remove('open')});return}
  const f=ui.filter||'';
  nav.innerHTML=`<div class="wb-navh" style="background:#f6f6f6;font-size:11px;letter-spacing:.04em;color:#555">SCHEMAS</div><input class="wb-filter" placeholder="Filter objects" value="${esc(f)}"><div class="wb-tree"><ul></ul></div>`;
  const inp=nav.querySelector('.wb-filter');inp.oninput=()=>{ui.filter=inp.value;paintTree()};
  paintTree()}
function paintTree(){const ul=root.querySelector('.wb-tree ul');if(!ul)return;const f=(ui.filter||'').toLowerCase();let html='';
  const dbs=Object.keys(srv.dbs).sort().filter(d=>S.isRoot()||S.anyPriv(d));const sysShown=S.isRoot()?['sys']:[];
  const item=(d,key,label,icon,opts={})=>{const open=ui.open.has(key);return `<li><div style="--d:${d}" data-k="${esc(key)}" class="${opts.cls||''}${ui.sel===key?' sel':''}" tabindex="-1">${opts.leaf?'<span class="tw"></span>':`<button class="tw" data-t="${esc(key)}">${open?'▼':'▶'}</button>`}${icon}<span class="nm">${esc(label)}</span>${opts.ty?`<span class="ty">${esc(opts.ty)}</span>`:''}${opts.acts||''}</div>${open&&opts.kids?`<ul>${opts.kids()}</ul>`:''}</li>`};
  for(const db of [...dbs,...sysShown]){const M=S.models(db);const tabs=M?Object.keys(M.t).sort():[];const views=M?Object.keys(M.v).sort():[];
    if(f&&!db.includes(f)&&!tabs.some(t=>t.includes(f))&&!views.some(t=>t.includes(f)))continue;
    html+=item(0,'d:'+db,db,ICON.db,{cls:S.cur===db?'def':'',acts:`<span class="acts"><button data-ctx="db" data-db="${esc(db)}" title="Opciones">⋯</button></span>`,kids:()=>{
      if(!M)return '<li><div style="--d:1" class="emp"><span class="tw"></span>(sistema)</div></li>';
      const ft=tabs.filter(t=>!f||t.includes(f)||db.includes(f)),fv=views.filter(t=>!f||t.includes(f)||db.includes(f));
      return item(1,`T:${db}`,'Tables',ICON.fold,{kids:()=>ft.length?ft.map(t=>{const tm=M.t[t];return item(2,`t:${db}.${t}`,t,ICON.tbl,{acts:`<span class="acts"><button data-sel="${esc(db)}.${esc(t)}" title="Select Rows - Limit 1000">▦</button><button data-ctx="tbl" data-db="${esc(db)}" data-t="${esc(t)}" title="Opciones">⋯</button></span>`,kids:()=>{
          const fk=new Set(tm.fks.flatMap(x=>x.cols));
          return item(3,`c:${db}.${t}`,'Columns',ICON.fold,{kids:()=>tm.cols.map(c=>item(4,'x','',(tm.pk&&tm.pk.includes(c.name))?ICON.pk:fk.has(c.name)?ICON.fk:c.nn?ICON.col:ICON.coln,{leaf:true,ty:WBM.typeStr(c)}).replace('<span class="nm"></span>',`<span class="nm">${esc(c.name)}</span>`)).join('')})
            +item(3,`i:${db}.${t}`,'Indexes',ICON.fold,{kids:()=>{const L=[...(tm.pk?[{name:'PRIMARY',cols:tm.pk}]:[]),...tm.uniq,...WBM.fkIdx(tm)];return L.length?L.map(x=>item(4,'x',x.name,ICON.idx,{leaf:true,ty:x.cols.join(', ')})).join(''):'<li><div style="--d:4" class="emp"><span class="tw"></span>(vacío)</div></li>'}})
            +item(3,`f:${db}.${t}`,'Foreign Keys',ICON.fold,{kids:()=>tm.fks.length?tm.fks.map(x=>item(4,'x',x.name,ICON.fk,{leaf:true,ty:`→ ${x.rt}`})).join(''):'<li><div style="--d:4" class="emp"><span class="tw"></span>(vacío)</div></li>'})
            +item(3,`g:${db}.${t}`,'Triggers',ICON.fold,{kids:()=>{const L=Object.entries(M.tr).filter(([n,x])=>x.table===t);return L.length?L.map(([n,x])=>item(4,'x',n,ICON.trg,{leaf:true,ty:`${x.timing} ${x.event}`})).join(''):'<li><div style="--d:4" class="emp"><span class="tw"></span>(vacío)</div></li>'}})}})}).join(''):'<li><div style="--d:2" class="emp"><span class="tw"></span>(vacío)</div></li>'})
       +item(1,`V:${db}`,'Views',ICON.fold,{kids:()=>fv.length?fv.map(v=>item(2,`v:${db}.${v}`,v,ICON.view,{leaf:true,acts:`<span class="acts"><button data-sel="${esc(db)}.${esc(v)}" title="Select Rows - Limit 1000">▦</button></span>`})).join(''):'<li><div style="--d:2" class="emp"><span class="tw"></span>(vacío)</div></li>'})
       +item(1,`P:${db}`,'Stored Procedures',ICON.fold,{kids:()=>{const L=Object.keys(M.pr||{}).filter(n=>!f||n.includes(f)||db.includes(f)).sort();return L.length?L.map(n=>item(2,`pr:${db}.${n}`,n,ICON.proc,{leaf:true,acts:`<span class="acts"><button data-ctx="rt" data-k="PROCEDURE" data-db="${esc(db)}" data-t="${esc(n)}" title="Opciones">⋯</button></span>`})).join(''):'<li><div style="--d:2" class="emp"><span class="tw"></span>(vacío)</div></li>'}})
       +item(1,`F:${db}`,'Functions',ICON.fold,{kids:()=>{const L=Object.keys(M.fn||{}).filter(n=>!f||n.includes(f)||db.includes(f)).sort();return L.length?L.map(n=>item(2,`fn:${db}.${n}`,n,ICON.fn,{leaf:true,acts:`<span class="acts"><button data-ctx="rt" data-k="FUNCTION" data-db="${esc(db)}" data-t="${esc(n)}" title="Opciones">⋯</button></span>`})).join(''):'<li><div style="--d:2" class="emp"><span class="tw"></span>(vacío)</div></li>'}})}})}
  ul.innerHTML=html||'<li><div class="emp" style="padding:8px">No hay bases de datos. Créala con CREATE DATABASE nombre;</div></li>';
  ul.querySelectorAll('[data-t]').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.t;ui.open.has(k)?ui.open.delete(k):ui.open.add(k);paintTree()});
  ul.querySelectorAll('li>div[data-k]').forEach(dv=>{dv.onclick=e=>{if(e.target.closest('button'))return;ui.sel=dv.dataset.k;ul.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));dv.classList.add('sel')};
    dv.ondblclick=e=>{const k=dv.dataset.k;if(k.startsWith('d:')){runSQL('USE '+k.slice(2))}else if(k.startsWith('t:')||k.startsWith('v:')||k.startsWith('pr:')||k.startsWith('fn:')){insertText(k.slice(2).split('.')[1])}else{const b=dv.querySelector('.tw[data-t]');if(b)b.click()}}});
  ul.querySelectorAll('[data-sel]').forEach(b=>b.onclick=e=>{e.stopPropagation();const [db,t]=b.dataset.sel.split('.');selectRows(db,t)});
  ul.querySelectorAll('[data-ctx]').forEach(b=>b.onclick=e=>{e.stopPropagation();const db=b.dataset.db,t=b.dataset.t;
    if(b.dataset.ctx==='rt'){const k=b.dataset.k,M2=S.models(db),r=M2[k==='PROCEDURE'?'pr':'fn'][t];if(!r)return;const args=r.params.map(pa=>pa.mode==='IN'?'?':'@'+pa.name).join(', ');
      menuAt(b,[['Copy to editor: '+(k==='PROCEDURE'?'CALL':'SELECT'),()=>insertText(k==='PROCEDURE'?`CALL \`${db}\`.\`${t}\`(${args});\n`:`SELECT \`${db}\`.\`${t}\`(${args});\n`)],['Send to SQL Editor: Create Statement',()=>insertText(`DELIMITER $$\nDROP ${k} IF EXISTS \`${t}\`$$\n${S.routineSQL(r)}$$\nDELIMITER ;\n`)],'-',['Drop '+(k==='PROCEDURE'?'Stored Procedure':'Function')+'…',()=>confirmDlg('Drop '+k,`¿Eliminar “${t}”? No se puede deshacer.`,'Drop Now',()=>runSQL(`DROP ${k} \`${db}\`.\`${t}\``))],['Refresh All',drawNav]]);return}
    if(b.dataset.ctx==='db')menuAt(b,[['Set as Default Schema',()=>runSQL('USE '+db)],['Reverse Engineer (EER Diagram)',()=>eerTab(db)],'-',['Data Export…',()=>{ui.expDb=db;adminTab('export')}],['Copy to editor: CREATE DATABASE',()=>insertText(`CREATE DATABASE ${db};\n`)],'-',['Drop Schema…',()=>confirmDlg('Drop Schema',`¿Eliminar la base de datos “${db}” y todo su contenido? No se puede deshacer.`,'Drop Now',()=>runSQL('DROP DATABASE `'+db+'`'))],['Refresh All',drawNav]]);
    else menuAt(b,[['Select Rows - Limit 1000',()=>selectRows(db,t)],['Table Inspector',()=>{runSQL('USE '+db+';\nDESCRIBE `'+t+'`;')}],'-',['Send to SQL Editor: Create Statement',()=>{insertText(S.showCreate(db,t)+';\n')}],['Send to SQL Editor: Insert Statement',()=>{const tm=S.models(db).t[t];insertText(`INSERT INTO \`${t}\` (${tm.cols.map(c=>'`'+c.name+'`').join(', ')})\nVALUES (${tm.cols.map(()=>'?').join(', ')});\n`)}],['Send to SQL Editor: Select All Statement',()=>insertText(`SELECT * FROM \`${t}\`;\n`)],'-',['Truncate Table…',()=>confirmDlg('Truncate Table',`¿Borrar todas las filas de “${t}”?`,'Truncate',()=>runSQL(`USE ${db};\nTRUNCATE TABLE \`${t}\`;`))],['Drop Table…',()=>confirmDlg('Drop Table',`¿Eliminar la tabla “${t}”? No se puede deshacer.`,'Drop Now',()=>runSQL(`USE ${db};\nDROP TABLE \`${t}\`;`))]])})}
function selectRows(db,t){if(S.cur!==db)runSQL('USE '+db,true);let tb=st.tabs.find(x=>x.kind==='q'&&x.title===t);if(!tb){tb=addTab({kind:'q',title:t,sql:`SELECT * FROM ${db}.${t};`})}else{tb.sql=`SELECT * FROM ${db}.${t};`}ui.tab=tb.id;drawETabs();drawPane();execute(false);root.querySelector('.wb-nav').classList.remove('open')}
function insertText(s){const t=curTab();if(!t||t.kind!=='q'){const q=st.tabs.find(x=>x.kind==='q')||addTab({kind:'q',title:'Query '+nextQ(),sql:''});ui.tab=q.id;drawETabs();drawPane()}
  const ta=root.querySelector('.wb-edw textarea');if(!ta)return;const a=ta.selectionStart,b=ta.selectionEnd;ta.setRangeText(s,a,b,'end');ta.dispatchEvent(new Event('input'));ta.focus();root.querySelector('.wb-nav').classList.remove('open')}
/* ---------- pestañas del editor ---------- */
const nextQ=()=>{let n=1;while(st.tabs.some(t=>t.title==='Query '+n))n++;return n};
function addTab(t){t.id=Math.max(0,...st.tabs.map(x=>x.id))+1;st.tabs.push(t);persist();return t}
function newTab(){const t=addTab({kind:'q',title:'Query '+nextQ(),sql:''});ui.tab=t.id;ui.res=[];drawETabs();drawPane()}
function closeTab(id){const i=st.tabs.findIndex(t=>t.id===id);if(i<0)return;st.tabs.splice(i,1);if(!st.tabs.length)st.tabs.push({id:1,kind:'q',title:'Query 1',sql:''});if(ui.tab===id){ui.tab=(st.tabs[Math.max(0,i-1)]||st.tabs[0]).id;ui.res=[]}persist();drawETabs();drawPane()}
function adminTab(kind){const titles={status:'Server Status',users:'Users and Privileges',export:'Administration - Data Export',import:'Administration - Data Import/Restore',startup:'Startup / Shutdown'};let t=st.tabs.find(x=>x.kind===kind);if(!t)t=addTab({kind,title:titles[kind]});ui.tab=t.id;drawETabs();drawPane()}
function drawETabs(){const e=root.querySelector('.wb-etabs');if(!e)return;e.innerHTML='';
  for(const t of st.tabs){const b=h(`<button class="wb-tab" aria-selected="${t.id===ui.tab}">${t.kind==='q'?'<svg width="12" height="12" viewBox="0 0 12 12"><rect x="1" y="1" width="10" height="10" rx="1" fill="#fff" stroke="#888"/><path d="M3 4h6M3 6h6M3 8h4" stroke="#999"/></svg>':''}${esc(t.title)}<span class="x" title="Cerrar">×</span></button>`);
    b.onclick=ev=>{if(ev.target.classList.contains('x')){closeTab(t.id);return}if(ui.tab!==t.id){ui.tab=t.id;ui.res=t.res||[];drawETabs();drawPane()}};e.append(b)}
  const add=h('<button class="add" title="New Query Tab">+</button>');add.onclick=newTab;e.append(add)}
function drawPane(){const p=root.querySelector('.wb-pane');if(!p)return;const t=curTab();if(!t){p.innerHTML='';return}
  if(t.kind==='q')return drawQuery(p,t);if(t.kind==='eer')return drawEER(p,t);return drawAdmin(p,t)}
/* ---------- editor SQL ---------- */
function drawQuery(p,t){
  p.innerHTML=`<div class="wb-qbar"><button class="navbtn" data-a="nav" title="Esquemas">${ICON.nav}<span>Esquemas</span></button><button data-a="open" title="Open a script file in this editor">${ICON.open}</button><button data-a="save" title="Save the script to a file">${ICON.save}</button><span class="sep"></span>
    <button data-a="exec" title="Execute the selected portion of the script or everything, if there is no selection (Ctrl+Shift+Enter)">${ICON.bolt}</button><button data-a="cur" title="Execute the statement under the keyboard cursor (Ctrl+Enter)">${ICON.boltI}</button><button disabled title="Stop">${ICON.stop}</button><span class="sep"></span>
    <button data-a="auto" aria-pressed="${S.autocommit}" title="Toggle autocommit mode">${ICON.auto}</button><button data-a="commit" title="Commit the current transaction" ${S.autocommit&&!S.inTx?'disabled':''}>${ICON.commit}</button><button data-a="rb" title="Rollback the current transaction" ${S.autocommit&&!S.inTx?'disabled':''}>${ICON.rollback}</button><span class="sep"></span>
    <select data-a="lim" title="Limit rows"><option value="0">Don't Limit</option><option value="10">Limit to 10 rows</option><option value="50">Limit to 50 rows</option><option value="100">Limit to 100 rows</option><option value="200">Limit to 200 rows</option><option value="300">Limit to 300 rows</option><option value="500">Limit to 500 rows</option><option value="1000">Limit to 1000 rows</option><option value="2000">Limit to 2000 rows</option></select>
    <span class="sep"></span><button data-a="clr" title="Clear editor">${ICON.erase}</button></div>
   <div class="wb-ed"><div class="wb-gut"></div><div class="wb-edw"><pre aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Editor SQL"></textarea></div></div>
   <div class="wb-hsplit" title="Arrastra para cambiar el tamaño"></div>
   <div class="wb-res"></div>`;
  const ta=p.querySelector('textarea'),pre=p.querySelector('pre'),gut=p.querySelector('.wb-gut');
  const lim=p.querySelector('[data-a="lim"]');lim.value=String(st.ui.limit??1000);lim.onchange=()=>{st.ui.limit=+lim.value;persist()};
  ta.value=t.sql||'';
  const paint=()=>{pre.innerHTML=hl(ta.value);const n=ta.value.split('\n').length;const cl=ta.value.slice(0,ta.selectionStart).split('\n').length;let g='';for(let i=1;i<=n;i++)g+=i===cl?`<span class="cur">${i}</span>\n`:i+'\n';gut.innerHTML=g;pre.scrollTop=ta.scrollTop;pre.scrollLeft=ta.scrollLeft;gut.scrollTop=ta.scrollTop};
  ta.oninput=()=>{t.sql=ta.value;paint();persist()};ta.onscroll=()=>{pre.scrollTop=ta.scrollTop;pre.scrollLeft=ta.scrollLeft;gut.scrollTop=ta.scrollTop};
  ta.onkeyup=ta.onclick=()=>paint();
  ta.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();execute(!e.shiftKey);return}
    if(e.key==='Tab'){e.preventDefault();ta.setRangeText('    ',ta.selectionStart,ta.selectionEnd,'end');ta.dispatchEvent(new Event('input'))}
    if((e.ctrlKey||e.metaKey)&&(e.key==='t'||e.key==='T')){e.preventDefault();newTab()}};
  paint();
  p.querySelector('[data-a="exec"]').onclick=()=>execute(false);p.querySelector('[data-a="cur"]').onclick=()=>execute(true);
  p.querySelector('[data-a="open"]').onclick=openFile;p.querySelector('[data-a="save"]').onclick=saveFile;
  p.querySelector('[data-a="auto"]').onclick=toggleAuto;p.querySelector('[data-a="commit"]').onclick=()=>runSQL('COMMIT');p.querySelector('[data-a="rb"]').onclick=()=>runSQL('ROLLBACK');
  p.querySelector('[data-a="clr"]').onclick=()=>{ta.value='';ta.dispatchEvent(new Event('input'));ta.focus()};
  p.querySelector('[data-a="nav"]').onclick=()=>root.querySelector('.wb-nav').classList.toggle('open');
  // divisor arrastrable
  const sp=p.querySelector('.wb-hsplit'),res=p.querySelector('.wb-res');if(st.ui.resH)res.style.height=st.ui.resH+'px';
  sp.onpointerdown=e=>{sp.setPointerCapture(e.pointerId);const y0=e.clientY,h0=res.offsetHeight;sp.onpointermove=ev=>{const nh=Math.max(60,Math.min(p.offsetHeight-80,h0-(ev.clientY-y0)));res.style.height=nh+'px'};sp.onpointerup=()=>{sp.onpointermove=null;st.ui.resH=res.offsetHeight;persist()}};
  ui.res=t.res||ui.res||[];drawRes()}
function fitEditor(){}
function toggleAuto(){runSQL(`SET autocommit = ${S.autocommit?0:1}`,true);drawPane()}
function upperKw(){const t=curTab();if(!t||t.kind!=='q')return;t.sql=WBM.lex(t.sql).map(x=>x.t==='w'&&KW.has(x.v.toUpperCase())?x.v.toUpperCase():x.v).join('');drawPane();persist()}
function openFile(){const i=document.createElement('input');i.type='file';i.accept='.sql,.txt,text/plain';i.onchange=async()=>{const f=i.files[0];if(!f)return;const txt=await f.text();const t=addTab({kind:'q',title:f.name.replace(/\.[^.]+$/,''),sql:txt});ui.tab=t.id;drawETabs();drawPane()};i.click()}
function download(name,text,type='text/plain'){const b=new Blob([text],{type});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function saveFile(){const t=curTab();if(!t||t.kind!=='q')return;download((t.title||'script').replace(/[^\w.-]+/g,'_')+'.sql',t.sql||'')}
/* ---------- ejecutar ---------- */
function execute(current){const t=curTab();if(!t||t.kind!=='q')return;const ta=root.querySelector('.wb-edw textarea');let sql=t.sql||'';let opt={limit:+(st.ui.limit??1000),stopOnError:true};
  if(ta&&ta.selectionEnd>ta.selectionStart&&!current){sql=ta.value.slice(ta.selectionStart,ta.selectionEnd)}else if(current&&ta){opt.cursor=ta.selectionStart}
  if(!sql.trim())return;runSQL(sql,false,opt)}
function runSQL(sql,quiet,opt={limit:+(st.ui.limit??1000),stopOnError:true}){
  let res;try{res=S.run(sql,opt)}catch(e){res=[{sql,type:'err',msg:`Error Code: ${e.code||1105}. ${e.message}`,ms:0}]}
  const now=new Date();const tm=`${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;
  const rows=[];for(const r of res){const n=(ui.out.length?ui.out[ui.out.length-1].n:0)+1;
    let act=r.sql.replace(/\s+/g,' ').trim();if(r.type==='rows'&&opt.limit&&/^\s*(SELECT|WITH|\()/i.test(r.sql)&&!/\bLIMIT\b/i.test(r.sql))act+=` LIMIT 0, ${opt.limit}`;
    const o={n,tm,act,msg:r.msg,st:r.type==='err'?'err':r.warn?'warn':'ok',du:`${(r.ms/1000).toFixed(3)} sec${r.type==='rows'?' / 0.000 sec':''}`};ui.out.push(o)}
  ui.out=ui.out.slice(-200);st.ui.out=ui.out.slice(-60);
  const rs=res.filter(r=>r.type==='rows');
  if(!quiet&&rs.length){ui.res=rs;ui.resSel=0;const t=curTab();if(t&&t.kind==='q')t.res=rs}
  if(res.some(r=>r.type==='err')&&!quiet){const e=res.find(r=>r.type==='err');if(e.code===2013){srv.cfg.running=false}}
  persist();
  if(root.querySelector('.wb-conn')){drawOut();if(!quiet)drawRes();paintTree();const q=root.querySelector('.wb-qbar');if(q){const c=q.querySelector('[data-a="commit"]'),rb=q.querySelector('[data-a="rb"]'),au=q.querySelector('[data-a="auto"]');if(c){c.disabled=rb.disabled=S.autocommit&&!S.inTx;au.setAttribute('aria-pressed',S.autocommit)}}const tb=curTab();if(tb&&tb.kind!=='q'&&!quiet)drawPane()}
  return res}
function fmtVal(v,col,dec){if(v==null)return '<span class="wb-null">NULL</span>';if(v instanceof Uint8Array)return '<span class="wb-blob">BLOB</span>';
  if(typeof v==='number'){const d=dec&&dec[String(col).toLowerCase()];if(d!=null)return v.toFixed(d);if(!Number.isInteger(v)){const s=String(v);return (s.split('.')[1]||'').length>4?v.toFixed(4):s}return String(v)}
  return esc(String(v)).replace(/\n/g,'↵')}
function drawRes(){const box=root.querySelector('.wb-res');if(!box)return;const rs=ui.res||[];
  if(!rs.length){box.innerHTML='<div class="wb-rbar"><b>Result Grid</b></div><div class="wb-grid"><div class="wb-empty">Ejecuta una consulta (rayo ⚡ o Ctrl+Enter) para ver el resultado aquí.</div></div>';return}
  const sel=Math.min(ui.resSel||0,rs.length-1);const r=rs[sel];const filt=(ui.rfilter||'').toLowerCase();
  const rows=filt?r.rows.filter(row=>row.some(v=>v!=null&&String(v).toLowerCase().includes(filt))):r.rows;
  box.innerHTML=`<div class="wb-rbar"><b>Result Grid</b><span>Filter Rows:</span><input value="${esc(ui.rfilter||'')}" placeholder="Search"><span class="sp"></span><span>${rows.length} row(s)${r.limited?' (limitado)':''}</span><button data-x="csv" title="Export recordset to an external file">Export: CSV</button><button data-x="html">HTML</button><button data-x="json">JSON</button></div>
   <div class="wb-grid"><table><thead><tr><th class="rn"></th>${r.cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map((row,i)=>`<tr><td class="rn">${i+1}</td>${row.map((v,j)=>`<td class="${typeof v==='number'?'num':''}" title="${v==null?'NULL':esc(String(v instanceof Uint8Array?'BLOB':v)).slice(0,300)}">${fmtVal(v,r.cols[j],r.dec)}</td>`).join('')}</tr>`).join('')}</tbody></table>${rows.length?'':'<div class="wb-empty">0 filas.</div>'}</div>
   ${rs.length>1?`<div class="wb-rtabs">${rs.map((x,i)=>`<button data-r="${i}" aria-selected="${i===sel}">Result ${i+1}</button>`).join('')}</div>`:''}`;
  const inp=box.querySelector('.wb-rbar input');inp.oninput=()=>{ui.rfilter=inp.value;const pos=inp.selectionStart;drawRes();const n=root.querySelector('.wb-rbar input');n.focus();n.setSelectionRange(pos,pos)};
  box.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{ui.resSel=+b.dataset.r;drawRes()});
  box.querySelectorAll('td:not(.rn)').forEach(td=>td.onclick=()=>{box.querySelectorAll('td.sel').forEach(x=>x.classList.remove('sel'));td.classList.add('sel')});
  const plain=v=>v==null?'':v instanceof Uint8Array?'BLOB':String(v);
  box.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{const k=b.dataset.x;const nm='resultado_'+new Date().toISOString().slice(0,10);
    if(k==='csv')download(nm+'.csv','\ufeff'+[r.cols,...rows].map(row=>row.map(v=>{const s=plain(v);return /[",;\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}).join(',')).join('\r\n'),'text/csv');
    if(k==='json')download(nm+'.json',JSON.stringify(rows.map(row=>Object.fromEntries(r.cols.map((c,i)=>[c,row[i] instanceof Uint8Array?'BLOB':row[i]]))),null,2),'application/json');
    if(k==='html')download(nm+'.html',`<!doctype html><meta charset="utf-8"><title>Resultado</title><table border="1" cellpadding="4" style="border-collapse:collapse;font-family:sans-serif"><tr>${r.cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr>${rows.map(row=>`<tr>${row.map(v=>`<td>${esc(plain(v))}</td>`).join('')}</tr>`).join('')}</table>`,'text/html')})}
function drawOut(){const g=root.querySelector('.wb-outg');if(!g)return;const L=ui.out||[];
  g.innerHTML=`<table><thead><tr><th></th><th>#</th><th>Time</th><th>Action</th><th>Message</th><th>Duration / Fetch</th></tr></thead><tbody>${L.map(o=>`<tr class="${o.st}"><td><span class="wb-st ${o.st}">${o.st==='ok'?'✓':o.st==='err'?'✕':'!'}</span></td><td>${o.n}</td><td>${o.tm}</td><td class="ac" title="${esc(o.act)}">${esc(o.act)}</td><td class="ms">${esc(o.msg)}</td><td class="du">${o.du}</td></tr>`).join('')}</tbody></table>`;
  g.scrollTop=g.scrollHeight;g.querySelectorAll('tbody tr').forEach(tr=>tr.onclick=()=>{g.querySelectorAll('tr.sel').forEach(x=>x.classList.remove('sel'));tr.classList.add('sel')})}
/* ---------- administración ---------- */
function drawAdmin(p,t){const k=t.kind;
  if(k==='status'){const up=Math.round((Date.now()-(srv.cfg.since||Date.now()))/1000);const dbs=Object.keys(srv.dbs).length;
    p.innerHTML=`<div class="wb-admin"><h3>Server Status</h3><div class="row"><div class="wb-box" style="flex:1;min-width:240px"><div class="wb-status"><span class="wb-led ${srv.cfg.running?'':'off'}"></span><b>${srv.cfg.running?'Running':'Stopped'}</b></div>
      <dl class="wb-kv"><dt>Host:</dt><dd>LAB-PC</dd><dt>Socket:</dt><dd>MySQL</dd><dt>Port:</dt><dd>${srv.cfg.port}</dd><dt>Version:</dt><dd>${WBM.VER} (MySQL Community Server - GPL)</dd><dt>Compiled For:</dt><dd>Win64 (x86_64)</dd><dt>Configuration File:</dt><dd>C:\\ProgramData\\MySQL\\MySQL Server 8.0\\my.ini</dd><dt>Service:</dt><dd>${esc(srv.cfg.svc)}</dd><dt>Running Since:</dt><dd>${new Date(srv.cfg.since||Date.now()).toLocaleString()} (${Math.floor(up/3600)}:${String(Math.floor(up/60)%60).padStart(2,'0')})</dd></dl></div>
      <div class="wb-box" style="flex:1;min-width:240px"><h4>Available Server Features</h4><dl class="wb-kv"><dt>InnoDB:</dt><dd>On</dd><dt>Binary Log:</dt><dd>On</dd><dt>SSL Availability:</dt><dd>Off</dd><dt>Firewall:</dt><dd>Off</dd><dt>Schemas:</dt><dd>${dbs}</dd><dt>Queries:</dt><dd>${srv.q||0}</dd></dl></div></div></div>`;return}
  if(k==='startup'){p.innerHTML=`<div class="wb-admin"><h3>Startup / Shutdown MySQL Server</h3><div class="wb-box"><div class="wb-status"><span class="wb-led ${srv.cfg.running?'':'off'}"></span>The database server instance is <b>${srv.cfg.running?'running':'stopped'}</b></div>
      <div><button class="wb-btn pri" data-a="tg">${srv.cfg.running?'Stop Server':'Start Server'}</button></div><p style="margin:0;font-size:12.5px;color:#555">If you stop the server, neither you nor your applications can use the database and all current connections will be closed.</p></div>
      <h4>Startup Message Log</h4><div class="wb-log" data-log>${esc((st.ui.slog||[]).join('\n'))||'—'}</div></div>`;
    p.querySelector('[data-a="tg"]').onclick=()=>{const on=!srv.cfg.running;const ts=()=>new Date().toISOString();const L=st.ui.slog=st.ui.slog||[];
      if(on)L.push(`${ts()} 0 [System] [MY-010116] [Server] C:\\Program Files\\MySQL\\MySQL Server 8.0\\bin\\mysqld.exe (mysqld ${WBM.VER}) starting as process ${2000+Math.floor(Math.random()*8000)}`,`${ts()} 1 [System] [MY-013576] [InnoDB] InnoDB initialization has started.`,`${ts()} 1 [System] [MY-013577] [InnoDB] InnoDB initialization has ended.`,`${ts()} 0 [System] [MY-010931] [Server] C:\\Program Files\\MySQL\\MySQL Server 8.0\\bin\\mysqld.exe: ready for connections. Version: '${WBM.VER}'  socket: ''  port: ${srv.cfg.port}  MySQL Community Server - GPL.`);
      else L.push(`${ts()} 0 [System] [MY-013172] [Server] Received SHUTDOWN from user root. Shutting down mysqld (Version: ${WBM.VER}).`,`${ts()} 0 [System] [MY-010910] [Server] C:\\Program Files\\MySQL\\MySQL Server 8.0\\bin\\mysqld.exe: Shutdown complete (mysqld ${WBM.VER})  MySQL Community Server - GPL.`);
      st.ui.slog=L.slice(-40);toggleServer(on);drawPane()};return}
  if(k==='users'){const us=Object.entries(srv.users).filter(([k2,x])=>!x.hidden);const sel=ui.usel&&srv.users[ui.usel]?ui.usel:us[0][0];ui.usel=sel;const x=srv.users[sel];
    let lines=[];try{lines=S.grantLines(x)}catch{}
    p.innerHTML=`<div class="wb-admin"><h3>Users and Privileges</h3><div class="row"><div class="wb-box"><h4>User Accounts</h4><div class="wb-list"><table><tr><th>User</th><th>From Host</th></tr>${us.map(([k2,u])=>`<tr data-u="${esc(k2)}" class="${k2===sel?'sel':''}"><td>${esc(u.user)}${u.isRole?' <i style="color:#888">(rol)</i>':''}</td><td>${esc(u.host)}</td></tr>`).join('')}</table></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="wb-btn" data-a="add">Add Account</button><button class="wb-btn" data-a="del" ${x.sys?'disabled':''}>Delete</button><button class="wb-btn" data-a="ref">Refresh</button></div></div>
      <div class="wb-box" style="flex:1;min-width:260px"><h4>Details for account ${esc(x.user)}@${esc(x.host)}</h4><dl class="wb-kv"><dt>Login Name:</dt><dd>${esc(x.user)}</dd><dt>Limit to Hosts Matching:</dt><dd>${esc(x.host)}</dd><dt>Authentication Type:</dt><dd>caching_sha2_password</dd><dt>Password:</dt><dd>${x.isRole?'—':x.pass?'••••••••':'(sin contraseña)'}</dd>
        <dt>Account locked:</dt><dd>${x.opts.locked||x.isRole?'Yes':'No'}</dd><dt>Password expires:</dt><dd>${x.opts.lifetime?`every ${x.opts.lifetime} days`:x.opts.expired?'expired':'default policy'}</dd><dt>Failed logins until lock:</dt><dd>${x.opts.fla||'—'}${x.opts.fla?` (lock ${x.opts.plt===-1?'unbounded':x.opts.plt+' day(s)'})`:''}</dd><dt>Roles:</dt><dd>${x.roles.length?esc(x.roles.join(', ')):'—'}${x.defroles.length?' · default: '+esc(x.defroles.join(', ')):''}</dd></dl>
        <h4>Schema Privileges (SHOW GRANTS)</h4><div class="wb-log">${esc(lines.join('\n'))}</div><p style="margin:0;font-size:12px;color:#666">Para dar o quitar privilegios usa GRANT y REVOKE en el editor SQL.</p></div></div></div>`;
    p.querySelectorAll('[data-u]').forEach(tr=>tr.onclick=()=>{ui.usel=tr.dataset.u;drawPane()});
    p.querySelector('[data-a="ref"]').onclick=()=>drawPane();
    p.querySelector('[data-a="del"]').onclick=()=>confirmDlg('Delete Account',`¿Eliminar la cuenta ${x.user}@${x.host}?`,'Delete',()=>{runSQL(`DROP ${x.isRole?'ROLE':'USER'} '${x.user}'@'${x.host}'`,true);ui.usel=null;drawPane()});
    p.querySelector('[data-a="add"]').onclick=()=>{const d=modal(`<div class="wb-dlgh">Add Account</div><div class="wb-dlgb"><div class="wb-form"><label for="un">Login Name:</label><input id="un"><label for="uh">Limit to Hosts Matching:</label><input id="uh" value="localhost"><label for="up">Password:</label><input id="up" type="password" autocomplete="new-password"><label for="up2">Confirm Password:</label><input id="up2" type="password" autocomplete="new-password"></div><div class="wb-err" data-e></div></div><div class="wb-dlgf"><button class="wb-btn" data-x>Cancel</button><button class="wb-btn pri" data-ok>Apply</button></div>`);
      d.querySelector('[data-x]').onclick=closeModal;d.querySelector('[data-ok]').onclick=()=>{const u=d.querySelector('#un').value.trim(),hh=d.querySelector('#uh').value.trim()||'%',p1=d.querySelector('#up').value,p2=d.querySelector('#up2').value;if(!u){d.querySelector('[data-e]').textContent='Escribe el nombre de la cuenta.';return}if(p1!==p2){d.querySelector('[data-e]').textContent='Las contraseñas no coinciden.';return}
        const r=runSQL(`CREATE USER '${u.replace(/'/g,"''")}'@'${hh.replace(/'/g,"''")}' IDENTIFIED BY '${p1.replace(/'/g,"''")}'`,true);if(r[0]&&r[0].type==='err'){d.querySelector('[data-e]').textContent=r[0].msg;return}closeModal();ui.usel=`${u}@${hh}`;drawPane()}};return}
  if(k==='export'){const dbs=Object.keys(srv.dbs).sort().filter(d=>S.isRoot()||S.anyPriv(d));const sdb=ui.expDb&&srv.dbs[ui.expDb]?ui.expDb:dbs[0];ui.expDb=sdb;const tabs=sdb?Object.keys(srv.dbs[sdb].models.t).sort():[];
    const d=new Date();const fn=`Dump${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}.sql`;
    p.innerHTML=`<div class="wb-admin"><h3>Data Export</h3><h4>Tables to Export</h4><div class="row"><div class="wb-list"><table><tr><th>Exp</th><th>Schema</th></tr>${dbs.map(x=>`<tr data-d="${esc(x)}" class="${x===sdb?'sel':''}"><td><input type="checkbox" ${x===sdb?'checked':''} disabled></td><td>${esc(x)}</td></tr>`).join('')||'<tr><td colspan="2">No hay bases de datos</td></tr>'}</table></div>
      <div class="wb-list"><table><tr><th>Exp</th><th>Schema Objects</th></tr>${tabs.map(x=>`<tr><td><label><input type="checkbox" data-t="${esc(x)}" checked></label></td><td>${esc(x)}</td></tr>`).join('')||'<tr><td colspan="2">(sin tablas)</td></tr>'}</table></div></div>
      <div class="wb-form"><label>Dump:</label><select data-o><option value="all">Dump Structure and Data</option><option value="none">Dump Structure Only</option><option value="only">Dump Data Only</option></select>
       <span></span><label><input type="checkbox" data-trg checked> Dump Triggers</label><span></span><label><input type="checkbox" data-rtn> Dump Stored Procedures and Functions</label><span></span><label><input type="checkbox" data-cs checked> Include Create Schema</label>
       <label>Export to Self-Contained File:</label><input value="C:\\Users\\alumno\\Documents\\dumps\\${fn}" data-fn></div>
      <div><button class="wb-btn pri" data-a="go" ${sdb?'':'disabled'}>Start Export</button></div><h4>Export Progress</h4><div class="wb-log" data-log>—</div></div>`;
    p.querySelectorAll('[data-d]').forEach(tr=>tr.onclick=()=>{ui.expDb=tr.dataset.d;drawPane()});
    p.querySelector('[data-a="go"]').onclick=()=>{const tabsSel=[...p.querySelectorAll('[data-t]')].filter(c=>c.checked).map(c=>c.dataset.t);const opt={tables:tabsSel,data:p.querySelector('[data-o]').value,triggers:p.querySelector('[data-trg]').checked,routines:p.querySelector('[data-rtn]').checked,schema:p.querySelector('[data-cs]').checked};
      const txt=S.dump(sdb,opt);const name=p.querySelector('[data-fn]').value.split(/[\\/]/).pop()||fn;download(name,txt,'application/sql');
      const now=new Date().toLocaleTimeString();p.querySelector('[data-log]').textContent=`${now} Dumping ${sdb} (${tabsSel.join(', ')})\nRunning: mysqldump.exe --defaults-file="...\\tmp.cnf"  --host=127.0.0.1 --port=${srv.cfg.port} --default-character-set=utf8 --user=${S.user.user} --protocol=tcp --routines --events "${sdb}"\n${now} Export of ${name} has finished`;
      ui.out.push({n:(ui.out.length?ui.out[ui.out.length-1].n:0)+1,tm:now,act:`Data Export: ${sdb}`,msg:`Export of ${name} has finished`,st:'ok',du:'0.050 sec'});drawOut()};return}
  if(k==='import'){const dbs=Object.keys(srv.dbs).sort();
    p.innerHTML=`<div class="wb-admin"><h3>Data Import</h3><div class="wb-box"><h4>Import Options</h4><div class="wb-form"><label>Import from Self-Contained File:</label><input type="file" accept=".sql,text/plain" data-f>
      <label>Default Target Schema:</label><select data-s><option value="">(usar el que indique el archivo)</option>${dbs.map(x=>`<option>${esc(x)}</option>`).join('')}</select></div>
      <p style="margin:0;font-size:12px;color:#666">El archivo de respaldo (.sql) se ejecuta completo, como hace Workbench. Si indica CREATE DATABASE y USE, se restaura en esa base.</p></div>
      <div><button class="wb-btn pri" data-a="go">Start Import</button></div><h4>Import Progress</h4><div class="wb-log" data-log>—</div></div>`;
    p.querySelector('[data-a="go"]').onclick=async()=>{const f=p.querySelector('[data-f]').files[0];const lg=p.querySelector('[data-log]');if(!f){lg.textContent='Elige primero el archivo .sql.';return}
      const txt=await f.text();const sc=p.querySelector('[data-s]').value;const now=new Date().toLocaleTimeString();
      const res=runSQL((sc?`USE \`${sc}\`;\n`:'')+txt,true,{stopOnError:true});const er=res.find(r=>r.type==='err');
      lg.textContent=`${now} Restoring ${f.name}\nRunning: mysql.exe --defaults-file="...\\tmp.cnf" --protocol=tcp --host=127.0.0.1 --user=${S.user.user} --port=${srv.cfg.port} --default-character-set=utf8 --comments < "${f.name}"\n`+(er?`ERROR ${er.msg.replace('Error Code: ','')}\n\nOperation failed with exitcode 1\n${now} Import of ${f.name} has finished with 1 errors`:`${res.length} statements executed\n${now} Import of ${f.name} has finished`);
      drawNav()};return}
  p.innerHTML='<div class="wb-admin">—</div>'}
/* ---------- ingeniería inversa: diagrama ---------- */
function reverseDlg(){const dbs=Object.keys(srv.dbs).sort();if(!dbs.length){alertDlg('Reverse Engineer Database','No hay bases de datos para diagramar.');return}
  const d=modal(`<div class="wb-dlgh">Reverse Engineer Database</div><div class="wb-dlgb"><div style="font-size:12.5px">Select the schemas you want to include:</div><div class="wb-form"><label>Schema:</label><select data-s>${dbs.map(x=>`<option ${x===S.cur?'selected':''}>${esc(x)}</option>`).join('')}</select></div></div><div class="wb-dlgf"><button class="wb-btn" data-x>Cancel</button><button class="wb-btn pri" data-ok>Execute &gt;</button></div>`);
  d.querySelector('[data-x]').onclick=closeModal;d.querySelector('[data-ok]').onclick=()=>{const db=d.querySelector('[data-s]').value;closeModal();eerTab(db)}}
function eerTab(db){let t=st.tabs.find(x=>x.kind==='eer'&&x.db===db);if(!t)t=addTab({kind:'eer',db,title:`EER Diagram (${db})`,pos:{}});ui.tab=t.id;drawETabs();drawPane();root.querySelector('.wb-nav').classList.remove('open')}
function drawEER(p,t){const M=S.models(t.db);if(!M){p.innerHTML='<div class="wb-admin">La base ya no existe.</div>';return}
  const tabs=Object.values(M.t);const W=210,RH=18,HH=24;const pos=t.pos=t.pos||{};
  const cols=Math.max(1,Math.ceil(Math.sqrt(tabs.length)));tabs.forEach((tm,i)=>{if(!pos[tm.name])pos[tm.name]={x:30+(i%cols)*(W+90),y:30+Math.floor(i/cols)*230}});
  const hgt=tm=>HH+tm.cols.length*RH+8;
  p.innerHTML=`<div class="wb-qbar"><button class="navbtn" data-a="nav">${ICON.nav}<span>Esquemas</span></button><span style="padding:0 6px;font-size:12px">Diagrama obtenido de la base <b>${esc(t.db)}</b> (ingeniería inversa). Arrastra las tablas para acomodarlas.</span><span class="sep"></span><button data-a="png" title="Exportar como imagen SVG">Exportar SVG</button><button data-a="re" title="Volver a leer la base">⟳ Actualizar</button></div><div class="wb-eer"></div>`;
  p.querySelector('[data-a="nav"]').onclick=()=>root.querySelector('.wb-nav').classList.toggle('open');p.querySelector('[data-a="re"]').onclick=()=>drawPane();
  const box=p.querySelector('.wb-eer');
  const render=()=>{const maxX=Math.max(600,...tabs.map(tm=>pos[tm.name].x+W+40)),maxY=Math.max(400,...tabs.map(tm=>pos[tm.name].y+hgt(tm)+40));
    let rel='';for(const tm of tabs)for(const f of tm.fks){const pt=M.t[f.rt];if(!pt)continue;const a=pos[tm.name],b=pos[pt.name];const ident=tm.pk&&f.cols.every(c=>tm.pk.includes(c));
      const ay=a.y+HH+RH*Math.max(0,tm.cols.findIndex(c=>c.name===f.cols[0]))+RH/2,by=b.y+HH+RH*Math.max(0,pt.cols.findIndex(c=>c.name===f.rc[0]))+RH/2;
      let x1,x2,s1,s2;if(a.x+W<b.x){x1=a.x+W;x2=b.x;s1=1;s2=-1}else if(b.x+W<a.x){x1=a.x;x2=b.x+W;s1=-1;s2=1}else{x1=a.x+W;x2=b.x+W;s1=1;s2=1}
      if(pt===tm){x1=a.x+W;x2=a.x+W;s1=1;s2=1}
      const mx=s1===s2?Math.max(x1,x2)+30:(x1+x2)/2;
      // muchos (pata de gallo) en la hija; uno (dos rayas) en la madre
      const cf=`M${x1+s1*14} ${ay} L${x1} ${ay-6} M${x1+s1*14} ${ay} L${x1} ${ay+6} M${x1+s1*14} ${ay} L${x1} ${ay} M${x1+s1*18} ${ay-6} v12`;
      const one=`M${x2+s2*8} ${by-6} v12 M${x2+s2*13} ${by-6} v12`;
      rel+=`<path class="rel ${ident?'':'nid'}" d="M${x1+s1*14} ${ay} H${mx} V${by} H${x2}"/><path class="rel" d="${cf}"/><path class="rel" d="${one}"/>`}
    let tb='';for(const tm of tabs){const q=pos[tm.name];const fk=new Set(tm.fks.flatMap(x=>x.cols));
      tb+=`<g class="tb" data-t="${esc(tm.name)}" transform="translate(${q.x},${q.y})"><rect class="b" width="${W}" height="${hgt(tm)}" rx="3"/><rect class="h" width="${W}" height="${HH}" rx="3"/><rect class="h" y="${HH-4}" width="${W}" height="4"/>
        <text class="tn" x="8" y="16">${esc(tm.name)}</text>${tm.cols.map((c,i)=>{const y=HH+i*RH+13;const pk=tm.pk&&tm.pk.includes(c.name);
          const ic=pk?`<circle cx="12" cy="${y-4}" r="3.6" fill="#f6c343" stroke="#b8860b"/><path d="M15 ${y-4}h5" stroke="#b8860b" stroke-width="1.6"/>`:`<path d="M14 ${y-9}l5 5-5 5-5-5z" fill="${fk.has(c.name)?'#e05252':c.nn?'#5d8fd6':'#fff'}" stroke="${fk.has(c.name)?'#9e2f2f':'#2f5f9e'}"/>`;
          return `${ic}<text x="26" y="${y}">${esc(c.name)} <tspan class="ty">${esc(WBM.typeStr(c).toUpperCase())}</tspan></text>`}).join('')}</g>`}
    box.innerHTML=`<svg width="${maxX}" height="${maxY}" xmlns="http://www.w3.org/2000/svg">${rel}${tb}</svg>${tabs.length?'':'<div class="wb-empty">La base no tiene tablas.</div>'}`;
    box.querySelectorAll('.tb').forEach(g=>{g.onpointerdown=e=>{e.preventDefault();g.setPointerCapture(e.pointerId);const n=g.dataset.t;const x0=e.clientX,y0=e.clientY,p0={...pos[n]};
      g.onpointermove=ev=>{pos[n]={x:Math.max(0,p0.x+ev.clientX-x0),y:Math.max(0,p0.y+ev.clientY-y0)};g.setAttribute('transform',`translate(${pos[n].x},${pos[n].y})`)};
      g.onpointerup=()=>{g.onpointermove=null;persist();render()}}})};
  render();
  p.querySelector('[data-a="png"]').onclick=()=>{const svg=box.querySelector('svg').cloneNode(true);const css=`<style>text{font:12px sans-serif;fill:#222}.tn{font-weight:700}.ty{fill:#888;font-size:11px}.rel{fill:none;stroke:#3d5a80;stroke-width:1.4}.nid{stroke-dasharray:5 4}rect.h{fill:#86a8d4}rect.b{fill:#fff;stroke:#8aa0bd}</style>`;svg.insertAdjacentHTML('afterbegin',css);download(`EER_${t.db}.svg`,svg.outerHTML,'image/svg+xml')}}
return {mount,listo,actual,consulta};
})();

if(document.getElementById("wbHost"))WBUI.mount(document.getElementById("wbHost"));

