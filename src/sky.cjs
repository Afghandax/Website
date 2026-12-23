// Silhouettes and anchor points use the original 1920 × 819 painting's coordinates.
// The line sits in front of the city and behind Mina. She watches it pass.
const scarf=`M1274 819 L1285 789 1314 723 1345 658 Q1325 647 1319 622
L1305 589 1310 572 Q1298 547 1313 521 L1322 481 1299 498 1277 504
Q1263 515 1263 543 Q1258 536 1253 517 L1247 531 1240 501 1252 478
Q1234 470 1220 456 L1217 449 1196 442 Q1175 466 1159 452 L1141 448
Q1163 439 1191 429 L1204 409 Q1227 384 1250 382 L1295 370 1324 347
Q1346 307 1389 293 L1397 279 1417 260 1414 252 Q1401 237 1400 208
L1394 192 Q1382 184 1391 157 Q1399 112 1424 94 Q1446 76 1478 76
Q1516 71 1541 93 Q1562 107 1570 145 L1584 194 1591 227
Q1595 262 1571 288 L1580 296 1577 304 1606 314 1606 321
Q1627 329 1633 350 L1643 405 1654 452 Q1666 496 1662 532
L1675 586 1667 601 1671 638 1645 641 1641 681 1636 701 1653 819Z`
const sail=`M1019 116 Q1006 67 1072 31 L1075 24 1081 26 1083 32
Q1149 39 1156 90 Q1137 87 1120 119 Q1115 148 1098 147
Q1080 148 1070 132 Q1033 108 1019 116Z`

// Both bridle loops start on the spine. Their junction is the kite's pivot.
const bridle='<path d="M1081 56L1150 108 1091 106" stroke="#57301a" stroke-width="2.7" fill="none" stroke-linejoin="round"/><path d="M1081 55L1150 107 1091 105" stroke="#fff1ba" stroke-width="1.55" fill="none" stroke-linejoin="round"/>'
const line='M1150 108 Q1545 345 1940 625'
module.exports=asset=>{
  const art=asset('hero.webp')
  const crop=(id,box,path,details='')=>`<svg class="${id}" viewBox="${box}" preserveAspectRatio="none">
    <defs><clipPath id="${id}-mask"><path d="${path}"/></clipPath></defs>
    <image href="${art}" width="1920" height="819" clip-path="url(#${id}-mask)"/>${details}</svg>`
  return `<div class="world" dir="ltr" aria-hidden="true">
    <img class="horizon" src="${asset('kabul.webp')}" alt="" decoding="async">
    <img class="city" src="${asset('kabul.webp')}" alt="">
    <div class="haze"></div>
    <div class="wall"></div>
    <svg class="tether" viewBox="0 0 1920 819" preserveAspectRatio="none"><path fill="none" stroke="#57301a" stroke-width="2.15"/><path fill="none" stroke="#fff1ba" stroke-width="1.3"/></svg>
    ${crop('sail','1000 0 180 190',sail,bridle)}
    ${crop('mina','1130 0 560 819',scarf,'<path d="M1434 91Q1387 112 1390 172C1393 188 1371 194 1381 211M1398 144Q1376 182 1394 197C1401 211 1374 220 1389 236" stroke="#412312" fill="none" stroke-width="2.3"/>')}
    <div class="dust">${Array.from({length:22},(_,i)=>`<i style="left:${(i*41+37)%95}%;top:${(i*27+13)%86+11}%;width:${i%4+1}px"></i>`).join('')}</div>
  </div>`
}
module.exports.geometry={scarf,sail,bridle,line}
