const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const root=path.join(__dirname,'..')
const pages=['index','game','politics','documentary','about','support','privacy']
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
      const [to,hash]=url.split('#')
      const target=to?path.normalize(path.join(lang,to)):file
      valid(fs.existsSync(path.join(root,target)),url)
      if(hash)valid(read(target).includes(`id="${hash}"`),url)
    }
    if(page==='support'){
      valid(html.includes('https://buymeacoffee.com/afghandax'),'studio')
      valid(html.includes('https://www.gofundme.com/f/afghandax-afghan-womens-education-doc'),'film')
    }
    if(page==='politics')valid((html.match(/instagram\.com\/reel/g)||[]).length===6,'reel count')
    if(['game','index'].includes(page))valid(html.includes('preload="none"')&&!html.includes('autoplay'),'opt-in audio')
  }
}
for(const [,name] of read('site.css').matchAll(/url\(([^)]+)\)/g))assert(fs.existsSync(path.join(root,name)))
assert.equal(read('CNAME').trim(),'afghandax.com')
console.log('Verified 14 pages, links, language pairs, funding destinations, assets and privacy checks.')
