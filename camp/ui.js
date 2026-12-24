'use strict';
const NAME='ifLinkスタートアップcamp!', GRADES=['小学校','中学校','高校'];
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=i=>String(i+1).padStart(2,'0'), mins=g=>g?50:45, yen=n=>n.toLocaleString('ja-JP')+'円';
const paths={
 arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',down:'M5 9l7 7 7-7',up:'M5 15l7-7 7 7',next:'M9 5l7 7-7 7',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',play:'M8 5l11 7-11 7Z',menu:'M3 6h18M3 12h18M3 18h18',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2',
 tablet:'M5 5q0-2 2-2h10q2 0 2 2v14q0 2-2 2H7q-2 0-2-2ZM11 18h2',
 print:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6ZM17 11h1',
 check:'M4 12l5 5L20 6',close:'M5 5l14 14M19 5 5 19',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 link:'M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2',
 users:'M15 21v-2q0-5-6-5H8q-6 0-6 5v2M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0m4-3q6 3 0 6m1 4q5 0 5 6',
 sliders:'M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 chart:'M3 3v18h18M7 17v-5m5 5V5m5 12V9',bulb:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4',
 mic:'M15 5v7a3 3 0 1 1-6 0V5a3 3 0 0 1 6 0M5 11a7 7 0 0 0 14 0m-7 7v4m-4 0h8',
 external:'M13 3h8v8m0-8L10 14M9 5H4v15h15v-5', lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 15v2',
 file:'M5 2h9l5 5v15H5Zm8 0v6h6M8 13h8m-8 4h6',copy:'M8 8h13v13H8ZM4 16H3V3h13v1',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',upload:'M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5',
 shuffle:'M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2q3 0 5-4m4-5q2-3 5-3h2m-3-3 3 3-3 3',
 grid:'M3 3h7v7H3Zm11 0h7v7h-7ZM3 14h7v7H3Zm11 0h7v7h-7Z',save:'M3 3h14l4 4v14H3Zm5 0v6h8V3M7 21v-7h10v7',
 school:'M3 20V9l9-6 9 6v11ZM10 20v-5h4v5M12 8v3M10.5 9.5h3',undo:'M4 5v6h6M4 11a8 8 0 1 1 2 7',
};
function icon(n,w=20){return `<svg width="${w}" height="${w}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`}
function logo(){return `<a class="logo" aria-label="${NAME}" href="#top"><img src="img/camp.svg" alt="" width="52" height="42"><span><em>ifLink</em><b>スタートアップ<i>camp!</i></b></span></a>`}
function btn(txt,doit,kind='',ic='',extra=''){return `<button type="button" class="btn ${kind}" data-act="${doit}" ${extra}>${ic?icon(ic):''}${txt}</button>`}
function go(txt,hash,kind='',ic='',after=''){return `<a href="${hash==='app'&&!location.pathname.endsWith('/app.html')?'app.html':''}#${hash}" class="btn ${kind}">${ic?icon(ic):''}${txt}${after?icon(after):''}</a>`}
function topBar(where,reg){
 const page=where==='home',student=where==='sheet';
 $('#header').innerHTML=`<div class="wrap head">${logo()}
 ${page?`<nav id="nav"><a href="#try">カード体験</a><a href="#lessons">授業一覧</a><a href="#options">オプション</a><a href="#prices">料金プラン</a><a href="#faq">よくある質問</a></nav>`:''}
 <div class="row smallgap">${student?'<b class="pupilTag">ワークシート</b>':page?go('教材アプリを開く','app','dark compact','book','next'):where==='app'?btn(reg?'登録情報':'先生の無料登録','register','outline compact','school'):go('授業一覧','app','outline compact','grid')}
 ${page?`<button type="button" class="menubtn" aria-label="メニュー" aria-controls="nav" aria-expanded="false" data-act="menu">${icon('menu',26)}</button>`:''}</div></div>`;
 $('#footer').innerHTML=`<div class="wrap foot">${logo()}<div class="row">${student?'':'<a href="#prices">料金プラン</a><a href="#apply">本申込・ご相談</a>'}<button data-act="privacy">データの取り扱い</button></div></div>`
}
const IF=['雨がふったら','人が近づいたら','時間になったら','暗くなったら','音が大きくなったら','ボタンを押したら'];
const THEN=['ランプをつける','音で知らせる','画面に表示する','かさの絵を光らせる','メッセージを送る','矢印で案内する'];
// IFとTHENの動作を区別する教材用の絵記号
const drawings=[
 '<path fill="#a1e2fa" d="M26 62a16 16 0 0 1 0-32 24 24 0 0 1 46-4 18 18 0 1 1 4 36Z"/><path stroke="#289ec7" stroke-width="6" d="M33 73l-5 10m25-10-5 10m25-10-5 10"/>',
 '<circle fill="#ffd85a" cx="42" cy="22" r="12"/><path d="M35 85l9-27V38m0 0L24 55m20-17 18 18 13-9M44 58l21 12v15" stroke-width="7"/><path d="M79 23q12 11 0 21m7-28q19 17 0 32"/>',
 '<circle cx="50" cy="51" r="35" fill="#aff0e7"/><circle cx="50" cy="51" r="26" fill="white"/><path d="M50 33v19l13 6M36 9l-18 9m46-9 18 9M28 81l-6 8m50-8 6 8"/>',
 '<path fill="#ffd760" d="M53 12a38 38 0 1 0 35 52A40 40 0 0 1 53 12Z"/><path fill="#a5f0ed" d="M74 10l5 14 12 5-12 5-5 14-5-14-12-5 12-5Z"/>',
 '<path d="M10 50h9l6-14 8 31 9-48 11 64 9-59 9 41 7-27 6 12h7" stroke="#008f97" stroke-width="6"/>',
 '<path fill="#ffcf40" d="M13 56q40-15 74 0v18q-35 15-74 0Z"/><path fill="#62d3d6" d="M22 30v23c0 17 56 17 56 0V30Z"/><ellipse cx="50" cy="30" rx="28" ry="12" fill="#b2f6ef"/>',
 '<path fill="#ffda37" d="M38 70c0-15-14-14-14-33a26 26 0 1 1 52 0c0 19-14 18-14 33Z"/><path d="M38 77h24m-20 8h16M47 69l-4-25 7 5 7-5-4 25M9 34h7m68 0h7M15 12l6 6m58 0 6-6M10 59l8-4m64 0 8 4"/>',
 '<circle cx="50" cy="21" r="7" fill="#f997ae"/><circle cx="50" cy="74" r="11" fill="#ffe788"/><path fill="#ffc645" d="M16 73q10-9 10-28a24 24 0 0 1 48 0q0 19 10 28Z"/><path d="M13 24q-9 8-7 20m81-20q9 8 7 20"/>',
 '<rect x="9" y="17" width="82" height="54" rx="5" fill="#ffafbf"/><path d="M34 84h32M50 72v12M24 34h49M24 47h27M24 59h38"/>',
 '<path d="M50 13v66a9 9 0 0 1-18 0"/><path fill="#ff7399" d="M10 52a40 33 0 0 1 80 0q-10-6-20 0-20-6-40 0-10-6-20 0Z"/><path d="M30 52q1-28 20-33 19 5 20 33"/>',
 '<rect x="10" y="22" width="80" height="57" rx="5" fill="#ffafbf"/><path d="M10 26l40 29 40-29M12 77l28-28m20 0 28 28"/>',
 '<path fill="#ffd04a" d="M10 37h42V16l39 34-39 34V63H10Z"/>'
];
function pict(n){return `<svg class="pic" aria-hidden="true" viewBox="0 0 100 100" fill="none" stroke="#142d42" stroke-width="3.9" stroke-linecap="round" stroke-linejoin="round">${drawings[n]}</svg>`}
function demoCard(k,n){
 let is=k==='if',arr=is?IF:THEN;return `<div class="democard ${k}"><b>${is?'IF <small>もし</small>':'THEN <small>どうする？</small>'}</b>
 <div>${btn('','slide:'+k+':-1','circle','back','aria-label="前の'+k+'カード"')}${pict(n+(is?0:6))}${btn('','slide:'+k+':1','circle','arrow','aria-label="次の'+k+'カード"')}</div><strong>${arr[n]}</strong></div>`
}
function gradeTabs(g){return `<div class="grades">${GRADES.map((name,j)=>`<button data-act="grade:${j}" aria-pressed="${j===g}">${name}<small>${mins(j)}分</small></button>`).join('')}</div>`}
const addOns=[
 ['ogiri','ifLinkオオギリセット','ogiri-flow.jpg','班でアイデアを出す','シーン・利用者・テーマのカードでお題を決め、IF-THENカードで解決策を考えます。活用レシピもご覧ください。'],
 ['manual','ifLinkマニュアル','manual.jpg','先生が授業を準備する','ifLinkの仕組みやIF・THENの組み合わせ例を図解で確認できます。授業前の予習や班への説明にお使いください。'],
 ['visit','ifLinkスタートアップCamp! 出前授業パッケージ','visit.jpg','学校で体験授業を開く','講師が学校を訪問して行う体験授業です。学年や人数、授業時間に合わせた内容や教材、日程についてご相談ください。']
];
function ogiriVideo(){
 return `<a class="btn small ogiriVideo" href="https://youtu.be/-2KEtmWlTmU" target="_blank" rel="noopener noreferrer" title="YouTubeで動画を開く">${icon('play',18)}iflinkオオギリコンセプト</a>`
}
function communityIntro(){
 return `<div class="communityIntro"><a href="https://iflink.jp/" target="_blank" rel="noopener noreferrer" title="公式サイトを新しいタブで開く">一般社団法人ifLinkオープンコミュニティ ${icon('external',16)}</a><p>さまざまな業種の企業や団体が集まり、誰もがIoTを使えるように、技術やアイデアを持ち寄って新しい使い方を考える団体です。</p></div>`
}
function cocreateFigure(){
 return `<figure class="photoFig coFig"><img src="img/cocreate.jpg" alt="高校生が企業や来場者の前でアイデアを発表し、ifLinkフェスで参加者が集合したようす" loading="lazy" width="1068" height="635"><figcaption>共創体験のイメージ　発表・交流の場（ifLinkフェス）</figcaption></figure>`
}
function classPhotos(){
 return `<div class="classPhotos"><figure class="photoFig"><img src="img/class-group.jpg" alt="付箋を貼った模造紙を囲み、班で話し合う生徒たち" loading="lazy" width="795" height="551"><figcaption>付箋を使って、班でアイデアを広げる</figcaption></figure><figure class="photoFig"><img src="img/class-device.jpg" alt="ノートパソコンの画面をのぞき込みながら話し合う小学生" loading="lazy" width="766" height="522"><figcaption>端末を使い、友だちと考えを確かめる</figcaption></figure></div>`
}
function nextLink(){
 return `<a class="btn small nextTrial" href="https://c7313y-rgb.github.io/ifLink-NEXTver.3/" target="_blank" rel="noopener noreferrer" title="新しいタブで開く">ifLink NEXTを体験する${icon('external',17)}</a>`
}
const choices=['講師派遣','ifLinkオープンコミュニティとの交流','ifLink NEXTの利用体験',...addOns.map(a=>a[1])];
const ogiriParts=[
 ['scene','お題を決めるカード','災害時や飲食店のシーン、利用者、自動化などのテーマを示すカード','シーン・利用者・テーマから1枚ずつ選びます。たとえば「飲食店 × 利用者 × 自動化」。お店を使う人は、どんなときに困るでしょうか。'],
 ['tech','IF-THENカード','GPS位置、人感センサー、パトライト、アラームなどの技術カード','青緑のIFは「もし〜なら」、ピンクのTHENは「〜する」。人感センサーやGPS位置などの条件と、アラームやパトライトなどの動作を組み合わせます。'],
 ['cases','活用レシピ','環境センシング、渋谷なう、シェイクシェイク！の事例シート','資料には「環境センシング」「渋谷なう」「シェイクシェイク！」の例があります。スマホを振ると音が鳴る例では、何がIFで、何がTHENでしょうか。']
];
function ogiriFlow(){
 return `<figure class="photoFig flowFig"><a href="img/ogiri-flow.jpg" target="_blank" rel="noopener" aria-label="ifLinkオオギリの進め方の図を拡大（新しいタブ）"><img src="img/ogiri-flow.jpg" alt="ifLinkオオギリの進め方。①シーン・ペルソナ・テーマのオオギリカードでお題を設定する、②困り事・嬉しい事を発想する、③解決策を付箋やIF-THENカードで発案する" loading="lazy" width="1183" height="706"></a>
 <figcaption><b>ifLinkオオギリの進め方</b>①オオギリカードでお題を設定 → ②困り事・嬉しい事を発想 → ③付箋やIF-THENカードで解決策を発案</figcaption></figure>`
}
function ogiriDetails(){
 return `${ogiriFlow()}<div class="kitVideo">${ogiriVideo()}<small>YouTubeで動画を見る</small></div><div class="kitParts">${ogiriParts.map(([id,title,alt,desc],i)=>`<article><a href="img/ogiri-${id}.jpg" target="_blank" rel="noopener" aria-label="${title}の画像を拡大（新しいタブ）"><img src="img/ogiri-${id}.jpg" alt="${alt}"><span>${icon('search',16)} 拡大</span></a><div><small>STEP 0${i+1}</small><h3>${title}</h3><p>${desc}</p></div></article>`).join('')}</div>
 <div class="tint"><b>授業での発想例　飲食店で席を探す人へ</b><p>もし、席のセンサーが空席を検知したら、入口のランプを点灯する。荷物を置いたまま席を離れたときは、どうすればよいでしょうか。</p></div>
 <figure class="photoFig"><img src="img/ogiri-contents.jpg" alt="IF-THENカード、シーン・利用者・テーマのカード、活用レシピなどifLinkオオギリセットの内容見本" loading="lazy" width="1330" height="700"><figcaption>セット内容の見本</figcaption></figure>
 <p class="caption">画像は「ifLink オオギリセット」の資料見本です。カードの枚数、機器の同梱有無、レシピの利用環境、料金についてはご相談ください。</p>`
}
function ogiriPage(){
 const app=location.pathname.endsWith('/app.html');
 return `<div class="workspace"><div class="wrap narrow kitPage"><div class="crumb">${go('オプションに戻る',app?'settings':'options','plain','back')}</div><span class="eyebrow">オプション教材</span><h1>ifLinkオオギリセットの中身</h1><p>どんな人の、どんな困りごとを解決する？　カードを組み合わせて、班で発明を考えます。</p>${Zen.ask('ogiri','お題の決め方')}${ogiriDetails()}<div class="row endbtn">${go('セットについて相談する','apply/option/ogiri','','','arrow')}${go('IFとTHENを試す','cards','outline','layers')}</div></div></div>`
}
const XD_GAME='https://c7313y-rgb.github.io/iflink-camp-sega-xd/';
function gameFeature(){
 return `<a class="xdGame" href="${XD_GAME}" target="_blank" rel="noopener noreferrer" title="ifLink OGIRI SEGA XD EDITIONを新しいタブで開く">
 <span class="xdShot"><img src="img/xd-game.webp" alt="ifLink OGIRI SEGA XD EDITIONのメニュー画面" loading="lazy"></span>
 <span class="xdBody"><small>デジタル教材 ・ ブラウザですぐに体験</small><b>ifLink OGIRI SEGA XD EDITION</b>
 <span>IF／THENカード50枚を使うゲームアプリ。「瞬発力＆ひらめき」「記憶力」「連想力＆ひらめき」の3モードを、実況と効果音つきで遊べます。PC・タブレット・スマホに対応し、1人でも、班やクラスでも使えます。</span>
 <span class="btn xdBtn">${icon('play',18)}アプリで体験する${icon('external',17)}</span></span></a>`
}
function gameStrip(lead){
 return `<a class="xdGame xdMini" href="${XD_GAME}" target="_blank" rel="noopener noreferrer" title="ifLink OGIRI SEGA XD EDITIONを新しいタブで開く">
 <span class="xdShot"><img src="img/xd-game.webp" alt="" loading="lazy"></span>
 <span class="xdBody"><small>${lead}</small><b>ifLink OGIRI SEGA XD EDITION</b><span>IF／THENカード50枚で、瞬発力・記憶力・連想力の3つのゲーム。実況と効果音つき。</span></span>
 <span class="btn xdBtn">${icon('play',18)}体験する${icon('external',17)}</span></a>`
}
function optionCards(){
 return `<div class="extras">${addOns.map(([key,name,img,goal,desc])=>`<article><div class="sample${key==='visit'?' photo':''}"><img src="img/${img}" alt="${key==='visit'?'講師が教室を回り、班で話し合う生徒に声をかける出前授業のようす':key==='ogiri'?'お題を決め、困り事を発想し、IF-THENカードで解決策を考えるifLinkオオギリの進め方':name+'の資料見本'}" loading="lazy"></div><div class="extraBody"><small>${goal}</small><h3>${name}</h3><p>${desc}</p>${key==='ogiri'?ogiriVideo()+go('セットの中身を見る','ogiri','small','book'):''}${go('この内容で相談する','apply/option/'+key,'outline small','','arrow')}</div></article>`).join('')}</div>${gameFeature()}`
}
const contact='https://edutex.academy/contact';
const RATE=3000, MIN_STUDENTS=35, DISPATCH=55000;
function annualFee(n){
 if(!Number.isSafeInteger(n)||n<1||!Number.isSafeInteger(n*RATE+DISPATCH))throw new RangeError('利用人数は1名以上の整数で入力してください。');
 const billed=Math.max(n,MIN_STUDENTS);
 return {students:n,billed,fee:billed*RATE}
}
function pricing(){return `<section id="prices" class="block"><div class="wrap">
 <div class="center"><span class="eyebrow">料金プラン</span><h2>まずは、無料の2コマから。</h2><p>全8コマを利用する場合は、参加する児童・生徒の人数で年間料金が決まります。</p>${Zen.ask('prices','無料と年間の違い')}</div>
 <div class="pricegrid tuition"><article class="price p0"><h3>基礎プラン</h3><b class="money">0<small>円</small></b><div>先生の端末で無料登録</div><ul>
 <li>${icon('check',18)}基礎の2コマ</li><li>${icon('check',18)}進行ガイドとワークシート</li><li>${icon('check',18)}児童・生徒の登録は不要</li></ul>
 ${btn('無料で始める','register','outline','book')}</article>
 <article class="price p2"><h3>年間プラン</h3><b class="money">${RATE.toLocaleString('ja-JP')}<small>円／人・年（税込）</small></b><div><strong>最低年額 ${yen(annualFee(MIN_STUDENTS).fee)}（${MIN_STUDENTS}名分）</strong></div><ul>
 <li>${icon('check',18)}基礎と発展の全8コマ</li><li>${icon('check',18)}全コマに進行ガイドとワークシート付き</li><li>${icon('check',18)}タブレット・印刷で繰り返し利用</li></ul>
 ${go('年間プランに申し込む','apply/annual','','','arrow')}</article></div>
 <div class="feesample"><h3>年間教材費の例（税込）</h3>
 <dl>${[35,36,40,100].map(n=>`<div><dt>${n}名${n===MIN_STUDENTS?'まで':''}</dt><dd>${yen(annualFee(n).fee)}</dd></div>`).join('')}</dl>
 <p class="caption">1申込につき35名未満でも35名分の料金がかかります。36名以上は1名ごとに年額3,000円を加算します。利用期間は開始日から1年間です。オプション料金・印刷費・端末代は別途です。</p>
 <div class="center">${go('利用人数から費用を計算する','apply','plain','chart','next')}</div></div>
 </div></section>`}
