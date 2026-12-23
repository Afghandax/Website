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

if($('[data-list]')){
  const cards=$$('[data-group]'),buttons=$$('[data-filter]')
  function filter(topic){
    $('.grid').classList.toggle('filtered',topic!=='All')
    cards.forEach(card=>{
      const group=card.dataset.group
      card.hidden=topic!=='All'&&(topic==='Political'?group==='Documentary':group!==topic)
    })
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(topic===b.dataset.filter)))
    if($('.more'))$('.more').hidden=topic==='Documentary'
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
const lightbox=$('#gallery-modal')
function centerImage(){
  const viewport=lightbox.querySelector('.viewer')
  viewport.scrollLeft=(viewport.scrollWidth-viewport.clientWidth)/2
}
const fit=$('#gallery-modal .fit')
fit?.addEventListener('click',()=>{
  const full=fit.getAttribute('aria-pressed')!=='true'
  fit.setAttribute('aria-pressed',String(full))
  centerImage()
})
function enlarge(img,caption){
  fit.setAttribute('aria-pressed','false')
  const view=lightbox.querySelector('img')
  view.src=img.src
  view.alt=img.alt
  lightbox.querySelector('p').textContent=caption.textContent
  lightbox.showModal()
  if(view.complete)centerImage()
  else view.addEventListener('load',centerImage,{once:true})
}
$$('.zoom').forEach(btn=>btn.addEventListener('click',()=>enlarge(btn.querySelector('img'),btn.parentNode.querySelector('figcaption p'))))

// Keep native scrolling. Under reduced motion or on short screens each still
// lives in its original chapter, with no sticky layers or animated transitions.
const walk=$('.walk'),hero=$('.hero'),motion=matchMedia('(prefers-reduced-motion: no-preference)')
const tall=matchMedia('(min-height: 610px)'),narrow=matchMedia('(max-width: 840px)')
const beats=$$('.beat'),passages=$$('.passage'),photos=$$('.artwork img')
const theatre=$('.theatre'),stack=$('.still-stack'),thread=$('.thread')
const markers=$$('.reel button')
let current=-1,frame=0,pinned=false
const clamp=x=>Math.min(1,Math.max(0,x))
// A single native scroll clock drives the rooftop, kite tether and walk.
// The tether's two anchors follow the cropped artwork, even on a narrow phone.
const opening=$('.opening'),world=$('.world'),plate=$('.horizon')
const night=$('.night')
const nearRidge=night?.querySelector('div'),farRidge=night?.querySelector('img')
function dusk(rect,screen){
  if(rect.top>screen||rect.bottom<0)return
  const p=clamp((screen-rect.top)/(rect.height+Math.min(260,screen*.33)))
  farRidge.style.transform='translate3d(0,'+((p-1)*11).toFixed(2)+'%,0) scale('+(1.14-.14*p).toFixed(4)+')'
  nearRidge.style.transform='translate3d(0,'+((1-p)*20).toFixed(2)+'%,0) scale('+(1.26-.26*p).toFixed(4)+')'
}
const compact=matchMedia('(max-width:740px)')
const landscapeTablet=matchMedia('(max-width:840px) and (min-aspect-ratio: 91/100)')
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
  const span=tall.matches?Math.max(1,r.height-hero.offsetHeight):r.height*.86
  const p=clamp(scroll/span), ease=p*(2-p), rise=smooth(p)
  const tablet=clamp((1210-r.width)/350)
  const x=phone?-104*ease:tablet*113*(1-rise)-192*rise*(1-.28*tablet)
  const y=70*Math.sin(p*2.85)+40*p
  const dx=(phone?2:65-tablet*65)*p,dy=35*p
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
  // Subtle line bow below the bridle. The last few pixels tuck behind the scarf.
  const a=1163+x,b=178+y,c=1330+dx+16*f,d=365+dy+13*f
  const cord='M'+a+' '+b+' Q'+((a+c)*.5-9*rise)+' '+((b+d)*.5+6*p)+' '+c+' '+d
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
const softCut=CSS.supports('mask-image','linear-gradient(black,transparent)')
function sequence(centers,reading){
  // Crossfade the incoming still over a solid outgoing still. Motion and
  // exposure reverse with scroll position, including fast chapter jumps.
  const q=reading<centers[1]?(reading-centers[0])/(centers[1]-centers[0]):1+(reading-centers[1])/(centers[2]-centers[1])
  photos.forEach((img,i)=>{
    const u=clamp((q-i+.68)/1.36), amount=smooth(u)
    const opacity=i===0?1:smooth((q-i+.66)/.32)
    const zoom=[1.06,1.135,1.045][i]+[.096,-.077,.104][i]*amount
    // Keep both borders outside the aperture for each shot's transform origin.
    const limit=(zoom-1)/zoom*[50,46,28][i]-.25
    const pan=Math.max(-limit,Math.min(limit,[3.4,4.2,2.4][i]*(1-2*amount)))
    const cutting=i>0&&opacity>0&&opacity<1&&softCut
    img.style.opacity=cutting?'1':opacity.toFixed(4)
    if(i>0&&softCut){
      img.style.maskImage=cutting?'linear-gradient(100deg,transparent 46%,black 54%)':'none'
      img.style.maskPosition=(opacity*100).toFixed(2)+'% 0'
    }
    img.style.transform='scale('+zoom.toFixed(4)+') translate3d('+pan.toFixed(3)+'%,'+((amount-.5)*3).toFixed(3)+'%,0)'
    const drift=clamp((q-i)*.6+.5)-.5
    passages[i].style.opacity=(1-.58*smooth((Math.abs(q-i)-.14)/.65)).toFixed(3)
    passages[i].querySelector('h2').style.transform='translate3d(0,'+(-drift*13).toFixed(2)+'px,0)'
  })
}

