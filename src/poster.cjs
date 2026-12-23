// Render a static frame of the same SVG scene for social cards and reduced motion.
// Run with Node and sharp only when the scene's geometry changes.
const sharp=require('sharp')
const path=require('node:path')
const {scarf,sail,bridle,line}=require('./sky.cjs').geometry
const asset=f=>path.join(__dirname,'..','assets',f)
const source=async name=>'data:image/png;base64,'+(await sharp(asset(name)).png().toBuffer()).toString('base64')
async function render(){
  const original=await source('hero.webp')
  const background=await source('kabul.webp')
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1920" height="819" viewBox="0 0 1920 819">
  <defs><clipPath id="mina"><path d="${scarf}"/></clipPath><clipPath id="paper"><path d="${sail}"/></clipPath>
  <image id="art" xlink:href="${original}" width="1920" height="819"/></defs>
  <image xlink:href="${background}" width="1920" height="819"/>
  <path d="${line}" stroke="#57301a" stroke-width="2.15" fill="none"/>
  <path d="${line}" transform="translate(0 -1)" stroke="#fff1ba" stroke-width="1.3" fill="none"/>
  <use xlink:href="#art" clip-path="url(#paper)"/>${bridle}
  <use xlink:href="#art" clip-path="url(#mina)"/></svg>`
  await sharp(Buffer.from(svg)).jpeg({quality:89,mozjpeg:true}).toFile(asset('series.jpg'))
}
render().catch(e=>{console.error(e);process.exitCode=1})
