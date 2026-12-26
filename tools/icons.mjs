// UI glyphs share a 24-unit grid. Use filled marks for the two view options.
const paths={
  search:'<circle cx="10.25" cy="10.25" r="7.25"/><path d="m15.5 15.5 5.25 5.25"/>',
  sun:'<circle cx="12" cy="12" r="4.6"/><path d="M12 2v1.6m0 16.8V22M2 12h1.6m16.8 0H22M5 5l1.2 1.2m11.6 11.6L19 19M5 19l1.2-1.2M17.8 6.2 19 5"/>',
  moon:'<path d="M20.9 14.35A9.2 9.2 0 0 1 9.66 3.1a9.05 9.05 0 1 0 11.24 11.25Z"/>',
  saved:'<path d="M5.25 5a2 2 0 0 1 2-2h9.5a2 2 0 0 1 2 2v16L12 16.4 5.25 21Z"/>',
  grid:'<g stroke="none" fill="currentColor"><rect x="2.5" y="2.5" width="8" height="8" rx="1.5"/><rect x="13.5" y="2.5" width="8" height="8" rx="1.5"/><rect x="2.5" y="13.5" width="8" height="8" rx="1.5"/><rect x="13.5" y="13.5" width="8" height="8" rx="1.5"/></g>',
  list:'<path stroke-width="2.2" d="M8.5 5.5H21M8.5 12H21M8.5 18.5H21M3 5.5h.6M3 12h.6M3 18.5h.6"/>',
  arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
  back:'<path d="M21 12H4m7-7-7 7 7 7"/>',
  up:'<path d="M5.5 18.5 18 6H7m11 0v11"/>',
  top:'<path d="M12 21V4m-7 7 7-7 7 7"/>',
  down:'<path d="m5.5 9 6.5 6.5L18.5 9"/>',
  clock:'<circle cx="12" cy="12" r="9.25"/><path d="M12 6.5V12l3.75 2.25"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15.5 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  close:'<path d="M5.5 5.5l13 13M5.5 18.5l13-13"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  sort:'<path d="M3 5.5h11M3 11h8M3 16.5h4M17.5 5v14m-4-4 4 4 4-4"/>',
  check:'<path d="m4 12 5 5L20 6"/>'
}
export const icon=name=>`<svg class="ico" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`
