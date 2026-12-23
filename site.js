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

if($('.deck')){
  const scenes=$$('.scene'),buttons=$$('[data-index]')
  let current=0,touch
  function select(index){
    current=(index+scenes.length)%scenes.length
    scenes.forEach((s,i)=>{
      s.classList.toggle('selected',current===i)
      s.setAttribute('aria-hidden',String(current!==i))
      buttons[i].setAttribute('aria-pressed',String(current===i))
    })
    $('#announcement').textContent=scenes[current].alt
  }
  buttons.forEach((btn,i)=>btn.addEventListener('click',()=>select(i)))
  $$('[data-step]').forEach(btn=>btn.addEventListener('click',()=>select(current+Number(btn.dataset.step))))
  $('.deck').addEventListener('keydown',e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key)){select(current+(e.key==='ArrowRight'?1:-1));buttons[current].focus()}
  })
  $('.stage').addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true})
  $('.stage').addEventListener('touchend',e=>{
    if(!touch)return
    const end=e.changedTouches[0], dx=end.clientX-touch.clientX
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(end.clientY-touch.clientY)*1.5)select(current+(dx<0?1:-1))
    touch=null
  })
}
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
$$('.zoom').forEach(btn=>btn.addEventListener('click',()=>{
  const modal=$('#gallery-modal'),img=btn.querySelector('img')
  modal.querySelector('img').src=img.src
  modal.querySelector('img').alt=img.alt
  modal.querySelector('p').textContent=btn.parentNode.querySelector('figcaption p').textContent
  modal.showModal()
}))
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
