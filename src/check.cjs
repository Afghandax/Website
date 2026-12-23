const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const root=path.join(__dirname,'..')
const pages=['index','series','politics','about','support','privacy']
const read = f=>fs.readFileSync(path.join(root,f),'utf8')
const urls=new Set()
for (const lang of ['','fa/']) {
  for (const page of pages){
    const file=lang+page+'.html'
    const html=read(file)
    const valid=(ok,name)=>assert.ok(ok,file+' '+name)
    valid(!/(\?{2,}|\uFFFD|paypal|rap gap|panahgah|music video edit|[a-z]:\\|localhost|127\.0\.0\.1)/i.test(html),'privacy and encoding')
    valid((html.match(/<h1>/g)||[]).length===1,'one page heading')
    valid(html.includes(lang?'lang="fa-AF" dir="rtl"':'lang="en" dir="ltr"'),'language')
    valid(html.includes(`href="${lang?'../':'fa/'}${page}.html"`),'language switch')
    valid(!/<(?:script|img|audio|iframe)[^>]+src="https?:/.test(html),'third party resources')
    const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])
    valid(ids.length===new Set(ids).size,'unique ids')
    for(const [,url] of html.matchAll(/ (?:href|src)="([^"]+)"/g)){
      if(/^https:/.test(url)){urls.add(url); continue}
      if(url.startsWith('mailto:'))continue
      const [local,hash]=url.split('#')
      const [to]=local.split('?')
      const target=to?path.normalize(path.join(lang,to)):file
      valid(fs.existsSync(path.join(root,target)),url)
      if(hash)valid(read(target).includes(`id="${hash}"`),url)
    }
    valid(!/documentary|gofundme|game|taimani|fruit stand|bicycle bell|market\.webp|lane\.webp|gate\.webp|مستند|تایمنی|بازی|میوه‌فروشی|بایسکل/i.test(html),'retired material')
    for(const social of ['Instagram','YouTube','Telegram','TikTok'])valid(html.includes('ch-'+social),'channel '+social)
    valid(html.includes('href="#contact"')&&html.includes('mailto:afghandax@gmail.com'),'contact')
    if(page==='index'||page==='series'){
      valid(html.includes('assets/series.jpg')&&html.includes('class="tether"'),'series art')
      valid(html.includes('M1081 56L1150 108 1091 106'),'bridle anchors')
    }
    if(page==='index')valid(html.includes('href="#channels"')&&html.includes('href="series.html"'),'channels and series')
    if(lang)valid(html.includes('assets/naskh.woff2')&&html.includes('assets/dari.woff2'),'Dari fonts')
    if(page==='support'){
      valid(html.includes('https://buymeacoffee.com/afghandax'),'studio')
    }
    if(page==='politics')valid((html.match(/instagram\.com\/reel/g)||[]).length===6,'reel count')
    if(['series','index'].includes(page))valid(html.includes('preload="none"')&&!html.includes('autoplay'),'opt-in audio')
  }
}
for(const [,name] of read('site.css').matchAll(/url\(([^)]+)\)/g))assert(fs.existsSync(path.join(root,name)))
assert.equal(read('CNAME').trim(),'afghandax.com')
for(const lang of ['','fa/'])for(const [from,to] of [['game','series'],['documentary','index']]){
  assert(read(lang+from+'.html').includes('0;url='+to+'.html'))
  assert(!read('sitemap.xml').includes(from+'.html'))
}
console.log('Verified 12 pages and 4 redirects, Arabic and Latin text, links, series art, social and support paths.')
