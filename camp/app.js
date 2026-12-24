'use strict';
const root=$('#main'),modal=$('#modal'),prefix='iflink-camp-v1:',temp=new Map();
let reg,lic=null,grade=0,pair=[0,3],current=null,appFilter='all',noticeTimer,routeId=0,localOK=true,pending=null;
function read(k,def=null){try{const s=temp.has(k)?temp.get(k):localStorage.getItem(prefix+k);return s?JSON.parse(s):def}catch{return def}}
function write(k,data){let s=JSON.stringify(data);temp.set(k,s);try{localStorage.setItem(prefix+k,s);localOK=true;return true}catch{localOK=false;return false}}
function remove(k){temp.delete(k);try{localStorage.removeItem(prefix+k)}catch{}}
function toast(t){clearTimeout(noticeTimer);$('#toast').textContent=t;$('#toast').classList.add('open');noticeTimer=setTimeout(()=>$('#toast').classList.remove('open'),3800)}
function dialog(title,content){Zen.stop();modal.innerHTML=`<div class="row between"><h2 id="modalTitle">${title}</h2>${btn('','close','circle','close','aria-label="閉じる"')}</div>${content}`;if(!modal.open)modal.showModal()}
function jump(hash){if(location.hash==='#'+hash)route();else location.hash=hash}
const today=()=>new Date(Date.now()+32400000).toISOString().slice(0,10);
function un64(str){return Uint8Array.from(atob(str.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))}
async function verify(text,type){
 const [body,signature,...extra]=text.split('.');
 if(!body||!signature||extra.length||text.length>400000)throw Error('形式が違います。');
 const raw=un64(body),key=await crypto.subtle.importKey('jwk',PUBLIC,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
 if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,un64(signature),raw))throw Error('署名を確認できません。');
 const obj=JSON.parse(new TextDecoder().decode(raw));
 if(obj.type!==type)throw Error('教材の種類が違います。');
 if(obj.start>today())throw Error(obj.start+'から利用できます。');
 if(obj.end<today())throw Error('有効期間が終了しました。');
 return obj
}
function licensed(){return lic&&lic.start<=today()&&lic.end>=today()}
function popReg(goto='app'){
 pending=goto;
 dialog(reg?'先生の登録情報':'先生の無料登録',`<p>基礎2コマの進行ガイドとワークシートを、この端末ですぐに使えます。</p>
 ${Zen.ask('register','登録のしかた')}<form id="regform"><label>学校名または授業用の呼び名<input name="org" autocomplete="organization" maxlength="70" required placeholder="例　ひかり小学校" value="${esc(reg?.org)}"></label>
 <label>よく使う校種<select name="grade">${GRADES.map((x,j)=>`<option value="${j}" ${j===grade?'selected':''}>${x}（${mins(j)}分）</option>`).join('')}</select></label>
 <p class="caption">登録情報はこのブラウザ内だけに保存します。氏名やメールアドレスは不要です。データを消したときは再登録できます。</p>
 <button class="btn full">${reg?'登録情報を更新する':'無料登録して教材を開く'}${icon('arrow')}</button></form>
 ${reg?btn('この端末の登録を解除する','forget','plain danger'):''}
 <div class="endbtn">${btn('教材ファイルを読み込む','import','plain','upload')}</div>`);
 $('#regform').onsubmit=e=>{e.preventDefault();const f=e.target.elements;if(!f.org.value.trim())return f.org.focus();
 grade=+f.grade.value;reg={org:f.org.value.trim(),grade};write('reg',reg);write('grade',grade);modal.close();jump(pending.replace(/^guide\/\d/, 'guide/'+grade));toast(localOK?'この端末に登録しました。':'保存が制限されています。開いている間のみ登録が有効です。')}
}
function popImport(){
 dialog('教材ファイルを読み込む',`<p>本申込後、学校に届いたJSONファイルを選んでください。教材はこのブラウザ内で開きます。</p>
 ${Zen.ask('settings','ファイルを選ぶ前に')}<label class="upload">学校用教材ファイル<input id="pack" type="file" accept=".json,application/json"></label><div id="checkpack" role="status"></div><div class="endbtn">${go('本申込の手続きへ','apply','plain','','arrow')}</div>`)
 $('#pack').onchange=async e=>{const file=e.target.files[0],out=$('#checkpack');if(!file)return;
 try{if(file.size>410000)throw Error('ファイルが大きすぎます。');const {camp}=JSON.parse(await file.text()),verified=await verify(camp,'camp1');
 out.innerHTML=`<p><b>${esc(verified.school)}　${esc(verified.scope)}</b>${verified.students?' ／ '+verified.students+'名':''}<br>${verified.start} 〜 ${verified.end}</p><button class="btn full" id="usepack">この教材を使う</button>`;
 $('#usepack').onclick=()=>{lic=verified;reg={org:lic.school,grade};write('reg',reg);write('pack',camp);modal.close();jump('app');toast(localOK?'全8コマを利用できます。':'保存制限のため、次回は再読込が必要です。')}
 }catch(err){out.textContent='読み込めません。学校宛ての原本をご確認ください。'+(err.name==='Error'?err.message:'')}}
}
function navHome(){return `<div class="crumb">${go('トップに戻る','top','plain','back')}</div>`}
function drawDemo(){
 $('#pair').innerHTML=demoCard('if',pair[0])+`<span class="connector">${icon('arrow',32)}</span>`+demoCard('then',pair[1]);
 $('#result').innerHTML=`<b>${IF[pair[0]]}、${THEN[pair[1]]}。</b><span>だれの役に立つかな？</span>`
}
const plan=()=>read('plan'+grade,[]);
function listLessons(inApp){
 const list=plan();let visible=CATALOG.map((_,i)=>i);
 if(inApp&&appFilter==='free')visible=[0,1];if(inApp&&location.hash==='#plan')visible=list;
 return `<div class="lessonrows">${visible.map(i=>{
 const [name,tag,desc,product,pic]=CATALOG[i],ok=i<2?reg:licensed(),chosen=list.includes(i),no=list.indexOf(i);
 return `<article class="lesson">
 <div class="lessonpic">${icon(pic,29)}</div>
 <div class="lbody"><div class="tags"><b class="tag">${num(i)}　${tag}</b><span class="level ${i<2?'free':''}">${i<2?'基礎・無料':'発展'}</span><small>${mins(grade)}分</small></div>
 <h3>${name}</h3>
 <p>${TOPICS[i][grade]}</p><div class="produce">${icon('file',15)}${product}</div></div>
 <div class="lact">${inApp?`${location.hash==='#plan'?`<div class="orders">${btn('','move:'+i+':-1','circle','up','aria-label="前へ移動" '+(!no?'disabled':''))}${btn('','move:'+i+':1','circle','down','aria-label="後へ移動" '+(no===list.length-1?'disabled':''))}</div>`:''}
 ${btn(chosen?'追加済み':'計画に追加','plan:'+i,'small '+(chosen?'selected':'outline'),chosen?'check':'plus','aria-pressed="'+chosen+'"')}`:''}
 ${btn(ok?'授業を開く':i<2?'無料で開く':'内容を見る','open:'+i,(inApp?'small ':'compact ')+(ok||i<2?'':'ghost'),ok?'book':i<2?'arrow':'search')}</div></article>`
 }).join('')||'<div class="empty">授業がまだありません。「すべて」に戻り、使いたい授業の「計画に追加」を押してください。</div>'}</div>`
}
function loadLineup(){
 $('#lineup').innerHTML=gradeTabs(grade)+listLessons(false)+`<div class="center endbtn">${go('授業を組み合わせる','app','','grid','arrow')}</div>`;
}
function openLesson(i){
 if(i<2&&!reg)return popReg('guide/'+grade+'/'+i);
 if(i>=2&&!licensed()){
 const c=CATALOG[i];return dialog(num(i)+'　'+c[0],`<p>${c[2]}</p><div class="tint"><p>${TOPICS[i][grade]}</p><b>${GRADES[grade]}・${mins(grade)}分</b><p>授業で仕上げるもの　${c[3]}</p>発展教材には先生用の進行ガイドと書き込み式ワークシートが付きます。</div><p>年間プランは1人年額3,000円（税込）、最低年額105,000円（35名分）です。利用には本申込が必要です。</p>${go('料金と本申込を見る','apply','full','','arrow')}${btn('教材ファイルを読み込む','import','plain full','upload')}`)
 }
 jump('guide/'+grade+'/'+i)
}
function timing(g,i){
 const main=[[5,8,16,11,5],[5,8,17,10,5],[5,7,18,10,5],[5,10,15,10,5],[5,6,20,9,5],[5,10,15,10,5],[5,8,17,10,5],[4,5,15,11,10]][i].slice();
 if(g){main[2]+=3;main[3]+=2}let start=0;
 return main.map((n,j)=>{let t=start;start+=n;return {n,t,until:start,label:['導入','例を読み解く','班・個人の活動','共有と改善','振り返り'][j]}})
}
function example(v){return `<div class="example"><div><b>IF</b>${esc(v[1])}</div><div><b>THEN</b>${esc(v[2])}</div></div>`}
function guideCore(g,i,e){
 const v=e.v[g],c=CATALOG[i];
 return `<div class="guidecore"><div class="goals"><p><b>ねらい</b>${e.goal}</p><p><b>準備</b>${e.prep}</p><p><b>成果物</b>${c[3]}</p></div>
 <div class="question"><small>最初の問いかけ</small><h3>${v[0]}</h3>${Zen.ask('t'+(i+1)+g,'お題を聞く','tiny')}${example(v)}</div>
 <h3>授業の流れ <small>全${mins(g)}分</small></h3>
 <div class="timeline">${timing(g,i).map(({t,until,n,label},j)=>`<div><b>${t}〜${until}分<small>${n}分間</small></b><section><strong>${label}</strong><p>${[e.intro,e.model,e.task,e.review,e.end][j]}</p>${Zen.ask('l'+(i+1)+j,'教室への声かけ','tiny')}</section></div>`).join('')}</div>
 <div class="goals end"><p><b>校種別の工夫</b>${v[4]}</p><p><b>ヒント</b>「${e.support}」</p><p><b>見取りの観点</b>${e.check}</p><p><b>実践の工夫</b>${FIELD[i][0]}</p></div></div>`
}
function guide(g,i,e){
 const c=CATALOG[i];return `<div class="workspace"><div class="wrap"><div class="crumb">${go('授業を選び直す','app','plain','back')}</div>
 <span class="eyebrow">${GRADES[g]} ／ ${mins(g)}分　${i<2?'基礎':'発展'} ${num(i)}</span><h1>${c[0]}</h1>
 ${Zen.banner(false)}
 <div class="guidegrid"><article class="panel"><div class="row between"><h2>授業進行ガイド</h2>${btn('ガイド印刷','printguide','outline small','print')}</div>${guideCore(g,i,e)}</article>
 <aside class="panel"><h3>教材の使い方を選ぶ</h3><p>児童・生徒のアカウントは不要です。</p>
 <div class="modes">${btn('タブレット','mode:tablet','mode','tablet','aria-pressed="true"') }${btn('印刷','mode:paper','mode','print','aria-pressed="false"')}</div>
 <div id="delivery"></div>${[1,2,3].includes(i)?btn('オオギリセットの中身を見る','kit','plain full','book'):''}${toolButtons(i)}</aside></div></div></div>`
}
function workHash(g,i){return 'work/'+g+'/'+i+(i>=2?'/'+lic.links[g+'-'+i]:'')}
function qrSVG(url){
 const code=new LocalQR(0,1);code.addData(url);code.make();let n=code.getModuleCount(),path='';
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(code.isDark(i,j))path+='M'+(j+4)+' '+(i+4)+'h1v1h-1z';
 return `<svg role="img" aria-label="この授業のワークシートのQRコード" viewBox="0 0 ${n+8} ${n+8}" shape-rendering="crispEdges" class="qr"><path d="${path}"/></svg>`
}
function delivery(mode='tablet'){
 Zen.stop();
 const {g,i}=current;const link=workHash(g,i),url=location.href.split('#')[0]+'#'+link;
 $$('.mode').forEach((b,j)=>b.setAttribute('aria-pressed',String((mode==='tablet')===(j===0))));
 $('#delivery').innerHTML=mode==='tablet'?`<p>QRコードかリンクをクラスに配ります。読み取りにくい場合はコードを拡大できます。</p>
 ${Zen.ask('tablet','配り方を聞く','tiny')}<button id="qrlink"  data-act="qr" aria-label="QRコードを拡大">${qrSVG(url)}</button>${btn('配布リンクをコピー','share','outline full','copy')}
 ${navigator.share?btn('配布リンクを共有','native','outline full','upload'):''}<a href="#${link}" class="btn full" target="_blank" rel="noopener">ワークシートを開く ${icon('external')}</a>
 <p class="caption">リンクに回答や学校名は含まれません。${i>=2?'契約範囲外への転送はお控えください。':''}提出は印刷・PDF保存またはテキスト保存で行います。</p>`:`<p>A4縦・等倍で印刷できます。児童・生徒の人数分をご用意ください。</p>${Zen.ask('paper','何枚印刷する？','tiny')}
 ${btn('配布シートを印刷','blank','full','print') }${btn('切り取りカードを印刷','cards','outline full','layers') }${btn('ガイドとシートを印刷','both','outline full','print')}
 <p class="caption">印刷画面でヘッダーとフッターをオフにしてください。PDF保存にも対応しています。</p>`
}


