// node build.mjs → site/（英日）。文はここ
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { list } from './combos.mjs'; import { gallery } from './gallery.mjs'
process.chdir(import.meta.dirname); const B = 'https://nishida-s-08.github.io/felt-cat/'
const T = {
  en: { title: 'Your cat, in felt', desc: 'Pick your cat’s coat and eyes and get a needle-felted version of it, sitting on a shelf in your browser. Save it as a picture or a short film. Free, no account.', sw: '日本語', h: 'Your cat, in felt', p: 'Pick the coat and the eyes. Nothing is uploaded, it is all made in your browser.', name: 'Name', ph: 'Mochi', pattern: 'Pattern', patterns: { solid: 'One colour', tabby: 'Tabby', tabbywhite: 'Tabby and white', tuxedo: 'Tuxedo', calico: 'Calico', tortie: 'Tortie', point: 'Siamese', patches: 'White with patches' }, coat: 'Coat', coats: { black: 'Black', grey: 'Grey', blue: 'Blue grey', silver: 'Silver', white: 'White', cream: 'Cream', orange: 'Orange', brown: 'Brown' }, eyes: 'Eyes', eye: { amber: 'Amber', green: 'Green', blue: 'Blue', copper: 'Copper', odd: 'One of each' }, fur: 'Fur', furs: { short: 'Short', long: 'Long' }, ears: 'Ears', ear: { up: 'Up', fold: 'Folded' }, collar: 'Collar', collars: { none: 'None', red: 'Red', teal: 'Teal', navy: 'Navy', mustard: 'Mustard', pink: 'Pink' }, wall: 'Wall <small>(the crossed-out one saves a cut-out, with no background)</small>', walls: { none: 'No background', sage: 'Sage', rose: 'Rose', sky: 'Sky', straw: 'Straw', night: 'Night' }, pic: 'Save picture', vid: 'Save film', link: 'Send link', foot: 'The wool is made with', foot2: 'More things to open in a browser',
    js: { shooting: 'Taking the picture…', filming: 'Filming, %%', packing: 'Eight more seconds…', saved: 'Saved', fail: 'That did not work. Please try again, or take a screenshot.', novideo: 'This browser cannot save films. The picture works.', copied: 'Link copied. It opens this cat', nogl: 'Your browser could not start 3D, so the cat cannot be made here. Try a recent Chrome, Edge or Safari.', alt: 'A felt cat sitting on a wooden shelf' } },
  ja: { title: 'うちの猫を、羊毛フェルトに', desc: '毛色と柄と目の色を選ぶと、うちの子そっくりの羊毛フェルトの猫ができます。画像や短い動画で保存できます。無料、登録なし。', sw: 'English', h: 'うちの猫を、<span>羊毛フェルトに</span>', p: '毛色と柄と目の色を選んでください。すべてお使いのブラウザの中で作るので、どこにも送信されません。', name: '名前', ph: 'こむぎ', pattern: '柄', patterns: { solid: '単色', tabby: 'しま', tabbywhite: 'しまと白', tuxedo: 'ハチワレ', calico: '三毛', tortie: 'さび', point: 'シャム', patches: 'ぶち' }, coat: '毛の色', coats: { black: '黒', grey: 'グレー', blue: '青みのグレー', silver: 'シルバー', white: '白', cream: 'クリーム', orange: '茶トラの茶', brown: 'こげ茶' }, eyes: '目', eye: { amber: '琥珀', green: '緑', blue: '青', copper: '銅', odd: '左右ちがう色' }, fur: '毛の長さ', furs: { short: '短い', long: '長い' }, ears: '耳', ear: { up: '立ち耳', fold: '折れ耳' }, collar: '首輪', collars: { none: 'なし', red: '赤', teal: '青緑', navy: '紺', mustard: 'からし', pink: 'ピンク' }, wall: '壁 <small>（斜線を選ぶと、背景が透明の画像になります）</small>', walls: { none: 'なし（背景が透明）', sage: '緑', rose: 'ばら色', sky: '空色', straw: '麦わら', night: '夜' }, pic: '画像を保存', vid: '動画を保存', link: 'リンクを送る', foot: '羊毛を作っている部品：', foot2: 'ブラウザで開けるほかの作品',
    js: { shooting: '撮っています…', filming: 'コマ撮り中 %%', packing: 'あと8秒で仕上がります', saved: '保存しました', fail: 'うまくいきませんでした。もう一度試すか、画面を撮ってください。', novideo: 'このブラウザでは動画を保存できません。画像は保存できます。', copied: 'リンクをコピーしました。開くとこの猫が出ます', nogl: 'このブラウザでは3Dを動かせないため、猫を作れません。新しい Chrome・Edge・Safari でお試しください。', alt: '木の棚に座った羊毛フェルトの猫' } } }
