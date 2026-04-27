const App = {
  role: null,
  route: 'student-home',
  schoolName: '未来市立 Edutex Camp 実証校',
  className: '2年A組 / 探究STEAMコース',
  selectedIf: null,
  selectedThen: null,
  selectedTravel: null,
  options: new Set(),
  travelAdded: false,
  filter: 'すべて'
};

const yen = value => `${Math.round(value).toLocaleString('ja-JP')}円`;

const images = {
  city: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
  station: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=900&q=80',
  farm: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  energy: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
  disaster: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  healthcare: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
  tourism: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=900&q=80',
  factory: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80',
  classroom: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80'
};

const quests = [
  { id: 'q1', title: '駅の混雑を見える化せよ', category: '交通・まちづくり', levels: ['情報Ⅰ', '探究'], skills: ['データ活用', 'AIカメラ', '発表'], partner: '鉄道・通信企業', image: images.station, summary: 'AIカメラやサイネージで、乗客が混雑を避けられる仕組みを設計します。' },
  { id: 'q2', title: 'スマート農業で食を守れ', category: '環境・農業', levels: ['STEAM', '情報Ⅱ'], skills: ['センサー', '気象API', '自動制御'], partner: '農業・メーカー', image: images.farm, summary: '猛暑、豪雨、鳥獣被害を検知し、農作物を守るif-then設計に挑戦します。' },
  { id: 'q3', title: '災害時の避難を支援せよ', category: '防災・安全', levels: ['情報Ⅰ', '探究'], skills: ['通知', '位置情報', '地域連携'], partner: '自治体・防災企業', image: images.disaster, summary: '雨量や避難所混雑をもとに、地域の安心行動を促す仕組みを考えます。' },
  { id: 'q4', title: '学校のCO2を減らせ', category: '環境・エネルギー', levels: ['STEAM', '情報Ⅰ'], skills: ['CO2センサー', 'データ分析', '省エネ'], partner: 'エネルギー企業', image: images.energy, summary: '教室のCO2・電力・温湿度を見える化し、快適で省エネな学校を実現します。' },
  { id: 'q5', title: '地域観光をアップデートせよ', category: '観光・地域', levels: ['探究', '情報Ⅱ'], skills: ['生成AI', 'マーケティング', '発信'], partner: '旅行・地域企業', image: images.tourism, summary: '地域資源を再発見し、探究型修学旅行と連動した観光企画を作ります。' },
  { id: 'q6', title: '高齢者の見守りを設計せよ', category: 'ヘルスケア', levels: ['STEAM', '探究'], skills: ['ロボット', '通知', '倫理'], partner: '介護・ロボット企業', image: images.healthcare, summary: 'ロボットやセンサーを活用し、非医療の見守りと声かけを設計します。' },
  { id: 'q7', title: '工場のミスを減らせ', category: '製造・現場DX', levels: ['情報Ⅱ', 'STEAM'], skills: ['画像認識', '音声支援', 'RAG'], partner: '製造・通信企業', image: images.factory, summary: '作業現場でのミスや手戻りを減らす、目と耳の支援システムを設計します。' },
  { id: 'q8', title: '誰も取り残さない教室を作れ', category: '教育・包摂', levels: ['探究', '情報Ⅰ'], skills: ['アクセシビリティ', 'AI支援', '協働'], partner: '教育・福祉企業', image: images.classroom, summary: '多様な学び方に合わせたサポートと、助け合いの仕組みを考えます。' }
];

const modules = [
  { type: 'if', title: 'CO2センサー', desc: '教室のCO2濃度・温湿度を検知', icon: '🌬️' },
  { type: 'if', title: 'AIカメラ', desc: '混雑・人流・安全状態を画像から推定', icon: '📷' },
  { type: 'if', title: '気象API', desc: '雨量、気温、警報情報を取得', icon: '🌦️' },
  { type: 'if', title: '位置情報', desc: '現在地や移動経路を条件にする', icon: '📍' },
  { type: 'if', title: '騒音センサー', desc: '音量変化や異常音を検知', icon: '🔊' },
  { type: 'if', title: 'アンケート入力', desc: '生徒や地域住民の回答を条件化', icon: '📝' },
  { type: 'then', title: 'スマホ通知', desc: '必要な人へ即時にアラートを送る', icon: '🔔' },
  { type: 'then', title: 'デジタルサイネージ表示', desc: '混雑・避難・案内情報を大画面に表示', icon: '🖥️' },
  { type: 'then', title: '音声合成アナウンス', desc: '視覚に頼らず声で行動を促す', icon: '🗣️' },
  { type: 'then', title: 'ロボット声かけ', desc: 'Kebbi等の対話ロボットが案内', icon: '🤖' },
  { type: 'then', title: 'クラウド保存', desc: 'データを記録し、後で分析できる', icon: '☁️' },
  { type: 'then', title: '先生ダッシュボード', desc: '状況を先生画面に可視化', icon: '📊' }
];

