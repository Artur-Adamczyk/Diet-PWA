const PL=[{id:'r3k',name:'Respo 3000 kcal',D:['a','b','c','d','e','f','g'].map(x=>[1,2,3,4].map(n=>x+n))}];
const SL=['Śniadanie (Posiłek 1) · 7–10','Posiłek 2 · 12–15','Posiłek 3 · 17–20','Przekąska · dowolna pora'];
const $=q=>document.querySelector(q);
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const add=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return iso(d)};
const today=iso(new Date());
const WD=['niedziela','poniedziałek','wtorek','środa','czwartek','piątek','sobota'];
const fd=s=>{const d=new Date(s+'T12:00:00');return WD[d.getDay()]+', '+String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')};
let S={v:'plan',date:today,cal:{},s:{},c:{},w:{},k:{},f:{},sf:add(today,-6),st:today,from:today,to:add(today,2),ap:'r3k'},X={};
try{Object.assign(S,JSON.parse(localStorage.getItem('dieta2')||'{}'))}catch(e){}
S.date=today;if(S.v!='shop')S.v='plan';
const sv=()=>{try{localStorage.setItem('dieta2',JSON.stringify(S))}catch(e){}};
const PD=p=>PL.find(x=>x.id==p)||PL[0];
const mid=(d,i)=>S.s[d+'|'+i]||PD(S.cal[d].p).D[S.cal[d].d][i];
const pool=(p,i)=>{const D=PD(p).D;return i==1||i==2?D.flatMap(r=>[r[1],r[2]]):D.map(r=>r[i])};
const ing=id=>M[id][5].split(';').map(s=>{const m=s.match(/^(.*) ([\d.]+)$/);return[m[1],+m[2]]});
const fg=g=>g>=1000?+(g/1000).toFixed(2)+' kg':+g.toFixed(1)+' g';
function plan(){
 const dt=S.date,a=S.cal[dt];
 const nav=`<div class="nav"><button data-a="dn" data-n="-1" aria-label="Poprzedni dzień">‹</button><div class="g" style="text-align:center"><b>${fd(dt)}${dt==today?' · dziś':''}</b><small>${a?PD(a.p).name+' · Dzień '+(a.d+1):'brak przypisanego dnia planu'}</small></div><button data-a="dn" data-n="1" aria-label="Następny dzień">›</button></div><div class="row" style="margin:8px 0"><input type="date" value="${dt}" data-a="dpick" aria-label="Wybierz datę"><button class="lnk" data-a="dn" data-n="0">Dziś</button></div>`;
 const ass=`<details class="card"${a?'':' open'}><summary><b>Przypisanie dnia planu</b></summary><div class="row" style="margin-top:10px"><select data-a="ap" aria-label="Plan">${PL.map(p=>`<option value="${p.id}"${p.id==S.ap?' selected':''}>${p.name}</option>`).join('')}</select><select data-a="asg" aria-label="Dzień planu"><option value="">Wybierz dzień…</option>${PD(S.ap).D.map((_,i)=>`<option value="${i}"${a&&a.p==S.ap&&a.d==i?' selected':''}>Dzień ${i+1}</option>`).join('')}</select></div><div class="row"><button class="chg" data-a="fill">Wypełnij kolejne 7 dni</button>${a?'<button class="chg" data-a="clr">Usuń przypisanie</button>':''}</div></details>`;
 if(!a)return nav+'<p class="note">Wybierz plan i dzień planu poniżej, aby zobaczyć jadłospis na ten dzień.</p>'+ass;
 let k=0,b=0,w=0,t=0,tk=0,tb=0,tw=0,tt=0;
 const cards=[0,1,2,3].map(i=>{
  const id=mid(dt,i),m=M[id],on=S.c[dt+'|'+i],ex=!!X[dt+'|'+i];
  tk+=m[1];tb+=m[2];tw+=m[3];tt+=m[4];
  if(on){k+=m[1];b+=m[2];w+=m[3];t+=m[4]}
  const po=X['p'+dt+'|'+i],fv=p=>!!S.f[p],pl=pool(a.p,i),opt=p=>`<div class="orow"><button class="opt ${p==id?'cur':''}" data-a="set" data-i="${i}" data-id="${p}"><b>${M[p][0]}</b><small>${M[p][1]} kcal · B ${M[p][2]} · W ${M[p][3]} · T ${M[p][4]}</small></button><button class="star ${fv(p)?'on':''}" data-a="fav" data-id="${p}" aria-label="Ulubione">${fv(p)?'★':'☆'}</button></div>`,opts=`<button class="chg" data-a="pk" data-i="${i}">${po?'Zamknij wybór':'Zmień danie'}</button>`+(po?`<div class="pick">${pl.some(fv)?'<h3>★ Ulubione</h3>'+pl.filter(fv).map(opt).join('')+'<h3>Wszystkie</h3>':''}${pl.map(opt).join('')}</div>`:'');
  return `<div class="card ${on?'done':''}"><div class="row"><button class="ck" data-a="chk" data-i="${i}" aria-label="Zjedzone">${on?'✓':''}</button><div class="g"><small>${SL[i]}</small><b>${m[0]}</b><small>${m[1]} kcal · B ${m[2]} · W ${m[3]} · T ${m[4]}</small></div><button class="star ${S.f[id]?'on':''}" data-a="fav" data-id="${id}" aria-label="Ulubione">${S.f[id]?'★':'☆'}</button><button class="lnk" data-a="exp" data-i="${i}" aria-label="Składniki i przepis">${ex?'▲':'▼'}</button></div>${ex?`<h3>Składniki</h3><ul>${ing(id).map(x=>`<li><span>${x[0]}</span><span>${fg(x[1])}</span></li>`).join('')}</ul><h3>Jak zrobić</h3><ol>${R[id].split('|').map(s=>`<li>${s}</li>`).join('')}</ol>`:''}${opts}</div>`}).join('');
 const wm=S.w[dt]||0;
 return nav+`<div class="card"><div class="row"><b style="flex:1">${k} / ${tk} kcal</b><small>${Math.round(k/tk*100)}%</small></div><div class="bar"><i style="width:${k/tk*100}%"></i></div><div class="mac"><span>B ${b}/${tb} g</span><span>W ${w}/${tw} g</span><span>T ${t}/${tt} g</span></div><div class="water"><button data-a="w" data-n="-250" aria-label="Mniej wody">−</button><div class="bar"><i style="width:${Math.min(100,wm/26)}%"></i></div><button data-a="w" data-n="250" aria-label="Więcej wody">+</button></div><small>Woda: ${(wm/1000).toFixed(2)} / 2,6 l (+ szklanka 250 ml)</small></div>`+cards+`<p><button class="lnk" data-a="reset">Wyczyść odhaczenia tego dnia</button> <button class="lnk" data-a="rs">Przywróć oryginalny jadłospis dnia</button></p>`+ass}
function shop(){
 const tot={};let miss=0,ok=0;
 for(let d=S.from,g=0;d<=S.to&&g<62;d=add(d,1),g++){if(!S.cal[d]){miss++;continue}ok++;[0,1,2,3].forEach(i=>ing(mid(d,i)).forEach(([n,q])=>tot[n]=(tot[n]||0)+q))}
 const all=Object.entries(tot).sort((x,y)=>x[0].localeCompare(y[0],'pl'));
 const row=([n,q])=>`<label class="it ${S.k[n]?'k':''}"><input type="checkbox" data-a="k" data-n="${n}" ${S.k[n]?'checked':''}><span>${n}</span><small>${fg(q)}</small></label>`;
 return `<div class="card"><b>Okres zakupów</b><div class="row" style="margin-top:8px"><input type="date" data-a="from" value="${S.from}" aria-label="Od"><input type="date" data-a="to" value="${S.to}" aria-label="Do"></div><div class="chips" style="margin:8px 0"><button data-a="qr" data-n="3">3 dni od dziś</button><button data-a="qr" data-n="7">7 dni od dziś</button></div><small>Dni z planem: ${ok}${miss?` · bez przypisanego planu (pominięte): ${miss}`:''}</small></div>
 ${ok?`<h3>Główne produkty</h3>${all.filter(x=>x[1]>=30).map(row).join('')}<h3>Przyprawy i dodatki</h3>${all.filter(x=>x[1]<30).map(row).join('')}<p><button class="lnk" data-a="rk">Odznacz wszystko</button></p>`:'<p class="note">W tym okresie nie ma dni z przypisanym planem. Przypisz je w zakładce Plan dnia.</p>'}`}
function sum0(){
 let days=0,td=0,em=0,pm=0,k=0,b=0,w=0,t=0,pk=0,wd=0,wt=0;const rows=[],cnt={};
 for(let d=S.sf,g=0;d<=S.st&&d<=today&&g<93;d=add(d,1),g++){
  const a=S.cal[d];if(!a)continue;days++;let dk=0,dm=[];
  [0,1,2,3].forEach(i=>{const id=mid(d,i),m=M[id];pm++;pk+=m[1];
   if(S.c[d+'|'+i]){em++;k+=m[1];b+=m[2];w+=m[3];t+=m[4];dk+=m[1];dm.push(m[0]);cnt[id]=(cnt[id]||0)+1}});
  if(dm.length)td++;if(S.w[d]){wd++;wt+=S.w[d]}rows.push([d,dk,dm])}
 const av=x=>td?Math.round(x/td):0;
 const top=Object.entries(cnt).sort((x,y)=>y[1]-x[1]).slice(0,5);
 return `<div class="card"><b>Zakres dat</b><div class="row" style="margin-top:8px"><input type="date" data-a="sf" value="${S.sf}" aria-label="Od"><input type="date" data-a="st" value="${S.st}" aria-label="Do"></div><div class="chips" style="margin-top:8px"><button data-a="sr" data-n="1">Dziś</button><button data-a="sr" data-n="7">7 dni</button><button data-a="sr" data-n="30">30 dni</button></div><small>Liczone są dni z przypisanym planem, do dziś.</small></div>`+(days?`<div class="card"><div class="sg"><div><small>Zjedzone posiłki</small><b>${em} / ${pm}</b><small>${pm?Math.round(em/pm*100):0}% planu</small></div><div><small>Kalorie zjedzone</small><b>${k} kcal</b><small>z ${pk} zaplanowanych</small></div><div><small>Średnio dziennie</small><b>${av(k)} kcal</b><small>w ${td} dniach z odhaczeniami</small></div><div><small>Woda średnio</small><b>${wd?(wt/wd/1000).toFixed(1):'0'} l</b><small>cel 2,6 l</small></div></div><div class="mac" style="margin-top:10px"><span>B ${b} g (śr. ${av(b)})</span><span>W ${w} g (śr. ${av(w)})</span><span>T ${t} g (śr. ${av(t)})</span></div></div>`+(top.length?`<h3>Najczęściej zjadane</h3>`+top.map(([id,c])=>`<div class="it"><span>${M[id][0]}</span><small>${c}×</small></div>`).join(''):'')+`<h3>Dzień po dniu</h3>`+rows.slice().reverse().map(([d,dk,dm])=>`<div class="card"><div class="dr"><b>${fd(d)}</b><span>${dk} kcal</span></div><small>${dm.length?dm.join(' · '):'nic nie odhaczono'}</small></div>`).join(''):'<p class="note">W tym zakresie nie ma dni z przypisanym planem (liczone są tylko dni do dziś).</p>')}
function r(){if(LK){lockUI();return}$('#app').innerHTML=S.v=='shop'?shop():S.v=='sum'?sum():plan();$('#t1').classList.toggle('on',S.v!='shop'&&S.v!='sum');$('#t3').classList.toggle('on',S.v=='sum');$('#t2').classList.toggle('on',S.v=='shop');sv()}
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-a]');if(!t||t.tagName=='SELECT'||t.tagName=='INPUT')return;
 const a=t.dataset.a,i=+t.dataset.i,dt=S.date,n=+t.dataset.n,as=S.cal[dt];
 if(a=='tab')S.v=t.dataset.v;
 if(a=='dn')S.date=n?add(dt,n):today;
 if(a=='chk')S.c[dt+'|'+i]=!S.c[dt+'|'+i];
 if(a=='exp')X[dt+'|'+i]=!X[dt+'|'+i];
 if(a=='w')S.w[dt]=Math.max(0,(S.w[dt]||0)+n);
 if(a=='reset'){[0,1,2,3].forEach(j=>delete S.c[dt+'|'+j]);S.w[dt]=0}
 if(a=='rs')[0,1,2,3].forEach(j=>delete S.s[dt+'|'+j]);
 if(a=='pk')X['p'+dt+'|'+i]=!X['p'+dt+'|'+i];
 if(a=='set'){S.s[dt+'|'+i]=t.dataset.id;X['p'+dt+'|'+i]=false}
 if(a=='rk')S.k={};if(a=='sr'){S.st=today;S.sf=add(today,1-n)}if(a=='fav')S.f[t.dataset.id]=!S.f[t.dataset.id];
 if(a=='qr'){S.from=today;S.to=add(today,n-1)}
 if(a=='fill'){const p=as?as.p:S.ap,L=PD(p).D.length,st=as?as.d:0;for(let q=0;q<7;q++)S.cal[add(dt,q)]={p,d:(st+q)%L}}
 if(a=='clr')delete S.cal[dt];
 r()});
