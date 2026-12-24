'use strict';
Object.assign(paths,{mark:'M5 21V3h14v18l-7-5Z',list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13'});
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
let installEvent,ready=false;
function statusUpdate(){
 const s=$('#connection');
 if(s)s.textContent=(navigator.onLine?'オンライン':'オフライン')+(ready?' ・ 教材の準備完了':'');
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
window.addEventListener('appinstalled',()=>{installEvent=null;modal.close();toast('アプリを追加しました')});
for(const k of ['online','offline'])window.addEventListener(k,statusUpdate);
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(async r=>{
 ready=!!(await caches.match(new URL('app.html',location.href)));statusUpdate()
}).catch(()=>{});
function installHelp(){
 dialog('アプリを追加する',`<p>追加すると、専用アイコンから授業一覧を開けます。初回は通信できる場所で起動してください。</p>
 ${installEvent?btn('この端末にインストール','prompt','full','download'):''}
 <div class="tint"><b>iPhone・iPad</b><p>Safariで開き、共有 →「ホーム画面に追加」。表示される場合は「Webアプリとして開く」をオンにして「追加」。</p>
 <b>Android</b><p>Chrome の︙→「ホーム画面に追加」→「インストール」。</p>
 <b>パソコン</b><p>Chrome・Edge のアドレスバーにあるインストールアイコンを選択。Mac の Safari は「ファイル」→「Dockに追加」。</p></div>
 <p class="caption">アプリ内ブラウザの場合は Safari または Chrome で開いてください。保存先が異なる場合は追加後に再登録・教材の再読み込みが必要です。</p>${btn('閉じる','close','outline full')}`)
}
const sections=[['app','授業一覧','grid'],['plan','授業計画','mark'],['stage','発表会','mic'],['cards','カード体験','layers'],['settings','設定','sliders']];
function shell(page){
 document.body.classList.add('teacher');
 $('#footer').innerHTML='';
 $('#header').innerHTML=`<div class="rail">${logo().replace('#top','#app')}
 <nav aria-label="教材メニュー">${sections.map(([id,name,ic])=>`<a href="#${id}" ${id===page||page==='guide'&&id==='app'?'aria-current="page"':''}>${icon(ic,23)}${name}${id==='plan'&&plan().length?`<small>${plan().length}</small>`:''}</a>`).join('')}<a class="xdNav" href="${XD_GAME}" target="_blank" rel="noopener noreferrer" title="ifLink OGIRI SEGA XD EDITIONを新しいタブで開く">${icon('play',23)}ゲーム体験</a></nav>
 <div class="railend">${standalone()?go('サービス紹介','top','plain','school'):btn('アプリを追加','install','plain','download')}<a class="identity" href="#settings">${icon('school')}<span>${esc(reg?.org||'先生の無料登録')}<small>${licensed()?'年間プラン':'基礎プラン'}</small></span></a></div></div>`
}
function library(){
 const rows=read('rows',false),ids=plan(),last=read('last'+grade),resume=!!CATALOG[last]&&!!reg&&(last<2||licensed());
 return `<section class="welcome"><div><b>${resume?'前回開いた授業':'先生のための探究教材'}</b><h2>${resume?CATALOG[last][0]:'「もし」から始まる発明教室'}</h2>
 ${btn(resume?'授業を再開':'授業の始め方',resume?'open:'+last:'help','small dark',resume?'play':'book')}</div><img src="img/hero.webp" alt=""></section>
 <div class="row between choose"><div>${[['all','すべて',8],['free','基礎',2],['paid','発展',6]].map(([v,t,n])=>`<button aria-pressed="${appFilter===v}" data-act="filter:${v}">${t} <small>${n}</small></button>`).join('')}</div>
 <div>${['grid','list'].map((ic,i)=>`<button data-act="layout:${i}" aria-label="${i?'リスト':'カード'}表示" aria-pressed="${!!i===rows}">${icon(ic)}</button>`).join('')}</div></div>
 <div class="tiles ${rows?'rows':''}">${CATALOG.map(([name,tag],i)=>{
 if(appFilter==='free'&&i>=2||appFilter==='paid'&&i<2)return '';
 const added=ids.includes(i);
 return `<article class="unit"><button class="openunit" data-act="open:${i}"><span class="art" style="background:${['#e2f8f6','#fff0f4','#fff7d9','#eaf3ff','#fff1dd','#e4f8f1','#f1edff','#fff1f2'][i]}"><span class="spot" style="background-position:${i%2*100}% ${Math.floor(i/2)*100/3}%"></span><b>${num(i)}</b></span>
 <span class="copyunit"><span class="unitmeta"><strong>${i<2?'基礎・無料':(licensed()?'':icon('lock',13))+'発展'}</strong>${icon('clock',14)}${mins(grade)}分</span><b>${name}</b><span>${TOPICS[i][grade]}</span></span></button>
 <button class="pin" data-act="plan:${i}" aria-label="${name}を授業計画${added?'から外す':'に追加'}" aria-pressed="${added}">${icon('mark',19)}</button></article>`
 }).join('')}</div>${gameStrip('授業の前後に・ゲームで発想を鍛える')}`
}
function dashboard(){
 const page=location.hash.slice(1)||'app',n=plan().length;
 shell(page);
 const heading=sections.find(x=>x[0]===page)[1];
 document.title=heading+'｜'+NAME;
 let content;
 if(page==='settings')content=`<section class="panel"><h3>${esc(reg?.org||'先生の無料登録')}</h3><p>${licensed()?esc(lic.school)+' ／ '+esc(lic.scope)+' ・ '+lic.end+'まで':'基礎2コマは、この端末での無料登録で使えます。'}</p><div class="row">${btn(reg?'登録情報を変更':'無料登録','register','small','school')}${btn('教材ファイルを読み込む','import','outline small','upload')}</div></section>
 <section class="panel"><h3>年間プラン・オプション</h3><p>全8コマを1人年額3,000円（税込）で利用できます。最低年額105,000円（35名分）。</p>${go('料金・本申込','apply','outline small','next')}</section>
 <section class="appExtra"><h3>オプションメニュー</h3><p>教材の部数や出前授業の実施条件はご相談ください。以下の3項目は個別見積もりです。</p>${optionCards()}
 <h3>講師派遣と企業との共創体験</h3>${cocreateFigure()}${communityIntro()}<p>会員企業との交流や発表へのフィードバック、講師派遣、ifLink NEXTの利用体験についてご相談いただけます。</p><div class="row">${nextLink()}${go('オプションをまとめて相談する','apply/option','outline small','','arrow')}</div></section>
 <section class="panel"><h3>この端末での利用</h3><b id="connection"></b><p>準備完了後は通信がなくても保存済みの教材を開けます。新しい端末での初回利用や公式窓口には通信が必要です。登録・授業計画・回答は端末やブラウザをまたいで同期されません。</p><div class="row">${btn('追加方法','install','outline small','download')}${btn('データの取り扱い','privacy','plain small')}${go('サービス紹介','top','plain small','external')}</div></section>`;
 else if(page==='cards')content=`<div class="panel center"><h3>もし、こんなことが起きたら？</h3><p>左右の矢印でカードを変えて、発明の組み合わせを試そう。</p><div class="demoarea"><div id="pair"></div><div id="result" aria-live="polite"></div></div><div class="row">${btn('シャッフル','mix','outline','shuffle')}${btn('授業 02 を開く','open:1','','book')}</div></div>${gameFeature()}`;
 else if(page==='plan')content=`<div class="row between panel"><h3>${n}コマ・合計${mins(grade)*n}分</h3>${n?btn('計画を印刷','printplan','outline small','print'):''}</div>${n?'<p>矢印で順番を変更できます。「追加済み」を押すと計画から外れます。</p>'+listLessons(true):'<div class="empty">授業一覧のしおりを押して、使いたい授業を追加しましょう。</div>'}${go('授業を選ぶ','app','outline small','plus')}`;
 else if(page==='stage')content=stagePage();
 else content=library();
 return `<div class="workspace"><div class="wrap desk"><div class="row between titlebar"><h1>${heading}</h1>${['app','plan','stage'].includes(page)?gradeTabs(grade):''}</div>
 ${page==='stage'?Zen.banner(true):Zen.ask(page,({app:'授業の始め方を聞く',plan:'計画の作り方',settings:'教材の読み込み',cards:'カードの使い方'})[page],'bar')}
 ${content}</div></div>`
}
function redraw(){Zen.leave();root.innerHTML=dashboard();if($('#pair'))drawDemo();statusUpdate()}
function deviceAction(a,b){
 switch(a){
 case 'install':installHelp();break;
 case 'prompt':if(installEvent){installEvent.prompt();installEvent=null;modal.close()}else installHelp();break;
 case 'layout':write('rows',b==='1');redraw();break;
 case 'help':dialog('授業の始め方',`${Zen.ask('app','授業の始め方')}<ol><li>校種を選ぶと、授業時間とお題が変わります。</li><li>基礎の授業を開いて先生の無料登録をします。</li><li>進行ガイドを確認し、QRコードか印刷でワークシートを配ります。</li><li>発表するときは「発表会」から、タイマーやよかった点カード、振り返りシートを使えます。</li></ol><p>しおりを押すと、校種ごとの授業計画に追加できます。</p>${btn('授業 01 を開く','start','full','play')}`);break;
 case 'start':modal.close();openLesson(0);break;
 case 'native':navigator.share({title:CATALOG[current.i][0],url:shareUrl()}).catch(e=>{if(e.name!=='AbortError')copyText(shareUrl())});break;
 default:return false
 }return true
}