function setChapter(index){
  if(current===index)return
  current=index
  beats.forEach((beat,i)=>{
    beat.classList.toggle('here',i===index)
    markers[i].setAttribute('aria-pressed',String(i===index))
    photos[i].classList.toggle('active',i===index)
    photos[i].setAttribute('aria-hidden',String(i!==index))
  })
  theatre.querySelector('.enlarge').setAttribute('aria-label',beats[index].querySelector('.artwork').getAttribute('aria-label'))
}
function draw(){
  frame=0
  const screen=document.documentElement.clientHeight
  const box=(opening||hero)?.getBoundingClientRect()
  const scalePx=opening&&box.bottom>=0?world.offsetWidth/1920:0
  const bounds=pinned?walk.getBoundingClientRect():null
  const end=night?.getBoundingClientRect()
  const inStory=bounds&&bounds.bottom>=0&&bounds.top<=screen+100
  let stage,centers,reading
  if(inStory){
    stage=theatre.getBoundingClientRect()
    centers=passages.map(el=>{const r=el.getBoundingClientRect();return r.top+r.height/2})
    reading=narrow.matches?stage.bottom+(screen-stage.bottom)*.42:stage.top+stage.height/2
  }
  if(opening)fly(box,scalePx)
  else if(box&&box.bottom>=0){
    const shift=clamp((headerHeight-box.top)/box.height)
    hero.style.setProperty('--drift',(shift*(narrow.matches?35:88)).toFixed(1)+'px')
    hero.style.setProperty('--push',(1+shift*.047).toFixed(4))
  }
  if(end)dusk(end,screen)
  if(!inStory)return
  const first=centers[0],distance=centers.at(-1)-first
  if(distance<=0)return
  const progress=clamp((reading-first)/distance)
  const index=centers.reduce((best,c,i)=>Math.abs(c-reading)<Math.abs(centers[best]-reading)?i:best,0)
  setChapter(index)
  thread.style.top=(first-bounds.top)+'px'
  thread.style.height=distance+'px'
  thread.firstElementChild.style.transform='scaleY('+progress.toFixed(5)+')'
  thread.lastElementChild.style.transform='translate3d(-50%,calc('+((progress*distance).toFixed(2))+'px - 50%),0)'
  sequence(centers,reading)
}
let headerHeight=0
function requestDraw(){if(!frame)frame=requestAnimationFrame(draw)}
function setup(){
  const enabled=motion.matches && !!(walk||hero)
  if(frame){cancelAnimationFrame(frame);frame=0}
  headerHeight=$('header').offsetHeight
  pinned=enabled&&!!walk&&tall.matches&&!landscapeTablet.matches
  if(walk){
    theatre.hidden=!pinned
    walk.classList.toggle('pinned',pinned)
    current=-1
    photos.forEach((img,i)=>{
      const button=beats[i].querySelector('.artwork')
      button.hidden=pinned
      if(pinned)stack.append(img)
      else{
        button.prepend(img)
        img.removeAttribute('aria-hidden')
        img.removeAttribute('style')
        passages[i].removeAttribute('style')
        passages[i].querySelector('h2').removeAttribute('style')
        img.classList.remove('active')
        beats[i].classList.remove('here')
      }
    })
    if(pinned)setChapter(0)
  }
  window.removeEventListener('scroll',requestDraw)
  if(enabled){
    window.addEventListener('scroll',requestDraw,{passive:true})
    draw()
  }else if(hero){
    nearRidge?.removeAttribute('style')
    farRidge?.removeAttribute('style')
    hero.style.removeProperty('--drift')
    hero.style.removeProperty('--push')
  }
}
if(walk){
  beats.forEach((beat,i)=>beat.querySelector('.artwork').addEventListener('click',()=>enlarge(photos[i],passages[i].querySelector('p'))))
  markers.forEach((marker,i)=>marker.addEventListener('click',()=>{
    if(i===0)walk.scrollIntoView({block:'start'})
    else passages[i].scrollIntoView({block:'center'})
  }))
  theatre.querySelector('.enlarge').addEventListener('click',()=>enlarge(photos[current],passages[current].querySelector('p')))
}
if(walk||hero){
  ;[motion,tall,narrow,landscapeTablet,compact].forEach(q=>q.addEventListener('change',setup))
  window.addEventListener('resize',()=>{headerHeight=$('header').offsetHeight;if(motion.matches)requestDraw()})
  window.addEventListener('pageshow',event=>{if(event.persisted)setup()})
  setup()
  document.fonts.ready.then(()=>{if(motion.matches)requestDraw()})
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
