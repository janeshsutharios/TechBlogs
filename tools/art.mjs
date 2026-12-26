// Small vector diagrams for the article covers. The same artwork works at any card width.
export const colors = {
  cubes:['#dce9ff','#709fff','#2357df','#173ea4'],
  flow:['#e8e0ff','#aa8afa','#8255eb','#5230aa'],
  six:['#ffe8d6','#ffae72','#fa733f','#c14524'],
  boxes:['#d7f4ee','#5dccbc','#159787','#09736f'],
  app:['#dcf0ff','#64b9fa','#2082e7','#2258ba'],
  graph:['#e0eaff','#859fff','#4464e8','#2338a8'],
  layers:['#ece3ff','#b68cff','#844feb','#6631ad'],
  memory:['#ffe2e2','#fc888c','#e1536a','#ba3651'],
  check:['#d7f5e6','#6ed4ab','#1ca67f','#087163'],
  links:['#ffecd0','#ffbd5a','#ed8a20','#b76326'],
  sort:['#d8f0fc','#59b6ea','#217ed2','#1a52a6'],
  type:['#eae6ff','#ad99ff','#755bef','#503ab1']
}
export function cover(id) {
  const [bg,bright,mid,deep]=colors[id]
  const lines=(d,stroke=mid,w=2)=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
  const point=(x,y,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="white" stroke="${mid}" stroke-width="3"/>`
  const box=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"><path fill="url(#top)" d="M-32 0L0 -17L32 0L0 17Z"/><path fill="url(#fill)" d="M-32 0L0 17V53L-32 36Z"/><path fill="${mid}" d="M32 0L0 17V53L32 36Z"/><path stroke="white" opacity=".68" d="M-32 0L0 17L32 0M0 17V53"/></g>`
  const spark=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${mid}" d="M0 -12Q1 -1 11 0Q1 1 0 12Q-1 1 -11 0Q-1 -1 0 -12"/>`
  const panel=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-32" y="-47" width="64" height="94" rx="11" fill="url(#fill)" stroke="${deep}" stroke-width="1.5"/><rect x="-24" y="-35" width="48" height="32" rx="5" fill="#fff" opacity=".82"/>${lines('M-21 9H21M-21 19H9M-21 29H16','#fff',4)}</g>`
  const shapes={
   cubes:`<g opacity=".48" stroke-dasharray="4 4">${lines('M-5 96L220 -19M140 171L392 39M-9 20L263 161M185 -6L393 100M67 161L363 6M-6 61L209 172',bright,1.3)}</g>${box(163,79,.84)}${box(222,79,.84)}${box(192,97,.84)}${box(192,32,.84)}${spark(265,54,.82)}${spark(113,97,.66)}`,
   flow:`${lines('M0 79H80C145 79 129 33 190 33S238 79 306 79H386',bright,4)}${lines('M0 79H105C155 79 134 126 193 126S230 79 289 79H386',mid,4)}${lines('M0 79H386',deep,3)}${point(94,79,7)}${point(287,79,7)}${point(190,33,6)}${point(193,126,6)}<rect x="164" y="53" width="56" height="52" rx="16" fill="url(#fill)" stroke="${mid}"/>${lines('M183 80L188 67V77H201L194 92V82H183Z','white',3)}`,
   six:`<g transform="translate(0 5) skewX(-13)">${[48,59,70,81,92,103,114].map((y,i)=>lines(`M${[78,128,43,103,66,112,85][i]} ${y}H${192-i*3}`, i%2?mid:bright,i%2?3:1.5)).join('')}<text x="205" y="120" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="142" fill="url(#fill)" stroke="${mid}" stroke-width="1.5">6</text></g>${spark(256,36)}${spark(272,55,.52)}${spark(124,119,.65)}`,
   boxes:`${lines('M80 80H302M192 40V123M128 80V39H259V80M128 80V121H256V80',mid,2)}${[110,192,274].map((x,i)=>box(x,i===1?32:70,i===1?1.13:.83)).join('')}`,
   app:`<g transform="rotate(-13 170 80)" opacity=".5">${panel(159,76)}</g>${panel(192,81)}<g transform="rotate(13 214 80)">${panel(225,76)}</g>${spark(108,70)}${spark(279,110)}`,
   graph:`${lines('M192 30L123 77L82 122M123 77L161 122M192 30L261 77L218 122M261 77L301 122',mid,3)}${[[192,30],[123,77],[82,122],[161,122],[261,77],[218,122],[301,122]].map(([x,y],i)=>i%3?point(x,y,10):`<circle cx="${x}" cy="${y}" r="14" fill="url(#fill)"/>`).join('')}`,
   layers:[105,80,55].map(y=>`<g transform="translate(192 ${y})"><path d="M-73 0L0 -35L73 0L0 35Z" fill="url(#fill)" stroke="${deep}" stroke-width="1.4"/><path d="M-56 0L0 -27L56 0L0 27Z" fill="none" stroke="white"/></g>`).join(''),
   memory:`${lines('M0 80H90C140 80 113 38 151 38S230 121 253 121C302 121 302 42 254 42S168 121 134 121Q111 121 93 80M292 80H384',mid,6)}${point(90,80)}${point(292,80)}`,
   check:`<circle cx="192" cy="80" r="60" stroke="${bright}" fill="none" stroke-dasharray="3 6" stroke-width="2"/><circle cx="192" cy="80" r="47" fill="url(#fill)"/>${lines('M171 80L187 95L214 65','#fff',8)}${spark(259,57)}${spark(115,92)}`,
   links:`${[135,192,249].map((x,i)=>`<rect transform="rotate(${i===1?-30:30} ${x} 80)" x="${x-42}" y="58" width="84" height="44" rx="22" stroke="${i===1?mid:bright}" stroke-width="12" fill="none"/>`).join('')}`,
   sort:[37,70,41,91,58,112,77].map((h,i)=>`<rect x="${103+i*26}" y="${134-h}" width="19" height="${h}" rx="5" fill="url(#fill)"/>`).join(''),
   type:`${lines('M147 49L112 80L147 111M238 49L273 80L238 111',mid,13)}${lines('M207 35L176 125',bright,13)}${spark(287,37,.65)}${spark(97,108,.6)}`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 160" fill="none">
  <defs><linearGradient id="fill" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="${bright}"/><stop offset="1" stop-color="${mid}"/></linearGradient><linearGradient id="top"><stop stop-color="white"/><stop offset="1" stop-color="${bright}"/></linearGradient><pattern id="dot" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".85" fill="${mid}" opacity=".28"/></pattern></defs>
  <rect width="384" height="160" fill="${bg}"/><rect width="384" height="160" fill="url(#dot)"/>${shapes[id]}</svg>`
}
