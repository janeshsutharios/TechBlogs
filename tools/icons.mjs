const paths={
  search:'<circle cx="10.7" cy="10.7" r="7.3"/><path d="m16 16 5 5"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  moon:'<path d="M20.5 14A8.9 8.9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>',
  saved:'<path d="M6.5 3.5h11A1.5 1.5 0 0 1 19 5v16l-7-4.6L5 21V5a1.5 1.5 0 0 1 1.5-1.5Z"/>',
  grid:'<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.2"/><rect x="14" y="14" width="6.5" height="6.5" rx="1.2"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.6M3 12h.6M3 19h.6"/>',
  arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  back:'<path d="M20 12H4m6-6-6 6 6 6"/>',
  up:'<path d="M6 18 18 6H6m12 0v12"/>',
  top:'<path d="M12 20V4m-7 7 7-7 7 7"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15.5 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  close:'<path d="M5 5l14 14M5 19 19 5"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  sort:'<path d="M7 19V5M3 9l4-4 4 4M17 5v14m-4-4 4 4 4-4"/>',
  check:'<path d="m4 12 5 5L20 6"/>'
}
export const icon=name=>`<svg class="ico" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`
export const mark=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none"><rect x="1" y="1" width="38" height="38" rx="12" fill="#305dff"/><path d="M6 12C12.2 17.5 16 19.7 20.3 21.4C15 17.4 12 13.3 10.4 10.7C17 16.3 20.7 18.6 24.7 20.1C27 15.6 24 10.4 22.5 8C30.3 12.9 31 20.2 30.1 22.9C32 25 32.4 27.6 32.1 30C30.9 28.5 28.6 27.4 26.2 28.4C18 33 9.1 27 6.4 21C11.1 24 15.7 24.5 19.3 23.5C14 20.5 9 16.6 6 12Z" fill="#fff"/></svg>`
