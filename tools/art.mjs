// Two-ink spot illustrations for the field notes. Every drawing uses the same
// pen widths, warm paper and engraved shadow, including in search and list view.
const watchTicks=Array.from({length:12},(_,i)=>
  `<path transform="rotate(${30*i} 192 89)" d="M192 54v${i%3?4:7}"/>`).join('')
const cube=(x,y)=>`<g transform="translate(${x} ${y})">
  <path fill="var(--paper)" d="M-29-15 0-30 29-15V17L0 33-29 17Z"/>
  <path fill="url(#hatch)" d="M0 1 29-15V17L0 33Z"/><path d="M-29-15 0 1v32M0 1l29-16"/>
</g>`
const page=`<path fill="var(--paper)" d="M-64 0 0-31 64 0 0 31Z"/>`
const ring=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--paper)"/>`
const link=`<path fill="var(--paper)" fill-rule="evenodd" d="M-43 0a23 23 0 0 1 23-23h40a23 23 0 0 1 0 46h-40A23 23 0 0 1-43 0Zm11 0a12 12 0 0 0 12 12h40a12 12 0 0 0 0-24h-40A12 12 0 0 0-32 0Z"/>`
const slots=Array.from({length:5},(_,i)=>
  `<rect x="${114+i*32}" y="66" width="28" height="31" rx="2" fill="${i===2?'var(--red)':'var(--paper)'}"/>`).join('')
const sheet=`<path fill="var(--paper)" d="M151 28h61l20 20v81h-81Z"/><path fill="url(#hatch)" d="M212 28v20h20Z"/>`

