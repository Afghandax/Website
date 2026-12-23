'use strict'
const $ = selector => document.querySelector(selector)
const $$ = selector => Array.from(document.querySelectorAll(selector))
const t = (en,fa) => document.documentElement.dir==='rtl'?fa:en
const menu=$('#menu'),nav=$('#nav')
function openMenu(open){
  menu.setAttribute('aria-expanded',String(open))
  nav.classList.toggle('open',open)
  if(open) nav.querySelector('a').focus()
}
menu.addEventListener('click',()=>openMenu(!nav.classList.contains('open')))
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){openMenu(false);menu.focus()}
})
document.addEventListener('click',e=>{if(!e.target.closest('header'))openMenu(false)})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))openMenu(false)})
window.matchMedia('(max-width:940px)').addEventListener('change',()=>openMenu(false))

nav.addEventListener('click',e=>{if(e.target.closest('a'))openMenu(false)})
const copyEmail=$('.copy-email')
copyEmail.addEventListener('click',async()=>{
  const label=$('.mail-row a span'),result=$('.copy-result')
  try{
    await navigator.clipboard.writeText(label.textContent)
    result.textContent=t('Email address copied.','نشانی ایمیل کاپی شد.')
  }catch{
    const range=document.createRange()
    range.selectNodeContents(label)
    const selection=window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    result.textContent=t('Choose Copy to save the address.','برای ذخیرۀ نشانی، «کاپی» را انتخاب کنید.')
  }
})