const students = [
  ['山田 太郎', '2年A組', 85, 80, 'A', '今日'],
  ['鈴木 花子', '2年A組', 72, 68, 'B', '昨日'],
  ['佐藤 健', '2年A組', 90, 85, 'A', '今日'],
  ['田中 美咲', '2年B組', 65, 60, 'C', '2日前'],
  ['高橋 悠真', '1年A組', 78, 75, 'B', '今日'],
  ['伊藤 未来', '3年A組', 94, 92, 'A', '昨日'],
  ['小林 結衣', '1年B組', 58, 62, 'C', '3日前'],
  ['中村 蓮', '2年B組', 81, 76, 'B', '今日']
];

const options = [
  { id: 'lecturer', title: '講師派遣サービス', price: 80000, unit: '1回', desc: 'オンラインまたは対面。導入研修、発表会講評、企業共創ワークショップに対応。' },
  { id: 'ex', title: 'ifLink EX 教材購入', price: 150000, unit: '年間', desc: '学校内で使える教材セット、ワークシート、導入ガイドの想定価格。' },
  { id: 'cards', title: 'if-thenカード / モジュール追加購入', price: 30000, unit: '1パック', desc: '企業・地域テーマ別のカード拡張。情報Ⅰ/ⅡやSTEAM授業に展開。' },
  { id: 'travel', title: '探究型修学旅行 企画連携', price: 300000, unit: '1企画', desc: '旅マエ・旅ナカ・旅アトの探究設計、企業訪問、成果発表の連携。' }
];

const travelPlans = [
  { id: 'tokyo', title: '東京・企業共創ツアー', area: '東京', price: 300000, image: images.city, desc: '大企業・スタートアップ・大学連携を組み合わせた都市型探究。' },
  { id: 'local', title: '地域課題フィールドワーク', area: '地域', price: 240000, image: images.tourism, desc: '商店街、観光、農業、防災など地域の現場で課題発見。' },
  { id: 'maker', title: 'メーカー・IoT実装ラボ', area: '工場/研究所', price: 360000, image: images.factory, desc: '現場DX、センサー、ロボット、品質改善を学ぶSTEAM型。' },
  { id: 'green', title: '環境・エネルギークエスト', area: '自然/発電', price: 280000, image: images.energy, desc: '再エネ、防災、気象、食の持続可能性を横断的に学ぶ。' }
];

const nav = {
  student: [
    ['student-home', 'ホーム'], ['student-quests', 'クエスト一覧'], ['student-builder', 'if-then解決'], ['student-demo', '体験デモ']
  ],
  teacher: [
    ['teacher-home', 'ホーム'], ['teacher-dashboard', '受講管理'], ['teacher-options', '見積・オプション'], ['teacher-content', '継続コンテンツ管理']
  ]
};

const titleMap = {
  'student-home': '生徒ホーム', 'student-quests': 'クエスト一覧', 'student-builder': 'if-then解決ビルダー', 'student-demo': '生徒体験デモ',
  'teacher-home': '先生ホーム', 'teacher-dashboard': '受講管理ダッシュボード', 'teacher-options': '見積・オプション選択', 'teacher-content': '継続コンテンツ管理'
};

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-login]').forEach(btn => btn.addEventListener('click', () => login(btn.dataset.login)));
  document.getElementById('logoutBtn').addEventListener('click', logout);
  document.getElementById('demoTourBtn').addEventListener('click', () => {
    route(App.role === 'student' ? 'student-demo' : 'teacher-options');
    toast('プロモーション用の体験導線に切り替えました。');
  });
  document.getElementById('newQuestBtn').addEventListener('click', () => {
    route(App.role === 'student' ? 'student-quests' : 'teacher-content');
    toast('今月の新着コンテンツを表示しました。');
  });
});

