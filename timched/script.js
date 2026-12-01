// Аватарки: assets/avatars/<id>.png (нет файла — эмодзи). Звуки: assets/sounds/<имя>.mp3 (нет файла — синтез).
const P={me:{e:'🙂',c:'#4c7dff'},soft:{n:'Софтяра',s:'канал · 1 204 подписчика',e:'💾',c:'#6c7883'},blocksy:{n:'Блокси Джамп',s:'в сети',e:'🟦',c:'#2dbd6e'},
willy:{n:'Вилли Тюнз',s:'в сети',e:'🎀',c:'#ff6fb5'},kento:{n:'Кенто',s:'был(а) недавно',e:'😎',c:'#f5a524'},zel:{n:'Зеленка',s:'в сети',e:'🟢',c:'#2fbf8a'},
sys:{n:'Система',s:'служебные',e:'⚠️',c:'#777'},lost:{n:'Спайкинцы Лост Медиа',s:'канал · 3 108 подписчиков',e:'🟪',c:'#8a4fff'},freezy:{n:'Фризи чат',s:'4 участника',e:'❄️',c:'#4aa3d9'}};
let ac;
function tone(f,d,type='sine',t=0,v=.15,f2){ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;
o.type=type;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d)}
const SYN={msg:()=>tone(880,.12,'sine',0,.1),send:()=>tone(620,.1,'triangle'),ban:()=>tone(320,.6,'sawtooth',0,.2,50),
tl:()=>[0,1,2].forEach(i=>tone(400+i*150,.35,'triangle',i*.15)),hack:()=>{for(let i=0;i<10;i++)tone(i%2?180:420,.1,'square',i*.12,.12)},
win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.3,'triangle',i*.14)),lose:()=>[400,300,220,130].forEach((f,i)=>tone(f,.3,'sawtooth',i*.2,.12))};
const sfx=n=>{const a=new Audio(`assets/sounds/${n}.mp3`);a.play().catch(()=>SYN[n]&&SYN[n]())};
// Сценарий. l: [кто, текст, звук?, медиа?]; c: [кнопка, след.сцена, действие?]
const SC={
start:{chat:'soft',l:[['soft','Новый пост: «Антивирус фембоев от Капусака» 🛡️'],['soft','Админы предупреждают: канал могут снести сегодня!']],c:[['Скачать антивирус','ev1',()=>S.av=1],['Пролистать','ev1']]},
ev1:{chat:'blocksy',l:[['blocksy','ЙОООО, это Блокси Джамп 🟦'],['blocksy','Напиши Вилли Тюнз, она хочет поиграть!'],['me','кинь её юзернейм'],['blocksy','@willy_tunes']],c:[['Написать Вилли','w1']]},
w1:{chat:'willy',l:[['me','привет, я от Блокси Джампа'],['willy','Приветики! Я Вилли Тюнз 🎀 Как жизнь?'],['me','норм, а ты как?'],['willy','Супер! Обожаю играть 🎮']],c:[['«го встр»','w2']]},
w2:{l:[['me','го встр'],['willy','го!! Жду в лобби Blocksy Jump 🎮']],c:[['Написать Кенто','k1']]},
k1:{chat:'kento',l:[['me','я подружился с вилли'],['kento','...'],['kento','ты чё, серьёзно?'],['kento','бан.']],c:[['Чё?..','ban']]},
ban:{chat:'sys',l:[['sys','🚫 Вы забанены в Spike-чате и в Spike TG-канале','ban'],['sys','💾 Канал «Софтяра» удалён (17.04.2026)']],c:[['Перед сном выложить эпизод','ep1']]},
ep1:{chat:'lost',l:[['lost','Новый эпизод: «Спайкинцы Лост Медиа — Меф»\nКьюби 🟪 съел белый порошок… и Кенто в эпизоде больше нет. Приятного просмотра!','msg','mef']],c:[['Зайти во Фризи чат','ep2']]},
ep2:{chat:'freezy',l:[['zel','ЭТО ЧТО СЕЙЧАС БЫЛО?? 😳'],['blocksy','Кьюби съел порошок и убил Кенто 💀'],['zel','я в шоке, я ливаю'],['sys','Зеленка покинул(а) группу'],['blocksy','ну всё, я тоже…'],['sys','Блокси Джамп покинул(а) группу'],['sys','В группе остался только ты']],c:[['Написать Вилли','ep3']]},
ep3:{chat:'willy',l:[['me','у меня нет друзей…'],['willy','ты чего? у тебя есть я 🎀'],['willy','а Кенто вообще тупой, зря он тебя забанил'],['willy','забей на него и ложись спать']],c:[['Лечь спать','tl1']]},
tl1:{tl:['18 апреля 2026','Прошёл один день…',612],next:'ap1'},
ap1:{chat:'kento',l:[['kento','эй… это Кенто'],['kento','я погорячился с баном, извини'],['kento','эпизод видел. ну… ладно, смешно']],
 c:[['Принять извинения','f1'],['Послать нахуй','h1'],['Выключить компьютер и игнорить весь день','tuz']]},
f1:{l:[['me','ладно, извинения приняты'],['kento','Окей. Но Вилли ты блокируешь и хейтишь. Условие.']],c:[['Заблокировать Вилли и хейтить','f2']]},
f2:{chat:'willy',l:[['me','Вилли, ты кринж 🤡'],['willy','…что? за что?'],['sys','Вы заблокировали Вилли Тюнз']],c:[['Дальше…','tl2']]},
tl2:{tl:['Август 2026','Прошло 3–4 месяца…',930],next:'z1'},
z1:{chat:'zel',l:[['zel','Я уже отошёл от эпизода 😅'],['zel','Скачай крутую игру 🔥 реально топ'],['zel','cool-game.exe, жми давай']],c:[['Скачать (придётся)','hk']]},
hk:{hack:1,l:[['sys','Игра установлена…','hack']]},
h1:{l:[['me','иди нахуй, не нужны мне твои извинения'],['kento','…ну ладно 🙂'],['kento','ты зря.']],c:[['Дальше…','h2']]},
h2:{go:()=>S.av?'ch1':'e_noav'},
ch1:{chat:'sys',l:[['sys','Телефон вибрирует: Кенто пытается тебя взломать!','hack'],['sys','🛡️ Антивирус фембоев от Капусака блокирует атаку. Надо решать.']],
 c:[['Сбросить телефон','e_reset'],['Взломать Кенто в ответ и разбанить себя','e_rev'],['Ничего не делать','e_afk']]},
tuz:{chat:'sys',l:[['sys','Ты выключил компьютер и игнорируешь весь день 💤'],['sys','Вечер. В квартире тихо…'],['sys','Скрип двери. Запах пиццы 🍕'],['sys','Пицца-призрак пробирается в твою комнату…','hack']],c:[['Спрятаться под одеяло','e_tuz']]},
e_good:{end:['good','Ctrl+1 спас день','Ты вовремя удалил игру. Вилли осталась ни с чем, а Кенто написал: «ну ты красавчик, разбан». Хэппи-энд.','win']},
e_bad1:{end:['bad','Крутая игра','Игра оказалась не такой уж крутой. Вилли Тюнз захватила телефон, а Кенто сказал: «сам виноват».','lose']},
e_noav:{end:['bad','Нет антивируса','Ты не скачал антивирус в «Софтяре», а канал снесли. Кенто взломал тебя. Урок: качай всё, пока не забанили.','lose']},
e_reset:{end:['mid','Чистый лист','Телефон сброшен до заводских. Фото пропали, зато взлом тоже. Ты свободен и безопасен.','win']},
e_rev:{end:['sec','Секретная: Хакер-реванш','>_ access granted. Ты взломал Кенто и разбанил себя везде. Теперь ты легенда чатов… но Кенто всё помнит.','win']},
e_afk:{end:['bad','AFK','Ты ничего не сделал. Антивирус продержался пять минут, а потом Кенто всё равно зашёл. Иногда надо нажимать кнопки.','lose']},
e_tuz:{end:['mid','Тузовая концовка','Пицца-призрак порвал тебя как Тузик грелку. Надо было включить компьютер.','lose']}};
const $=s=>document.querySelector(s),ch=$('#ch'),sleep=t=>new Promise(r=>setTimeout(r,t)),ENDS=7;
let S={av:0},cur,T=1267;
const fmt=()=>{T++;return`${T/60%24|0}:${String(T%60).padStart(2,0)}`};
function avatar(id){const p=P[id],d=document.createElement('div'),i=new Image();d.className='av';d.style.background=p.c;d.textContent=p.e;i.src=`assets/avatars/${id}.png`;i.onload=()=>{d.textContent='';d.append(i)};return d}
function head(id){const p=P[id],h=$('#hd'),t=document.createElement('div');h.innerHTML='<i>←</i>';t.className='t';t.innerHTML=`<b>${p.n}</b><small>${p.s}</small>`;h.append(avatar(id),t);h.insertAdjacentHTML('beforeend','<i>⋮</i>');cur=id}
function vid(n){const d=document.createElement('div'),i=new Image();d.className='vid';d.innerHTML='<span>🟪</span><b>▶</b><small>0:42</small>';i.src=`assets/media/${n}.jpg`;i.onload=()=>d.prepend(i);
 d.onclick=()=>{const v=document.createElement('video');v.src=`assets/media/${n}.mp4`;v.controls=true;v.playsInline=true;v.onloadeddata=()=>{d.replaceChildren(v);v.play().catch(()=>{})}};return d}
