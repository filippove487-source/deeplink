const $=s=>document.querySelector(s),h=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const I=p=>`<svg viewBox="0 0 24 24">${p}</svg>`;
const IC={x:I('<path d="M6 6l12 12M18 6L6 18"/>'),back:I('<path d="M15 5l-7 7 7 7"/>'),chev:I('<path d="M9 6l6 6-6 6"/>'),cam:I('<path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/>'),sv:I('<path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/>'),grp:I('<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8"/>'),ch:I('<path d="M3 11l18-8v18L3 13z"/><path d="M11 15v5"/>'),msg:I('<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>'),set:I('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'),u:I('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>'),pal:I('<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="10" r="1"/>'),out:I('<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>'),info:I('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'),an:I('<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>')};
const BG=['linear-gradient(160deg,#cfe3b4,#9fcfa6 55%,#86c4bb)','linear-gradient(160deg,#0f2027,#203a43,#2c5364)','linear-gradient(135deg,#ffecd2,#fcb69f)','linear-gradient(135deg,#1e1e2f,#3a1c5e)','#e6ebef','#0e1621'];
const ACS=['','#3390ec','#7c4dff','#e91e63','#f57c00','#2eab5f','#00acc1'];
let T=localStorage.getItem('dl_tok'),S={me:null,chats:[],ppl:{},cur:null,set:{theme:'auto',ac:'',bg:0,fs:16,r:16,anim:1}},seen={},rep=0,SP='',lastId=0,poll=0;
try{Object.assign(S.set,JSON.parse(localStorage.getItem('dl_set')||'{}'));seen=JSON.parse(localStorage.getItem('dl_seen')||'{}')}catch(e){}
const ss=()=>{try{localStorage.setItem('dl_set',JSON.stringify(S.set))}catch(e){}},sn=()=>{try{localStorage.setItem('dl_seen',JSON.stringify(seen))}catch(e){}};
const cc=()=>S.chats.find(c=>c.id===S.cur),tm=t=>new Date(t).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
const gr=n=>{let x=0;for(const c of n)x=(x*31+c.charCodeAt(0))%360;return `linear-gradient(135deg,hsl(${x} 70% 62%),hsl(${(x+40)%360} 70% 46%))`};
const av=(n,img,z)=>`<div class="av" style="width:${z}px;height:${z}px;font-size:${z*.42}px;background:${img?`url(${img}) center/cover`:gr(n||'?')}">${img?'':h([...(n||'?')][0].toUpperCase())}</div>`;
const cav=(c,z)=>c.type==='saved'?`<div class="av" style="width:${z}px;height:${z}px;background:linear-gradient(135deg,#4facfe,#00c6fb)">${IC.sv}</div>`:av(c.name,c.img,z);
const badge=m=>m&&m.num<=120000?`<span class="rb">🔬 Researcher #${m.num}</span>`:'';
const cnt=(k,w)=>k+' '+(k%10==1&&k%100!=11?w[0]:k%10>1&&k%10<5&&(k%100<10||k%100>20)?w[1]:w[2]);
const un=c=>c.msgs.filter(m=>m.f!==S.me.user&&m.id>(seen[c.id]||0)).length;
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2800)}
async function api(a,d={}){let r,j={};try{r=await fetch('/api/'+a,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...d,token:T})})}catch(e){throw new Error('Нет соединения')}
try{j=await r.json()}catch(e){throw new Error('Сервер не отвечает. Разверните проект через GitHub или Netlify CLI')}
if(!r.ok){const e=new Error(j.error||'Ошибка');e.auth=r.status===401;throw e}return j}
function apply(){const s=S.set,r=document.documentElement,p=r.style;s.theme==='auto'?r.removeAttribute('data-theme'):r.dataset.theme=s.theme;s.ac?p.setProperty('--ac',s.ac):p.removeProperty('--ac');p.setProperty('--fs',s.fs+'px');p.setProperty('--r',s.r+'px');p.setProperty('--wm','0px');r.classList.toggle('na',!s.anim);
$('#msgs').style.background=`radial-gradient(circle at 12px 12px,#ffffff22 1.5px,transparent 2px) 0 0/34px 34px,${s.bg?BG[s.bg]:'var(--wp)'}`}
/* ---------- вход ---------- */
let AM='in';function am(m){AM=m;$('#an').hidden=m==='in';[...$('#am').children].forEach((b,i)=>b.classList.toggle('on',(i===0)===(m==='in')));$('#ae').textContent=''}
async function go(){try{const r=await api(AM==='in'?'login':'register',{user:$('#au').value,pass:$('#ap').value,name:$('#an').value});T=r.token;localStorage.setItem('dl_tok',T);start()}catch(e){$('#ae').textContent=e.message}}
$('#ap').onkeydown=e=>{if(e.key==='Enter')go()};
function logout(){if(!confirm('Выйти из аккаунта?'))return;localStorage.removeItem('dl_tok');location.reload()}
async function start(){apply();await sync();if(!S.me){$('#ob').hidden=false;return}$('#ob').hidden=true;$('#app').hidden=false;if(!poll)poll=setInterval(sync,2500)}
/* ---------- данные ---------- */
async function sync(){if(!T)return;try{const r=await api('sync');S.me=r.me;S.ppl=r.ppl;S.chats=r.chats;
S.chats.forEach(c=>{if(c.type==='private'){const o=c.members.find(x=>x!==S.me.user),p=S.ppl[o]||{};c.peer=p;c.name=p.name||o;c.img=p.img}if(c.type==='saved')c.name='Избранное'});
const c=cc();if(c&&c.msgs.length){seen[c.id]=c.msgs[c.msgs.length-1].id;sn()}rl();
if(c){const l=c.msgs[c.msgs.length-1];if((l&&l.id)!==lastId)rm();sub()}
const n=S.chats.reduce((a,c)=>a+(c.id===S.cur?0:un(c)),0);document.title=(n?`(${n}) `:'')+'DeepLink'}catch(e){if(e.auth){localStorage.removeItem('dl_tok');location.reload()}}}
function rl(){if(!S.me)return;const q=$('#q').value.toLowerCase(),lt=c=>c.msgs.length?c.msgs[c.msgs.length-1].ts:c.ts||0;
$('#list').innerHTML=S.chats.filter(c=>c.name.toLowerCase().includes(q)).sort((a,b)=>lt(b)-lt(a)).map(c=>{const m=c.msgs[c.msgs.length-1],u=c.id===S.cur?0:un(c),own=m&&m.f===S.me.user;
return `<div class="ci ${S.cur===c.id?'on':''}" onclick="openChat('${c.id}')">${cav(c,52)}<div class="cb"><div class="r1"><b>${h(c.name)}</b><small>${m?tm(m.ts):''}</small></div><div class="r2"><span>${m?h((own?'Вы: ':c.type==='group'?m.n+': ':'')+m.t):'Нет сообщений'}</span>${u?`<i class="ub">${u}</i>`:''}</div></div></div>`}).join('')||(q?'':'<p class="hint">Пока нет чатов.<br>Найдите человека по @username в поиске или создайте группу кнопкой ✎</p>')}
let gt;$('#q').oninput=()=>{clearTimeout(gt);const q=$('#q').value.trim();rl();if(q.length<2){$('#gs').innerHTML='';return}
gt=setTimeout(async()=>{try{const r=await api('search',{q});if($('#q').value.trim()!==q)return;$('#gs').innerHTML=r.users.length+r.chats.length?'<div class="lbl">Глобальный поиск</div>'+r.users.map(u=>`<div class="ci" onclick="dm('${u.user}')">${av(u.name,u.img,44)}<div class="cb"><b>${h(u.name)} ${badge(u)}</b><div class="r2"><span>@${u.user}</span></div></div></div>`).join('')+r.chats.map(c=>`<div class="ci" onclick="jn('${c.id}')">${av(c.name,null,44)}<div class="cb"><b>${h(c.name)}</b><div class="r2"><span>${c.type==='channel'?'Канал':'Группа'} · ${c.n}</span></div></div></div>`).join(''):''}catch(e){}},300)};
const clr=()=>{$('#q').value='';$('#gs').innerHTML=''};
async function dm(u){clr();try{const r=await api('dm',{user:u});await sync();openChat(r.id)}catch(e){toast(e.message)}}
async function jn(id){clr();try{await api('join',{chat:id});await sync();openChat(id)}catch(e){toast(e.message)}}
/* ---------- чат ---------- */
function sub(){const c=cc();if(!c)return;$('#hs').textContent=c.type==='saved'?'ваши заметки':c.type==='private'?'@'+(c.peer&&c.peer.user||''):c.type==='channel'?cnt(c.members.length,['подписчик','подписчика','подписчиков']):cnt(c.members.length,['участник','участника','участников'])}
function openChat(id){S.cur=id;const c=cc();if(!c)return;rep=0;rpv();$('.empty').style.display='none';$('#chat').hidden=false;$('#app').classList.add('open');
$('#hav').innerHTML=cav(c,40);$('#ht').innerHTML=h(c.name)+(c.peer?' '+badge(c.peer):'');sub();rm(0,1);if(c.msgs.length)seen[id]=c.msgs[c.msgs.length-1].id;sn();rl();
const ro=c.type==='channel'&&c.owner!==S.me.user;$('#cp').innerHTML=ro?'<div id="ro">Писать в канал может только администратор</div>':'<div class="box"><textarea id="in" rows="1" placeholder="Сообщение"></textarea></div><button id="sd" aria-label="Отправить"><svg viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg></button>';
if(!ro){const i=$('#in'),s=$('#sd'),up=()=>{i.style.height='44px';i.style.height=Math.min(i.scrollHeight,140)+'px';s.classList.toggle('on',!!i.value.trim())};i.oninput=up;i.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&innerWidth>800){e.preventDefault();send()}};s.onclick=send;if(innerWidth>800)i.focus()}}
function closeChat(){$('#app').classList.remove('open');S.cur=null;rl()}
const TK='<svg viewBox="0 0 24 24"><path d="M2 13l4 4L16 7M10 15l2 2L22 7"/></svg>';
function rm(nid,force){const c=cc();if(!c)return;const L=c.msgs,e=$('#msgs'),near=force||e.scrollHeight-e.scrollTop-e.clientHeight<140;let ld='';lastId=L.length?L[L.length-1].id:0;
e.innerHTML=L.map((m,i)=>{const o=m.f===S.me.user,n=L[i+1],p=L[i-1],q=m.re&&L.find(x=>x.id===m.re),d=new Date(m.ts).toDateString();let pill='';
if(d!==ld){ld=d;pill=`<div class="dp">${d===new Date().toDateString()?'Сегодня':new Date(m.ts).toLocaleDateString('ru',{day:'numeric',month:'long'})}</div>`}
const same=x=>x&&x.f===m.f&&new Date(x.ts).toDateString()===d;
return pill+`<div class="m ${o?'o':'i'}${same(n)?'':' t'}${same(p)?'':' g'}${m.id===nid?' new':''}" data-id="${m.id}"><div class="b">${c.type==='group'&&!o&&!same(p)?`<b class="n" style="color:hsl(${[...m.f].reduce((a,x)=>a+x.charCodeAt(0),0)*37%360} 60% 45%)">${h(m.n)}</b>`:''}${q?`<div class="q">${h(q.t)}</div>`:''}${h(m.t)}<span class="tm">${tm(m.ts)}${o&&c.type!=='saved'?TK:''}</span></div></div>`}).join('');
if(near){e.style.scrollBehavior=force?'auto':'smooth';e.scrollTop=e.scrollHeight}}
async function send(){const c=cc(),i=$('#in');if(!c||!i)return;const t=i.value.trim();if(!t)return;i.value='';i.style.height='44px';$('#sd').classList.remove('on');
const m={id:Date.now()*100,f:S.me.user,n:S.me.name,t,ts:Date.now(),re:rep};c.msgs.push(m);rep=0;rpv();rm(m.id);rl();
try{await api('send',{chat:c.id,t,re:m.re});sync()}catch(e){toast(e.message);sync()}}
function rpv(){const c=cc(),m=rep&&c&&c.msgs.find(x=>x.id===rep);$('#rp').classList.toggle('on',!!m);if(m)$('#rt').textContent=m.t}
function menu(x,y,items){const m=$('#menu');m.innerHTML=items.map((it,i)=>`<button class="${it[2]?'red':''}" data-i="${i}">${it[0]}</button>`).join('');m.style.display='block';
m.style.left=Math.max(8,Math.min(x,innerWidth-m.offsetWidth-8))+'px';m.style.top=Math.max(8,Math.min(y,innerHeight-m.offsetHeight-8))+'px';m.onclick=e=>{const b=e.target.closest('button');if(b){m.style.display='none';items[b.dataset.i][1]()}}}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#menu'))$('#menu').style.display='none'});
function msgMenu(e,el){const c=cc(),id=+el.dataset.id,m=c.msgs.find(x=>x.id===id);e.preventDefault();const p=e.touches?e.touches[0]:e,it=[];
if(!(c.type==='channel'&&c.owner!==S.me.user))it.push(['↩ Ответить',()=>{rep=id;rpv();$('#in')&&$('#in').focus()}]);
it.push(['⧉ Копировать',()=>navigator.clipboard&&navigator.clipboard.writeText(m.t)]);
if(m.f===S.me.user||c.owner===S.me.user)it.push(['🗑 Удалить',async()=>{el.classList.add('del');try{await api('del',{chat:c.id,id});setTimeout(sync,200)}catch(x){toast(x.message)}},1]);
menu(p.clientX,p.clientY,it)}
(()=>{const e=$('#msgs');let t,px,py;e.addEventListener('contextmenu',ev=>{const m=ev.target.closest('.m');if(m)msgMenu(ev,m)});
e.addEventListener('touchstart',ev=>{const m=ev.target.closest('.m');if(!m)return;const q=ev.touches[0];px=q.clientX;py=q.clientY;t=setTimeout(()=>msgMenu({preventDefault(){},touches:[q]},m),450)},{passive:true});
e.addEventListener('touchmove',ev=>{const q=ev.touches[0];if(Math.abs(q.clientX-px)+Math.abs(q.clientY-py)>10)clearTimeout(t)},{passive:true});['touchend','touchcancel'].forEach(n=>e.addEventListener(n,()=>clearTimeout(t)))})();
$('#hm').onclick=e=>{const r=e.currentTarget.getBoundingClientRect(),c=cc();menu(r.left-150,r.bottom+4,[[c.type==='saved'?'🗑 Убрать из списка':'🚪 Покинуть чат',async()=>{try{await api('leave',{chat:c.id});$('#chat').hidden=true;$('.empty').style.display='';closeChat();await sync()}catch(x){toast(x.message)}},1]])};
$('#fab').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();menu(r.left-120,r.top-150,[['✉ Новое сообщение',()=>openNew('dm')],['👥 Новая группа',()=>openNew('group')],['📢 Новый канал',()=>openNew('channel')]])};
/* ---------- окна ---------- */
function ov(html,cls){$('#sh').innerHTML=html;$('#ov').className='on '+(cls||'')}
function cl(){$('#ov').classList.remove('on')}
$('#ov').onclick=e=>{if(e.target.id==='ov')cl()};addEventListener('keydown',e=>{if(e.key==='Escape'){cl();closeSet()}});
const ico=(c,p)=>`<i class="ico" style="background:${c}">${p}</i>`;
$('#mb').onclick=()=>{const m=S.me;ov(`<div class="pf" style="background:var(--hv)">${av(m.name,m.img,64)}<b style="font-size:1.15em">${h(m.name)}</b>${badge(m)}<small style="color:var(--t2)">@${m.user}</small></div>
<button class="row" onclick="cl();openNew('group')">${IC.grp} Новая группа</button><button class="row" onclick="cl();openNew('channel')">${IC.ch} Новый канал</button><button class="row" onclick="cl();openChat('s-${m.user}')">${IC.sv} Избранное</button><button class="row" onclick="cl();openSet()">${IC.set} Настройки</button>`,'dr')};
function openNew(t){const N={dm:['Новое сообщение','@username'],group:['Новая группа','Название группы'],channel:['Новый канал','Название канала']}[t];
ov(`<div class="sh"><b>${N[0]}</b><button class="ib" onclick="cl()">${IC.x}</button></div><div class="sec"><input class="fld" id="nn" placeholder="${N[1]}" maxlength="40" autocapitalize="off" onkeydown="event.key==='Enter'&&mk('${t}')"><button class="btn" style="width:100%;margin-top:10px" onclick="mk('${t}')">${t==='dm'?'Написать':'Создать'}</button></div>`);setTimeout(()=>$('#nn').focus(),300)}
async function mk(t){const n=$('#nn').value.trim();if(!n)return;try{const r=t==='dm'?await api('dm',{user:n}):await api('newchat',{type:t,name:n});cl();await sync();openChat(r.id)}catch(e){toast(e.message)}}
/* ---------- настройки (отдельный экран) ---------- */
function openSet(p){$('#set').classList.add('on');sp(p===undefined?(innerWidth>800?'profile':''):p)}
function closeSet(){$('#set').classList.remove('on','sub')}
const upd=async d=>{try{await api('profile',d);await sync();sp(SP)}catch(e){toast(e.message)}};
const avb=z=>`<div class="avw" onclick="$('#fl').click()">${av(S.me.name,S.me.img,z)}<span class="cam">${IC.cam}</span></div>`;
const tg=(k,l,c,i)=>`<div class="row" onclick="S.set.${k}^=1;apply();ss();sp(SP)">${ico(c,i)}<span class="tx">${l}</span><span class="tg ${S.set[k]?'on':''}"></span></div>`;
const PG={
profile:()=>{const m=S.me;return `<div class="pf2">${avb(110)}<div class="bt"><button class="btn g" onclick="$('#fl').click()">${m.img?'Сменить фото':'Поставить фото'}</button>${m.img?`<button class="btn g red" onclick="upd({img:''})">Удалить фото</button>`:''}</div></div>
<div class="grp"><div class="lbl">Имя</div><div class="sec"><input class="fld" value="${h(m.name)}" maxlength="30" onchange="upd({name:this.value})"></div><div class="lbl">Username</div><div class="sec"><input class="fld" value="@${m.user}" disabled></div><div class="lbl">О себе</div><div class="sec"><input class="fld" value="${h(m.bio)}" maxlength="120" placeholder="Расскажите о себе" onchange="upd({bio:this.value})"></div></div>
<div class="grp"><div class="lbl">Титул</div><div class="sec">${m.num<=120000?`${badge(m)}<p class="hint2">Вы вошли в число первых 120 000 пользователей. Номер уникален и навсегда закреплён за вашим аккаунтом.</p>`:'<span class="hint2">Титул Researcher получали первые 120 000 пользователей.</span>'}</div></div>`},
look:()=>`<div class="grp"><div class="lbl">Тема</div><div class="sec"><div class="seg">${[['auto','Авто'],['light','Светлая'],['dark','Тёмная']].map(a=>`<button class="${S.set.theme===a[0]?'on':''}" onclick="S.set.theme='${a[0]}';apply();ss();sp(SP)">${a[1]}</button>`).join('')}</div></div>
<div class="lbl">Цвет акцента</div><div class="sec"><div class="dots">${ACS.map(c=>`<button class="dot ${S.set.ac===c?'on':''}" style="background:${c||'var(--ac)'}" onclick="S.set.ac='${c}';apply();ss();sp(SP)"></button>`).join('')}</div></div>
<div class="lbl">Фон чата</div><div class="sec"><div class="dots bgs">${BG.map((b,i)=>`<button class="dot ${S.set.bg===i?'on':''}" style="background:${b}" onclick="S.set.bg=${i};apply();ss();sp(SP)"></button>`).join('')}</div></div></div>`,
chat:()=>`<div class="grp"><div class="lbl">Размер текста</div><div class="sec"><input type="range" min="12" max="20" value="${S.set.fs}" style="width:100%" oninput="S.set.fs=+this.value;apply();ss()"></div><div class="lbl">Скругление сообщений</div><div class="sec"><input type="range" min="4" max="24" value="${S.set.r}" style="width:100%" oninput="S.set.r=+this.value;apply();ss()"></div></div><div class="grp">${tg('anim','Анимации','#f57c00',IC.an)}</div>`,
about:()=>`<div class="pf2"><img src="icon-192.png" width="96" height="96" style="border-radius:50%"><h3>DeepLink</h3><small>Мессенджер · версия 1.0</small></div><div class="grp"><div class="sec"><p class="hint2">Сообщения, аккаунты и номера Researcher хранятся на сервере. Войти можно с любого устройства.</p></div></div>`};
const PT={profile:'Профиль',look:'Оформление',chat:'Настройки чатов',about:'О приложении'};
function sp(p){SP=p;const m=S.me;$('#sl').innerHTML=`<div class="sh"><button class="ib" onclick="closeSet()">${IC.back}</button><b>Настройки</b></div><div class="pf2">${avb(100)}<h3>${h(m.name)}</h3><small>@${m.user}</small>${badge(m)}</div><div class="grp">${[['profile','#3390ec',IC.u],['look','#8774e1',IC.pal],['chat','#2eab5f',IC.msg],['about','#f57c00',IC.info]].map(r=>`<button class="row ${SP===r[0]?'act':''}" onclick="sp('${r[0]}')">${ico(r[1],r[2])}<span class="tx">${PT[r[0]]}</span><span class="ch">${IC.chev}</span></button>`).join('')}</div><div class="grp"><button class="row red" onclick="logout()">${ico('#e53935',IC.out)}<span class="tx">Выйти</span></button></div>`;
$('#set').classList.toggle('sub',!!p);$('#sr').innerHTML=p?`<div class="in"><div class="sh"><button class="ib bkm" onclick="sp('')">${IC.back}</button><b>${PT[p]}</b></div>${PG[p]()}</div>`:''}
$('#fl').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),z=192,s=Math.min(im.width,im.height);c.width=c.height=z;c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,z,z);upd({img:c.toDataURL('image/jpeg',.8)})};im.src=r.result};r.readAsDataURL(f);e.target.value=''};
document.addEventListener('pointerdown',e=>{const t=e.target.closest('.ci,.row,.ib,.fab,.btn');if(!t)return;const r=t.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,d=document.createElement('span');d.className='rp';d.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;t.appendChild(d);setTimeout(()=>d.remove(),600)});
apply();T?start():$('#ob').hidden=false;