function login(role) {
  App.role = role;
  App.schoolName = document.getElementById('schoolName').value || App.schoolName;
  App.className = document.getElementById('className').value || App.className;
  App.route = role === 'student' ? 'student-home' : 'teacher-home';
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');
  renderShell();
  route(App.route);
}

function logout() {
  document.getElementById('appShell').classList.add('hidden');
  document.getElementById('loginScreen').classList.remove('hidden');
}

function renderShell() {
  const sideNav = document.getElementById('sideNav');
  sideNav.innerHTML = nav[App.role].map(([id, label]) => `<button class="nav-btn" data-route="${id}">${label}</button>`).join('');
  sideNav.querySelectorAll('[data-route]').forEach(btn => btn.addEventListener('click', () => route(btn.dataset.route)));
  document.getElementById('roleLabel').textContent = App.role === 'student' ? 'Student Login' : 'Teacher Login';
  document.getElementById('schoolLabel').textContent = `${App.schoolName}｜${App.className}`;
}

function route(id) {
  App.route = id;
  document.getElementById('pageTitle').textContent = titleMap[id] || 'Dashboard';
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.route === id));
  const area = document.getElementById('contentArea');
  area.innerHTML = '';
  const template = document.getElementById(`${templateName(id)}Template`);
  if (template) area.appendChild(template.content.cloneNode(true));
  bindRoute(id);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function templateName(id) {
  return id.split('-').map((part, i) => i === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1)).join('');
}

function bindRoute(id) {
  document.querySelectorAll('[data-route]').forEach(btn => btn.addEventListener('click', () => route(btn.dataset.route)));
  if (id === 'student-home') renderRecommendedQuests();
  if (id === 'student-quests') renderQuestLibrary();
  if (id === 'student-builder') renderBuilder();
  if (id === 'student-demo') bindDemo();
  if (id === 'teacher-home') renderMiniSkillBars();
  if (id === 'teacher-dashboard') renderTeacherDashboard();
  if (id === 'teacher-options') renderTeacherOptions();
  if (id === 'teacher-content') renderTeacherContent();
}

function renderRecommendedQuests() {
  const target = document.getElementById('recommendedQuests');
  target.innerHTML = quests.slice(0, 4).map(questCard).join('');
  target.querySelectorAll('[data-open-quest]').forEach(btn => btn.addEventListener('click', () => {
    route('student-builder');
    setTimeout(() => {
      const select = document.getElementById('builderQuestSelect');
      if (select) select.value = btn.dataset.openQuest;
    }, 0);
  }));
}

function renderQuestLibrary() {
  const filters = ['すべて', ...new Set(quests.map(q => q.category)), '情報Ⅰ', '情報Ⅱ', 'STEAM', '探究'];
  const filterWrap = document.getElementById('questFilters');
  filterWrap.innerHTML = filters.map(f => `<button class="${App.filter === f ? 'active' : ''}" data-filter="${f}">${f}</button>`).join('');
  filterWrap.querySelectorAll('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
    App.filter = btn.dataset.filter;
    renderQuestLibrary();
  }));
  const input = document.getElementById('questSearch');
  input.addEventListener('input', () => drawQuestGrid());
  drawQuestGrid();
}

function drawQuestGrid() {
  const query = (document.getElementById('questSearch')?.value || '').trim().toLowerCase();
  const filtered = quests.filter(q => {
    const filterHit = App.filter === 'すべて' || q.category === App.filter || q.levels.includes(App.filter);
    const text = `${q.title} ${q.category} ${q.skills.join(' ')} ${q.partner} ${q.summary}`.toLowerCase();
    return filterHit && (!query || text.includes(query));
  });
  const grid = document.getElementById('questGrid');
  grid.innerHTML = filtered.map(questCard).join('') || '<p>該当するクエストがありません。</p>';
  grid.querySelectorAll('[data-open-quest]').forEach(btn => btn.addEventListener('click', () => {
    route('student-builder');
    setTimeout(() => {
      const select = document.getElementById('builderQuestSelect');
      if (select) select.value = btn.dataset.openQuest;
    }, 0);
  }));
}

