import {getStore} from '@netlify/blobs';
import {randomBytes,scryptSync,timingSafeEqual} from 'node:crypto';
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json'}});
const E=(m,s=400)=>J({error:m},s);
export const config={path:'/api/*'};
export default async req=>{
const st=getStore('deeplink'),g=k=>st.get(k,{type:'json'}),p=(k,v)=>st.setJSON(k,v);
const a=new URL(req.url).pathname.split('/').pop();let d={};try{d=await req.json()}catch{}
const pub=u=>({user:u.user,name:u.name,bio:u.bio,img:u.img,num:u.num});
const hash=(pw,salt)=>scryptSync(String(pw),salt,32);
const mkTok=async u=>{const t=randomBytes(24).toString('hex');await p('t/'+t,{user:u});return t};
if(a==='register'){
 const user=String(d.user||'').toLowerCase().replace(/\W/g,'').slice(0,24),name=String(d.name||'').trim().slice(0,30);
 if(user.length<3||!name||String(d.pass||'').length<6)return E('Имя обязательно, username от 3 символов, пароль от 6');
 if(await g('u/'+user))return E('Этот username уже занят');
 let num=0;for(let i=0;i<10;i++){const c=(await g('counter'))||{n:0};num=c.n+1;await p('counter',{n:num});const r=await st.set('n/'+num,user,{onlyIfNew:true});if(!r||r.modified!==false)break}
 const salt=randomBytes(16).toString('hex'),sid='s-'+user;
 const u={user,name,bio:'',img:null,num,salt,hash:hash(d.pass,salt).toString('hex'),chats:[sid]};
 await p('c/'+sid,{id:sid,type:'saved',members:[user],msgs:[],ts:Date.now()});await p('u/'+user,u);
 return J({token:await mkTok(user)})}
if(a==='login'){const u=await g('u/'+String(d.user||'').toLowerCase().replace(/\W/g,''));
 if(!u||!timingSafeEqual(hash(d.pass,u.salt),Buffer.from(u.hash,'hex')))return E('Неверный username или пароль');
 return J({token:await mkTok(u.user)})}
const t=await g('t/'+d.token);if(!t)return E('auth',401);
const me=await g('u/'+t.user);if(!me)return E('auth',401);
const ch=async id=>{const c=await g('c/'+id);return c&&c.members.includes(me.user)?c:null};
const addTo=async(u,id)=>{if(!u.chats.includes(id)){u.chats.push(id);await p('u/'+u.user,u)}};
if(a==='sync'){const chats=[],ppl={};
 for(const id of me.chats){const c=await g('c/'+id);if(!c)continue;c.msgs=c.msgs.slice(-120);chats.push(c);
  if(c.type==='private'){const o=c.members.find(x=>x!==me.user);if(o&&!ppl[o]){const u=await g('u/'+o);if(u)ppl[o]=pub(u)}}}
 return J({me:pub(me),chats,ppl})}
if(a==='send'){const c=await ch(d.chat);if(!c)return E('Нет доступа',403);
 if(c.type==='channel'&&c.owner!==me.user)return E('Писать может только администратор',403);
 const tx=String(d.t||'').slice(0,4000);if(!tx.trim())return E('Пустое сообщение');
 c.msgs.push({id:Date.now()*100+Math.floor(Math.random()*100),f:me.user,n:me.name,t:tx,ts:Date.now(),re:d.re||0});c.msgs=c.msgs.slice(-300);await p('c/'+c.id,c);return J({ok:1})}
if(a==='del'){const c=await ch(d.chat);if(!c)return E('Нет доступа',403);c.msgs=c.msgs.filter(m=>!(m.id===d.id&&(m.f===me.user||c.owner===me.user)));await p('c/'+c.id,c);return J({ok:1})}
if(a==='dm'){const o=await g('u/'+String(d.user||'').toLowerCase().replace(/\W/g,''));if(!o)return E('Пользователь не найден');
 const id=o.user===me.user?'s-'+me.user:'p-'+[me.user,o.user].sort().join('-');
 if(!(await g('c/'+id)))await p('c/'+id,{id,type:'private',members:[me.user,o.user],msgs:[],ts:Date.now()});
 await addTo(me,id);await addTo(o,id);return J({id})}
if(a==='newchat'){const type=d.type==='channel'?'channel':'group',name=String(d.name||'').trim().slice(0,40);if(!name)return E('Введите название');
 const id=(type==='channel'?'h-':'g-')+randomBytes(5).toString('hex');await p('c/'+id,{id,type,name,owner:me.user,members:[me.user],msgs:[],ts:Date.now()});await addTo(me,id);return J({id})}
if(a==='join'){const c=await g('c/'+d.chat);if(!c||c.type==='private'||c.type==='saved')return E('Не найдено');
 if(!c.members.includes(me.user)){c.members.push(me.user);await p('c/'+c.id,c)}await addTo(me,c.id);return J({id:c.id})}
if(a==='leave'){const c=await g('c/'+d.chat);me.chats=me.chats.filter(x=>x!==d.chat);await p('u/'+me.user,me);
 if(c&&c.type!=='saved'){c.members=c.members.filter(x=>x!==me.user);await p('c/'+c.id,c)}return J({ok:1})}
if(a==='profile'){if(typeof d.name==='string'&&d.name.trim())me.name=d.name.trim().slice(0,30);if(typeof d.bio==='string')me.bio=d.bio.slice(0,120);
 if('img' in d)me.img=d.img?String(d.img).slice(0,80000):null;await p('u/'+me.user,me);return J({ok:1})}
if(a==='search'){const q=String(d.q||'').toLowerCase().replace(/^@/,'').slice(0,40),users=[],chats=[];
 const ul=await st.list({prefix:'u/'+q.replace(/\W/g,'')});for(const b of ul.blobs.slice(0,8)){const u=await g(b.key);if(u&&u.user!==me.user)users.push(pub(u))}
 const cl=await st.list({prefix:'c/'});for(const b of cl.blobs){if(/^c\/[ps]-/.test(b.key))continue;const c=await g(b.key);
  if(c&&c.name.toLowerCase().includes(q)&&!c.members.includes(me.user))chats.push({id:c.id,name:c.name,type:c.type,n:c.members.length});if(chats.length>=8)break}
 return J({users,chats})}
return E('Неизвестный запрос',404)};
