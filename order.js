// 預先點餐：菜單＋統計。要改菜單只改 MENUS：一行一道「菜名｜價格」（沒有價格就只寫菜名），菜名前加 👍＝店家推薦
// 菜名就是統計的代號：開始點餐後改「菜名」，那道菜的票會歸零（改價格、換順序沒關係）
// 第三欄（main、soup…）＝同名的這幾類，每人只能選一個；第四欄＝勾了之後要接著選的子項目。cats 留空＝顯示「菜單還沒來」；done:true＝已定案，只給看、不能勾；img＝用菜單圖代替清單（cats 仍要寫對，給報讀軟體念）
const MENUS=[
{id:'x',tab:'12/25 中午',name:'行水餐坊',done:true,img:'menu-1225-lunch-v2.webp',note:'16 人分兩桌，孫子輩 7 人一桌，長輩 9 人一桌。兩桌菜色、菜量相同。',cats:[
['每桌菜色',`泰式椒麻雞
玉露蒸鱸魚
彩椒豆酥牛
鹹蛋燴松阪
四季酥肥腸
酥炸椒鹽軟殼蟹
紅燒蛋豆腐
季節鮮時蔬
清炒綠絲瓜
虱目魚皮湯`]]},
{id:'l',tab:'12/25 晚上',name:'LaFois 時光',note:'這餐是一人一套的法式晚餐，請選湯、主餐和飲料。每個人都會有：炸廣島牡蠣溫沙拉、自製手工麵包、紅鮋魚佐龍蝦醬汁、甜點、茶點。',cats:[
['湯（選一種）',`雞肉澄清湯
白花椰菜濃湯`,'soup'],
['主餐（選一種）',`櫻桃鴨胸
Choice 牛小排
小犢牛帶骨肋眼（肉質較嫩）
紐西蘭小羔羊`,'main'],
['飲料（選一種）',`茶
咖啡`,'drink']]},
{id:'c',tab:'12/26 中午',name:'澄石野老林',done:true,tally:true,note:'大家都點好了，已經交給餐廳。下面是菜單，給大家參考。',cats:[
['套餐（附開胃菜、茶碗蒸、湯）',`江戶浦燒鯛｜388
關東吃飯牛｜398
九州角煮豚（每日限量）｜438
橫須咖哩雞（微辣偏甜）｜438
長崎天麩蝦＋素燥飯｜498
長崎天麩蝦＋烏龍麵｜498`,'main'],
['蔬食套餐（附開胃菜、湯、甜品）',`天婦羅素燥飯｜438
日式炸杏排飯｜438
天婦羅讚岐烏龍沾麵｜458
羅勒堅果燉飯｜468
松露奶油野菇燉飯｜468`,'main'],
['鍋物（附肉品、副餐）',`和風鮮味鍋｜428
香草番茄鍋｜438
極品麻辣鍋｜468
泰式酸辣鍋｜468
韓式泡菜鍋｜468
香醇牛奶鍋｜488`,'main',[
  ['肉品',`極上雪花牛｜+68
嚴選梅花豚
鮮嫩雞腿肉`,'meat'],
  ['副餐',`白飯
寬冬粉
素燥飯｜+20`,'side']]]]},
];
// 座位表：round＝圓桌（s 從 12 點鐘方向順時針排）；long＝長桌（top 上排、bot 下排由左到右，l／r 兩頭）。
// 寫「人」或「人:座號」（座號照餐廳的編號，沒有就不寫）
const SEATS={
x:[{t:'長輩桌（9 人）',k:'round',s:'dad mom yt hy wl sj popo mz lolo'},
   {t:'孫子輩桌（7 人）',k:'round',s:'py pd pdw jd jk zj zc'}],
l:[{t:'長桌（16 人）',k:'long',top:'pdw pd yt dad mom lolo jk jd',bot:'py hy wl sj zc zj mz popo'}],
c:[{t:'B1 桌（9 人，盤腿位）',k:'long',l:'dad:B1-5 mom:B1-4',top:'hy:B1-3 yt:B1-2 mz:B1-1',bot:'wl:B1-6 sj:B1-7 popo:B1-8',r:'lolo:B1-9'},
   {t:'B2 桌（7 人，盤腿位）',k:'long',top:'py:B2-6 zc:B2-7 zj:B2-8',bot:'pd:B2-3 pdw:B2-2 jd:B2-1',r:'jk:B2-9'}]};