function questCard(q) {
  return `<article class="quest-card">
    <img src="${q.image}" alt="${q.title}のイメージ" />
    <div class="quest-body">
      <div class="tag">${q.category}</div>
      <h3>${q.title}</h3>
      <p>${q.summary}</p>
      <div class="meta-row">${q.levels.map(x => `<span>${x}</span>`).join('')}${q.skills.slice(0,2).map(x => `<span>${x}</span>`).join('')}</div>
      <p class="micro-note">共創候補：${q.partner}</p>
      <button class="primary-btn small" data-open-quest="${q.id}">このクエストに挑戦</button>
    </div>
  </article>`;
}

function renderBuilder() {
  const select = document.getElementById('builderQuestSelect');
  select.innerHTML = quests.map(q => `<option value="${q.id}">${q.title}</option>`).join('');
  renderModuleCards();
  addChat('bot', 'こんにちは。課題を選んだら、IFとTHENを組み合わせて解決アイデアを作りましょう。発表構成も手伝えます。');

  document.querySelectorAll('[data-build-mode]').forEach(btn => btn.addEventListener('click', () => switchBuildMode(btn.dataset.buildMode)));
  document.getElementById('resetBuilderBtn').addEventListener('click', () => {
    App.selectedIf = null; App.selectedThen = null;
    document.getElementById('ideaTitle').value = '新しい社会課題解決アイデア';
    document.getElementById('ideaMemo').value = '';
    renderModuleCards(); updateCanvas(); toast('ビルダーをリセットしました。');
  });
  document.getElementById('saveIdeaBtn').addEventListener('click', () => {
    const title = document.getElementById('ideaTitle').value || '無題のアイデア';
    toast(`「${title}」を提出デモに保存しました。先生ダッシュボードに反映される想定です。`);
  });
  document.getElementById('aiSupportBtn').addEventListener('click', () => aiHint());
  document.getElementById('sendChatBtn').addEventListener('click', sendChat);
  document.getElementById('chatInput').addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(); });
}

function switchBuildMode(mode) {
  document.querySelectorAll('[data-build-mode]').forEach(btn => btn.classList.toggle('active', btn.dataset.buildMode === mode));
  document.getElementById('cardBuilder').classList.toggle('active', mode === 'card');
  document.getElementById('freeBuilder').classList.toggle('active', mode === 'free');
}

function renderModuleCards() {
  ['if', 'then'].forEach(type => {
    const wrap = document.getElementById(type === 'if' ? 'ifCards' : 'thenCards');
    wrap.innerHTML = modules.filter(m => m.type === type).map((m, idx) => `<button class="module-card ${selectedModule(type)?.title === m.title ? 'active' : ''}" data-module-type="${type}" data-module-index="${idx}">
      <strong>${m.icon} ${m.title}</strong><small>${m.desc}</small>
    </button>`).join('');
    wrap.querySelectorAll('[data-module-type]').forEach(btn => btn.addEventListener('click', () => {
      const list = modules.filter(m => m.type === btn.dataset.moduleType);
      if (btn.dataset.moduleType === 'if') App.selectedIf = list[Number(btn.dataset.moduleIndex)];
      if (btn.dataset.moduleType === 'then') App.selectedThen = list[Number(btn.dataset.moduleIndex)];
      renderModuleCards(); updateCanvas();
    }));
  });
  updateCanvas();
}
function selectedModule(type) { return type === 'if' ? App.selectedIf : App.selectedThen; }
function updateCanvas() {
  const ifNode = document.getElementById('selectedIf');
  const thenNode = document.getElementById('selectedThen');
  if (ifNode) ifNode.textContent = App.selectedIf ? `${App.selectedIf.icon} ${App.selectedIf.title}` : '未選択';
  if (thenNode) thenNode.textContent = App.selectedThen ? `${App.selectedThen.icon} ${App.selectedThen.title}` : '未選択';
}
function addChat(type, text) {
  const log = document.getElementById('chatLog');
  if (!log) return;
  const div = document.createElement('div');
  div.className = `chat-bubble ${type}`;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}
