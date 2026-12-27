// 背景が透明の画像を並べたページ（素材として保存する人向け）。build.mjs から使う
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
export const gallery = ({ B, l, t, groups }) => { const ja = l === 'ja', up = ja ? '../../' : '../', self = `${B}${ja ? 'ja/' : ''}pictures/`, all = groups.flatMap((g) => g.items)
  const ld = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: t.title, url: self, hasPart: all.map((i) => ({ '@type': 'ImageObject', name: i.alt, contentUrl: `${B}pictures/${i.id}.png`, thumbnailUrl: `${B}pictures/s/${i.id}.png`, license: self + '#use', acquireLicensePage: self + '#use', creditText: 'nishida-s-08', creator: { '@type': 'Person', name: 'nishida-s-08' }, copyrightNotice: 'nishida-s-08' })) }
  return `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t.title}</title>
<meta name="description" content="${esc(t.desc)}"><meta name="theme-color" content="#f1e7d6">
<link rel="canonical" href="${self}"><link rel="alternate" hreflang="en" href="${B}pictures/"><link rel="alternate" hreflang="ja" href="${B}ja/pictures/">
<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:image" content="${B}media/pictures.jpg"><meta property="og:url" content="${self}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}media/icon.png"><link rel="stylesheet" href="${up}pictures.css">
<script type="application/ld+json">${JSON.stringify(ld).replaceAll('<', '\\u003c')}</script>
<script>/* visit count (GoatCounter, no cookies): page path, title, referring site and screen width only */if(location.hostname==="nishida-s-08.github.io"&&!navigator.webdriver&&self===top)navigator.sendBeacon("https://nsamurai.goatcounter.com/count?"+new URLSearchParams({p:location.pathname,t:document.title,r:document.referrer.split(/[?#]/)[0],s:screen.width,rnd:Math.random().toString(36).slice(2)}))</script></head>
<body>
<header><a class="lang" href="${ja ? '../../pictures/' : '../ja/pictures/'}" lang="${ja ? 'en' : 'ja'}">${ja ? 'English' : '日本語'}</a>
<h1>${t.h}</h1><p>${t.p}</p><p id="use">${t.use}</p><p><a class="go" href="../">${t.make}</a></p></header>
<main>${groups.map((g) => `<section><h2>${g.name}</h2><ul>${g.items.map((i) => `<li><a href="${up}pictures/${i.id}.png" download><img src="${up}pictures/s/${i.id}.png" width="320" height="320" loading="lazy" alt="${esc(i.alt)}"><span>${i.label}</span></a><a class="own" href="../#${i.hash.replaceAll('&', '&amp;')}" aria-label="${esc(i.alt)} ${t.own}">${t.own}</a></li>`).join('')}</ul></section>`).join('\n')}</main>
<footer><p><a href="https://nishida-s-08.github.io/felt-new-year/${ja ? 'ja/' : ''}ready/">${ja ? '羊と並んだ未年の年賀状も、無料で保存できます（28組）' : 'Finished New Year cards with a felt sheep, also free'}</a></p><p><a href="${t.other[1]}">${t.other[0]}</a></p><p><a href="https://nishida-s-08.github.io/${ja ? 'ja/' : ''}">${t.more}</a></p></footer>
</body>
</html>
` }