document.addEventListener('change',e=>{
 const t=e.target,a=t.dataset.a;
 if(a=='dpick'&&t.value)S.date=t.value;
 if(a=='ap')S.ap=t.value;
 if(a=='asg'&&t.value!==''){S.cal[S.date]={p:S.ap,d:+t.value};[0,1,2,3].forEach(j=>delete S.s[S.date+'|'+j])}
 if(a=='from'&&t.value)S.from=t.value;
 if(a=='to'&&t.value)S.to=t.value;if(a=='sf'&&t.value)S.sf=t.value;if(a=='st'&&t.value)S.st=t.value;
 if(a=='k')S.k[t.dataset.n]=t.checked;
 r()});

function sum(){return sum0()+pinCard()+`<div class="card"><b>Kopia zapasowa</b><p class="note" style="margin:6px 0 10px">Zapisz dane (kalendarz, odhaczenia, zmiany dań, ulubione) do pliku albo wczytaj je z pliku, np. po zmianie telefonu.</p><button class="chg" data-a="bx">Eksportuj dane do pliku</button><label class="chg" style="display:block;text-align:center;margin-top:10px">Importuj z pliku<input type="file" accept="application/json,.json" data-a="bi" style="display:none"></label></div>`}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a="bx"]');if(!t)return;
 const u=URL.createObjectURL(new Blob([JSON.stringify({app:'dieta',v:2,s:S})],{type:'application/json'}));
 const l=document.createElement('a');l.href=u;l.download='dieta-kopia-'+today+'.json';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.a!='bi'||!t.files[0])return;
 const f=t.files[0],rd=new FileReader();
 rd.onload=()=>{try{const j=JSON.parse(rd.result);if(!j||j.app!='dieta'||!j.s||!j.s.cal)throw 0;
  if(!confirm('Zastąpić obecne dane danymi z pliku?'))return;
  S=Object.assign(S,j.s);S.date=today;S.v='sum';r();alert('Dane zostały wczytane.')}catch(x){alert('Nieprawidłowy plik kopii zapasowej.')}};
 rd.readAsText(f)});