function sendChat() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  addChat('user', text);
  input.value = '';
  setTimeout(() => addChat('bot', makeBotReply(text)), 250);
}
function makeBotReply(text) {
  if (text.includes('発表') || text.includes('プレゼン')) return '発表は「課題→対象者→IF条件→THENアクション→期待効果→次の検証」の6枚構成にすると伝わりやすいです。';
  if (text.includes('情報') || text.includes('データ')) return '情報Ⅰではデータの収集・可視化、情報Ⅱではモデル化・シミュレーションまで入れると評価しやすくなります。';
  if (text.includes('企業')) return '企業共創では、企業の持つ機器・サービスを「使う理由」と「社会課題への効果」に分けて説明しましょう。';
  return '良い視点です。誰の困りごとか、何が起きたら検知するか、どう行動を変えるかをif-thenで一文にしてみましょう。';
}
function aiHint() {
  const quest = quests.find(q => q.id === document.getElementById('builderQuestSelect').value);
  addChat('bot', `ヒント：${quest.title}では「利用者の行動が変わる瞬間」を設計しましょう。IFは検知条件、THENは通知・表示・声かけ・記録のどれかにすると実装しやすいです。`);
}

function bindDemo() {
  // Buttons are route-bound globally.
}

function renderMiniSkillBars() {
  const target = document.getElementById('miniSkillBars');
  target.innerHTML = skillRows([
    ['1年A組 進捗率', 68], ['1年B組 進捗率', 61], ['2年A組 進捗率', 82], ['2年B組 進捗率', 74]
  ]);
}
function renderTeacherDashboard() {
  document.getElementById('teacherSkillBars').innerHTML = skillRows([
    ['探究力', 82], ['STEAM実装力', 74], ['情報Ⅰ', 79], ['情報Ⅱ', 66], ['協働力', 88], ['発表力', 71]
  ]);
  renderRadar(); renderStudentTable(students);
  document.getElementById('studentSearch').addEventListener('input', e => {
    const q = e.target.value.trim();
    renderStudentTable(students.filter(s => s[0].includes(q)));
  });
  document.getElementById('downloadReportBtn').addEventListener('click', downloadCSV);
}
function skillRows(rows) {
  return rows.map(([label, value]) => `<div class="skill-row"><div class="skill-top"><span>${label}</span><span>${value}%</span></div><div class="bar-track"><div class="bar-fill" style="width:${value}%"></div></div></div>`).join('');
}
function renderRadar() {
  const values = [82,74,79,66,88,71];
  const labels = ['探究','STEAM','情報Ⅰ','情報Ⅱ','協働','発表'];
  const points = values.map((v, i) => {
    const angle = -Math.PI/2 + (Math.PI*2*i/values.length);
    const r = 120 * v / 100;
    return [170 + Math.cos(angle)*r, 170 + Math.sin(angle)*r];
  }).map(p => p.join(',')).join(' ');
  const axes = labels.map((label, i) => {
    const angle = -Math.PI/2 + (Math.PI*2*i/labels.length);
    const x = 170 + Math.cos(angle)*145;
    const y = 170 + Math.sin(angle)*145;
    const tx = 170 + Math.cos(angle)*160;
    const ty = 170 + Math.sin(angle)*160;
    return `<line x1="170" y1="170" x2="${x}" y2="${y}" stroke="rgba(12,27,52,.14)"/><text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="middle" font-size="12" font-weight="800" fill="#0b1f4d">${label}</text>`;
  }).join('');
  document.getElementById('radarChart').innerHTML = `<svg viewBox="0 0 340 340" role="img" aria-label="習得領域バランス">
    <polygon points="170,50 274,110 274,230 170,290 66,230 66,110" fill="none" stroke="rgba(16,104,255,.14)"/>
    <polygon points="170,90 239,130 239,210 170,250 101,210 101,130" fill="none" stroke="rgba(16,104,255,.10)"/>
    ${axes}<polygon points="${points}" fill="rgba(16,104,255,.22)" stroke="#1068ff" stroke-width="3"/>
    <circle cx="170" cy="170" r="4" fill="#1068ff"/>
  </svg>`;
}
function renderStudentTable(rows) {
  const table = document.getElementById('studentTable');
  table.innerHTML = `<thead><tr><th>生徒名</th><th>クラス</th><th>進捗</th><th>理解度</th><th>評価</th><th>最終ログイン</th></tr></thead><tbody>${rows.map(s => `<tr>
    <td><strong>${s[0]}</strong></td><td>${s[1]}</td><td>${s[2]}%</td><td>${s[3]}%</td><td><span class="status-pill status-${s[4].toLowerCase()}">${s[4]}</span></td><td>${s[5]}</td>
  </tr>`).join('')}</tbody>`;
}
function downloadCSV() {
  const header = ['生徒名','クラス','進捗','理解度','評価','最終ログイン'];
  const csv = [header, ...students].map(row => row.join(',')).join('\n');
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'edutex-camp-learning-report.csv'; a.click();
  URL.revokeObjectURL(url);
  toast('CSVレポートを出力しました。');
}

