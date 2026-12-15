
const $=id=>document.getElementById(id),app=$('app'),help=$('help'),colors=['var(--l)','var(--p)','var(--v)'],parts=['Разогрев','Разминка','Пой-бой','Танцпол'],mins=[12,18,32,16]
const marks=['<path d="M56 2Q60 30 78 39L85 23Q114 89 51 98Q-8 92 19 36L31 54Q48 36 56 2Z"/>',
'<path d="M12 33C12 13 27 2 51 2C74 2 89 12 89 30C89 45 80 51 67 57C61 60 59 62 59 68H34C34 52 39 47 52 40C60 36 63 34 63 29C63 24 59 21 51 21C43 21 38 25 38 33Z"/><circle cx="46.5" cy="85" r="12.5"/>',
'<circle cx="50" cy="50" r="45"/><circle cx="50" cy="50" r="18" fill="var(--c)"/><circle cx="50" cy="50" r="5"/><path d="M14 50A36 36 0 0 1 50 14M86 50A36 36 0 0 1 50 86" stroke="var(--c)" fill="none" stroke-width="2"/>',
'<path d="M42 4H86L58 40H89L19 99L37 58H10Z"/>']
const art=`<svg class="art" viewBox="0 0 600 500" aria-hidden="true"><defs>
<linearGradient id="shine" x2="1" y2="1"><stop stop-color="#68559d"/><stop offset=".25" stop-color="#100b20"/><stop offset=".54" stop-color="#07040e"/><stop offset=".74" stop-color="#493776"/><stop offset="1" stop-color="#0b0615"/></linearGradient>
<path id="star" d="M0 -46Q4 -4 36 0Q4 4 0 46Q-4 4 -36 0Q-4 -4 0 -46"/></defs>
<g transform="rotate(-13 300 250)">${Array.from({length:61},(_,i)=>{let h=12+Math.sin(i*3.4)**2*100+Math.cos(i*.5)**4*94;return '<rect x="'+(i*11-30)+'" y="'+(250-h/2)+'" width="6" rx="3" height="'+h+'" fill="#9873ff"/>'}).join('')}</g>
<circle cx="305" cy="260" r="209" fill="#10091e"/><circle cx="300" cy="245" r="208" fill="url(#shine)" stroke="#ab91f9" stroke-width="2"/>
${Array.from({length:40},(_,i)=>'<circle cx="300" cy="245" r="'+(96+i*2.7)+'" fill="none" stroke="#dacaff" opacity="'+(i%6?.15:.37)+'"/>').join('')}
<path d="M300 245L128 138Q153 93 198 71ZM300 245L472 352Q447 397 402 419Z" fill="#cbbeff" opacity=".11"/>
<circle cx="300" cy="245" r="90" fill="#ff70b7"/><circle cx="300" cy="245" r="80" fill="none" stroke="#1b102c" stroke-dasharray="2 5" stroke-width="4"/>
<g transform="rotate(-18 300 245)" fill="#170c24" text-anchor="middle" font-family="Mars" font-weight="400"><text x="300" y="221" font-size="21">ПОЙ</text><text x="300" y="290" font-size="21">БОЙ</text><circle cx="300" cy="245" r="10"/></g>
<g fill="#d4ff48"><use href="#star" transform="translate(134 92) scale(1.1)"/><use href="#star" transform="translate(468 390) scale(1.55)"/><use href="#star" transform="translate(521 344) scale(.5)"/></g><g fill="#fff9ed"><use href="#star" transform="translate(487 78) scale(.65)"/><use href="#star" transform="translate(86 370) scale(.6)"/></g>
<path d="M47 312C-26 468 682 167 528 145" fill="none" stroke="#d4ff48" stroke-width="5" stroke-linecap="round"/></svg>`
const quiz=[
['У этого дерева зимой и летом один и тот же наряд. Где оно родилось?','В лесу родилась ёлочка'],
['Пять минут до полуночи. Какая песня из «Карнавальной ночи» подойдёт для обратного отсчёта?','Пять минут'],
['Какие три животных носят имена зимних месяцев?','Три белых коня'],
['Какой фрукт в снегу спел Михаил Муромов?','Яблоки на снегу'],
['Какие небесные странники дали название хиту группы «Иванушки International»?','Тучи'],
['В фильме «Чародеи» её нужно удержать на ладони до полуночи. Что это?','Снежинка'],
['Какой цветок Алла Пугачёва измеряла миллионами?','Миллион алых роз'],
['Какой прогноз, по мнению Ларисы Долиной, важнее всех сводок синоптиков?','Погода в доме'],
['Группа «Кино» нашла на рукаве медицинскую информацию. Как называется песня?','Группа крови'],
['Какой предмет зимней обуви стал названием народной песни о старенькой паре, которую нельзя подшить?','Валенки'],
['Как зовут звезду из песни группы «Кино», которая освещает Землю?','Звезда по имени Солнце'],
['В хите группы «Дискотека Авария» праздник уже мчится к нам. Что скоро произойдёт?','Новогодняя']]
const dance=[
['Зеркало','Встаньте парами. Один ведёт, второй копирует. По сигналу поменяйтесь ролями.','Смена ролей!',108],
['Танец по частям','Начните с плеч. Каждые восемь тактов добавляйте новое движение.','Добавьте руки|Добавьте шаги|Теперь всё вместе!',116],
['Передай движение','Встаньте в круг. Первый показывает движение, все повторяют. Передавайте ход соседу.','Следующий участник!',120],
['Стоп-кадр','Когда музыка замолчит, замрите в позе звезды. Танцуйте дальше, как только вернётся бит.','Замри!',124],
['Баттл команд','Одна команда танцует, другая отвечает своим движением. В конце повторите движения друг друга.','',128],
['Общий хит','Каждая команда показывает любимое движение вечера. Соедините оба в один общий танец!','Все вместе!',122]]
const cats=['90-е','80-е','Медляк','Рэп','Рок','Импорт','00-е','Попса'],start=[0,5,12,16,22,28,33,40,46]
const titles='Ветер с моря дул|Широка река|Мальчик хочет в Тамбов|Конь|Аргентина — Ямайка|Зеленоглазое такси|Комарово|Гранитный камушек|Фантазёр|Белая ночь|Музыка нас связала|Трава у дома|Если в сердце живёт любовь|Алёшка|Аэропорты|Рюмка водки на столе|Моя игра|В клубе|Коламбия Пикчерз не представляет|Виски, кола|Диалоги тет-а-тет|Многоточие|Прыгну со скалы|Выхода нет|Я так соскучился|Я свободен|Владивосток 2000|В платье белом|Oops!… I Did It Again|Freestyler|Sweet Dreams|Zombie|Yesterday|WWW|Для тебя|Я рисую|Солнышко|Я теряю корни|Дождь на окнах рисует|Ева|Матушка|Горький вкус|Царица|Можно я с тобой|Прощание|Пожары'.split('|')
const fresh=()=>({page:-1,r:0,q:0,d:0,c:-1,k:-1,done:[],score:[0,0],names:['Команда 1','Команда 2']})
let s=fresh(),ctx,beat,now=0,shown=false
try{s=JSON.parse(localStorage.pbShowV1)||s}catch{}
s.r??=0;
function save(){try{localStorage.pbShowV1=JSON.stringify(s)}catch{}}
const btn=(t,a,c='')=>`<button class="${c}" onclick="${a}">${t}</button>`,jump=i=>`go(${i})`,pad=n=>String(n).padStart(2,'0'),fmt=n=>pad(Math.floor(n/60))+':'+pad(n%60),esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
let singingSince=null,singingTick
function singDisplay(ms){
 const ticks=Math.floor(ms/100)
 $('clock').textContent=fmt(Math.floor(ticks/10))+','+ticks%10
}
function endSinging(){
 clearInterval(singingTick)
 if(singingSince===null)return
 const elapsed=performance.now()-singingSince;singDisplay(elapsed);if(s.take)s.take.ms=elapsed;singingSince=null;save()
 $('clock').classList.remove('live')
 if(s.k>=0)$('status').textContent=titles[s.k]
 $('cut').hidden=true
 
}
function startSinging(){
 if(singingSince!==null||s.votes?.[keyForTask()]!=null)return
 Object.assign(s.take,{k:s.k,ready:true,ms:0,pos:0});save();updatePlayer();singingSince=performance.now()
 $('song').pause()
 $('clock').classList.add('live')
 $('status').textContent='Пойте без музыки!'
 
 $('cut').hidden=false
 $('cut').disabled=false
 $('cut').textContent='Стоп'
 singDisplay(0)
 singingTick=setInterval(()=>singDisplay(performance.now()-singingSince),50)
}
function stop(){endSinging();if($('song')){let audio=$('song');if(s.take&&!s.take.ready&&audio.currentTime>0)s.take.pos=audio.currentTime;audio.onended=audio.onpause=audio.onplay=audio.onerror=audio.ontimeupdate=audio.onloadedmetadata=null;audio.pause()};clearInterval(beat);if(ctx)ctx.close();ctx=null}
function checkNames(names,field){
 const clean=n=>n.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/\s/g,'')
 if(clean(names[0])!==clean(names[1]))return true
 field.focus();field.setCustomValidity('Введите разные названия команд');field.reportValidity()
 setTimeout(()=>field.setCustomValidity(''),100)
 return false
}
function resetStage(p){
 if(p===2){s.d=0;s.danceDone=false;return}
 const [key,len,split]=p===4?['r',16,8]:p===0?['q',20,12]:['k',46,46]
 for(let j=0;j<len;j++)clearVote(key+j,j<split?1:2)
 if(p===1){s.done=[];delete s.take}else s[key]=0
}
function launchGame(part){
 if(s.last===3){
 if(!confirm('Начать новую игру? Итоговый счёт и прогресс будут сброшены.'))return
 s={...fresh(),names:s.names};render()
 }
 if(s.last!=null){
 if(part==null){s.page=s.last;s.cover=s.resumeCover||'';if(s.cover==='category'&&s.c<0)s.cover='';render();return}
 const used=part===4?s.r||s.votes?.r0!=null:part===0?s.q||s.votes?.q0!=null:part===1?s.done.length:s.d||s.danceDone
 if(used){
 if(!confirm('Начать этот этап заново? Его результаты будут сброшены. Счёт остальных этапов сохранится.'))return
 resetStage(part)
 }
 go(part,'stage');return
 }
 const fields=[$('firstTeam'),$('secondTeam')]
 fields.forEach((f,i)=>f.value=s.names[i]==='Команда '+(i+1)?'':s.names[i])
 $('teamForm').onsubmit=e=>{
 e.preventDefault()
 const names=fields.map(f=>f.value.trim()||f.placeholder);if(!checkNames(names,fields[1]))return;s.names=names
 $('setup').close()
 go(part??4,"stage")
 }
 $('setup').showModal()
 fields[0].select()
}
function go(i,cover=''){if($('song'))stop();if(i===-1)s.resumeCover=s.cover||'';s.cover=cover||'';s.page=i;if(i!==-1)s.k=s.c=-1;render()}
function team(i){return `<div class="team" style="--c:${colors[i]}"><span>${esc(s.names[i])}</span><strong aria-live="polite" id="score${i}">${s.score[i]}</strong></div>`}
function keyForTask(){if(s.page===4)return "r"+s.r;return s.page===0?'q'+s.q:s.page===1?'k'+s.k:'d'+s.d}
function valueForTask(){if(s.page===4)return s.r<8?1:2;return s.page===0?(s.q<12?1:2):s.page===2?0:1}
function choices(){
 const n=valueForTask(),old=s.votes?.[keyForTask()]
 if(!n)return '<small>Танцуем без баллов</small>'
 return `<div class="votes"><small>${s.page===2?'Кто победил?':'Кто ответил правильно?'} · ${n} ${n===1?'балл':'балла'}</small><div class="row">${[0,-1,1].map(i=>`<button class="vote" aria-pressed="${old===i}" style="--tone:${i<0?'#372e39':colors[i]}" onclick="if(event.detail<2)award(${i})">${old===i?'✓ ':''}${i<0?'Никто':esc(s.names[i])}${old===i&&i>=0?' +'+n:''}</button>`).join('')}</div></div>`
}
function clearVote(key,n){
 const old=s.votes?.[key]
 if(old===0||old===1)s.score[old]=Math.max(0,s.score[old]-n)
 if(s.votes)delete s.votes[key]
}
function award(i){if(s.page===1&&(!s.take?.ready||s.take.k!==s.k))return;
 const key=keyForTask(),n=valueForTask()
 if(!n||s.votes?.[key]===i)return
 clearVote(key,n)
 s.votes??={}
 s.votes[key]=i
 if(i>=0)s.score[i]+=n
 if(s.page===1){stop();delete s.take;mark();return}
 save()
 for(let j=0;j<2;j++)$('score'+j).textContent=s.score[j]
 document.querySelector('.votes').outerHTML=choices()
 showResult()
}
function showResult(){
 if(!document.querySelector('.votes')||s.votes?.[keyForTask()]==null)return
 if(s.page===4){$('guess').textContent=phrases[s.r];$('guess').classList.add('lime');$('actions').hidden=true;$('clue').hidden=true}
 if(s.page===0){if(s.q<12)$('answer').hidden=false;else tell(true)}

}
function guide(){help.innerHTML=`<h2 style="font-size:1.6em">Пульт ведущего</h2>
<p><b>01 · Разогрев · 12 минут</b><br>Угадайте 8 поговорок и 8 алкофраз по картинкам. На одну картинку — около 45 секунд. Выберите команду или «Никто», чтобы открыть ответ. За поговорку — 1 балл, за алкофразу — 2.</p><p><b>02 · Разминка · 18 минут</b><br>Разделите зал на две команды. В первом раунде прочитайте 12 загадок за 10 минут. Во втором покажите 8 открыток, по минуте на каждую. Попросите назвать песню. Если зал затрудняется, откройте подсказку. За загадку — 1 балл, за открытку — 2. Нажмите название команды, которая первой ответила правильно, или «Никто». Ответ откроется автоматически. Чтобы исправить результат, выберите другой вариант.</p>
<p><b>03 · Пой-бой · 32 минуты</b><br>Команды по очереди выбирают жанр. Запустите отрывок. После окончания отрывка секундомер запустится сам. Когда команда закончила петь, нажмите «Стоп» или выберите команду. Обычная пауза не запускает секундомер. Повторный запуск музыки начинает новую попытку. Если команда не справилась, соперники могут перехватить ход. Нажмите название команды, чтобы начислить 1 балл, или «Никто». Сразу откроется следующий трек категории. Когда треки закончатся, выберите новую категорию. Баллы доступны после окончания отрывка. Кнопка «Вернуть трек» отменяет последний балл и открывает предыдущую песню.</p>
<p><b>04 · Танцпол · 16 минут</b><br>На каждое задание дайте около двух с половиной минут с объяснением и показом. Запустите бит на две минуты. Танцевальный финал проходит без баллов. Счёт остаётся таким, каким он был после «Пой-боя».</p>
<p>Счёт и прогресс сохраняются в этом браузере, если разрешено локальное хранение.</p>
<div class=row>${s.names.map((n,i)=>'<input aria-label="Команда '+(i+1)+'" maxlength=16 id="n'+i+'" value="'+esc(n)+'">').join('')}</div><br><div class=row>${btn('Новая игра','resetGame()')}${btn('Готово','applyNames()','cta')}</div>`;help.showModal()}
function applyNames(){let names=s.names.map((v,i)=>$('n'+i).value.trim()||v);if(!checkNames(names,$('n1')))return;help.close();if(names.join('|')!==s.names.join('|')){s.names=names;render()}}
function restartShow(){if(!confirm('Играть сначала? Счёт и прогресс будут сброшены. Названия команд сохранятся.'))return;s={...fresh(),names:s.names};render()}
function resetGame(){if(confirm('Обнулить счёт и все задания?')){s=fresh();help.close();render()}}
const stageOrder=[4,0,1,2]
const descriptions=[
'Разгадайте по картинкам сначала поговорки, затем алкофразы. Баллы получает команда, которая первой назовёт верный ответ.',
'Угадайте песни по загадкам и открыткам. Кто первым назовёт песню, тот получит баллы!',
'По очереди выбирайте категорию. Когда музыка стихнет, продолжайте петь без фонограммы. Если команда собьётся, соперники могут перехватить ход.',
'Вставайте и выходите на танцпол! Впереди шесть заданий под музыку. Счёт уже зафиксирован, теперь танцуем все вместе.'
]
const roundInfo=[
['Поговорки','Посмотрите на картинку и назовите поговорку, которую художник изобразил буквально.'],
['Алкофразы','Какая знакомая фраза о застолье спрятана на открытке? Соберите подсказки в одно выражение.'],
['Угадай песню','Послушайте загадку и первыми назовите песню.'],
['Песни в картинках','На каждой открытке спрятано название песни или строчка из неё. Узнайте песню и назовите её.']]
function roundIndex(){return s.page===4?+(s.r>=8):2+ +(s.q>=12)}
function coverHeader(){
 const j=stageOrder.indexOf(s.page)
 if(s.cover==='stage')return 'Этап '+pad(j+1)+' / 04'
 if(s.cover==='category')return 'Пой-бой · Категория'
 if(s.page===2)return 'Танцпол · Раунд '+pad(s.d+1)+' / 06'
 return parts[j]+' · Раунд '+pad(roundIndex()%2+1)+' / 02'
}
function coverPage(){
 const j=stageOrder.indexOf(s.page),r=roundIndex(),tone=['#ffdc70',colors[2],colors[1],colors[0]][j]
 let title=parts[j],desc=descriptions[j],info=['2 раунда · 16 картинок','2 раунда · 20 песен','8 категорий · 1 балл за песню','6 раундов · без баллов'][j],action=['К раундам →','К раундам →','Выбрать категорию →','К танцам →'][j]
 if(s.cover==='category'){title=cats[s.c];desc='Слушайте отрывок и продолжайте песню, когда музыка остановится. Секундомер покажет, сколько вы пели сами.';info='Осталось треков · '+ids(s.c).filter(k=>!s.done.includes(k)).length;action='К треку →'}
 else if(s.cover==='round'){
 if(s.page===2){[title,desc]=dance[s.d];info='2 минуты · без баллов';action='Начать танец →'}
 else{[title,desc]=roundInfo[r];info=(r===2?'12 загадок':'8 картинок')+' · '+(r%2?'2 балла':'1 балл')+' за ответ';action='Начать раунд →'}
 }
 return `<section class="intro" style="--tone:${tone}"><svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${marks[j]}</svg><h2>${title}</h2><p>${desc}</p><small>${info}</small>${btn(action,'openCover()','cta')}</section>`
}
function openCover(){
 if(s.cover==='category'){let j=s.c;s.cover='';pick(j);return}
 const play=s.cover==='round'&&s.page===2
 s.cover=s.cover==='stage'&&s.page!==1?'round':''
 render()
 if(play)groove(document.querySelector('main .cta'))
}
function progressLine(){
 if(s.cover)return '<div class="tag progress">'+coverHeader()+'</div>'
 let text=''
 if(s.page===4)text='Разогрев · '+(s.r<8?'Поговорки':'Алкофразы')+' · '+pad(s.r%8+1)+' / 08'
 if(s.page===0)text='Разминка · Раунд '+(s.q<12?'1 · '+pad(s.q+1)+' / 12':'2 · '+pad(s.q-11)+' / 08')
 if(s.page===1)text=s.k<0?'Пой-бой · сыграно '+s.done.length+' / 46':cats[s.c]+' · трек '+(s.k-start[s.c]+1)+' из '+ids(s.c).length
 if(s.page===2)text='Танцпол · '+pad(s.d+1)+' / 06'
 return text?'<div class="tag progress">'+text+'</div>':''
}
function podium(){
 const win=s.score[0]===s.score[1]?-1:Number(s.score[1]>s.score[0])
 const tint=win<0?'#ffdc70':colors[win]
 const confetti=Array.from({length:84},(_,i)=>`<i style="left:${(i*37)%101}%;background:${[...colors,'#ffdc70','#fff7e8'][i%5]};animation-delay:${(i%19)*.105}s;animation-duration:${3+i%7*.37}s;--drift:${(i%11-5)*1.5}vw"></i>`).join('')
 return `<div class="confetti" aria-hidden="true">${confetti}</div>
 <section class="podium" style="--champ:${tint}">
 <svg viewBox="0 0 160 96" aria-hidden="true" fill="currentColor"><path d="M47 13H113L106 62H54Z" opacity=".01"/><path d="M46 66L35 21L63 43L80 8L97 43L125 21L114 66ZM47 73H113V83H47Z"/><path d="M16 39L20 50L31 54L20 58L16 69L12 58L1 54L12 50ZM143 8L147 19L158 23L147 27L143 38L139 27L128 23L139 19Z"/></svg>
 <small>${win<0?'Итоги вечера':'Победители вечера'}</small>
 <h2>${win<0?'Ничья!':esc(s.names[win])}</h2>
 <div class="tally">${s.names.map((n,j)=>`<div style="--club:${colors[j]}"><b>${s.score[j]}</b><span>${esc(n)}</span></div>`).join('<em>:</em>')}</div>
 ${btn('В меню',jump(-1),'compact')}</section>`
}
function render(){
stop();shown=false;save()
let p=s.page,h=p<0,i=p===0?s.q:s.d,a=quiz[s.q],b=dance[s.d],k=s.k,c=s.c,fin=p===3
let body=s.cover?coverPage():h?art+`<div class="heroSpacer" aria-hidden="true"></div><h1>ПОЙ<br><em>БОЙ</em></h1>${btn(s.last===3?'Новая игра':s.last!=null?'Продолжить игру':'Начать игру','launchGame()','cta')}`:
fin?podium():
p===4?heatCard():p===1?board():p===0&&i>=12?picture(i-12):
`<h2 class="${p?'danceName':''}">${p?b[0]:a[0]}</h2>`+
(p?`<p>${b[1]}</p><h2 class=lime id=cue style="font-size:2em">02:00</h2>${btn('▶ Запустить бит','groove(this)','cta')}${choices()}`:
`<h2 id=answer class=lime hidden>${a[1]}</h2>${choices()}`)+
(p?`<div class=row>${i?btn('← Назад','move(-1)'):''}${btn(i===5?'Итоги →':'Дальше →','move(1)')}</div>`:'')
app.innerHTML=`<header class="${h?'home':''}">${h?'<div class="gameLabel tag"><svg aria-hidden="true" width="28" height="22" viewBox="0 0 28 22" fill="none" stroke="#ff6446" stroke-width="3"><path d="M2 8v6M8 3v16M14 0v22M20 5v12M26 8v6"/></svg>Музыкальная игра</div>':btn('<b>♫</b> ПОЙ БОЙ',jump(-1),'logo')}${progressLine()}<div class=row>${h?'<small>2 команды · 78 мин</small>':''}<button class="compact rules" aria-label="Правила" title="Правила" onclick="guide()"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.5 2.6Q12 12.4 12 14M12 17v.1"/></svg></button>${h?'<button class="compact screen restart" title="Играть заново" aria-label="Играть заново" onclick="restartShow()"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4v6h6M3.5 10a9 9 0 1 1 1 7"/></svg></button>':''}<button class="compact screen fullscreen" title="На весь экран" aria-label="На весь экран" onclick="full()"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.2"><path d="M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15"/></svg></button>${h?'<div class="host"><div><span>Ведущий</span>Александр Глазков</div><img src="'+hostPhoto+'" alt="Александр Глазков"></div>':''}</div></header><main class="${h?'hero':''}">${body}</main>`+(h?'<nav>'+parts.map((t,j)=>`<button style="--c:${['#ffdc70',colors[2],colors[1],colors[0]][j]}" onclick="launchGame(${[4,0,1,2][j]})"><b>0${j+1}</b><span>${t}<small>${mins[j]} мин</small></span><svg aria-hidden="true" viewBox="0 0 100 100" fill="currentColor">${marks[j]}</svg></button>`).join('')+'</nav>':fin?'':`<footer>${team(0)}${s.cover?btn('В меню',jump(-1),'compact'):p===4?heatNav():p===0?warmNav():btn('В меню',jump(-1),'compact')}${team(1)}</footer>`)
if(k>=0&&p===1){const audio=$('song');if(s.take?.k!==k)s.take={k,ready:false,pos:0}
 const take=s.take
 audio.onloadedmetadata=()=>{if(take.pos&&!take.ready)audio.currentTime=Math.min(take.pos,audio.duration);updatePlayer()}
 audio.ontimeupdate=()=>{if(!take.ready&&!audio.ended&&audio.currentTime>0)take.pos=audio.currentTime;updatePlayer()}
 audio.onended=startSinging
 audio.onplay=()=>{
 endSinging();s.take=take;Object.assign(take,{ready:false,pos:audio.currentTime,ms:0});save()
 $('vinyl').style.animationPlayState='running';singDisplay(0);$('status').textContent='Продолжите песню!';$('cut').hidden=true;updatePlayer()
 }
 audio.onpause=()=>{$('vinyl').style.animationPlayState='paused';updatePlayer();save()}
 audio.onerror=()=>$('status').textContent='Ошибка звука. Откройте файл в Chrome.'
 audio.src=music[k];updatePlayer()
 if(take.ready){singDisplay(take.ms||0);$('status').textContent=titles[k]}
}
if(!s.cover&&(p===0||p===4)){const main=app.querySelector('main'),stage=document.createElement('div');stage.className='warmStage';main.classList.add('warm');while(main.firstElementChild&&!main.firstElementChild.matches('.votes'))stage.append(main.firstElementChild);main.prepend(stage)}
showResult();labelFull();if(!h){s.last=p;s.resumeCover=s.cover||"";save()}
}
function labelFull(){let b=document.querySelector('.fullscreen');if(b){b.title=document.fullscreenElement?'Выйти из полноэкранного режима':'На весь экран';b.setAttribute('aria-label',b.title)}}
document.addEventListener('fullscreenchange',labelFull)
function full(){if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen();else alert('Используйте полноэкранный режим браузера')}
const puzzles=[
['Белые розы','Ласковый май','Вспомните хит Юрия Шатунова. Цветам предстоит провести ночь на морозе.'],
['Голубой вагон','Владимир Ферапонтов','В мультфильме эту песню поёт крокодил Гена.'],
['Сердцеедка','Егор Крид','Как одним словом назвать девушку, которая разбивает сердца?'],
['Часы','Валерия','В припеве певица просит подарить ей этот предмет.'],
['Я куплю тебе дом','Лесоповал · «А белый лебедь на пруду…»','Птица появляется в припеве. А в названии герой обещает купить жильё.'],
['Тает лёд','Грибы','Что происходит с кубиком в тепле? Вспомните танцевальный хит 2017 года.'],
['Лондон — Париж','Иракли','Хит нулевых. Назовите две столицы по маршруту самолёта.'],
['Салют, Вера!','Валерий Меладзе','Первое слово можно увидеть в небе, а второе — женское имя.']]
const phrases='Нафига козе баян?|Не пей — козлёночком станешь.|Как собаке пятая нога.|Баба с возу — кобыле легче.|Не делай из мухи слона.|Как корове седло.|Не тяни кота за хвост|Цирк уехал — клоуны остались|Трубы горят|Под мухой|Сообразить на троих|Зелёный змий|На автопилоте|Приговорить бутылку|Поймать вертолёты|Пропустить стаканчик'.split('|')
const hints='Зачем животному музыкальный инструмент?|Вспомните сказку об Алёнушке и Иванушке.|Посчитайте лапы.|Кому стало легче?|Не преувеличивайте.|Что здесь не к месту?|Так говорят, когда кто-то медлит.|Кто остался, когда представление закончилось?|Что происходит на крыше?|Кто над головой?|Сколько человек решают задачу?|Вспомните цвет и старинное название рептилии.|Соедините транспорт и профессию.|Какое решение вынес судья?|Что удалось схватить руками?|Кому разрешили пройти?'.split('|')
function heatCard(){
 let [file,x,y]=heatMap[s.r]
 return `<div class="post heat"><div class="scene" role="img" aria-label="Загадка ${s.r%8+1}" style="background-image:url(${heatFiles[file]});background-size:${file<3?'100%':'200%'} auto;background-position:${x}% ${y}%"></div><section><h2 id=guess>${s.r<8?'Угадайте поговорку':'Угадайте алкофразу'}</h2><p hidden id=clue>${hints[s.r]}</p><div id=actions>${btn('Подсказка',"$('clue').hidden=false;this.parentElement.hidden=true")}</div></section></div>${choices()}`}
