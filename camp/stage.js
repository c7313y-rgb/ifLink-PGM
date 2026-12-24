'use strict';
// 発表会：発表・よかった点の返却・振り返りの道具。出前授業のアンケートと審査講評で挙がった改善点をもとにしている。
Object.assign(paths,{heart:'M12 21C5 15 2 12 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 4-3 7-10 13Z',pause:'M8 5v14M16 5v14',full:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',sound:'M4 9v6h4l5 4V5L8 9Zm12.5-.5q3 3.5 0 7'});
const TOOLS={
 memo:['つなぐメモ','file','次の時間にすぐ続きができるように、3つだけ残そう。'],
 check:['発表前チェック','check','班で声に出して確かめて、できたものに印をつけよう。'],
 timer:['発表タイマー','clock',''],
 good:['よかった点カード','heart','発表を聞いて見つけた「よかった点」を書いて、すぐ本人に渡そう。'],
 look:['振り返りシート','bulb','今日の自分たちのことを、自分の言葉で残そう。']
};
const CHECKS=[
 ['だれの困りごと','だれが、どんなときに困るのかを、さいしょに言える','だれの、どんな困りごとかを、最初の一文で言える'],
 ['アイデア','「もし〜なら、〜する」を一文で言える','「もし〜なら、〜する」を一文で言え、今あるものとの違いも言える'],
 ['実現性','つくるときや使うときに、困りそうなことを一つ言える','使い始めるまでの道筋を言える（費用・協力先・心配な点のどれか一つ以上）'],
 ['伝え方','絵や紙は、1枚に一つのことだけかいた','1枚に情報を入れすぎず、使う前と後の違いを見せている'],
 ['チーム','話す人・見せる人・時間を計る人を決めた','全員に役割がある（話す・見せる・時間を計る・質問に答える）'],
 ['時間','声に出して練習し、決められた時間の中で終わった','声に出して練習し、制限時間の中で終わった']
];
const POINTS=[
 ['困りごと','例　荷物が多い人の困りごとに気づいたところ'],['アイデア','例　光と音の両方で知らせる組み合わせ'],['実現性','例　学校にある道具で始められるところ'],
 ['伝え方','例　使う前と後を劇で見せたところ'],['チーム','例　全員が自分の言葉で話していたところ']
];
const talks=g=>['解決したとき、その人はどんな顔をする？','今ある物やサービスと、どこが違う？',g?'使い始めるとき、何がハードルになる？　だれと協力する？':'つくるときや使うときに、困りそうなことは？'];
function toolFields(id,g){
 const e=!g;return {
 memo:[['who','だれの、どんな困りごとを解決する？'],['core','アイデアの核は？（もし〜なら、〜する）'],['next','次の時間までに調べたいことは？'],['talk','話し合って決めたこと・変えたいこと']],
 check:[['fix','まだの項目を一つ選んで、どう直す？']],
 good:[['good','よかった点'],['more',e?'まねしたいこと・もっと知りたいこと':'まねしたいこと・もっと聞きたいこと']],
 look:[['q1',e?'いちばん工夫したことは？':'ワークや発表で、いちばん工夫した点は？'],['q2',e?'ほかの班の発表を聞いて、「なるほど」と思ったことは？':'他の班の発表を聞いて、新しく得た視点は？'],['q3',e?'これから、ためしてみたいことは？':'これからの生活や学習で、試してみたいことは？'],['q4',e?'もらった「よかった点カード」で、うれしかった言葉は？':'もらった「よかった点カード」から分かった、自分たちの強みは？']]
 }[id]
}
// 8コマの進行ガイドに加える、出前授業での工夫と使う道具
const FIELD=[
 ['説明を聞いた人が、よかった点を一つ、その場で本人に返します。分かったことを自信に変えるためのひと手間です。',['good']],
 ['使う人だけでなく、置く人・直す人・費用を出す人の立場でも一言ずつ考えます。',['memo']],
 ['願いを書く前に「解決したとき、その人はどんな顔をする？」と聞きます。',['memo']],
 ['「なぜその数にしたの？」と理由を聞きます。数の裏付けは、発表の説得力にもつながります。',['memo']],
 ['役になりきって動かした場面は、発表にも使えます。使う前と後の2場面を演じておきます。',['memo','good']],
 ['よくなった点だけでなく、うまくいかない場面や弱点も一つ書きます。',['memo']],
 ['今あるものとの違い、費用、使い始めるまでの道筋。このうち一つを具体的にします。',['memo','check']],
 ['発表は制限時間を守ります。聞いた人はよかった点をすぐ本人に渡し、最後に10分の振り返りを取ります。',['check','timer','good','look']]
];
const SURVEY=[['理解',95.2],['協働性',91.3],['課題発見力',89.9],['満足感',88.5],['自信',61.5]];
let tool=null,clock=null;
const toolHash=(id,g=grade)=>id==='timer'?'timer/'+g:'tool/'+g+'/'+id;
const toolUrl=id=>location.href.split('#')[0]+'#'+toolHash(id);
const span=s=>s<60?s+'秒':s%60?Math.floor(s/60)+'分'+s%60+'秒':s/60+'分';
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const openTool=(id,kind='small',txt='開く')=>`<a class="btn ${kind}" href="#${toolHash(id)}" target="_blank" rel="noopener">${icon(id==='timer'?'play':'external')}${txt}</a>`;

// 先生の画面
const stageTimes=g=>g?[5,10,18,7,10]:[5,8,18,6,8];
function stagePage(){
 const t=stageTimes(grade);let s=0;
 const times=t.map(n=>{const a=s;s+=n;return `${a}〜${s}分<small>${n}分間</small>`});
 const tools=id=>openTool(id)+btn('配る','tshare:'+id,'outline small','grid')+btn('印刷','tprint:'+id,'outline small','print');
 const step=(time,title,text,why,acts)=>`<div><b>${time}</b><section><h3>${title}</h3><p>${text}</p>${why?`<p class="why">${why}</p>`:''}<div class="row smallgap">${acts}</div></section></div>`;
 return `<p class="stageLead">考えたアイデアを発表し、よかった点を受け取り、言葉にして次につなげるための道具です。無料で使えます。児童・生徒の登録は不要です。</p>
 <section class="panel"><h2>1回目の終わりに</h2><div class="timeline steps">
 ${step('最後の<br>5分','つなぐメモを残す','だれの困りごとか、アイデアの核、次に調べること。班で3つだけ書きます。間が空くときは、印刷かテキストで必ず残してください。','次の回まで間が空くと、思い出すだけで時間がかかり、仕上げの時間が減ってしまいます。',tools('memo'))}</div></section>
 <section class="panel"><h2>2回目の発表会　<small>${mins(grade)}分・6班の例</small></h2><div class="timeline steps">
 ${step(times[0],'メモを見返して、短く相談','メモの下にある3つの質問に答えながら、班の方向を確かめます。先生や講師は班を回り、聞き役になります。','',openTool('memo','small outline','つなぐメモを開く'))}
 ${step(times[1],'仕上げと発表前チェック','審査と同じ5つの観点と、時間を確かめます。','審査の講評では「今あるものとの違い」「導入や費用の具体化」「制限時間」が共通の改善点でした。',tools('check'))}
 ${step(times[2],'発表して、すぐ「よかった点」を返す','1班3分の目安は、発表・カードを書く・交代で各1分です。発表が2分なら、班の数か時間を調整してください。','「自信につながった」は61.5%で、「理解」の95.2%と開きがありました。聞いた人の言葉を、その場で本人に返します。',openTool('timer','small','タイマーを開く')+btn('よかった点カードを配る','tshare:good','outline small','heart')+btn('印刷','tprint:good','outline small','print'))}
 ${step(times[3],'カードを読む・講評','もらったカードを班で読みます。外部の方に審査をお願いするときは、5観点・25点満点の審査シートを使えます。','生徒は共感や演出、社会人は実現性や時間に注目する傾向がありました。両方の見方を伝えると、次の改善点が見つかります。',btn('審査シートを印刷','tprint:judge','outline small','print'))}
 ${step(times[4],'自分の言葉で振り返る','工夫した点、新しい視点、試したいことを書きます。時間が足りないときも5分は残してください。','振り返りを26字以上書いた生徒は、今後の活用意欲の平均が4.2以上でした（25字以下は3.86、5点満点）。',tools('look'))}</div></section>
 <section class="panel survey"><h2>もとになったアンケート結果</h2><p>肯定的に答えた人の割合。総合満足度の平均は5点満点で4.24、今後の活用意欲は4.05でした。</p>
 <dl class="bars">${SURVEY.map(([k,v])=>`<div class="${k==='自信'?'low':''}"><dt>${k}${k==='自信'?'<small>伸びしろ</small>':''}</dt><dd><i style="width:${v}%"></i></dd><b>${v}%</b></div>`).join('')}</dl>
 <p class="caption">2026年12月、高校1年生への出前授業（全2回）の後に実施。生徒203名・教職員5名、計208名の回答です。1校での自己評価のため、ほかの学校でも同じ結果になるとは限りません。振り返りの文字数と意欲には関連が見られましたが、書けば意欲が上がると確かめたものではありません。</p></section>`
}
function toolShare(id){
 const [name,ic]=TOOLS[id];
 dialog(name,`<p>${GRADES[grade]}用です。QRコードかリンクをクラスに配ります。</p>${Zen.ask(id,'使い方を聞く')}<div class="toolQR">${qrSVG(toolUrl(id)).replace('この授業のワークシート',name)}</div>
 ${openTool(id,'full')}${btn('配布リンクをコピー','tcopy:'+id,'outline full','copy')}${btn('印刷して配る','tprint:'+id,'outline full','print')}
 <p class="caption">書いた内容は、使った端末のブラウザだけに残ります。先生には自動で届きません。</p>`)
}
function toolButtons(i){
 return `<div class="toolset"><b>発表と振り返りの道具</b><div class="row smallgap">${FIELD[i][1].map(id=>id==='timer'?openTool(id,'small outline',TOOLS[id][0]):btn(TOOLS[id][0],'tshare:'+id,'small outline',TOOLS[id][1])).join('')}</div></div>`
}

// 児童・生徒の画面
function toolField(id,g,[k,q],n,d){
 const long=id==='look'&&g;
 return `<div class="field"><label for="t-${k}"><b>${n+1}</b><span>${q}${k==='q4'||k==='more'?'<small>書けたら</small>':''}</span></label>
 <textarea id="t-${k}" data-f="${k}" maxlength="200" rows="3" placeholder="${k==='good'?esc((POINTS.find(p=>p[0]===d.tag)||POINTS[0])[1]):'ここに書こう'}">${esc(d[k])}</textarea>
 ${id==='look'&&k!=='q4'?`<div class="row smallgap words">${['なぜなら、','たとえば、','次は、'].map((w,j)=>`<button type="button" data-act="tword:${k}:${j}">＋${w}</button>`).join('')}${long?`<span data-count="${k}"></span>`:''}</div>`:''}</div>`
}
function toolPage(g,id){
 const key='tool'+g+'-'+id,d=read(key,{}),[name,,lead]=TOOLS[id],f=toolFields(id,g).map((x,n)=>toolField(id,g,x,n,d));
 tool={g,id,key,d};
 const past=id==='memo'&&d.date&&d.date<today()&&(d.who||d.core||d.next);
 let body;
 if(id==='memo')body=`${past?`<div class="tint"><b>${+d.date.slice(5,7)}月${+d.date.slice(8)}日のメモが残っています</b><p>読み返して、下の「次の時間のはじめに」へ進もう。</p></div>`:''}${f.slice(0,3).join('')}
 <div class="draw"><h3>次の時間のはじめに（3分）</h3><p>メモを見ながら、班で答えてみよう。</p><ul>${talks(g).map(t=>`<li>${t}</li>`).join('')}</ul></div>${f[3]}`;
 else if(id==='check')body=`<div class="checks">${CHECKS.map((c,j)=>`<label><input type="checkbox" data-f="c${j}" ${d['c'+j]?'checked':''}><span><b>${c[0]}</b>${c[g?2:1]}</span></label>`).join('')}</div><p id="checked" role="status"></p>
 <a class="btn outline small" href="#timer/${g}">${icon('clock')}タイマーで練習する</a>
 <div class="tint"><b>聞く人によって、気になるところは違う</b><p>友だちには、共感できるか・分かりやすいか。大人には、本当にできそうか・今あるものと違うか・時間を守れたか。両方に届く発表をめざそう。</p></div>${f[0]}`;
 else if(id==='good')body=`<div class="field"><label for="t-to"><b>${icon('users',17)}</b><span>どの班へ？</span></label><input id="t-to" data-f="to" maxlength="12" placeholder="例　3班" value="${esc(d.to)}"></div>
 <div class="points" role="group" aria-label="どんなところがよかった？">${POINTS.map(([p],j)=>`<button type="button" data-act="tpoint:${j}" aria-pressed="${d.tag===p}">${p}</button>`).join('')}</div>${f.join('')}
 <p class="hint">${icon('bulb')}発表の内容について書こう。人の名前や、見た目のことは書きません。</p>${btn('カードにする','tcard','full','plus')}<div id="cardlist"></div>`;
 else body=f.join('');
 root.innerHTML=`<div class="workspace pupil"><div class="wrap narrow">${reg?`<div class="crumb">${go('発表会にもどる','stage','plain','back')}</div>`:''}
 <div class="row between"><span class="eyebrow">${GRADES[g]} ／ 発表と振り返り</span><span id="toolSaved" class="pupilTag"></span></div><h1>${name}</h1><p>${lead}${id==='good'?'':'名前や連絡先は書きません。'}</p>
 ${Zen.ask(id,'進め方を聞く','bar')}<article class="panel" id="toolForm">${body}
 <div class="row endbtn">${btn('印刷・PDFに保存','tprint:'+id+':1','','print')}${btn('テキスト保存','ttext','outline','download')}</div>
 <p class="caption">先生には自動で届きません。${id==='memo'?'端末の中のメモは消えることがあります。次の時間まで間が空くときは、必ず印刷かテキスト保存で残そう。':id==='good'?'カードは印刷するか、画面を見せて本人に渡そう。':'保存したファイルを学校の方法で提出しよう。'}共有の端末では、最後に書いた内容を消してください。</p>
 ${btn('このシートの記入を消す','treset','plain danger','undo')}</article></div></div>`;
 $('#header .pupilTag').textContent='発表会';document.title=name+'｜'+NAME;toolSync(false)
}
function toolSync(save=true,from=''){
 const {id,g,key,d}=tool;
 for(const el of $$('#toolForm [data-f]'))d[el.dataset.f]=el.type==='checkbox'?el.checked:el.value;
 if(save){if(id==='memo'&&['who','core','next'].includes(from))d.date=today();write(key,d)}
 $('#toolSaved').textContent=!localOK?'保存制限あり・ファイルに保存しよう':save?'この端末に保存しました':'この端末に自動保存';
 if(id==='check'){const n=CHECKS.filter((_,j)=>d['c'+j]).length;$('#checked').textContent=n===CHECKS.length?'6つともできた。自信をもって発表しよう。':n+' / 6 できた'}
 for(const el of $$('[data-count]')){const n=(d[el.dataset.count]||'').trim().length;el.textContent=n>=26?n+'字　くわしく書けた':n+'字　目安は26字以上';el.classList.toggle('ok',n>=26)}
 if(id==='good')$('#cardlist').innerHTML=(d.cards||[]).length?`<h3>書いたカード <small>${d.cards.length}枚</small></h3>${d.cards.map((c,j)=>`<div class="gcard">${cardBody(c)}<div class="row smallgap">${btn('大きく見せる','tshow:'+j,'small outline','full')}${btn('コピー','tcardcopy:'+j,'small outline','copy')}${btn('','tdrop:'+j,'circle','close','aria-label="このカードを消す"')}</div></div>`).join('')}`:''
}
const cardBody=c=>`<small>${esc(c.to||'発表した班')} へ${c.tag?'　／　'+esc(c.tag):''}</small><p>${esc(c.good)}</p>${c.more?`<p class="more">${esc(c.more)}</p>`:''}`;
const cardText=c=>[(c.to||'発表した班')+' へ','よかった点'+(c.tag?'（'+c.tag+'）':'')+'　'+c.good,...(c.more?['まねしたい・もっと聞きたい　'+c.more]:[])].join('\n');
const goodCards=d=>[...(d.cards||[]),...(d.good?.trim()?[{to:d.to,tag:d.tag,good:d.good,more:d.more}]:[])];
function toolText(){
 const {id,g,d}=tool,name=TOOLS[id][0];let lines=[NAME+' ／ '+GRADES[g],name];
 if(id==='good')lines.push(...goodCards(d).map(cardText));
 else{if(id==='check')lines.push(CHECKS.map((c,j)=>(d['c'+j]?'［済］':'［　］')+c[0]+'　'+c[g?2:1]).join('\n'));lines.push(...toolFields(id,g).map(([k,q])=>q+'\n'+(d[k]||'')))}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',lines.join('\n\n')],{type:'text/plain;charset=utf-8'}));a.download='camp-'+name+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function toolPaper(id,filled){
 const g=filled?tool.g:grade,d=filled?tool.d:{};
 const box=([k,q],n)=>`<div class="box t${id}"><strong>${n+1}. ${q}</strong><div>${esc(d[k]||'')}</div></div>`,line='<div class="papername">組 ＿＿＿＿　班 ＿＿＿＿　日付 ＿＿＿＿＿＿</div>';
 if(id==='judge')return paper('審査シート','5観点 × 5点 ＝ 25点満点',`<div class="papername">審査する人 ＿＿＿＿＿＿＿＿＿＿</div><p>各観点を1〜5点で記入します（5 とてもよい ／ 3 ふつう ／ 1 あと一歩）。1つの班への記入は、1人1回です。</p>
 <table class="judge"><tr><th>観点</th>${[1,2,3,4,5,6,7,8].map(n=>`<th>${n}班</th>`).join('')}</tr>${[['だれの困りごと','困っている人と場面が具体的か'],['アイデア','解決策が明快で、今あるものと違うか'],['実現性','費用・協力先・導入の道筋があるか'],['伝え方','簡潔で、聞き手に伝わるか'],['チーム','役割を分け、力を合わせていたか'],['時間内','○ ／ 超過した時間'],['合計','時間は点に含めない']].map(([a,b])=>`<tr><th>${a}<small>${b}</small></th>${'<td></td>'.repeat(8)}</tr>`).join('')}</table>
 <h3>本人に返す一言（よかった点と、次に伸ばす点）</h3><table class="judge words">${[1,2,3,4,5,6,7,8].map(n=>`<tr><th>${n}班</th><td></td></tr>`).join('')}</table>`,'toolprint');
 if(id==='good'){
 const cards=filled?goodCards(d):[];const list=cards.length?cards:Array(6).fill({}),pages=[];
 for(let i=0;i<list.length;i+=6)pages.push(list.slice(i,i+6));
 return pages.map(p=>paper('よかった点カード','点線で切って、発表した班にすぐ渡す',`<div class="goodset">${p.map(c=>`<div><b>${c.to?esc(c.to):'＿＿＿＿班'} へ</b><small>${POINTS.map(([x])=>(c.tag===x?'■':'□')+x).join('　')}</small><strong>よかった点</strong><p>${esc(c.good||'')}</p><strong>まねしたい・もっと聞きたい</strong><p>${esc(c.more||'')}</p></div>`).join('')}</div>`,'toolprint')).join('')
 }
 const f=toolFields(id,g);let body;
 if(id==='memo')body=f.slice(0,3).map(box).join('')+`<div class="question"><small>次の時間のはじめに（3分）</small>${talks(g).map(t=>`<p>・${t}</p>`).join('')}</div>`+box(f[3],3);
 else if(id==='check')body=`<table class="judge checkprint">${CHECKS.map((c,j)=>`<tr><td>${d['c'+j]?'☑':'□'}</td><th>${c[0]}</th><td>${c[g?2:1]}</td></tr>`).join('')}</table>`+box(f[0],0);
 else body=f.map(box).join('');
 return paper(TOOLS[id][0],GRADES[g]+' ／ '+(id==='look'?'5〜10分':'5分'),line+body,'toolprint')
}
function toMemo(force){
 const {g,i,d}=current,key='tool'+g+'-memo',m=read(key,{});
 if(!d.if?.trim()&&!d.then?.trim())return toast('先にIFとTHENを書いてね。');
 const core=`もし、${(d.if||'').trim()}、${(d.then||'').trim()}`,who=i<2?(d.q1||'').trim():'';
 if(!force&&(m.core&&m.core!==core||who&&m.who&&m.who!==who))return dialog('前のメモを書きかえますか？',`<p>つなぐメモには、前に書いた内容があります。</p>${btn('書きかえる','tmemo:1','dark')}<a class="btn plain" href="#tool/${g}/memo">前のメモを開く</a>`);
 m.core=core;if(who)m.who=who;m.date=today();write(key,m);modal.close();jump('tool/'+g+'/memo')
}

// タイマー
const LIMITS=[30,45,60,120,180];
function timerPage(g){
 const saved=read('limit'+g);
 clock={g,limit:LIMITS.includes(saved)?saved:[30,45,60][g],base:0,from:0,run:false,team:1,log:[],sound:true,state:'',tick:0,lock:null,audio:null};
 root.innerHTML=`<div class="workspace"><div class="wrap narrow">${reg?`<div class="crumb">${go('発表会にもどる','stage','plain','back')}</div>`:''}<h1>発表タイマー</h1>${Zen.ask('timer','タイマーの使い方','bar')}
 <div class="points" role="group" aria-label="制限時間">${LIMITS.map(s=>`<button type="button" data-act="tlimit:${s}">${span(s)}</button>`).join('')}</div>
 <section class="panel timerBox" id="timerBox"><b id="tTeam"></b><div class="dial"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="90"/><circle id="tRing" cx="100" cy="100" r="90" pathLength="100"/></svg><div><strong id="tNum"></strong><span id="tMsg" role="status"></span></div></div>
 <div class="row smallgap"><button type="button" class="btn" id="tGo" data-act="tgo"></button>${btn('はじめから','tzero','outline','undo')}${btn('次の班へ','tnext','outline','arrow')}</div>
 <div class="row smallgap">${btn('音 あり','tsound','plain','sound','id="tSound" aria-pressed="true"')}${document.fullscreenEnabled?btn('全画面','tfull','plain','full'):''}</div></section>
 <section class="panel"><h3>班ごとの時間</h3><ol class="tlog" id="tLog"></ol></section></div></div>`;
 $('#header .pupilTag').textContent='発表会';document.title='発表タイマー｜'+NAME;timerDraw();timerLog()
}
const timerUsed=()=>clock.base+(clock.run?Date.now()-clock.from:0);
function beep(times){
 if(!clock?.sound||!clock.audio)return;
 for(let i=0;i<times;i++){const a=clock.audio,o=a.createOscillator(),v=a.createGain(),t=a.currentTime+i*.32;o.frequency.value=times>1?660:880;v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.35,t+.02);v.gain.exponentialRampToValueAtTime(.0001,t+.26);o.connect(v).connect(a.destination);o.start(t);o.stop(t+.28)}
}
function timerDraw(){
 if(!clock||!$('#timerBox'))return;
 const used=timerUsed(),left=clock.limit*1000-used,warn=Math.max(5,Math.round(clock.limit/6)),state=left<=0&&used?'over':left<=warn*1000?'warn':used?'go':'ready';
 $('#tNum').textContent=left>0?mmss(Math.ceil(left/1000)):'+'+mmss(Math.floor(-left/1000));
 $('#tRing').style.strokeDasharray=used?'':'none';$('#tRing').style.strokeDashoffset=100-Math.max(0,left/clock.limit/10);
 $('#tTeam').textContent=clock.team+'班の発表';
 if(state!==clock.state){
 if(clock.run&&state==='warn')beep(1);if(clock.run&&state==='over')beep(3);
 clock.state=state;$('#timerBox').dataset.state=state;
 $('#tMsg').textContent={ready:'制限時間 '+span(clock.limit),go:'発表中',warn:'もうすぐ時間・まとめよう',over:'時間です'}[state]
 }
 $('#tGo').innerHTML!==''&&$('#tGo').dataset.run===String(clock.run)||($('#tGo').dataset.run=clock.run,$('#tGo').innerHTML=icon(clock.run?'pause':'play')+(clock.run?'止める':'スタート'));
 $$('[data-act^="tlimit:"]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.act.slice(7)===clock.limit)))
}
function timerLog(){
 $('#tLog').innerHTML=clock.log.map(([n,s,l])=>`<li><b>${n}班</b><span>${mmss(s)}</span><em class="${s>l?'over':''}">${s>l?span(s-l)+'超過':'時間内'}</em></li>`).join('')||'<li class="none">「次の班へ」を押すと、かかった時間が残ります。</li>'
}
function timerSet(run){
 if(run===clock.run)return;
 if(run){Zen.stop();clock.from=Date.now();clock.run=true;clock.tick=setInterval(timerDraw,150);
 try{clock.audio??=new (window.AudioContext||window.webkitAudioContext)();clock.audio.resume()}catch{}
 const c=clock;navigator.wakeLock?.request('screen').then(l=>{if(c.run&&clock===c)c.lock=l;else l.release()}).catch(()=>{})}
 else{clock.base=timerUsed();clock.run=false;clearInterval(clock.tick);clock.lock?.release().catch(()=>{});clock.lock=null}
}
function timerZero(){timerSet(false);clock.base=0;clock.state='';timerDraw()}
function stageLeave(){if(clock){timerSet(false);clock.audio?.close().catch(()=>{});clock=null}tool=null}

function stageAction(a,b,c,el){
 const i=+b;
 switch(a){
 case 'tshare':toolShare(b);break;
 case 'tcopy':copyText(toolUrl(b));break;
 case 'tprint':modal.close();$('#printed').innerHTML=toolPaper(b,!!c);window.print();break;
 case 'tmemo':toMemo(!!b);break;
 case 'ttext':toolText();break;
 case 'tword':{const t=$('#t-'+b);t.value=(t.value+(t.value&&!/[。、\s]$/.test(t.value)?'。':'')+['なぜなら、','たとえば、','次は、'][+c]).slice(0,200);t.focus();toolSync();break}
 case 'tpoint':{const p=POINTS[i],on=tool.d.tag===p[0];tool.d.tag=on?'':p[0];$$('.points button').forEach((x,j)=>x.setAttribute('aria-pressed',String(!on&&j===i)));$('#t-good').placeholder=p[1];toolSync();break}
 case 'tcard':{const d=tool.d;toolSync();if(!d.good.trim()){toast('よかった点を書いてね。');$('#t-good').focus();break}
 (d.cards??=[]).push({to:d.to.trim(),tag:d.tag||'',good:d.good.trim(),more:d.more.trim()});for(const k of ['to','good','more']){d[k]='';$('#t-'+k).value=''}d.tag='';$$('.points button').forEach(x=>x.setAttribute('aria-pressed','false'));toolSync();toast('カードができました。本人に見せよう。');$('#cardlist').scrollIntoView({block:'nearest'});break}
 case 'tshow':dialog('よかった点',`<div class="gcard big">${cardBody(tool.d.cards[i])}</div>${btn('閉じる','close','outline full')}`);break;
 case 'tcardcopy':copyText(cardText(tool.d.cards[i]));break;
 case 'tdrop':tool.d.cards.splice(i,1);toolSync();break;
 case 'treset':dialog('書いた内容を消しますか？','<p>このシートの内容を消すと元に戻せません。</p>'+btn('消す','twipe','dark')+btn('やめる','close','plain'));break;
 case 'twipe':remove(tool.key);modal.close();route();break;
 case 'tlimit':clock.limit=i;write('limit'+clock.g,i);clock.state='';timerDraw();break;
 case 'tgo':timerSet(!clock.run);timerDraw();break;
 case 'tzero':timerZero();break;
 case 'tnext':{const s=Math.floor(timerUsed()/1000);if(!s){toast('スタートしてから押してください。');break}clock.log.push([clock.team,s,clock.limit]);clock.team++;timerZero();timerLog();break}
 case 'tsound':clock.sound=!clock.sound;el.setAttribute('aria-pressed',String(clock.sound));el.lastChild.textContent=clock.sound?'音 あり':'音 なし';break;
 case 'tfull':document.fullscreenElement?document.exitFullscreen():$('#timerBox').requestFullscreen().catch(()=>{});break;
 default:return false
 }return true
}
document.addEventListener('input',e=>{if(tool&&e.target.matches('#toolForm [data-f]'))toolSync(true,e.target.dataset.f)});