if($('[data-list]')){
  const cards=$$('[data-group]'),buttons=$$('[data-filter]')
  function filter(topic){
    $('.grid').classList.toggle('filtered',topic!=='All')
    cards.forEach(card=>{
      const group=card.dataset.group
      card.hidden=topic!=='All'&&group!==topic
    })
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(topic===b.dataset.filter)))
  }
  buttons.forEach(b=>b.addEventListener('click',()=>filter(b.dataset.filter)))
}
if($('audio')){
  const audio=$('audio'),btn=$('[data-listen]'),slider=$('.player input'),player=$('.player'),label=btn.querySelector('span')
  const original=label.textContent
  const format=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,'0')}`
  function state(){
    btn.setAttribute('aria-pressed',String(!audio.paused))
    label.textContent=audio.paused?(audio.currentTime&&!audio.ended?t('Resume theme','ادامۀ موسیقی'):original):t('Pause theme','توقف موسیقی')
    player.hidden=audio.ended||!!audio.error
  }
  function time(){
    slider.value=audio.currentTime
    const elapsed=format(Math.min(audio.currentTime,45))+' / 0:45'
    if($('.player output').textContent!==elapsed){
      $('.player output').textContent=elapsed
      slider.setAttribute('aria-valuetext',elapsed)
    }
  }
  function showError(){
    $('.audio-error').textContent=t('Audio unavailable. Please try again.','موسیقی پخش نشد. دوباره کوشش کنید.')
    player.hidden=true
  }
  audio.addEventListener('timeupdate',time)
  for(const event of ['play','pause','ended'])audio.addEventListener(event,state)
  slider.addEventListener('input',()=>{audio.currentTime=Number(slider.value);time()})
  audio.addEventListener('error',showError)
  btn.addEventListener('click',async()=>{
    $('.audio-error').textContent=''
    if(!audio.paused){audio.pause();return}
    if(audio.error)audio.load()
    try{await audio.play()}catch(e){if(e.name!=='AbortError')showError()}
  })
  window.addEventListener('pagehide',()=>audio.pause())
}
$$('[data-close]').forEach(btn=>btn.addEventListener('click',()=>btn.closest('dialog').close()))
$$('dialog').forEach(d=>d.addEventListener('click',e=>{
  const r=d.getBoundingClientRect()
  if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
}))
const hero=$('.hero'),motion=matchMedia('(prefers-reduced-motion: no-preference)')
const tall=matchMedia('(min-height: 610px)')
const clamp=x=>Math.min(1,Math.max(0,x))
const opening=$('.opening'),openingFrame=$('.opening-frame'),world=$('.world'),plate=$('.horizon')
let frame=0,headerHeight=0
const compact=matchMedia('(max-width:740px)')
const plane=world?Object.fromEntries(['horizon','city','wall','sail','mina','haze','dust'].map(key=>[key,world.querySelector('.'+key)])):{}
const lines=$$('.tether path')
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
let loaded=false
function prepare(){
  if(!world||!plate.naturalWidth||!$('.scene').naturalWidth||!CSS.supports('width','1cqw'))return
  loaded=true
  opening.classList.add('depth')
  if(motion.matches)requestDraw()
}
if(world){
  plate.addEventListener('load',prepare)
  $('.scene').addEventListener('load',prepare)
  prepare()
}
function fly(r,scalePx){
  if(!loaded||r.bottom<0||!scalePx)return
  const phone=compact.matches
  const scroll=Math.max(0,headerHeight-r.top)
  const span=tall.matches?Math.max(1,r.height-openingFrame.offsetHeight):hero.offsetHeight*.86
  const p=clamp(scroll/span), ease=p*(2-p), rise=smooth(p)
  const tablet=clamp((1210-r.width)/350)
  const x=phone?-55*ease:tablet*45*(1-rise)-185*rise*(1-.38*tablet)
  const y=70*Math.sin(p*2.85)+40*p
  const dx=phone?-40-45*p:(46-tablet*112)*p-32*tablet,dy=35*p
  const angle=-13*Math.sin(p*3.8)+5*p
  const k=1+(phone ? .19 : .31)*rise
  const f=1+(phone ? .17 : .285)*p
  const move=(el,tx,ty,zoom,roll=0)=>{
    el.style.transform='translate3d('+(tx*scalePx).toFixed(2)+'px,'+(ty*scalePx).toFixed(2)+'px,0) rotate('+roll.toFixed(2)+'deg) scale('+zoom.toFixed(5)+')'
  }
  move(plane.horizon,-12*p,5*p,1+.046*p)
  move(plane.city,-37*p,16*p,1+.138*p)
  move(plane.wall,-116*p,0,1+.65*p)
  move(plane.mina,dx,dy,f)
  move(plane.sail,x,y,k,angle)
  move(plane.dust,-140*p,-202*p,1+.1*p)
  // The bridle junction (1150,108) rotates with the sail. Its line continues
  // behind the onlooker, past the right edge, toward a distant flyer.
  const a=1150+x,b=108+y
  const cord='M'+a+' '+b+' Q'+((a+1940)/2)+' '+((b+625)/2-21.5)+' 1940 625'
  lines[0].setAttribute('d',cord)
  lines[1].setAttribute('d',cord)
  lines[1].setAttribute('transform','translate(0 -1)')
  plane.haze.style.opacity=(.54*Math.sin(Math.PI*p)).toFixed(3)
  plane.dust.style.opacity=(.64*Math.sin(Math.PI*p)).toFixed(3)
  const shift=smooth(p/.49)
  hero.style.setProperty('--lift',(phone?-18*p:-66*shift).toFixed(1)+'px')
  hero.style.setProperty('--slide',(-Math.min(r.width*.075,85)*shift).toFixed(1)+'px')
  hero.style.setProperty('--credits',(1-smooth((p-.11)/.345)).toFixed(3))
  hero.style.setProperty('--second',smooth((p-.49)/.38).toFixed(3))
  hero.style.setProperty('--arrive',(42*(1-smooth((p-.49)/.42))).toFixed(2)+'px')
  hero.style.setProperty('--shade',phone?'1':(1-.21*rise).toFixed(3))
  hero.style.setProperty('--edge',smooth((p-.48)*2).toFixed(3))
}
function draw(){
  frame=0
  if(!motion.matches||!opening)return
  const bounds=opening.getBoundingClientRect()
  if(bounds.bottom>0)fly(bounds,world.offsetWidth/1920)
}
function requestDraw(){if(!frame)frame=requestAnimationFrame(draw)}
function setup(){
  if(frame){cancelAnimationFrame(frame);frame=0}
  headerHeight=$('header').offsetHeight
  window.removeEventListener('scroll',requestDraw)
  if(motion.matches){
    window.addEventListener('scroll',requestDraw,{passive:true})
    draw()
  }
}
if(opening){
  for(const query of [motion,tall,compact])query.addEventListener('change',setup)
  window.addEventListener('resize',()=>{headerHeight=$('header').offsetHeight;requestDraw()})
  window.addEventListener('pageshow',setup)
  setup()
  document.fonts.ready.then(requestDraw)
}
const shareModal=$('#share-modal'),input=shareModal.querySelector('input'),note=shareModal.querySelector('[role=status]')
$$('[data-share]').forEach(btn=>btn.addEventListener('click',async()=>{
  const {share:url,title}=btn.dataset
  if(navigator.share){
    try{await navigator.share({title,url});return}catch(e){if(e.name==='AbortError')return}
  }
  note.textContent=''
  input.value=url
  $('#email-link').href=`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`
  shareModal.showModal()
}))
input.addEventListener('click',()=>input.select())
$('#copy').addEventListener('click',async()=>{
  try{
    await navigator.clipboard.writeText(input.value)
    note.textContent=t('Link copied.','پیوند کاپی شد.')
  }catch{
    input.focus();input.select()
    note.textContent=t('Select Copy on your device to copy this link.','برای کاپی پیوند، گزینۀ کاپی را انتخاب کنید.')
  }
})
