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
  const box=hero?.getBoundingClientRect()
  const bounds=pinned?walk.getBoundingClientRect():null
  const inStory=bounds&&bounds.bottom>=0&&bounds.top<=screen+100
  let stage,centers,reading
  if(inStory){
    stage=theatre.getBoundingClientRect()
    centers=passages.map(el=>{const r=el.getBoundingClientRect();return r.top+r.height/2})
    reading=narrow.matches?stage.bottom+(screen-stage.bottom)*.42:stage.top+stage.height/2
  }
  if(box&&box.bottom>=0){
    const shift=clamp((headerHeight-box.top)/box.height)
    hero.style.setProperty('--drift',(shift*(narrow.matches?35:88)).toFixed(1)+'px')
    hero.style.setProperty('--push',(1+shift*.047).toFixed(4))
  }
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
  const travel=Math.max(-1,Math.min(1,(reading-centers[index])/(distance/2)))
  photos[index].style.setProperty('--pan',(travel*3.1).toFixed(3)+'%')
}
let headerHeight=0
function requestDraw(){if(!frame)frame=requestAnimationFrame(draw)}
function setup(){
  const enabled=motion.matches && !!(walk||hero)
  if(frame){cancelAnimationFrame(frame);frame=0}
  headerHeight=$('header').offsetHeight
  pinned=enabled&&!!walk&&tall.matches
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
  ;[motion,tall,narrow].forEach(q=>q.addEventListener('change',setup))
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
