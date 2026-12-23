const fs = require('node:fs')
const path = require('node:path')
const icon = require('./icons.cjs')
const stories = require('./stories.cjs')
const root = path.join(__dirname,'..')
const versioned=file=>file+'?v='+require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex').slice(0,10)
const domain = 'https://afghandax.com/'
const filmFund = 'https://www.gofundme.com/f/afghandax-afghan-womens-education-doc'
const general = 'https://buymeacoffee.com/afghandax'
const contact = 'afghandax@gmail.com'
const social = { Instagram:'https://instagram.com/afghandax', YouTube:'https://www.youtube.com/@afghandax', Telegram:'https://t.me/afghandaxx', TikTok:'https://tiktok.com/@afghandaxx' }
const ext = 'target="_blank" rel="noopener noreferrer"'
const file = key => key+'.html'
const sceneFiles = ['hero','market','lane','gate']

function build(fa) {
  const t = (en,dr) => fa?dr:en
  const prefix=fa?'../':''
  const dir=fa?'fa/':''
  const asset=name=>`${prefix}assets/${name}`
  const out=path.join(root,dir)
  fs.mkdirSync(out,{recursive:true})
  const gameName=t('A Sky Above Kabul','آسمانی بر فراز کابل')
  const filmName=t('Afghan women’s education','آموزش زنان افغانستان')
  const tagline=t('Her world grew smaller. Her dreams never did.','دنیایش کوچک‌تر شد، اما رویاهایش نه.')
  const mission=t('Stories Beyond Silence','قصه‌هایی فراتر از سکوت')
  const status=t('Game in development','بازی در حال ساخت')
  const nav = {index:t('Home','خانه'),game:t('The Game','بازی'),politics:t('Politics','سیاست'),documentary:t('Documentary','مستند'),about:t('About','دربارۀ ما')}
  const labels={...nav,support:t('Support','حمایت'),privacy:t('Privacy','حریم خصوصی')}
  const desc={
    index:t('Discover A Sky Above Kabul, political commentary on Afghanistan and Iran, and a documentary project about Afghan girls’ education.','بازی آسمانی بر فراز کابل، تحلیل‌های سیاسی افغانستان و ایران و مستندی دربارۀ آموزش دختران افغانستان.'),
    game:t('In this narrative PC game, play as Mina, a twelve-year-old who dreams of becoming an artist in Kabul.','در این بازی داستانی، نقش مینا را بازی می‌کنید، دختر دوازده‌ساله‌ای در کابل که آرزوی نقاش شدن دارد.'),
    documentary:t('An independent documentary in development about Afghan women and girls finding ways to keep learning under Taliban rule.','مستندی مستقل دربارۀ زنان و دختران افغانستان که زیر حاکمیت طالبان راه‌هایی برای ادامۀ آموزش می‌یابند.'),
    politics:t('Short videos on Afghanistan, Iran and the politics connecting them to the world.','ویدیوهای کوتاه دربارۀ افغانستان، ایران و سیاست‌هایی که این دو کشور را به جهان پیوند می‌دهد.'),
    about:t('Afghandax is an independent Afghan studio working in games, political commentary and documentary film.','افغان‌دکس یک استدیوی مستقل افغانستان است که بازی، تحلیل سیاسی و فلم مستند می‌سازد.'),
    support:t('Support Afghandax directly or help fund the documentary on education for Afghan women and girls.','از افغان‌دکس حمایت کنید یا در ساخت مستند آموزش زنان و دختران افغانستان سهم بگیرید.'),
    privacy:t('How this website handles visits, external links and contact.','دربارۀ بازدید از این وب‌سایت، پیوندهای بیرونی و تماس با ما.')
  }
  const sceneTitles=[gameName,t('The fruit stand','میوه‌فروشی'),t('A bicycle bell','زنگ بایسکل'),t('The turquoise gate','دروازۀ فیروزه‌ای')]
  const sceneAlts=[
    t('Mina watches an Afghan kite over Kabul at sunset, her red backpack still on.','مینا با بکس سرخش هنگام غروب به کاغذپرانی در آسمان کابل نگاه می‌کند.'),
    t('Schoolgirls pass a fruit seller on their way home.','دختران مکتب در راه خانه از پیش میوه‌فروش می‌گذرند.'),
    t('A cyclist passes Mina and her friends on a tree-lined lane.','بایسکل‌سواری از کنار مینا و دوستانش در کوچه می‌گذرد.'),
    t('Mina stands in the shade beside a turquoise gate.','مینا در سایۀ دروازۀ فیروزه‌ای خانه ایستاده است.')
  ]
  const logo=`<a href="index.html" class="brand" dir="ltr"><img width="42" height="34" src="${asset('mark.svg')}" alt="">AFGHANDAX</a>`
  const button=(url,txt,glyph='',style='fill')=>`<a href="${url}" ${url.startsWith('https')?ext:''} class="btn ${style}">${glyph?icon(glyph):''}${txt}</a>`
  const share=(url,title,action=url===filmFund?t("Share fundraiser","هم‌رسانی کارزار"):url.includes("game.html")?t("Share game","هم‌رسانی بازی"):url.includes("documentary.html")?t("Share film","هم‌رسانی فلم"):t("Share studio","هم‌رسانی استدیو"))=>`<button type="button" class="btn ghost" data-share="${url}" data-title="${title}">${icon('share')}${action}</button>`
  const shareModal=`<dialog id="share-modal" aria-labelledby="share-title"><div class="modal-head"><h2 id="share-title">${t('Share this link','این پیوند را هم‌رسانی کنید')}</h2><button data-close aria-label="${t('Close','بستن')}">${icon('close')}</button></div><input dir="ltr" type="text" readonly aria-label="${t('Link','پیوند')}"><div class="actions"><button id="copy" class="btn fill">${icon('copy')}${t('Copy link','کاپی پیوند')}</button><a id="email-link" class="btn ghost">${icon('mail')}${t('Email','ایمیل')}</a></div><p role="status"></p></dialog>`
  const audio=()=>`<div class="audio"><button class="btn listen" data-listen aria-pressed="false">${icon('sound')}${icon('pause')}<span>${t('Listen to theme','شنیدن موسیقی')}</span></button><audio preload="none" src="${asset('afternoon.mp3')}"></audio><div class="player" hidden><span>${t('Afternoon in Kabul','پس از چاشت در کابل')}</span><input type="range" dir="ltr" aria-label="${t('Playback position','زمان پخش')}" min="0" max="45" value="0" step="1" aria-valuetext="0:00 / 0:45"><output aria-live="off" dir="ltr">0:00 / 0:45</output></div><span class="audio-error" role="status"></span></div>`
  const header=key=>`<a class="skip" href="#main">${t('Skip to content','رفتن به محتوا')}</a><header><div class="wrap bar">${logo}
  <nav aria-label="${t('Main','اصلی')}" id="nav">${Object.entries(nav).map(([k,v])=>`<a href="${file(k)}" ${key===k?'aria-current="page"':''}>${v}</a>`).join('')}</nav>
  <div class="tools"><a class="lang" href="${fa?'../':'fa/'}${file(key)}" hreflang="${fa?'en':'fa-AF'}" lang="${fa?'en':'fa-AF'}">${icon('globe')}<span>${t('دری','English')}</span></a>
  ${button('support.html',labels.support,'heart','support-link')}
  <button id="menu" aria-label="${t('Menu','فهرست')}" aria-controls="nav" aria-expanded="false">${icon('menu')}${icon('close')}</button></div></div></header>`
  const footer=`<footer><div class="wrap"><div class="foot-top"><div>${logo}<p>${mission}</p></div><div class="foot-contact"><a dir="ltr" href="mailto:${contact}">${contact}</a><div class="social">${Object.entries(social).map(([k,url])=>`<a ${ext} href="${url}">${k}</a>`).join('')}</div></div></div>
  <div class="bottom"><span dir="ltr">© 2026 Afghandax</span><a href="privacy.html">${labels.privacy}</a></div></div></footer>${shareModal}`
  const supportStrip=`<aside class="join"><div class="wrap"><div><h2>${t('Support independent Afghan stories','از روایت‌های مستقل افغانستان حمایت کنید')}</h2><p>${t('Back the studio or help fund the documentary.','از استدیو حمایت کنید یا در ساخت فلم مستند سهم بگیرید.')}</p></div>${button('support.html',t('Ways to support','راه‌های حمایت'),'heart')}</div></aside>`
  function page(key,content,title=labels[key]){
    const full=`${title} | Afghandax`
    const address=domain+dir+(key==='index'?'':file(key))
    const preview=key==='documentary'?'flag.webp':key==='politics'?'afg2.webp':'social.jpg'
    fs.writeFileSync(path.join(out,file(key)),`<!doctype html>
<html lang="${t('en','fa-AF')}" dir="${t('ltr','rtl')}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${full}</title>
<meta name="description" content="${desc[key]}">
<meta name="theme-color" content="#101112">
<meta name="referrer" content="no-referrer">
<link rel="canonical" href="${address}">
<link rel="alternate" hreflang="en" href="${domain}${key==='index'?'':file(key)}">
<link rel="alternate" hreflang="fa-AF" href="${domain}fa/${key==='index'?'':file(key)}">
<meta property="og:url" content="${address}">
<meta property="og:type" content="website">
<meta property="og:title" content="${full}">
<meta property="og:description" content="${desc[key]}">
<meta property="og:image" content="${domain}assets/${preview}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset('mark.svg')}" type="image/svg+xml">
<link rel="preload" href="${asset(fa?'dari.woff2':'display.woff2')}" as="font" type="font/woff2" crossorigin>
${fa?'<link rel="preload" href="../assets/naskh.woff2" as="font" type="font/woff2" crossorigin>':''}
<link rel="stylesheet" href="${prefix}${versioned("site.css")}">
<script defer src="${prefix}${versioned("site.js")}"></script>
</head>
<body class="page-${key}">${header(key)}<main id="main">${fa?content.replace(/(>[^<]+)(?=<)/g,run=>run.replace(/Buy Me a Coffee|GoFundMe|Make this monthly|GitHub Pages/g,s=>'<bdi dir="ltr">'+s+'</bdi>')):content}</main>${footer}</body></html>`)
  }

  const rooftop=(game=false)=>`<div class="opening"><section class="hero" aria-label="${gameName}">
  <div class="stage"><img class="scene" alt="${sceneAlts[0]}" src="${asset('hero.webp')}" fetchpriority="high">${require('./sky.cjs')(asset)}</div>
  <div class="wrap hero-inner"><div class="hero-copy"><div class="titles"><div class="eyebrow">${status}</div>
  <h1>${t('A Sky Above<br>Kabul','آسمانی<br>بر فراز کابل')}</h1>
  <p>${tagline}</p></div>
  <div class="location"><span class="eyebrow">${t('After school','پس از مکتب')}</span><strong>${t('Taimani, Kabul','تایمنی، کابل')}</strong></div>
  <div class="actions">${game?audio()+share(domain+dir+'game.html',gameName):button('game.html',t('Explore the game','آشنایی با بازی'),'pad')+audio()}</div></div></div>
  ${game?`<div class="wrap wayfinding"><a class="follow" href="#sketchbook">${icon('down')}${t('Mina’s sketchbook','کتابچۀ رسامی مینا')}</a></div>`:`<div class="wrap wayfinding"><a class="follow" href="#walk">${icon('down')}${t('Walk home with Mina','همراه مینا تا خانه')}</a>
    <a class="bypass" href="#focus">${t('Politics & documentary','سیاست و مستند')}${icon('down')}</a></div>`}</section></div>`
  const walkText=[
    t('Mina is twelve. On her way home from school in Taimani, Kabul, she’s already deciding what to draw tonight.','مینا دوازده سال دارد. در راه برگشت از مکتب، در کوچه‌های تایمنی کابل، به این فکر است که امشب چه رسامی کند.'),
    t('The girls step aside to let a bicycle pass. A moment later, the whole lane is theirs again.','دخترها کنار می‌روند تا بایسکل بگذرد. لحظه‌ای بعد باز تمام کوچه از آن‌هاست.'),
    t('Mina knows every scratch in the paint. On the other side of the gate, her brother Idris is reading.','مینا هر خراش رنگ دروازه را می‌شناسد. آن سوی دروازه، برادرش ادریس کتاب می‌خواند.')
  ]
  const number=i=>String(i).padStart(2,'0').replace(/\d/g,d=>fa?'۰۱۲۳۴۵۶۷۸۹'[d]:d)
  const walk=`<section class="walk" id="walk" aria-label="${t('Mina’s walk home','راه خانۀ مینا')}">
    <div class="theatre" hidden><div class="still-stack"></div>
      <button class="enlarge" aria-label="${t('Enlarge artwork','بزرگ‌نمایی تصویر')}">${icon('expand')}</button>
      <div class="reel" role="group" aria-label="${t('Choose a scene','انتخاب صحنه')}"><span>${t('Concept art','طرح مفهومی')}</span>
      ${sceneTitles.slice(1).map((title,i)=>`<button type="button" aria-label="${title}" aria-controls="${sceneFiles[i+1]}" aria-pressed="${i===0}">${number(i+1)}</button>`).join('')}</div>
    </div>
    <div class="chapters"><div class="thread" aria-hidden="true"><i></i><svg viewBox="0 0 42 46" fill="none">
      <path d="M21 2Q5 6 2 24L21 42 40 24Q37 6 21 2Z" fill="#121416" stroke="currentColor" stroke-width="1.6"/>
      <path d="M21 3Q36 7 39 24L21 41Z" fill="currentColor"/><path d="M2 24Q21 3 40 24" stroke="currentColor"/><path d="M21 14Q32 15 40 24" stroke="#121416"/></svg></div>
    ${sceneFiles.slice(1).map((name,i)=>`<section class="beat" id="${name}">
      <button class="artwork" aria-label="${t('Enlarge','بزرگ‌نمایی')} ${sceneTitles[i+1]}"><img loading="lazy" decoding="async" src="${asset(name+'.webp')}" alt="${sceneAlts[i+1]}">${icon('expand')}</button>
      <div class="passage"><div class="eyebrow"><span><bdi dir="ltr">${number(i+1)} / ${number(3)}</bdi></span>${t('Taimani, Kabul','تایمنی، کابل')}</div>
      <h2>${sceneTitles[i+1]}</h2><p>${walkText[i]}</p>
      ${i===2?`<a class="continue" href="game.html#story">${t('Continue Mina’s story','ادامۀ قصۀ مینا')}${icon(fa?'prev':'next')}</a>`:''}</div></section>`).join('')}
    </div></section>`
  const galleryModal=`<dialog id="gallery-modal" aria-label="${t('Concept art','طرح‌های مفهومی')}"><button data-close aria-label="${t('Close','بستن')}">${icon('close')}</button><button class="fit" type="button" aria-pressed="false">${t('Fit image','تصویر کامل')}</button><div class="viewer" dir="ltr" tabindex="0" role="region" aria-label="${t('Artwork detail','جزئیات تصویر')}"><img alt=""></div><p></p></dialog>`
  const videoCard=([name,reel,en,dr,a,b])=>`<article data-group="${en}"><a class="story" href="https://www.instagram.com/reel/${reel}/" ${ext}>
  <div class="thumb ${name}"><img src="${asset(name+'.webp')}" alt="" loading="lazy"><span class="play-icon">${icon('play')}</span></div>
  <div class="meta">${t('Politics','سیاست')} <i></i> ${t(en,dr)}</div><h3>${t(a,b)}</h3><span class="story-action">${t('Watch on Instagram','تماشا در اینستاگرام')}</span></a></article>`
  const documentaryCard=`<article data-group="Documentary"><a class="story" href="documentary.html"><div class="thumb flag"><img loading="lazy" src="${asset('flag.webp')}" alt=""></div><div class="meta">${labels.documentary} <i></i> ${t('Fundraising','جذب حمایت مالی')}</div><h3>${filmName}</h3><span class="story-action">${t('Explore the film','دربارۀ فلم')}</span></a></article>`
  const aiNote=`<small class="note">${t('Cover images are AI illustrations. The political videos present Afghandax’s commentary.','تصویرهای روی جلد با هوش مصنوعی ساخته شده‌اند. ویدیوهای سیاسی دیدگاه افغان‌دکس را بازتاب می‌دهند.')}</small>`
  const filters=arr=>`<div class="filters" role="group" aria-label="${t('Filter stories','انتخاب موضوع')}">${arr.map(([k,a,b],i)=>`<button data-filter="${k}" aria-pressed="${!i}">${t(a,b)}</button>`).join('')}</div>`
  const all=['All','All','همه']
  const featured=`<section class="wrap features" id="focus" data-list><div class="section-top"><h2>${t('In focus','در کانون توجه')}</h2>${filters([all,['Political','Politics','سیاست'],['Documentary','Documentary','مستند']])}</div>
  ${aiNote}<div class="grid">${documentaryCard}${stories.slice(0,3).map(videoCard).join('')}</div>
  <div class="more">${button('politics.html',t('All political videos','همۀ ویدیوهای سیاسی'),'','ghost')}</div></section>`
  const night=`<div class="night" aria-hidden="true"><img src="${asset('night.webp')}" loading="lazy" decoding="async" alt=""><div></div></div>`
  page('index',rooftop()+walk+featured+supportStrip.replace('<div class="wrap">',night+'<div class="wrap">')+galleryModal,mission)
  const intro=(k,title,caption=desc[k])=>`<div class="intro"><div class="eyebrow">${labels[k]}</div><h1>${title}</h1><p>${caption}</p></div>`
  page('politics',`<section class="wrap listing" data-list>${intro('politics',t('Political perspectives','دیدگاه‌های سیاسی'))}
  <div class="section-top">${filters([all,['Afghanistan','Afghanistan','افغانستان'],['Iran','Iran','ایران']])}</div>
  ${aiNote}<div class="grid">${stories.map(videoCard).join('')}</div></section>${supportStrip}`)
  const captions=[
    t('The walk home takes a little longer with friends. Mina is in no hurry to leave the fruit stall.','وقتی با دوستانت باشی، راه خانه کمی درازتر می‌شود. مینا هم عجله‌ای برای گذشتن از میوه‌فروشی ندارد.'),
    t('A bicycle bell rings. The girls step aside, then take over the lane again.','زنگ بایسکل به صدا درمی‌آید. دخترها کنار می‌روند و لحظه‌ای بعد باز تمام کوچه از آن‌هاست.'),
    t('Mina knows every scratch in the paint. Behind this gate, her brother Idris is reading.','مینا هر خراش رنگ این دروازه را می‌شناسد. آن سوی دروازه، برادرش ادریس کتاب می‌خواند.')
  ]
  const scenes=sceneFiles.slice(1).map((name,i)=>`<figure><button class="zoom" aria-label="${t('Enlarge','بزرگ‌نمایی')} ${sceneTitles[i+1]}"><img loading="lazy" src="${asset(name+'.webp')}" alt="${sceneAlts[i+1]}">${icon('expand')}</button><figcaption><h3>${sceneTitles[i+1]}</h3><p>${captions[i]}</p></figcaption></figure>`).join('')
  const detail=(name,summary,actions,kind,alt)=>`<section class="detail ${kind}"><img src="${asset(kind+'.webp')}" alt="${alt}"><div class="wrap"><div class="hero-copy"><div class="eyebrow">${kind==='hero'?status:t('Documentary in development','مستند در حال ساخت')}</div><h1>${fa&&kind==='hero'?'آسمانی<br>بر فراز کابل':name}</h1><p>${summary}</p><div class="actions">${actions}</div></div></div></section>`
  const article=(title,body)=>`<section class="prose"><h2>${title}</h2>${body.map(p=>`<p>${p}</p>`).join('')}</section>`
  const filmButton=button(filmFund,t('Support on GoFundMe','حمایت از طریق GoFundMe'),'heart')
  const filmAlt=t('Illustration of a woman carrying the Afghan flag against a red backdrop.','تصویر زنی با پرچم افغانستان در پس‌زمینۀ سرخ.')
  const gameBody=article(t('Mina’s sketchbook','کتابچۀ رسامی مینا'),[
    t('Mina is twelve. She lives in Taimani, Kabul, and wants to be an artist. Her schoolbag holds a sketchbook full of the things she sees on the way home.','مینا دوازده سال دارد، در تایمنی کابل زندگی می‌کند و آرزو دارد نقاش شود. در بکس مکتبش کتابچه‌ای دارد پُر از رسامی چیزهایی که در راه خانه می‌بیند.'),
  ])
  const afterGate=article(t('Playing as Mina','در نقش مینا'),[
    t('One afternoon, a rocket hits her home and injures her older brother, Idris. As her family puts the house back together, Mina faces another loss. Her schooling ends with sixth grade.','یک روز پس از چاشت، راکتی به خانۀ آن‌ها اصابت می‌کند و برادر بزرگش ادریس زخمی می‌شود. در حالی که خانواده خانه را دوباره آباد می‌کند، مینا با مشکل دیگری روبه‌رو می‌شود. پس از صنف ششم دیگر نمی‌تواند به مکتب برود.'),
    t('You play as Mina. Explore the house and its courtyards, visit neighbors and decide what to say when someone in the family needs help. The story unfolds one chapter at a time.','شما در نقش مینا بازی می‌کنید. خانه و حویلی‌ها را بگردید، به دیدن همسایه‌ها بروید و وقتی کسی از خانواده به کمک نیاز دارد، تصمیم بگیرید چه بگویید. قصه فصل به فصل پیش می‌رود.')
  ])
  page('game',rooftop(true)+`<div class="wrap content" id="sketchbook">${gameBody}
  <a class="continue" href="#story">${t('How the game works','شیوۀ بازی')}${icon('down')}</a>
  <section class="gallery"><div class="eyebrow">${t('Concept art','طرح‌های مفهومی')}</div><h2>${t('The walk home','راه خانه')}</h2><div class="grid">${scenes}</div>
  <small class="note">${t('These AI-assisted illustrations explore the opening sequence. The game is still in development.','این تصویرها با کمک هوش مصنوعی برای طراحی بخش آغازین قصه ساخته شده‌اند. بازی هنوز در حال ساخت است.')}</small></section>
  <div id="story">${afterGate}</div>
  ${article(t('Development journal','یادداشت‌های ساخت بازی'),[
    t('We started with the street. The color of a neighbor’s gate, the sound of a passing bicycle and the way a paper kite bows in the wind all help Mina recognize her way home.','از کوچه شروع کردیم. رنگ دروازۀ همسایه، صدای بایسکلی که می‌گذرد و خم شدن کاغذپران در باد، همه برای مینا نشانی‌های راه خانه‌اند.'),
    t('Inside, we’re building a two-story Kabul home for a side-view PC game. From the stairs you can see both floors. A sketchbook on one desk and an open textbook on another tell you which room belongs to whom.','در داخل، برای این بازی کمپیوتر خانه‌ای دوطبقه در کابل را از نمای پهلو می‌سازیم. از زینه‌ها هر دو طبقه دیده می‌شود. کتابچۀ رسامی روی یک میز و کتاب درسی باز روی میز دیگر نشان می‌دهند که هر اتاق از کیست.'),
    t('The 45-second music preview is from “Afternoon in Kabul”. We haven’t announced a release date or public demo.','نمونۀ ۴۵ ثانیه‌ای موسیقی از قطعۀ «پس از چاشت در کابل» است. هنوز تاریخ نشر بازی یا نسخۀ آزمایشی عمومی را اعلام نکرده‌ایم.')
  ])}<div class="actions">${button('support.html#studio',t('Support development','حمایت از ساخت بازی'),'heart')}${button(social.Instagram,t('Follow Afghandax','دنبال کردن افغان‌دکس'),'','ghost')}</div></div>
  ${galleryModal}`,gameName)
const costs=t('The campaign covers camera equipment, editing, production, safe distribution and support for sources.','کمک‌ها برای وسایل فلم‌برداری، تدوین، تولید، پخش مصون و پشتیبانی از منابع فلم مصرف می‌شوند.')
  const filmCopy=article(t('When the school gates close','وقتی دروازه‌های مکتب بسته می‌شوند'),[
    t('How do you keep studying when you can no longer go to school? This film follows that question into Afghan homes and the informal classes where girls continue to learn.','وقتی دیگر اجازه نداری به مکتب بروی، چگونه به درس خواندن ادامه می‌دهی؟ این فلم به دنبال پاسخ این پرسش به خانه‌ها و صنف‌های غیررسمی می‌رود که دختران در آن‌ها به درس خواندن ادامه می‌دهند.'),
    t('We want students and teachers to describe what an ordinary day of study takes and what they hope to do with their education. To protect their privacy, please keep names, school locations and identifying details out of messages and public comments.','می‌خواهیم از زبان شاگردان و آموزگاران زن بشنویم که برای یک روز درس خواندن چه لازم است، چه کسی آن را ممکن می‌سازد و آن‌ها برای آیندۀ خود چه آرزوهایی دارند. برای حفظ مصونیت آن‌ها لطفاً نام، نشانی مکتب یا مشخصات افراد را در پیام‌ها و نظرهای عمومی ننویسید.')
  ])
  page('documentary',detail(filmName,desc.documentary,filmButton+share(domain+dir+'documentary.html',filmName),'flag',filmAlt)+`<div class="wrap content">${filmCopy}
  ${article(t('Where contributions go','کمک‌ها چگونه مصرف می‌شوند؟'),[costs,t('The film is raising production funds. GoFundMe shows the current goal, contributions and updates from the organizer. The cover is an illustration. We have no public footage to share yet.','برای تولید فلم در حال جمع‌آوری کمک هستیم. هدف مالی، کمک‌ها و تازه‌ترین گزارش‌های برگزارکننده را در GoFundMe ببینید. تصویر روی جلد یک طرح هنری است. هنوز تصویری از خود فلم برای نشر نداریم.')])}
  <div class="actions">${filmButton}${share(filmFund,filmName)}</div></div>`,filmName)
  const studioName=t('Support the studio','حمایت از استدیو')
  const filmSupport=t('Fund the documentary','حمایت از فلم مستند')
  const studioBtn=button(general,t('Buy Me a Coffee','حمایت در Buy Me a Coffee'),'heart')
  const partner=button(`mailto:${contact}?subject=Afghandax%20collaboration`,t('Discuss a collaboration','گفت‌وگو دربارۀ همکاری'),'mail','ghost')
  page('support',`<div class="wrap content support-page">${intro('support',t('Back the work','پشتیبان کار ما باشید'),t('Choose what you’d like to support. Contributions go through the platform you select.','پروژه‌ای را که می‌خواهید حمایت کنید، انتخاب کنید. پرداخت در وب‌سایت انتخابی شما انجام می‌شود.'))}
  <section class="fund" id="studio"><img src="${asset('gate.webp')}" alt="${sceneAlts[3]}"><div><div class="eyebrow">${t('General support','حمایت عمومی')}</div><h2>${studioName}</h2><p>${t('Help Afghandax make A Sky Above Kabul and produce independent political videos. Choose a one-time contribution or select “Make this monthly” on Buy Me a Coffee. Both support the studio as a whole.','با افغان‌دکس در ساخت بازی آسمانی بر فراز کابل و تولید ویدیوهای سیاسی مستقل سهم بگیرید. در Buy Me a Coffee می‌توانید یک‌بار کمک کنید یا با انتخاب «Make this monthly» هر ماه سهم بگیرید. این کمک‌ها برای مجموع کارهای استدیو است.')}</p><div class="actions">${studioBtn}${share(domain+dir+'support.html#studio',studioName)}</div></div></section>
  <section class="fund" id="film"><img src="${asset('flag.webp')}" alt="${filmAlt}"><div><div class="eyebrow">${t('Film campaign','کارزار فلم')}</div><h2>${filmSupport}</h2><p><a href="documentary.html">${filmName}</a> · ${costs}</p><div class="actions">${filmButton}${share(filmFund,filmName)}</div></div></section>
  <section class="fund-end"><h2>${t('Other ways to help','راه‌های دیگر همکاری')}</h2><p>${t('Share Mina’s story with a friend or contact the studio about a partnership.','قصۀ مینا را با یک دوست شریک سازید یا برای همکاری با استدیو تماس بگیرید.')}</p><div class="actions">${share(domain+dir+'game.html',gameName)}${partner}</div></section></div>`)
  page('about',`<div class="wrap content">${intro('about',mission)}<img class="panorama" src="${asset('lane.webp')}" alt="${sceneAlts[2]}">
  ${article(t('Why we tell these stories','چرا این قصه‌ها را می‌گوییم؟'),[
    t('A school gate means one thing to a girl who walks through it each morning and another to a girl who has to walk past it. We want our audience to know the difference.','دروازۀ مکتب برای دختری که هر صبح از آن می‌گذرد یک معنا دارد و برای دختری که ناچار است از کنارش بگذرد، معنایی دیگر. می‌خواهیم مخاطبان ما این تفاوت را درک کنند.'),
    t('In our game, you see Kabul through the eyes of a fictional child. In our documentary, we want women and girls to speak for themselves. In our political videos, we offer our own perspective on Afghanistan and Iran.','در بازی ما کابل را از چشم یک کودک خیالی می‌بینید. در فلم مستند می‌خواهیم زنان و دختران خودشان سخن بگویند. در ویدیوهای سیاسی دیدگاه خود را دربارۀ افغانستان و ایران بیان می‌کنیم.'),
    t('We use AI-assisted artwork for concept scenes and editorial covers. The pictures on this site are illustrations, including those depicting political figures.','برای طرح‌های مفهومی و تصویرهای روی جلد از هوش مصنوعی کمک می‌گیریم. تصویرهای این وب‌سایت، از جمله تصویرهای چهره‌های سیاسی، طرح‌های هنری‌اند.')
  ])}
  ${article(t('Contact the studio','تماس با استدیو'),[t('For collaborations, press or corrections, write to the studio. For your safety, please leave out names and locations that could identify students or teachers.','برای همکاری، تماس رسانه‌ای یا اصلاح مطالب به استدیو ایمیل کنید. برای مصونیت خود، از فرستادن نام و نشانی‌هایی که هویت شاگرد یا آموزگار را آشکار می‌کنند خودداری کنید.')])}
  <div class="actions">${button('mailto:'+contact,contact,'mail')}</div></div>${supportStrip}`)
  page('privacy',`<div class="wrap content">${intro('privacy',t('Your visit','بازدید شما'))}
  ${article(t('On this site','در این وب‌سایت'),[
    t('The pages, artwork, fonts and audio are served from this site. We don’t set advertising cookies, embed social media feeds or use analytics scripts. GitHub Pages hosts the site and may log technical details such as IP addresses.','صفحه‌ها، تصویرها، خط‌ها و موسیقی از همین وب‌سایت بارگیری می‌شوند. از کوکی‌های تبلیغاتی، نمایش مستقیم شبکه‌های اجتماعی یا ابزار تحلیل بازدید استفاده نمی‌کنیم. میزبان سایت GitHub Pages است و ممکن است اطلاعات فنی مانند نشانی آی‌پی را ثبت کند.')
  ])}
  ${article(t('External services','خدمات بیرونی'),[
    t('When you open a video, campaign or social link, the external service applies its own privacy policy. Payments happen on the selected platform. This website never collects card details. Check the visibility of your name before contributing.','وقتی پیوند ویدیو، کارزار یا شبکۀ اجتماعی را باز می‌کنید، پالیسی حریم خصوصی همان وب‌سایت تطبیق می‌شود. پرداخت در وب‌سایت انتخابی انجام می‌شود. این سایت معلومات کارت بانکی را جمع نمی‌کند. پیش از پرداخت ببینید نام‌تان برای چه کسانی نمایش داده می‌شود.'),
    t('Email reveals your address to the studio. Please do not send confidential details, identifying images, or the location of a class.','با فرستادن ایمیل، نشانی ایمیل شما در اختیار استدیو قرار می‌گیرد. لطفاً معلومات محرمانه، تصویرهای شناسایی‌کننده یا نشانی صنف‌ها را نفرستید.')
  ])}
  ${button('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',t('GitHub privacy statement','حریم خصوصی گیت‌هاب'),'','ghost')}</div>`)
}
build(false)
build(true)
const pages = ['','game.html','politics.html','documentary.html','about.html','support.html','privacy.html']
fs.writeFileSync(path.join(root,'sitemap.xml'),'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['','fa/'].flatMap(dir=>pages.map(page=>'<url><loc>'+domain+dir+page+'</loc></url>')).join('\n')+'</urlset>')