function heatNav(){return `<div class=steps>${s.r?btn('← Назад','s.r--;render()'):btn('К алкофразам',"s.r=8;s.cover='round';render()")}${btn('В меню',jump(-1))}${btn(s.r===15?'К разминке →':s.r===7?'Алкофразы →':'Дальше →',s.r===15?"go(0,'stage')":"s.r++;if(s.r===8)s.cover='round';render()" )}</div>`}
function warmNav(){
return `<div class="steps">${s.q?btn('← Назад','move(-1)'):btn('К открыткам',"s.q=12;s.cover='round';render()")}${btn('В меню',jump(-1))}${btn(s.q===19?'К «Пой-бою» →':s.q===11?'Раунд 2 →':'Дальше →','move(1)')}</div>`}
function picture(j){
return `<div class=post><img src="${postcards[j]}" alt="Открытка-загадка ${j+1}"><section>

<h2 id=guess>Какая песня на открытке?</h2>
<p id=clue hidden></p>
<div class=row id=actions>${btn('Подсказка','tell(false);this.parentElement.hidden=true')}</div>
</section></div>${choices()}`}
function tell(answer){let [title,artist,hint]=puzzles[s.q-12];$('clue').hidden=false;$('clue').textContent=answer?artist:hint;if(answer){$('guess').textContent=title;$('guess').classList.add('lime');$('actions').hidden=true}}
function move(n){if(s.page===2&&!s.danceDone&&!confirm('Завершить танец до окончания двух минут?'))return;s.danceDone=false;let d=s.page===2,key=d?'d':'q';if(s[key]+n>(d?5:19))go(s.page+1,d?'':'stage');else{s[key]+=n;if(n>0&&(d||s.q===12))s.cover='round';render()}}
function ids(j){return Array.from({length:start[j+1]-start[j]},(_,i)=>start[j]+i)}
function pick(j){s.c=j;s.k=ids(j).find(x=>!s.done.includes(x));render()}
function mark(){
 const c=s.c
 if(s.k<0||s.done.includes(s.k))return
 s.done.push(s.k)
 if(ids(c).some(k=>!s.done.includes(k)))pick(c)
 else go(1)
}
function undo(){
 const k=s.done.pop();if(k==null)return
 clearVote('k'+k,1);stop();delete s.take;s.k=k;s.c=cats.findIndex((_,j)=>ids(j).includes(k));render()
}
function previous(){
 const k=s.done.at(-1),i=s.votes?.['k'+k]
 if(k==null)return ''
 return `<div class="previous" role="status">${i==null?'Последний трек':i<0?'Никто · 0':esc(s.names[i])+' +1'} ${btn('↶ Вернуть трек','undo()','compact')}</div>`
}
function playback(){
 const a=$('song')
 if(!a.paused){a.pause();return}
 if(a.ended)a.currentTime=0
 a.play().catch(()=>{if(a===$('song'))$('status').textContent='Не удалось запустить звук'})
}
function updatePlayer(){
 const a=$('song');if(!a)return
 $('playSong').textContent=a.paused?(a.ended?'↻ Повторить':a.currentTime?'▶ Продолжить':'▶ Включить'):'Ⅱ Пауза'
 $('playSong').closest('.player').classList.toggle('playing',!a.paused)
 $('duration').textContent=fmt(Math.floor(a.currentTime))+' / '+fmt(Math.floor(a.duration||0))
 $('bar').value=a.duration?a.currentTime/a.duration:0
 document.querySelectorAll('.vote').forEach(el=>el.disabled=!s.take?.ready)
}