const lots=[['図書室','校庭','駅前','お祭り会場','商店街','公園'],['初めて来た人','荷物の多い人','案内する人','急いでいる人','小さな子と歩く人','店の人'],['道案内','雨の日','待ち時間','片づけ','探し物','混雑']];
function fields(v,qs){return [['q1',qs[0]],['if','IF　もし、何が起きたら？'],['then','THEN　何をする？'],['q2',qs[1]],['q3',qs[2]]]}
function extraSheet(i,v,d){
 if(i===2)return `<div class="draw"><h3>場所×人×テーマを決めよう</h3><div class="lots">${lots.map((l,j)=>`<b data-lot="${j}">${esc(d.lots?.[j]||l[0])}</b>`).join('')}</div>${btn('カードを引く','draw','outline small','shuffle')}</div>`;
 if(i===3)return `<div class="draw"><h3>数値でテスト</h3><div class="row"><label>いくつ以上？<input id="limit" type="number" step="1" min="1" max="999" value="${esc(d.limit??v[5])}"></label><label>今の数<input id="value" type="number" step="1" min="0" max="1000" value="${esc(d.value??0)}"></label></div><output id="threshold" aria-live="polite"></output></div>`;
 if(i===6)return '<div class="tint"><b>協力先の例（架空）</b><p>変化を見つけるセンサー会社 ／ 分かりやすい看板を作る会社 ／ 地域をよく知るボランティア</p></div>';
 return ''
}
function sheet(g,i,v,qs,d){
 return `<div class="workspace pupil"><div class="wrap narrow"><div class="row between"><span class="eyebrow">${GRADES[g]}・${mins(g)}分 ／ ワーク ${num(i)}</span><span id="saved"></span></div>
 <h1>${CATALOG[i][0]}</h1><p>名前や連絡先は書かずに、自分のアイデアを書こう。</p>${Zen.ask('work','ワークの進め方','bar')}
 <article class="panel"><div class="question"><small>今日のお題</small><h3>${v[0]}</h3>${Zen.ask('t'+(i+1)+g,'お題を聞く','tiny')}<p>たとえば、こんな組み合わせ。</p>${example(v)}</div>
 ${extraSheet(i,v,d)}
 ${Zen.ask('l'+(i+1)+2,'今日のミッション')}
 <div class="track"><progress max="5" id="done" aria-label="記入済み"></progress><b id="count"></b></div><div id="fields">${fields(v,qs).map(([id,q],n)=>`<div class="field f${id}"><label for="${id}"><b>${n+1}</b>${q}</label>
 ${Zen.ask(['l'+(i+1)+1,'if','then','l'+(i+1)+3,'change'][n],'ヒントを聞く','tiny')}
 ${n===1||n===2?`<div class="suggest">${(n===1?IF:THEN).map((t,k)=>`<button type="button" data-act="pick:${id}:${k}">${pict(n===1?k:k+6)}${t}</button>`).join('')}</div>`:''}
 <textarea id="${id}" maxlength="${n===1||n===2?55:120}" rows="${n===1||n===2?2:3}" placeholder="${n===1||n===2?'上のカードを選ぶか、自由に書こう':'ここに書こう'}">${esc(d[id])}</textarea></div>
 ${n===2?`<div class="draw"><b>つないだらどうなる？</b><div id="preview"></div>${Zen.ask('test','試し方を聞く','tiny')}<div class="row smallgap">${btn('条件が起きた','run:1','small','play') }${btn('起きなかった','run:0','small outline')}</div><p id="runresult" role="status"></p><div id="zenPraise" hidden>${Zen.ask('idea','ゼンからひとこと','tiny')}</div></div><p class="hint">${icon('bulb')}${v[3]}</p>`:''}`).join('')}</div>
 ${Zen.ask('save','先生に出すには？')}<div class="row">${btn('印刷・PDFに保存','answer','', 'print') }${btn('テキスト保存','txt','outline','download')}${btn('つなぐメモにまとめる','tmemo','outline','link')}</div>
 <p class="caption">「つなぐメモ」は、次の時間に続きをするためのメモです。先生には自動で届きません。保存したファイルを学校の方法で提出しよう。共有の端末では、最後に書いた内容を消してください。</p>
 ${btn('このシートの記入を消す','reset','plain danger','undo')}</article></div></div>`
}
function refreshSheet(save=false){
 const {g,i,key,d}=current;
 for(const el of $$('#fields textarea, #limit, #value'))d[el.id]=el.value;
 if(save)write(key,d);
 const count=$$('#fields textarea').filter(el=>el.value.trim()).length;$('#done').value=count;$('#count').textContent=count+' / 5 記入済み';
 $('#saved').textContent=!localOK?'保存制限あり・ファイルに保存しよう':save?'この端末に保存しました':d.q1||d.if||d.then?'前回の続き':'この端末に自動保存';
 $('#preview').innerHTML=example([0,d.if||'どんなとき？',d.then||'何をする？']);
 $('#runresult').textContent='';$('#zenPraise').hidden=true;
 if(i===3)$('#threshold').textContent=(d.limit===''||d.value===''||!$('#limit').checkValidity()||!$('#value').checkValidity())?'整数を入れてね。境目は1〜999、今の数は0〜1000です。':+d.value>=+d.limit?'合図が出る（条件に合う）':'合図は出ない（条件に合わない）'
}
function paper(title,sub,body,cls=''){
 return `<article class="paper ${cls}"><div class="paperhead"><b>${NAME}</b><span>${sub}</span></div><h1>${title}</h1>${body}</article>`
}
function sheetPaper(filled=false){
 let {g,i,v,qs,d}=current;if(!filled)d={};
 let extra=i===2?`場面を選ぼう　${lots.map((a,j)=>esc(d.lots?.[j]||a.slice(0,3).join('・'))).join(' × ')}`:i===3?`数値テスト　境目 ${esc(d.limit??v[5])} 以上。境目の前後を試そう。${filled?'今の数 '+esc(d.value):''}`:i===6?'協力先の例　センサー会社・看板を作る会社・地域のボランティア':'';
 return paper(num(i)+'　'+CATALOG[i][0],GRADES[g]+' ／ '+mins(g)+'分　ワークシート',`<div class="papername">組 ＿＿＿＿　番号 ＿＿＿＿　日付 ＿＿＿＿＿＿</div><h3>${v[0]}</h3>${example(v)}
 <p>${v[3]}　${extra}</p>${fields(v,qs).map(([id,q],j)=>`<div class="box b${id}"><strong>${j+1}. ${q}</strong><div>${esc((d[id]||'').replace(/\s*\n\s*/g,' '))}</div></div>`).join('')}`,'sheetprint')
}
function doPrint(action){
 const {g,i,e}=current||{},guidePaper=()=>paper(num(i)+'　'+CATALOG[i][0],GRADES[g]+' ／ '+mins(g)+'分　先生用進行ガイド',guideCore(g,i,e),'teacherprint');
 let content='';
 if(action==='printplan')content=paper(GRADES[grade]+'の授業計画',plan().length+'コマ ／ 合計'+plan().length*mins(grade)+'分',plan().map((id,k)=>`<div class="printrow"><b>${k+1}コマ目　${CATALOG[id][0]}（${mins(grade)}分）</b><p>${CATALOG[id][2]}　成果物　${CATALOG[id][3]}</p></div>`).join(''));
 else if(action==='cards')content=paper('IF・THEN 切り取りカード','班に1枚 ／ はさみで点線を切ります',`<p>左のIFと右のTHENを1枚ずつ選び、組み合わせを声に出してみよう。</p><div class="cutset">${IF.map((x,k)=>`<div>${pict(k)}<b>IF</b>${x}</div><div>${pict(k+6)}<b>THEN</b>${THEN[k]}</div>`).join('')}<div>IF　もし、</div><div>THEN　そのとき、</div></div>`);
 else if(action==='printguide')content=guidePaper();
 else if(action==='both')content=guidePaper()+sheetPaper();
 else content=sheetPaper(action==='answer');
 $('#printed').innerHTML=content;window.print()
}
function estimate(n,plan,dispatch=false){
 const optionOnly=plan==='option';
 const base=optionOnly?{students:n,billed:0,fee:0}:annualFee(n);
 return {...base,kind:optionOnly?'オプションのみ':'年間プラン',total:base.fee+(dispatch?DISPATCH:0)}
}
function application(mode,selected){
 return `<div class="workspace"><div class="wrap narrow">${navHome()}<span class="eyebrow">先生・学校ご担当者向け</span><h1>見積もりと本申込</h1><p>授業の規模に合わせて費用を計算し、Edutex Campの公式窓口へ送る文面を作成します。</p>
 ${Zen.ask('apply','送信までの流れ','bar')}<article class="panel"><form id="quote"><div class="twocol"><label>校種<select name="g">${GRADES.map((x,j)=>`<option ${j===grade?'selected':''}>${x}</option>`).join('')}</select></label>
 <label>利用予定の児童・生徒数（名）<input name="count" type="number" inputmode="numeric" value="${MIN_STUDENTS}" required min="1" step="1"></label></div>
 <label>プラン<select name="plan"><option value="annual">年間プラン　1人年額3,000円（税込）</option><option value="option" ${mode==='option'?'selected':''}>オプションのみ相談</option></select></label>
 <p id="feeRule" class="caption">年間教材費は1申込あたり最低35名分の105,000円（税込）です。35名未満の場合も実際の利用人数を入力してください。</p>
 <div class="tint" id="sum" aria-live="polite"></div>
 <fieldset><legend>希望オプション（複数可）</legend>${choices.map((t,j)=>`<label class="check"><input type="checkbox" name="o${j}" ${mode==='option'&&selected&&addOns[j-3]?.[0]===selected?'checked':''}>${t}<small>${j===0?'55,000円〜／回':'個別見積'}</small></label>${j===1?communityIntro():j===2?nextLink():j===3?ogiriVideo():''}`).join('')}</fieldset>
 ${btn('ifLinkオオギリセットの中身を見る','kit','plain','book')}
 <label>希望時期（任意）<input name="when" maxlength="40" placeholder="例　次年度の1学期"></label>
 <div id="total" class="tint" aria-live="polite"></div>
 <p class="caption">講師派遣は1名・同日2コマまでの基本額で計算し、交通・宿泊費は別途です。個別見積の費用は概算に含みません。出前授業パッケージのみをご希望の場合、講師派遣を重ねて選ぶ必要はありません。</p>
 <h3>公式窓口へ送る内容</h3><label>ご用件<select name="goal"><option>見積もり相談</option><option ${['annual','class','school'].includes(mode)?'selected':''}>本申込希望</option></select></label>
 <textarea rows="9" id="request" readonly aria-label="申込文"></textarea>
 <div class="row">${btn('文面をコピー','copyform','outline','copy')}<a class="btn" rel="noopener noreferrer" target="_blank" href="${contact}">公式フォームを開く ${icon('external')}</a></div></form>
 <p class="caption">コピーした文面を公式フォームの「お問い合わせ内容」に貼り付け、必要事項を入力して送信してください。この画面では送信・契約・決済は行いません。正式な料金と条件は窓口との確認後に確定します。</p></article>
 <div class="center endbtn">${go('教材アプリへ','app','plain','back')}</div></div></div>`
}
function quote(){
 const f=$('#quote').elements,n=Number(f.count.value),mode=f.plan.value,opts=choices.filter((_,j)=>f['o'+j].checked);
 const valid=f.count.checkValidity()&&Number.isSafeInteger(n)&&n>=1&&Number.isSafeInteger(n*RATE+DISPATCH);
 const annual=mode!=='option',dispatch=f.o0.checked,extra=opts.some(o=>o!==choices[0]);
 $('#feeRule').hidden=!annual;
 $('#sum').hidden=!annual&&valid;
 $('[data-act="copyform"]').disabled=!valid;
 if(!valid){$('#request').value='';$('#sum').textContent='利用人数は1名以上の整数で入力してください。';$('#total').hidden=true;$('#total').innerHTML='';return}
 const price=estimate(n,mode,dispatch),calc=price.billed+'名分 × '+yen(RATE);
 const note=n<MIN_STUDENTS?'ご利用は'+n+'名です。最低料金の35名分で計算します。':'ご利用の'+n+'名分で計算します。';
 $('#sum').innerHTML=annual?`<div class="costrow"><b>年間教材費（税込）</b><strong>${yen(price.fee)}</strong></div><p class="costnote">${calc}　${note}</p>`:'';
 const total=price.total?yen(price.total)+(dispatch?'〜':'')+(extra?' ＋ 個別見積分':''):'個別見積';
 $('#total').hidden=annual&&!opts.length;
 $('#total').innerHTML=`${annual?'<div class="costrow"><span>年間教材費</span><b>'+yen(price.fee)+'</b></div>':''}${dispatch?'<div class="costrow"><span>講師派遣（1回）</span><b>'+yen(DISPATCH)+'〜</b></div>':''}<div class="costrow ${annual||dispatch?'totalbar':''}"><b>概算合計（税込）</b><strong>${total}</strong></div>`;
 $('#request').value=[NAME+'　'+f.goal.value,'対象　'+f.g.value+'　利用予定 '+n+'名','希望　'+price.kind,
 ...(annual?['年間教材費（税込）　'+calc+' ＝ '+yen(price.fee)+(n<MIN_STUDENTS?'（最低料金）':'')]:[]),
 'オプション　'+(opts.join('、')||(annual?'なし':'相談して決めたい')),...(dispatch?['講師派遣（税込）　1回 '+yen(DISPATCH)+'〜']:[]),
 '実施時期　'+(f.when.value.trim()||'未定'),'概算合計（税込）　'+total,'費用、実施条件と手続きについてご案内をお願いします。'].join('\n')
}
async function copyText(s){
 try{await navigator.clipboard.writeText(s);toast('コピーしました。')}catch{dialog('コピーする内容',`<p>文面を選択してコピーしてください。</p><textarea readonly rows="7">${esc(s)}</textarea>`);$('textarea',modal).select()}
}
function downloadText(){
 const {g,i,v,qs,d}=current;
 const data=[NAME+' ／ '+GRADES[g],CATALOG[i][0],v[0],...(i===2?[d.lots?.join('×')||lots.map(a=>a[0]).join('×')]:[]),...(i===3?['境目 '+d.limit+'以上 ／ 今の数 '+d.value]:[]),...fields(v,qs).map(([k,q])=>q+'\n'+d[k])].join('\n\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',data],{type:'text/plain;charset=utf-8'}));a.download='camp-'+num(i)+'-ワーク.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function shareUrl(){return location.href.split('#')[0]+'#'+workHash(current.g,current.i)}
