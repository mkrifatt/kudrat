(() => {
'use strict';
const projects = {"nihongo":{"en":["JLPT N5 grammar lessons in Bengali and English.",["Study 10 grammar lessons with examples.","Practice with 50 quiz questions and instant feedback.","Sign in to save learning progress."],[["Overview","Choose a lesson from the N5 curriculum.","NihongoLift landing page"],["Lesson","Read a grammar explanation with Japanese examples.","N5 grammar lesson"],["Quiz","Answer practice questions and check your understanding.","N5 practice quiz"]]],"ja":["ベンガル語と英語で学べるJLPT N5文法アプリ。",["例文付きの文法レッスンを10本学べます。","全50問の練習問題で理解度を確認できます。","ログインすると学習の進捗を保存できます。"],[["概要","N5のカリキュラムから学習を始めます。","NihongoLiftのホーム画面"],["レッスン","日本語の例文とともに文法を学べます。","N5文法レッスンの画面"],["クイズ","練習問題を解き、理解度を確認できます。","N5練習クイズの画面"]]],"tech":["React","Java","Spring Boot","PostgreSQL"]},"bazar":{"en":["A storefront with a product catalog and a demo checkout.",["Browse the catalog and choose a product.","Try a demo checkout without real payment.","Review or cancel saved demo orders."],[["Catalog","Browse the product selection and prices.","Bazar Shodai product catalog"],["Checkout","Review a Samsung Galaxy A54 demo order. No real payment is collected.","Bazar Shodai checkout screen"],["Orders","An empty order history before making a demo order in this browser.","Bazar Shodai order history"]]],"ja":["商品一覧とデモ注文を備えたオンラインストア。",["商品一覧から気になる商品を選べます。","実際の支払いなしで注文手続きを試せます。","保存したデモ注文の確認やキャンセルができます。"],[["商品一覧","商品と価格を一覧で確認できます。","Bazar Shodaiの商品一覧画面"],["注文手続き","Samsung Galaxy A54のデモ注文を確認できます。実際の支払いはありません。","Bazar Shodaiの注文手続き画面"],["注文履歴","このブラウザーでデモ注文を行う前の空の注文履歴です。","Bazar Shodaiの注文履歴画面"]]],"tech":["React","Node.js","Express","MongoDB"]},"eagle":{"en":["An IT services catalog with a demo booking flow.",["Explore available IT services.","Review service details and submit a demo booking.","See or cancel demo bookings in your list."],[["Services","Browse the available IT services.","EagleSoft service catalog"],["Booking","Review the website development service before making a demo booking. No payment is collected.","EagleSoft demo booking screen"],["Bookings","An empty bookings view before making a demo booking in this browser.","EagleSoft bookings list"]]],"ja":["ITサービスの一覧とデモ予約を備えたアプリ。",["提供しているITサービスを閲覧できます。","サービス内容を確認し、デモ予約を登録できます。","登録済みのデモ予約を確認・キャンセルできます。"],[["サービス一覧","提供しているITサービスを一覧で確認できます。","EagleSoftのサービス一覧画面"],["予約手続き","Webサイト制作サービスの内容を確認します。デモ予約に支払いはありません。","EagleSoftのデモ予約画面"],["予約一覧","このブラウザーでデモ予約を行う前の空の予約一覧です。","EagleSoftの予約一覧画面"]]],"tech":["React","Node.js","Express","MongoDB"]},"team":{"en":["A searchable directory of eight English football clubs.",["Browse a curated club directory.","Search by club name, city, or stadium.","Open a club profile to see the home ground."],[["Directory","Browse all eight clubs in one place.","Team Tracker club directory"],["Search","Searching for Anfield finds Liverpool.","Team Tracker filtered search results"],["Club profile","Liverpool’s profile shows its city and its home ground, Anfield.","Team Tracker Liverpool club profile"]]],"ja":["イングランドのサッカークラブ8チームを検索できるアプリ。",["8チームを一覧で閲覧できます。","クラブ名・都市・スタジアムで絞り込めます。","クラブ詳細で本拠地の情報を確認できます。"],[["クラブ一覧","8チームを一覧で閲覧できます。","Team Trackerのクラブ一覧画面"],["検索","アンフィールドで検索すると、リヴァプールが表示されます。","Team Trackerの検索結果画面"],["クラブ詳細","リヴァプールの所在地と本拠地アンフィールドを確認できます。","Team Trackerのリヴァプール詳細画面"]]],"tech":["React","JavaScript","CSS"]}};
const ui = {
 en: {close:'Close project details', details:'Project details', features:'What it does', tech:'Technology', screenshots:'Project screenshots', previous:'Previous screenshot', next:'Next screenshot', screenshotNote:'Screenshots from the live app'},
 ja: {close:'プロジェクト詳細を閉じる', details:'プロジェクト詳細', features:'主な機能', tech:'使用技術', screenshots:'プロジェクトの画面', previous:'前の画面', next:'次の画面', screenshotNote:'公開アプリの実際の画面'}
};
if (typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
const cards = [...document.querySelectorAll('.card[data-project]')];
if (!cards.length) return;
const modal = document.createElement('dialog');
modal.className = 'project-modal';
modal.id = 'project-modal';
modal.setAttribute('aria-labelledby','project-modal-title');
modal.innerHTML = `<div class="project-modal-inner">
<header class="project-modal-header"><div><p class="project-kicker"></p><h2 id="project-modal-title"></h2><p class="project-intro"></p></div><button type="button" class="project-close" autofocus>×</button></header>
<div class="project-body"><section class="project-overview"><h3 class="project-features"></h3><ul class="project-points"></ul><p class="project-tech-label"></p><ul class="project-tech-list"></ul><div class="project-modal-links"></div></section>
<section class="project-gallery"><figure><div class="project-image"><img width="1440" height="900" decoding="async"></div><figcaption aria-live="polite" aria-atomic="true"></figcaption></figure><div class="project-controls"><div class="project-tabs"></div><div class="project-arrows"><button type="button" class="project-prev">←</button><button type="button" class="project-next">→</button></div></div></section></div></div>`;
document.body.append(modal);
const get = (s) => modal.querySelector(s);
const close = get('.project-close');
const prev = get('.project-prev');
const next = get('.project-next');
const tabs = get('.project-tabs');
const image = get('img');
const gallery = get('.project-gallery');
let active, opener, slide = 0;
const lang = () => document.documentElement.lang.toLowerCase().startsWith('ja') ? 'ja' : 'en';
function el(tag, content) { const n = document.createElement(tag); n.textContent = content; return n; }
function fillList(selector, items) { get(selector).replaceChildren(...items.map(item => el('li',item))); }
function showSlide(n) {
 const key = active.dataset.project;
 const shots = projects[key][lang()][2];
 slide = (n + shots.length) % shots.length;
 const [name, caption, alt] = shots[slide];
 image.alt = alt;
 const src = './assets/project-screens/' + key + '-' + (slide + 1) + '.jpg';
 if (image.getAttribute('src') !== src) image.src = src;
 const counter = el('span',String(slide+1).padStart(2,'0')+' / '+String(shots.length).padStart(2,'0'));
 counter.className = 'project-counter';
 get('figcaption').replaceChildren(counter,document.createTextNode(name+' · '+caption));
 [...tabs.children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===slide)));
}
function translateCards() {
 cards.forEach(card=> {
  const label = card.querySelector('.project-title-trigger');
  const hint = card.querySelector('.project-detail-hint');
  if (label && hint) {
   hint.textContent = ui[lang()].details + ' ↗';
   label.setAttribute('aria-label',label.querySelector('.project-title-name').textContent + ' — ' + ui[lang()].details);
  }
 });
}
function render() {
 const key = active.dataset.project, project = projects[key], language = lang(), labels = ui[language];
 const [intro, points, shots] = project[language];
 const heading = active.querySelector('.project-title-name');
 get('.project-kicker').textContent = labels.screenshotNote;
 get('#project-modal-title').textContent = heading.textContent;
 get('.project-intro').textContent = intro;
 get('.project-features').textContent = labels.features;
 fillList('.project-points',points);
 get('.project-tech-label').textContent = labels.tech;
 fillList('.project-tech-list',project.tech);
 gallery.setAttribute('aria-label',labels.screenshots);
 close.setAttribute('aria-label',labels.close);
 prev.setAttribute('aria-label',labels.previous);
 next.setAttribute('aria-label',labels.next);
 tabs.replaceChildren(...shots.map(([name],i)=> {
  const b = el('button',name);
  b.type = 'button';
  b.addEventListener('click',()=>showSlide(i));
  return b;
 }));
 get('.project-modal-links').replaceChildren(...[...active.querySelectorAll('.project-links a')].map((source,i)=> {
   const link = source.cloneNode(true);
   link.className = i === 0 ? 'project-outbound project-primary' : 'project-outbound';
   return link;
 }));
 showSlide(slide);
}
function open(card) {
 if (modal.open || !projects[card.dataset.project]) return;
 active = card;
 opener = card.querySelector('.project-title-trigger');
 slide = 0;
 render();
 modal.showModal();
 document.documentElement.classList.add('project-modal-open');
 close.focus();
}
cards.forEach(card=> {
 const title = card.querySelector('h3');
 if (!title) return;
 const button = el('button','');
 button.type='button';
 button.className='project-title-trigger';
 button.setAttribute('aria-haspopup','dialog');
 button.setAttribute('aria-controls',modal.id);
 const name = el('span',title.textContent);
 name.className='project-title-name';
 button.append(name);
 title.replaceChildren(button);
 const hint = el('span','');
 hint.className='project-detail-hint';
 title.insertAdjacentElement('afterend',hint);
 card.classList.add('project-activatable');
 card.addEventListener('click',e=>{
   const interactive = e.target.closest('a,button,input,select,textarea');
   if (interactive && interactive !== button) return;
   if (window.getSelection()?.toString() && interactive !== button) return;
   open(card);
 });
});
translateCards();
close.addEventListener('click',()=>modal.close());
prev.addEventListener('click',()=>showSlide(slide-1));
next.addEventListener('click',()=>showSlide(slide+1));
modal.addEventListener('click',event=>{if(event.target===modal) modal.close();});
modal.addEventListener('keydown',event=>{
 if (event.altKey || event.ctrlKey || event.metaKey) return;
 if (event.key==='ArrowLeft' || event.key==='ArrowRight') {
  event.preventDefault(); showSlide(slide + (event.key==='ArrowRight' ? 1 : -1));
 }
});
modal.addEventListener('close',()=>{
 document.documentElement.classList.remove('project-modal-open');
 if (opener?.isConnected) opener.focus({preventScroll:true});
 active = null;
});
new MutationObserver(()=>{
 translateCards();
 if(modal.open && active) render();
}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
