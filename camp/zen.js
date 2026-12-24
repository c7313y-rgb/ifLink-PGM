'use strict';
// All cues are pre-recorded. Only fixed clip names ever reach the audio player.
const Zen = (() => {
 const room = $('#zenClass');
 const revision = new URL(document.currentScript.src).search;
 const face = '<img alt="" src="img/zen.webp" width="80" height="80">';
 const name = 'ifLink講師のゼン';
 const speaker = '<svg viewBox="0 0 22 20" width="20" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M2 8v4m4-8v12m5-14v16m5-12v8m4-6v4"/></svg>';
 const button = (act,txt,cls='',attr='') => `<button class="${cls}" data-zen="${act}" type="button" ${attr}>${txt}</button>`;
 const speed = () => button('speed',rate+'倍','z-speed','aria-label="再生速度を切り替える"');
 // Reuse the element unlocked by the instructor's first click on mobile browsers.
 const deck=new Audio();
 let rate=1, spot=null, lesson=null, player=null, generation=0, interval, ownScreen=false;
 function ask(id,label,kind=''){
  const large=kind==='intro'||kind==='bar';
  return `<div class="z-ask ${kind?'z-'+kind:''}" data-cue="${id}">
   ${button('listen',`${large?'<span class="z-face">'+face+'</span>':''}<span>${large?'<small>'+name+'</small>':''}${esc(label)}</span><span class="z-signal">${speaker}</span>`,'z-listen',`aria-expanded="false" aria-label="${name}・${esc(label)}"`)}
   <div class="z-caption" hidden></div></div>`
 }
 function banner(stage){
  const id=stage?'stage':'guide';
  return `<section class="z-banner">
   <span class="z-face">${face}</span><div class="z-who"><small>${name}</small><b>${stage?'発表会':'授業'}を一緒に進めましょう</b></div>
   ${ask(id,stage?'発表会の流れ':'先生向けの説明','tiny')}
   ${button(stage?'stage':'class',icon('play')+(stage?'発表会を始める':'授業を始める'),'btn dark z-launch')}
   </section>`
 }
 function silence(){
  if(player){
   player.onplay=player.onended=player.onerror=null;
   player.pause();player.removeAttribute('src');player.load();player=null
  }
  generation++
 }
 function stop(){
  silence();
  if(spot){
   const box=$('.z-caption',spot);
   box.hidden=true;box.replaceChildren();
   $('.z-listen',spot).setAttribute('aria-expanded','false');
   spot.classList.remove('z-speaking');spot=null
  }
 }
 function report(message){
  const target=$('[data-z-message]',lesson?room:spot||room);
  if(target)target.textContent=message
 }
 function play(id,onDone){
  silence();
  if(!Object.hasOwn(ZEN_LINES,id))return;
  const audio=player=deck,epoch=generation;
  if(lesson)caption(id);
  function failed(){
   if(player!==audio||generation!==epoch)return;
   silence();if(lesson)caption(line());
   report('音声を再生できません。字幕で続けるか、もう一度お試しください。');
   updateVoice()
  }
  audio.onended=()=>{
   if(player!==audio||generation!==epoch)return;
   silence();updateVoice();
   if(lesson)caption(line());
   onDone?.()
  };
  audio.onerror=failed;
  audio.onplay=()=>{if(player===audio&&generation===epoch)updateVoice()};
  audio.src='voice/'+id+'.mp3'+revision;
  audio.playbackRate=rate;
  report('');
  audio.play().catch(failed)
 }
 function updateVoice(){
  const panel=lesson?room:spot;
  if(!panel)return;
  const toggle=$('[data-zen="voice"]',panel);
  if(!toggle)return;
  const playing=player&&!player.paused;
  toggle.innerHTML=lesson?.muted?'声かけに戻る':playing?icon('pause',16)+'声を止める':icon('play',16)+'もう一度';
  panel.classList.toggle('z-speaking',!!playing)
 }
 function listen(box){
  if(spot===box){stop();return}
  stop();spot=box;
  const id=box.dataset.cue,caption=$('.z-caption',box);
  $('.z-listen',box).setAttribute('aria-expanded','true');
  caption.innerHTML=`<div class="z-transcript">${esc(ZEN_LINES[id])}</div>
    <div class="z-actions">${button('voice','声を止める')}${speed()}${button('close',icon('close',17),'z-dismiss','aria-label="案内を閉じる"')}</div>
    <span role="status" data-z-message></span>`;
  caption.hidden=false;
  play(id)
 }

 const stageNames=['メモを見返す','発表前チェック','発表とカード交換','カードを読む','振り返り'];
 const stageTasks=['だれの、どんな困りごと？','伝えたいことを一文で言えるかな？','発表 → カードを書く → 交代','仲間が見つけた、私たちの強みは？','次に試したいことを、自分の言葉で。'];
 const stageNotes=['メモを班で読み、進め方を確認します。','役割分担と制限時間を確認します。','6班なら各3分。発表、カード記入、交代が各1分の目安です。','カードを班で読み、講評を伝えます。','自分の言葉で振り返る時間を残しましょう。'];
 function open(stage){
  stop();
  if(!stage&&(!current?.e||current.end<today()))return route();
  const g=stage?grade:current.g;
  const rows=stage?stageTimes(g).map((n,j)=>({label:stageNames[j],n})):timing(g,current.i);
  const {e,v,i}=stage?{}:current;
  const notes=stage?stageNotes:[e.intro,e.model,e.task,e.review,e.end];
  lesson={g,stage,rows,notes,v,i,title:stage?'発表会':CATALOG[i][0],index:0,auto:true,
   muted:false,run:false,left:rows[0].n*60000,warned:false,finished:false};
  room.showModal();
  render();
  start()
 }
 function line(){
  const l=lesson;
  return l.finished?'finish':l.stage?'s'+l.index:'l'+(l.i+1)+l.index
 }
 function topic(){return 't'+(lesson.i+1)+lesson.g}
 function caption(id){
  if(!lesson)return;
  const {stage,finished,i,v}=lesson;
  if(!stage&&!finished){
   $('.z-scene h2',room).textContent=id===topic()?'今日つくるもの　'+CATALOG[i][3]:v[0]
  }
  $('.z-speech',room).textContent=ZEN_LINES[id]
 }
 function render(){
  const {rows,notes,index:j,g,title,v,stage,finished,muted,auto}=lesson;
  const step=rows[j],subtitle=finished?'今日の授業はここまで':stage?stageTasks[j]:v[0];
  const extras=stage||finished?'':j===1?example(v):j===2?`<div class="z-hint">${icon('bulb')}${esc(v[3])}</div>`:'';
  room.innerHTML=`<div class="z-board">
   <div class="z-top"><span>${GRADES[g]} ・ ${mins(g)}分</span><b id="zenTitle">${esc(title)}</b>
    ${button('exit',icon('close',19)+'終了','z-exit','aria-label="授業進行を終了する"')}</div>
   <nav class="z-tabs" aria-label="授業の場面">${rows.map(({label,n},k)=>button('step',`<small>${num(k)}　${n}分</small>${label}`,'',`data-step="${k}" ${j===k&&!finished?'aria-current="step"':''}`)).join('')}</nav>
   <div class="z-slide">
    <div class="z-scene"><span>${finished?'おつかれさま！':(j+1)+' / 5　'+step.label}</span>
     <h2>${esc(subtitle)}</h2>${extras}</div>
    <div class="z-talk"><div class="z-portrait">${face}</div><div>
     <b>${speaker} ${name}</b><div role="status" class="z-speech">${esc(ZEN_LINES[line()])}</div>
     <div class="z-actions">${button('voice',icon('play',16)+'もう一度')}${speed()}
     ${!stage&&!finished?button('topic',icon(muted?'file':'sound',16)+(muted?'お題を見る':'お題を聞く')):''}
     ${!stage&&!finished&&j===2?button('hint','迷ったときは？'):''}
     ${button('mute',muted?'字幕のみ':'音声あり','','aria-pressed="'+muted+'"')}</div>
     <span role="status" data-z-message></span></div></div>
   </div>
   ${finished?button('exit','ガイドに戻る','btn z-back'):`<div class="z-time">
     <div class="z-time-row"><div><small id="zState"></small><strong role="timer" id="zClock"></strong></div>
     <div class="z-buttons">${button('extend',icon('plus',16)+'1分')}${button('hold','一時停止','z-hold')}${button('next',(j===4?'まとめへ':'次へ')+icon('arrow',17),'z-forward')}</div></div>
     <progress id="zProgress" max="1" aria-label="この場面の経過"></progress>
     <div class="z-tools">${button('auto',auto?'時間で自動進行':'先生が手動で進行','z-auto','aria-pressed="'+auto+'"')}
     ${button('memo',icon('book',16)+'先生用メモ','','aria-expanded="false"')}${document.fullscreenEnabled?button('full',icon('full',16)+'全画面'):''}</div>
     <div class="z-notes" hidden>${esc(notes[j])}</div>
    </div>`}
   </div>`;
  room.scrollTop=0;
  if(!finished)tick();
  updateVoice()
 }
 function voice(){
  if(lesson.muted)return;
  if(!lesson.stage&&lesson.index===0&&!lesson.finished){
   play(topic(),()=>{if(lesson?.run&&!lesson.muted)play(line())})
  }else play(line())
 }
 function start(){
  const l=lesson;
  if(!l.finished){
   l.run=true;l.due=Date.now()+l.left;
   clearInterval(interval);
   interval=setInterval(tick,250);
   tick()
  }
  voice()
 }
 function move(j){
  const l=lesson;
  if(!l.stage&&current.end<today()){leave();route();return}
  silence();clearInterval(interval);l.run=false;
  l.finished=j===5;
  l.index=Math.min(j,4);
  l.left=l.rows[l.index].n*60000;
  l.warned=false;
  render();start()
 }
 function tick(){
  const l=lesson;
  if(!l||l.finished)return;
  if(l.run)l.left=Math.max(0,l.due-Date.now());
  if(!l.left&&l.run){
   if(l.auto)return move(l.index+1);
   l.run=false;clearInterval(interval);silence();updateVoice();caption(line())
  }
  const seconds=Math.ceil(l.left/1000);
  if(l.run&&seconds>50&&seconds<=60&&!l.warned&&!player){
   l.warned=true;
   if(!l.muted)play('warn');
  }
  const digits=mmss(seconds);
  if($('#zClock').textContent!==digits)$('#zClock').textContent=digits;
  $('#zState').textContent=!l.left?'時間です':!l.run?'一時停止中':seconds<=60?'あと1分以内':'この場面の残り';
  $('#zClock').classList.toggle('z-soon',seconds<=60);
  $('#zProgress').value=Math.max(0,1-l.left/(l.rows[l.index].n*60000));
  const hold=$('.z-hold',room);
  const label=l.run?'一時停止':'再開';
  if(hold.textContent!==label)hold.innerHTML=icon(l.run?'pause':'play',17)+label;
  hold.disabled=!l.left
 }
 function hold(){
  const l=lesson;
  if(l.run){
   l.left=Math.max(0,l.due-Date.now());l.run=false;
   clearInterval(interval);
   player?.pause()
  }else if(l.left){
   l.due=Date.now()+l.left;l.run=true;interval=setInterval(tick,250);
   if(player?.paused&&!l.muted)player.play().catch(()=>report('「もう一度」で声を再生できます。'))
  }
  tick();updateVoice()
 }
 function leave(){
  clearInterval(interval);stop();lesson=null;
  if(room.open)room.close();
  room.classList.remove('z-speaking');
  if(ownScreen&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  ownScreen=false;
  room.replaceChildren()
 }
 document.addEventListener('click',ev=>{
  const target=ev.target.closest('[data-zen]');
  if(!target)return;
  const act=target.dataset.zen;
  if(act==='listen')return listen(target.closest('.z-ask'));
  if(act==='class'||act==='stage')return open(act==='stage');
  if(act==='close'){const origin=$('.z-listen',spot);stop();origin.focus({preventScroll:true});return}
  if(act==='speed'){
   rate=rate===1 ? .85 : rate===.85 ? 1.15 : 1;
   if(player)player.playbackRate=rate;
   target.textContent=rate+'倍';return
  }
  // Caption-only mode also applies to explicit topic and hint requests.
  if(lesson?.muted&&['topic','hint','voice'].includes(act)){
   caption(act==='topic'?topic():act==='hint'?(lesson.i===0||lesson.i===5?'share':'reason'):line());
   return
  }
  if(act==='voice'){
   if(player&&!player.paused){silence();updateVoice();if(lesson)caption(line())}
   else play(lesson?line():spot.dataset.cue);
   return
  }
  if(!lesson)return;
  const l=lesson;
  switch(act){
   case 'exit':leave();break;
   case 'next':move(l.index+1);break;
   case 'step':move(Number(target.dataset.step));break;
   case 'hold':hold();break;
   case 'extend':l.left+=60000;if(l.run)l.due+=60000;tick();break;
   case 'auto':l.auto=!l.auto;target.setAttribute('aria-pressed',String(l.auto));target.textContent=l.auto?'時間で自動進行':'先生が手動で進行';break;
   case 'mute':
    l.muted=!l.muted;
    target.textContent=l.muted?'字幕のみ':'音声あり';target.setAttribute('aria-pressed',String(l.muted));
    if(l.muted){silence();updateVoice();caption(line())}else play(line());
    const topicButton=$('[data-zen="topic"]',room);
    if(topicButton)topicButton.innerHTML=icon(l.muted?'file':'sound',16)+(l.muted?'お題を見る':'お題を聞く');
    break;
   case 'topic':play(topic());break;
   case 'hint':play(l.i===0||l.i===5?'share':'reason');break;
   case 'memo':{const el=$('.z-notes',room);el.hidden=!el.hidden;target.setAttribute('aria-expanded',String(!el.hidden));if(!el.hidden)el.scrollIntoView({block:'nearest'});break}
   case 'full':ownScreen=!document.fullscreenElement;(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>report('この端末では全画面に切り替えられません。'));break
  }
 });
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden)return;
  if(lesson?.run)hold();else if(!lesson)stop();else {silence();updateVoice()}
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&spot)stop()});
 room.addEventListener('cancel',e=>{e.preventDefault();leave()});
 window.addEventListener('pagehide',leave);
 return {ask,banner,leave,stop}
})();