function board(){let c=s.c,k=s.k
if(k<0)return `<h2>${s.done.length===46?'Все песни сыграны!':'Выберите категорию'}</h2><div class=grid>${cats.map((t,j)=>{let list=ids(j),left=list.filter(x=>!s.done.includes(x)).length;return `<button class=cat style="--c:${colors[j%3]}" onclick="s.c=${j};s.cover='category';render()"  ${left?'':'disabled'}><b>${t}</b><i>${list.map(x=>'<u class="'+(s.done.includes(x)?'done':'')+'"></u>').join('')}</i><small>Осталось ${left} из ${list.length}</small></button>`}).join('')}</div><div class=row>${previous()}${btn('На танцпол →',"go(2,'stage')",'cta')}</div>`
return `<div class=watch><div id=vinyl class=disc></div><b id="clock" title="Пение без музыки">00:00,0</b></div><h2 id=status>Продолжите песню!</h2><div class="row"><audio id=song hidden></audio><div class=player><button id=playSong onclick="playback()">▶ Включить</button><progress aria-label="Фрагмент" id=bar max=1 value=0></progress><span id=duration></span></div><button id="cut" class="cta" hidden onclick="endSinging()">Стоп</button></div>${choices()}<div class=row><button onclick="leaveTrack()">К категориям</button>${previous()}</div>`}
function leaveTrack(){stop();delete s.take;go(1)}