// ---- Blokada PIN (ochrona przed zerknięciem, nie prawdziwe szyfrowanie) ----
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
const ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const hp=async(pin,salt)=>{const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:150000},k,256))};
const getPin=()=>{try{return JSON.parse(localStorage.getItem('dieta_pin'))}catch(e){return null}};
const getFail=()=>{try{return JSON.parse(localStorage.getItem('dieta_fail'))||{n:0,u:0}}catch(e){return{n:0,u:0}}};
const setFail=o=>{try{localStorage.setItem('dieta_fail',JSON.stringify(o))}catch(e){}};
const okPin=async p=>{const o=getPin();if(!o)return true;const a=b64(await hp(p,ub64(o.s))),b=o.h;if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0};
let LK=!!getPin(),hid=0;
function lockUI(){let e=$('#lock');if(!e){e=document.createElement('div');e.id='lock';document.body.appendChild(e)}
 const w=Math.ceil((getFail().u-Date.now())/1000);
 e.innerHTML=`<div class="lk"><h1>Mój plan diety</h1><p class="note">Aplikacja jest zablokowana.</p><input data-pin id="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="PIN" aria-label="PIN"><button class="chg" data-p="unlock">Odblokuj</button><p id="lkmsg" class="note">${w>0?'Za dużo prób. Spróbuj za '+w+' s.':''}</p><button class="lnk" data-p="forgot">Nie pamiętam PIN-u</button></div>`;
 $('#app').innerHTML='';setTimeout(()=>{const p=$('#pin');p&&p.focus()},50)}
