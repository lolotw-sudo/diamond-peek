// 預先點餐：菜單＋統計。要改菜單只改 MENUS：一行一道「菜名｜價格」（沒有價格就只寫菜名），菜名前加 👍＝店家推薦
// 菜名就是統計的代號：開始點餐後改「菜名」，那道菜的票會歸零（改價格、換順序沒關係）
// one:true＝這一類每人只能選一個。cats 留空＝顯示「菜單還沒來」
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
酥炸椒鹽軟殼蟹｜問店家
風味海鮮什錦羹｜問店家
芙蓉翡翠海鮮羹｜問店家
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
紐西蘭小羔羊`,'main'],
['飲料（選一種）',`茶
咖啡`,'drink']]},
{id:'c',tab:'12/26 中午',name:'澄石野老林',note:'這餐一人一份。先選一份主餐；選火鍋的人，再往下選肉品和副餐。每人至少要點一份餐點或飲品。',cats:[
['主餐：職人嚴選套餐（附開胃菜、茶碗蒸、湯）',`江戶浦燒鯛｜388
關東吃飯牛｜398
九州角煮豚（每日限量）｜438
橫須咖哩雞（微辣偏甜）｜438
長崎天麩蝦＋素燥飯｜498
長崎天麩蝦＋烏龍麵｜498`,'main'],
['主餐：職人嚴選鍋物（要選肉品和副餐）',`和風鮮味鍋｜428
香草番茄鍋｜438
極品麻辣鍋｜468
泰式酸辣鍋｜468
韓式泡菜鍋｜468
香醇牛奶鍋｜488`,'main'],
['主餐：蔬食套餐（附開胃菜、湯、甜品）',`天婦羅素燥飯｜438
日式炸杏排飯｜438
天婦羅讚岐烏龍沾麵｜458
羅勒堅果燉飯｜468
松露奶油野菇燉飯｜468`,'main'],
['主餐：蔬食鍋物（要選副餐）',`蔬食・和風鮮味百菇鍋｜368
蔬食・香草番茄鍋｜388
蔬食・極品麻辣鍋｜428
蔬食・泰式酸辣鍋｜428
蔬食・北海道牛奶鍋｜438`,'main'],
['火鍋肉品（選一種；蔬食鍋不用選）',`鍋物肉品：極上雪花牛｜+68
鍋物肉品：嚴選梅花豚｜0
鍋物肉品：鮮嫩雞腿肉｜0`,'meat'],
['火鍋副餐（選一種）',`鍋物副餐：白飯｜0
鍋物副餐：寬冬粉｜0
鍋物副餐：素燥飯｜+20`,'side'],
['火鍋加點',`加點白飯｜28
加點元氣蛋｜28
加點寬冬粉｜38
加點素燥飯｜58（蔬食菜單 68）
加點讚岐烏龍麵｜68
加點時蔬單品｜問店家
加點鮮肉單品｜問店家`],
['茶點',`日式炸豆腐｜130
澄石胡麻滷｜180
松露佐薯條｜200
童心唐揚雞｜200
田園串串燒｜250
歡樂炸雞腿｜250
歡聚薯雞洋｜388
娘惹山藥捲｜160`],
['鬆餅、冰淇淋',`冰淇淋聖代｜問店家
甜心鬆餅（蜂蜜）｜180
甜心鬆餅（巧克力）｜180
水果冰淇淋鬆餅（蜂蜜）｜260
水果冰淇淋鬆餅（巧克力）｜260`],
['咖啡',`經典美式｜128
原味拿鐵｜148
榛果拿鐵｜168
焦糖拿鐵｜168
香草拿鐵｜168
漂浮咖啡｜168
西西里咖啡｜168`],
['一壺好茶',`蘋果果茶｜198
桂圓紅棗茶｜198
玫瑰紅棗茶｜208
澄石牛蒡茶｜218`],
['紅茶',`澄石紅茶｜118
蜂蜜紅茶｜128
檸檬紅茶｜138
桂花釀紅茶｜158
冰淇淋紅茶｜168`],
['綠茶',`澄石綠茶｜118
茉香蜜茶｜128
百香綠茶｜138
梅子綠茶｜138
檸檬綠茶｜138
可爾綠茶｜148`],
['拿鐵',`綠茶拿鐵｜148
紅茶拿鐵｜148
抹茶拿鐵｜158
阿華田拿鐵｜158
桂圓紅棗拿鐵｜168`],
['鮮果特調、鮮果汁',`柚香蜜茶｜138
蜂蜜檸檬｜138
話梅檸檬湯｜138
檸檬可爾必思｜138
覆盆莓可爾必思｜148
奇幻翡翠（奇異果、芭樂、石蓮花、蘋果、鳳梨）｜178
熱情火龍（火龍果、蘋果、鳳梨）｜178`]]},
];
// ponytail: 借用總召待辦的「勾選」存檔（分頁「待辦勾選」），key＝o-餐-菜名雜湊-人，不必重新部署後端；要備註或份數時再開獨立分頁
const EATERS=[...CAST.map(c=>[c[0],c[1]]),['popo','婆婆']],EATER=Object.fromEntries(EATERS);
const oHash=s=>{let h=5381;for(const c of s)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
for(const m of MENUS)m.cats=m.cats.map(([t,list,one])=>({t,one,items:list.split('\n').map(l=>{
  const [n,price='']=l.split('｜'),name=n.replace('👍','');
  return{name,rec:n!==name,price:/^\d/.test(price)?'$'+price:price==='0'?'不加價':price,code:`o-${m.id}-${oHash(name)}`,one}})}));
const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
let oMeal=MENUS[0],oOn=new Set(),oReady=false,oQueue=[],oBusy=false;
const oSay=(t,err)=>{$('oMsg').textContent=t;$('oMsg').className='status'+(err?' err':'')};
const oItems=m=>m.cats.flatMap(c=>c.items);
const oWho=it=>EATERS.filter(([id])=>oOn.has(it.code+'-'+id)).map(e=>e[1]);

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
        return el('li',{},el('label',{},cb,el('span',{},(it.rec?'👍 ':'')+it.name,el('small',{},it.price)),el('em',{},n?n+' 人':'')))})));
    d.dataset.k=k;return d}));
  // 統計
  const rows=oItems(oMeal).map(it=>[it,oWho(it)]).filter(r=>r[1].length).sort((a,b)=>b[1].length-a[1].length);
  const done=new Set(rows.flatMap(r=>r[1])),wait=EATERS.map(e=>e[1]).filter(n=>!done.has(n));
  $('oStat').hidden=!oMeal.cats.length;
  $('oStatTitle').textContent=`${oMeal.tab} ${oMeal.name}：${done.size} / ${EATERS.length} 人已點`;
  $('oStatList').replaceChildren(...rows.map(([it,who])=>el('li',{},el('b',{},`${it.name} × ${who.length}`),el('small',{},who.join('、')))));
  $('oWait').textContent=!oReady?'':wait.length?'還沒點：'+wait.join('、'):'全員都點好了！';
}
function oPick(it,on){
  const me=$('oWho').value;if(!me||!oReady)return;
  const set=(x,v)=>{const key=x.code+'-'+me;if(oOn.has(key)===v)return;v?oOn.add(key):oOn.delete(key);oQueue.push([key,v])};
  if(on&&it.one)for(const x of oItems(oMeal))if(x.one===it.one&&x!==it)set(x,false); // 同一組只能選一個
  set(it,on);oRender();document.querySelector(`#oMenu [data-code="${it.code}"]`)?.focus({preventScroll:true});oFlush();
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