// ponytail: 借用總召待辦的「勾選」存檔（分頁「待辦勾選」），key＝o-餐-菜名雜湊-人，不必重新部署後端；要備註或份數時再開獨立分頁
const EATERS=[...CAST.map(c=>[c[0],c[1]]),['popo','婆婆']],EATER=Object.fromEntries(EATERS);
const oHash=s=>{let h=5381;for(const c of s)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
const oParse=m=>([t,list,one,subs=[]])=>({t,one,subs:subs.map(oParse(m)),items:list.split('\n').map(l=>{
  const [n,price='']=l.split('｜'),name=n.replace('👍','');
  return{name,rec:n!==name,price:/^\d/.test(price)?'$'+price:price,code:`o-${m.id}-${oHash(name)}`,one}})});
for(const m of MENUS)m.cats=m.cats.map(oParse(m));
const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
let oMeal=MENUS[0],oOn=new Set(),oReady=false,oQueue=[],oBusy=false;
const oSay=(t,err)=>{$('oMsg').textContent=t;$('oMsg').className='status'+(err?' err':'')};
const oItems=m=>m.cats.flatMap(c=>c.items);
const oSubs=m=>m.cats.flatMap(c=>c.subs);
const oHas=(it,id)=>oOn.has(it.code+'-'+id);
// 統計用：名字後面接上他選的子項目，例：婆婆（嚴選梅花豚、白飯）
const oPicked=(c,id)=>c.subs.length?`（${c.subs.map(s=>s.items.find(x=>oHas(x,id))?.name||s.t+'還沒選').join('、')}）`:'';
const oWho=it=>EATERS.filter(([id])=>oOn.has(it.code+'-'+id)).map(e=>e[1]);

function oSubBox(s){ // 勾選的鍋物底下：肉品、副餐各選一種
  const me=$('oWho').value;
  return el('fieldset',{},el('legend',{},s.t+'（選一種）'),...s.items.map(it=>{
    const rb=el('input',{type:'radio',name:'sub-'+s.one,checked:oHas(it,me),disabled:!oReady});
    rb.dataset.code=it.code;rb.onchange=()=>oPick(it,true);
    return el('label',{},rb,el('span',{},it.name+(it.price?` ${it.price}`:'')))}));
}
function oSeat(){ // 畫座位表；「我是」選了誰，誰的位子就亮金色
  const me=$('oWho').value,ts=SEATS[oMeal.id]||[];
  const seats=str=>(str||'').split(' ').filter(Boolean).map(x=>{const [id,no='']=x.split(':');
    return el('span',{className:'st'+(id===me?' me':'')},no?el('small',{},no):'',EATER[id])});
  const txt=str=>(str||'').split(' ').filter(Boolean).map(x=>EATER[x.split(':')[0]]).join('、');
  $('oSeat').hidden=!ts.length;
  $('oSeatBody').replaceChildren(...ts.map(t=>{
    const box=el('div',{className:t.k==='round'?'rt':'lt',role:'img'});
    if(t.k==='round'){box.setAttribute('aria-label',`${t.t}，從上方順時針：${txt(t.s)}`);
      const ss=seats(t.s);ss.forEach((e,i)=>{const a=i/ss.length*2*Math.PI;e.style.left=50+40*Math.sin(a)+'%';e.style.top=50-40*Math.cos(a)+'%'});
      box.append(el('i',{className:'bar'}),...ss)}
    else{box.setAttribute('aria-label',`${t.t}，上排：${txt(t.top)}；下排：${txt(t.bot)}`+(t.l?`；左邊：${txt(t.l)}`:'')+(t.r?`；右邊：${txt(t.r)}`:''));
      box.append(el('div',{className:'row top'},...seats(t.top)),el('div',{className:'end l'},...seats(t.l)),
        el('i',{className:'bar'}),el('div',{className:'end r'},...seats(t.r)),el('div',{className:'row bot'},...seats(t.bot)))}
    return el('figure',{},el('figcaption',{},t.t),box)}));
}
function oRender(){
  const me=$('oWho').value;
  $('oTabs').replaceChildren(...MENUS.map(m=>{const b=el('button',{type:'button'},m.tab,el('small',{},m.name));
    b.setAttribute('aria-pressed',m===oMeal);b.onclick=()=>{oMeal=m;oRender()};return b}));
  const open=new Set([...document.querySelectorAll('#oMenu details[open]')].map(d=>d.dataset.k).filter(k=>k.startsWith(oMeal.id)));
  $('oNote').replaceChildren(oMeal.cats.length?oMeal.note:'晚餐是主廚搭配的法式料理，菜單還沒來。LOLO 跟主廚確認後會放上來。');
  if(oMeal.link)$('oNote').append(' ',el('a',{href:oMeal.link[1],target:'_blank',rel:'noopener'},oMeal.link[0]));
  oSeat();
  for(const e of [$('oWho'),document.querySelector('label[for=oWho]'),$('oMsg')])e.hidden=!!oMeal.done;
  if(oMeal.img)$('oMenu').replaceChildren(el('a',{href:oMeal.img,target:'_blank',rel:'noopener'},
    el('img',{src:oMeal.img,width:1728,height:2304,alt:`${oMeal.name}菜單：${oItems(oMeal).map(i=>i.name).join('、')}（點一下放大）`})));
  else $('oMenu').replaceChildren(...oMeal.cats.map((c,i)=>{
    const k=oMeal.id+i,mine=c.items.filter(it=>oOn.has(it.code+'-'+me)).length;
    const d=el('details',{open:open.has(k)||(!open.size&&(!i||oMeal.cats.length<4))},el('summary',{},c.t,mine?el('b',{},` 已選 ${mine}`):''),
      el('ul',{},...c.items.map(it=>{if(oMeal.done)return el('li',{className:'fixed'},it.name);const cb=el('input',{type:'checkbox',checked:oOn.has(it.code+'-'+me),disabled:!oReady||!me});
        cb.dataset.code=it.code;cb.onchange=()=>oPick(it,cb.checked);const n=oWho(it).length;
        return el('li',{},el('label',{},cb,el('span',{},(it.rec?'👍 ':'')+it.name,el('small',{},it.price)),el('em',{},n?n+' 人':'')),...(cb.checked?c.subs.map(oSubBox):[]))})));
    d.dataset.k=k;return d}));
  // 統計
  const rows=oItems(oMeal).map(it=>[it,oWho(it)]).filter(r=>r[1].length).sort((a,b)=>b[1].length-a[1].length);
  const done=new Set(rows.flatMap(r=>r[1])),wait=EATERS.map(e=>e[1]).filter(n=>!done.has(n));
  $('oStat').hidden=!oMeal.cats.length||(!!oMeal.done&&!oMeal.tally); // tally＝點餐關了但結果照樣列出，大家才查得到自己點什麼
  $('oStatTitle').textContent=`${oMeal.tab} ${oMeal.name}：${done.size} / ${EATERS.length} 人已點`;
  $('oStatList').replaceChildren(...rows.map(([it,who])=>el('li',{},el('b',{},`${it.name} × ${who.length}`),el('small',{},EATERS.filter(([id])=>oHas(it,id)).map(([id,n])=>n+oPicked(oMeal.cats.find(c=>c.items.includes(it)),id)).join('、')))));
  $('oWait').textContent=!oReady?'':wait.length?'還沒點：'+wait.join('、'):'全員都點好了！';
}
function oPick(it,on){
  const me=$('oWho').value;if(!me||!oReady)return;
  const set=(x,v)=>{const key=x.code+'-'+me;if(oOn.has(key)===v)return;v?oOn.add(key):oOn.delete(key);oQueue.push([key,v])};
  const subs=oSubs(oMeal).flatMap(c=>c.items);
  if(on&&it.one)for(const x of [...oItems(oMeal),...subs])if(x.one===it.one&&x!==it)set(x,false); // 同一組只能選一個
  set(it,on);
  if(!oMeal.cats.some(c=>c.subs.length&&c.items.some(x=>oHas(x,me))))for(const x of subs)set(x,false); // 改選套餐或取消鍋物：子項目一起清掉
  oRender();document.querySelector(`#oMenu [data-code="${it.code}"]`)?.focus({preventScroll:true});oFlush();
}
async function oFlush(){ // 一筆一筆存；全部存完才用伺服器的結果覆蓋畫面，連點才不會跳回去
  if(oBusy)return;oBusy=true;let j;
  try{
    while(oQueue.length){oSay('儲存中…');const [key,on]=oQueue[0];
      j=await(await fetch(API,{method:'POST',body:JSON.stringify({board:'todo',action:'toggle',key,on})})).json();
      if(!j.ok||j.board!=='todo')throw new Error(j.error);
      oQueue.shift()}
    oOn=new Set(j.checked);oRender();oSay('已存好 ✓');
  }catch(e){oQueue=[];await oLoad();oSay('剛剛那一下沒有存成功，請看一下勾選，再點一次。',true)}
  finally{oBusy=false}
  if(oQueue.length)oFlush();
}
async function oLoad(){
  try{const j=await(await fetch(API+'?board=todo')).json();if(j.board!=='todo')throw 0;
    if(!oQueue.length){oOn=new Set(j.checked);oReady=true;oSay($('oWho').value?'':'先選你是誰，就可以開始勾。')}}
  catch{oReady=false;oSay('點餐暫時連不上，等一下再重新整理看看。',true)}
  oRender();
}
for(const [id,n] of EATERS)$('oWho').add(new Option(n,id));
$('oWho').value=store.get('eater','');
$('oWho').onchange=()=>{store.set('eater',$('oWho').value);oSay('');oRender()};
const oEnter=()=>{if(location.hash==='#order'&&!oBusy)oLoad()};
addEventListener('hashchange',oEnter);oRender();oEnter();
addEventListener('beforeunload',e=>{if(oQueue.length)e.preventDefault()}); // 還沒存完就關頁面時提醒