function renderTeacherOptions() {
  const optionList = document.getElementById('optionList');
  optionList.innerHTML = options.map(opt => `<label class="option-item">
    <input type="checkbox" value="${opt.id}" ${App.options.has(opt.id) ? 'checked' : ''}/>
    <span><strong>${opt.title}</strong><small>${opt.desc}</small></span>
    <strong>${yen(opt.price)}</strong>
  </label>`).join('');
  optionList.querySelectorAll('input').forEach(input => input.addEventListener('change', e => {
    if (e.target.checked) App.options.add(e.target.value); else App.options.delete(e.target.value);
    calculatePrice();
  }));
  document.getElementById('studentCount').addEventListener('input', calculatePrice);
  document.getElementById('monthCount').addEventListener('input', calculatePrice);
  renderTravelPlans(); calculatePrice();
  document.getElementById('addTravelBtn').addEventListener('click', () => {
    if (!App.selectedTravel) { toast('探究型修学旅行プランを選択してください。'); return; }
    App.travelAdded = true; App.options.add('travel');
    renderTeacherOptions(); toast('探究型修学旅行を見積に追加しました。');
  });
}
function calculatePrice() {
  const count = Math.max(Number(document.getElementById('studentCount')?.value || 0), 40);
  const months = Math.max(Number(document.getElementById('monthCount')?.value || 0), 1);
  const base = count * 300 * months;
  const selected = options.filter(o => App.options.has(o.id));
  const optTotal = selected.reduce((sum, o) => sum + o.price, 0);
  const total = base + optTotal;
  const target = document.getElementById('priceBreakdown');
  if (!target) return;
  target.innerHTML = `
    <div class="price-line"><span>基本利用料：${count}名 × 300円 × ${months}か月</span><strong>${yen(base)}</strong></div>
    ${selected.map(o => `<div class="price-line"><span>${o.title}</span><strong>${yen(o.price)}</strong></div>`).join('') || '<div class="price-line"><span>オプション未選択</span><strong>0円</strong></div>'}
    <div class="price-line total"><span>概算合計</span><strong>${yen(total)}</strong></div>
    <div class="price-line"><span>月額換算</span><strong>${yen(total / months)}</strong></div>`;
}
function renderTravelPlans() {
  const grid = document.getElementById('travelPlans');
  grid.innerHTML = travelPlans.map(plan => `<button class="travel-card ${App.selectedTravel === plan.id ? 'active' : ''}" data-travel="${plan.id}">
    <img src="${plan.image}" alt="${plan.title}" />
    <strong>${plan.title}</strong>
    <p>${plan.desc}</p>
    <span class="tag">${plan.area}</span>
  </button>`).join('');
  grid.querySelectorAll('[data-travel]').forEach(btn => btn.addEventListener('click', () => {
    App.selectedTravel = btn.dataset.travel;
    renderTravelPlans();
  }));
}

function renderTeacherContent() {
  document.getElementById('publishMonthBtn').addEventListener('click', () => toast('今月の追加コンテンツを公開しました。生徒画面の新着に反映される想定です。'));
  const roadmap = [
    { title: '環境・防災クエスト', image: images.disaster, text: '気象データ、防災通知、地域避難を横断。' },
    { title: '情報Ⅱ データ分析演習', image: images.energy, text: 'センサー値の可視化、相関、シミュレーション。' },
    { title: '企業共創カードパック', image: images.factory, text: '企業の機器・サービスをモジュール化。' },
    { title: '探究型修学旅行テンプレ', image: images.tourism, text: '旅マエ・旅ナカ・旅アトで成果物を作成。' }
  ];
  document.getElementById('contentRoadmap').innerHTML = roadmap.map(c => `<article class="content-card"><img src="${c.image}" alt="${c.title}"/><div class="content-body"><h3>${c.title}</h3><p>${c.text}</p><span class="tag">Coming soon</span></div></article>`).join('');
}

function toast(message) {
  const t = document.getElementById('toast');
  t.textContent = message;
  t.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}