async function say(w,t,snd,md){await sleep(w=='me'?450:900);const m=document.createElement('div');
 if(w=='sys'){m.className='sy';m.textContent=t}else{const me=w=='me',g=cur=='freezy',b=document.createElement('div'),e=document.createElement('em');m.className='m'+(me?' me':'');b.className='b';
  if(g&&!me){const u=document.createElement('u');u.textContent=P[w].n;u.style.color=P[w].c;b.append(u)}
  if(md)b.append(vid(md));e.textContent=(cur=='lost'?'👁 3,1K  ':'')+fmt()+(me?' ✓✓':'');b.append(t,e);if(g&&!me)m.append(avatar(w));m.append(b)}
 ch.append(m);ch.scrollTop=1e5;sfx(snd||(w=='me'?'send':'msg'))}
async function go(id){const s=SC[id];if(s.go)return go(s.go());
 if(s.tl){const o=$('#tl');o.querySelector('h2').textContent=s.tl[0];o.querySelector('p').textContent=s.tl[1];$('#dt').textContent=s.tl[0];T=s.tl[2];$('#cs').innerHTML='';o.classList.add('on');sfx('tl');await sleep(2800);o.classList.remove('on');return go(s.next)}
 if(s.end)return ending(s.end);
 if(s.chat&&s.chat!=cur){ch.innerHTML='';head(s.chat)}
 $('#cs').innerHTML='';
 for(const l of s.l||[])await say(...l);
 if(s.hack)return hack();
 for(const [t,n,f] of s.c||[]){const b=document.createElement('button');b.textContent=t;b.onclick=()=>{f&&f();sfx('send');go(n)};$('#cs').append(b)}}
function hack(){const o=$('#hk'),h=$('#hint');let done=0;o.classList.add('on');sfx('hack');
 const fin=t=>{if(done)return;done=1;o.classList.remove('on');h.classList.remove('show');document.removeEventListener('keydown',kd);go(t)};
 const kd=e=>{if((e.ctrlKey||e.metaKey)&&e.key=='1'){e.preventDefault();fin('e_good')}};
 document.addEventListener('keydown',kd);h.onclick=()=>fin('e_good');setTimeout(()=>h.classList.add('show'),2000);setTimeout(()=>fin('e_bad1'),6000)}
function ending([k,title,txt,snd]){const o=$('#en');o.className='ov on '+k;o.querySelector('h2').textContent=title;o.querySelector('p').textContent=txt;
 let seen=[];try{seen=JSON.parse(localStorage.tch||'[]');if(!seen.includes(title)){seen.push(title);localStorage.tch=JSON.stringify(seen)}}catch(e){}
 $('#cnt').textContent=`Открыто концовок: ${seen.length} из ${ENDS}`;sfx(snd)}
$('#go').onclick=()=>{$('#st').classList.remove('on');go('start')};