const DOT = { black: '#262324', grey: '#85837f', blue: '#6d7680', silver: '#b9b6b0', white: '#f6f1e6', cream: '#e2c7a0', orange: '#cf8240', brown: '#7d5b42', amber: '#d49a2a', green: '#8fa545', copper: '#b0622a', odd: 'linear-gradient(90deg,#6fa5c8 50%,#d49a2a 50%)', none: 'transparent', red: '#b0402f', teal: '#3d6a6b', navy: '#3b4a73', mustard: '#c4922e', pink: '#cf8090', sage: '#b9c4b4', rose: '#d9a9a0', sky: '#a9bccb', straw: '#d8c08a', night: '#4b5670' }, first = { pattern: 'tabbywhite', coat: 'orange', eyes: 'green', fur: 'short', ears: 'up', collar: 'teal', wall: 'sage' }
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
// 共有カードのページ：絵と題名だけを持ち、開いた人は本体へ送る
const card = (l, c) => { const t = T[l], ja = l === 'ja', self = `${B}${ja ? 'ja/' : ''}c/${c.id}/`; return `<!doctype html>
<html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t.title}</title><meta name="robots" content="noindex"><meta name="description" content="${esc(t.desc)}">
<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:image" content="${B}cards/${c.id}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:url" content="${self}"><meta name="twitter:card" content="summary_large_image">
<script>location.replace('../../' + location.hash)</script></head><body><p><a href="../../">${t.title}</a></p></body></html>
` }
const page = (l) => { const t = T[l], ja = l === 'ja', up = ja ? '../' : './', self = B + (ja ? 'ja/' : '')
  const set = (key, title, O, kind) => `<fieldset id="${key}" class="${kind}"><legend>${title}</legend><div>${Object.entries(O).map(([v, n]) => `<label${kind === 'dots' ? ` title="${n}"` : ''}><input type="radio" name="${key}" value="${v}"${first[key] === v ? ' checked' : ''}>${kind === 'dots' ? `<i class="${v}" style="background:${key === 'eyes' && v === 'blue' ? '#6fa5c8' : DOT[v]}"></i><span class="sr">${n}</span>` : kind === 'faces' ? `<img src="${up}media/${v}.jpg" width="160" height="160" alt=""><span>${n}</span>` : `<span>${n}</span>`}</label>`).join('')}</div></fieldset>`
  return `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t.title}</title>
<meta name="description" content="${esc(t.desc)}"><meta name="theme-color" content="#a9b3a2">
<link rel="canonical" href="${self}"><link rel="alternate" hreflang="en" href="${B}"><link rel="alternate" hreflang="ja" href="${B}ja/">
<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:image" content="${B}media/card.jpg"><meta property="og:url" content="${self}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}media/icon.png"><link rel="stylesheet" href="${up}style.css">
</head>
<body>
<div id="view"><img src="${up}media/first.jpg" alt="" width="1000" height="1000"></div>
<main>
<a class="lang" href="${ja ? '../' : 'ja/'}" lang="${ja ? 'en' : 'ja'}">${t.sw}</a>
<h1>${t.h}</h1><p>${t.p}</p>
<form id="pick" autocomplete="off">
<label class="name"><span>${t.name}</span><input name="name" maxlength="16" placeholder="${t.ph}" enterkeyhint="done"></label>
${set('pattern', t.pattern, t.patterns, 'faces')}
${set('coat', t.coat, t.coats, 'dots')}
${set('eyes', t.eyes, t.eye, 'dots')}
<div class="two">${set('fur', t.fur, t.furs, 'words')}${set('ears', t.ears, t.ear, 'words')}</div>
${set('collar', t.collar, t.collars, 'dots')}
${set('wall', t.wall, t.walls, 'dots')}
</form>
<footer><p><a href="https://nishida-s-08.github.io/felt-new-year/${ja ? 'ja/' : ''}">${ja ? '羊と並べて、未年の年賀状にする' : 'Put them on a Year of the Sheep card'}</a></p><p><a href="pictures/">${ja ? '背景が透明の無料画像 50点' : '50 free cut-out pictures'}</a></p><p>${ja ? '犬はこちら：' : 'Have a dog?'} <a href="https://nishida-s-08.github.io/felt-dog/${ja ? 'ja/' : ''}">${ja ? 'うちの犬を、羊毛フェルトに' : 'Your dog, in felt'}</a></p><p>${t.foot} <a href="https://nishida-s-08.github.io/needle-felt/${ja ? 'ja/' : ''}">needle-felt</a></p><p><a href="https://nishida-s-08.github.io/${ja ? 'ja/' : ''}">${t.foot2}</a></p></footer>
</main>
<div id="keep"><p id="say" role="status"></p><button id="pic" type="button">${t.pic}</button><button id="vid" type="button">${t.vid}</button><button id="link" type="button">${t.link}</button></div>
<script type="application/json" id="tx">${JSON.stringify({ ...t.js, root: './' }).replaceAll('<', '\\u003c')}</script>
<script type="module" src="${up}app.js"></script>
</body>
</html>
` }
fs.rmSync('site', { recursive: true, force: true }); fs.mkdirSync('site/ja', { recursive: true }); fs.cpSync('media', 'site/media', { recursive: true }); fs.copyFileSync('src/style.css', 'site/style.css'); fs.writeFileSync('site/index.html', page('en')); fs.writeFileSync('site/ja/index.html', page('ja'))
fs.cpSync('cards', 'site/cards', { recursive: true }); for (const l of ['en', 'ja']) for (const c of list) { const d = `site/${l === 'ja' ? 'ja/' : ''}c/${c.id}`; fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(d + '/index.html', card(l, c)) }
// 素材のページ
const PT = {
  en: { title: '50 felt cats with transparent backgrounds, free to use', desc: 'Free PNG pictures of needle-felted cats, cut out with transparent backgrounds: tabby, tuxedo, calico, tortie, Siamese and more. Personal and commercial use, no credit needed.', h: 'Felt cats, <span>cut out and free</span>', p: '50 pictures of cats in needle felt: tabby, tuxedo, calico, tortie, Siamese and more. Each is a PNG, 1000 pixels square, with a transparent background. Tap one to save it.', use: 'Use them for anything, commercial work too. No credit needed. They are 3D pictures drawn by code, not photographs and not made by an image generator.', make: 'Make your own cat', own: 'Change this one', other: ['Felt dogs, cut out and free', 'https://nishida-s-08.github.io/felt-dog/pictures/'], more: 'More things to open in a browser' },
  ja: { title: '羊毛フェルトの猫の画像 50点（背景透明・無料・商用可）', desc: '羊毛フェルトの猫の、背景が透明の PNG 画像です。しま、ハチワレ、三毛、さび、シャムなど8つの柄。個人でも仕事でも無料で使えて、クレジットもいりません。', h: '羊毛フェルトの猫、<span>背景透明の無料画像</span>', p: 'しま、ハチワレ、三毛、さび、シャムなど8つの柄の、50点です。どれも1000ピクセルの正方形の PNG で、背景は透明です。押すと保存できます。', use: '個人でも仕事でも、自由に使えます。クレジットはいりません。写真でも画像生成AIの絵でもなく、プログラムで描いた3Dの絵です。', make: 'うちの猫を作る', own: 'この子を変える', other: ['羊毛フェルトの犬の画像', 'https://nishida-s-08.github.io/felt-dog/ja/pictures/'], more: 'ブラウザで開けるほかの作品' } }
