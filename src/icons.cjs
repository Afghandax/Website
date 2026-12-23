const icons={
  down:'<path d="M12 3v18m-7-7 7 7 7-7"/>' ,
  heart:'<path d="M20.7 5.9a5.5 5.5 0 0 0-7.8 0L12 7l-.9-1.1a5.5 5.5 0 1 0-7.8 7.8L12 22l8.7-8.3a5.5 5.5 0 0 0 0-7.8Z"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.5 12h19"/>',
  pad:'<path d="M7 5h10q4 0 5 10c.6 5-2.6 5-4 3l-2.3-2.9H8.3L6 18c-1.4 2-4.6 2-4-3Q3 5 7 5Z"/><path d="M6 10.6h4m-2-2v4m8-1.2h.2M18 9.5h.2"/>',
  sound:'<path d="M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4"/>',
  prev:'<path d="m15 6-6 6 6 6"/>',next:'<path d="m9 6 6 6-6 6"/>',
  play:'<path stroke="none" fill="currentColor" d="M7 4v16l13-8Z"/>',
  menu:'<path d="M3 7h18M3 17h18"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',
  share:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5 15.4 6.5m-6.8 7 6.8 4"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
  pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',
  camera:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-4v12l-6-4"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
  expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/>'
}
module.exports = (n)=>`<svg class="icon ${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]}</svg>`
