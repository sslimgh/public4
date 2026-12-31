/**
 * 수학 대륙 RPG - 온라인 순위표 서버 (구글 앱스 스크립트)
 * 2.0: 길드 · 반 전체 레이드 · 자동 로그인 · 기록 저장 · 선생님 화면
 * 2.1: 4단원 소수의 덧셈과 뺄셈(점콕 왕국) · 선생님이 연 스테이지만 열기
 * 2.2: 무한의 탑 순위표 · 레벨 순위표
 * 5.3-3: 순위표가 최근 기록 600개만 읽어서 누적 점수가 줄어들던 문제 고침(모든 기록을 읽어요)
 * 5.3-2(서버): 학생별 자동 로그인 주소를 GitHub 앱 주소 + QR로 (학교 계정 기기에서 Apps Script 주소가 막히는 문제)
 * 5.3-2: 단원평가 제출 확인 창이 시험 화면 뒤에 가려지던 문제 고침, 빼먹은 문제 안내, 처음 제출 때 한 번만 「잠깐! 다시 살펴보세요」
 * 5.3: 📋 단원평가(4단원 20문제, 문제·보기 섞기, 시간 제한, 자동 제출, 점수 공개, 결과·오답노트 인쇄)
 * 5.2: 배경음악 두 곡 번갈아 반복(학생 켜기·끄기·음량, 선생님 반 전체 켜기·끄기, 음악 파일 주소)
 * 5.1: 맵이 느려지던 문제 고침(가려진 배경 별 끄기, 빛 방울 줄이기, 맵 그림 해상도 알맞게)
 * 5.0: 영토 전쟁을 한반도 지도로(북한·제주·울릉도·독도), 특별한 땅 칭호(해남의 수학왕 등), 주간 1~3등 보상, 선생님 설정 · 전투 이름에 번호 빼기
 * 4.9: 펫이 보이게 용사 위치 조정, 전사 공격을 준비-돌진-베기-복귀로 묵직하게, 직업마다 다른 공격 모습과 효과음
 * 4.8: 전투 화면 카메라 뒤로(16:9·배경 선명·확대 없음), 캐릭터 크기 맞춤, 두꺼운 체력 게이지, 글씨가 효과·게이지에 가려지지 않게, 타격 효과 강화
 * 4.7: 시작 화면을 스크롤 없이 한 화면에, 직업 그림 새 캐릭터로, 전투 화면이 문제 풀 때 가려지지 않게(휴대폰 고정·갤럭시북 나란히)
 * 4.6: 떠돌이 상인을 여행자 그림으로 바꿔 공부 도우미와 구분
 * 4.5: 화면 틀을 손그림에 맞게(보라 밤하늘·굵은 테두리), 그림 고해상도, 남은 이모지 정리, 스테이지 카드에 보스 그림
 * 4.4: 글씨체 주아로 통일, 미스터리 장비·차원 아이콘·무지개 슬라임 손그림, 색 바꾼 몬스터 더 선명하게
 * 4.3: 슬라임·버섯·꽃·나무거인·골렘·수정골렘·유령·박쥐·마왕 3명·마을 아저씨·상인·전사·마법사·요정·유령 왕·장비 아이콘 16개를 손그림으로 통일, 시작 화면 글씨체 주아, 펫도 같은 그림 사용
 * 4.2: 미리캔버스·캔바 손그림으로 아이템·몬스터·궁수·맵 물건·전투 효과·시작 화면·무한의 탑 배경·용암 바닥 바꿈
 * 4.1: 점수(레벨·탑·스테이지)가 줄어든 저장은 받지 않고 되돌림, 기기에 남은 앞선 기록 되살리기, 사본에서 알아서 돌려놓기, 오래된 창·기기의 기록이 새 기록을 덮지 못하게 저장 번호로 막음, 하루 한 번 자동 백업, 선생님 「기록 되돌리기」(백업·버전 기록 사본)
 * 4.0: 「새싹」 모둠이 만든 전투 배경 7장, 맵 바닥(잔디·흙길·물·모래·돌바닥), 나무 그림
 * 3.9: 선생님이 학생 골드·레벨·무한의 탑 층을 고치는 「기록 고치기」
 * 3.8: 4학년 2반 학생들이 캔바로 만든 캐릭터 그림 넣기
 * 3.7: 반 전체가 동시에 해도 저장이 밀리지 않게(잠금 줄이기, 설정 읽기 아끼기), 저장 실패 시 쉬었다 다시, 저장 상태 표시, 손님 모드 확인
 * 3.6: 평가 결과가 끊겨도 다시 보내서 징표가 꼭 들어오게, 내 평가 기록, 선생님 만점 처리·자동 새로고침
 * 3.5: 기록 저장 안정화(큰 기록이 깨지지 않게, 기기 시계가 달라도, 돌아온 선물 영수증), 다른 반 초기화가 우리 반에 번지던 문제 고침
 * 3.4: 재료 소모 오류 고침(남는 것+가방 같은 장비를 함께 넣을 때)
 * 3.3: 강화할 장비의 등급·강화 수치가 높을수록 재료 효과가 줄어듦(선생님이 조절)
 * 3.2: 재료 여러 개 · 선생님이 강화·재료·비용·시련·뽑기·알 확률을 모두 조절
 * 3.1: 가방의 아무 장비나 강화 재료로 쓰기
 * 3.0: 무기·장비 강화를 골라서(같은 방식) · 재료로 성공률 올리기 · 선생님 강화 설정
 * 2.9: 오른쪽 위에 버전·업데이트 날짜 표시
 * 2.8: 선생님이 골드·펫·레벨·무기 강화 선물 · 무기 차원 특수 능력 · 마왕성 난이도
 * 2.7: 받은 선물이 사라지지 않게(받은 기록으로 다시 채움) · 앱 버전 확인
 * 2.6: 선생님 선물 보내기(횟수 제한 없음)
 * 2.5: 친구에게 선물 주기(받기·거절, 하루 제한, 선생님 기록)
 * 2.4: 무기 차원(50강마다 돌파) · 학생 비밀번호
 * 2.3: 학생 상세 기록(왕국별 정답률·접속 시간·출석) · 영토전쟁 첫 땅 규칙 고침
 * 이 파일은 그대로 붙여 넣기만 하면 됩니다. 고칠 곳은 없어요.
 */
const SHEET = '점수기록';

/* ===== 여러 반 =====
 * 「반 목록」 탭 첫 줄의 반은 원래 쓰던 시트를 그대로 쓰고,
 * 둘째 줄부터의 반은 「진도표 [4학년 1반]」처럼 반 이름이 붙은 탭을 따로 써요. */
var CLS = '';
function C(cls, fn, args) {
  const M = { vacMine: vacMine, vacSum: vacSum, vacCfg: vacCfg, adminVac: adminVac, adminVacSet: adminVacSet, invCfg: invCfg, adminInvSet: adminInvSet, invLoad: invLoad, invSave: invSave, invRank: invRank, invAdm: invAdm, submitScore: submitScore, getBoard: getBoard, getAppUrl: getAppUrl, saveProgress: saveProgress, loadState: loadState, getRoster: getRoster, getConfig: getConfig,
    getGuilds: getGuilds, guildCreate: guildCreate, guildJoin: guildJoin, guildLeave: guildLeave, guildCheer: guildCheer, adminData: adminData, adminSet: adminSet,
    adminGuildSet: adminGuildSet, adminDelete: adminDelete, adminResetAll: adminResetAll, getLand: getLand, landClaim: landClaim, adminLandReset: adminLandReset,
    adminEdit: adminEdit, adminEdits: adminEdits, loadState2: loadState2, adminBackups: adminBackups, adminRestore: adminRestore, adminImportList: adminImportList, adminImportGo: adminImportGo, adminImportAuto: adminImportAuto, adminEditCancel: adminEditCancel, edDone: edDone,
    examStart: examStart, examEnd: examEnd, examMine: examMine, adminExam: adminExam, adminExamReset: adminExamReset, utMine: utMine, utBegin: utBegin, utEdit: utEdit, utSave: utSave, utCheck: utCheck, adminUt: adminUt, adminUtSet: adminUtSet, adminUtReopen: adminUtReopen, adminUtNote: adminUtNote, adminExamGrant: adminExamGrant,
    pvHost: pvHost, pvRooms: pvRooms, pvJoin: pvJoin, pvPoll: pvPoll, pvMove: pvMove, pvLeave: pvLeave, getClasses: getClasses, teacherCheck: teacherCheck, adminClasses: adminClasses, adminRecDel: adminRecDel, getTexts: getTexts, adminTextSet: adminTextSet, getPosts: getPosts, postBoard: postBoard, likePost: likePost, adminPostDel: adminPostDel, adminBoardOpen: adminBoardOpen, getTowerBoard: getTowerBoard, adminDetail: adminDetail, adminDetailSheet: adminDetailSheet, setMyPw: setMyPw, hasPw: hasPw, adminPwList: adminPwList, adminPwSet: adminPwSet, giftBox: giftBox, giftSend: giftSend, giftAnswer: giftAnswer, giftCancel: giftCancel, adminGift: adminGift, adminGiftSet: adminGiftSet, adminGiftSend: adminGiftSend };
  if (!M[fn]) throw new Error('없는 기능이에요');
  CLS = clsKey_(cls);
  /* 손님(이름이 '손님'으로 시작)은 보기만: 저장·기록하는 기능은 막아요 */
  const RO = ['getBoard', 'getAppUrl', 'getRoster', 'getConfig', 'getGuilds', 'getLand', 'getClasses', 'getTexts', 'getPosts', 'getTowerBoard', 'teacherCheck'];
  if (RO.indexOf(fn) < 0 && (a0 => /^(\d+번 )?손님/.test(String(typeof a0 === 'object' && a0 ? a0.name || '' : a0 || '')))((args || [])[0])) return { ok: false, why: 'guest' };
  return M[fn].apply(null, args || []);
}
var CLASSES_ = null;
function classes_() {
  if (CLASSES_) return CLASSES_;
  let sh = ss_().getSheetByName('반 목록');
  if (!sh) {
    sh = ss_().insertSheet('반 목록');
    sh.getRange(1, 1, 1, 2).setValues([['반 이름', '설명']]).setFontWeight('bold').setBackground('#fff2cc');
    sh.getRange(2, 1, 1, 2).setValues([['4학년 2반', '첫 줄의 반은 원래 쓰던 탭(진도표, 설정…)을 그대로 써요. 다른 반은 아래 줄에 반 이름만 쓰면 돼요.']]);
    sh.setColumnWidth(1, 160); sh.setColumnWidth(2, 560); sh.setFrozenRows(1);
  }
  const n = sh.getLastRow();
  const L = n < 2 ? [] : sh.getRange(2, 1, n - 1, 1).getValues().map(r => clean_(r[0]).replace(/[\[\]]/g, '').slice(0, 20)).filter(String);
  CLASSES_ = L.length ? L : ['4학년 2반'];
  return CLASSES_;
}
function clsKey_(c) { const L = classes_(); c = clean_(c); if (!c || c === L[0] || L.indexOf(c) < 0) return ''; return c; }
function nm_(t) { return CLS ? t + ' [' + CLS + ']' : t; }
function getClasses() { return classes_(); }
/* 선생님 화면에서 반 목록 바꾸기 (첫 줄 반의 비밀번호만) */
function adminClasses(pin, list) {
  const keep = CLS; CLS = '';
  try {
    if (!pinOk_(pin) || !pinEq_(pin, cfgSheet_().getRange(6, 2).getValue())) return { ok: false, why: 'main' };
    const L0 = classes_(), main = L0[0];
    let L = (list || []).map(x => clean_(x).replace(/[\[\]]/g, '').slice(0, 20)).filter(String);
    L = [main].concat(L.filter((x, i) => x !== main && L.indexOf(x) === i)).slice(0, 30);
    const sh = ss_().getSheetByName('반 목록');
    if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 1).clearContent();
    sh.getRange(2, 1, L.length, 1).setValues(L.map(x => [x]));
    CLASSES_ = null;
    const pins = L.map((name, i) => { CLS = i === 0 ? '' : name; return { name: name, pin: String(cfgSheet_().getRange(6, 2).getValue()) }; });
    return { ok: true, list: L, pins: pins };
  } finally { CLS = keep; }
}
function teacherCheck(pin) { return { ok: pinOk_(pin), cls: CLS || classes_()[0] }; }
const SALT = 'sqrpg-2026-hs';

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(nm_(SHEET));
  if (!sh) {
    sh = ss.insertSheet(nm_(SHEET));
    sh.appendRow(['시각', '이름', '스테이지', '난이도', '총점', '등급', '정답', '정답률(%)', '최대 콤보', '걸린 시간(초)', '결과', '상세']);
    sh.setFrozenRows(1);
    sh.getRange('1:1').setFontWeight('bold').setBackground('#fff3bf');
  }
  return sh;
}

function hash6_(str) {
  let h1 = 0x811c9dc5, h2 = 0x1234567;
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
    h2 = Math.imul(h2 + c, 2654435761) >>> 0;
  }
  return ((h1 ^ h2) >>> 0).toString(36).toUpperCase().padStart(7, '0').slice(-6);
}

function clean_(t) { return String(t == null ? '' : t).replace(/[|\n\r]/g, ' ').trim(); }
function safe_(t) { const s = clean_(t).slice(0, 300); return /^[=+\-@]/.test(s) ? "'" + s : s; }

/** 게임에서 점수를 보내면 시트에 한 줄 저장 */
function submitScore(r) {
  if (!r || typeof r !== 'object') throw new Error('잘못된 기록이에요');
  const name = clean_(r.name), total = Math.floor(Number(r.total));
  if (!name || name.length > 20 || !(total >= 0 && total <= 50000)) throw new Error('잘못된 기록이에요');
  const f = [name, clean_(r.stage), clean_(r.diff), total, clean_(r.grade), clean_(r.right) + '/' + clean_(r.n), clean_(r.t)];
  if (hash6_(SALT + f.join('|')) !== r.h) throw new Error('기록 확인에 실패했어요');
  const cache = CacheService.getScriptCache();
  if (cache.get('dup_' + CLS + r.h)) return { ok: true, dup: true };
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    sheet_().appendRow([new Date(), safe_(name), safe_(r.stage), safe_(r.diff), total, safe_(r.grade),
      safe_(f[5]), Number(r.acc) || 0, Number(r.maxCombo) || 0, Number(r.sec) || 0, safe_(r.result), safe_(r.detail)]);
  } finally {
    lock.releaseLock();
  }
  cache.put('dup_' + CLS + r.h, '1', 21600);
  cache.remove('board' + CLS);
  return { ok: true };
}