function home(reg){return `<section class="wrap hero" id="top">
 <div class="lead"><div class="kicker">小学校・中学校・高校向け 探究学習プログラム</div>
 <h1><span>「もしも」</span>から、<br><mark>未来をつくろう。</mark></h1>
 <p>身近な「困った」を、発明のタネに。<br>IFとTHENのカードをつないで、みんなで<br class="wide">暮らしを変えるアイデアを考えよう。</p>
 <div class="row heroacts">${reg?go('授業を選ぶ','app','','book','arrow'):btn('無料で授業を始める'+icon('arrow'),'register','','book')}${go('カードを体験する','try','outline','play')}</div>
 <div class="minifacts"><span>${icon('clock',18)}小学校45分／中高50分</span><span>${icon('book',18)}全8コマ・進行ガイド付き</span></div>
 ${Zen.ask('hello','ゼンの声を聞く','intro')}</div>
 <img class="heroimg" fetchpriority="high" src="img/hero.webp" alt="雨を感じるIFと、傘を知らせるTHENをつなぐ3人の子どもたち" width="1536" height="1024">
 </section>
 <section class="try gridbg" id="try"><div class="wrap demo"><div class="trytext"><span class="eyebrow">カード体験</span><h2><em>IF</em> と <i>THEN</i> を<br>つないでみよう！</h2>
 <p>「もし、雨がふったら」どうする？<br>左右の矢印でカードを入れ替えて、<br>新しい組み合わせを見つけよう。</p>
 ${btn('おまかせで組み合わせる','mix','plain','shuffle')}${Zen.ask('cards','遊び方を聞く')}</div>
 <div class="demoarea"><div id="pair"></div><div id="result" aria-live="polite"></div></div></div></section>
 <section class="block" id="lessons"><div class="wrap"><div class="center"><span class="eyebrow">授業一覧</span><h2>先生が選べる、8つの授業。</h2><p>どの1コマからでも始められます。校種を選ぶと、授業のお題が変わります。</p>${Zen.ask('list','授業の選び方')}</div><div id="lineup"></div>${classPhotos()}</div></section>
 <section id="options" class="cream"><div class="block wrap">
 <div class="center"><span class="eyebrow">オプションメニュー</span><h2>発想を広げる教材と、出前授業</h2><p>いずれも個別見積もりです。教材の部数や出前授業の実施条件はご相談ください。</p>${Zen.ask('options','選び方を聞く')}</div>
 ${optionCards()}<div class="moreOptions">
 ${cocreateFigure()}<div><h3>講師派遣と企業との共創体験</h3><p>どの授業も先生だけで進められます。授業をさらに広げたいときは、外部の力も借りられます。</p>
 <ul class="optlist"><li><b>講師派遣</b><br>1名・同日2コマまで 55,000円〜（税込参考価格、交通・宿泊費別）</li><li><b>会員企業との共創体験</b>${communityIntro()}児童・生徒が会員企業に質問したり、発表したアイデアに意見をもらったりする機会を企画します。</li><li><b>ifLink NEXTの利用体験</b><br>企業の技術カードを探し、班のアイデアと組み合わせて、試し方を考えます。<br>${nextLink()}</li></ul>
 <p class="caption">交流とNEXTは個別見積です。協力先・日程・利用権限の調整が必要です。会員資格やアカウントの発行は含みません。</p>
 ${go('オプションを相談する','apply/option','outline','','arrow')}</div></div></div></section>
 ${pricing()}
 <section id="faq" class="block gridbg"><div class="wrap narrow"><div class="center"><span class="eyebrow">よくある質問</span><h2>授業を始める前に</h2>${Zen.ask('faq','端末がないときは？')}</div>
 ${[
 ['1コマだけでも授業ができますか？','各授業に独立したお題・例・振り返りがあります。入門には02「IFとTHENをつなごう」がおすすめです。低学年には先生が設問を読み上げ、絵や口頭で答える方法も使えます。'],
 ['端末やセンサーがなくても使えますか？','先生が進行ガイドとワークシートをA4で印刷すれば、紙と筆記用具で実施できます。実機を接続せず、カードや役割演技で動きを再現します。'],
 ['発表会や振り返りにも使えますか？','はい。教材アプリの「発表会」に、発表前チェック、タイマー、聞いた人がよかった点を書いて渡すカード、振り返りシート、審査シートがあります。無料で使え、A4でも印刷できます。'],
 ['子どもたちのアカウントは必要ですか？','不要です。先生が授業ごとのQRコードやリンクを配布します。記入内容は使用中のブラウザだけに保存され、先生には自動提出されません。共有端末では提出用に印刷・保存した後に消去してください。'],
 ['35名に満たなくても申し込めますか？','はい。30名でも35名でも年額105,000円（税込）です。例えば、2学級の合計が60名でまとめてお申し込みの場合は、60名分の年額180,000円（税込）です。基礎2コマは人数にかかわらず無料です。'],
 ['発展教材はどうやって使いますか？','本申込の内容を作り、Edutex Campの公式フォームに貼り付けて送信します。利用条件の合意後に届く教材ファイルを、先生のアプリで読み込んでください。自動課金・自動更新はありません。']
 ].map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}
 <div class="center endbtn">${go('教材アプリを開く','app','','book','arrow')}</div></div></section>`}

