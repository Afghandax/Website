const icons={
  external:'<path d="M5 19 19 5M6 5h13v13"/>',
  Instagram:'<rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.6" stroke-width="2"/><circle cx="12" cy="12" r="4.5" stroke-width="2"/><circle cx="17.45" cy="6.65" r="1.25" fill="currentColor" stroke="none"/>',
  YouTube:'<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M23.35 6.7a3 3 0 0 0-2.1-2.1C19.42 4.1 12 4.1 12 4.1s-7.42 0-9.25.5A3 3 0 0 0 .65 6.7C.15 8.53.15 12 .15 12s0 3.47.5 5.3a3 3 0 0 0 2.1 2.1c1.83.5 9.25.5 9.25.5s7.42 0 9.25-.5a3 3 0 0 0 2.1-2.1c.5-1.83.5-5.3.5-5.3s0-3.47-.5-5.3ZM9.7 15.55v-7.1L16 12Z"/>',
  Telegram:'<path stroke="none" fill="currentColor" d="M2.1 10.65 20.25 3.5c1.5-.59 2.1.1 1.8 1.68L19.2 19.3c-.24 1.32-.98 1.65-2.02.98l-6.1-4.43c-.8-.59-.73-1.05-.08-1.69l6.16-6.07c.57-.56.3-.89-.36-.45L8.7 13c-.78.53-1.36.55-2.18.3l-4.48-1.38c-.9-.28-.94-.9.06-1.27Z"/>',
  TikTok:'<path fill="currentColor" stroke="none" d="M13.55 1.5h3.61c.16 2.96 1.92 4.93 5 5.18v3.74a9.12 9.12 0 0 1-5.01-1.57v7.06a6.83 6.83 0 1 1-6.83-6.83l.88.05v3.86a3.03 3.03 0 1 0 2.35 2.95Z"/>',
  down:'<path d="M12 3v18m-7-7 7 7 7-7"/>' ,
  heart:'<path d="M20.7 5.9a5.5 5.5 0 0 0-7.8 0L12 7l-.9-1.1a5.5 5.5 0 1 0-7.8 7.8L12 22l8.7-8.3a5.5 5.5 0 0 0 0-7.8Z"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.5 12h19"/>',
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