const groups = (l) => { const t = T[l]; return Object.keys(t.patterns).map((b) => ({ name: t.patterns[b], items: list.filter((c) => c.pattern === b && c.fur === 'short').map((c) => { const one = ['calico', 'tortie'].includes(b), n = one ? t.patterns[b] : t.coats[c.coat]; return { id: c.id, label: n, alt: l === 'ja' ? `羊毛フェルトの猫（${t.patterns[b]}${one ? '' : '・' + n}）` : `Needle-felted cat, ${t.patterns[b].toLowerCase()}${one ? '' : ', ' + n.toLowerCase()}`, hash: new URLSearchParams({ pattern: b, coat: c.coat, eyes: c.o.eyes, fur: 'short', ears: 'up', collar: 'none', wall: 'none' }).toString() } }) })) }
fs.cpSync('pictures', 'site/pictures', { recursive: true }); fs.copyFileSync('src/pictures.css', 'site/pictures.css'); for (const l of ['en', 'ja']) { const d = l === 'ja' ? 'site/ja/pictures' : 'site/pictures'; fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(d + '/index.html', gallery({ B, l, t: PT[l], groups: groups(l) })) }
execFileSync('node_modules/.bin/esbuild', ['src/main.js', '--bundle', '--minify', '--format=esm', '--target=es2022', '--charset=utf8', '--legal-comments=eof', '--alias:three=' + fs.realpathSync('node_modules/three'), '--log-level=warning', '--outfile=site/app.js']); console.log('site')
