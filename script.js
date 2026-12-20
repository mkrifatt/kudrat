'use strict';
const filters=[...document.querySelectorAll('[data-filter]')];
const cards=[...document.querySelectorAll('[data-category]')];
const status=document.getElementById('filter-status');
for(const button of filters)button.addEventListener('click',()=>{
  const category=button.dataset.filter;
  let shown=0;
  for(const card of cards){
    const match=category==='all'||card.dataset.category.split(' ').includes(category);
    card.hidden=!match;if(match)shown++;
  }
  for(const b of filters)b.setAttribute('aria-pressed',String(b===button));
  status.textContent=shown+' '+(shown===1?'project':'projects');
});
const motion=document.getElementById('motion');
const prefers=window.matchMedia('(prefers-reduced-motion: reduce)');
let paused=false;
try{paused=localStorage.getItem('portfolio-motion')==='paused'}catch{}
function renderMotion(){
  const stopped=paused||prefers.matches;
  document.documentElement.classList.toggle('reduce-motion',stopped);
  motion.setAttribute('aria-pressed',String(stopped));
  motion.textContent=prefers.matches?'Motion off (system)':(paused?'Resume motion':'Pause motion');
  motion.disabled=prefers.matches;
}
motion.hidden=false;renderMotion();
motion.addEventListener('click',()=>{
  paused=!paused;
  try{localStorage.setItem('portfolio-motion',paused?'paused':'running')}catch{}
  renderMotion();
});
prefers.addEventListener?.('change',renderMotion);
document.getElementById('year').textContent=String(new Date().getFullYear());
// English / Japanese interface
const languageSwitch = document.createElement('div');
languageSwitch.className = 'language-switch';
languageSwitch.setAttribute('role', 'group');
languageSwitch.setAttribute('aria-label', 'Language / 言語');
languageSwitch.innerHTML = '<button type="button" data-lang="en">English</button><button type="button" data-lang="ja">日本語</button>';
document.querySelector('.nav').append(languageSwitch);
const translations = [
  ['.skip', '本文へスキップ'],
  ['.nav nav a:nth-child(1)', 'プロジェクト'],
  ['.nav nav a:nth-child(2)', 'スキル'],
  ['.nav nav a:nth-child(3)', 'プロフィール'],
  ['.hero-copy .overline', '<i></i> 開発者ポートフォリオ <span>// 日本</span>'],
  ['.hero-sub', '<strong>Java、Spring Boot、React</strong>でWebアプリを開発しています。製造業で培った精密さをソフトウェア開発に生かしています。'],
  ['.actions .primary', 'プロジェクトを見る <span aria-hidden="true">↗</span>'],
  ['.actions .btn:not(.primary)', 'プロフィール'],
  ['#work .section-title .overline', '// 01 / 制作実績'],
  ['#work .section-title h2', 'プロジェクト一覧<span>.</span>'],
  ['#work .section-title > p', 'フルスタックの試作とこれまでのReact作品。'],
  ['[data-filter="all"]', 'すべて'],
  ['[data-filter="backend"]', 'バックエンド'],
  ['[data-filter="frontend"]', 'フロントエンド'],
  ['.card:nth-child(1) .card-top span:first-child', '01 // 公開プロジェクト'],
  ['.card:nth-child(1) .badge', '公開中'],
  ['.card:nth-child(1) > p', '英語・ベンガル語で学べるJLPT N5文法アプリ。10レッスン、練習問題50問、学習進捗の保存に対応しています。React、Spring Boot、PostgreSQLを使用しています。'],
  ['.card.feature .nihongolift-live-link', '公開サイト ↗'],
  ['.card:nth-child(2) .card-top span:first-child', '02 // フルスタック'],
  ['.card:nth-child(2) > p', 'Reactのフロントエンド、Node.jsのバックエンド、MongoDBを使ったECプロジェクト。'],
  ['.card:nth-child(3) .card-top span:first-child', '03 // フロントエンド'],
  ['.card:nth-child(3) > p', 'ITソリューション向けWebアプリのReactフロントエンド。'],
  ['.card:nth-child(4) .card-top span:first-child', '04 // フロントエンド'],
  ['.card:nth-child(4) > p', 'イングランドのサッカークラブ8チームを検索し、本拠地の情報を確認できるReactアプリ。'],
  ['.bazar-live-link', '公開デモ ↗'],
  ['.eagle-live-link', '公開デモ ↗'],
  ['.team-live-link', '公開デモ ↗'],
  ['.github-link', 'GitHub ↗'],
  ['.project-link:not(.nihongolift-live-link):not(.bazar-live-link):not(.eagle-live-link):not(.team-live-link):not(.github-link):not(.client-link):not(.server-link)', 'リポジトリを見る ↗'],
  ['.client-link', 'GitHub · クライアント ↗'],
  ['.server-link', 'GitHub · サーバー ↗'],
  ['.card:nth-child(4) .tags li:nth-child(3)', 'クラブ一覧'],
  ['#stack .section-title .overline', '// 02 / ツールキット'],
  ['#stack .section-title h2', '技術スタック<span>.</span>'],
  ['.stack > div:nth-child(1) h3', 'フロントエンド'],
  ['.stack > div:nth-child(2) h3', 'バックエンド・データ'],
  ['.stack > div:nth-child(3) h3', 'ツール・学習中'],
  ['.stack > div:nth-child(3) p:last-child', 'Git · GitHub · LinuxとTCP/IPの基礎（学習中）'],
  ['#about .section-title .overline', '// 03 / 経歴'],
  ['#about .section-title h2', 'プロフィール<span>.</span>'],
  ['.about > div:first-child h3', '製造業からソフトウェア開発へ'],
  ['.about > div:first-child p', '2026年3月にAI・ロボット分野のICT専門課程を卒業し、同年4月にSunrise Industriesに入社しました。製造業で働きながら、個人でWebアプリを開発しています。日本で実装に貢献し、チームから学べるソフトウェアエンジニアの仕事を目指しています。'],
  ['.about > div:first-child a', 'GitHubでつながる ↗'],
  ['.footer a', 'トップへ ↑'],
  ['.cv-link', '履歴書を見る'],
];
const translatedNodes = translations.flatMap(([selector, ja]) => [...document.querySelectorAll(selector)].map(node => ({ node, ja, en: node.innerHTML })));
let language = 'en';
try { if (localStorage.getItem('portfolio-language') === 'ja') language = 'ja'; } catch {}
function renderLanguage() {
  document.documentElement.lang = language;
  translatedNodes.forEach(({ node, ja, en }) => { node.innerHTML = language === 'ja' ? ja : en; });
  languageSwitch.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === language)));
  document.querySelector('.nav nav').setAttribute('aria-label', language === 'ja' ? 'メインナビゲーション' : 'Main navigation');
  document.querySelector('.filters').setAttribute('aria-label', language === 'ja' ? 'プロジェクトを絞り込む' : 'Filter projects');
  document.querySelector('.about > div[lang="ja"]').hidden = language === 'ja';
  const count = cards.filter(card => !card.hidden).length;
  status.textContent = language === 'ja' ? `${count}件のプロジェクト` : `${count} ${count === 1 ? 'project' : 'projects'}`;
  motion.textContent = language === 'ja' ? (prefers.matches ? '動きを停止中（システム設定）' : paused ? '動きを再開' : '動きを停止') : (prefers.matches ? 'Motion off (system)' : paused ? 'Resume motion' : 'Pause motion');

}
languageSwitch.addEventListener('click', event => { const button = event.target.closest('button[data-lang]'); if (!button) return; language = button.dataset.lang; try { localStorage.setItem('portfolio-language', language); } catch {} renderLanguage(); });
filters.forEach(button => button.addEventListener('click', renderLanguage));
motion.addEventListener('click', renderLanguage);
prefers.addEventListener?.('change', renderLanguage);
renderLanguage();