export const artwork={
  cubes:`
    <path class="fine" d="M69 117h238m-225 5h49m45 1h64m28 0h16M101 113l16-6m129 6 25-10"/>
    <path fill="url(#hatch)" stroke="none" d="m79 116 40-14 161-2 24 16Z"/>
    <path fill="var(--paper)" d="M83 106 120 38l33 68c-10 14-58 14-70 0Z"/>
    <path fill="url(#hatch)" stroke="none" d="m120 40 32 66q-7 8-26 10Z"/>
    <path class="fine" d="m91 102 22-38m-19 38 8-14"/>
    <g transform="translate(250 78) scale(1.15)">${cube(0,0)}</g>
    <circle fill="var(--red)" cx="182" cy="78" r="39"/>
    <path fill="url(#hatch)" stroke="none" d="M204 46a38 38 0 0 1-54 53c39 18 69-20 54-53Z"/>
    <path d="M153 70q4-16 21-21m-22 28v1" stroke="var(--paper)" stroke-width="3"/>`,
  flow:`
    <path class="fine" d="M109 70h37m-60 9h53m-13 8h17m-32 12h29m-8 11h18m-29 10h40M109 87h7M90 99h11"/>
    <g transform="rotate(12 192 89)">
      <path fill="var(--red)" d="M184 45V33h16v12m-21-12V23h26v10Zm42 21 9-13 10 8-10 13Z"/>
      <path class="fine" d="M185 26v4m5-4v4m5-4v4m5-4v4"/>
      ${ring(192,89,46)}
      <circle cx="192" cy="89" r="41" stroke-width="1.3"/>
      <path fill="var(--red)" stroke="none" d="M192 89V52a37 37 0 0 1 31 57Z"/>
      ${watchTicks}
      <path d="m184 98 27-33" stroke-width="3.8"/>
      ${ring(192,89,4)}
    </g>
    <path d="m251 67 16-6m-12 17 24-2m-26 13 11 3"/>`,
  six:`
    <g transform="rotate(-11 192 80)">
      <path fill="var(--ink)" d="M149 37q1-11 12-11h70v104h-71q-11 0-11-10Z"/>
      <path fill="var(--paper)" d="M149 121q0-9 11-9h69v15h-69q-11 0-11-6Z"/>
      <path class="fine" d="M157 117h67m-60 5h58"/>
      <path fill="var(--red)" d="M149 119V36q0-11 12-11h72v87h-72q-9 0-12 7Z"/>
      <path fill="url(#hatch)" d="M161 25v87q-8 0-12 7V36q0-11 12-11Z"/>
      <path d="M168 27v82" stroke="var(--paper)" class="fine"/>
      <path fill="var(--paper)" stroke="none" fill-rule="evenodd" d="M213 43c-23 3-33 17-33 32 0 12 7 20 18 20 10 0 18-7 18-17 0-12-12-19-25-13 3-10 9-15 23-18Zm-15 25c5 0 8 5 8 12 0 6-3 10-8 10-6 0-9-7-8-19 2-2 5-3 8-3Z"/>
      <path fill="var(--red)" d="M204 117v24l7-6 7 6v-24Z"/>
    </g>
    <path d="m246 43 16-8m-12 18 21 1m-25-21 6-10"/>`,
  boxes:`
    ${cube(158,93)}${cube(225,93)}
    <g transform="translate(192 51)">
      <path fill="var(--red)" d="M-29-15 0-30 29-15V17L0 33-29 17Z"/>
      <path fill="url(#hatch)" d="M0 1 29-15V17L0 33Z"/><path d="M-29-15 0 1v32M0 1l29-16"/>
    </g>
    <path class="fine" d="M151 42h-15m18-8-11-9m90 17h15m-19-8 11-9M114 127h152m-139 5h37m15 0h29"/>`,
  app:`
    <g transform="rotate(8 192 80)">
      <rect x="157" y="21" width="69" height="120" rx="13" fill="url(#hatch)"/>
      <rect x="161" y="18" width="69" height="120" rx="13" fill="var(--paper)"/>
      <path d="M185 26h19m-19 104h21" stroke-width="4"/>
      <rect x="170" y="39" width="51" height="36" rx="3" fill="var(--red)"/>
      <path d="m171 70 16-17 11 12 7-7 15 13" stroke="var(--paper)"/>
      <circle cx="208" cy="49" r="4" fill="var(--paper)" stroke="none"/>
      <path d="M171 88h42m-42 9h48m-48 9h27"/>
    </g>
    <path d="m134 47 14 7m-23 3 20 6m92 36 17 2m-19 7 15 6"/>`,
  graph:`
    <path d="M192 39 141 76l-32 42m32-42 32 42m19-79 51 37-32 42m32-42 32 42"/>
    <path class="fine" stroke-dasharray="4 6" d="M107 76h165m-192 42h224"/>
    <circle cx="192" cy="38" r="16" fill="var(--red)"/>
    ${ring(141,76,13)}${ring(243,76,13)}${[109,173,211,275].map(x=>ring(x,118,10)).join('')}
    <path d="m162 40-10-5m16-5-6-8m58 18 10-5m-16-5 6-8"/>`,
  layers:`
    <g transform="translate(192 105)">${page}<path fill="url(#hatch)" d="M-64 0 0-31 64 0 0 31Z"/></g>
    <g transform="translate(192 80)">${page}</g>
    <g transform="translate(192 55)"><path fill="var(--red)" d="M-64 0 0-31 64 0 0 31Z"/>
      <path stroke="var(--paper)" d="M-34 0 0-16 33 0 0 16Z"/></g>
    <path class="fine" stroke-dasharray="3 6" d="M119 45v77m146-77v77m-73-28v26"/>`,
  memory:`
    ${[0,90,180,270].map(angle=>`<path transform="rotate(${angle} 192 80)" d="M168 26v22m12-22v22m12-22v22m12-22v22m12-22v22" stroke-width="5"/>`).join('')}
    <rect x="151" y="39" width="82" height="82" rx="5" fill="url(#hatch)"/>
    <rect x="164" y="52" width="56" height="56" fill="var(--red)"/>
    <path stroke="var(--paper)" d="M173 75h38m-38 10h38M186 64v32m12-32v32"/>
    <path d="M122 59h-15m15 10H94m169 27h21m-21 11h11"/>`,
  check:`
    <g transform="rotate(-7 192 80)">
      <rect x="148" y="32" width="88" height="105" rx="6" fill="url(#hatch)"/>
      <rect x="156" y="39" width="72" height="90" fill="var(--paper)"/>
      <path fill="var(--red)" d="M172 49V30h11a9 9 0 1 1 18 0h11v19Z"/>
      <path d="M169 108h45m-45 9h28"/>
      <path d="m173 77 12 13 27-30" stroke="var(--red)" stroke-width="7"/>
    </g>`,
  links:`
    <g transform="rotate(-17 192 80)">
      <g transform="translate(158 80)">${link}</g>
      <g transform="translate(226 80)">${link}</g>
      <rect x="155" y="74" width="74" height="12" rx="6" fill="var(--red)"/>
      <path d="M192 50V31m-10 20-7-13m27 13 7-13m-17 72v19m-10-20-7 13m27-13 7 13"/>
    </g>`,
  sort:`
    <path d="M103 124h178m-159-40 73-46m-24-2 24 2-8 23"/>
    ${[25,42,58,76,97].map((h,i)=>`<rect x="${119+i*32}" y="${124-h}" width="20" height="${h}" fill="${i===4?'var(--red)':i%2?'url(#hatch)':'var(--paper)'}"/>`).join('')}
    <path class="fine" d="M125 130h28m10 0h4m25 0h55"/>`,
  type:`
    <rect x="125" y="40" width="137" height="90" rx="6" fill="url(#hatch)"/>
    <rect x="120" y="33" width="137" height="90" rx="6" fill="var(--paper)"/>
    <path fill="var(--red)" d="M120 54V39q0-6 6-6h125q6 0 6 6v15Z"/>
    <path d="M131 44h1m8 0h1m8 0h1" stroke="var(--paper)" stroke-width="4"/>
    <path d="m167 74-16 14 16 14m43-28 16 14-16 14" stroke-width="5"/>
    <path d="m196 68-15 40" stroke="var(--red)" stroke-width="5"/>`,
  search:`
    ${slots}
    <circle cx="192" cy="81" r="33" fill="var(--paper)"/>
    <circle cx="192" cy="81" r="26" fill="var(--red)"/>
    <path d="m216 104 31 28" stroke-width="12"/>
    <path d="M174 80q1-10 12-15" stroke="var(--paper)" stroke-width="3"/>
    <path d="m118 43 18 10m-8-13 8 13-16 1m133-11-18 10m8-13-8 13 16 1"/>`,
  array:`
    ${slots}
    <path d="M119 49H99v65h20m146-65h20v65h-20M192 26v27m-9-9 9 9 9-9"/>
    <path class="fine" d="M118 105h46m44 0h51m-34 5h23"/>`,
  text:`
    <g transform="rotate(-6 192 80)">
      ${sheet}
      <path fill="var(--red)" d="M163 59h52v11h-4l-3-6h-13v28l7 2v3h-26v-3l7-2V64h-13l-3 6h-4Z" stroke="none"/>
      <path class="fine" d="M164 106h51m-51 7h37"/>
    </g>`,
  matrix:`
    <path d="M141 28h-13v104h13m102 0h13V28h-13"/>
    ${[0,1,2].map(row=>[0,1,2].map(col=>
      `<rect x="${147+32*col}" y="${35+32*row}" width="26" height="26" rx="2" fill="${row===col?'var(--red)':row>col?'url(#hatch)':'var(--paper)'}"/>`
    ).join('')).join('')}`,
  swap:`
    <path fill="var(--paper)" d="M121 77q8-45 57-45h44V19l39 23-39 23V51h-44q-34 0-42 26Z"/>
    <path fill="url(#hatch)" stroke="none" d="M123 75q7-29 42-34-21 8-31 34Z"/>
    <path transform="rotate(180 192 80)" fill="var(--red)" d="M121 77q8-45 57-45h44V19l39 23-39 23V51h-44q-34 0-42 26Z"/>
    <path class="fine" d="M108 47h18m-24 7h19m141 52h21m-28 7h17M168 39h12m5 0h19M157 117h25"/>`,
  sum:`
    <rect x="127" y="30" width="130" height="99" rx="5" fill="url(#hatch)"/>
    <path fill="var(--paper)" d="M135 38h114v82H135Z"/>
    ${[54,79,104].map((y,i)=>`<path d="M135 ${y}h114"/>`+
      [0,1,2,3,4].map(k=>`<rect x="${139+k*16+(k>=3-i?31:0)}" y="${y-10}" width="12" height="20" rx="6" fill="${k>=3-i?'var(--red)':'var(--paper)'}"/>`).join('')
    ).join('')}
    <path class="fine" d="M112 129h163m-136 6h20m15 0h37"/>`,
  peak:`
    <circle cx="225" cy="64" r="35" fill="var(--red)" stroke="none"/>
    <path d="M94 118h195M115 65h27m-8-7h19m90-9h21m6 0h7m-149 76h66m16 0h15" class="fine"/>
    <path d="m150 118 73-57 52 57Z" fill="var(--paper)"/>
    <path d="m223 61 52 57h-21l-11-27-4 5Z" fill="url(#hatch)"/>
    <path d="m110 118 70-84 67 84Z" fill="var(--paper)"/>
    <path d="m180 34 67 84h-42l-19-46-9 12 9-26Z" fill="url(#hatch)"/>
    <path d="m147 74 19-11-13 29 24-27m-45 45 10-13m12 9 12-15" class="fine"/>`,
  math:`
    <path d="M129 103a75 75 0 0 1 131 6" stroke="var(--red)" stroke-dasharray="4 5"/>
    <path fill="url(#hatch)" d="m146 133 39-91 11 6Zm92 0-39-91-11 6Z"/>
    <path d="M192 42V21m-30 68h60m-30-7v14" stroke-width="5"/>
    <circle cx="192" cy="44" r="15" fill="var(--red)"/>
    ${ring(192,44,5)}
    <path class="fine" d="M122 134h135m-92 5h54"/>`
}

export function cover(id) {
  if(!Object.hasOwn(artwork,id)) throw Error('Unknown illustration: '+id)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 160" fill="none">
    <style>
      svg{--paper:#f8f5f0;--ink:#262528;--red:#cf3830}
      @media(prefers-color-scheme:dark){svg{--paper:#292728;--ink:#f4ede3;--red:#f66b5d}}
      .fine{stroke-width:1.3}
    </style>
    <defs><pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse">
      <rect width="5" height="5" fill="var(--paper)"/>
      <path d="M-1 1 1-1M-1 6 6-1M4 6 6 4" stroke="var(--ink)" stroke-width="1.2"/>
    </pattern></defs>
    <g stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${artwork[id]}</g>
  </svg>\n`
}