/** 순위표용 기록 불러오기 (모든 기록, 5초 동안 저장해 두고 같이 씀) */
function getBoard() {
  const cache = CacheService.getScriptCache();
  const c = cache.get('board' + CLS);
  if (c) return JSON.parse(c);
  const sh = sheet_();
  const n = sh.getLastRow();
  /* (v5.3-3) 모든 기록을 보내요. 예전에는 최근 600개만 보내서, 기록이 600개를 넘자 오래된 점수가 순위표에서 빠져
     「누적 점수가 오히려 줄어드는」 일이 생겼어요 */
  const rows = n > 1 ? sh.getRange(2, 1, n - 1, 6).getValues() : [];
  const recs = rows.filter(v => v[1] !== '').map(v => ({
    t: v[0] instanceof Date ? v[0].getTime() : 0,
    name: String(v[1]).replace(/^'/, ''), stage: String(v[2]), diff: String(v[3]),
    total: Number(v[4]) || 0, grade: String(v[5])
  }));
  const out = { recs: recs, now: Date.now() };
  try { cache.put('board' + CLS, JSON.stringify(out), 5); } catch (e) {}
  return out;
}

/** 접속 QR용 주소 */
function getAppUrl() { return ScriptApp.getService().getUrl(); }

/* ===== 게임 화면 (학생별 주소 …/exec?u=22번 김혜화 로 들어오면 이름을 넘겨 줌) ===== */
function doPost(e) {
  let out;
  try {
    const q = JSON.parse(e.postData.contents);
    if (q.f !== 'C' || !Array.isArray(q.a)) throw new Error('잘못된 요청이에요');
    out = { ok: true, r: C(q.a[0], q.a[1], q.a[2]) };
  } catch (err) { out = { ok: false, e: String(err && err.message || err) }; }
  return ContentService.createTextOutput(JSON.stringify(out === undefined ? null : out)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const q = (e && e.parameter) || {};
  const u = q.u ? String(q.u).slice(0, 20) : '', cl = q.c ? String(q.c).slice(0, 20) : '';
  // 구글 주소로 들어와도 GitHub 앱 화면을 그대로 보여 줌 → GitHub에 올리기만 하면 두 곳이 함께 바뀜
  // (구글이 큰 게임 코드를 직접 보여 줄 때 일부 코드가 깨지는 문제를 피함)
  if (!q.old) {
    let app = 'https://sslimgh.github.io/public4/';
    try { const s = PropertiesService.getScriptProperties().getProperty('appUrl'); if (s && /^https:\/\/[\w.-]+\.github\.io\//.test(s)) app = s; } catch (err) {}
    const qs = [u ? 'u=' + encodeURIComponent(u) : '', cl ? 'c=' + encodeURIComponent(cl) : ''].filter(String).join('&');
    const src = app + (qs ? (app.indexOf('?') >= 0 ? '&' : '?') + qs : '');
    return HtmlService.createHtmlOutput('<!DOCTYPE html><html><head><style>html,body{margin:0;height:100%;overflow:hidden;background:#12163a}iframe{border:0;width:100%;height:100vh;display:block}</style></head><body><iframe src="' + src.replace(/"/g, '&quot;') + '" allow="autoplay; fullscreen; clipboard-write; microphone"></iframe></body></html>')
      .setTitle('수학 대륙 RPG')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
  // 예전 방식(?old=1): Apps Script 안의 index 파일
  let html = HtmlService.createHtmlOutputFromFile('index').getContent();
  html = html.replace('<head>', '<head>' + gsrShim_());
  if (u || cl) html = html.replace('<head>', '<head><script>var AUTO_U="' + esc_(u) + '",AUTO_C="' + esc_(cl) + '";</script>');
  return HtmlService.createHtmlOutput(html)
    .setTitle('수학 대륙 RPG')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
/* google.script.run 대신 doPost로 직접 부르는 짧은 코드 (GitHub 앱과 같은 방식) */
function gsrShim_() {
  let url = '';
  try { url = ScriptApp.getService().getUrl() || ''; } catch (e) {}
  url = url.replace(/\/dev$/, '/exec');
  if (!/^https:\/\/script\.google\.com\//.test(url)) url = 'https://script.google.com/macros/s/AKfycbyIhekQQvVsrDRGcBoqpYYSi9PZJxzNadQTf03dJ2tv8TJ8sZBFpk_Ji5lnxgX8DwWZ/exec';
  return '<script>(function(){var U=' + JSON.stringify(url) + ';window.API_URL=U;' +
    'function call(f,a){return fetch(U,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({f:f,a:a}),redirect:"follow",credentials:"omit"}).then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)throw new Error(j&&j.e||"서버 오류");return j.r})}' +
    'function chain(){var s=null,fl=null,P=new Proxy({},{get:function(_,k){if(k==="withSuccessHandler")return function(h){s=h;return P};if(k==="withFailureHandler")return function(h){fl=h;return P};if(k==="withUserObject")return function(){return P};' +
    'return function(){var a=[].slice.call(arguments);var go=function(t){call(k,a).then(function(v){s&&s(v)},function(e){if(!t&&/Failed to fetch|NetworkError/.test(String(e&&e.message))){setTimeout(function(){go(1)},1200);return}fl&&fl(e)})};go(0)}}});return P}' +
    'var g=window.google=window.google||{};var host=(g.script&&g.script.host)||{close:function(){}};g.script={run:new Proxy({},{get:function(_,k){return chain()[k]}}),host:host};})();</script>';
}
function esc_(s) { return String(s).replace(/[^\w ]/g, c => '\\u' + ('000' + c.charCodeAt(0).toString(16)).slice(-4)); }
function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function tab_(name, head) {
  name = nm_(name);
  let sh = ss_().getSheetByName(name);
  if (!sh) { sh = ss_().insertSheet(name); sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#fff2cc'); sh.setFrozenRows(1); }
  else if (sh.getLastColumn() < head.length) sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#fff2cc');
  return sh;
}
function findRow_(sh, name) { const n = sh.getLastRow(); if (n < 2) return 0; const v = sh.getRange(2, 1, n - 1, 1).getValues(); for (let i = 0; i < v.length; i++) if (String(v[i][0]) === name) return i + 2; return 0; }
/* 시트는 「2026-11-09」 같은 글자를 날짜로 바꿔 저장해요 → 비교할 때는 다시 글자로 */
function ds_(v) { return v instanceof Date ? Utilities.formatDate(v, 'Asia/Seoul', 'yyyy-MM-dd') : String(v == null ? '' : v).replace(/^'/, ''); }
function today_() { return Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd'); }
function week_() { const d = new Date(Utilities.formatDate(new Date(), 'Asia/Seoul', "yyyy-MM-dd'T'00:00:00")); const k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return Utilities.formatDate(d, 'Asia/Seoul', 'yyyy-MM-dd'); }
const TEACHER = '0번 임근홍';
function isTeacher_(n) { return /^0번 /.test(String(n || '')); }

/* ===== 학생 진도 + 기록 저장 ===== */
const PHEAD = ['번호·이름', '마지막 접속', '길드', '직업', '레벨', '깬 스테이지', '별', '정답', '오답', '골드', '최고 점수', '출석 일수', '이번 주 정답', '이번 주 새로 깬 스테이지', '주(시작일)', '마지막 날짜'];
/* 저장: 이미 줄이 있는 학생은 잠금 없이 바로 저장해요 (반 전체가 한꺼번에 저장해도 서로 기다리지 않게).
   처음 저장하는 학생만 줄을 새로 만들 때 잠금을 써요 */
function saveProgress(p) {
  if (!p || !p.name || isTeacher_(p.name)) return false;
  const r = saveProgressNoLock_(p, false); if (r !== 'lock') return r;
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try { return saveProgressNoLock_(p, true); } finally { lock.releaseLock(); }
}
function saveProgressNoLock_(p, locked) {
  if (locked === undefined) locked = true;
  if (!p || !p.name || isTeacher_(p.name)) return false;
  const name = clean_(p.name).slice(0, 20);
  if (!pwOk_(name, p.pw)) return 'pw';  // 비밀번호가 있는 학생은 비밀번호가 맞을 때만 저장
  if (p.state && staleAfterReset_(name, p.state)) return 'reset';  // 선생님이 지운 뒤 예전 기기에서 온 기록은 버림
  {
    if (!locked && (!ss_().getSheetByName(nm_('진도표')) || !ss_().getSheetByName(nm_(STATE_SH)))) return 'lock';
    const sh = tab_('진도표', PHEAD);
    let row = findRow_(sh, name);
    const ssh = p.state ? tab_(STATE_SH, STATE_HEAD) : null, srow = ssh ? findRow_(ssh, name) : -1;
    if (!locked && (!row || srow === 0)) return 'lock';
    /* (v4.1) 오래된 기록이 새 기록을 덮지 못하게: 기기가 알고 있는 저장 번호가 서버 번호와 같을 때만 저장해요.
       다른 기기에서 그사이 저장했다면 저장하지 않고 알려 줘요 → 기기는 서버 기록을 다시 불러와요 */
    const isNew = p.base !== undefined && p.base !== null;
    let cur = [0, 0];
    if (p.state) {
      cur = stRev_(ssh, srow);
      if (!isNew) { if (cur[0] > 0) return 'old'; }  // 예전 버전 화면(새로고침 안 한 창)에서 온 저장은 받지 않아요
      else if (Number(p.base) !== cur[0]) return { conflict: 1, v: cur[0], ts: cur[1] };
      /* (v4.1) 점수 지키기: 레벨·무한의 탑·깬 스테이지가 저장된 것보다 줄어든 기록은 받지 않고 저장된 기록으로 되돌려요.
         (선생님이 「기록 고치기」로 낮춘 경우만 받아요: 고친 횟수가 늘었을 때) */
      if (isNew && row) {
        const o = sh.getRange(row, 1, 1, 11).getValues()[0], olv = Number(o[4]) || 0, ocl = Number(o[5]) || 0, obest = Number(o[10]) || 0;
        const drop = (Number(p.lv) || 1) < olv || (Number(p.clears) || 0) < ocl || (Number(p.best) || 0) < obest;
        if (drop && !((Number(p.edn) || 0) > cur[2])) return { conflict: 1, v: cur[0], ts: 0, drop: 1 };
      }
    }
    if (!row) row = sh.getLastRow() + 1;
    sh.getRange(row, 1, 1, PHEAD.length).setValues([[safe_(name), new Date(), guildOf_(name), safe_(p.cls), Number(p.lv) || 1, Number(p.clears) || 0, Number(p.stars) || 0,
      Number(p.right) || 0, Number(p.wrong) || 0, Number(p.gold) || 0, Number(p.best) || 0, Number(p.days) || 0, Number(p.week) || 0, Number(p.weekClears) || 0, week_(), today_()]]);
    if (!p.state) return true;
    const v = saveState_(name, String(p.state), srow > 0 ? srow : 0, { sts: Number(p.sts) || 0, keep: !isNew, edn: isNew ? Number(p.edn) || 0 : null });
    return isNew ? { ok: true, v: v } : true;
  }
}
const STATE_SH = '저장(건드리지 마세요)', STATE_HEAD = ['번호·이름', '저장 시각', '진행 상황', '(이어서)', '(이어서)', '(이어서)', '(이어서)', '저장 번호', '기기 시각', '고친 횟수'];
function stRev_(sh, row) { if (!sh || !row || row < 2 || sh.getLastColumn() < 8) return [0, 0, 0]; const v = sh.getRange(row, 8, 1, 3).getValues()[0]; return [Number(v[0]) || 0, Number(v[1]) || 0, Number(v[2]) || 0]; }
/* 저장할 때마다 저장 번호를 하나씩 올려요. o.keep: 번호 그대로(예전 화면), o.why: 백업 이유 */
function saveState_(name, state, knownRow, o) {
  o = o || {};
  if (!state || state.length > 200000) return 0;
  const sh = tab_(STATE_SH, STATE_HEAD);
  let row = knownRow || findRow_(sh, name);
  let rev = 0, edn = 0;
  if (row) {
    const old = sh.getRange(row, 1, 1, 10).getValues()[0]; rev = Number(old[7]) || 0; edn = Number(old[9]) || 0;
    /* 하루에 한 번(그날 처음 저장할 때), 그리고 선생님이 지우거나 되돌릴 때는 그 전 기록을 「저장 백업」에 남겨요 */
    try { if (o.why || ds_(old[1]) !== today_()) backupRow_(name, old, o.why || ''); } catch (e) {}
  } else row = sh.getLastRow() + 1;
  const nv = o.keep ? rev : rev + 1;
  const parts = []; for (let i = 0; i < 5; i++) { const p = state.slice(i * 40000, (i + 1) * 40000); parts.push(p ? "'" + p : ''); } /* 앞에 ' 를 붙여 글자로만 저장: 조각이 =, +, - 로 시작하면 시트가 수식으로 바꿔 기록이 깨져요 */
  if (o.edn != null) edn = o.edn; else if (o.why) { try { const so = JSON.parse(state); edn = Object.keys(so.edG || {}).length; } catch (e) {} }
  sh.getRange(row, 1, 1, 10).setValues([[name, new Date()].concat(parts, [nv, o.sts || 0, edn])]);
  return nv;
}
/* ===== 저장 백업 (학생마다 최근 14개) ===== */
const BK_SH = '저장 백업(건드리지 마세요)', BK_HEAD = ['번호·이름', '그때 저장 시각', '백업한 시각', '이유', '레벨', '골드', '무한의 탑', '깬 스테이지', '진행 상황', '(이어서)', '(이어서)', '(이어서)', '(이어서)'];
function stSum_(s) { try { const o = JSON.parse(s); if (!o || o.reset) return null; let cl = 0; Object.keys(o.clear || {}).forEach(k => { if (o.clear[k]) cl++; });
  let it = 0; Object.keys(o.inv || {}).forEach(k => { if (o.inv[k]) it++; }); Object.keys(o.eqd || {}).forEach(k => { it += Number(o.eqd[k]) || 0; });
  return { lv: Number(o.lv) || 1, gold: Number(o.gold) || 0, best: Number(o.best) || 0, cl: cl, it: it, ts: Number(o.ts) || 0 }; } catch (e) { return null; } }
function joinParts_(arr) { let P = arr.map(x => String(x == null ? '' : x)); if (P[0].charAt(0) === "'") P = P.map(x => x.replace(/^'/, '')); return P.join(''); }
function backupRow_(name, old, why) {
  const st = joinParts_(old.slice(2, 7)); const sm = stSum_(st); if (!sm) return;  // 빈 기록·초기화 표시는 백업하지 않아요
  const sh = tab_(BK_SH, BK_HEAD);
  sh.appendRow([safe_(name), old[1] instanceof Date ? old[1] : '', new Date(), why || '하루 첫 저장', sm.lv, sm.gold, sm.best, sm.cl].concat(old.slice(2, 7).map(x => { x = String(x == null ? '' : x); return x && x.charAt(0) !== "'" ? "'" + x : x; })));
  const n = sh.getLastRow(); if (n < 2) return;
  const names = sh.getRange(2, 1, n - 1, 1).getValues().map(r => String(r[0]).replace(/^'/, ''));
  const mine = []; names.forEach((x, i) => { if (x === name) mine.push(i + 2); });
  for (let k = mine.length - 15; k >= 0; k--) sh.deleteRow(mine[k]);  // 오래된 것부터 지워서 14개만 남겨요
}
function stateRow_(name) { const sh = ss_().getSheetByName(nm_(STATE_SH)); if (!sh) return null; const r = findRow_(sh, name); if (!r) return null; return { sh: sh, row: r, v: sh.getRange(r, 1, 1, 9).getValues()[0] }; }
function curSum_(name) { const x = stateRow_(name); return x ? stSum_(joinParts_(x.v.slice(2, 7))) : null; }
/* 되돌릴 때: 선생님이 고친 기록 영수증(edG)은 지금 기록 것을 이어 받아요 (예전 고침이 다시 덮어쓰지 않게) */
function restoreState_(name, st, why) {
  let o; try { o = JSON.parse(st); } catch (e) { return { ok: false, why: 'bad' }; }
  if (!o || o.reset || !o.cls) return { ok: false, why: 'bad' };
  const x = stateRow_(name);
  if (x) { try { const c = JSON.parse(joinParts_(x.v.slice(2, 7))); if (c && c.edG) o.edG = Object.assign({}, o.edG || {}, c.edG); if (c && c.rs) o.rs = Math.max(o.rs || 0, c.rs); } catch (e) {} }
  o.name = name; o.ts = Date.now();
  const s = JSON.stringify(o), v = saveState_(name, s, x ? x.row : 0, { why: why });
  const sm = stSum_(s), ps = ss_().getSheetByName(nm_('진도표')); const pr = ps ? findRow_(ps, name) : 0;
  if (pr && sm) { ps.getRange(pr, 5, 1, 2).setValues([[sm.lv, sm.cl]]); ps.getRange(pr, 10, 1, 2).setValues([[sm.gold, sm.best]]); }
  return { ok: true, v: v, sum: sm };
}
function adminBackups(pin, name) {
  if (!pinOk_(pin)) return { ok: false };
  name = clean_(name).slice(0, 20); const sh = ss_().getSheetByName(nm_(BK_SH)); const L = [];
  if (sh && sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 8).getValues().forEach((r, i) => { if (String(r[0]).replace(/^'/, '') === name) L.push({ row: i + 2, at: r[1] instanceof Date ? Utilities.formatDate(r[1], 'Asia/Seoul', 'MM/dd HH:mm') : '', why: String(r[3] || ''), lv: Number(r[4]) || 0, gold: Number(r[5]) || 0, best: Number(r[6]) || 0, cl: Number(r[7]) || 0 }); });
  return { ok: true, cur: curSum_(name), list: L.reverse() };
}
function adminRestore(pin, name, row) {
  if (!pinOk_(pin)) return { ok: false };
  name = clean_(name).slice(0, 20); const sh = ss_().getSheetByName(nm_(BK_SH)); row = Number(row);
  if (!sh || !(row >= 2) || row > sh.getLastRow()) return { ok: false, why: 'none' };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const r = sh.getRange(row, 1, 1, 13).getValues()[0]; if (String(r[0]).replace(/^'/, '') !== name) return { ok: false, why: 'none' };
    return restoreState_(name, joinParts_(r.slice(8, 13)), '선생님이 되돌리기 전');
  } finally { lock.releaseLock(); }
}
/* 구글 시트 「버전 기록」으로 만든 사본에서 기록 가져오기 */
function copyStates_(url) {
  let f; try { f = /^[\w-]{25,}$/.test(String(url).trim()) ? SpreadsheetApp.openById(String(url).trim()) : SpreadsheetApp.openByUrl(String(url).trim()); } catch (e) { return null; }
  const sh = f.getSheetByName(nm_(STATE_SH)); if (!sh || sh.getLastRow() < 2) return {};
  const M = {}; sh.getRange(2, 1, sh.getLastRow() - 1, 7).getValues().forEach(r => { const n = String(r[0]).replace(/^'/, ''); if (n) M[n] = joinParts_(r.slice(2, 7)); });
  return M;
}
function adminImportList(pin, url) {
  if (!pinOk_(pin)) return { ok: false };
  const M = copyStates_(url); if (M === null) return { ok: false, why: 'open' };
  return { ok: true, list: Object.keys(M).filter(n => !isTeacher_(n)).map(n => ({ name: n, old: stSum_(M[n]), cur: curSum_(n) })).filter(x => x.old) };
}
/* 사본에서 「앞선」 학생만 골라 한꺼번에 되돌려요.
   앞섰다 = 레벨·무한의 탑·깬 스테이지 중 하나라도 더 높고, 줄어든 것은 하나도 없을 때 (월요일에 더 한 학생은 건드리지 않아요) */
function adminImportAuto(pin, url) {
  if (!pinOk_(pin)) return { ok: false };
  const M = copyStates_(url); if (M === null) return { ok: false, why: 'open' };
  const done = [], mixed = [], same = [];
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    Object.keys(M).filter(n => !isTeacher_(n)).forEach(n => {
      const o = stSum_(M[n]); if (!o) return; const c = curSum_(n);
      const up = !c || o.lv > c.lv || o.best > c.best || o.cl > c.cl, down = c && (o.lv < c.lv || o.best < c.best || o.cl < c.cl);
      if (!up) { if (c && (o.gold > c.gold || o.it > c.it)) mixed.push({ name: n, old: o, cur: c, gi: 1 }); else same.push(n); return; }  // 골드·물건만 줄었으면 오늘 쓴 것일 수도 있어서 선생님께 보여 줘요
      if (down) { mixed.push({ name: n, old: o, cur: c }); return; }
      const r = restoreState_(n, M[n], '자동 되돌리기 전'); if (r.ok) done.push({ name: n, old: c, now: r.sum });
    });
  } finally { lock.releaseLock(); }
  return { ok: true, done: done, mixed: mixed, same: same.length };
}
function adminImportGo(pin, url, name) {
  if (!pinOk_(pin)) return { ok: false };
  name = clean_(name).slice(0, 20); const M = copyStates_(url); if (M === null) return { ok: false, why: 'open' };
  if (!M[name]) return { ok: false, why: 'none' };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { return restoreState_(name, M[name], '사본에서 가져오기 전'); } finally { lock.releaseLock(); }
}
function resetTsOf_(name) {
  const sh = ss_().getSheetByName(nm_('저장(건드리지 마세요)')); if (!sh) return 0; const r = findRow_(sh, name); if (!r) return 0;
  const s = String(sh.getRange(r, 3).getValue() || ''); if (s.length < 300 && s.indexOf('"reset":1') >= 0) { try { return Number(JSON.parse(s).ts) || 0; } catch (e) {} } return 0;
}
function staleAfterReset_(name, state) { const rt = resetTsOf_(name); if (!rt) return false; let rs = 0; try { rs = Number(JSON.parse(String(state)).rs) || 0; } catch (e) {} return rs < rt; }
/* 모든 학생 기록 초기화. o: { scores: 순위표 점수도, guilds: 길드 구성도, land: 영토도 } */
function resetAll_(o) {
  o = o || {}; const names = {};
  ['진도표', '저장(건드리지 마세요)'].forEach(t => { const sh = ss_().getSheetByName(nm_(t)); if (sh && sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().forEach(r => { if (r[0]) names[String(r[0]).replace(/^'/, '')] = 1; }); });
  const wipe = t => { const sh = ss_().getSheetByName(nm_(t)); /* 반마다 따로: 다른 반에서 눌러도 우리 반 기록은 그대로 */ if (sh && sh.getLastRow() > 1) sh.deleteRows(2, sh.getLastRow() - 1); };
  wipe('진도표'); wipe('길드 응원'); wipe('영토 사용');
  if (o.scores) { wipe(SHEET); try { CacheService.getScriptCache().remove('board' + CLS); } catch (e) {} }
  if (o.guilds) wipe('길드');
  if (o.land) { const sh = ss_().getSheetByName(nm_('영토')); if (sh && sh.getLastRow() > 1) sh.getRange(2, 5).setValue('reset'); landSheet_(); }
  const now = Date.now(); Object.keys(names).forEach(n => saveState_(n, JSON.stringify({ name: n, reset: 1, ts: now }), 0, { why: '모두 초기화 전' }));
  return Object.keys(names).length;
}
function adminResetAll(pin, o) { if (!pinOk_(pin)) return { ok: false }; return { ok: true, n: resetAll_(o) }; }
function resetAllMenu() {
  const ui = SpreadsheetApp.getUi();
  const L = classes_();
  if (L.length > 1) { const r = ui.prompt('어느 반을 초기화할까요?', '반 이름을 그대로 써 주세요: ' + L.join(', '), ui.ButtonSet.OK_CANCEL); if (r.getSelectedButton() !== ui.Button.OK) return; const want = clean_(r.getResponseText()); if (L.indexOf(want) < 0) { ui.alert('반 목록에 없는 이름이에요.'); return; } CLS = clsKey_(want); }
  if (ui.alert((CLS || L[0]) + ' 모든 학생 기록 초기화', '모든 학생의 레벨·골드·아이템·진도와 순위표 점수, 영토가 지워져요. 길드 구성, 학생 명단, 설정은 그대로예요. 되돌릴 수 없어요. 정말 할까요?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  ui.alert(resetAll_({ scores: true, land: true }) + '명의 기록을 초기화했어요.');
}
function loadState(name, pw) {
  name = clean_(name).slice(0, 20);
  if (!isTeacher_(name) && !pwOk_(name, pw)) return { pw: pw ? 'wrong' : 'need' };
  const sh = ss_().getSheetByName(nm_('저장(건드리지 마세요)')); if (!sh) return null;
  const row = findRow_(sh, name); if (!row) return null;
  let P = sh.getRange(row, 3, 1, 5).getValues()[0].map(x => String(x == null ? '' : x));
  if (P[0].charAt(0) === "'") P = P.map(x => x.replace(/^'/, '')); /* 혹시 시트가 글자 표시(')까지 돌려주면 떼어 내요 */
  return P.join('') || null;
}
/* (v4.1) 기록 + 저장 번호를 같이 돌려줘요 */
function loadState2(name, pw) {
  name = clean_(name).slice(0, 20);
  if (!isTeacher_(name) && !pwOk_(name, pw)) return { pw: pw ? 'wrong' : 'need' };
  const x = stateRow_(name); if (!x) return { s: null, v: 0 };
  return { s: joinParts_(x.v.slice(2, 7)) || null, v: Number(x.v[7]) || 0 };
}
/* 무한의 탑·레벨 순위표: 학생마다 최고 층과 레벨 (진도표 기준이라 오래된 기록도 남아요) */
function getTowerBoard(name) {
  if (!getConfig().rank && !isTeacher_(name)) return { off: true, list: [] };
  return { list: students_().filter(s => !isTeacher_(s.name)).map(s => ({ name: s.name, best: s.best, lv: s.lv, cls: s.cls, stars: s.stars, right: s.right })) };
}
function students_() {
  const sh = ss_().getSheetByName(nm_('진도표')); if (!sh || sh.getLastRow() < 2) return [];
  const v = sh.getRange(2, 1, sh.getLastRow() - 1, PHEAD.length).getValues(), wk = week_();
  const gm = {}; guilds_().forEach(g => g.members.forEach(m => gm[m] = g.name));
  return v.filter(r => r[0]).map(r => ({ name: String(r[0]).replace(/^'/, ''), last: r[1] instanceof Date ? Utilities.formatDate(r[1], 'Asia/Seoul', 'M/d HH:mm') : '', guild: gm[String(r[0]).replace(/^'/, '')] || '',
    cls: String(r[3] || ''), lv: Number(r[4]) || 1, clears: Number(r[5]) || 0, stars: Number(r[6]) || 0, right: Number(r[7]) || 0, wrong: Number(r[8]) || 0, gold: Number(r[9]) || 0,
    best: Number(r[10]) || 0, days: Number(r[11]) || 0, week: ds_(r[14]) === wk ? Number(r[12]) || 0 : 0, weekClears: ds_(r[14]) === wk ? Number(r[13]) || 0 : 0, weekKey: ds_(r[14]),
    lastDay: r[15] instanceof Date ? Utilities.formatDate(r[15], 'Asia/Seoul', 'yyyy-MM-dd') : String(r[15] || '') }));
}

/* ===== 학생 명단 · 자동 로그인 주소 ===== */
/* ===== 🎁 친구에게 선물 (선생님이 켜고 끌 수 있어요, 기본은 켜짐) ===== */
const GFHEAD = ['번호', '보낸 때', '보낸 사람', '받는 사람', '아이템', '아이템 이름', '상태', '처리한 때', '돌려줌'];
function giftSheet_() { return tab_('선물', GFHEAD); }
function gKey_(k) { return k + '_' + (CLS || 'main'); }
function giftOn_() { return prop_(gKey_('gift')) !== 'off'; }
function giftLimit_() { const v = Number(prop_(gKey_('giftN'))); return v > 0 ? v : 1; }
function giftRows_() { const sh = giftSheet_(), n = sh.getLastRow(); return n < 2 ? [] : sh.getRange(2, 1, n - 1, GFHEAD.length).getValues().map((r, i) => ({ row: i + 2, id: Number(r[0]), at: r[1], from: String(r[2]).replace(/^'/, ''), to: String(r[3]).replace(/^'/, ''), item: String(r[4]), label: String(r[5]).replace(/^'/, ''), st: String(r[6]), done: r[7], back: String(r[8] || '') })); }
function giftSentToday_(L, name) { const t = today_(); return L.filter(g => g.from === name && g.st !== '취소' && ds_(g.at) === t).length; }
function gFmt_(d) { return d instanceof Date ? Utilities.formatDate(d, 'Asia/Seoul', 'M/d HH:mm') : String(d || ''); }
function giftBox(name, pw) {
  if (!name || isTeacher_(name)) return { ok: false };
  if (!pwOk_(name, pw)) return { ok: false, why: 'pw' };
  let EXR = []; try { EXR = examRows_(); } catch (e) { EXR = []; } /* 평가 기록은 잠금 밖에서 한 번만 읽어요 (느려지지 않게) */
  /* 읽기는 잠금 없이, 돌아온 선물에 표시할 게 있을 때만 잠금을 써요 */
  let L = giftRows_(), lock = null;
  const need = L.some(g => g.from === name && (g.st === '거절' || g.st === '취소') && !g.back);
  if (need) { lock = LockService.getScriptLock(); lock.waitLock(20000); L = giftRows_(); }
  try {
    const sh = giftSheet_(), now = new Date(), back = [];
    if (need) L.forEach(g => { if (g.from === name && (g.st === '거절' || g.st === '취소') && !g.back) { sh.getRange(g.row, 9).setValue('돌려줌'); back.push({ id: g.id, item: g.item, label: g.label, to: g.to, st: g.st }); } });
    const lim = giftLimit_();
    return { ok: true, on: giftOn_(), limit: lim, left: Math.max(0, lim - giftSentToday_(L, name)),
      inbox: L.filter(g => g.to === name && g.st === '대기').map(g => ({ id: g.id, from: g.from, item: g.item, label: g.label, at: gFmt_(g.at) })),
      ex: examPerf_(name, EXR), exLeft: examLeft_(name, EXR), ed: edFor_(name),
      sent: L.filter(g => g.from === name && g.st === '대기').map(g => ({ id: g.id, to: g.to, item: g.item, label: g.label, at: gFmt_(g.at) })), back: back,
      got: L.filter(g => g.to === name && g.st === '받음').slice(-300).map(g => ({ id: g.id, item: g.item, label: g.label, t: (g.done instanceof Date ? g.done : g.at instanceof Date ? g.at : new Date(0)).getTime() })),
      /* 거절·취소돼서 돌아온 선물 영수증: 돌려받고 저장 전에 창을 닫아도 다시 채워 줘요 */
      bk: L.filter(g => g.from === name && (g.st === '거절' || g.st === '취소')).slice(-300).map(g => ({ id: g.id, item: g.item, label: g.label, to: g.to, st: g.st, t: (g.done instanceof Date ? g.done : g.at instanceof Date ? g.at : new Date(0)).getTime() })) };
  } finally { if (lock) lock.releaseLock(); }
}
function giftSend(name, pw, to, item, label) {
  if (!name || isTeacher_(name)) return { ok: false, why: 'teacher' };
  if (!pwOk_(name, pw)) return { ok: false, why: 'pw' };
  if (!giftOn_()) return { ok: false, why: 'off' };
  to = clean_(to).slice(0, 20); item = String(item || '').slice(0, 40); label = txClean_(label, 40);
  if (!to || to === name || isTeacher_(to) || !/^(eq:[\w-]+|potion|hint)$/.test(item)) return { ok: false, why: 'bad' };
  const names = {}; getRoster().forEach(n => names[n] = 1); students_().forEach(x => names[x.name] = 1);
  if (!names[to]) return { ok: false, why: 'who' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const L = giftRows_(), lim = giftLimit_();
    if (giftSentToday_(L, name) >= lim) return { ok: false, why: 'limit', limit: lim };
    const id = L.reduce((m, g) => Math.max(m, g.id || 0), 0) + 1;
    giftSheet_().appendRow([id, new Date(), safe_(name), safe_(to), item, label, '대기', '', '']);
    return { ok: true, id: id, left: Math.max(0, lim - giftSentToday_(L, name) - 1) };
  } finally { lock.releaseLock(); }
}
function giftAnswer(name, pw, id, ok) {
  if (!pwOk_(name, pw)) return { ok: false, why: 'pw' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const g = giftRows_().find(x => x.id === Number(id)); if (!g || g.to !== name || g.st !== '대기') return { ok: false, why: 'gone' };
    giftSheet_().getRange(g.row, 7, 1, 2).setValues([[ok ? '받음' : '거절', new Date()]]);
    return { ok: true, item: g.item, label: g.label, from: g.from };
  } finally { lock.releaseLock(); }
}
function giftCancel(name, pw, id) {
  if (!pwOk_(name, pw)) return { ok: false, why: 'pw' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const g = giftRows_().find(x => x.id === Number(id)); if (!g || g.from !== name || g.st !== '대기') return { ok: false, why: 'gone' };
    giftSheet_().getRange(g.row, 7, 1, 3).setValues([['취소', new Date(), '돌려줌']]);
    return { ok: true, item: g.item, label: g.label };
  } finally { lock.releaseLock(); }
}
function adminGift(pin) {
  if (!pinOk_(pin)) return { ok: false };
  const L = giftRows_();
  return { ok: true, on: giftOn_(), limit: giftLimit_(), list: L.slice(-300).reverse().map(g => ({ id: g.id, at: gFmt_(g.at), from: g.from, to: g.to, label: g.label, st: g.st, done: gFmt_(g.done) })) };
}
/* 선생님이 학생에게 선물 (여러 명 한꺼번에, 횟수 제한 없음, 선물 끄기와 상관없이 보낼 수 있어요) */
function adminGiftSend(pin, names, item, label, qty) {
  if (!pinOk_(pin)) return { ok: false };
  item = String(item || '').slice(0, 40); label = txClean_(label, 40); qty = Math.max(1, Math.min(10, parseInt(qty, 10) || 1));
  if (!/^(eq:[\w-]+|potion|hint|gold:\d{1,6}|pet:p\d{1,2}|lv:\d{1,2}|wlv:\d{1,3})$/.test(item)) return { ok: false, why: 'bad' };
  const ok = {}; getRoster().forEach(n => ok[n] = 1); students_().forEach(x => ok[x.name] = 1);
  const to = (Array.isArray(names) ? names : [names]).map(n => clean_(n).slice(0, 20)).filter(n => n && ok[n] && !isTeacher_(n));
  if (!to.length) return { ok: false, why: 'who' };
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const sh = giftSheet_(), L = giftRows_(); let id = L.reduce((m, g) => Math.max(m, g.id || 0), 0); const now = new Date(), rows = [];
    to.forEach(n => { for (let k = 0; k < qty; k++) rows.push([++id, now, '선생님', safe_(n), item, label, '대기', '', '돌려줌']); });
    sh.getRange(sh.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
    return { ok: true, n: rows.length, to: to.length };
  } finally { lock.releaseLock(); }
}
function adminGiftSet(pin, o) {
  if (!pinOk_(pin)) return { ok: false };
  o = o || {};
  if (o.on != null) propSet_(gKey_('gift'), o.on ? 'on' : 'off');
  if (o.limit != null) propSet_(gKey_('giftN'), String(Math.max(1, Math.min(10, parseInt(o.limit, 10) || 1))));
  return adminGift(pin);
}
/* ===== 학생 비밀번호 (숫자 4자리) — 선생님은 게임 안 선생님 화면에서 보고 바꾸고 없앨 수 있어요 ===== */
function pwSheet_() { return tab_('비밀번호', ['번호·이름', '비밀번호', '바꾼 때', '바꾼 사람']); }
function pwOf_(name) { const sh = ss_().getSheetByName(nm_('비밀번호')); if (!sh || sh.getLastRow() < 2) return ''; const r = findRow_(sh, clean_(name).slice(0, 20)); if (!r) return ''; return String(sh.getRange(r, 2).getValue() == null ? '' : sh.getRange(r, 2).getValue()).replace(/^'/, '').trim(); }
function pwOk_(name, pw) { const p = pwOf_(name); return !p || String(pw == null ? '' : pw).trim() === p; }
function pwValid_(pw) { return /^\d{4}$/.test(String(pw)); }
function pwSet_(name, pw, who) {
  const sh = pwSheet_(); name = clean_(name).slice(0, 20); let r = findRow_(sh, name);
  if (!pw) { if (r) sh.deleteRow(r); return; }
  if (!r) r = sh.getLastRow() + 1;
  sh.getRange(r, 1, 1, 4).setValues([[safe_(name), "'" + pw, new Date(), who || '']]);
}
function hasPw(name) { return { has: !!pwOf_(name) }; }
function setMyPw(name, oldPw, newPw) {
  if (!name || isTeacher_(name)) return { ok: false, why: 'teacher' };
  newPw = String(newPw == null ? '' : newPw).trim(); if (newPw && !pwValid_(newPw)) return { ok: false, why: 'form' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try { if (!pwOk_(name, oldPw)) return { ok: false, why: 'old' }; pwSet_(name, newPw, '학생'); return { ok: true, has: !!newPw }; } finally { lock.releaseLock(); }
}
function adminPwList(pin) {
  if (!pinOk_(pin)) return { ok: false };
  const names = {}; getRoster().forEach(n => names[n] = 1); students_().forEach(s => { if (!isTeacher_(s.name)) names[s.name] = 1; });
  const sh = ss_().getSheetByName(nm_('비밀번호')), pw = {};
  if (sh && sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 4).getValues().forEach(r => { const n = String(r[0] || '').replace(/^'/, ''); if (!n) return; names[n] = 1; pw[n] = { pw: String(r[1]).replace(/^'/, ''), at: r[2] instanceof Date ? Utilities.formatDate(r[2], 'Asia/Seoul', 'M/d HH:mm') : '', who: String(r[3] || '') }; });
  return { ok: true, list: Object.keys(names).sort((a, b) => (parseInt(a) || 0) - (parseInt(b) || 0)).map(n => ({ name: n, pw: pw[n] ? pw[n].pw : '', at: pw[n] ? pw[n].at : '', who: pw[n] ? pw[n].who : '' })) };
}
function adminPwSet(pin, name, pw) {
  if (!pinOk_(pin)) return { ok: false };
  pw = String(pw == null ? '' : pw).trim(); if (pw && !pwValid_(pw)) return { ok: false, why: 'form' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try { pwSet_(name, pw, '선생님'); } finally { lock.releaseLock(); }
  return adminPwList(pin);
}
function getRoster() {
  const sh = ss_().getSheetByName(nm_('학생 명단')); if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues().map(r => { const n = String(r[0]).replace(/\D/g, ''), nm = String(r[1]).replace(/\s+/g, ''); return n && nm ? Number(n) + '번 ' + nm : ''; }).filter(Boolean);
}
/* 학생별 자동 로그인 주소 + QR: 학교 구글 계정 기기에서는 Apps Script 주소가 막혀서, GitHub 앱 주소로 만들어요.
 * 앱 주소는 처음 한 번 물어보고 기억해요(메뉴 「앱 주소 바꾸기」로 고칠 수 있어요). */
const APP_URL_DEF = 'https://sslimgh.github.io/public4/';
function appUrl_(ask) {
  let u = ''; try { u = PropertiesService.getScriptProperties().getProperty('appUrl') || ''; } catch (e) {}
  if (u && !ask) return u;
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt('게임 앱 주소', '학생들이 들어가는 GitHub 앱 주소를 넣어 주세요.\n비워 두고 확인을 누르면: ' + (u || APP_URL_DEF), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return '';
  let v = String(r.getResponseText() || '').trim() || u || APP_URL_DEF;
  if (!/^https:\/\/[^\s"'<>]+$/.test(v)) { ui.alert('https:// 로 시작하는 주소를 넣어 주세요.'); return ''; }
  if (!/\/$/.test(v)) v += '/';
  PropertiesService.getScriptProperties().setProperty('appUrl', v); return v;
}
function setAppUrl() { const v = appUrl_(true); if (v) SpreadsheetApp.getUi().alert('앱 주소를 ' + v + ' 로 정했어요. 「학생별 자동 로그인 주소 만들기」를 다시 누르면 새 주소로 만들어요.'); }
function makeLinks() {
  const ui = SpreadsheetApp.getUi();
  const url = appUrl_(false); if (!url) return;
  const L = classes_(), made = [], empty = [];
  L.forEach((name, i) => {
    CLS = i === 0 ? '' : name;
    let sh = ss_().getSheetByName(nm_('학생 명단'));
    if (!sh) { tab_('학생 명단', ['번호', '이름', '자동 로그인 주소', 'QR']); empty.push(name); return; }
    if (sh.getLastRow() < 2) { empty.push(name); return; }
    if (String(sh.getRange(1, 4).getValue() || '') === '') sh.getRange(1, 3, 1, 2).setValues([['자동 로그인 주소', 'QR']]).setFontWeight('bold').setBackground('#fff2cc');
    const v = sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues();
    const out = v.map((r, k) => { const n = String(r[0]).replace(/\D/g, ''), nm = String(r[1]).replace(/\s+/g, ''); if (!n || !nm) return ['', ''];
      const link = url + '?' + (i === 0 ? '' : 'c=' + encodeURIComponent(name) + '&') + 'u=' + encodeURIComponent(Number(n) + '번 ' + nm);
      return [link, '=IMAGE("https://quickchart.io/qr?size=200&margin=1&text=" & ENCODEURL(C' + (k + 2) + '))']; });
    sh.getRange(2, 3, out.length, 2).setValues(out); sh.setColumnWidth(3, 420); sh.setColumnWidth(4, 130);
    for (let k = 0; k < out.length; k++) if (out[k][0]) sh.setRowHeight(k + 2, 120);
    made.push(name);
  });
  CLS = '';
  ui.alert((made.length ? made.join(', ') + ' 학생별 주소와 QR을 만들었어요(앱 주소: ' + url + '). 이 주소나 QR로 들어오면 반과 이름을 고르지 않아도 바로 시작해요. 비밀번호가 있는 학생은 비밀번호만 넣으면 돼요.\n' : '') +
    (empty.length ? empty.join(', ') + '은(는) 명단이 비어 있어요. 「학생 명단」 탭(다른 반은 「학생 명단 [반 이름]」)의 A열에 번호, B열에 이름을 쓰고 메뉴를 한 번 더 눌러 주세요.' : ''));
}

/* ===== 설정 (선생님만) ===== */
const CFG_ROWS = [['네모나 왕국 열린 스테이지 (1~8)', 8, '3단원 사각형. 예: 3이면 수직의 숲·평행의 강·거리의 계곡까지. 8이면 무한의 탑까지 열려요.'],
  ['순위표 보이기', '예', '「아니요」로 바꾸면 순위표와 길드 랭킹이 숨겨져요.'],
  ['레이드 보스 체력', 1500, '반 전체 정답 수만큼 공격해요. 쓰러뜨리면 다음 보스가 나와요.'],
  ['길드 방식', '선생님', '「선생님」: 선생님이 정해 줌 / 「학생」: 학생이 만들고 가입'],
  ['선생님 비밀번호', '', '게임에서 「0번 임근홍」으로 들어와 선생님 화면을 열 때 쓰는 비밀번호예요. 학생들에게 알려 주지 마세요.'],
  ['세모나 왕국 열린 스테이지 (1~6)', 6, '1단원 삼각형. 예: 2이면 세모 초원·쌍둥이 언덕까지.'],
  ['조각달 왕국 열린 스테이지 (1~7)', 7, '2단원 분수의 덧셈과 뺄셈. 예: 3이면 초승달 언덕·그믐달 숲·반달 호수까지.'],
  ['점콕 왕국 열린 스테이지 (0~9)', 0, '4단원 소수의 덧셈과 뺄셈. 0이면 모두 닫혀요. 예: 2이면 멀리뛰기 운동장·마라톤 길까지. 9이면 점콕 마왕성까지 열려요.'],
  ['마왕성 난이도 (1~4)', 1, '1 보통 · 2 어려움 · 3 매우 어려움 · 4 지옥. 숫자가 클수록 마왕성 보스의 체력과 공격력이 세져요.']];
function cfgSheet_() {
  let sh = ss_().getSheetByName(nm_('설정'));
  if (!sh) { sh = ss_().insertSheet(nm_('설정')); sh.getRange(1, 1, 1, 3).setValues([['항목', '값', '설명']]).setFontWeight('bold').setBackground('#fff2cc');
    const rows = CFG_ROWS.map(r => r.slice()); rows[4][1] = String(1000 + Math.floor(Math.random() * 9000)); sh.getRange(2, 1, rows.length, 3).setValues(rows); sh.setColumnWidth(1, 220); sh.setColumnWidth(3, 460); }
  else if (sh.getLastRow() < CFG_ROWS.length + 1) {
    // 없는 줄만 아래에 더해요 (이미 정해 둔 값은 그대로)
    for (let r = Math.max(6, sh.getLastRow()); r <= CFG_ROWS.length; r++) sh.getRange(r + 1, 1, 1, 3).setValues([CFG_ROWS[r - 1]]);
    sh.getRange(2, 1).setValue(CFG_ROWS[0][0]); sh.getRange(2, 3).setValue(CFG_ROWS[0][2]); sh.setColumnWidth(1, 220);
  }
  return sh;
}
const APPV = '2026-12-31-2';  // index의 APPV와 같아야 해요. 다르면 앱이 새 버전을 다시 받아요
/* ===== 설정 읽기를 아껴요: 스크립트 속성은 하루 5만 번까지라, 한 번에 모두 읽고 잠깐 기억해요 ===== */
let PROPS_ = null, PROPS_AT_ = 0;
function prop_(k) { if (!PROPS_ || Date.now() - PROPS_AT_ > 5000) { try { PROPS_ = PropertiesService.getScriptProperties().getProperties() || {}; } catch (e) { PROPS_ = PROPS_ || {}; } PROPS_AT_ = Date.now(); } return PROPS_[k] == null ? null : PROPS_[k]; }
function propSet_(k, v) { PropertiesService.getScriptProperties().setProperty(k, String(v)); if (PROPS_) PROPS_[k] = String(v); cfgDrop_(); }
function cfgDrop_() { try { CacheService.getScriptCache().remove('cfg2_' + (CLS || 'main')); } catch (e) {} }
function getConfig() {
  const ck = 'cfg2_' + (CLS || 'main'); try { const c = CacheService.getScriptCache().get(ck); if (c) return JSON.parse(c); } catch (e) {}
  const o = getConfigRaw_(); try { CacheService.getScriptCache().put(ck, JSON.stringify(o), 30); } catch (e) {} return o;
}
function getConfigRaw_() {
  const v = cfgSheet_().getRange(2, 2, 9, 1).getValues();
  const d = parseInt(v[7][0], 10), bd = parseInt(v[8][0], 10);
  let forge = '', exam = '', pv = '', land = '', guest = 1, bgm = 1, bgms = 1, sfx = 1, voice = 1, amb = 1, fx = 1, bgmu = ''; try { bgm = prop_('bgm_' + (CLS || 'main')) === '0' ? 0 : 1; bgms = prop_('bgms_' + (CLS || 'main')) === '0' ? 0 : 1; sfx = prop_('sfx_' + (CLS || 'main')) === '0' ? 0 : 1; voice = prop_('voice_' + (CLS || 'main')) === '0' ? 0 : 1; amb = prop_('amb_' + (CLS || 'main')) === '0' ? 0 : 1; fx = prop_('fx_' + (CLS || 'main')) === '0' ? 0 : 1; bgmu = prop_('bgmu_' + (CLS || 'main')) || ''; land = prop_('land_' + (CLS || 'main')) || ''; guest = prop_('guest_' + (CLS || 'main')) === '0' ? 0 : 1; forge = prop_('forge_' + (CLS || 'main')) || ''; exam = prop_('exam_' + (CLS || 'main')) || ''; pv = prop_('pv_' + (CLS || 'main')) || ''; } catch (e) {}
  return { appv: APPV, ext: prop_('ext_' + (CLS || 'main')) || '', forge: forge, exam: exam, pv: pv, land: land, bgm: bgm, bgms: bgms, sfx: sfx, voice: voice, amb: amb, fx: fx, bgmu: bgmu, ut: (function () { try { const c = utCfg_(); return { st: c.st, show: c.show, chk: c.chk, min: c.min }; } catch (e) { return null; } })(), guest: guest, bossD: isNaN(bd) ? 1 : Math.max(1, Math.min(4, bd)), openD: isNaN(d) ? 0 : Math.max(0, Math.min(9, d)), openP: Math.max(0, Math.min(7, parseInt(prop_('openP_' + (CLS || 'main')), 10) || 0)), openG: Math.max(0, Math.min(6, parseInt(prop_('openG_' + (CLS || 'main')), 10) || 0)), autoP: prop_('autoP_' + (CLS || 'main')) === '0' ? 0 : 1, autoG: prop_('autoG_' + (CLS || 'main')) === '0' ? 0 : 1, openT: Math.max(1, Math.min(6, parseInt(v[5][0], 10) || 6)), openF: Math.max(1, Math.min(7, parseInt(v[6][0], 10) || 7)), open: Math.max(1, Math.min(8, parseInt(v[0][0], 10) || 8)), rank: !/아니|no|x/i.test(String(v[1][0])), raid: Math.max(100, Number(v[2][0]) || 1500), gmode: /학생|free/i.test(String(v[3][0])) ? 'free' : 'teacher' };
}
function pinEq_(a, b) { a = String(a == null ? '' : a).trim(); b = String(b == null ? '' : b).trim(); return a !== '' && b !== '' && (a === b || (/^\d+$/.test(a) && /^\d+$/.test(b) && Number(a) === Number(b))); } /* 시트가 0123을 123으로 바꿔도 맞게 */
function pinOk_(pin) {
  pin = String(pin || '').trim(); if (!pin) return false;
  const same = v => { v = String(v == null ? '' : v).trim(); return v !== '' && (pin === v || (/^\d+$/.test(pin) && /^\d+$/.test(v) && Number(pin) === Number(v))); }; /* 시트가 0123을 123으로 바꿔도 맞게 */
  if (same(cfgSheet_().getRange(6, 2).getValue())) return true;
  const keep = CLS; CLS = ''; let ok = false; try { ok = same(cfgSheet_().getRange(6, 2).getValue()); } finally { CLS = keep; }
  return ok;
}


/* ===== 실시간 대전 (v2026-12-24-2) =====
 * 방·움직임은 모두 캐시(6시간)에 적어요. 시트를 읽지 않아서 반 전체가 동시에 해도 빨라요.
 * 방 목록만 잠금을 써서 짧게 고쳐요. 내 움직임은 내 칸에만 적어서 서로 밀리지 않아요. */
const PV_DEF = { on: 1, race: 1, mon: 1, star: 1, q: 1, win: 20, lose: 5, day: 5 };
const PV_TRACK = { race: 120, mon: 100 }, PV_LIM = { race: 100000, mon: 100000, star: 34000 };
function pvCfg_() {
  let o = {}; try { o = JSON.parse(prop_('pv_' + (CLS || 'main')) || '{}') || {}; } catch (e) {}
  const r = {}; Object.keys(PV_DEF).forEach(k => { const v = Number(o[k]); r[k] = (o[k] === undefined || o[k] === '' || isNaN(v)) ? PV_DEF[k] : v; }); return r;
}
function pvC_() { return CacheService.getScriptCache(); }
function pvK_(id, k) { return 'pv|' + (CLS || 'main') + '|' + id + '|' + k; }
function pvj_(v, d) { try { return v ? JSON.parse(v) : d; } catch (e) { return d; } }
function pvAuth_(name, pw) {
  name = clean_(name).slice(0, 20); if (!name) return '';
  if (isTeacher_(name)) return name;
  const k = 'pva|' + (CLS || 'main') + '|' + name, p = String(pw == null ? '' : pw).trim();
  try { const c = pvC_().get(k); if (c !== null && c === 'ok:' + p) return name; } catch (e) {}
  if (!pwOk_(name, pw)) return '';
  try { pvC_().put(k, 'ok:' + p, 300); } catch (e) {} return name;
}
function pvGameOk_(g, c) { return !!c.on && !!({ race: c.race, mon: c.mon, star: c.star })[g]; }
function pvBeat_(id, side) { try { pvC_().put(pvK_(id, side + 'U'), String(Date.now()), 21600); } catch (e) {} }
function pvOut_(m, name) {
  const C = pvC_(), id = m.id, ks = ['a', 'b', 'W', 'aU', 'bU'].map(k => pvK_(id, k)), g = C.getAll(ks), v = k => g[pvK_(id, k)], now = Date.now();
  let W = v('W') || '';
  if (!W && m.st === '대전') { /* 시간이 다 됐거나 한쪽이 사라졌으면 승부를 정해요 */
    const au = Number(v('aU')) || 0, bu = Number(v('bU')) || 0; let w = '';
    if (now - au > 20000 && now - bu <= 20000) w = 'b'; else if (now - bu > 20000 && now - au <= 20000) w = 'a'; else if (now - au > 20000 && now - bu > 20000) w = 'x';
    else if (now - m.t0 > (PV_LIM[m.g] || 100000)) {
      const a = pvj_(v('a'), {}), b = pvj_(v('b'), {}), k = m.g === 'star' ? 's' : 'p';
      w = (a[k] || 0) > (b[k] || 0) ? 'a' : (b[k] || 0) > (a[k] || 0) ? 'b' : 'x';
    }
    if (w) { const lock = LockService.getScriptLock(); lock.waitLock(8000); try { W = C.get(pvK_(id, 'W')) || ''; if (!W) { C.put(pvK_(id, 'W'), w, 21600); W = w; } } finally { lock.releaseLock(); } }
  }
  const aU = Number(v('aU')) || 0, bU = Number(v('bU')) || 0;
  return { ok: true, id: id, g: m.g, st: W ? '끝' : m.st, w: W, seed: m.seed, t0: m.t0, a: m.a, b: m.b, aH: m.aH, bH: m.bH, me: m.a === name ? 'a' : 'b',
    aM: pvj_(v('a'), null), bM: pvj_(v('b'), null), aAgo: aU ? now - aU : 99999, bAgo: bU ? now - bU : 99999, now: now };
}
function pvMeta_(id) { return pvj_(pvC_().get(pvK_(clean_(id).slice(0, 12), 'M')), null); }
function pvMetaPut_(m) { pvC_().put(pvK_(m.id, 'M'), JSON.stringify(m), 21600); }
function pvListKey_() { return 'pvl|' + (CLS || 'main'); }
function pvList_() { return pvj_(pvC_().get(pvListKey_()), []); }
function pvHost(name, pw, info) {
  name = pvAuth_(name, pw); if (!name) return { ok: false, why: 'pw' };
  const c = pvCfg_(), I = info || {}, g = String(I.g || '').slice(0, 5); if (!pvGameOk_(g, c)) return { ok: false, why: 'off' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const C = pvC_(), now = Date.now(); let L = pvList_();
    const got = L.length ? C.getAll(L.map(id => pvK_(id, 'M')).concat(L.map(id => pvK_(id, 'aU')))) : {};
    const keep = []; L.forEach(id => { const m = pvj_(got[pvK_(id, 'M')], null); if (m && m.st === '대기' && m.a !== name && now - (Number(got[pvK_(id, 'aU')]) || 0) < 15000) keep.push(id); else if (m && m.a === name && m.st === '대기') { m.st = '닫힘'; pvMetaPut_(m); } });
    const id = (now % 1679616).toString(36) + Math.floor(Math.random() * 1296).toString(36);
    const m = { id: id, g: g, a: name, b: '', aH: clean_(I.h || '').slice(0, 12), bH: '', st: '대기', seed: Math.floor(Math.random() * 100000), t0: 0 };
    pvMetaPut_(m); pvBeat_(id, 'a'); keep.push(id); C.put(pvListKey_(), JSON.stringify(keep.slice(-40)), 21600);
    return { ok: true, id: id };
  } finally { lock.releaseLock(); }
}
function pvRooms(name, pw, g) {
  name = pvAuth_(name, pw); if (!name) return { ok: false, why: 'pw' };
  const c = pvCfg_(); g = String(g || '').slice(0, 5); if (!pvGameOk_(g, c)) return { ok: false, why: 'off' };
  const L = pvList_(), now = Date.now(); if (!L.length) return { ok: true, list: [] };
  const got = pvC_().getAll(L.map(id => pvK_(id, 'M')).concat(L.map(id => pvK_(id, 'aU'))));
  return { ok: true, list: L.map(id => { const m = pvj_(got[pvK_(id, 'M')], null); return m && m.st === '대기' && m.g === g && m.a !== name && now - (Number(got[pvK_(id, 'aU')]) || 0) < 12000 ? { id: id, name: m.a, h: m.aH } : null; }).filter(x => x) };
}
function pvJoin(name, pw, id, info) {
  name = pvAuth_(name, pw); if (!name) return { ok: false, why: 'pw' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const m = pvMeta_(id), I = info || {};
    if (!m || m.st !== '대기' || Date.now() - (Number(pvC_().get(pvK_(m.id, 'aU'))) || 0) > 15000) return { ok: false, why: 'gone' };
    if (m.a === name) return { ok: false, why: 'self' };
    if (!pvGameOk_(m.g, pvCfg_())) return { ok: false, why: 'off' };
    m.b = name; m.bH = clean_(I.h || '').slice(0, 12); m.st = '대전'; m.t0 = Date.now() + 4500; pvMetaPut_(m); pvBeat_(m.id, 'b'); pvBeat_(m.id, 'a');
    return pvOut_(m, name);
  } finally { lock.releaseLock(); }
}
function pvPoll(name, pw, id) {
  name = pvAuth_(name, pw); if (!name) return { ok: false, why: 'pw' };
  const m = pvMeta_(id); if (!m || (m.a !== name && m.b !== name)) return { ok: false, why: 'gone' };
  pvBeat_(m.id, m.a === name ? 'a' : 'b'); return pvOut_(m, name);
}
function pvMove(name, pw, id, mv) {
  name = pvAuth_(name, pw); if (!name) return { ok: false, why: 'pw' };
  const m = pvMeta_(id); if (!m || (m.a !== name && m.b !== name)) return { ok: false, why: 'gone' };
  const me = m.a === name ? 'a' : 'b', C = pvC_(), now = Date.now(), n = (x, hi) => Math.max(0, Math.min(hi, Number(x) || 0));
  if (m.st === '대전') {
    const el = Math.max(0, (now - m.t0) / 1000); let p = n(mv && mv.p, 130);
    if (m.g !== 'star') p = Math.min(p, el * 13 + 40); /* 너무 빠른 값은 줄여요(연타 기계 방지) */
    const rec = { p: Math.round(p * 10) / 10, s: n(mv && mv.s, 9999), q: n(mv && mv.q, 99), h: n(mv && mv.h, 999), k: n(mv && mv.k, 9), f: mv && mv.f ? 1 : 0, u: now };
    C.put(pvK_(m.id, me), JSON.stringify(rec), 21600);
    if (PV_TRACK[m.g] && rec.p >= PV_TRACK[m.g] && !C.get(pvK_(m.id, 'W'))) {
      const lock = LockService.getScriptLock(); lock.waitLock(8000);
      try { if (!C.get(pvK_(m.id, 'W'))) C.put(pvK_(m.id, 'W'), me, 21600); } finally { lock.releaseLock(); }
    }
  }
  pvBeat_(m.id, me); return pvOut_(m, name);
}
function pvLeave(name, pw, id, why) {
  name = pvAuth_(name, pw); if (!name) return { ok: false };
  const m = pvMeta_(id); if (!m || (m.a !== name && m.b !== name)) return { ok: true };
  const me = m.a === name ? 'a' : 'b', op = me === 'a' ? 'b' : 'a', C = pvC_();
  if (m.st === '대기') { m.st = '닫힘'; pvMetaPut_(m); return { ok: true }; }
  if (why !== 'end' && !C.get(pvK_(m.id, 'W'))) C.put(pvK_(m.id, 'W'), op, 21600);
  return { ok: true };
}

/* ===== 길드 ===== */
const GHEAD = ['길드 이름', '깃발', '길드원 (쉼표로 구분)'];
function guilds_() {
  const sh = tab_('길드', GHEAD); if (sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues().filter(r => String(r[0]).trim()).map(r => ({ name: String(r[0]).trim(), flag: String(r[1] || '🛡️'), members: String(r[2] || '').split(/[,，]/).map(s => s.trim()).filter(Boolean) }));
}
function writeGuilds_(G) {
  const sh = tab_('길드', GHEAD); if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 3).clearContent();
  if (G.length) sh.getRange(2, 1, G.length, 3).setValues(G.map(g => [safe_(g.name), g.flag, g.members.join(', ')]));
}
function guildOf_(name) { const g = guilds_().find(x => x.members.indexOf(name) >= 0); return g ? g.name : ''; }
function cheers_() { const sh = ss_().getSheetByName(nm_('길드 응원')); if (!sh || sh.getLastRow() < 2) return []; const n = sh.getLastRow(); return sh.getRange(Math.max(2, n - 199), 1, Math.min(200, n - 1), 4).getValues().map(r => ({ t: r[0] instanceof Date ? Utilities.formatDate(r[0], 'Asia/Seoul', 'M/d HH:mm') : '', g: String(r[1]), from: String(r[2]), i: Number(r[3]) || 0 })); }
function getGuilds(name) {
  const st = students_(), by = {}; st.forEach(s => by[s.name] = s);
  const ch = cheers_(), cfg = getConfig();
  const G = guilds_().map(g => ({ name: g.name, flag: g.flag, members: g.members.map(m => by[m] || { name: m, lv: 1, stars: 0, right: 0, week: 0, weekClears: 0, weekKey: '', lastDay: '' }) }));
  const my = G.find(g => g.members.some(m => m.name === name)) || null;
  if (my) my.cheers = ch.filter(c => c.g === my.name).slice(-20);
  const raidTotal = st.reduce((a, s) => a + s.right, 0);
  if (!cfg.rank) G.forEach(g => { if (!my || g.name !== my.name) g.members = g.members.map(() => ({ name: '', lv: 0, stars: 0, right: 0 })); });
  return { mode: cfg.gmode, guilds: G, my: my, raidTotal: raidTotal, cfg: cfg };
}
function guildCreate(name, gname, flag) {
  if (getConfig().gmode !== 'free') return { ok: false, msg: '선생님이 길드를 정해 주는 방식이에요' };
  gname = clean_(gname).replace(/[<>&'"]/g, '').slice(0, 8); if (!gname) return { ok: false, msg: '길드 이름을 써 주세요' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try { const G = guilds_(); if (G.some(g => g.name === gname)) return { ok: false, msg: '같은 이름의 길드가 있어요' };
    G.forEach(g => g.members = g.members.filter(m => m !== name)); G.push({ name: gname, flag: String(flag || '🛡️').slice(0, 4), members: [name] }); writeGuilds_(G.filter(g => g.members.length)); return { ok: true }; }
  finally { lock.releaseLock(); }
}
function guildJoin(name, gname) {
  if (getConfig().gmode !== 'free') return { ok: false, msg: '선생님이 길드를 정해 주는 방식이에요' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try { const G = guilds_(), g = G.find(x => x.name === gname); if (!g) return { ok: false, msg: '길드를 찾지 못했어요' }; if (g.members.length >= 6) return { ok: false, msg: '길드가 꽉 찼어요 (6명)' };
    G.forEach(x => x.members = x.members.filter(m => m !== name)); g.members.push(name); writeGuilds_(G.filter(x => x.members.length)); return { ok: true }; }
  finally { lock.releaseLock(); }
}
function guildLeave(name) {
  if (getConfig().gmode !== 'free') return { ok: false };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try { const G = guilds_(); G.forEach(x => x.members = x.members.filter(m => m !== name)); writeGuilds_(G.filter(x => x.members.length)); return { ok: true }; }
  finally { lock.releaseLock(); }
}
function guildCheer(name, i) {
  const g = guildOf_(name); if (!g) return { ok: false };
  tab_('길드 응원', ['시각', '길드', '보낸 사람', '응원 번호']).appendRow([new Date(), g, name, Math.max(0, Math.min(5, Number(i) || 0))]);
  return { ok: true };
}

/* ===== 선생님 화면 (게임 안 0번 임근홍 + 비밀번호) ===== */
function concepts_() {
  const sh = ss_().getSheetByName(nm_('저장(건드리지 마세요)')); if (!sh || sh.getLastRow() < 2) return [];
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 7).getValues(), agg = {};
  rows.forEach(r => { let s; try { s = JSON.parse(r.slice(2).map(x => String(x || '')).join('')); } catch (e) { return; } if (!s || s.reset) return;
    Object.keys(s.stat || {}).forEach(c => { const a = agg[c] || (agg[c] = { c: c, t: 0, w: 0, who: [], qmap: {} }); const x = s.stat[c]; a.t += (x.r || 0) + (x.w || 0); a.w += x.w || 0; if ((x.w || 0) >= Math.max(2, (x.r || 0) * 0.5)) a.who.push(String(r[0])); });
    const seen = {}; (s.wrong || []).forEach(w => { const a = agg[w.c]; if (!a) return; const q = String(w.q || '').slice(0, 80); if (seen[q]) return; seen[q] = 1; a.qmap[q] = (a.qmap[q] || 0) + 1; }); });
  return Object.keys(agg).map(k => { const a = agg[k]; a.qs = Object.keys(a.qmap).map(q => ({ q: q, n: a.qmap[q] })).sort((x, y) => y.n - x.n).slice(0, 5); delete a.qmap; return a; })
    .filter(a => a.t > 0).sort((x, y) => y.w / y.t - x.w / x.t);
}
/* ===== 학생 상세 기록: 왕국별 정답률·전투 시간, 날짜별 접속 시간·출석 ===== */
const WPRE_ = { '세모나': 't', '조각달': 'f', '네모나': 'q', '점콕': 'd', '무한의': 'x' };
function adminDetail(pin) {
  if (!pinOk_(pin)) return { ok: false };
  const out = {}, get = n => out[n] || (out[n] = { rec: {}, days: {} });
  const sh = sheet_(), n = sh.getLastRow();
  if (n > 1) sh.getRange(2, 1, n - 1, 12).getValues().forEach(r => {
    const name = String(r[1] || '').replace(/^'/, ''); if (!name || isTeacher_(name)) return;
    const d = ds_(r[0]).slice(0, 10), st = String(r[2] || '').replace(/^'/, ''), w = WPRE_[st.split(' ')[0]] || 'etc';
    const m = String(r[6] || '').match(/(\d+)\s*\/\s*(\d+)/), rt = m ? Number(m[1]) : 0, nq = m ? Number(m[2]) : 0, sec = Number(r[9]) || 0, tot = Number(r[4]) || 0;
    const o = get(name), a = o.rec[w] || (o.rec[w] = { p: 0, c: 0, r: 0, n: 0, s: 0, b: 0, l: '' });
    a.p++; if (String(r[10]).indexOf('클리어') >= 0) a.c++; a.r += rt; a.n += nq; a.s += sec; if (tot > a.b) a.b = tot; if (d > a.l) a.l = d;
    const dd = o.days[d] || (o.days[d] = { p: 0, s: 0 }); dd.p++; dd.s += sec;
    if (!o.pl) o.pl = {}; const pl = o.pl[d] || (o.pl[d] = []); if (pl.length < 40) pl.push([r[0] instanceof Date ? Utilities.formatDate(r[0], 'Asia/Seoul', 'HH:mm') : '', st, String(r[3] || ''), tot, String(r[5] || ''), String(r[6] || ''), sec, String(r[10] || '')]);
  });
  const ss = ss_().getSheetByName(nm_('저장(건드리지 마세요)'));
  if (ss && ss.getLastRow() > 1) ss.getRange(2, 1, ss.getLastRow() - 1, 7).getValues().forEach(r => {
    const name = String(r[0] || '').replace(/^'/, ''); if (!name || isTeacher_(name)) return;
    let s; try { s = JSON.parse(r.slice(2).map(x => String(x || '')).join('')); } catch (e) { return; } if (!s || s.reset) return;
    const o = get(name); o.stat = s.stat || {}; o.dl = s.dl || {}; o.nd = Number(s.days) || 0; o.lv = Number(s.lv) || 1;
  });
  return { ok: true, d: out, today: today_() };
}
/* ===== 선생님이 학생 기록 고치기 (골드·레벨·무한의 탑 층) =====
   시트를 직접 고치면 학생 기기의 기록이 다시 덮어써요. 그래서 '고치기 주문'을 남겨 두고,
   학생 게임이 서버를 확인할 때(접속할 때, 게임 중이면 1분 안) 그 값으로 바꿔요. */
const EDHEAD = ['번호', '시각', '이름', '골드', '레벨', '무한의 탑(층)', '상태', '적용 시각'];
function edSheet_() { return tab_('선생님 기록 고치기', EDHEAD); }
function edRows_() { const sh = edSheet_(), n = sh.getLastRow(); if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, 8).getValues().map((r, i) => ({ row: i + 2, id: String(r[0]), at: r[1], name: String(r[2] || '').replace(/^'/, ''), gold: r[3] === '' ? null : Number(r[3]), lv: r[4] === '' ? null : Number(r[4]), best: r[5] === '' ? null : Number(r[5]), st: String(r[6] || ''), done: r[7] })); }
function edFor_(name) { try { return edRows_().filter(x => x.name === name && x.st !== '취소').slice(-30).map(x => ({ id: x.id, gold: x.gold, lv: x.lv, best: x.best, t: x.at instanceof Date ? x.at.getTime() : 0 })); } catch (e) { return []; } }
function adminEdit(pin, name, o) { if (!pinOk_(pin)) return { ok: false };
  o = o || {}; const num = (v, mn, mx) => { if (v === '' || v == null) return ''; v = Math.round(Number(v)); return isNaN(v) ? '' : Math.max(mn, Math.min(mx, v)); };
  const gold = num(o.gold, 0, 9999999), lv = num(o.lv, 1, 999), best = num(o.best, 0, 9999);
  if (!name || (gold === '' && lv === '' && best === '')) return { ok: false, why: 'empty' };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { const id = 'D' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    edSheet_().appendRow([id, new Date(), safe_(name), gold, lv, best, '대기', '']); return { ok: true, id: id, list: adminEditsList_() };
  } finally { lock.releaseLock(); } }
function adminEditsList_() { return edRows_().slice(-60).reverse().map(x => ({ id: x.id, at: x.at instanceof Date ? Utilities.formatDate(x.at, 'Asia/Seoul', 'MM/dd HH:mm') : '', name: x.name, gold: x.gold, lv: x.lv, best: x.best, st: x.st, done: x.done instanceof Date ? Utilities.formatDate(x.done, 'Asia/Seoul', 'MM/dd HH:mm') : '' })); }
function adminEdits(pin) { if (!pinOk_(pin)) return { ok: false }; return { ok: true, list: adminEditsList_() }; }
function adminEditCancel(pin, id) { if (!pinOk_(pin)) return { ok: false };
  const x = edRows_().find(r => r.id === String(id)); if (!x || x.st !== '대기') return { ok: false, why: x ? 'done' : 'none' };
  edSheet_().getRange(x.row, 7).setValue('취소'); return { ok: true, list: adminEditsList_() }; }
function edDone(name, pw, id) { if (!name || !pwOk_(name, pw)) return { ok: false };
  const x = edRows_().find(r => r.id === String(id) && r.name === name); if (!x) return { ok: false };
  if (x.st === '대기') edSheet_().getRange(x.row, 7, 1, 2).setValues([['적용됨', new Date()]]); return { ok: true }; }
/* ===== 평가: 하루 기회(선생님이 정함), 만점이면 징표 ===== */
const EXHEAD = ['번호', '시각', '이름', '단원', '문제 수', '맞힌 수', '결과', '날짜'];
function examSheet_() { return tab_('평가 기록', EXHEAD); }
function examCfg_() { let c = {}; try { c = JSON.parse(prop_('exam_' + (CLS || 'main')) || '{}') || {}; } catch (e) { c = {}; }
  const n = parseInt(c.n, 10), q = parseInt(c.q, 10);
  return { on: c.on === 0 ? 0 : 1, n: isNaN(n) ? 1 : Math.max(0, Math.min(10, n)), q: isNaN(q) ? 10 : Math.max(3, Math.min(30, q)), w: c.w || { t: 1, f: 1, q: 1, d: 1 } }; }
function examRows_() { const sh = examSheet_(), n = sh.getLastRow(); if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, 8).getValues().map((r, i) => ({ row: i + 2, id: String(r[0]), at: r[1], name: String(r[2] || '').replace(/^'/, ''), w: String(r[3] || ''), q: Number(r[4]) || 0, ok: r[5] === '' ? null : Number(r[5]), st: String(r[6] || ''), day: r[7] instanceof Date ? Utilities.formatDate(r[7], 'Asia/Seoul', 'yyyy-MM-dd') : String(r[7] || '') })); }
function examUsed_(L, name) { const t = today_(); return L.filter(x => x.name === name && x.day === t && x.st.indexOf('다시 기회') < 0).length; }
function examLeft_(name, L) { try { const c = examCfg_(); return c.on ? Math.max(0, c.n - examUsed_(L || examRows_(), name)) : 0; } catch (e) { return 0; } }
function examPerf_(name, L) { try { return (L || examRows_()).filter(x => x.name === name && x.st.indexOf('만점') === 0).slice(-300).map(x => ({ id: x.id, w: x.w, t: x.at instanceof Date ? x.at.getTime() : 0 })); } catch (e) { return []; } }
function examStart(name, pw, w, cid) {
  if (!name || isTeacher_(name)) return { ok: false, why: 'who' };
  if (!pwOk_(name, pw)) return { ok: false, why: 'pw' };
  const c = examCfg_(); if (!c.on) return { ok: false, why: 'off' };
  if (!c.w || !c.w[w]) return { ok: false, why: 'closed' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const L = examRows_();
    /* 같은 번호로 다시 오면(인터넷이 느려 다시 보낸 경우) 기회를 또 쓰지 않고 그대로 이어 줘요 */
    if (cid) { const old = L.find(x => x.id === String(cid) && x.name === name); if (old) return { ok: true, id: old.id, q: old.q, left: Math.max(0, c.n - examUsed_(L, name)), again: true, done: old.st !== '진행 중' }; }
    const used = examUsed_(L, name); if (used >= c.n) return { ok: false, why: 'limit', left: 0 };
    const id = cid && /^E[a-z0-9]{6,20}$/.test(String(cid)) ? String(cid) : 'E' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    examSheet_().appendRow([id, new Date(), safe_(name), w, c.q, '', '진행 중', "'" + today_()]);
    return { ok: true, id: id, q: c.q, left: c.n - used - 1 };
  } finally { lock.releaseLock(); }
}
function examEnd(name, pw, id, right) {
  if (!name || !pwOk_(name, pw)) return { ok: false };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const x = examRows_().find(r => r.id === String(id) && r.name === name); if (!x) return { ok: false };
    if (x.st !== '진행 중') return { ok: true, perfect: x.st.indexOf('만점') === 0, done: true };
    const r = Math.max(0, Math.min(x.q, Number(right) || 0)), perfect = r === x.q;
    examSheet_().getRange(x.row, 6, 1, 2).setValues([[r, perfect ? '만점' : '완료']]);
    return { ok: true, perfect: perfect, right: r, q: x.q };
  } finally { lock.releaseLock(); }
}
/* 학생: 내 평가 기록 (서버가 기준) */
function examMine(name, pw) {
  if (!name || isTeacher_(name)) return { ok: false };
  if (!pwOk_(name, pw)) return { ok: false, why: 'pw' };
  const L = examRows_(), c = examCfg_(), my = L.filter(x => x.name === name);
  return { ok: true, left: c.on ? Math.max(0, c.n - examUsed_(L, name)) : 0, ex: examPerf_(name, L),
    rows: my.slice(-30).map(x => ({ id: x.id, at: x.at instanceof Date ? Utilities.formatDate(x.at, 'Asia/Seoul', 'MM/dd HH:mm') : '', w: x.w, q: x.q, ok: x.ok, st: x.st })) };
}
/* 선생님: 확인해 보고 만점으로 처리 (제출이 끊겨 「진행 중」으로 남은 경우 등) */
function adminExamGrant(pin, id) { if (!pinOk_(pin)) return { ok: false };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try { const x = examRows_().find(r => r.id === String(id)); if (!x) return { ok: false };
    if (x.st.indexOf('만점') === 0) return { ok: true, n: 0 };
    examSheet_().getRange(x.row, 6, 1, 2).setValues([[x.q, '만점 (선생님 확인)']]); return { ok: true, n: 1 };
  } finally { lock.releaseLock(); }
}
function adminExam(pin) { if (!pinOk_(pin)) return { ok: false };
  return { ok: true, cfg: examCfg_(), today: today_(), rows: examRows_().slice(-600).map(x => ({ id: x.id, at: x.at instanceof Date ? Utilities.formatDate(x.at, 'Asia/Seoul', 'MM/dd HH:mm') : String(x.at || ''), name: x.name, w: x.w, q: x.q, ok: x.ok, st: x.st, day: x.day })) }; }
/* 선생님: 오늘 기회 다시 주기 (name이 '*'이면 반 전체). 이미 받은 징표는 그대로예요 */
function adminExamReset(pin, name) { if (!pinOk_(pin)) return { ok: false };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try { const t = today_(), sh = examSheet_(); let n = 0;
    examRows_().forEach(x => { if (x.day === t && (name === '*' || x.name === name) && x.st.indexOf('다시 기회') < 0) { sh.getRange(x.row, 7).setValue(x.st + ' (다시 기회)'); n++; } });
    return { ok: true, n: n }; } finally { lock.releaseLock(); }
}
/* ===== 📋 단원평가 (v5.3): 반 전체가 같은 시간에 보는 시험. 선생님이 시작·끝·점수 공개를 정해요 =====
 * 정답은 서버에만 있어요(학생 화면에는 정답이 가지 않아요). 학생마다 문제 순서와 보기 순서를 섞어요.
 * 답은 고를 때마다 저장되고, 시간이 지나면 저장된 답으로 자동 제출돼요. */
/* 단원평가 문제 묶음: 선생님 화면에서 단원을 고르면 그 단원으로 평가해요 (v2026-12-16: 5·6단원 추가) */
const UT_SETS = {
 u4: { t: '4단원 소수의 덧셈과 뺄셈', ch: {"2": "소수 두 자리 수", "3": "소수 세 자리 수", "4": "소수의 크기 비교", "5": "소수 사이의 관계", "6": "소수 한 자리 수의 덧셈", "7": "소수 한 자리 수의 뺄셈", "8": "소수 두 자리 수의 덧셈", "9": "소수 두 자리 수의 뺄셈"}, q: [{"c": 2, "t": "mc", "q": "0.01이 37개인 수는 어느 것인가요?", "o": ["3.7", "0.37", "37", "0.037", "3.07"], "a": 2, "u": "", "k": "0.01이 몇 개인지로 소수 두 자리 수 알기", "h": "0.01이 10개면 0.1이에요. 0.01이 37개면 얼마일지 생각해 보세요.", "s": "0.01이 37개 → 0.37", "dg": {"1": "0.1이 37개로 생각했어요", "4": "0.001이 37개로 생각했어요"}, "d": "중"}, {"c": 2, "t": "sa", "q": "2.45에서 숫자 4가 나타내는 수를 쓰세요.", "a": "0.4", "u": "", "k": "소수의 자릿값(소수 첫째 자리)", "h": "소수점 바로 오른쪽 자리를 소수 첫째 자리라고 해요. 그 자리의 숫자는 0.1이 몇 개인지를 나타내요.", "s": "2.45의 4는 소수 첫째 자리 → 0.4", "dg": {}, "d": "하"}, {"c": 3, "t": "mc", "q": "5.207을 바르게 읽은 것은 어느 것인가요?", "o": ["오 점 이백칠", "오 점 이공칠", "오 점 이영칠", "오 점 이십칠", "오백이십칠"], "a": 3, "u": "", "k": "소수 세 자리 수 읽기", "h": "소수점 아래 숫자는 하나씩 읽고, 0은 \"영\"이라고 읽어요.", "s": "5.207 → 오 점 이영칠", "dg": {"1": "소수점 아래를 자연수처럼 읽었어요", "2": "0을 \"공\"으로 읽었어요", "4": "0을 빼고 읽었어요"}, "d": "하"}, {"c": 3, "t": "sa", "q": "1 km 357 m는 몇 km인지 소수로 쓰세요.", "a": "1.357", "u": "km", "k": "m를 km로 나타내기", "h": "1 m는 0.001 km예요. 357 m는 몇 km일지 먼저 생각해 보세요.", "s": "357 m = 0.357 km → 1.357 km", "dg": {}, "d": "상"}, {"c": 4, "t": "mc", "q": "가장 큰 수는 어느 것인가요?", "o": ["0.8", "0.79", "0.801", "0.098", "0.81"], "a": 5, "u": "", "k": "소수의 크기 비교(자릿수가 다를 때)", "h": "소수 첫째 자리부터 차례로 비교해요. 자릿수가 많다고 큰 수는 아니에요.", "s": "0.81 = 0.810 > 0.801 > 0.8 > 0.79 > 0.098", "dg": {"3": "자릿수가 많으면 큰 수라고 생각했어요"}, "d": "중"}, {"c": 4, "t": "mc", "q": "두 수의 크기를 바르게 비교한 것은 어느 것인가요?", "o": ["4.52 &gt; 4.6", "0.3 &lt; 0.29", "1.07 &gt; 1.1", "2.5 = 2.50", "3.08 &gt; 3.8"], "a": 4, "u": "", "k": "소수의 크기 비교와 끝자리 0", "h": "소수 끝에 있는 0은 빼도 같은 수예요. 각 보기를 하나씩 따져 보세요.", "s": "2.5 = 2.50 (끝자리 0은 빼도 같음)", "dg": {}, "d": "중"}, {"c": 5, "t": "sa", "q": "0.27의 10배인 수를 쓰세요.", "a": "2.7", "u": "", "k": "소수의 10배", "h": "10배 하면 소수점이 오른쪽으로 한 칸 옮겨져요.", "s": "0.27 × 10 → 소수점 오른쪽 한 칸 → 2.7", "dg": {}, "d": "하"}, {"c": 5, "t": "mc", "q": "4의 <span class=\"fr\"><i>1</i><i>100</i></span>인 수는 어느 것인가요?", "o": ["0.4", "0.04", "0.004", "40", "400"], "a": 2, "u": "", "k": "소수의 1/100", "h": "1/100이 되면 소수점이 왼쪽으로 두 칸 옮겨져요.", "s": "4의 1/100 → 소수점 왼쪽 두 칸 → 0.04", "dg": {"1": "1/10로 생각했어요", "3": "1/1000로 생각했어요"}, "d": "중"}, {"c": 6, "t": "sa", "q": "계산을 하세요.<div class=\"eq\">0.6 + 0.8 =</div>", "a": "1.4", "u": "", "k": "받아올림이 있는 소수 한 자리 수의 덧셈", "h": "0.1이 몇 개와 몇 개인지 세어 보세요. 0.1이 10개면 1이에요.", "s": "0.1이 6 + 8 = 14개 → 1.4", "dg": {}, "d": "하"}, {"c": 6, "t": "mc", "q": "0.1이 47개인 수와 2.8의 합은 어느 것인가요?", "o": ["7.5", "6.5", "3.27", "75", "8.5"], "a": 1, "u": "", "k": "0.1이 몇 개인 수 알기와 소수 한 자리 수의 덧셈", "h": "0.1이 10개면 1이에요. 0.1이 47개인 수를 먼저 구해 보세요.", "s": "0.1이 47개 → 4.7, 4.7 + 2.8 = 7.5", "dg": {"2": "받아올림을 빠뜨렸어요", "3": "0.1이 47개를 0.47로 생각했어요", "4": "소수점을 빠뜨렸어요"}, "d": "중"}, {"c": 6, "t": "mc", "q": "어린이용 수영장의 물 깊이가 0.8 m예요. 물을 더 넣어서 0.5 m 더 깊어졌다면 물 깊이는 몇 m인가요?", "o": ["1.3 m", "0.13 m", "13 m", "0.3 m", "1.2 m"], "a": 1, "u": "", "k": "덧셈 문장제(물 깊이)", "h": "\"더 깊어졌다\"는 더하기일까요, 빼기일까요? 받아올림도 생각해요.", "s": "0.8 + 0.5 = 1.3 (m)", "dg": {"2": "소수점 자리를 잘못 찍었어요", "4": "더하기 대신 빼기를 했어요"}, "d": "중"}, {"c": 7, "t": "sa", "q": "계산을 하세요.<div class=\"eq\">1.2 − 0.5 =</div>", "a": "0.7", "u": "", "k": "받아내림이 있는 소수 한 자리 수의 뺄셈", "h": "1.2는 0.1이 12개예요. 0.5는 0.1이 몇 개일까요?", "s": "0.1이 12 − 5 = 7개 → 0.7", "dg": {}, "d": "하"}, {"c": 7, "t": "mc", "q": "8 − 2.4를 계산한 값은 어느 것인가요?", "o": ["5.6", "6.4", "6.6", "5.4", "10.4"], "a": 1, "u": "", "k": "자연수에서 소수 빼기", "h": "8은 8.0과 같아요. 소수점끼리 맞춰서 세로로 써 보세요.", "s": "8.0 − 2.4 = 5.6", "dg": {"2": "8에서 2만 빼고 0.4를 그대로 붙였어요", "5": "빼기 대신 더했어요"}, "d": "중"}, {"c": 7, "t": "mc", "q": "물병에 물이 2.5 L 있었어요. 그중에서 0.7 L를 마셨다면 남은 물은 몇 L인가요?", "o": ["1.8 L", "2.2 L", "1.2 L", "3.2 L", "1.7 L"], "a": 1, "u": "", "k": "뺄셈 문장제(남은 양)", "h": "\"마시고 남은 물\"은 더하기일까요, 빼기일까요?", "s": "2.5 − 0.7 = 1.8 (L)", "dg": {"2": "큰 숫자에서 작은 숫자를 거꾸로 뺐어요", "4": "빼기 대신 더했어요"}, "d": "중"}, {"c": 8, "t": "sa", "q": "계산을 하세요.<div class=\"eq\">0.35 + 0.47 =</div>", "a": "0.82", "u": "", "k": "받아올림이 있는 소수 두 자리 수의 덧셈", "h": "소수 둘째 자리끼리 더해서 10이 넘으면 첫째 자리로 받아올려요.", "s": "0.35 + 0.47 = 0.82", "dg": {}, "d": "중"}, {"c": 8, "t": "mc", "q": "2.46 + 1.8을 계산한 값은 어느 것인가요?", "o": ["2.64", "4.26", "3.26", "4.16", "2.82"], "a": 2, "u": "", "k": "자릿수가 다른 소수의 덧셈", "h": "1.8은 1.80과 같아요. 소수점끼리 맞춰서 세로로 써 보세요.", "s": "2.46 + 1.80 = 4.26", "dg": {"1": "소수점이 아니라 끝자리를 맞춰서 더했어요", "3": "받아올림을 빠뜨렸어요"}, "d": "상"}, {"c": 8, "t": "mc", "q": "오늘 오전에 1.25 km, 오후에 1.18 km를 걸었어요. 오늘 걸은 거리는 모두 몇 km인가요?", "o": ["2.43 km", "2.33 km", "1.43 km", "2.53 km", "0.07 km"], "a": 1, "u": "", "k": "덧셈 문장제(걸은 거리)", "h": "\"모두 몇\"은 더하기일까요, 빼기일까요? 소수점끼리 맞춰서 계산해요.", "s": "1.25 + 1.18 = 2.43 (km)", "dg": {"2": "받아올림을 빠뜨렸어요", "5": "더하기 대신 빼기를 했어요"}, "d": "상"}, {"c": 9, "t": "sa", "q": "계산을 하세요.<div class=\"eq\">0.93 − 0.48 =</div>", "a": "0.45", "u": "", "k": "받아내림이 있는 소수 두 자리 수의 뺄셈", "h": "둘째 자리에서 뺄 수 없으면 첫째 자리에서 받아내려요.", "s": "0.93 − 0.48 = 0.45", "dg": {}, "d": "중"}, {"c": 9, "t": "mc", "q": "5.2 − 1.36을 계산한 값은 어느 것인가요?", "o": ["3.84", "4.16", "3.94", "4.84", "6.56"], "a": 1, "u": "", "k": "자릿수가 다른 소수의 뺄셈", "h": "5.2는 5.20과 같아요. 소수점끼리 맞춰서 세로로 써 보세요.", "s": "5.20 − 1.36 = 3.84", "dg": {"2": "큰 숫자에서 작은 숫자를 거꾸로 뺐어요", "3": "받아내림한 뒤 앞자리에서 1을 빼지 않았어요", "4": "받아내림한 뒤 앞자리에서 1을 빼지 않았어요", "5": "빼기 대신 더했어요"}, "d": "상"}, {"c": 9, "t": "sa", "q": "4.2 kg이던 가방의 무게가 1.65 kg 줄었어요. 지금 가방의 무게는 몇 kg인가요?", "a": "2.55", "u": "kg", "k": "뺄셈 문장제(줄어든 무게)", "h": "\"줄었다\"는 빼기예요. 4.2는 4.20과 같아요.", "s": "4.20 − 1.65 = 2.55 (kg)", "dg": {}, "d": "상"}] },
 u5: {"t": "5단원 다각형", "ch": {"2": "다각형", "3": "다각형의 이름", "4": "정다각형", "5": "대각선", "6": "모양 만들기", "7": "모양 채우기"}, "q": [{"c": 2, "t": "mc", "q": "다각형은 어느 것인가요?{{F0}}", "a": 3, "u": "", "k": "다각형 알아보기", "h": "선분으로만 둘러싸인 도형을 찾아요. 곡선이 있거나 열려 있으면 다각형이 아니에요.", "s": "㉰만 선분으로만 둘러싸여 있어요.", "dg": {"2": "열려 있는 도형은 다각형이 아니에요", "4": "곡선이 있는 도형은 다각형이 아니에요"}, "d": "하", "o": ["㉮", "㉯", "㉰", "㉱", "㉲"]}, {"c": 3, "t": "mc", "q": "변이 7개인 다각형의 이름은 무엇인가요?", "a": 3, "u": "", "k": "다각형의 이름", "h": "다각형은 변의 수에 따라 이름을 붙여요.", "s": "변이 7개 → 칠각형", "dg": {}, "d": "하", "o": ["오각형", "육각형", "칠각형", "팔각형", "구각형"]}, {"c": 3, "t": "sa", "q": "팔각형의 꼭짓점은 몇 개인가요?", "a": 8, "u": "개", "k": "변의 수와 꼭짓점의 수", "h": "다각형은 변의 수와 꼭짓점의 수가 같아요.", "s": "팔각형 → 꼭짓점 8개", "dg": {}, "d": "하"}, {"c": 4, "t": "mc", "q": "정다각형을 바르게 설명한 것은 어느 것인가요?", "a": 3, "u": "", "k": "정다각형의 뜻", "h": "변의 길이와 각의 크기를 모두 생각해요.", "s": "변의 길이가 모두 같고 각의 크기가 모두 같은 다각형", "dg": {"1": "각의 크기도 모두 같아야 해요", "2": "변의 길이도 모두 같아야 해요", "4": "마름모는 각의 크기가 모두 같지 않아요", "5": "직사각형은 변의 길이가 모두 같지 않아요"}, "d": "하", "o": ["변의 길이가 모두 같으면 정다각형이에요.", "각의 크기가 모두 같으면 정다각형이에요.", "변의 길이가 모두 같고, 각의 크기가 모두 같은 다각형이에요.", "마름모는 정다각형이에요.", "직사각형은 정다각형이에요."]}, {"c": 5, "t": "mc", "q": "대각선을 바르게 설명한 것은 어느 것인가요?", "a": 2, "u": "", "k": "대각선의 뜻", "h": "변과 대각선이 어떻게 다른지 생각해요.", "s": "서로 이웃하지 않는 두 꼭짓점을 이은 선분", "dg": {"1": "이웃한 두 꼭짓점을 이은 선분은 변이에요"}, "d": "하", "o": ["이웃한 두 꼭짓점을 이은 선분", "서로 이웃하지 않는 두 꼭짓점을 이은 선분", "꼭짓점과 변의 가운데를 이은 선분", "다각형에서 가장 긴 변", "다각형의 둘레"]}, {"c": 2, "t": "mc", "q": "이 도형이 다각형이 아닌 까닭은 무엇인가요?{{F1}}", "a": 1, "u": "", "k": "다각형이 아닌 까닭", "h": "다각형은 선분으로만 둘러싸여 있어야 해요.", "s": "곡선이 있어서 다각형이 아니에요.", "dg": {}, "d": "중", "o": ["곡선이 있어서", "변이 4개라서", "꼭짓점이 있어서", "색칠이 되어 있어서", "크기가 작아서"]}, {"c": 3, "t": "mc", "q": "이 도형의 이름은 무엇인가요?{{F2}}", "a": 2, "u": "", "k": "도형을 보고 다각형의 이름 알기", "h": "변의 수를 하나씩 세어 보세요.", "s": "변이 6개 → 육각형", "dg": {"4": "변의 길이가 모두 같지 않아서 정육각형이 아니에요"}, "d": "중", "o": ["오각형", "육각형", "칠각형", "정육각형", "팔각형"]}, {"c": 4, "t": "sa", "q": "한 변의 길이가 9 cm인 정육각형이 있어요. 모든 변의 길이의 합은 몇 cm인가요?", "a": 54, "u": "cm", "k": "정다각형의 둘레", "h": "정육각형은 변이 6개이고 길이가 모두 같아요.", "s": "9 × 6 = 54 (cm)", "dg": {}, "d": "중"}, {"c": 4, "t": "sa", "q": "모든 변의 길이의 합이 88 cm인 정팔각형이 있어요. 한 변의 길이는 몇 cm인가요?", "a": 11, "u": "cm", "k": "정다각형의 한 변의 길이", "h": "정팔각형은 변이 8개이고 길이가 모두 같아요.", "s": "88 ÷ 8 = 11 (cm)", "dg": {}, "d": "중"}, {"c": 4, "t": "mc", "q": "정오각형의 한 각의 크기는 108°예요. 다섯 각의 크기의 합은 몇 도인가요?", "a": 4, "u": "", "k": "정다각형의 각의 크기", "h": "정다각형은 각의 크기가 모두 같아요.", "s": "108° × 5 = 540°", "dg": {"1": "한 각의 크기만 썼어요", "3": "네 각만 더했어요"}, "d": "중", "o": ["108°", "360°", "432°", "540°", "600°"]}, {"c": 5, "t": "sa", "q": "육각형에 그을 수 있는 대각선은 모두 몇 개인가요?", "a": 9, "u": "개", "k": "대각선의 수", "h": "한 꼭짓점에서 그을 수 있는 대각선을 먼저 세어 보세요. 같은 대각선을 두 번 세지 않게 조심해요.", "s": "한 꼭짓점에서 3개씩, 겹치는 것을 빼면 모두 9개", "dg": {}, "d": "중"}, {"c": 5, "t": "mc", "q": "두 대각선의 길이가 같고, 두 대각선이 서로 수직으로 만나는 사각형은 어느 것인가요?", "a": 5, "u": "", "k": "사각형의 대각선의 성질", "h": "길이가 같은 사각형과 수직으로 만나는 사각형을 각각 떠올려 보세요.", "s": "정사각형은 두 대각선의 길이가 같고 서로 수직으로 만나요.", "dg": {"3": "마름모는 두 대각선의 길이가 같지 않아요", "4": "직사각형은 두 대각선이 수직으로 만나지 않아요"}, "d": "중", "o": ["사다리꼴", "평행사변형", "마름모", "직사각형", "정사각형"]}, {"c": 5, "t": "sa", "q": "직사각형 ㄱㄴㄷㄹ에서 대각선 ㄱㄷ의 길이가 13 cm예요. 대각선 ㄴㄹ의 길이는 몇 cm인가요?{{F3}}", "a": 13, "u": "cm", "k": "직사각형의 대각선", "h": "직사각형은 두 대각선의 길이가 같아요.", "s": "두 대각선의 길이가 같아서 13 cm", "dg": {}, "d": "중"}, {"c": 6, "t": "mc", "q": "정삼각형 모양 조각 3개를 겹치지 않게 이어 붙여 만들 수 있는 모양은 어느 것인가요?", "a": 3, "u": "", "k": "모양 조각으로 모양 만들기", "h": "정삼각형 2개, 3개, 6개로 만들 수 있는 모양을 떠올려 보세요.", "s": "정삼각형 3개 → 사다리꼴", "dg": {"2": "정삼각형 2개로 만드는 모양이에요", "4": "정삼각형 6개로 만드는 모양이에요"}, "d": "중", "o": ["정사각형", "평행사변형", "사다리꼴", "정육각형", "마름모"]}, {"c": 7, "t": "sa", "q": "정육각형 모양을 평행사변형 모양 조각으로만 빈틈없이 채우려면 몇 개가 필요한가요?", "a": 3, "u": "개", "k": "모양 조각으로 모양 채우기", "h": "평행사변형 1개는 정삼각형 2개, 정육각형은 정삼각형 6개와 같아요.", "s": "6 ÷ 2 = 3 (개)", "dg": {}, "d": "중"}, {"c": 4, "t": "mc", "q": "길이가 60 cm인 철사를 남김없이 사용하여 한 변이 10 cm인 정다각형을 만들었어요. 이 정다각형의 이름은 무엇인가요?", "a": 2, "u": "", "k": "정다각형의 변의 수 구하기", "h": "철사의 길이를 한 변의 길이로 나누면 변의 수를 알 수 있어요.", "s": "60 ÷ 10 = 6 → 정육각형", "dg": {}, "d": "상", "o": ["정오각형", "정육각형", "정칠각형", "정팔각형", "정사각형"]}, {"c": 5, "t": "sa", "q": "칠각형의 한 꼭짓점에서 그을 수 있는 대각선은 몇 개인가요?", "a": 4, "u": "개", "k": "한 꼭짓점에서 그을 수 있는 대각선", "h": "자기 자신과 이웃한 두 꼭짓점에는 대각선을 그을 수 없어요.", "s": "7 − 3 = 4 (개)", "dg": {}, "d": "상"}, {"c": 5, "t": "mc", "q": "다음 조건을 모두 만족하는 도형은 어느 것인가요?<div class=\"eq\" style=\"text-align:left;font-size:16px;line-height:1.7\">· 변의 길이가 모두 같아요.<br>· 각의 크기가 모두 같아요.<br>· 대각선을 모두 그으면 5개예요.</div>", "a": 2, "u": "", "k": "조건에 맞는 정다각형 찾기", "h": "대각선이 5개인 다각형부터 찾아보세요.", "s": "대각선 5개 → 오각형, 변과 각이 모두 같으니 정오각형", "dg": {"4": "변의 길이와 각의 크기가 모두 같아야 해요"}, "d": "상", "o": ["정사각형", "정오각형", "정육각형", "오각형", "정삼각형"]}, {"c": 7, "t": "sa", "q": "정육각형 2개를 사다리꼴 모양 조각과 정삼각형 모양 조각으로 빈틈없이 채웠어요. 사다리꼴 조각을 3개 사용했다면 정삼각형 조각은 몇 개 사용했나요?", "a": 3, "u": "개", "k": "여러 가지 조각으로 모양 채우기", "h": "정육각형 1개 = 정삼각형 6개, 사다리꼴 1개 = 정삼각형 3개예요.", "s": "6 × 2 = 12, 3 × 3 = 9, 12 − 9 = 3 (개)", "dg": {}, "d": "상"}, {"c": 4, "t": "sa", "q": "한 변이 6 cm인 정삼각형 4개의 변의 길이를 모두 더한 것과 같은 길이의 철사가 있어요. 이 철사를 남김없이 사용하여 정팔각형을 만들면 한 변은 몇 cm인가요?", "a": 9, "u": "cm", "k": "정다각형의 둘레 활용", "h": "먼저 철사의 길이를 구해 보세요.", "s": "6 × 3 × 4 = 72, 72 ÷ 8 = 9 (cm)", "dg": {}, "d": "상"}]},
 u6: {"t": "6단원 꺾은선그래프", "ch": {"2": "꺾은선그래프 알아보기", "3": "꺾은선그래프 읽기", "4": "꺾은선그래프로 나타내기", "5": "알맞은 그래프", "8": "꺾은선그래프 활용"}, "q": [{"c": 2, "t": "mc", "q": "연속적으로 변화하는 양을 점으로 표시하고, 그 점들을 선분으로 이어 그린 그래프는 무엇인가요?", "a": 3, "u": "", "k": "꺾은선그래프의 뜻", "h": "점과 선분으로 나타낸 그래프예요.", "s": "꺾은선그래프", "dg": {}, "d": "하", "o": ["막대그래프", "그림그래프", "꺾은선그래프", "표", "그림일기"]}, {"c": 2, "t": "mc", "q": "꺾은선그래프의 가로는 무엇을 나타내나요?{{F4}}", "a": 2, "u": "", "k": "꺾은선그래프의 가로와 세로", "h": "그래프 아래쪽에 쓰인 것을 보세요.", "s": "가로는 시각을 나타내요.", "dg": {"1": "기온은 세로가 나타내요"}, "d": "하", "o": ["기온", "시각", "날짜", "학생 수", "교실"]}, {"c": 2, "t": "sa", "q": "[교실의 기온] 그래프에서 세로 눈금 한 칸은 몇 ℃를 나타내나요?{{F4}}", "a": 1, "u": "℃", "k": "세로 눈금 한 칸의 크기", "h": "눈금 5칸이 몇 ℃인지 먼저 보세요.", "s": "5칸이 5℃ → 한 칸은 1℃", "dg": {}, "d": "하"}, {"c": 3, "t": "sa", "q": "[교실의 기온] 그래프에서 11시의 기온은 몇 ℃인가요?{{F4}}", "a": 20, "u": "℃", "k": "꺾은선그래프 읽기", "h": "11시의 점에서 왼쪽 눈금을 읽어요.", "s": "11시 → 20℃", "dg": {}, "d": "하"}, {"c": 5, "t": "mc", "q": "꺾은선그래프로 나타내기에 가장 알맞은 자료는 어느 것인가요?", "a": 3, "u": "", "k": "꺾은선그래프로 나타내기 알맞은 자료", "h": "시간이 지나면서 변하는 자료를 찾아보세요.", "s": "날짜별 강낭콩의 키", "dg": {}, "d": "하", "o": ["반별 학생 수", "좋아하는 과일별 학생 수", "날짜별 강낭콩의 키", "마을별 나무의 수", "혈액형별 학생 수"]}, {"c": 3, "t": "mc", "q": "[교실의 기온] 그래프에서 기온이 가장 많이 오른 때는 언제인가요?{{F4}}", "a": 2, "u": "", "k": "변화가 가장 큰 때 찾기", "h": "선분이 가장 많이 기울어진 곳을 찾아요.", "s": "10시와 11시 사이에 3℃ 올랐어요.", "dg": {"4": "이때는 기온이 내려갔어요"}, "d": "중", "o": ["9시와 10시 사이", "10시와 11시 사이", "11시와 12시 사이", "12시와 1시 사이", "변하지 않았어요"]}, {"c": 3, "t": "mc", "q": "[교실의 기온] 그래프에서 기온이 내려간 때는 언제인가요?{{F4}}", "a": 4, "u": "", "k": "줄어든 때 찾기", "h": "선분이 오른쪽 아래로 내려간 곳을 찾아요.", "s": "12시와 1시 사이에 1℃ 내려갔어요.", "dg": {}, "d": "중", "o": ["9시와 10시 사이", "10시와 11시 사이", "11시와 12시 사이", "12시와 1시 사이", "변하지 않았어요"]}, {"c": 3, "t": "mc", "q": "꺾은선그래프에 물결선을 넣는 까닭은 무엇인가요?", "a": 1, "u": "", "k": "물결선을 넣는 까닭", "h": "물결선 아래의 눈금을 생각해 보세요.", "s": "필요 없는 부분을 줄여서 변화하는 모습을 잘 보이게 하려고", "dg": {}, "d": "중", "o": ["필요 없는 부분을 줄여서 변화를 잘 보이게 하려고", "그래프를 예쁘게 꾸미려고", "값을 실제보다 크게 보이게 하려고", "0을 나타내려고", "가로 눈금을 줄이려고"]}, {"c": 3, "t": "sa", "q": "강낭콩의 키를 이틀마다 재어 나타냈어요. 4일에 강낭콩의 키는 약 몇 cm였을까요?{{F5}}", "a": 6, "u": "cm", "k": "두 점 사이의 값 어림하기", "h": "4일은 3일과 5일의 한가운데 날이에요.", "s": "3일 4 cm, 5일 8 cm → 가운데 약 6 cm", "dg": {}, "d": "중"}, {"c": 3, "t": "sa", "q": "[강낭콩의 키] 그래프에서 1일부터 9일까지 강낭콩은 몇 cm 자랐나요?{{F5}}", "a": 13, "u": "cm", "k": "처음과 끝의 차 구하기", "h": "1일과 9일의 키를 읽어 빼요.", "s": "15 − 2 = 13 (cm)", "dg": {}, "d": "중"}, {"c": 4, "t": "mc", "q": "꺾은선그래프를 그리는 순서로 알맞은 것은 어느 것인가요?", "a": 1, "u": "", "k": "꺾은선그래프 그리는 순서", "h": "무엇을 나타낼지 정한 다음 눈금을 정해요. 제목은 마지막에 써요.", "s": "가로·세로 정하기 → 눈금 정하기 → 점 찍고 선분 잇기 → 제목 쓰기", "dg": {}, "d": "중", "o": ["가로·세로 정하기 → 눈금 정하기 → 점 찍고 선분 잇기 → 제목 쓰기", "눈금 정하기 → 가로·세로 정하기 → 제목 쓰기 → 점 찍고 선분 잇기", "점 찍고 선분 잇기 → 가로·세로 정하기 → 눈금 정하기 → 제목 쓰기", "제목 쓰기 → 점 찍고 선분 잇기 → 눈금 정하기 → 가로·세로 정하기", "가로·세로 정하기 → 점 찍고 선분 잇기 → 눈금 정하기 → 제목 쓰기"]}, {"c": 4, "t": "sa", "q": "월별로 모은 재활용품의 양이에요. 세로 눈금 한 칸을 1 kg으로 하여 꺾은선그래프로 나타내려면 세로 눈금은 적어도 몇 칸이 필요한가요?<table style=\"border-collapse:collapse;margin:6px auto;font-size:15px\"><tr><th style=\"border:1px solid #888;padding:3px 6px\">월</th><td style=\"border:1px solid #888;padding:3px 6px\">7월</td><td style=\"border:1px solid #888;padding:3px 6px\">8월</td><td style=\"border:1px solid #888;padding:3px 6px\">9월</td><td style=\"border:1px solid #888;padding:3px 6px\">10월</td><td style=\"border:1px solid #888;padding:3px 6px\">11월</td></tr><tr><th style=\"border:1px solid #888;padding:3px 6px\">양(kg)</th><td style=\"border:1px solid #888;padding:3px 6px\">24</td><td style=\"border:1px solid #888;padding:3px 6px\">12</td><td style=\"border:1px solid #888;padding:3px 6px\">21</td><td style=\"border:1px solid #888;padding:3px 6px\">15</td><td style=\"border:1px solid #888;padding:3px 6px\">19</td></tr></table>", "a": 24, "u": "칸", "k": "세로 눈금의 칸 수 정하기", "h": "가장 큰 값까지 나타낼 수 있어야 해요.", "s": "가장 큰 값 24 kg → 24칸", "dg": {}, "d": "중"}, {"c": 4, "t": "mc", "q": "해마다 입학생 수를 꺾은선그래프로 나타내려고 해요. 물결선을 넣는다면 어디에 넣는 것이 좋을까요?<table style=\"border-collapse:collapse;margin:6px auto;font-size:15px\"><tr><th style=\"border:1px solid #888;padding:3px 6px\">연도</th><td style=\"border:1px solid #888;padding:3px 6px\">2020</td><td style=\"border:1px solid #888;padding:3px 6px\">2021</td><td style=\"border:1px solid #888;padding:3px 6px\">2022</td><td style=\"border:1px solid #888;padding:3px 6px\">2023</td><td style=\"border:1px solid #888;padding:3px 6px\">2024</td></tr><tr><th style=\"border:1px solid #888;padding:3px 6px\">학생 수(명)</th><td style=\"border:1px solid #888;padding:3px 6px\">248</td><td style=\"border:1px solid #888;padding:3px 6px\">245</td><td style=\"border:1px solid #888;padding:3px 6px\">241</td><td style=\"border:1px solid #888;padding:3px 6px\">236</td><td style=\"border:1px solid #888;padding:3px 6px\">230</td></tr></table>", "a": 1, "u": "", "k": "물결선을 넣을 곳 정하기", "h": "자료 값이 모두 얼마보다 큰지 보세요.", "s": "0명과 230명 사이", "dg": {}, "d": "중", "o": ["0명과 230명 사이", "230명과 240명 사이", "240명과 250명 사이", "250명보다 위", "물결선이 필요 없어요"]}, {"c": 5, "t": "mc", "q": "막대그래프로 나타내기에 더 알맞은 자료는 어느 것인가요?", "a": 4, "u": "", "k": "알맞은 그래프 고르기", "h": "종류별로 비교하는 자료를 찾아보세요.", "s": "좋아하는 운동별 학생 수", "dg": {}, "d": "중", "o": ["시각별 운동장의 기온", "연도별 나의 키", "월별 강아지의 무게", "좋아하는 운동별 학생 수", "날짜별 강낭콩의 키"]}, {"c": 5, "t": "mc", "q": "자료를 조사하여 그래프로 나타내는 순서로 알맞은 것은 어느 것인가요?", "a": 2, "u": "", "k": "자료를 조사하여 나타내는 순서", "h": "무엇을 조사할지부터 정해요.", "s": "조사 주제 정하기 → 자료 조사하기 → 표로 정리하기 → 그래프 그리기", "dg": {}, "d": "중", "o": ["자료 조사하기 → 조사 주제 정하기 → 그래프 그리기 → 표로 정리하기", "조사 주제 정하기 → 자료 조사하기 → 표로 정리하기 → 그래프 그리기", "표로 정리하기 → 자료 조사하기 → 조사 주제 정하기 → 그래프 그리기", "그래프 그리기 → 표로 정리하기 → 자료 조사하기 → 조사 주제 정하기", "조사 주제 정하기 → 그래프 그리기 → 자료 조사하기 → 표로 정리하기"]}, {"c": 3, "t": "mc", "q": "1인당 하루 물 사용량이 변하지 않은 때는 언제인가요?{{F6}}", "a": 2, "u": "", "k": "변하지 않은 때 찾기", "h": "세로 눈금 한 칸은 2 L예요. 선분이 옆으로 반듯한 곳을 찾아요.", "s": "2015년과 2017년 사이 (284 L로 같아요)", "dg": {}, "d": "상", "o": ["2013년과 2015년 사이", "2015년과 2017년 사이", "2017년과 2019년 사이", "2019년과 2021년 사이", "변하지 않은 때가 없어요"]}, {"c": 8, "t": "sa", "q": "[1인당 하루 물 사용량] 그래프에서 2019년부터 2021년까지 늘어난 만큼 2023년까지 또 늘어난다면, 2023년의 물 사용량은 약 몇 L일까요?{{F6}}", "a": 306, "u": "L", "k": "꺾은선그래프로 앞으로 예상하기", "h": "2019년과 2021년의 차를 먼저 구해 보세요.", "s": "298 − 290 = 8, 298 + 8 = 306 (L)", "dg": {}, "d": "상"}, {"c": 3, "t": "sa", "q": "산불이 가장 많이 난 해와 가장 적게 난 해의 산불 횟수의 차는 몇 번인가요?{{F7}}", "a": 80, "u": "번", "k": "가장 큰 값과 가장 작은 값의 차", "h": "세로 눈금 한 칸은 20번이에요.", "s": "180 − 100 = 80 (번)", "dg": {}, "d": "상"}, {"c": 4, "t": "mc", "q": "표를 보고 꺾은선그래프를 그렸는데 한 곳에 점을 잘못 찍었어요. 잘못 찍은 때는 언제인가요?<table style=\"border-collapse:collapse;margin:6px auto;font-size:15px\"><tr><th style=\"border:1px solid #888;padding:3px 6px\">월</th><td style=\"border:1px solid #888;padding:3px 6px\">3월</td><td style=\"border:1px solid #888;padding:3px 6px\">4월</td><td style=\"border:1px solid #888;padding:3px 6px\">5월</td><td style=\"border:1px solid #888;padding:3px 6px\">6월</td><td style=\"border:1px solid #888;padding:3px 6px\">7월</td></tr><tr><th style=\"border:1px solid #888;padding:3px 6px\">무게(kg)</th><td style=\"border:1px solid #888;padding:3px 6px\">4</td><td style=\"border:1px solid #888;padding:3px 6px\">6</td><td style=\"border:1px solid #888;padding:3px 6px\">7</td><td style=\"border:1px solid #888;padding:3px 6px\">9</td><td style=\"border:1px solid #888;padding:3px 6px\">10</td></tr></table>{{F8}}", "a": 3, "u": "", "k": "표와 그래프 비교하기", "h": "표의 값과 점의 높이를 차례로 비교해요.", "s": "5월은 7 kg인데 8 kg에 점을 찍었어요.", "dg": {}, "d": "상", "o": ["3월", "4월", "5월", "6월", "7월"]}, {"c": 3, "t": "mc", "q": "[강낭콩의 키] 그래프를 보고 <b>잘못</b> 말한 것은 어느 것인가요?{{F5}}", "a": 5, "u": "", "k": "꺾은선그래프 해석하기", "h": "보기를 하나씩 그래프와 비교해 보세요.", "s": "9일의 키는 15 cm예요.", "dg": {}, "d": "상", "o": ["강낭콩의 키는 계속 자랐어요.", "5일과 7일 사이에 2 cm 자랐어요.", "7일과 9일 사이에 가장 많이 자랐어요.", "3일의 키는 4 cm예요.", "9일의 키는 14 cm예요."]}]}
};
/* 문제 그림(같은 그림을 여러 문제에서 써요) */
const UT_FIG = {"F0": "<svg viewBox=\"0 0 450 110\" width=\"420\" style=\"max-width:100%;height:auto;display:block;margin:6px auto\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"20\" y=\"14\" font-size=\"15\" fill=\"#3a4bb5\" text-anchor=\"middle\" dominant-baseline=\"central\">㉮</text><circle cx=\"50\" cy=\"68\" r=\"30\" fill=\"#d0ebff\" stroke=\"#2b2d42\" stroke-width=\"2.5\"/><text x=\"110\" y=\"14\" font-size=\"15\" fill=\"#3a4bb5\" text-anchor=\"middle\" dominant-baseline=\"central\">㉯</text><polyline points=\"140,36 170.4,58.1 158.8,93.9 121.2,93.9 109.6,58.1\" fill=\"none\" stroke=\"#2b2d42\" stroke-width=\"2.5\"/><text x=\"200\" y=\"14\" font-size=\"15\" fill=\"#3a4bb5\" text-anchor=\"middle\" dominant-baseline=\"central\">㉰</text><polygon points=\"200,50 238,38 262,66 248,98 204,94 194,70\" fill=\"#d3f9d8\" stroke=\"#2b2d42\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"290\" y=\"14\" font-size=\"15\" fill=\"#3a4bb5\" text-anchor=\"middle\" dominant-baseline=\"central\">㉱</text><path d=\"M342.6,45.4 L342.6,90.6 L297.4,90.6 Q276,100 297.4,45.4 Z\" fill=\"#ffdeeb\" stroke=\"#2b2d42\" stroke-width=\"2.5\"/><text x=\"380\" y=\"14\" font-size=\"15\" fill=\"#3a4bb5\" text-anchor=\"middle\" dominant-baseline=\"central\">㉲</text><ellipse cx=\"410\" cy=\"68\" rx=\"34\" ry=\"24\" fill=\"#fff3bf\" stroke=\"#2b2d42\" stroke-width=\"2.5\"/></svg>", "F1": "<svg viewBox=\"0 0 220 140\" width=\"200\" style=\"max-width:100%;height:auto;display:block;margin:6px auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M110,15 L162.3,53 L142.3,114.5 L77.7,114.5 Q30,140 57.7,53 Z\" fill=\"#d3f9d8\" stroke=\"#2b2d42\" stroke-width=\"2.5\"/></svg>", "F2": "<svg viewBox=\"0 0 220 145\" width=\"200\" style=\"max-width:100%;height:auto;display:block;margin:6px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"60,30 140,18 190,60 170,118 90,128 36,84\" fill=\"#e5dbff\" stroke=\"#2b2d42\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"60\" cy=\"30\" r=\"4\" fill=\"#2b2d42\"/><circle cx=\"140\" cy=\"18\" r=\"4\" fill=\"#2b2d42\"/><circle cx=\"190\" cy=\"60\" r=\"4\" fill=\"#2b2d42\"/><circle cx=\"170\" cy=\"118\" r=\"4\" fill=\"#2b2d42\"/><circle cx=\"90\" cy=\"128\" r=\"4\" fill=\"#2b2d42\"/><circle cx=\"36\" cy=\"84\" r=\"4\" fill=\"#2b2d42\"/></svg>", "F3": "<svg viewBox=\"0 0 240 135\" width=\"240\" style=\"max-width:100%;height:auto;display:block;margin:6px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"30,25 210,25 210,115 30,115\" fill=\"#d0ebff\" stroke=\"#2b2d42\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"30\" y1=\"25\" x2=\"210\" y2=\"115\" stroke=\"#e63946\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"210\" y1=\"25\" x2=\"30\" y2=\"115\" stroke=\"#e63946\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"18\" y=\"18\" font-size=\"15\" fill=\"#2b2d42\" text-anchor=\"middle\" dominant-baseline=\"central\">ㄱ</text><text x=\"222\" y=\"18\" font-size=\"15\" fill=\"#2b2d42\" text-anchor=\"middle\" dominant-baseline=\"central\">ㄴ</text><text x=\"222\" y=\"124\" font-size=\"15\" fill=\"#2b2d42\" text-anchor=\"middle\" dominant-baseline=\"central\">ㄷ</text><text x=\"18\" y=\"124\" font-size=\"15\" fill=\"#2b2d42\" text-anchor=\"middle\" dominant-baseline=\"central\">ㄹ</text><text x=\"150\" y=\"55\" font-size=\"14\" fill=\"#e63946\" text-anchor=\"middle\" dominant-baseline=\"central\">13 cm</text></svg>", "F4": "<svg viewBox=\"0 0 400 250\" width=\"340\" style=\"max-width:100%;height:auto;display:block;margin:6px auto\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"15\" font-size=\"16\" fill=\"#364fc7\" text-anchor=\"middle\" dominant-baseline=\"central\">교실의 기온</text><line x1=\"50\" y1=\"192\" x2=\"386\" y2=\"192\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"192\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">10</text><line x1=\"50\" y1=\"181.9\" x2=\"386\" y2=\"181.9\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"171.7\" x2=\"386\" y2=\"171.7\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"161.6\" x2=\"386\" y2=\"161.6\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"151.5\" x2=\"386\" y2=\"151.5\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"141.3\" x2=\"386\" y2=\"141.3\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"141.3\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">15</text><line x1=\"50\" y1=\"131.2\" x2=\"386\" y2=\"131.2\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"121.1\" x2=\"386\" y2=\"121.1\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"110.9\" x2=\"386\" y2=\"110.9\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"100.8\" x2=\"386\" y2=\"100.8\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"90.7\" x2=\"386\" y2=\"90.7\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"90.7\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">20</text><line x1=\"50\" y1=\"80.5\" x2=\"386\" y2=\"80.5\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"70.4\" x2=\"386\" y2=\"70.4\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"60.3\" x2=\"386\" y2=\"60.3\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"50.1\" x2=\"386\" y2=\"50.1\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"40\" x2=\"386\" y2=\"40\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"40\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">25</text><text x=\"83.6\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">9시</text><text x=\"150.8\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">10시</text><text x=\"218\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">11시</text><text x=\"285.2\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">12시</text><text x=\"352.4\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">1시</text><line x1=\"50\" y1=\"34\" x2=\"50\" y2=\"210\" stroke=\"#2b2d42\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"210\" x2=\"386\" y2=\"210\" stroke=\"#2b2d42\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"33\" y=\"210\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">0</text><path d=\"M42,205 q4,-6 8,0 t8,0 M42,199 q4,-6 8,0 t8,0\" fill=\"none\" stroke=\"#e63946\" stroke-width=\"2\"/><text x=\"22\" y=\"26\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">(℃)</text><text x=\"376\" y=\"239\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">(시각)</text><line x1=\"83.6\" y1=\"141.3\" x2=\"150.8\" y2=\"121.1\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"150.8\" y1=\"121.1\" x2=\"218\" y2=\"90.7\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"90.7\" x2=\"285.2\" y2=\"70.4\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"285.2\" y1=\"70.4\" x2=\"352.4\" y2=\"80.5\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"83.6\" cy=\"141.3\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"150.8\" cy=\"121.1\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"218\" cy=\"90.7\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"285.2\" cy=\"70.4\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"352.4\" cy=\"80.5\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/></svg>", "F5": "<svg viewBox=\"0 0 400 250\" width=\"340\" style=\"max-width:100%;height:auto;display:block;margin:6px auto\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"15\" font-size=\"16\" fill=\"#364fc7\" text-anchor=\"middle\" dominant-baseline=\"central\">강낭콩의 키</text><line x1=\"50\" y1=\"210\" x2=\"386\" y2=\"210\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"210\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">0</text><line x1=\"50\" y1=\"201.5\" x2=\"386\" y2=\"201.5\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"193\" x2=\"386\" y2=\"193\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"184.5\" x2=\"386\" y2=\"184.5\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"176\" x2=\"386\" y2=\"176\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"167.5\" x2=\"386\" y2=\"167.5\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"167.5\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><line x1=\"50\" y1=\"159\" x2=\"386\" y2=\"159\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"150.5\" x2=\"386\" y2=\"150.5\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"142\" x2=\"386\" y2=\"142\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"133.5\" x2=\"386\" y2=\"133.5\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"125\" x2=\"386\" y2=\"125\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"125\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">10</text><line x1=\"50\" y1=\"116.5\" x2=\"386\" y2=\"116.5\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"108\" x2=\"386\" y2=\"108\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"99.5\" x2=\"386\" y2=\"99.5\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"91\" x2=\"386\" y2=\"91\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"82.5\" x2=\"386\" y2=\"82.5\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"82.5\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">15</text><line x1=\"50\" y1=\"74\" x2=\"386\" y2=\"74\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"65.5\" x2=\"386\" y2=\"65.5\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"57\" x2=\"386\" y2=\"57\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"48.5\" x2=\"386\" y2=\"48.5\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"40\" x2=\"386\" y2=\"40\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"40\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">20</text><text x=\"83.6\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">1일</text><text x=\"150.8\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">3일</text><text x=\"218\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">5일</text><text x=\"285.2\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">7일</text><text x=\"352.4\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">9일</text><line x1=\"50\" y1=\"34\" x2=\"50\" y2=\"210\" stroke=\"#2b2d42\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"210\" x2=\"386\" y2=\"210\" stroke=\"#2b2d42\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"33\" y=\"210\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">0</text><text x=\"22\" y=\"26\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">(cm)</text><text x=\"376\" y=\"239\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">(날짜)</text><line x1=\"83.6\" y1=\"193\" x2=\"150.8\" y2=\"176\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"150.8\" y1=\"176\" x2=\"218\" y2=\"142\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"142\" x2=\"285.2\" y2=\"125\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"285.2\" y1=\"125\" x2=\"352.4\" y2=\"82.5\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"83.6\" cy=\"193\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"150.8\" cy=\"176\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"218\" cy=\"142\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"285.2\" cy=\"125\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"352.4\" cy=\"82.5\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/></svg>", "F6": "<svg viewBox=\"0 0 400 250\" width=\"340\" style=\"max-width:100%;height:auto;display:block;margin:6px auto\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"15\" font-size=\"16\" fill=\"#364fc7\" text-anchor=\"middle\" dominant-baseline=\"central\">1인당 하루 물 사용량</text><line x1=\"50\" y1=\"192\" x2=\"386\" y2=\"192\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"192\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">270</text><line x1=\"50\" y1=\"181.9\" x2=\"386\" y2=\"181.9\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"171.7\" x2=\"386\" y2=\"171.7\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"161.6\" x2=\"386\" y2=\"161.6\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"151.5\" x2=\"386\" y2=\"151.5\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"141.3\" x2=\"386\" y2=\"141.3\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"141.3\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">280</text><line x1=\"50\" y1=\"131.2\" x2=\"386\" y2=\"131.2\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"121.1\" x2=\"386\" y2=\"121.1\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"110.9\" x2=\"386\" y2=\"110.9\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"100.8\" x2=\"386\" y2=\"100.8\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"90.7\" x2=\"386\" y2=\"90.7\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"90.7\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">290</text><line x1=\"50\" y1=\"80.5\" x2=\"386\" y2=\"80.5\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"70.4\" x2=\"386\" y2=\"70.4\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"60.3\" x2=\"386\" y2=\"60.3\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"50.1\" x2=\"386\" y2=\"50.1\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"40\" x2=\"386\" y2=\"40\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"40\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">300</text><text x=\"83.6\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">2013</text><text x=\"150.8\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">2015</text><text x=\"218\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">2017</text><text x=\"285.2\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">2019</text><text x=\"352.4\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">2021</text><line x1=\"50\" y1=\"34\" x2=\"50\" y2=\"210\" stroke=\"#2b2d42\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"210\" x2=\"386\" y2=\"210\" stroke=\"#2b2d42\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"33\" y=\"210\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">0</text><path d=\"M42,205 q4,-6 8,0 t8,0 M42,199 q4,-6 8,0 t8,0\" fill=\"none\" stroke=\"#e63946\" stroke-width=\"2\"/><text x=\"22\" y=\"26\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">(L)</text><text x=\"376\" y=\"239\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">(연도)</text><line x1=\"83.6\" y1=\"141.3\" x2=\"150.8\" y2=\"121.1\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"150.8\" y1=\"121.1\" x2=\"218\" y2=\"121.1\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"121.1\" x2=\"285.2\" y2=\"90.7\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"285.2\" y1=\"90.7\" x2=\"352.4\" y2=\"50.1\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"83.6\" cy=\"141.3\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"150.8\" cy=\"121.1\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"218\" cy=\"121.1\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"285.2\" cy=\"90.7\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"352.4\" cy=\"50.1\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/></svg>", "F7": "<svg viewBox=\"0 0 400 250\" width=\"340\" style=\"max-width:100%;height:auto;display:block;margin:6px auto\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"15\" font-size=\"16\" fill=\"#364fc7\" text-anchor=\"middle\" dominant-baseline=\"central\">산불이 난 횟수</text><line x1=\"50\" y1=\"210\" x2=\"386\" y2=\"210\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"210\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">0</text><line x1=\"50\" y1=\"193\" x2=\"386\" y2=\"193\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"176\" x2=\"386\" y2=\"176\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"159\" x2=\"386\" y2=\"159\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"142\" x2=\"386\" y2=\"142\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"125\" x2=\"386\" y2=\"125\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"125\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">100</text><line x1=\"50\" y1=\"108\" x2=\"386\" y2=\"108\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"91\" x2=\"386\" y2=\"91\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"74\" x2=\"386\" y2=\"74\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"57\" x2=\"386\" y2=\"57\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"40\" x2=\"386\" y2=\"40\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"40\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">200</text><text x=\"83.6\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">2019</text><text x=\"150.8\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">2020</text><text x=\"218\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">2021</text><text x=\"285.2\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">2022</text><text x=\"352.4\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">2023</text><line x1=\"50\" y1=\"34\" x2=\"50\" y2=\"210\" stroke=\"#2b2d42\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"210\" x2=\"386\" y2=\"210\" stroke=\"#2b2d42\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"33\" y=\"210\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">0</text><text x=\"22\" y=\"26\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">(번)</text><text x=\"376\" y=\"239\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">(연도)</text><line x1=\"83.6\" y1=\"108\" x2=\"150.8\" y2=\"74\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"150.8\" y1=\"74\" x2=\"218\" y2=\"125\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"125\" x2=\"285.2\" y2=\"57\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"285.2\" y1=\"57\" x2=\"352.4\" y2=\"91\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"83.6\" cy=\"108\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"150.8\" cy=\"74\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"218\" cy=\"125\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"285.2\" cy=\"57\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"352.4\" cy=\"91\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/></svg>", "F8": "<svg viewBox=\"0 0 400 250\" width=\"340\" style=\"max-width:100%;height:auto;display:block;margin:6px auto\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"200\" y=\"15\" font-size=\"16\" fill=\"#364fc7\" text-anchor=\"middle\" dominant-baseline=\"central\">강아지의 무게</text><line x1=\"50\" y1=\"210\" x2=\"386\" y2=\"210\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"210\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">0</text><line x1=\"50\" y1=\"193\" x2=\"386\" y2=\"193\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"176\" x2=\"386\" y2=\"176\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"159\" x2=\"386\" y2=\"159\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"142\" x2=\"386\" y2=\"142\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"125\" x2=\"386\" y2=\"125\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"125\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><line x1=\"50\" y1=\"108\" x2=\"386\" y2=\"108\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"91\" x2=\"386\" y2=\"91\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"74\" x2=\"386\" y2=\"74\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"57\" x2=\"386\" y2=\"57\" stroke=\"#dee2e6\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"40\" x2=\"386\" y2=\"40\" stroke=\"#adb5bd\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"33\" y=\"40\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">10</text><text x=\"83.6\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">3월</text><text x=\"150.8\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">4월</text><text x=\"218\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">5월</text><text x=\"285.2\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">6월</text><text x=\"352.4\" y=\"224\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">7월</text><line x1=\"50\" y1=\"34\" x2=\"50\" y2=\"210\" stroke=\"#2b2d42\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"210\" x2=\"386\" y2=\"210\" stroke=\"#2b2d42\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"33\" y=\"210\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">0</text><text x=\"22\" y=\"26\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">(kg)</text><text x=\"376\" y=\"239\" font-size=\"12\" fill=\"#495057\" text-anchor=\"middle\" dominant-baseline=\"central\">(월)</text><line x1=\"83.6\" y1=\"142\" x2=\"150.8\" y2=\"108\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"150.8\" y1=\"108\" x2=\"218\" y2=\"74\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"74\" x2=\"285.2\" y2=\"57\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"285.2\" y1=\"57\" x2=\"352.4\" y2=\"40\" stroke=\"#e8590c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"83.6\" cy=\"142\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"150.8\" cy=\"108\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"218\" cy=\"74\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"285.2\" cy=\"57\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/><circle cx=\"352.4\" cy=\"40\" r=\"4.5\" fill=\"#e8590c\" stroke=\"#fff\" stroke-width=\"1.2\"/></svg>"};
/* 휴대폰에서 작게 보이던 그림 글자를 키웠어요 (v2026-12-24) */
['F4', 'F5', 'F6', 'F7', 'F8'].forEach(k => { UT_FIG[k] = UT_FIG[k].replace(/font-size="(\d+)"/g, (m, n) => 'font-size="' + (n === '12' ? 16 : n === '16' ? 20 : n) + '"'); UT_FIG[k] = UT_FIG[k].replace('x="22" y="26" font-size="16"', 'x="24" y="18" font-size="14"').replace('x="376" y="239" font-size="16"', 'x="370" y="244" font-size="14"'); });
UT_FIG.F0 = UT_FIG.F0.replace('viewBox="0 0 450 110"', 'viewBox="0 -16 450 126"').replace(/font-size="15"/g, 'font-size="26"').replace(/y="14"/g, 'y="2"').replace(/<text x="(\d+)"/g, (m, x) => '<text x="' + (Number(x) + 30) + '"');
/* 0부터 시작하는 그래프에서 「0」이 같은 자리에 두 번 그려지던 것 고침 */
Object.keys(UT_FIG).forEach(k => { const seen = {}; UT_FIG[k] = UT_FIG[k].replace(/<text [^>]*>0<\/text>/g, m => seen[m] ? '' : (seen[m] = 1, m)); });
['u5', 'u6'].forEach(k => UT_SETS[k].q.forEach(q => { q.q = q.q.replace(/\{\{(F\d+)\}\}/g, (m, f) => UT_FIG[f] || ''); }));
/* 조각의 크기를 알 수 있게 그림을 넣어요 (v2026-12-31) */
UT_SETS.u5.q.forEach(q => { if (q.q.indexOf('정육각형 모양을 평행사변형 모양 조각으로만') === 0 && q.q.indexOf('<svg') < 0) q.q += '<svg viewBox="0 0 320 134" width="300" style="max-width:100%;height:auto;display:block;margin:6px auto" xmlns="http://www.w3.org/2000/svg"><polygon points="126.0,58.0 103.0,97.8 57.0,97.8 34.0,58.0 57.0,18.2 103.0,18.2" fill="#ffe066" stroke="#2b2d42" stroke-width="2.5" stroke-linejoin="round"/><polygon points="200.0,77.9 246.0,77.9 269.0,38.1 223.0,38.1" fill="#a5d8ff" stroke="#2b2d42" stroke-width="2.5" stroke-linejoin="round"/><text x="80" y="120" font-size="16" fill="#2b2d42" text-anchor="middle" dominant-baseline="central">정육각형</text><text x="235" y="120" font-size="16" fill="#2b2d42" text-anchor="middle" dominant-baseline="central">평행사변형 조각</text></svg>'; });
/* 5·6단원을 한 번에 보는 평가: 5단원 10문제 + 6단원 10문제 (v2026-12-24). 6단원 영역 번호는 10을 더해 5단원과 겹치지 않게 해요 */
(function () {
  const P5 = [0, 1, 3, 5, 6, 7, 10, 13, 14, 17], P6 = [0, 2, 3, 5, 8, 9, 12, 13, 15, 18], ch = {};
  Object.keys(UT_SETS.u5.ch).forEach(k => { ch[k] = UT_SETS.u5.ch[k]; });
  Object.keys(UT_SETS.u6.ch).forEach(k => { ch[String(Number(k) + 10)] = UT_SETS.u6.ch[k]; });
  UT_SETS.u56 = { t: '5·6단원 평가', ch: ch,
    grp: { 5: '5단원 다각형', 6: '6단원 꺾은선그래프' }, /* 5단원을 먼저, 6단원을 나중에 내요. 섞는 것은 단원 안에서만 해요 (v2026-12-31) */
    q: P5.map(i => Object.assign({}, UT_SETS.u5.q[i], { g: 5 })).concat(P6.map(i => Object.assign({}, UT_SETS.u6.q[i], { g: 6, c: UT_SETS.u6.q[i].c + 10 }))) };
})();
let UT_ID = 'u4', UT_TITLE = UT_SETS.u4.t, UT_CH = UT_SETS.u4.ch, UT_Q = UT_SETS.u4.q;
function utUse_() { let id = 'u4'; try { const c = JSON.parse(prop_('ut_' + (CLS || 'main')) || '{}') || {}; if (c.unit && UT_SETS[c.unit]) id = c.unit; } catch (e) {} UT_ID = id; UT_TITLE = UT_SETS[id].t; UT_CH = UT_SETS[id].ch; UT_Q = UT_SETS[id].q; }
const UTHEAD = ['평가', '이름', '시작', '제출', '상태', '맞힌 수', '점수', '답(건드리지 마세요)', '순서(건드리지 마세요)', '선생님 한마디', '다시 살펴보기 안내'];
function utSheet_() { return tab_('단원평가 기록', UTHEAD); }
function utCfg_() { utUse_(); let c = {}; try { c = JSON.parse(prop_('ut_' + (CLS || 'main')) || '{}') || {}; } catch (e) { c = {}; }
  const m = parseInt(c.min, 10); return { st: c.st === 1 || c.st === 2 ? c.st : 0, show: c.show ? 1 : 0, chk: c.chk === 0 ? 0 : 1, re: c.re === 0 ? 0 : 1, min: isNaN(m) ? 40 : Math.max(5, Math.min(120, m)), title: String((c.unit || 'u4') === UT_ID && c.title ? c.title : UT_TITLE).slice(0, 60), id: UT_ID, unit: UT_ID }; }
function utCfgSet_(c) { propSet_('ut_' + (CLS || 'main'), JSON.stringify({ st: c.st, show: c.show, chk: c.chk, re: c.re, min: c.min, title: c.title, unit: c.unit || UT_ID })); }
function utRows_() { const sh = utSheet_(), n = sh.getLastRow(); if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, 11).getValues().map((r, i) => { let a = {}, o = null; try { a = JSON.parse(r[7] || '{}') || {}; } catch (e) { a = {}; } try { o = JSON.parse(r[8] || 'null'); } catch (e) { o = null; }
    return { row: i + 2, id: String(r[0]), name: String(r[1] || '').replace(/^'/, ''), t0: r[2] instanceof Date ? r[2].getTime() : Number(r[2]) || 0, t1: r[3] instanceof Date ? r[3].getTime() : Number(r[3]) || 0, st: String(r[4] || ''), right: r[5] === '' ? null : Number(r[5]), score: r[6] === '' ? null : Number(r[6]), ans: a, ord: o, note: String(r[9] || ''), chk: String(r[10] || '') }; }); }
function utMineRow_(L, name) { return L.filter(x => x.id === UT_ID && x.name === name && x.st.indexOf('지난 기록') < 0).pop() || null; }
function utNum_(s) { s = String(s == null ? '' : s).replace(/\s|km|kg|m|L|l/g, '').replace(/[^\d.]+$/, ''); return /^\d*\.?\d+$/.test(s) ? Number(s) : NaN; }
function utGrade_(ans) { return UT_Q.map((q, i) => { const v = ans[i]; if (v == null || v === '') return false; if (q.t === 'mc') return Number(v) === q.a; const n = utNum_(v); return !isNaN(n) && Math.abs(n - Number(q.a)) < 1e-9; }); }
function utShuffle_(n) { const a = []; for (let i = 0; i < n; i++) a.push(i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
/* 단원 묶음(g)이 있으면 5단원 → 6단원 순서로, 단원 안에서는 쉬운 문제 → 어려운 문제 순서로 내고, 난이도가 같은 문제끼리만 섞어요 */
function utOrder_() { const G = []; UT_Q.forEach((q, i) => { const k = q.g ? q.g * 10 + Math.max(0, ['하', '중', '상'].indexOf(q.d)) : 0; let b = G.find(x => x.k === k); if (!b) G.push(b = { k: k, L: [] }); b.L.push(i); }); G.sort((a, b) => a.k - b.k); return [].concat.apply([], G.map(b => utShuffle_(b.L.length).map(j => b.L[j]))); }
function utLeft_(x, c) { return Math.max(0, Math.round((x.t0 + c.min * 60000 - Date.now()) / 1000)); }
function utDone_(x) { return x && x.st !== '' && x.st !== '푸는 중'; }
/* 시간이 다 됐거나 선생님이 끝냈으면 저장된 답으로 채점해서 제출로 바꿔요 (잠금 안에서 불러요) */
function utFinish_(x, why) { const ok = utGrade_(x.ans), r = ok.filter(Boolean).length; x.st = why; x.right = r; x.score = r * 5; x.t1 = Date.now();
  utSheet_().getRange(x.row, 4, 1, 4).setValues([[new Date(), why, r, r * 5]]); }
function utSweep_(L, c) { L.forEach(x => { if (x.id === UT_ID && x.st === '푸는 중') { if (c.st === 2) utFinish_(x, '선생님이 끝냄'); else if (utLeft_(x, c) <= 0 && Date.now() - x.t0 > c.min * 60000 + 90000) utFinish_(x, '시간 끝 자동 제출'); } }); }
function utItems_(x) { const o = x.ord || { q: UT_Q.map((_, i) => i), o: {} };
  return o.q.map(i => { const q = UT_Q[i], p = (o.o && o.o[i]) || [0, 1, 2, 3, 4]; return { i: i, g: q.g && UT_SETS[UT_ID].grp ? UT_SETS[UT_ID].grp[q.g] || '' : '', t: q.t, q: q.q, u: q.u || '', o: q.t === 'mc' ? p.map(j => ({ n: j + 1, x: q.o[j] })) : null }; }); }
function utChStat_(ok) { const m = {}; UT_Q.forEach((q, i) => { const s = m[q.c] || (m[q.c] = { c: q.c, n: 0, m: 0 }); s.n++; if (ok[i]) s.m++; }); return Object.keys(m).map(k => m[k]); }
function utView_(x, c) { if (!x) return { status: 'none' };
  if (!utDone_(x)) return { status: 'doing', el: Math.max(0, Math.round((Date.now() - x.t0) / 1000)), left: utLeft_(x, c), items: utItems_(x), ans: x.ans };
  const v = { status: 'done', st: x.st, can: utCanEdit_(x, c) ? 1 : 0 }; if (c.show) { const ok = utGrade_(x.ans); v.score = x.score; v.right = x.right; v.ox = ok; v.ch = utChStat_(ok); v.cq = UT_Q.map(q => q.c); } return v; }
/* 낸 뒤에도 다시 고치기: 평가가 진행 중이고, 시간이 남아 있고, 점수를 공개하기 전일 때만 (v2026-12-31-2) */
function utCanEdit_(x, c) { return !!x && x.st === '제출' && c.re === 1 && c.st === 1 && !c.show && utLeft_(x, c) > 5; }
function utEdit(name, pw) {
  if (!name || isTeacher_(name)) return { ok: false, why: 'who' };
  if (!pwOk_(name, pw)) return { ok: false, why: 'pw' };
  const c = utCfg_(); const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try { const x = utMineRow_(utRows_(), name); if (!x) return { ok: false, why: 'none' };
    if (utDone_(x)) { if (!utCanEdit_(x, c)) return { ok: false, why: 'closed' };
      utSheet_().getRange(x.row, 4, 1, 4).setValues([['', '푸는 중', '', '']]); x.st = '푸는 중'; }
    return { ok: true, me: utView_(x, c), min: c.min };
  } finally { lock.releaseLock(); }
}
function utMine(name, pw) {
  if (!name || isTeacher_(name)) return { ok: false, why: 'who' };
  if (!pwOk_(name, pw)) return { ok: false, why: 'pw' };
  const c = utCfg_(); let L = utRows_(), x = utMineRow_(L, name);
  if (x && x.st === '푸는 중' && (c.st === 2 || utLeft_(x, c) <= 0)) { const lock = LockService.getScriptLock(); lock.waitLock(10000); try { L = utRows_(); x = utMineRow_(L, name); if (x && x.st === '푸는 중' && (c.st === 2 || utLeft_(x, c) <= 0)) utFinish_(x, c.st === 2 ? '선생님이 끝냄' : '시간 끝 자동 제출'); } finally { lock.releaseLock(); } }
  /* GitHub 화면이 늦게 바뀌어 「답 다시 고치기」 단추가 없는 화면에서도: 낸 지 20초가 지나 「단원평가」를 다시 누르면 낸 답 그대로 이어서 고쳐요 */
  if (utCanEdit_(x, c) && Date.now() - x.t1 > 20000) { const r = utEdit(name, pw); if (r.ok) return { ok: true, st: c.st, show: c.show, chk: c.chk, re: c.re, min: c.min, title: c.title, n: UT_Q.length, ch: UT_CH, me: r.me }; }
  return { ok: true, st: c.st, show: c.show, chk: c.chk, re: c.re, min: c.min, title: c.title, n: UT_Q.length, ch: UT_CH, me: utView_(x, c) };
}
function utBegin(name, pw) {
  if (!name || isTeacher_(name)) return { ok: false, why: 'who' };
  if (!pwOk_(name, pw)) return { ok: false, why: 'pw' };
  const c = utCfg_(); const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try { const L = utRows_(); let x = utMineRow_(L, name);
    if (x) return { ok: true, me: utView_(x, c), min: c.min };
    if (c.st !== 1) return { ok: false, why: 'closed' };
    const qo = utOrder_(), oo = {}; UT_Q.forEach((q, i) => { if (q.t === 'mc') oo[i] = q.o[0] === '㉮' ? [0, 1, 2, 3, 4] : utShuffle_(5); }); /* ㉮㉯㉰㉱㉲ 보기는 그림과 같은 순서로 */
    const ord = { q: qo, o: oo }, now = new Date();
    utSheet_().appendRow([UT_ID, safe_(name), now, '', '푸는 중', '', '', '{}', JSON.stringify(ord), '']);
    x = { row: utSheet_().getLastRow(), id: UT_ID, name: name, t0: now.getTime(), st: '푸는 중', ans: {}, ord: ord };
    return { ok: true, me: utView_(x, c), min: c.min };
  } finally { lock.releaseLock(); }
}
function utClean_(a) { const o = {}; if (!a || typeof a !== 'object') return o; UT_Q.forEach((q, i) => { const v = a[i]; if (v == null || v === '') return; if (q.t === 'mc') { const n = parseInt(v, 10); if (n >= 1 && n <= 5) o[i] = n; } else o[i] = String(v).slice(0, 12); }); return o; }
/* 답 저장(fin=1이면 제출). 시간이 끝난 뒤 들어온 답은 받지 않고, 마지막으로 저장된 답으로 채점해요 */
function utSave(name, pw, ans, fin) {
  if (!name || isTeacher_(name)) return { ok: false, why: 'who' };
  if (!pwOk_(name, pw)) return { ok: false, why: 'pw' };
  const c = utCfg_(); const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try { const x = utMineRow_(utRows_(), name); if (!x) return { ok: false, why: 'none' };
    if (utDone_(x)) return { ok: true, done: 1, me: utView_(x, c) };
    const late = Date.now() > x.t0 + c.min * 60000 + 20000; /* 20초는 인터넷이 늦은 몫 */
    if (!late) { x.ans = utClean_(ans); utSheet_().getRange(x.row, 8).setValue(JSON.stringify(x.ans)); }
    if (fin || late || c.st === 2) { utFinish_(x, fin && !late && c.st !== 2 ? '제출' : (c.st === 2 ? '선생님이 끝냄' : '시간 끝 자동 제출')); return { ok: true, done: 1, me: utView_(x, c) }; }
    return { ok: true, left: utLeft_(x, c) };
  } finally { lock.releaseLock(); }
}
/* 제출 전 한 번만: 답을 저장하고 「틀린 문제가 있는지」만 알려 줘요(어느 문제인지는 알려 주지 않아요). 두 번째부터는 알려 주지 않아요 */
function utCheck(name, pw, ans) {
  if (!name || isTeacher_(name)) return { ok: false, why: 'who' };
  if (!pwOk_(name, pw)) return { ok: false, why: 'pw' };
  const c = utCfg_(); const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try { const x = utMineRow_(utRows_(), name); if (!x) return { ok: false, why: 'none' };
    if (utDone_(x)) return { ok: true, done: 1, me: utView_(x, c) };
    if (Date.now() > x.t0 + c.min * 60000 + 20000) return { ok: true, used: 1 };
    x.ans = utClean_(ans); utSheet_().getRange(x.row, 8).setValue(JSON.stringify(x.ans));
    if (!c.chk || x.chk) return { ok: true, used: 1 };
    const wrong = utGrade_(x.ans).some(v => !v);
    utSheet_().getRange(x.row, 11).setValue(wrong ? '안내함(틀린 문제 있었음)' : '안내함(모두 맞음)');
    return { ok: true, wrong: wrong ? 1 : 0 };
  } finally { lock.releaseLock(); }
}
function adminUt(pin) { if (!pinOk_(pin)) return { ok: false };
  const c = utCfg_(); let L = utRows_();
  if (L.some(x => x.id === UT_ID && x.st === '푸는 중' && (c.st === 2 || Date.now() - x.t0 > c.min * 60000 + 90000))) { const lock = LockService.getScriptLock(); lock.waitLock(15000); try { L = utRows_(); utSweep_(L, c); } finally { lock.releaseLock(); } }
  return { ok: true, cfg: c, q: UT_Q, ch: UT_CH, units: Object.keys(UT_SETS).map(k => ({ id: k, t: UT_SETS[k].t })), rows: L.filter(x => x.id === UT_ID && x.st.indexOf('지난 기록') < 0).map(x => ({ name: x.name, st: x.st, t0: x.t0, t1: x.t1, left: x.st === '푸는 중' ? utLeft_(x, c) : 0, ans: x.ans, ok: utGrade_(x.ans), n: Object.keys(x.ans).length, note: x.note })) };
}
function adminUtSet(pin, o) { if (!pinOk_(pin)) return { ok: false };
  const c = utCfg_(); o = o || {};
  if (o.unit && UT_SETS[o.unit] && o.unit !== c.unit) { if (c.st === 1) return adminUt(pin); c.unit = o.unit; c.title = UT_SETS[o.unit].t; c.st = 0; c.show = 0; utCfgSet_(c); return adminUt(pin); }
  if (o.st === 0 || o.st === 1 || o.st === 2) c.st = o.st;
  if (o.show === 0 || o.show === 1) c.show = o.show;
  if (o.chk === 0 || o.chk === 1) c.chk = o.chk;
  if (o.re === 0 || o.re === 1) c.re = o.re;
  if (o.min != null) { const m = parseInt(o.min, 10); if (!isNaN(m)) c.min = Math.max(5, Math.min(120, m)); }
  if (typeof o.title === 'string' && o.title.trim()) c.title = o.title.trim().slice(0, 60);
  utCfgSet_(c);
  if (c.st === 2) { const lock = LockService.getScriptLock(); lock.waitLock(15000); try { utSweep_(utRows_(), c); } finally { lock.releaseLock(); } }
  return adminUt(pin);
}
/* 선생님: 한 학생만 다시 보게 하기 (지금 기록은 「지난 기록」으로 남겨요) */
function adminUtReopen(pin, name) { if (!pinOk_(pin)) return { ok: false }; utUse_();
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try { const x = utMineRow_(utRows_(), String(name || '')); if (x) utSheet_().getRange(x.row, 5).setValue((x.st || '') + ' (지난 기록)'); } finally { lock.releaseLock(); }
  return adminUt(pin);
}
function adminUtNote(pin, name, note) { if (!pinOk_(pin)) return { ok: false }; utUse_();
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try { const x = utMineRow_(utRows_(), String(name || '')); if (!x) return { ok: false }; utSheet_().getRange(x.row, 10).setValue(safe_(String(note || '').slice(0, 600))); return { ok: true }; } finally { lock.releaseLock(); }
}
/* 선생님 화면에서 만든 표를 '학생 상세 기록' 시트에 정리해요 */
function adminDetailSheet(pin, head, rows) {
  if (!pinOk_(pin)) return { ok: false };
  if (!Array.isArray(head) || !Array.isArray(rows)) return { ok: false };
  let sh = ss_().getSheetByName(nm_('학생 상세 기록')); if (!sh) sh = ss_().insertSheet(nm_('학생 상세 기록'));
  sh.clear();
  const W = head.length, data = [head].concat(rows.map(r => head.map((_, i) => { const v = r[i]; return typeof v === 'number' ? v : safe_(v); })));
  sh.getRange(1, 1, 1, W).setValues([['정리한 때: ' + Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm')].concat(Array(W - 1).fill(''))]);
  sh.getRange(2, 1, data.length, W).setValues(data);
  sh.getRange(2, 1, 1, W).setFontWeight('bold').setBackground('#fff2cc'); sh.setFrozenRows(2); sh.setFrozenColumns(1);
  return { ok: true, url: ss_().getUrl() + '#gid=' + sh.getSheetId() };
}
function adminData(pin) {
  if (!pinOk_(pin)) return { ok: false };
  return { ok: true, students: students_(), concepts: concepts_(), guilds: guilds_(), cfg: getConfig(), roster: getRoster(), recNames: recNames_() };
}
function adminSet(pin, c) {
  if (!pinOk_(pin)) return { ok: false };
  const sh = cfgSheet_();
  if (c && c.open) sh.getRange(2, 2).setValue(Math.max(1, Math.min(8, parseInt(c.open, 10) || 8)));
  if (c && c.openT) sh.getRange(7, 2).setValue(Math.max(1, Math.min(6, parseInt(c.openT, 10) || 6)));
  if (c && c.openF) sh.getRange(8, 2).setValue(Math.max(1, Math.min(7, parseInt(c.openF, 10) || 7)));
  if (c && c.openD != null && c.openD !== '') sh.getRange(9, 2).setValue(Math.max(0, Math.min(9, parseInt(c.openD, 10) || 0)));
  if (c && c.openP != null && c.openP !== '') propSet_('openP_' + (CLS || 'main'), String(Math.max(0, Math.min(7, parseInt(c.openP, 10) || 0))));
  if (c && c.openG != null && c.openG !== '') propSet_('openG_' + (CLS || 'main'), String(Math.max(0, Math.min(6, parseInt(c.openG, 10) || 0))));
  if (c && (c.autoP === 0 || c.autoP === 1)) propSet_('autoP_' + (CLS || 'main'), String(c.autoP));
  if (c && (c.autoG === 0 || c.autoG === 1)) propSet_('autoG_' + (CLS || 'main'), String(c.autoG));
  if (c && (c.guest === 0 || c.guest === 1)) propSet_('guest_' + (CLS || 'main'), String(c.guest));
  if (c && typeof c.exam === 'string' && c.exam.length < 1000) { try { JSON.parse(c.exam); propSet_('exam_' + (CLS || 'main'), c.exam); } catch (e) {} }
  if (c && (c.bgm === 0 || c.bgm === 1)) propSet_('bgm_' + (CLS || 'main'), String(c.bgm));
  if (c && (c.bgms === 0 || c.bgms === 1)) propSet_('bgms_' + (CLS || 'main'), String(c.bgms));
  if (c && (c.sfx === 0 || c.sfx === 1)) propSet_('sfx_' + (CLS || 'main'), String(c.sfx));
  if (c && (c.voice === 0 || c.voice === 1)) propSet_('voice_' + (CLS || 'main'), String(c.voice));
  if (c && (c.amb === 0 || c.amb === 1)) propSet_('amb_' + (CLS || 'main'), String(c.amb));
  if (c && (c.fx === 0 || c.fx === 1)) propSet_('fx_' + (CLS || 'main'), String(c.fx));
  if (c && typeof c.bgmu === 'string' && c.bgmu.length < 300 && (c.bgmu === '' || /^https:\/\/[^\s"'<>]+\/$/.test(c.bgmu))) propSet_('bgmu_' + (CLS || 'main'), c.bgmu);
  if (c && typeof c.land === 'string' && c.land.length < 2000) { try { JSON.parse(c.land); propSet_('land_' + (CLS || 'main'), c.land); } catch (e) {} }
  if (c && typeof c.ext === 'string' && c.ext.length < 1000) { try { JSON.parse(c.ext); propSet_('ext_' + (CLS || 'main'), c.ext); } catch (e) {} } /* 출석·임무·방학 도장판 */
  if (c && typeof c.pv === 'string' && c.pv.length < 500) { try { JSON.parse(c.pv); propSet_('pv_' + (CLS || 'main'), c.pv); } catch (e) {} }
  if (c && typeof c.forge === 'string' && c.forge.length < 2000) { try { JSON.parse(c.forge); propSet_('forge_' + (CLS || 'main'), c.forge); } catch (e) {} }
  if (c && c.bossD) sh.getRange(10, 2).setValue(Math.max(1, Math.min(4, parseInt(c.bossD, 10) || 1)));
  if (c && typeof c.rank === 'boolean') sh.getRange(3, 2).setValue(c.rank ? '예' : '아니요');
  if (c && c.raid) sh.getRange(4, 2).setValue(Math.max(100, parseInt(c.raid, 10) || 1500));
  if (c && c.gmode) sh.getRange(5, 2).setValue(c.gmode === 'free' ? '학생' : '선생님');
  cfgDrop_(); const cf = getConfigRaw_(); try { CacheService.getScriptCache().put('cfg2_' + (CLS || 'main'), JSON.stringify(cf), 30); } catch (e) {}
  return { ok: true, cfg: cf };
}
function adminGuildSet(pin, G) {
  if (!pinOk_(pin) || !Array.isArray(G)) return { ok: false };
  const seen = {}; const clean = G.map(g => ({ name: clean_(g.name).replace(/[<>&'"]/g, '').slice(0, 8), flag: String(g.flag || '🛡️').slice(0, 4), members: (g.members || []).map(m => clean_(m).slice(0, 20)).filter(m => m && !seen[m] && (seen[m] = 1)) })).filter(g => g.name);
  writeGuilds_(clean); return { ok: true };
}
/* 순위표 기록 지우기: t가 있으면 그 기록 하나, 없으면 그 학생의 순위표 기록 모두 */
function recNames_() {
  const sh = sheet_(); const n = sh.getLastRow(); if (n < 2) return [];
  const c = {}; sh.getRange(2, 2, n - 1, 1).getValues().forEach(r => { const k = String(r[0]).replace(/^'/, ''); if (k) c[k] = (c[k] || 0) + 1; });
  return Object.keys(c).map(k => ({ name: k, n: c[k] }));
}
function adminRecDel(pin, name, t) {
  if (!pinOk_(pin)) return { ok: false };
  name = String(name || '').slice(0, 20); if (!name) return { ok: false };
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  let n = 0;
  try {
    const sh = sheet_(); const last = sh.getLastRow();
    if (last > 1) {
      const v = sh.getRange(2, 1, last - 1, 2).getValues();
      for (let i = v.length - 1; i >= 0; i--) {
        if (String(v[i][1]).replace(/^'/, '') !== name) continue;
        if (t && !(v[i][0] instanceof Date && Math.abs(v[i][0].getTime() - Number(t)) < 1000)) continue;
        sh.deleteRow(i + 2); n++; if (t) break;
      }
    }
    try { CacheService.getScriptCache().remove('board' + CLS); } catch (e) {}
  } finally { lock.releaseLock(); }
  return { ok: true, n: n, board: getBoard() };
}
function adminDelete(pin, name) {
  if (!pinOk_(pin)) return { ok: false };
  name = clean_(name).slice(0, 20);
  const sh = ss_().getSheetByName(nm_('진도표')); let found = false;
  if (sh) { const r = findRow_(sh, name); if (r) { sh.deleteRow(r); found = true; } }
  saveState_(name, JSON.stringify({ name: name, reset: 1, ts: Date.now() }), 0, { why: '학생 지우기 전' });
  const rd = adminRecDel(pin, name, 0);  // 순위표 기록도 함께
  return { ok: true, found: found, recs: rd.n || 0 };
}

/* ===== 시트 메뉴 ===== */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('⚔️ 수학 대륙').addItem('학생별 자동 로그인 주소 만들기 (QR 포함)', 'makeLinks').addItem('게임 앱 주소 바꾸기', 'setAppUrl').addItem('반 목록 · 반별 비밀번호 보기', 'showPin').addSeparator().addItem('모든 학생 기록 초기화', 'resetAllMenu').addToUi();
}
function showPin() {
  const L = classes_(), lines = L.map((name, i) => { CLS = i === 0 ? '' : name; return name + ' : ' + cfgSheet_().getRange(6, 2).getValue() + (i === 0 ? '  (모든 반을 볼 수 있는 비밀번호)' : ''); });
  CLS = '';
  SpreadsheetApp.getUi().alert('반별 선생님 비밀번호\n\n' + lines.join('\n') + '\n\n다른 반 선생님께는 그 반 비밀번호만 알려 주세요. 반을 더하려면 「반 목록」 탭에 반 이름을 쓰고 이 메뉴를 다시 눌러요.');
}

/* ===== 🚩 영토 전쟁 (개인전, 매주 월요일 새 시즌) — v5.0 한반도 지도 =====
 * 칸은 한반도 모양(북한 포함) + 제주도 2칸 · 울릉도 1칸 · 독도 1칸. 화면(index)의 LMAP과 똑같아야 해요.
 * 특별한 땅(해남·백두산·서울·제주·울릉도·독도)은 비용이 더 들고, 가진 사람은 칭호를 받아요.
 * 섬(제주·울릉도·독도)은 바다를 건너가서 어디서든 차지할 수 있어요(비용 +2). */
const LROWS = ['........####', '......######', '....#######', '..########', '.#########', '.########', '..#######', '..#######', '...######', '....######', '....######', '....######', '....######', '....######', '....######', '....#####'];
const LISLE = [[5, 17, 'jeju'], [6, 17, 'jeju'], [11, 10, 'ulleung'], [12, 11, 'dokdo']];
const LSPEC = { '8,0': 'baekdu', '5,9': 'seoul', '4,15': 'haenam' };
const LCELLS = (function () { const L = []; LROWS.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] === '#') L.push({ x: x, y: y, s: LSPEC[x + ',' + y] || '', isle: 0 }); }); LISLE.forEach(a => L.push({ x: a[0], y: a[1], s: a[2], isle: 1 })); return L; })();
const LN = LCELLS.length;
const LDEF = { g: [300, 200, 100], b: [5, 3, 2], sx: 2, lock: 0, t: { haenam: '해남의 수학왕', baekdu: '백두산 등반왕', seoul: '서울의 별', jeju: '제주 섬의 주인', ulleung: '바다의 탐험가', dokdo: '독도 지킴이' } };
function landCfg_() { let c = {}; try { c = JSON.parse(prop_('land_' + (CLS || 'main')) || '{}') || {}; } catch (e) {} const o = Object.assign({}, LDEF, c); o.t = Object.assign({}, LDEF.t, c.t || {}); return o; }
function lAdjOf_(i) { const c = LCELLS[i]; const R = []; LCELLS.forEach((d, k) => { if (!d.isle && !c.isle && Math.abs(d.x - c.x) + Math.abs(d.y - c.y) === 1) R.push(k); }); return R; }
/* 특별한 땅 주인 → 칭호 (제주는 두 칸 다 가져야 해요) */
function landHolders_(owners) { const H = {}; const jj = []; LCELLS.forEach((c, i) => { if (!c.s) return; if (c.s === 'jeju') jj.push(owners[i]); else if (owners[i]) H[c.s] = owners[i]; }); if (jj.length === 2 && jj[0] && jj[0] === jj[1]) H.jeju = jj[0]; return H; }
function landSheet_() {
  const sh = tab_('영토', ['칸', '주인', '방어', '시각', '시즌']);
  const wk = week_();
  const oldWk = sh.getLastRow() >= 2 ? ds_(sh.getRange(2, 5).getValue()) : '';
  if (sh.getLastRow() < LN + 1 || oldWk !== wk || String(sh.getRange(2, 1).getValue()) !== 'K0') {
    // 지난 시즌 기록 남기기 (같은 주에 지도만 바뀐 경우는 남기지 않아요)
    if (sh.getLastRow() >= 2 && oldWk && oldWk !== wk) {
      const old = sh.getRange(2, 1, Math.max(1, sh.getLastRow() - 1), 5).getValues(), cnt = {};
      old.forEach(r => { if (r[1]) cnt[r[1]] = (cnt[r[1]] || 0) + 1; });
      const top = Object.keys(cnt).map(n => [n, cnt[n]]).sort((a, b) => b[1] - a[1]).slice(0, 3);
      const hold = String(old[0][0]) === 'K0' ? landHolders_(old.map(r => String(r[1] || ''))) : {};
      if (top.length) tab_('영토 기록', ['시즌', '1등', '2등', '3등', '특별한 땅']).appendRow([oldWk, top[0] ? top[0][0] + ' ' + top[0][1] + '칸' : '', top[1] ? top[1][0] + ' ' + top[1][1] + '칸' : '', top[2] ? top[2][0] + ' ' + top[2][1] + '칸' : '', "'" + JSON.stringify(hold)]);
    }
    const rows = []; for (let i = 0; i < LN; i++) rows.push(['K' + i, '', 0, '', wk]);
    if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 5).clearContent();
    sh.getRange(2, 1, rows.length, 5).setValues(rows);
    if (oldWk !== wk) { const us = ss_().getSheetByName(nm_('영토 사용')); if (us && us.getLastRow() > 1) us.getRange(2, 1, us.getLastRow() - 1, 3).clearContent(); }
  }
  return sh;
}
function landSpent_(name) { const sh = tab_('영토 사용', ['번호·이름', '시즌', '사용한 포인트']); const r = findRow_(sh, name); if (!r) return 0; const v = sh.getRange(r, 1, 1, 3).getValues()[0]; return ds_(v[1]) === week_() ? Number(v[2]) || 0 : 0; }
function landSpend_(name, n) { const sh = tab_('영토 사용', ['번호·이름', '시즌', '사용한 포인트']); let r = findRow_(sh, name); if (!r) r = sh.getLastRow() + 1; sh.getRange(r, 1, 1, 3).setValues([[name, week_(), landSpent_(name) + n]]); }
function landRows_(n) { const sh = ss_().getSheetByName(nm_('영토 기록')); if (!sh || sh.getLastRow() < 2) return []; const k = Math.min(n, sh.getLastRow() - 1); return sh.getRange(sh.getLastRow() - k + 1, 1, k, Math.max(4, Math.min(5, sh.getLastColumn()))).getValues().reverse(); }
function landLastInfo_() {
  const R = landRows_(2); if (!R.length) return { season: '', top: [], hold: [] };
  const top = R[0].slice(1, 4).filter(Boolean).map(x => { const m = String(x).match(/^(.*) (\d+)칸$/); return m ? { n: m[1], c: Number(m[2]) } : null; }).filter(Boolean);
  const hold = R.map(r => { try { return JSON.parse(String(r[4] || '').replace(/^'/, '') || '{}'); } catch (e) { return {}; } });
  return { season: ds_(R[0][0]) || String(R[0][0]), top: top, hold: hold };
}
function landLast_() { return landLastInfo_().top; }
function landBonus_(name, li) { li = li || landLastInfo_(); const cf = landCfg_(); const k = li.top.findIndex(x => x.n === name); return k >= 0 && li.season !== week_() ? Number(cf.b[k]) || 0 : 0; }
function landEarned_(name, li) { const s = students_().find(x => x.name === name); return (s ? s.week : 0) + landBonus_(name, li); }
function landCost_(i, c, name) { const cf = landCfg_(); const C = LCELLS[i]; if (c.o === name) return 4; let k = c.o ? 3 + 2 * c.l : 3; if (C.s) k = Math.round(k * (Number(cf.sx) || 2)); if (C.isle) k += 2; return k; }
function landState_(name) {
  const sh = landSheet_(); const v = sh.getRange(2, 1, LN, 3).getValues();
  const li = landLastInfo_(), cf = landCfg_();
  const earned = landEarned_(name, li), spent = landSpent_(name);
  const cells = v.map(r => ({ o: String(r[1] || ''), l: Number(r[2]) || 0 }));
  return { v: 2, season: week_(), cells: cells, earned: earned, bonus: landBonus_(name, li), spent: spent, pts: Math.max(0, earned - spent), last: li.top, lastSeason: li.season, hold: landHolders_(cells.map(c => c.o)), cfg: cf };
}
function getLand(name, p) { if (p && p.name === name) saveProgress(p); return landState_(name); }
function landClaim(name, idx, p) {
  if (!name || isTeacher_(name)) return { ok: false, msg: '선생님은 구경만 할 수 있어요' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    if (!pwOk_(name, p && p.pw)) return { ok: false, msg: '비밀번호를 다시 확인해 주세요' };
    if (p && p.name === name) saveProgressNoLock_(p);
    const sh = landSheet_(); idx = Number(idx); if (!(idx >= 0 && idx < LN)) return { ok: false, msg: '잘못된 칸이에요' };
    const v = sh.getRange(2, 1, LN, 3).getValues(), c = { o: String(v[idx][1] || ''), l: Number(v[idx][2]) || 0 };
    const li = landLastInfo_(), cf = landCfg_();
    const pts = Math.max(0, landEarned_(name, li) - landSpent_(name));
    const mine = v.map(r => String(r[1]) === name), myN = mine.filter(Boolean).length, C = LCELLS[idx];
    const adj = C.isle || lAdjOf_(idx).some(k => mine[k]);
    let cost = landCost_(idx, c, name), msg;
    if (c.o === name) { if (c.l >= 3) return { ok: false, msg: '방어가 가장 높아요' }; msg = '방어를 올렸어요! 🛡'; c.l++; }
    else {
      if (myN > 0 && !adj) return { ok: false, msg: '내 땅 바로 옆 땅만 차지할 수 있어요', land: landState_(name) };
      if (cf.lock && C.s) { const hs = li.hold; if (hs.length >= 2 && hs[0][C.s] === name && hs[1][C.s] === name) return { ok: false, msg: '2주 연속 가진 특별한 땅이라 이번 주는 쉬어요. 다른 친구에게도 기회를!', land: landState_(name) }; }
      msg = c.o ? c.o + '의 땅을 빼앗았어요! ⚔️' : '깃발을 꽂았어요! 🚩'; c.o = name; c.l = 0;
    }
    if (pts < cost) return { ok: false, msg: '깃발 포인트가 ' + (cost - pts) + '점 모자라요', land: landState_(name) };
    sh.getRange(idx + 2, 2, 1, 3).setValues([[c.o, c.l, new Date()]]); landSpend_(name, cost);
    const st = landState_(name); const ti = C.s ? (C.s === 'jeju' ? (st.hold.jeju === name ? cf.t.jeju : '') : cf.t[C.s]) : '';
    if (ti && c.o === name && c.l === 0) msg += ' 🏅 「' + ti + '」 칭호를 얻었어요!';
    return { ok: true, msg: msg, land: st };
  } finally { lock.releaseLock(); }
}
function adminLandReset(pin) { if (!pinOk_(pin)) return { ok: false }; const sh = tab_('영토', ['칸', '주인', '방어', '시각', '시즌']); if (sh.getLastRow() > 1) sh.getRange(2, 1).setValue('reset'); landSheet_(); return { ok: true }; }

const TX_PINROW = 6;
/* ===== 문구 고치기 · 우리 반 게시판 ===== */
function txMain_(pin) { const keep = CLS; CLS = ''; try { return pinEq_(pin, cfgSheet_().getRange(TX_PINROW, 2).getValue()); } finally { CLS = keep; } }
function txSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('문구');
  if (!sh) { sh = ss.insertSheet('문구'); sh.getRange(1, 1, 1, 3).setValues([['원래 문구', '바꿀 문구', '고친 때']]).setFontWeight('bold').setBackground('#fff2cc'); sh.setColumnWidth(1, 380); sh.setColumnWidth(2, 380); sh.setFrozenRows(1); }
  return sh;
}
function getTexts() {
  const sh = txSheet_(); const n = sh.getLastRow(); if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, 2).getValues().filter(r => String(r[0]).trim() !== '').map(r => [String(r[0]).replace(/^'/, ''), String(r[1]).replace(/^'/, '')]);
}
function adminTextSet(pin, from, to) {
  if (!txMain_(pin)) return { ok: false, why: 'main' };
  from = String(from || '').slice(0, 300); to = String(to == null ? '' : to).slice(0, 300); if (!from.trim()) return { ok: false };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const sh = txSheet_(); const n = sh.getLastRow(); let row = 0;
    if (n > 1) { const v = sh.getRange(2, 1, n - 1, 1).getValues(); for (let i = 0; i < v.length; i++) if (String(v[i][0]).replace(/^'/, '') === from) { row = i + 2; break; } }
    if (to === from) { if (row) sh.deleteRow(row); }
    else { if (!row) row = sh.getLastRow() + 1; sh.getRange(row, 1, 1, 3).setValues([["'" + from, "'" + to, new Date()]]); }
    return { ok: true, list: getTexts() };
  } finally { lock.releaseLock(); }
}
const BAD_ = ['씨발','시발','ㅅㅂ','ㅆㅂ','병신','ㅂㅅ','븅신','개새','새끼','ㅅㄲ','지랄','ㅈㄹ','닥쳐','꺼져','미친','ㅁㅊ','존나','졸라','ㅈㄴ','fuck','shit','바보','멍청','등신','찐따','죽어','엿먹'];
function badOk_(t) { const s = String(t).replace(/\s/g, '').toLowerCase(); return !BAD_.some(w => s.indexOf(w) >= 0); }
function txClean_(v, n) { return String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').replace(/^[=+\-@]/, "'$&").slice(0, n || 40); }
function bSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet(); let sh = ss.getSheetByName(nm_('게시판'));
  if (!sh) { sh = ss.insertSheet(nm_('게시판')); sh.getRange(1, 1, 1, 6).setValues([['번호', '시각', '이름', '글', '좋아요', '숨김']]).setFontWeight('bold').setBackground('#fff2cc'); sh.setFrozenRows(1); sh.setColumnWidth(4, 420); }
  return sh;
}
function bOpen_() { return prop_('board_' + (CLS || 'main')) !== 'off'; }
function getPosts() {
  const sh = bSheet_(); const n = sh.getLastRow(); const open = bOpen_();
  if (n < 2) return { open: open, posts: [] };
  const st = Math.max(2, n - 79);
  const v = sh.getRange(st, 1, n - st + 1, 6).getValues();
  const fmt = d => d instanceof Date ? Utilities.formatDate(d, 'Asia/Seoul', 'M/d HH:mm') : String(d || '');
  return { open: open, posts: v.filter(r => r[0] && !r[5]).map(r => { let L = []; try { L = JSON.parse(r[4] || '[]'); } catch (e) {} return { id: Number(r[0]), at: fmt(r[1]), name: String(r[2]), text: String(r[3]), likes: L }; }).reverse() };
}
function postBoard(name, text) {
  name = txClean_(name, 20); text = String(text || '').replace(/[\r\n]+/g, ' ').trim().slice(0, 80);
  if (!/^\d+번 /.test(name) || !text) return { ok: false, why: 'empty' };
  if (!bOpen_() && !/^0번 /.test(name)) return { ok: false, why: 'closed' };
  if (!badOk_(text)) return { ok: false, why: 'bad' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const cache = CacheService.getScriptCache(), ck = 'bp_' + (CLS || 'main') + '_' + name;
    if (cache.get(ck) && !/^0번 /.test(name)) return { ok: false, why: 'fast' };
    const sh = bSheet_(); const n = sh.getLastRow(); const id = n > 1 ? (Number(sh.getRange(n, 1).getValue()) || n) + 1 : 1;
    sh.appendRow([id, new Date(), name, txClean_(text, 80), '[]', '']); cache.put(ck, '1', 20);
    return Object.assign({ ok: true }, getPosts());
  } finally { lock.releaseLock(); }
}
function likePost(id, name) {
  name = txClean_(name, 20); const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const sh = bSheet_(); const n = sh.getLastRow(); if (n < 2) return getPosts();
    const v = sh.getRange(2, 1, n - 1, 1).getValues();
    for (let i = 0; i < v.length; i++) if (Number(v[i][0]) === Number(id)) {
      const c = sh.getRange(i + 2, 5); let L = []; try { L = JSON.parse(c.getValue() || '[]'); } catch (e) {}
      const k = L.indexOf(name); if (k >= 0) L.splice(k, 1); else L.push(name); c.setValue(JSON.stringify(L)); break;
    }
    return getPosts();
  } finally { lock.releaseLock(); }
}
function adminPostDel(pin, id) {
  if (!pinOk_(pin)) return { ok: false };
  const sh = bSheet_(); const n = sh.getLastRow();
  if (n > 1) { const v = sh.getRange(2, 1, n - 1, 1).getValues(); for (let i = 0; i < v.length; i++) if (Number(v[i][0]) === Number(id)) { sh.getRange(i + 2, 6).setValue('숨김'); break; } }
  return Object.assign({ ok: true }, getPosts());
}
function adminBoardOpen(pin, open) {
  if (!pinOk_(pin)) return { ok: false };
  propSet_('board_' + (CLS || 'main'), open ? 'on' : 'off');
  return Object.assign({ ok: true }, getPosts());
}

/* ===== ⛄ 입구의 겨울방학 탭 =====
 * 날마다 출석과 접속 시간(분)만 읽어서 보내요. 학생 기록은 읽기만 하고 바꾸지 않아요.
 * 학생: vacMine(자기 것만), vacSum(3등까지 뽑을 때 쓰는 합계) · 선생님: adminVac(비밀번호가 맞을 때만 모두) */
function vacRange_(a, b) { return /^\d{4}-\d{2}-\d{2}$/.test(String(a)) && /^\d{4}-\d{2}-\d{2}$/.test(String(b)) && a <= b && (new Date(b) - new Date(a)) / 864e5 <= 120; }
function vacDays_(s, from, to) { const o = {}, D = s.dl || {}; Object.keys(D).forEach(k => { if (k >= from && k <= to) o[k] = Math.round(Number((D[k] || {}).m) || 0); }); return o; }
function vacAll_(from, to) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nm_('저장(건드리지 마세요)')), out = {};
  if (!sh || sh.getLastRow() < 2) return out;
  sh.getRange(2, 1, sh.getLastRow() - 1, Math.min(sh.getLastColumn(), 7)).getValues().forEach(r => {
    const n = String(r[0] || '').replace(/^'/, ''); if (!/^\d+번 /.test(n) || /^0번 /.test(n) || /^\d+번 손님/.test(n)) return;
    let s; try { s = JSON.parse(r.slice(2).map(x => String(x == null ? '' : x).replace(/^'/, '')).join('')); } catch (e) { return; }
    if (s && !s.reset) out[n] = vacDays_(s, from, to);
  });
  return out;
}
function vacMine(name, from, to) {
  if (!vacRange_(from, to)) return { ok: false, why: 'range' };
  name = clean_(name, 20).slice(0, 20); if (/^0번 /.test(name)) return { ok: true, days: {} };
  let s = null; try { const x = stateRow_(name); if (x) s = JSON.parse(joinParts_(x.v.slice(2, 7))); } catch (e) { s = null; }
  return { ok: true, days: s && !s.reset ? vacDays_(s, from, to) : {} };
}
/* 순위용 합계: 날마다 몇 분인지는 빼고, 출석한 날과 모두 더한 시간만 (10분 동안 기억) */
function vacSum(from, to) {
  if (!vacRange_(from, to)) return { ok: false, why: 'range' };
  const ck = 'vacsum_' + (CLS || 'main') + '_' + from + '_' + to; let C = null;
  try { C = CacheService.getScriptCache(); const c = C.get(ck); if (c) return JSON.parse(c); } catch (e) {}
  const A = vacAll_(from, to), out = { ok: true, list: Object.keys(A).map(n => ({ name: n, d: Object.keys(A[n]), m: Object.keys(A[n]).reduce((t, k) => t + A[n][k], 0) })).filter(x => x.d.length) };
  try { C.put(ck, JSON.stringify(out), 600); } catch (e) {}
  return out;
}
function adminVac(t, from, to) {
  if (!pinOk_(t)) return { ok: false };
  if (!vacRange_(from, to)) return { ok: false, why: 'range' };
  return { ok: true, days: vacAll_(from, to), roster: getRoster() };
}
/* 겨울방학 탭 설정: 반마다 따로. 세 게임의 방학 도장판 날짜와는 따로예요 (도장이 지워지지 않게) */
function vacCfg() {
  let o = {}; try { o = JSON.parse(prop_('vactab_' + (CLS || 'main')) || '{}') || {}; } catch (e) {}
  return { name: o.name || '겨울방학', on: o.on === 0 ? 0 : 1, top: o.top === 0 ? 0 : 1, from: o.from || '2027-01-07', to: o.to || '2027-03-01' };
}
function adminVacSet(pin, o) {
  if (!pinOk_(pin)) return { ok: false };
  o = o || {}; const c = vacCfg();
  if (o.from != null || o.to != null) { if (!vacRange_(o.from, o.to)) return { ok: false, why: 'range' }; c.from = o.from; c.to = o.to; }
  if (typeof o.name === 'string') { const n = o.name.replace(/[<>"'&\\\r\n]/g, '').trim().slice(0, 10); if (n) c.name = n; }
  if (o.on === 0 || o.on === 1) c.on = o.on;
  if (o.top === 0 || o.top === 1) c.top = o.top;
  propSet_('vactab_' + (CLS || 'main'), JSON.stringify(c));
  return { ok: true, cfg: vacCfg() };
}
/* 입구의 「인빅투스」: 반마다 따로 열고 잠가요. 처음에는 잠겨 있어요 */
function invCfg() {
  let o = {}; try { o = JSON.parse(prop_('invic_' + (CLS || 'main')) || '{}') || {}; } catch (e) {}
  return { open: o.open === 1 ? 1 : 0, show: o.show === 0 ? 0 : 1, sync: o.sync === 0 ? 0 : 1, rank: o.rank === 0 ? 0 : 1 };
}
function adminInvSet(pin, o) {
  if (!pinOk_(pin)) return { ok: false };
  o = o || {}; const c = invCfg();
  if (o.open === 0 || o.open === 1) c.open = o.open;
  if (o.show === 0 || o.show === 1) c.show = o.show;
  if (o.sync === 0 || o.sync === 1) c.sync = o.sync;
  if (o.rank === 0 || o.rank === 1) c.rank = o.rank;
  propSet_('invic_' + (CLS || 'main'), JSON.stringify(c));
  return { ok: true, cfg: invCfg() };
}
/* 인빅투스 기록 잇기: 휴대폰과 갤럭시북에서 이어 하도록 「인빅투스 저장」 탭에 학생마다 한 줄로 적어요.
   수학 기록과는 따로예요. 덮어쓸 때는 그 전 기록을 같은 줄에 남겨요(하루 첫 저장, 겹쳤을 때, 새로 시작했을 때) */
const INVHEAD = ['번호·이름', '저장한 때', '저장 번호', '레벨', '이야기', '원정', '기록(건드리지 마세요)', '그 전 기록', '그 전 기록 때', '겹친 기록', '겹친 때'];
const INVMAX = 45000;
function invName_(name, pw) { name = pvAuth_(name, pw); return /^\d+번 ./.test(name) && !/^\d+번 손님/.test(name) ? name : ''; }
function invRow_(name) { const sh = ss_().getSheetByName(nm_('인빅투스 저장')); if (!sh) return null; const r = findRow_(sh, name); return r ? { sh: sh, row: r, v: sh.getRange(r, 1, 1, INVHEAD.length).getValues()[0] } : null; }
function invTxt_(x) { return String(x == null ? '' : x).replace(/^'/, ''); }
/* v: 이 기기가 마지막으로 맞춘 저장 번호. 같으면 기록은 보내지 않아요 */
function invLoad(name, pw, v) {
  if (!invCfg().sync) return { ok: false, why: 'off' };
  name = invName_(name, pw); if (!name) return { ok: false, why: 'pw' };
  const x = invRow_(name); if (!x) return { ok: true, v: 0, s: null };
  const n = Number(x.v[2]) || 0;
  return n === Number(v) ? { ok: true, v: n, same: 1 } : { ok: true, v: n, s: invTxt_(x.v[6]) || null };
}
/* base가 지금 저장 번호와 다르면 덮어쓰지 않고 지금 기록을 돌려줘요. 어느 쪽을 쓸지는 게임이 정해서 다시 보내요 */
function invSave(name, pw, s, base, o) {
  if (!invCfg().sync) return { ok: false, why: 'off' };
  name = invName_(name, pw); if (!name) return { ok: false, why: 'pw' };
  s = String(s || ''); o = o || {};
  if (!s || s.length > INVMAX || /[<>]/.test(s)) return { ok: false, why: 'bad' };
  let S; try { S = JSON.parse(s).S; } catch (e) { S = null; }
  if (!S || typeof S.step !== 'number') return { ok: false, why: 'bad' };
  const now = new Date(), sum = [Number(S.lv) || 1, Number(S.step) || 0, Number(S.vc) || 0];
  let x = invRow_(name);
  if (!x) { /* 처음 저장하는 학생만 줄을 만들 때 잠금을 써요 */
    const lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      x = invRow_(name);
      if (!x) {
        const sh = tab_('인빅투스 저장', INVHEAD);
        sh.getRange(sh.getLastRow() + 1, 1, 1, INVHEAD.length).setValues([[name, now, 1].concat(sum, ["'" + s, '', '', '', ''])]);
        SpreadsheetApp.flush();
        return { ok: true, v: 1 };
      }
    } finally { lock.releaseLock(); }
  }
  const n = Number(x.v[2]) || 0, old = invTxt_(x.v[6]);
  if (n !== Number(base)) return { ok: false, why: 'old', v: n, s: old };
  let pv = x.v[7], pt = x.v[8], lv = x.v[9], lt = x.v[10];
  if (ds_(x.v[1]) !== today_()) { pv = old; pt = x.v[1]; }
  if (o.over) { lv = old; lt = now; }
  const q = t => { t = invTxt_(t); return t ? "'" + t : ''; };
  x.sh.getRange(x.row, 2, 1, INVHEAD.length - 1).setValues([[now, n + 1].concat(sum, [q(s), q(pv), pt, q(lv), lt])]);
  return { ok: true, v: n + 1 };
}
/* 인빅투스 순위표: 우리 반의 모험 점수. 겨루기 상대로 만날 수 있게 영웅과 입은 장비도 함께 줘요. 1분 동안 기억해요. 선생님은 순위에 넣지 않아요 */
function invRank() {
  const c = invCfg(); if (!c.rank || !c.sync) return { off: 1, list: [] };
  const ck = 'invrk|' + (CLS || 'main'), K = CacheService.getScriptCache();
  try { const g = K.get(ck); if (g) return JSON.parse(g); } catch (e) {}
  const sh = ss_().getSheetByName(nm_('인빅투스 저장')), L = [], n = sh ? sh.getLastRow() : 0, num = (x, a, b) => Math.max(a, Math.min(b, Math.floor(Number(x) || 0)));
  if (n > 1) sh.getRange(2, 1, n - 1, 7).getValues().forEach(r => {
    const name = invTxt_(r[0]); if (!name || isTeacher_(name)) return;
    try {
      const o = JSON.parse(invTxt_(r[6])), S = o.S, eq = {}, st = {};
      'hcwabnr'.split('').forEach(k => { const t = num(S.eq && S.eq[k], 0, 99); eq[k] = t; const u = num(S.st && S.st[k + t], 0, 5); if (u) st[k] = u; });
      L.push({ n: name.replace(/[<>&"']/g, ''), p: num(o.R && o.R.p, 0, 99999), lv: num(S.lv, 1, 100), h: num(S.hero, 0, 5), eq: eq, st: st });
    } catch (e) {}
  });
  L.sort((a, b) => b.p - a.p || b.lv - a.lv);
  const out = { list: L.slice(0, 40) };
  try { K.put(ck, JSON.stringify(out), 60); } catch (e) {}
  return out;
}
/* 게임 안의 관리자 모드를 켤 때 선생님 비밀번호만 확인해요 */
function invAdm(pin) { return { ok: pinOk_(pin) }; }