window.addEventListener('pagehide',()=>{endSinging();save()})
function groove(el){
if(ctx){stop();el.textContent='▶ Сначала';$('cue').textContent='02:00';return}
s.danceDone=false;ctx=new AudioContext();ctx.resume();let d=s.d,b=dance[d],step=15/b[3],pos=0,base=ctx.currentTime+.08,notes=[[0,5,7,5],[0,3,7,10],[0,7,5,3],[0,0,3,5],[0,10,7,5],[0,5,10,7]][d]
let noise=ctx.createBuffer(1,ctx.sampleRate*.2,ctx.sampleRate),buf=noise.getChannelData(0);for(let i=0;i<buf.length;i++)buf[i]=Math.random()*2-1
function hit(t,f,v,len,type='sine',end=0){let o=f?ctx.createOscillator():ctx.createBufferSource(),g=ctx.createGain();if(f){o.type=type;o.frequency.value=f;if(end){o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+len*.5)}}else{o.buffer=noise;let hp=ctx.createBiquadFilter();hp.type='highpass';hp.frequency.value=len<.07?7000:1500;o.connect(hp);hp.connect(g)}
g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+len);if(f)o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+len)}
el.textContent='■ Остановить'
beat=setInterval(()=>{let t=ctx.currentTime-base;if(t>=120){s.danceDone=true;save();stop();el.textContent='▶ Ещё раз';$('cue').textContent='Аплодисменты!';return}
let bar=Math.max(0,Math.floor(t/(16*step))),n=Math.floor(bar/8),msg=[n%2?b[2]:'',n?b[2].split('|')[Math.min(2,n-1)]:'',bar%4===0&&bar?b[2]:'',bar%8===7?b[2]:'',s.names[Math.floor(bar/4)%2],n>1?b[2]:s.names[n]][d]
$('cue').textContent=(msg?msg+' · ':'')+fmt(Math.min(120,Math.ceil(120-t)))
while(pos*step<t+.18&&pos*step<120){let j=pos%16,r=Math.floor(pos/16),at=base+pos++*step,root=55*2**(notes[Math.floor(r/2)%4]/12)
if(d===3&&r%8===7)continue
if(j%4===0)hit(at,162,.55,.31,'sine',43)
if(j%8===4)hit(at,0,.24,.15)
if(j%2===0||r%4===3)hit(at,0,j%4===2?.14:.055,.046)
if([2,6,9,10,14].includes(j))hit(at,root*(j===9?2:1),.26,.31,'triangle')
if([0,3,6,10,12,15].includes(j)&&r%8!==6){let f=root*4*2**([0,7,12,15,12,7,3,10][(j+r+d)%8]/12);hit(at,f,.095,.34,'triangle');hit(at,f*1.5,.04,.22)}
}},40)}
const hostPhoto='assets/images/host.png'
const heatMap=[[0, 0, 0], [1, 0, 0], [2, 0, 50], [3, 100, 0], [3, 0, 100], [3, 100, 100], [4, 0, 0], [4, 100, 0], [5, 0, 0], [5, 100, 0], [5, 0, 100], [5, 100, 100], [6, 0, 0], [6, 100, 0], [6, 0, 100], [6, 100, 100]],heatFiles=["assets/images/warmup/01.jpg", "assets/images/warmup/02.jpg", "assets/images/warmup/03.jpg", "assets/images/warmup/04.jpg", "assets/images/warmup/07.jpg", "assets/images/warmup/09.jpg", "assets/images/warmup/13.jpg"]
const postcards=["assets/images/songs/01.png", "assets/images/songs/02.png", "assets/images/songs/03.png", "assets/images/songs/04.png", "assets/images/songs/05.png", "assets/images/songs/06.png", "assets/images/songs/07.png", "assets/images/songs/08.png"]
const music=["assets/audio/01.m4a", "assets/audio/02.mp3", "assets/audio/03.m4a", "assets/audio/04.m4a", "assets/audio/05.m4a", "assets/audio/06.m4a", "assets/audio/07.m4a", "assets/audio/08.m4a", "assets/audio/09.m4a", "assets/audio/10.m4a", "assets/audio/11.m4a", "assets/audio/12.m4a", "assets/audio/13.m4a", "assets/audio/14.m4a", "assets/audio/15.m4a", "assets/audio/16.m4a", "assets/audio/17.mp3", "assets/audio/18.m4a", "assets/audio/19.m4a", "assets/audio/20.m4a", "assets/audio/21.m4a", "assets/audio/22.m4a", "assets/audio/23.m4a", "assets/audio/24.m4a", "assets/audio/25.m4a", "assets/audio/26.m4a", "assets/audio/27.m4a", "assets/audio/28.m4a", "assets/audio/29.m4a", "assets/audio/30.m4a", "assets/audio/31.m4a", "assets/audio/32.m4a", "assets/audio/33.m4a", "assets/audio/34.m4a", "assets/audio/35.m4a", "assets/audio/36.m4a", "assets/audio/37.m4a", "assets/audio/38.m4a", "assets/audio/39.m4a", "assets/audio/40.m4a", "assets/audio/41.mp3", "assets/audio/42.mp3", "assets/audio/43.mp3", "assets/audio/44.mp3", "assets/audio/45.mp3", "assets/audio/46.mp3"]
render()
