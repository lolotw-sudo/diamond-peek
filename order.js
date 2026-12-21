// 預先點餐：菜單＋統計。要改菜單只改 MENUS：一行一道「菜名｜價格」（沒有價格就只寫菜名），菜名前加 👍＝店家推薦
// 菜名就是統計的代號：開始點餐後改「菜名」，那道菜的票會歸零（改價格、換順序沒關係）
// 第三欄（main、soup…）＝同名的這幾類，每人只能選一個；第四欄＝勾了之後要接著選的子項目。cats 留空＝顯示「菜單還沒來」
const MENUS=[
{id:'x',tab:'12/25 中午',name:'行水餐坊',note:'這餐是合菜，一起分著吃。把你想吃的菜都勾起來，LOLO 會照票數點菜。價格是「小份／大份」。',link:['看原版菜單','menu-xingshui.webp'],cats:[
['主食',`香Q白米飯｜10
素食蛋炒飯｜100
👍上海菜香飯｜130
👍XO醬蛋炒飯｜130
牛肉蛋炒飯｜160`],
['時蔬、素食、蛋',`季節鮮時蔬｜80／120
清炒鮮蘆筍｜180／250
薑絲炒鮮菇｜120／180
清炒青花椰｜160
清炒綠絲瓜｜120／180
蛤仔燴絲瓜｜180／260
焗烤什錦菇｜270
辰心原味蛋｜130
辰心起司蛋｜180
辰心青蔥蛋｜170
辰心蝦仁蛋｜180
👍紅燒蛋豆腐｜270
泰式蛋豆腐｜230`],
['冷盤',`蔬果沙拉盤｜220
魚蛋沙拉盤｜270
櫻桃鴨沙拉｜260
中卷沙拉盤｜280
五香牛腱心｜280`],
['雞肉',`👍泰式椒麻雞｜250／360
宮保雞腿丁｜230／330
茄汁雞腿丁｜230／330
三杯雞腿丁｜250／350
👍焗烤香雞腿｜300／420`],
['豬肉',`原味烤五花｜290
原味松阪豬｜350
九轉燒肥腸｜210／280
👍麻油松阪豬｜260／340
四季酥肥腸｜250／320
麻辣燒肥腸｜240／300
👍橙汁嫩子排｜250／320
椒鹽嫩子排｜250／320
XO醬嫩子排｜250／320
蔥爆松阪豬｜250／330
麻辣松阪豬｜250／330
👍鹹蛋燴松阪｜270／340
松阪炒蘆筍｜280／350
👍德國香豬腳｜420`],
['牛肉',`👍日式奶油牛｜250／330
彩椒豆酥牛｜250／330
蔥爆牛肉片｜250／330
沙茶牛肉片｜250／330
青江炒牛肉｜250／330
👍苦瓜炒牛肉｜250／330
蛤蜊炒牛肉｜260／350
麻辣水煮牛｜250／350`],
['海鮮',`👍鮮芹爆雙鮮｜230／320
XO醬爆雙鮮｜230／320
沙茶爆雙鮮｜230／320
蔥燒紅尾蝦｜250／320
白灼紅尾蝦｜230／300
果律鮮蝦球｜180／250
泰式鮮蝦球｜180／250
胡麻鮮蝦球｜180／250
麻油紅尾蝦｜270／340
避風塘白蝦｜270／340
椒鹽酥龍珠｜230／300
四季酥魚皮｜220／290
玉露蒸鱸魚｜430
豆瓣鮮鱸魚｜450
樹子蒸鱸魚｜450
👍梅汁香酥魚｜460
豆瓣香酥魚｜460
火烤鮮鱸魚｜460
玉露蒸鱈魚｜480
樹子蒸鱈魚｜500
豆酥鱈魚排｜530
玉露蒸石斑｜570`],
['湯品',`豆腐蛤仔湯｜180／260
👍番茄養生湯｜190／270
虱目魚皮湯｜180／270
素齋什錦鍋｜280／420
九尾雞湯鍋｜300／470
巴西蘑菇雞｜300／470
剝皮辣椒雞｜320／470
麻油雞湯鍋｜320／500
👍砂鍋鮭魚頭｜390／540
薑絲鱸魚湯｜500
味噌鱸魚湯｜520`],
['要提前預訂的菜',`蒜泥粉絲海大蝦｜問店家
肉醬粉絲海大蝦｜問店家
香蒜奶油焗烤蝦｜問店家
酥炸椒鹽軟殼蟹｜680
風味海鮮什錦羹｜問店家
芙蓉翡翠海鮮羹｜550
田園煙燻甘蔗雞｜問店家
干貝白玉燉雞鍋｜問店家
麻油山泉鱘龍魚｜問店家
三杯山泉鱘龍魚｜問店家
玉露山泉鱘龍魚｜問店家
山泉鱘魚米粉鍋｜問店家
山泉鱘魚涮涮鍋｜問店家
火烤澳洲嫩煎牛｜問店家
焗烤南瓜海鮮盅｜問店家`]]},
{id:'l',tab:'12/25 晚上',name:'LaFois 時光',note:'這餐是一人一套的法式晚餐，請選湯、主餐和飲料。每個人都會有：炸廣島牡蠣溫沙拉、自製手工麵包、紅鮋魚佐龍蝦醬汁、甜點、茶點。',cats:[
['湯（選一種）',`雞肉澄清湯
白花椰菜濃湯`,'soup'],
['主餐（選一種）',`櫻桃鴨胸
Choice 牛小排
小犢牛帶骨肋眼（肉質較嫩）
紐西蘭小羔羊`,'main'],
['飲料（選一種）',`茶
咖啡`,'drink']]},
{id:'c',tab:'12/26 中午',name:'澄石野老林',note:'這餐一人一份，套餐、蔬食套餐或鍋物，選一種。選鍋物的人，勾了之後會出現肉品和副餐，一起選好。',cats:[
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
function oRender(){
  const me=$('oWho').value;
  $('oTabs').replaceChildren(...MENUS.map(m=>{const b=el('button',{type:'button'},m.tab,el('small',{},m.name));
    b.setAttribute('aria-pressed',m===oMeal);b.onclick=()=>{oMeal=m;oRender()};return b}));
  const open=new Set([...document.querySelectorAll('#oMenu details[open]')].map(d=>d.dataset.k).filter(k=>k.startsWith(oMeal.id)));
  $('oNote').replaceChildren(oMeal.cats.length?oMeal.note:'晚餐是主廚搭配的法式料理，菜單還沒來。LOLO 跟主廚確認後會放上來。');
  if(oMeal.link)$('oNote').append(' ',el('a',{href:oMeal.link[1],target:'_blank',rel:'noopener'},oMeal.link[0]));
  $('oMenu').replaceChildren(...oMeal.cats.map((c,i)=>{
    const k=oMeal.id+i,mine=c.items.filter(it=>oOn.has(it.code+'-'+me)).length;
    const d=el('details',{open:open.has(k)||(!open.size&&(!i||oMeal.cats.length<4))},el('summary',{},c.t,mine?el('b',{},` 已選 ${mine}`):''),
      el('ul',{},...c.items.map(it=>{const cb=el('input',{type:'checkbox',checked:oOn.has(it.code+'-'+me),disabled:!oReady||!me});
        cb.dataset.code=it.code;cb.onchange=()=>oPick(it,cb.checked);const n=oWho(it).length;
        return el('li',{},el('label',{},cb,el('span',{},(it.rec?'👍 ':'')+it.name,el('small',{},it.price)),el('em',{},n?n+' 人':'')),...(cb.checked?c.subs.map(oSubBox):[]))})));
    d.dataset.k=k;return d}));
  // 統計
  const rows=oItems(oMeal).map(it=>[it,oWho(it)]).filter(r=>r[1].length).sort((a,b)=>b[1].length-a[1].length);
  const done=new Set(rows.flatMap(r=>r[1])),wait=EATERS.map(e=>e[1]).filter(n=>!done.has(n));
  $('oStat').hidden=!oMeal.cats.length;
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
