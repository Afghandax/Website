const fs = require('node:fs')
const path = require('node:path')
const icon = require('./icons.cjs')
const stories = require('./stories.cjs')
const root = path.join(__dirname,'..')
const versioned=file=>file+'?v='+require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex').slice(0,10)
const domain = 'https://afghandax.com/'
const general = 'https://buymeacoffee.com/afghandax'
const contact = 'afghandax@gmail.com'
const social = { Instagram:'https://www.instagram.com/afghandax/', YouTube:'https://www.youtube.com/@afghandax', Telegram:'https://t.me/afghandaxx', TikTok:'https://www.tiktok.com/@afghandaxx' }
const ext = 'target="_blank" rel="noopener noreferrer"'
const file = key => key+'.html'

function build(fa) {
  const t = (en,dr) => fa?dr:en
  const prefix=fa?'../':''
  const dir=fa?'fa/':''
  const asset=name=>`${prefix}assets/${name}`
  const out=path.join(root,dir)
  fs.mkdirSync(out,{recursive:true})
  const seriesName=t('A Sky Above Kabul','آسمانی بر فراز کابل')
  const tagline=t('Her world grew smaller. Her dreams never did.','دنیایش کوچک‌تر شد، اما رویاهایش نه.')
  const mission=t('Stories Beyond Silence','قصه‌هایی فراتر از سکوت')
  const status=t('Series in development','سریال در حال ساخت')
  const nav = {index:t('Home','خانه'),series:t('Series','سریال'),politics:t('Politics','سیاست'),about:t('About','دربارۀ ما')}
  const labels={...nav,support:t('Support','حمایت'),privacy:t('Privacy','حریم خصوصی')}
  const purpose=t('We tell stories about women’s rights and freedom around the world.','از حقوق زنان و آزادی در سراسر جهان روایت می‌کنیم.')
  const desc={
    index:t('Discover A Sky Above Kabul, an original series from Afghandax, and independent political commentary on women’s rights and freedom around the world.','با سریال «آسمانی بر فراز کابل» و دیدگاه‌های سیاسی افغان‌دکس دربارۀ حقوق زنان و آزادی در جهان آشنا شوید.'),
    series:t('A Sky Above Kabul is a drama series about Mina, a twelve-year-old girl in Kabul who dreams of becoming an artist.','«آسمانی بر فراز کابل» سریالی داستانی دربارۀ مینا، دختر دوازده‌سالۀ کابلی است که آرزو دارد نقاش شود.'),
    politics:t('Independent commentary on power, women’s rights and freedom. Watch our videos on Afghanistan and Iran.','دیدگاه‌های مستقل دربارۀ قدرت، حقوق زنان و آزادی. ویدیوهای ما دربارۀ افغانستان و ایران را این‌جا ببینید.'),
    about:purpose,
    support:t('Support Afghandax’s independent series and political commentary.','از ساخت سریال و تولید ویدیوهای سیاسی مستقل افغان‌دکس حمایت کنید.'),
    privacy:t('How this website handles visits, external links and contact.','دربارۀ بازدید از این وب‌سایت، پیوندهای بیرونی و تماس با ما.')
  }
  const coverAlt=t('From a rooftop, Mina watches a kite flying over Kabul at sunset.','مینا از بام خانه به کاغذپرانی در آسمان کابل نگاه می‌کند.')
  const logo=`<a href="index.html" class="brand" dir="ltr"><img width="42" height="34" src="${asset('mark.svg')}" alt="">AFGHANDAX</a>`
  const button=(url,txt,glyph='',style='fill')=>`<a href="${url}" ${url.startsWith('https')?ext:''} class="btn ${style}">${glyph?icon(glyph):''}${txt}</a>`
  const share=(url,title,action=url.includes('series.html')?t('Share series','هم‌رسانی سریال'):t('Share studio','هم‌رسانی استودیو'))=>`<button type="button" class="btn ghost" data-share="${url}" data-title="${title}">${icon('share')}${action}</button>`
  const shareModal=`<dialog id="share-modal" aria-labelledby="share-title"><div class="modal-head"><h2 id="share-title">${t('Share this link','این پیوند را هم‌رسانی کنید')}</h2><button data-close aria-label="${t('Close','بستن')}">${icon('close')}</button></div><input dir="ltr" type="text" readonly aria-label="${t('Link','پیوند')}"><div class="actions"><button id="copy" class="btn fill">${icon('copy')}${t('Copy link','کاپی پیوند')}</button><a id="email-link" class="btn ghost">${icon('mail')}${t('Email','ایمیل')}</a></div><p role="status"></p></dialog>`
  const audio=()=>`<div class="audio"><button class="btn listen" data-listen aria-pressed="false">${icon('sound')}${icon('pause')}<span>${t('Listen to theme','شنیدن موسیقی')}</span></button><audio preload="none" src="${asset('afternoon.mp3')}"></audio><div class="player" hidden><span>${t('Afternoon in Kabul','پس از چاشت در کابل')}</span><input type="range" dir="ltr" aria-label="${t('Playback position','زمان پخش')}" min="0" max="45" value="0" step="1" aria-valuetext="0:00 / 0:45"><output aria-live="off" dir="ltr">0:00 / 0:45</output></div><span class="audio-error" role="status"></span></div>`
  const header=key=>`<a class="skip" href="#main">${t('Skip to content','رفتن به محتوا')}</a><header><div class="wrap bar">${logo}
  <nav aria-label="${t('Main','اصلی')}" id="nav">${Object.entries(nav).map(([k,v])=>`<a href="${file(k)}" ${key===k?'aria-current="page"':''}>${v}</a>`).join('')}<a href="#contact">${t('Contact','تماس')}</a></nav>
  <div class="tools"><a class="lang" href="${fa?'../':'fa/'}${file(key)}" hreflang="${fa?'en':'fa-AF'}" lang="${fa?'en':'fa-AF'}">${icon('globe')}<span>${t('دری','English')}</span></a>
  ${button('support.html',labels.support,'heart','support-link')}
  <button id="menu" aria-label="${t('Menu','فهرست')}" aria-controls="nav" aria-expanded="false">${icon('menu')}${icon('close')}</button></div></div></header>`
  const instaLink=`<a class="insta-link" href="${social.Instagram}" ${ext} dir="ltr" aria-label="${t('Follow @afghandax on Instagram','افغان‌دکس را در اینستاگرام دنبال کنید')}">${icon('Instagram')}<span>@afghandax</span>${icon('external')}</a>`
  const platforms=`<section class="channels wrap" id="channels" aria-label="${t('Social channels','شبکه‌های اجتماعی')}">
    ${Object.entries(social).map(([name,url])=>`<a class="channel ch-${name}" href="${url}" ${ext} dir="ltr"><span class="badge">${icon(name)}</span><span><strong>${name}</strong><small>@${url.split('/').filter(Boolean).pop().replace('@','')}</small></span>${icon('external')}</a>`).join('')}
  </section>`
  const reach=key=>`<div class="reach wrap" id="contact" tabindex="-1">
    <section class="contact"><div class="eyebrow">${t('Contact','تماس')}</div>
    <h2>${t('Get in touch','با ما تماس بگیرید')}</h2>
    <p>${t('For collaborations, press or feedback, email us directly.','برای همکاری، تماس رسانه‌ای یا فرستادن نظر، مستقیم به ما ایمیل کنید.')}</p>
    <div class="mail-row"><a href="mailto:${contact}" dir="ltr">${icon('mail')}<span>${contact}</span></a><button type="button" class="copy-email" title="${t('Copy email address','کاپی نشانی ایمیل')}" aria-label="${t('Copy email address','کاپی نشانی ایمیل')}">${icon('copy')}</button></div>
    <div class="copy-result" role="status"></div></section>
    ${key==='support'?'':`<section class="back"><div class="eyebrow">${labels.support}</div>
    <h2>${t('Support independent stories','از روایت‌های مستقل حمایت کنید')}</h2>
    <p>${t('Help fund the series and our political videos with a one-time or monthly contribution.','با کمک یک‌باره یا ماهانه در ساخت سریال و ویدیوهای سیاسی ما سهم بگیرید.')}</p>
    ${button('support.html#studio',t('Ways to support','راه‌های حمایت'),'heart')}</section>`}
  </div>`
  const footer=key=>`<footer>${key==='index'?'':platforms}${reach(key)}
    <div class="wrap bottom">${logo}<span dir="ltr">© 2026 Afghandax</span><a href="privacy.html">${labels.privacy}</a></div></footer>${shareModal}`
  function page(key,content,title=labels[key]){
    const full=`${title} | Afghandax`
    const address=domain+dir+(key==='index'?'':file(key))
    const preview=key==='politics'?'afg2.webp':'series.jpg'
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
<body class="page-${key}">${header(key)}<main id="main">${fa?content.replace(/(>[^<]+)(?=<)/g,run=>run.replace(/Buy Me a Coffee|Make this monthly|GitHub Pages/g,s=>'<bdi dir="ltr">'+s+'</bdi>')):content}</main>${footer(key)}</body></html>`)
  }

  const rooftop=(series=false)=>`<div class="opening"><div class="opening-frame"><section class="hero" aria-label="${seriesName}">
  <div class="stage"><img class="scene" alt="${coverAlt}" src="${asset('series.jpg')}" fetchpriority="high">${require('./sky.cjs')(asset)}</div>
  <div class="wrap hero-inner"><div class="hero-copy"><div class="titles"><div class="eyebrow">${status}</div>
  <h1>${t('A Sky Above<br>Kabul','آسمانی<br>بر فراز کابل')}</h1>
  <p>${tagline}</p></div>
  <div class="location"><span class="eyebrow">${t('After school','پس از مکتب')}</span><strong>${t('Kabul','کابل')}</strong></div>
  <div class="actions">${series?audio()+share(domain+dir+'series.html',seriesName):button('series.html',t('Explore the series','معرفی سریال'),'camera')+audio()}</div></div></div>
  <div class="wrap wayfinding"><a class="follow" href="${series?'#story':'#channels'}">${icon('down')}${series?t('The story','داستان سریال'):t('Follow us','ما را دنبال کنید')}</a>
  ${instaLink}</div></section>${series?'':platforms}</div></div>`
  const videoCard=([name,reel,en,dr,a,b])=>`<article data-group="${en}"><a class="story" href="https://www.instagram.com/reel/${reel}/" ${ext}>
  <div class="thumb ${name}"><img src="${asset(name+'.webp')}" alt="" loading="lazy"><span class="play-icon">${icon('play')}</span></div>
  <div class="meta">${t('Politics','سیاست')} <i></i> ${t(en,dr)}</div><h3>${t(a,b)}</h3><span class="story-action">${t('Watch on Instagram','تماشا در اینستاگرام')}</span></a></article>`
  const aiNote=`<small class="note">${t('Cover images are AI illustrations. The political videos present Afghandax’s commentary.','تصویرهای روی جلد با هوش مصنوعی ساخته شده‌اند. ویدیوهای سیاسی دیدگاه افغان‌دکس را بازتاب می‌دهند.')}</small>`
  const filters=arr=>`<div class="filters" role="group" aria-label="${t('Filter stories','انتخاب موضوع')}">${arr.map(([k,a,b],i)=>`<button data-filter="${k}" aria-pressed="${!i}">${t(a,b)}</button>`).join('')}</div>`
  const all=['All','All','همه']
  const featured=`<section class="wrap statement" id="focus"><div><div class="eyebrow">${t('Afghandax','افغان‌دکس')}</div>
  <h2>${t('Women’s rights and freedom around the world','حقوق زنان و آزادی در سراسر جهان')}</h2></div>
  <div><p>${t('Who gets to go to school, speak in public or choose their own future? We explore these questions through fiction and political commentary.','چه کسی می‌تواند به مکتب برود، در جمع حرف بزند یا برای آیندۀ خود تصمیم بگیرد؟ در سریال و ویدیوهای سیاسی‌مان به این پرسش‌ها می‌پردازیم.')}</p>
  <a class="continue" href="politics.html">${t('Watch political commentary','تماشای ویدیوهای سیاسی')}${icon(fa?'prev':'next')}</a></div></section>`
  page('index',rooftop()+featured,mission)
  const intro=(k,title,caption=desc[k])=>`<div class="intro"><div class="eyebrow">${labels[k]}</div><h1>${title}</h1><p>${caption}</p></div>`
  page('politics',`<section class="wrap listing" data-list>${intro('politics',t('Political perspectives','دیدگاه‌های سیاسی'))}
  <div class="section-top">${filters([all,['Afghanistan','Afghanistan','افغانستان'],['Iran','Iran','ایران']])}</div>
  ${aiNote}<div class="grid">${stories.map(videoCard).join('')}</div></section>`)
  const article=(title,body)=>`<section class="prose"><h2>${title}</h2>${body.map(p=>`<p>${p}</p>`).join('')}</section>`
  const synopsis=article(t('Mina’s story','قصۀ مینا'),[
    t('Mina is twelve and wants to be an artist. From the roof of her home in Kabul, she watches a kite catch the last light of the day. In her schoolbag, a sketchbook holds the city as she sees it.','مینا دوازده سال دارد و آرزو دارد نقاش شود. از بام خانه‌اش در کابل، کاغذپرانی را تماشا می‌کند که در روشنایی آخر روز می‌درخشد. در بکس مکتبش کتابچه‌ای دارد که کابل را آن‌گونه که خودش می‌بیند، در آن رسامی می‌کند.'),
    t('When a rocket strikes their home, Mina’s older brother Idris is badly injured. As the family rebuilds, Mina learns she cannot return to school after sixth grade. She keeps drawing.','روزی راکتی به خانۀ آن‌ها می‌خورد و ادریس، برادر بزرگ مینا، سخت زخمی می‌شود. در میان تلاش خانواده برای بازسازی خانه، مینا می‌فهمد که پس از صنف ششم دیگر نمی‌تواند به مکتب برود. اما هنوز هم رسامی می‌کند.')
  ])
  page('series',rooftop(true)+`<div class="wrap content" id="story">${synopsis}
  <p class="note">${t('A Sky Above Kabul is a fictional series in development. A release date has yet to be announced.','«آسمانی بر فراز کابل» سریالی داستانی در حال ساخت است. تاریخ پخش آن هنوز اعلام نشده است.')}</p>
  <div class="actions">${button('support.html#studio',t('Support the series','حمایت از سریال'),'heart')}${button(social.Instagram,t('Follow Afghandax','دنبال کردن افغان‌دکس'),'','ghost')}</div></div>`,seriesName)
  // Preserve old bookmarks without listing these routes in navigation or search.
  for(const [old,target] of [['game','series'],['documentary','index']]){
    const dest=file(target)
    fs.writeFileSync(path.join(out,file(old)),`<!doctype html><html lang="${t('en','fa-AF')}" dir="${t('ltr','rtl')}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${dest}"><link rel="canonical" href="${domain+dir+(target==='index'?'':dest)}"><title>${labels[target]} | Afghandax</title></head><body><a href="${dest}">${labels[target]}</a></body></html>`)
  }
  const studioName=t('Support the studio','حمایت از استودیو')
  const studioBtn=button(general,t('Support on Buy Me a Coffee','حمایت در Buy Me a Coffee'),'heart')
  const partner=button(`mailto:${contact}?subject=Afghandax%20collaboration`,t('Discuss a collaboration','گفت‌وگو دربارۀ همکاری'),'mail','ghost')
  page('support',`<div class="wrap content support-page" id="studio">${intro('support',studioName,t('Your contribution helps us produce A Sky Above Kabul and independent political videos about women’s rights and freedom around the world.','حمایت شما به ما کمک می‌کند تا سریال «آسمانی بر فراز کابل» و ویدیوهای سیاسی مستقل دربارۀ حقوق زنان و آزادی در جهان را بسازیم.'))}
  <p class="donation">${t('Choose a one-time contribution or select “Make this monthly” on Buy Me a Coffee. Contributions support the studio as a whole.','در Buy Me a Coffee می‌توانید یک‌بار کمک کنید یا با انتخاب «Make this monthly» هر ماه سهم بگیرید. این کمک‌ها برای همۀ کارهای استودیو مصرف می‌شود.')}</p>
  <div class="actions">${studioBtn}${share(domain+dir+'support.html',studioName)}</div>
  <section class="fund-end"><h2>${t('Other ways to help','راه‌های دیگر همکاری')}</h2><p>${t('Share Mina’s story with a friend or contact the studio about a partnership.','قصۀ مینا را با یک دوست شریک سازید یا برای همکاری با استودیو تماس بگیرید.')}</p><div class="actions">${share(domain+dir+'series.html',seriesName)}${partner}</div></section></div>`)
  page('about',`<div class="wrap content">${intro('about',mission)}
  ${article(t('Why we tell these stories','چرا این قصه‌ها را می‌گوییم؟'),[
    t('A school gate means one thing to a girl who walks through it each morning and another to a girl who has to walk past it. We want our audience to know the difference.','دروازۀ مکتب برای دختری که هر صبح از آن می‌گذرد یک معنا دارد و برای دختری که ناچار است از کنارش بگذرد، معنایی دیگر. می‌خواهیم مخاطبان ما این تفاوت را درک کنند.'),
    t('In our series A Sky Above Kabul, we see the city through Mina’s eyes. In our political videos, we ask how decisions made by those in power affect the freedom to learn, speak and choose a future.','در سریال «آسمانی بر فراز کابل» شهر را از چشم مینا می‌بینیم. در ویدیوهای سیاسی بررسی می‌کنیم که تصمیم‌های صاحبان قدرت چگونه بر حق آموزش، آزادی بیان و انتخاب آیندۀ ما اثر می‌گذارند.'),
    t('The series artwork and video covers are AI-assisted illustrations, including those depicting political figures.','تصویر سریال و تصویرهای روی جلد ویدیوها، از جمله تصویر چهره‌های سیاسی، با کمک هوش مصنوعی ساخته شده‌اند.')
  ])}
  <p class="note">${t('For your safety, please leave private names and locations out of messages.','برای مصونیت خود، از فرستادن نام و نشانی خصوصی افراد خودداری کنید.')}</p></div>`)
  page('privacy',`<div class="wrap content">${intro('privacy',t('Your visit','بازدید شما'))}
  ${article(t('On this site','در این وب‌سایت'),[
    t('The pages, artwork, fonts and audio are served from this site. We don’t set advertising cookies, embed social media feeds or use analytics scripts. GitHub Pages hosts the site and may log technical details such as IP addresses.','صفحه‌ها، تصویرها، خط‌ها و موسیقی از همین وب‌سایت بارگیری می‌شوند. از کوکی‌های تبلیغاتی، نمایش مستقیم شبکه‌های اجتماعی یا ابزار تحلیل بازدید استفاده نمی‌کنیم. میزبان سایت GitHub Pages است و ممکن است اطلاعات فنی مانند نشانی آی‌پی را ثبت کند.')
  ])}
  ${article(t('External services','خدمات بیرونی'),[
    t('When you open a video, support page or social link, the external service applies its own privacy policy. Payments happen on the selected platform. This website never collects card details. Check the visibility of your name before contributing.','وقتی پیوند ویدیو، صفحۀ حمایت یا شبکۀ اجتماعی را باز می‌کنید، پالیسی حریم خصوصی همان وب‌سایت تطبیق می‌شود. پرداخت در وب‌سایت انتخابی انجام می‌شود. این سایت معلومات کارت بانکی را جمع نمی‌کند. پیش از پرداخت ببینید نام‌تان برای چه کسانی نمایش داده می‌شود.'),
    t('Email reveals your address to the studio. Please do not send confidential details, identifying images, or the location of a class.','با فرستادن ایمیل، نشانی ایمیل شما در اختیار استودیو قرار می‌گیرد. لطفاً معلومات محرمانه، تصویرهای شناسایی‌کننده یا نشانی صنف‌ها را نفرستید.')
  ])}
  ${button('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',t('GitHub privacy statement','حریم خصوصی گیت‌هاب'),'','ghost')}</div>`)
}
build(false)
build(true)
const pages = ['','series.html','politics.html','about.html','support.html','privacy.html']
fs.writeFileSync(path.join(root,'sitemap.xml'),'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['','fa/'].flatMap(dir=>pages.map(page=>'<url><loc>'+domain+dir+page+'</loc></url>')).join('\n')+'</urlset>')