async function tryUnlock(){const f=getFail();if(Date.now()<f.u){lockUI();return}
 const v=$('#pin').value;
 if(!(await okPin(v))){const n=f.n+1;setFail({n,u:n>=3?Date.now()+Math.min(300,15*(n-2))*1000:0});lockUI();if(n<3)$('#lkmsg').textContent='Błędny PIN.';return}
 setFail({n:0,u:0});LK=false;const e=$('#lock');if(e)e.remove();r()}
function pinCard(){const has=!!getPin(),ok=window.crypto&&crypto.subtle;
 return `<div class="card"><b>Blokada PIN</b><p class="note" style="margin:6px 0 4px">${!ok?'Blokada PIN wymaga bezpiecznego połączenia (https).':has?'PIN jest włączony. Aplikacja blokuje się po zamknięciu na ponad minutę. To ochrona przed zerknięciem, nie przed osobą techniczną.':'Ustaw PIN (4–8 cyfr), aby chronić dane przed zerknięciem. To ochrona przed przypadkową osobą, nie przed kimś, kto zna się na przeglądarkach. Kopia zapasowa nie jest chroniona PIN-em.'}</p>${!ok?'':has?`<button class="chg" data-p="now">Zablokuj teraz</button><input class="pi" data-pin id="opin" type="password" inputmode="numeric" maxlength="8" placeholder="Obecny PIN" aria-label="Obecny PIN"><button class="chg" data-p="clr">Wyłącz PIN</button>`:`<input class="pi" data-pin id="npin" type="password" inputmode="numeric" maxlength="8" placeholder="Nowy PIN (4–8 cyfr)" aria-label="Nowy PIN"><button class="chg" data-p="set">Ustaw PIN</button>`}<p id="pmsg" class="note"></p></div>`}
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.pin!==undefined)e.stopImmediatePropagation()},true);
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.id=='pin')tryUnlock()});
document.addEventListener('visibilitychange',()=>{if(!getPin())return;if(document.hidden)hid=Date.now();else if(hid&&Date.now()-hid>60000){LK=true;r()}});
document.addEventListener('click',async e=>{const t=e.target.closest('[data-p]');if(!t)return;const a=t.dataset.p,msg=m=>{const p=$('#pmsg');if(p)p.textContent=m};
 if(a=='unlock')return tryUnlock();
 if(a=='now'){LK=true;r();return}
 if(a=='forgot'){if(confirm('Usunąć wszystkie dane aplikacji z tego urządzenia razem z PIN-em? Tego nie da się cofnąć (chyba że masz kopię zapasową).')){['dieta2','dieta_pin','dieta_fail'].forEach(k=>{try{localStorage.removeItem(k)}catch(x){}});location.reload()}return}
 if(a=='set'){const v=$('#npin').value;if(!/^\d{4,8}$/.test(v)){msg('PIN musi mieć od 4 do 8 cyfr.');return}
  const s=crypto.getRandomValues(new Uint8Array(16)),h=await hp(v,s);localStorage.setItem('dieta_pin',JSON.stringify({s:b64(s),h:b64(h)}));r();alert('PIN został ustawiony.');return}
 if(a=='clr'){if(!(await okPin($('#opin').value))){msg('Błędny PIN.');return}localStorage.removeItem('dieta_pin');r()}});
r();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