function handle(act,el){
 const [a,b,c]=act.split(':'),i=+b;
 if(current?.i>=2&&current.end<today())return route();
 if(deviceAction(a,b)||stageAction(a,b,c,el))return;
 switch(a){
 case 'kit':dialog('ifLinkオオギリセットの中身',Zen.ask('ogiri','お題の決め方')+ogiriDetails()+btn('閉じて戻る','close','outline full'));modal.scrollTop=0;break;
 case 'menu':el.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));break;
 case 'close':modal.close();break;
 case 'register':popReg();break;
 case 'import':popImport();break;
 case 'forget':dialog('登録を解除しますか？',`<p>この端末の先生の登録、読み込んだ教材、授業計画を消します。記入済みのワークシートはシートごとに消去してください。</p>${btn('登録を解除','clear','dark')}`);break;
 case 'clear':for(let k of ['reg','grade','pack','plan0','plan1','plan2','last0','last1','last2','rows'])remove(k);lic=reg=null;grade=0;appFilter='all';modal.close();jump('app');break;
 case 'privacy':dialog('データの取り扱い','<p>登録名・校種・授業計画・教材ファイルと回答は、このブラウザの保存領域を使います。アプリから回答や登録情報をサーバーへ送る機能はありません。共有端末では他の利用者も閲覧できるため、個人情報を入力しないでください。</p><p>先生は登録情報から解除できます。児童・生徒はシート末尾の消去ボタンを使います。閲覧データの削除で記録は消えます。授業リンクは校内の対象者だけに共有してください。</p><p>サイトはGitHub Pagesで配信されます。本申込は別サイトのEdutex Camp公式窓口で受け付けます。</p>');break;
 case 'slide':{let j=b==='if'?0:1;pair[j]=(pair[j]+6+Number(c))%6;drawDemo();$('[data-act="'+act+'"]').focus({preventScroll:true});break}
 case 'mix':pair=pair.map(x=>(x+1+Math.floor(Math.random()*5))%6);drawDemo();break;
 case 'grade':grade=i;write('grade',grade);if($('#lineup'))loadLineup();else redraw();break;
 case 'filter':appFilter=b;redraw();break;
 case 'plan':case 'move':{
 let ids=plan(),pos=ids.indexOf(i);
 if(a==='plan'){if(pos===-1)ids.push(i);else ids.splice(pos,1)}
 else{let to=pos+Number(c);if(to>=0&&to<ids.length)[ids[to],ids[pos]]=[ids[pos],ids[to]]}
 write('plan'+grade,ids);redraw();if(localOK&&a==='plan')toast(pos<0?'授業計画に追加しました':'授業計画から外しました');if(!localOK)toast('この画面を閉じると計画が消えます。');break}
 case 'open':openLesson(i);break;
 case 'mode':delivery(b);break;
 case 'qr':dialog('ワークシートを開く',qrSVG(shareUrl()));break;
 case 'share':copyText(shareUrl());break;
 case 'copyform':copyText($('#request').value);break;
 case 'printplan':case 'blank':case 'answer':case 'printguide':case 'both':case 'cards':doPrint(a);break;
 case 'pick':$('#'+b).value=(b==='if'?IF:THEN)[Number(c)];refreshSheet(true);break;
 case 'draw':current.d.lots=lots.map((v,j)=>{const x=v[Math.floor(Math.random()*v.length)];$('[data-lot="'+j+'"]').textContent=x;return x});refreshSheet(true);break;
 case 'run':{const d=current.d;$('#zenPraise').hidden=!(i&&d.if.trim()&&d.then.trim());$('#runresult').textContent=!d.if.trim()||!d.then.trim()?'IFとTHENを一つずつ書いてね。':i?'「'+d.if+'」 → 「'+d.then+'」が動くよ。':'今回はこの動作は起こらないよ。';break}
 case 'reset':dialog('書いた内容を消しますか？','<p>この授業の答えを消すと元に戻せません。</p>'+btn('消す','delete','dark')+btn('やめる','close','plain'));break;
 case 'delete':remove(current.key);modal.close();route();break;
 case 'txt':downloadText();break;
 }
}
async function route(){
 Zen.leave();let serial=++routeId;
 const [where,a,b,token]=(location.hash.slice(1)||(location.pathname.endsWith('/app.html')||standalone()?'app':'top')).split('/'),g=Number(a),i=Number(b);
 document.body.classList.remove('teacher');modal.close();stageLeave();current=null;$('#printed').innerHTML='';document.title=NAME+'｜小・中・高校のための探究学習';
 if(sections.some(x=>x[0]===where)){redraw()}
 else if(where==='tool'&&GRADES[g]&&TOOLS[b]&&b!=='timer'){topBar('sheet',reg);toolPage(g,b)}
 else if(where==='timer'&&GRADES[g]){topBar('sheet',reg);timerPage(g)}
 else if(where==='ogiri'){topBar('other',reg);root.innerHTML=ogiriPage();document.title='ifLinkオオギリセットの中身｜'+NAME}
 else if(where==='apply'){
 topBar('other',reg);root.innerHTML=application(a,b);$('#quote').oninput=quote;$('#quote').onsubmit=e=>e.preventDefault();quote();
 }else if(['guide','work'].includes(where)&&GRADES[g]&&CATALOG[i]){
 const isSheet=where==='work';
 if(!isSheet){grade=g;write('grade',g)}
 let e=i<2?BASIC[i]:licensed()?lic.paid[i-2]:null;
 if(!isSheet&&(!e||!reg)){history.replaceState(null,'','#app');redraw();openLesson(i);return}
 let v=e?.v[g],qs=e?.qs,end=lic?.end;
 if(isSheet&&i>=2){
 try{let obj=await verify(token||'','sheet1');if(serial!==routeId)return;if(obj.g!==g||obj.i!==i)throw Error('授業が一致しません。');v=obj.v;qs=obj.qs;end=obj.end}
 catch(err){if(serial!==routeId)return;topBar('sheet');root.innerHTML='<div class="wrap block"><h2>シートを開けません</h2><p>'+esc(err.name==='Error'?err.message:'')+' 先生に最新の配布リンクを確認してください。</p></div>';return}}
 const key='work'+g+'-'+i,d=read(key,{});
 current={g,i,e,v,qs,key,d,end:i<2?'9999-12-31':end};
 if(isSheet)topBar('sheet',reg);else{write('last'+g,i);shell('guide')}document.title=CATALOG[i][0]+'｜'+NAME;
 if(isSheet){root.innerHTML=sheet(g,i,v,qs,d);refreshSheet()}
 else{root.innerHTML=guide(g,i,e);delivery()}
 }else{
 topBar('home',reg);root.innerHTML=home(reg);loadLineup();drawDemo();
 if(['try','lessons','options','prices','faq'].includes(where)){requestAnimationFrame(()=>document.getElementById(where)?.scrollIntoView());return}
 }
 window.scrollTo(0,0);
}
modal.addEventListener('close',()=>{if(!modal.open)Zen.stop()});
document.addEventListener('click',ev=>{if(ev.target.closest('.skip')){ev.preventDefault();root.focus();return}const el=ev.target.closest('[data-act]');if(el)handle(el.dataset.act,el);if(ev.target.closest('a[href^="#"]')){$('#nav')?.classList.remove('open');modal.close()}});
document.addEventListener('input',ev=>{if(current&&ev.target.matches('#fields textarea,#limit,#value'))refreshSheet(true)});
window.addEventListener('hashchange',route);
window.addEventListener('afterprint',()=>$('#printed').innerHTML='');
(async()=>{
 reg=read('reg');grade=read('grade',reg?.grade??0);if(!GRADES[grade])grade=0;
 const token=read('pack');if(token)try{lic=await verify(token,'camp1')}catch{toast('発展教材の有効期間・ファイルをご確認ください。')}
 await route()
})();

