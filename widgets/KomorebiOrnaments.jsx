export const command = '';
export const refreshFrequency = false;
export const className = 'inset:0; pointer-events:none;';
export const initialState = { visible: [] };

// Separate pieces so a widget entering one gap only hides that part of the lane.
const lanes = [
  { id:'shrineExit', x:796, y:46, w:64, h:17, route:[[0,9],[57,9],[57,17]] },
  { id:'shrineLane', x:847, y:52, w:14, h:272, route:[[6,0],[6,272]] },
  { id:'libraryTurn', x:847, y:314, w:27, h:14, route:[[6,0],[6,7],[22,7],[22,14]] },
  { id:'townLane', x:866, y:321, w:6, h:292, route:[[3,0],[3,292]], narrow:true },
  { id:'blossomTurn', x:866, y:357, w:29, h:27, route:[[3,0],[3,8],[16,8],[16,22],[29,22]], narrow:true },
  { id:'stationLane', x:866, y:602, w:68, h:16, route:[[3,0],[3,7],[68,7]], crossing:true },
  { id:'pondLanding', x:892, y:606, w:24, h:20, route:[[12,0],[12,20]] },
  { id:'stationEntrance', x:1297, y:598, w:24, h:24, route:[[12,0],[12,24]] }
];
const scenes = [
  ...lanes,
  { id:'shrine', x:552, y:4, w:290, h:57 },
  { id:'path', x:873, y:310, w:274, h:72 },
  { id:'pond', x:841, y:616, w:125, h:294 },
  { id:'bench', x:612, y:846, w:210, h:69 },
  { id:'pots', x:34, y:640, w:213, h:22 },
  { id:'sparrows', x:580, y:312, w:245, h:18 },
  { id:'teaCart', x:601, y:550, w:248, h:35 },
  { id:'stationCrossing', x:934, y:602, w:486, h:28 },
  { id:'trumpetVine', x:263, y:349, w:30, h:105 },
  { id:'calendarLaneway', x:1152, y:48, w:16, h:314 },
  { id:'calendarVeranda', x:1182, y:362, w:270, h:20 },
  { id:'neonAlley', x:1147, y:405, w:29, h:186 },
  { id:'bamboo', x:1430, y:645, w:34, h:236 },
  { id:'puddles', x:17, y:901, w:266, h:17 },
  { id:'gardenWalk', x:12, y:454, w:235, h:8 },
  { id:'boardwalk', x:992, y:910, w:413, h:9 },
  { id:'gardenBreeze', x:580, y:590, w:22, h:324 },
  { id:'marketBreeze', x:838, y:551, w:32, h:58 }
];

function visibleScenes(panels, width, height) {
  return scenes.filter(({ x,y,w,h }) => x+w<=width && y+h<=height &&
    panels.every(panel => x+w+4<=panel.x || x>=panel.x+panel.w+4 ||
      y+h+4<=panel.y || y>=panel.y+panel.h+4))
    .map(scene => scene.id);
}

export const init = dispatch => {
  let previous = '';
  let mounted = false;
  const check = () => {
    if (document.querySelector('.komorebi-ornaments')) mounted = true;
    else if (mounted) {
      clearInterval(watcher);
      return;
    }
    const panels = [...document.querySelectorAll('[data-layout-id]')].map(el => {
      const r=el.getBoundingClientRect();
      return {id:el.dataset.layoutId,x:r.left,y:r.top,w:r.width,h:r.height};
    }).filter(r=>r.w && r.h);
    const visible = visibleScenes(panels, window.innerWidth, window.innerHeight);
    const minute = Math.floor(Date.now()/60000);
    const signature = JSON.stringify([visible,panels,minute,window.innerWidth,window.innerHeight]);
    if (signature !== previous) {
      previous = signature;
      dispatch({ visible, panels, minute, width:window.innerWidth, height:window.innerHeight });
    }
  };
  // Positions are locked, so a one-second check is sufficient for layout changes.
  const watcher = setInterval(check, 1000);
  check();
};

export const updateState = (event, previous) => ({ ...previous, ...event });
const pick = (n, max) => ((Math.imul(n+19, 1597334677) >>> 8) ^ (Math.imul(n+83, 3812015801) >>> 12)) % max;

function Foliage({x,y,seed=0,pink=false}) {
  const shades = pink ? ['#9A5679','#C17B95','#E49FB0','#F6C5C5','#F8D7C6'] :
    ['#2F4A42','#4A6C55','#678866','#8DA77A','#B9BE8F'];
  return <g transform={'translate('+x+' '+y+')'}>
    <path fill="#544642" d="M-3 23h6v-8h-3V4h-3v9h-4v3h4z M0 12h5V7h2v6H3v5H0z"/>
    {[[-15,1,22,9],[-9,-9,18,11],[2,-4,16,9],[-6,5,24,9]].map(([a,b,w,h],i)=>
      <path key={i} fill={shades[i]} d={'M'+a+' '+(b+2)+'h3v-2h'+(w-7)+'v2h4v'+(h-5)+'h-3v3h-'+(w-5)+'v-2h-2z'}/>)}
    {Array.from({length:23},(_,i)=>{
      const a=pick(i+seed,29)-13,b=pick(i+seed+81,18)-8;
      if((a/16)**2+((b-2)/12)**2>1) return null;
      return <rect key={i} x={a} y={b} width={1+pick(i+seed+23,4)} height={1+pick(i+seed+37,2)} fill={shades[2+pick(i+12,3)]}/>;
    })}
  </g>;
}

function Stone({x,y,w=12,color='#AAA28D'}) {
  return <g transform={'translate('+x+' '+y+')'}>
    <path fill="#343C3E" d={'M0 3h2V1h'+(w-5)+'v2h3v4H0z'}/>
    <path fill={color} d={'M1 3h2V1h'+(w-6)+'v2h3v2H1z'}/>
    <path stroke="#D2BEA2" d={'M4 2.5h'+Math.max(2,w-8)} opacity=".52"/>
  </g>;
}

function Lantern({x,y}) {
  return <g transform={'translate('+x+' '+y+')'}>
    <path fill="#444D50" d="M-6 19H6v3H-6z M-2 9h4v11h-4z M-5 2H5v8H-5z M-7 2h14V0h-3v-2H1v-3h-2v3h-3v2h-3z"/>
    <path fill="#949889" d="M-6 1h12v1H-6z M-4 3h8v1h-8z M-1 11h2v7h-2z M-5 19h10v1h-10z"/>
    <path className="ko-glow" fill="#FFE0A0" d="M-3 5h6v4h-6z M-1 4h2v5h-2z"/>
  </g>;
}

function Petals({count,span,base}) {
  return Array.from({length:count},(_,i)=>
    <rect key={i} className="ko-petal" x={5+pick(i+80,span)} y={base+pick(i+78,16)}
      width={i%3===0?3:2} height="1.5" fill={i%2?'#F5C3B8':'#C8859A'}
      style={{animationDelay:-(i*1.29)+'s',animationDuration:5+i%4+'s'}}/>);
}

function ForestSpirit({x,y,delay=0}) {
  return <g transform={'translate('+x+' '+y+')'}>
    <g className="ko-spirit" style={{animationDelay:delay+'s'}}>
      <path fill="#CDD8B8" d="M-3-2h2v-2h4v2h2v5H3v2H1v2H-1V5h-2z"/>
      <path fill="#F6ECD2" d="M-3-2h2v-2h4v2h1v3h-7z"/>
      <path fill="#556866" d="M-2 0h1v2h-1z M2 0h1v2H2z M0 2h1v1H0z"/>
    </g>
  </g>;
}

function CandySprite({x,y,delay=0,candy='#FA89B6'}) {
  return <g transform={'translate('+x+' '+y+')'}>
    <g className="ko-spirit" style={{animationDelay:delay+'s'}}>
      <path fill="#2A293C" d="M-4 5h2V3h4v1h2v2h2v4H3v2h-5v-2h-3V6h1z"/>
      <path fill="#F4E8D4" d="M-2 6h2v2h-2z M1 6h2v2H1z"/>
      <path fill={candy} d="M4 0h1v-2h2v2h2v2H7v2H5V2H3V1h1z"/>
      <path stroke="#FFF2AC" d="M6 1h1"/>
    </g>
  </g>;
}

function NeonSign({x,y,label,tone='cyan',vertical=false}) {
  const palette = {cyan:['#79B9B8','#D4EEE2'], pink:['#CC829A','#F5D4D5'], violet:['#A398C9','#E2D8E9'], gold:['#D6AA70','#F7E0B4']};
  const [edge,face]=palette[tone];
  const width=vertical?16:label.length*8+10;
  const height=vertical?label.length*12+6:15;
  return <g transform={'translate('+x+' '+y+')'}>
    <path fill="#21263C" stroke={edge} strokeWidth="1" d={'M2 0H'+(width-2)+'v2h2v'+(height-4)+'h-2v2H2v-2H0V2h2z'}/>
    <path fill={edge} className="ko-neon-mark" d={'M3 2h'+(width-6)+'v1H3z M3 '+(height-3)+'h'+(width-6)+'v1H3z'}/>
    {[...label].map((glyph,i)=><text key={i} x={vertical?8:8+i*8} y={vertical?11+i*12:11}
      fill={face} textAnchor="middle" fontSize="8" fontFamily="Hiragino Sans, sans-serif">{glyph}</text>)}
  </g>;
}

const lightSpots = {
  shrine:[[110,36,35,19,'gold'],[180,36,33,18,'gold'],[72,32,23,21,'jade']],
  path:[[69,35,43,30,'gold'],[179,29,42,23,'violet'],[235,36,42,27,'pink']],
  pond:[[22,26,27,22,'gold'],[72,54,52,43,'cyan'],[91,164,33,44,'violet'],[36,242,36,32,'jade']],
  bench:[[146,43,38,24,'gold'],[181,45,24,22,'violet']],
  teaCart:[[117,19,79,17,'gold'],[222,17,23,16,'pink'],[115,32,78,14,'gold']],
  calendarVeranda:[[43,12,36,14,'gold'],[215,14,37,14,'pink']],
  stationCrossing:[[264,13,64,15,'pink']],
  neonAlley:[[15,27,15,31,'pink'],[14,93,15,33,'cyan'],[13,164,15,32,'violet']],
  bamboo:[[17,120,17,58,'jade']]
};

const lightColors={gold:'#E8B77C',pink:'#DB94A7',cyan:'#85C8C6',violet:'#AB9BCF',jade:'#A6C3A1'};

function TownLights({id,w,h}) {
  const spots=lightSpots[id];
  if (!spots) return null;
  return <svg className="ko-light-layer" viewBox={'0 0 '+w+' '+h}>
    {spots.map(([x,y,rx,ry,tone],i)=><ellipse key={i} cx={x} cy={y} rx={rx} ry={ry}
      fill={'url(#ko-light-'+tone+')'} className="ko-light-pool" style={{animationDelay:-(i*1.7)+'s'}}/>)}
  </svg>;
}

function NeonAlley() {
  return <svg viewBox="0 0 30 186">
    <path fill="#39404B" d="M13 1h3v181h-3z M8 18h15v2H8z M8 79h15v2H8z M8 145h15v2H8z"/>
    <NeonSign x={6} y={13} label="喫茶" tone="pink" vertical/>
    <NeonSign x={9} y={77} label="夜市" tone="cyan" vertical/>
    <NeonSign x={5} y={143} label="月光" tone="violet" vertical/>
    <g transform="translate(6 20) scale(.6)"><PaperLantern x={13} y={56} delay={-1}/></g>
    <g transform="translate(6 67) scale(.6)"><PaperLantern x={13} y={81} shade="#D4A875" delay={-3}/></g>
    <path className="ko-neon-mark" fill="#FDC18A" d="M8 52h13v2H8z M9 118h15v2H9z M7 182h13v2H7z"/>
  </svg>;
}

function Shrine() {
  return <svg viewBox="0 0 290 57">
    <path fill="#293D39" opacity=".8" d="M38 49h19v-5h21v-3h43v-3h72v4h19v4h22v3h18v5H38z"/>
    <Foliage x={88} y={26} seed={5}/><Foliage x={104} y={18} seed={52}/>
    <Foliage x={183} y={24} seed={14}/><Foliage x={201} y={28} seed={42}/>
    <path fill="#96584E" d="M121 25h5v22h-5z M164 25h5v22h-5z M117 31h56v4h-56z"/>
    <path fill="#C78E70" d="M121 26h2v19h-2z M164 26h2v19h-2z M119 31h52v1h-52z"/>
    <path fill="#293B43" d="M110 18h7v2h56v-2h7v4h-5v3h-60v-3h-5z"/>
    <path stroke="#8EAAA0" d="M115 22h60" opacity=".8"/>
    <path fill="#E6BD83" d="M141 24h8v6h-8z"/><path fill="#73504A" d="M144 25h2v4h-2z"/>
    <path stroke="#C4A477" strokeWidth="1.5" d="M126 36h6v2h26v-2h6" fill="none"/>
    <g className="ko-paper" fill="#F3E2BE"><path d="M134 38h4v2h-2v2h-2z M143 38h4v2h-2v2h-2z M152 38h4v2h-2v2h-2z"/></g>
    <Lantern x={110} y={31}/><Lantern x={180} y={31}/>
    <ForestSpirit x={69} y={39}/><ForestSpirit x={82} y={45} delay={-2}/>
    <ForestSpirit x={210} y={40} delay={-4}/>
    <g transform="translate(222 26)">
      <path fill="#773E43" d="M-6-4h3v-3h6v3h3v7H4v3h-8V3h-2z"/>
      <path fill="#E1D1AE" d="M-4-3h8v6H2v2h-4V3h-2z"/>
      <path fill="#884653" d="M-3-1h2v2h-2z M1-1h2v2H1z M0 2h1v2H0z"/>
    </g>
    <g className="ko-glider">
      <path fill="#DCE2CC" d="M49 13h4v-2h5V9h7v1h8v2h-8v2h-7v1h-9z"/>
      <path fill="#72939B" d="M55 13h10v1h-10z M62 9h3v2h-3z"/>
    </g>
    {[158,170,184,197,211,225,239].map((x,i)=><Stone key={x} x={x} y={48+i%2} w={10}/>)}
    <Stone x={135} y={45} w={18}/><Stone x={130} y={50} w={28}/><Stone x={73} y={46} w={14}/><Stone x={201} y={44} w={15}/>
    <g transform="translate(154 46)">
      <ellipse rx="5" ry="1" fill="#253631" opacity=".55"/>
      <g className="ko-shrine-bird">
        <path fill="#57443F" d="M-5-4h3v-2h4v-2h4v3h2v1H5v3h-7v-1h-3z"/>
        <path fill="#D5A477" d="M0-4h5v2H0z M2-1h1v2H2z M6-5h2v1H6z"/>
        <path fill="#FFF1BE" d="M5-7h1v1H5z"/>
      </g>
    </g>
    <Petals count={8} span={140} base={29}/>
  </svg>;
}

function Pathway() {
  return <svg viewBox="0 0 274 72">
    <path fill="#303936" opacity=".88" d="M11 55h18v-5h29v-7h28v-5h49v-4h51v4h43v6h25v8h12v9h-52v-5h-44v2h-41v5H71v6H19v-4h-8z"/>
    <Foliage x={44} y={34} pink seed={13}/><Foliage x={223} y={24} pink seed={30}/><Foliage x={245} y={34} pink seed={52}/>
    {Array.from({length:15},(_,i)=><Stone key={i} x={18+i*16} y={57-Math.round(Math.sin(i/14*Math.PI)*19)+(i%2)*2}
      w={15+pick(i,5)} color={['#C0B29A','#A89C85','#D4BE9D'][i%3]}/>)}
    <Lantern x={69} y={29}/><Lantern x={180} y={22}/>
    <CandySprite x={114} y={39}/><CandySprite x={142} y={34} delay={-1.6} candy="#9CF1DE"/>
    <CandySprite x={196} y={43} delay={-3.2} candy="#F9DC86"/>
    <g transform="translate(88 41)">
      <path fill="#7D7461" d="M-5 1h2v-3h6v3h2v7h-10z"/>
      <path fill="#E5CAA5" d="M-2 1h1v2h-1z M1 1h1v2H1z"/>
      <path fill="#99B77E" d="M-5 0h4v-2h2v3h-6z"/>
      <path fill="#E8A6A6" d="M1-4h3v2H1z"/>
    </g>
    <Petals count={18} span={244} base={25}/>
  </svg>;
}

function Fish({route,color,seconds,delay,rest}) {
  const still = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  return <g transform={still ? rest : undefined}>
    {!still && <animateMotion dur={seconds+'s'} begin={delay+'s'} repeatCount="indefinite" rotate="auto" path={route}/>}
    <path fill="#91AAA1" opacity=".55" d="M-18-1h7v1h-7z M-15 3h6v1h-6z"/>
    <path className="ko-tail" fill={color} d="M-6-1h-3v-3h-4v3h2v2h-2v3h4V1h3z"/>
    <path fill="#E9DDB8" d="M-8-2h3v-2h8v1h4v2h2v3H6v2h-9V3h-5z"/>
    <path fill={color} d="M-6-2h4v-1h3v3h-2v3h-3V1h-2z M4-3h3v2h1v2H6v1H4z"/>
    <path fill="#363C3C" d="M6-1h1v1H6z M6 2h1v1H6z"/>
  </g>;
}

function Pond() {
  const outline='M38 5h47v6h15v9h10v16h8v32h-4v23h-7v24h-4v16h10v20h7v52h-5v38h-11v20H91v13H74v9H45v-7H29v-11H16v-21H8v-19H4v-49h5v-23h8v-24h8v-20h-8V91H9V73H5V40h6V24h9V13h18z';
  return <svg viewBox="0 0 125 294">
    <defs><clipPath id="ko-water"><path d={outline}/></clipPath></defs>
    <path fill="#283B3D" d={outline} transform="translate(0 3)"/>
    <path fill="none" stroke="#718270" strokeWidth="7" opacity=".36"
      style={{filter:'blur(1.6px)'}} d={outline}/>
    <path fill="#27515D" stroke="#69776A" strokeWidth="2" d={outline}/>
    <path fill="none" stroke="#B4A889" strokeWidth=".65" strokeDasharray="9 4 2 6"
      opacity=".7" d={outline}/>
    <g clipPath="url(#ko-water)">
      <path fill="#39717A" d="M0 46h23v-9h20v10h12v17h-9v30H29v17H0z M125 130h-23v17H91v27H75v24h13v20h17v-13h20z M0 217h26v-14h15v12h12v30H39v20H0z"/>
      {Array.from({length:77},(_,i)=>{
        const x=pick(i+110,120), y=pick(i+219,290), w=3+pick(i+85,19);
        return <path key={i} className={i%4===0?'ko-ripple':undefined} style={{animationDelay:-(i%19)/2+'s'}}
          fill={['#5A8E91','#70A5A3','#538696','#8EB0A0'][i%4]} opacity=".48" d={'M'+x+' '+y+'h'+w+'v1h-'+w+'z'}/>;
      })}
      <ellipse cx="24" cy="40" rx="29" ry="25" fill="url(#ko-light-gold)" opacity=".55"/>
      <ellipse cx="105" cy="172" rx="36" ry="68" fill="url(#ko-light-cyan)" opacity=".36"/>
      <path className="ko-ripple" fill="#DEBE91" d="M15 36h18v1H15z M18 40h22v1H18z M22 45h10v1H22z"/>
      <Fish rest="translate(47 189) rotate(82)" color="#CF7859" seconds={21} delay={-3} route="M30 59C15 92 50 130 48 171S21 225 47 248 95 211 83 171 71 130 88 91 88 35 65 38 35 45 30 59Z"/>
      <Fish rest="translate(76 81) rotate(97)" color="#D6A462" seconds={27} delay={-12} route="M76 74C92 108 50 125 55 163S105 202 78 235 30 239 28 205 62 166 46 135 21 94 34 68 63 52 76 74Z"/>
      {[[24,28],[37,18],[89,24],[101,55],[21,111],[93,144],[98,159],[24,213],[37,259],[68,265],[86,249]].map(([x,y],i)=>
        <g key={i} className="ko-pad" style={{animationDelay:-i*.72+'s'}} transform={'translate('+x+' '+y+')'}>
          <path fill="#274B4B" d="M-8-2h3v-3h8v2h4v2h-5v2h6v3H3v2h-8V4h-3z"/>
          <path fill={i%2?'#99AD83':'#749773'} d="M-7-3h3v-2h7v2h4v2H2v2h5v2H2v2h-6V3h-3z"/>
          <path fill="#A6AB7D" d="M-4-3h6v1h-6z"/>
          {i%4===0&&<path fill="#E8AFAD" d="M-2 0h1v-3h2v2h2v2H2v1h-4z"/>}
        </g>)}
    </g>
    {[[26,9,13],[65,4,15],[98,14,11],[8,31,11],[99,103,11],[10,136,12],[4,189,10],[108,211,13],[91,263,11],[36,274,12]].map(([x,y,w],i)=>
      <Stone key={i} x={x} y={y} w={w} color={i%2?'#8A8980':'#AAA18A'}/>)}
    <Lantern x={22} y={13}/>
    <g transform="translate(63 1)">
      <path fill="#584F46" d="M-10 1h20v22h-20z M-13 3h3v16h-3z M10 3h3v16h-3z"/>
      <path fill="#C4A581" d="M-9 1H9v3H-9z M-9 6H9v3H-9z M-9 11H9v3H-9z M-9 16H9v3H-9z"/>
      <path fill="#E0C398" d="M-9 1H8v1H-9z M-9 6H8v1H-9z M-9 11H8v1H-9z M-9 16H8v1H-9z"/>
      <path fill="#81705B" d="M-13 3h3v3h-3z M10 3h3v3h-3z M-13 16h3v3h-3z M10 16h3v3h-3z"/>
    </g>
    <g transform="translate(93 73)">
      <path className="ko-ripple" fill="#88D9DB" opacity=".6" d="M-14 8h27v1h-27z M-9 11h16v1h-16z"/>
      <g className="ko-bob">
        <path fill="#EDB584" d="M-8 0H8l-2 10H-6z"/>
        <path fill="#B86E60" d="M-7 4H7v2H-7z M-6 9H6v1H-6z"/>
        <path fill="#EC795F" d="M-5-4h2v-2h6v2h2v5H-5z"/>
        <path fill="#F7DDB2" d="M-3-2h6v3h-6z"/>
        <path fill="#55474C" d="M-2-1h1v1h-1z M1-1h1v1H1z"/>
      </g>
    </g>
    <g className="ko-ripple" fill="#84DCE2" opacity=".58"><path d="M28 62h25v1H28z M35 67h14v1H35z M77 146h30v1H77z M82 152h17v1H82z M19 237h24v1H19z"/></g>
    <path fill="#64816C" d="M104 239h2v12h-2z M110 234h2v13h-2z M114 239h2v8h-2z M12 227h2v14h-2z M17 231h2v13h-2z"/>
  </svg>;
}

function Bench() {
  return <svg viewBox="0 0 210 69">
    <path fill="#3A403D" opacity=".8" d="M26 57h20v-4h26v-2h74v3h22v4h21v6h-21v3H43v-3H26z"/>
    <Foliage x={57} y={30} pink seed={22}/><Foliage x={156} y={34} seed={21}/>
    <path fill="#424950" d="M81 30h3v29h-3z M131 30h3v29h-3z M86 48h3v13h-3z M126 48h3v13h-3z"/>
    <path fill="#9D7058" d="M83 32h49v4H83z M83 38h49v4H83z M79 46h57v5H79z"/>
    <path fill="#C69971" d="M83 32h49v1H83z M83 38h49v1H83z M79 46h57v2H79z"/>
    <g className="ko-nap">
      <path fill="#B78164" d="M94 41h3v-3h8v2h3v2h4v-2h2v5h-3v2H94z"/>
      <path fill="#ECD0A3" d="M95 40h3v-2h8v3h2v4H94v-3h1z M95 37h2v3h-2z M100 37h2v3h-2z"/>
      <path fill="#785448" d="M96 42h2v1h-2z M102 38h2v1h-2z M105 40h2v1h-2z"/>
    </g>
    <Lantern x={143} y={35}/>
    <path fill="#645249" d="M179 38h2v24h-2z M176 60h8v2h-8z"/>
    <path fill="#BD8968" d="M175 36h10v7h-10z"/>
    <path fill="#F1D7A5" d="M176 37h8v5h-8z M178 38h4v1h-4z"/>
    <g className="ko-sway">
      <path fill="#443647" d="M181 49h2v-2h3v-2h6v2h4v2h2v2h-17z M189 51h1v8h-2v-1h1z"/>
      <path fill="#80687E" d="M186 47h7v2h4v1h-15v-1h4z"/>
    </g>
    <path fill="#90AB75" d="M161 48h3v-3h5v-2h5v2h-3v3h-4v2h-6z"/>
    <path fill="#C1CC8C" d="M163 48h7v-2h-4v1h-3z"/>
    <path fill="#94654D" d="M173 52h6v6h-6z M173 51h6v1h-6z"/>
    <path fill="#DBBB86" d="M173 54h6v1h-6z"/>
    <Stone x={65} y={57} w={11}/><Stone x={149} y={56} w={13}/>
    <Petals count={10} span={151} base={33}/>
  </svg>;
}

function Pots() {
  return <svg viewBox="0 0 213 22">
    {[34,85,138,174].map((x,i)=><g key={x} transform={'translate('+x+' 0)'}>
      <path fill="#748D70" d="M-1 3h2v10h-2z M-5 6h4v2h-4z M1 5h5v3H1z M-4 1h4v3h-4z"/>
      <path fill={i%2?'#7E9890':'#B78267'} d="M-6 11H6v3H5v6H-5v-6h-1z"/>
      <path fill="#D7AB89" opacity=".7" d="M-5 11H5v1H-5z M-4 15h2v4h-2z"/>
    </g>)}
    <Stone x={57} y={14} w={9}/><Stone x={109} y={13} w={13}/><Stone x={151} y={15} w={11}/>
  </svg>;
}

function Fireflies({width,height,seed=0}) {
  return Array.from({length:8},(_,i)=>{
    const x=4+pick(i+seed,width-8), y=4+pick(i+seed+45,height-8);
    return <g key={i} transform={'translate('+x+' '+y+')'}>
      <g className="ko-firefly" style={{animationDelay:-(i*1.43)+'s'}}>
        <path fill="#EEC779" d="M-2-1h5v3h-5z" opacity=".22"/>
        <path fill="#FFE5AC" d="M0 0h2v1H0z"/>
      </g>
    </g>;
  });
}

function PaperLantern({x,y,shade='#B66E58',delay=0}) {
  return <g transform={'translate('+x+' '+y+')'}>
    <g className="ko-sway" style={{animationDelay:delay+'s'}}>
      <path fill="#52413C" d="M-1 0h2v9h-2z M-4 9h8v2h3v3h2v10H7v3H4v2h-8v-2h-3v-3h-2V14h2v-3h3z M-1 29h2v6h-2z"/>
      <path fill={shade} d="M-4 11h8v2h3v10H5v3H-5v-3h-2V13h3z"/>
      <path className="ko-glow" fill="#FFE4A8" d="M-2 12h4v13h-4z M-5 15h2v7h-2z M3 15h2v7H3z"/>
      <path fill="#744C45" opacity=".62" d="M-7 16H7v1H-7z M-7 21H7v1H-7z"/>
      <path fill="#9A6C4F" d="M-4 27h8v2h-8z M-1 32h2v3h-2z"/>
    </g>
  </g>;
}

function Sparrows() {
  return <svg viewBox="0 0 245 18">
    <path fill="#62716B" d="M27 12h34v1h24v1h74v-1h29v-1h27v2h-28v1h-28v1H86v-1H58v-1H27z"/>
    {[65,92,127,164].map((x,i)=><g key={x} transform={'translate('+x+' '+(i%2===0?4:5)+')'}>
      <g className="ko-bird" style={{animationDelay:-(i*2.4)+'s'}}>
        <path fill="#4C4144" d="M-3 7h3V4h3V1h5v1h2v3h3v1h-3v3H8v2H2V9h-5z"/>
        <path fill={i%2?'#C09472':'#A98971'} d="M0 6h4V3h5v3h1v2H8v2H2V8H0z"/>
        <path fill="#E8C49A" d="M5 6h4v2H7v2H5z"/>
        <path fill="#302D34" d="M7 3h1v1H7z M4 10h1v2H4z M7 10h1v2H7z"/>
      </g>
    </g>)}
  </svg>;
}

function TeaCart() {
  return <svg viewBox="0 0 248 35">
    <g>
      <path fill="#363D3D" opacity=".75" d="M7 27h36v-2h46v1h60v-1h52v2h36v3h-21v2H23v-2H7z"/>
      <path fill="#846454" d="M70 12h103v2H70z M73 11h3v15h-3z M167 11h3v15h-3z M77 17h88v10H77z M81 25h5v6h-5z M156 25h5v6h-5z"/>
      <path fill="#CE9E72" d="M73 16h96v3H73z M80 21h81v1H80z M80 25h81v1H80z"/>
      <path fill="#3C5856" d="M75 6h93v3h5v4H70V9h5z"/>
      <path fill="#81A094" d="M76 7h86v1H76z M71 11h101v1H71z"/>
      {[83,99,115,131,147].map((x,i)=><path key={x} fill={i%2?'#E8BC8E':'#BC806C'} d={'M'+x+' 12h12v3h-2v1h-8v-1h-2z'}/>)}
      <path fill="#C4956B" d="M36 18h17v2H36z M38 20h2v9h-2z M50 20h2v9h-2z"/>
      <path fill="#7A5B49" d="M38 15h15v4H38z M202 13h7v9h-7z"/>
      <path fill="#E8B977" d="M39 13h3v-1h3v4h-6z M46 12h5v1h2v3h-7z M201 11h8v2h2v5h-12v-5h2z"/>
      <path fill="#F5D19B" d="M40 13h2v1h-2z M47 13h2v1h-2z M203 12h4v1h-4z"/>
      <path fill="#95724F" d="M181 11h2v4h1v5h1v4h1v3h-2v-4h-1v-5h-1v-4h-1z"/>
      <path fill="#CA9864" d="M183 24h5v3h2v3h-7v-3h-1z"/>
      <path fill="#A6575B" d="M179 12h3v1h2v-1h2v3h-2v-1h-2v1h-3z"/>
      <path fill="#596C57" d="M195 20h20v3h-20z M198 23h14v7h-14z"/>
      <g transform="translate(61 19)">
        <path fill="#60474B" d="M-6 4H6v6H-6z"/>
        <g className="ko-flame">
          <path fill="#ED795D" d="M-5 4v-4h2v-3h2v-3h2v3h2v-2h1v4h2v5z"/>
          <path fill="#FFD27F" d="M-3 4V0h2v-2h2v2h2v4z"/>
          <path fill="#67534B" d="M-2 1h1v1h-1z M2 1h1v1H2z"/>
        </g>
      </g>
      <NeonSign x={215} y={10} label="パン" tone="pink"/>
      {[100,118,136].map((x,i)=><path key={x} className="ko-steam" style={{animationDelay:-i*1.2+'s'}} fill="#EBD6AA" d={'M'+x+' 17h2v-3h-1v-3h1v-2h-1v2h-1v4h1v1h-1z'}/>)}
    </g>
  </svg>;
}

function StationCrossing() {
  return <svg viewBox="0 0 486 29">
    <path fill="#5B5350" d="M7 20h472v1H7z M7 25h472v1H7z"/>
    {Array.from({length:38},(_,i)=><path key={i} fill="#A4896C" d={'M'+(10+i*12)+' 18h4v10h-4z'}/>)}
    <path fill="#D3BD94" d="M8 20h470v1H8z M8 24h470v1H8z"/>
    {[26,461].map((x,i)=><g key={x} transform={'translate('+x+' 2)'}>
      <path fill="#5B4E4A" d="M-2 5h4v16h-4z M-7 20H7v3H-7z"/>
      <path fill="#CEAC77" d="M-6 0h3l9 9H3z M3 0h3l-9 9h-3z"/>
      <rect className="ko-signal" x="-5" y="9" width="4" height="3" fill="#F4A779" style={{animationDelay:-i*.7+'s'}}/>
      <rect className="ko-signal" x="1" y="9" width="4" height="3" fill="#F4A779" style={{animationDelay:-i*.7-.9+'s'}}/>
    </g>)}
    <NeonSign x={248} y={1} label="夜汽車" tone="pink"/>
    <g transform="translate(297 9)">
      <g className="ko-crossing-walker">
        <ellipse cy="11" rx="4" ry="1" fill="#292336" opacity=".56"/>
        <path fill="#423D55" d="M-3-3h6v2h2v1H-4v-1h1z"/>
        <path fill="#F0BB92" d="M-2 0h4v3h-4z"/>
        <path fill="#527B80" d="M-3 3h6v5h-6z"/>
        <path fill="#DC9573" d="M1 4h4v4H1z"/>
        <path className="ko-walker-feet" fill="#312D43" d="M-2 8h1v3h-1z M1 8h1v2H1z"/>
      </g>
    </g>
    <g className="ko-trolley">
      <path fill="#644947" d="M8 11h4V8h29v2h6v2h3v10H8z"/>
      <path fill="#CD7059" d="M10 13h37v7H10z"/>
      <path fill="#EAD5A3" d="M13 14h6v3h-6z M22 14h6v3h-6z M31 14h6v3h-6z M40 14h4v3h-4z"/>
      <path fill="#3B4142" d="M14 21h6v3h-6z M39 21h6v3h-6z"/>
    </g>
  </svg>;
}

function TrumpetVine() {
  return <svg viewBox="0 0 30 105">
    <path fill="#89A480" d="M13 102h2V85h4V65h-5V52h4V37h-5V24h4V12h-2v10h-4v17h5v11h-4v17h5v16h-4z"/>
    {[9,20,36,53,64,79,94].map((y,i)=><g key={y} transform={'translate('+(i%2?15:12)+' '+y+') scale('+(i%2?1:-1)+' 1)'}>
      <path fill="#435A4E" d="M0 2h4V0h5v4H6v3H2v2H0z"/>
      <path fill="#869D78" d="M3 3h5V1h3v3H8v2H3z"/>
      {i%2===0&&<path className="ko-flower" fill="#EDA6A7" d="M7 2h3V0h5v2h2v3h-3v2h-4V5H7z" style={{animationDelay:-i*.9+'s'}}/>}
    </g>)}
    <Fireflies width={30} height={105} seed={18}/>
  </svg>;
}

function Bamboo() {
  return <svg viewBox="0 0 34 236">
    {[{x:8,y:19,h:205},{x:18,y:41,h:185},{x:26,y:75,h:150}].map(({x,y,h},i)=><g key={x} transform={'translate('+x+' '+y+')'}>
      <path fill="#39564D" d={'M0 0h4v'+h+'h-4z'}/>
      <path fill="#B1BC87" d={'M1 0h1v'+h+'H1z'}/>
      {Array.from({length:Math.floor(h/19)},(_,j)=><g key={j} transform={'translate(0 '+(13+j*19)+')'}>
        <path fill="#B3AD75" d="M-1 0h6v1h-6z"/>
        {j%2===i%2&&<g className="ko-leaf" style={{animationDelay:-(j+i)*1.1+'s'}}>
          <path fill="#7F9B72" d={i%2?'M1 2h-3V0h-3v-3h-5v2h3v4h5v2h3z':'M2 3h4V0h4v-3h5v2h-3v4H7v2H2z'}/>
          <path fill="#A4A97E" d={i%2?'M-9-3h4v1h-4z':'M11-3h4v1h-4z'}/>
        </g>}
      </g>)}
    </g>)}
    <Stone x={4} y={220} w={15}/><Stone x={16} y={226} w={14}/>
    <Fireflies width={34} height={225} seed={47}/>
  </svg>;
}

function Puddles() {
  return <svg viewBox="0 0 266 17">
    {[{x:19,w:49},{x:111,w:40},{x:191,w:54}].map(({x,w},i)=><g key={x} transform={'translate('+x+' '+(i%2*3)+')'}>
      <path fill="#365459" opacity=".7" d={'M2 7h8V4h'+(w-19)+'v2h6v2h3v2h-9v2h-'+(w-13)+'v-2H2z'}/>
      <path className="ko-ripple" fill="#8BA39F" style={{animationDelay:-i*1.4+'s'}} d="M10 8h15v1H10z M25 6h9v1h-9z"/>
      <path fill="#DEC298" opacity=".6" d="M17 4h2v1h-2z M37 9h2v1h-2z"/>
    </g>)}
  </svg>;
}

function Walkway({width,height,wooden=false}) {
  return <svg viewBox={'0 0 '+width+' '+height}>
    {Array.from({length:Math.floor((width-14)/(wooden?12:19))},(_,i)=>{
      const x=7+i*(wooden?12:19);
      if (!wooden && i%6===3) return <path key={i} fill="#648172" d={'M'+x+' 6h2V3h1v3h2V4h2v3h-7z'}/>;
      return <g key={i} transform={'translate('+x+' '+(i%2)+')'}>
        <path fill={wooden?'#624C45':'#64645C'} d={wooden?'M0 1h11v7H0z':'M0 4h3V2h10v2h3v3H0z'}/>
        <path fill={wooden?'#BC9272':'#BCAD90'} d={wooden?'M0 1h11v2H0z M2 5h6v1H2z':'M2 4h2V2h8v2h2v1H2z'}/>
      </g>;
    })}
  </svg>;
}
const GardenWalk = () => <Walkway width={235} height={8}/>;
const Boardwalk = () => <Walkway width={413} height={9} wooden/>;

function CalendarLaneway() {
  return <svg viewBox="0 0 16 314">
    <path fill="#594F48" d="M7 7h2v300H7z"/>
    <path fill="#A88C73" d="M7 7h1v300H7z"/>
    {[32,118,205,292].map((y,i)=><g key={y} transform={'translate(8 '+y+')'}>
      <g className="ko-sway" style={{animationDelay:-(i*1.3)+'s'}}>
        <path fill="#4B4555" d="M-4 1h8v2h2v8H4v2h-8v-2h-2V3h2z"/>
        <path fill={i%2?'#A86179':'#568A91'} d="M-4 3h8v7h-8z"/>
        <path className="ko-glow" fill={i%2?'#F9A3C5':'#A6EDDD'} d="M-3 4h6v5h-6z"/>
        <path fill="#E4BF97" d="M-4 2h8v1h-8z M-4 10h8v1h-8z"/>
      </g>
    </g>)}
    {[69,162,251].map((y,i)=><g key={y} transform={'translate(7 '+y+') scale('+(i%2?-1:1)+' 1)'}>
      <path fill="#719680" d="M0 0h3v2h4v3H3v2H0z M0 10h-3v2h-3v3h3v-2H0z"/>
      <path fill="#C5B28A" d="M4 2h2v1H4z"/>
    </g>)}
  </svg>;
}

function CalendarVeranda() {
  return <svg viewBox="0 0 270 20">
    <path fill="#5F5149" d="M13 5h244v3H13z M16 8h238v10H16z"/>
    <path fill="#A78B70" d="M16 8h238v2H16z M19 13h232v2H19z"/>
    {Array.from({length:19},(_,i)=><path key={i} fill={i%2?'#C7AB89':'#B99F80'}
      d={'M'+(20+i*12)+' 9h10v5h-10z'}/>)}
    {[36,126,222].map((x,i)=><g key={x} transform={'translate('+x+' 0)'}>
      <path fill="#48454A" d="M-4 3h2V1h4v2h2v9H2v2h-4v-2h-2z"/>
      <path className="ko-glow" fill={['#FFCA83','#8BE5DF','#F4A2C4'][i]} d="M-2 5h4v5h-4z"/>
      <path fill="#C6A98C" d="M-5 4h10v1H-5z M-3 12h6v1h-6z"/>
    </g>)}
    <path fill="#777B68" d="M15 11h4v2h4v5H9v-4h3v-2h3z M250 12h3v-2h5v3h3v5h-14v-4h3z"/>
    <path fill="#B7C6A0" d="M13 13h6v2h-6z M251 13h7v2h-7z"/>
    <path className="ko-ripple" fill="#EAB986" d="M31 16h11v1H31z M120 16h12v1h-12z M216 16h13v1h-13z"/>
  </svg>;
}

function StoneLane({w,h,route,narrow,crossing}) {
  const pavers = route.slice(1).flatMap(([endX,endY],segment)=>{
    const [startX,startY]=route[segment];
    const vertical=startX===endX;
    const length=Math.abs(vertical?endY-startY:endX-startX);
    const direction=Math.sign(vertical?endY-startY:endX-startX);
    const count=Math.max(1,Math.ceil(length/(narrow?9:13)));
    return Array.from({length:count},(_,index)=>{
      const distance=(index+.5)*length/count*direction;
      const stagger=pick(index+segment*41,3)-1;
      const x=vertical?startX+stagger*.65:startX+distance;
      const y=vertical?startY+distance:startY+stagger;
      const longSize=Math.max(3,Math.min(12,length/count-2+pick(index+segment,2)));
      const depth=narrow?3+pick(index+32,2):5+pick(index+32,3);
      const width=vertical?depth:longSize;
      const height=vertical?longSize:depth;
      const tone=['#D0B996','#B3A089','#AD9079','#C4AC8E'][pick(index+segment*37,4)];
      return {x,y,width,height,tone};
    });
  });
  return <svg viewBox={'0 0 '+w+' '+h}>
    {pavers.map(({x,y,width,height,tone},i)=>
      <g key={i} transform={'translate('+Math.round(x-width/2)+' '+Math.round(y-height/2)+')'}>
        <path fill="#504441" d={'M0 1h'+width+'v'+height+'H0z'}/>
        <path fill={tone} d={'M1 0h'+(width-2)+'v1h1v'+(height-2)+'H0V1h1z'}/>
        <path fill="#EAD4A9" opacity=".8" d={'M1 1h'+Math.max(1,width-3)+'v1H1z'}/>
      </g>)}
    {crossing && [37,110,231,356,450].map((x,i)=>
      <path key={x} fill={i%2?'#9CA07F':'#B1AB87'} d={'M'+x+' 12h2v-2h1v3h3v2h-6z'}/>)}
  </svg>;
}

// Counts stay low in the narrow lanes so each gust has room to read.
const atmosphere = {
  shrine: { petals:7, lights:4, moths:1 },
  shrineLane: { petals:6, lights:5 },
  path: { petals:9, lights:3, wind:3 },
  pond: { petals:7, lights:8, moths:3, wind:3 },
  bench: { petals:8, lights:5, moths:2 },
  pots: { petals:5, lights:3, wind:2 },
  sparrows: { petals:5, wind:2 },
  teaCart: { petals:5, lights:4 },
  stationCrossing: { petals:11, lights:5, wind:4 },
  trumpetVine: { petals:5, lights:4, moths:1 },
  calendarLaneway: { petals:7, lights:6 },
  calendarVeranda: { petals:6, lights:4, wind:2 },
  neonAlley: { petals:5, lights:6, moths:1 },
  bamboo: { petals:7, lights:6, wind:2 },
  puddles: { petals:5, lights:4, wind:1 },
  gardenWalk: { petals:8 },
  boardwalk: { petals:8, lights:5 },
  gardenBreeze: { petals:9, lights:8, moths:2 },
  marketBreeze: { petals:5, lights:4, moths:2 }
};

const petalColors = ['#FFB3C8','#EE8FAC','#FFD4DA','#DB7EA8','#FBD3C7'];
const emberColors = ['#FFE7A0','#FFC986','#B9FAE6','#FFD2E1'];

function AmbientMotion({id,w,h}) {
  const settings=atmosphere[id];
  if (!settings) return null;
  const seed=[...id].reduce((total,char)=>total+char.charCodeAt(0),0);
  const position=(i,salt,margin=3)=>{
    const x=margin+pick(seed+i*47+salt,Math.max(1,w-margin*2));
    const y=margin+pick(seed+i*83+salt+129,Math.max(1,h-margin*2));
    return 'translate('+x+' '+y+')';
  };
  const windX=Math.min(w*.40,75);
  const fallY=Math.min(h*.42,44);
  return <svg className="ko-ambient-layer" viewBox={'0 0 '+w+' '+h}>
    {Array.from({length:settings.petals||0},(_,i)=>{
      const life=5.8+pick(seed+i*17,65)/10;
      const tint=petalColors[pick(seed+i*11,petalColors.length)];
      const drift=Math.round(windX*(.4+pick(seed+i+71,65)/100));
      const fall=Math.round(fallY*(.6+pick(seed+i+29,36)/100));
      const size=.7+pick(seed+i*9+3,8)*.1;
      return <g key={'petal-'+i} transform={position(i,12,2)}>
        <g className="ko-air-petal" style={{'--ko-drift':drift+'px','--ko-fall':fall+'px',
          animationDuration:life+'s',animationDelay:-(life*(i+.32)/(settings.petals||1))+'s'}}>
          <g transform={'scale('+size+')'}>
            <path fill={tint} d="M-2 1h1V0h2v-1h2v2H2v1H0v1h-2z"/>
            <path fill="#FFF1DF" opacity=".6" d="M0 0h2v1H0z"/>
          </g>
        </g>
      </g>;
    })}
    {Array.from({length:settings.lights||0},(_,i)=>{
      const light=emberColors[pick(seed+i*31,emberColors.length)];
      return <g key={'light-'+i} transform={position(i,52,4)}>
        <g className="ko-air-light" style={{'--ko-hover':Math.min(13,w/4)+'px',
          animationDelay:-(i*1.31)+'s',animationDuration:(5+pick(seed+i*7,52)/10)+'s'}}>
          <path fill={light} opacity=".24" d="M-2-1h5v3h-5z M-1-2h3v5h-3z"/>
          <path fill={light} d="M0 0h2v1H0z"/>
        </g>
      </g>;
    })}
    {Array.from({length:settings.moths||0},(_,i)=>
      <g key={'moth-'+i} transform={position(i,97,6)}>
        <g className="ko-air-moth" style={{'--ko-hover':Math.min(w/3,24)+'px',animationDelay:-(i*4.1+seed%7)+'s'}}>
          <path className="ko-air-wing" fill={i%2?'#F6B9D9':'#F8E1AB'} d="M0 0h-2v-2h-3v2h2v2h3z M1 0h2v-2h3v2H4v2H1z"/>
          <path fill="#A07873" d="M0-1h1v4H0z"/>
        </g>
      </g>
    )}
    {Array.from({length:settings.wind||0},(_,i)=>
      <g key={'wind-'+i} transform={position(i,149,3)}>
        <path className="ko-air-wind" fill="#D7EFE0" style={{'--ko-drift':Math.min(w*.25,48)+'px',
          animationDelay:-(i*3.7+seed%5)+'s'}} d="M0 0h8v1H0z M10 0h5v1h-5z M4 3h5v1H4z"/>
      </g>
    )}
  </svg>;
}

const artwork = {
  shrine:Shrine, path:Pathway, pond:Pond, bench:Bench, pots:Pots,
  sparrows:Sparrows, teaCart:TeaCart, stationCrossing:StationCrossing,
  calendarLaneway:CalendarLaneway, calendarVeranda:CalendarVeranda, neonAlley:NeonAlley, trumpetVine:TrumpetVine, bamboo:Bamboo, puddles:Puddles, gardenWalk:GardenWalk, boardwalk:Boardwalk
};


function PanelDetails({panels}) {
  const selected = {
    study:'vine', cabinet:'roof', bookmarks:'lantern', notes:'vine',
    kanban:'lantern', weekly:'roof'
  };
  return <div aria-hidden="true" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
    {panels.filter(panel=>selected[panel.id]).map(panel=>{
      const kind=selected[panel.id];
      const x=kind==='roof'?panel.x+12:panel.x+panel.w-9;
      const y=kind==='roof'?panel.y-9:panel.y+panel.h-42;
      return <svg key={panel.id} viewBox={kind==='roof'?'0 0 100 12':'0 0 22 48'}
        style={{position:'absolute',left:x,top:y,width:kind==='roof'?Math.min(100,panel.w-24):22,
          height:kind==='roof'?12:48,overflow:'visible',filter:'drop-shadow(1px 2px 1px #111a1cb0)'}}
        shapeRendering="crispEdges">
        {kind==='roof' && <g>
          <path fill="#293a3a" d="M0 7h100v5H0z M5 4h90v3H5z M11 1h78v3H11z"/>
          <path fill="#769086" d="M6 5h88v1H6z M12 1h76v1H12z"/>
          <path fill="#b39d7c" d="M2 9h96v1H2z"/>
          {Array.from({length:12},(_,i)=><path key={i} fill="#55706a" d={'M'+(6+i*8)+' 6h2v3h-2z'}/>)}
        </g>}
        {kind==='vine' && <g className="ko-panel-vine">
          <path fill="none" stroke="#435c45" strokeWidth="2" d="M18 0v9H12v7H8v8h5v8H7v11H2"/>
          <path fill="#8daa76" d="M11 7H6V4h5z M13 14h5v-3h-5z M8 21H3v-3h5z M12 29h6v-3h-6z M7 38H2v-3h5z"/>
          <path fill="#e7a8b4" d="M5 4h3v2H5z M16 11h3v2h-3z M2 18h3v2H2z M16 26h3v2h-3z"/>
        </g>}
        {kind==='lantern' && <g>
          <path fill="#554a40" d="M10 0h2v12h-2z M6 11h10v2H6z M6 30h10v2H6z M10 32h2v3h-2z"/>
          <path fill="#96634d" d="M5 13h12v3h2v11h-2v3H5v-3H3V16h2z"/>
          <path fill="#e9bd7c" d="M6 15h10v13H6z"/>
          <path fill="#fff0bd" opacity=".8" d="M9 16h4v11H9z"/>
          <path fill="#a66c58" d="M6 19h10v1H6z M6 24h10v1H6z"/>
        </g>}
      </svg>;
    })}
  </div>;
}

function EnvironmentLighting({visible,panels,minute,width,height}) {
  if (!width || !height) return null;
  const now=new Date(minute*60000);
  const hour=now.getHours()+now.getMinutes()/60;
  const stops=[[0,.18],[5,.17],[7,.07],[10,.025],[16,.025],[18,.07],[20,.15],[22,.18],[24,.18]];
  const upper=stops.findIndex(([time])=>time>hour);
  const [a,av]=stops[upper-1], [b,bv]=stops[upper];
  const t=(hour-a)/(b-a), smooth=t*t*(3-2*t);
  const darkness=av+(bv-av)*smooth;
  const strength=Math.min(1,Math.max(.12,(darkness-.025)/.155));
  const lights=scenes.filter(scene=>visible.includes(scene.id)).flatMap(scene=>
    (lightSpots[scene.id]||[]).map(([x,y,rx,ry,tone])=>({
      x:scene.x+x,y:scene.y+y,rx:rx*2.2,ry:ry*2.2,tone
    }))
  );
  const clock=panels.find(panel=>panel.id==='clock');
  if (clock) {
    lights.push({x:clock.x+clock.w*.23,y:clock.y+clock.h*.80,rx:75,ry:45,tone:'gold'});
    lights.push({x:clock.x+clock.w*.78,y:clock.y+clock.h*.80,rx:75,ry:45,tone:'gold'});
  }
  return <svg aria-hidden="true" className="ko-environment-lighting" width={width} height={height}
    style={{position:'absolute',left:0,top:0,pointerEvents:'none',overflow:'hidden'}}>
    <defs>
      <radialGradient id="ko-reveal"><stop offset="0" stopColor="black" stopOpacity={strength}/>
        <stop offset=".27" stopColor="black" stopOpacity={strength*.82}/>
        <stop offset=".62" stopColor="black" stopOpacity={strength*.26}/>
        <stop offset="1" stopColor="black" stopOpacity="0"/></radialGradient>
      <mask id="ko-environment-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}
        style={{maskType:'luminance'}}>
        <rect width={width} height={height} fill="white"/>
        {lights.map((light,i)=><ellipse key={i} cx={light.x} cy={light.y} rx={light.rx} ry={light.ry} fill="url(#ko-reveal)"/>)}
        {panels.filter(panel=>panel.id!=='clock').map(panel=><rect key={panel.id}
          x={panel.x-2} y={panel.y-2} width={panel.w+4} height={panel.h+4} rx="12" fill="black"/>)}
      </mask>
    </defs>
    <rect width={width} height={height} fill="#101c35" opacity={darkness} mask="url(#ko-environment-mask)"/>
  </svg>;
}

export const render = ({ visible, panels=[], minute=0, width=0, height=0 }) => <div className="komorebi-ornaments" aria-hidden="true">
  <svg className="ko-filter-defs" width="0" height="0" aria-hidden="true">
    <defs>
      {Object.entries(lightColors).map(([tone,color])=><radialGradient key={tone} id={'ko-light-'+tone}>
        <stop offset="0%" stopColor={color} stopOpacity=".69"/>
        <stop offset="48%" stopColor={color} stopOpacity=".32"/>
        <stop offset="100%" stopColor={color} stopOpacity="0"/>
      </radialGradient>)}
      <filter id="komorebi-ornament-edge" x="-20%" y="-55%" width="140%" height="210%" colorInterpolationFilters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius=".65" result="rim"/>
        <feFlood floodColor="#D9C2A1" floodOpacity=".42" result="rimColor"/>
        <feComposite in="rimColor" in2="rim" operator="in" result="litEdge"/>
        <feDropShadow in="litEdge" dx="0" dy="1" stdDeviation="1.05" floodColor="#201C24" floodOpacity=".86" result="edgeShadow"/>
        <feMerge><feMergeNode in="edgeShadow"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
  </svg>
  <style>{`
    .komorebi-ornaments .ko-scene{position:absolute;pointer-events:none;filter:url(#komorebi-ornament-edge)}
    .komorebi-ornaments .ko-scene svg{display:block;width:100%;height:100%;shape-rendering:crispEdges;overflow:hidden}
    .komorebi-ornaments .ko-scene:not(.ko-lane){filter:none}
    .komorebi-ornaments .ko-art{position:relative;width:100%;height:100%;filter:url(#komorebi-ornament-edge)}
    .komorebi-ornaments .ko-lane .ko-art{filter:none}
    .komorebi-ornaments [data-ornament="pond"] .ko-art{filter:drop-shadow(0 3px 4px #142829a6)}
    .komorebi-ornaments .ko-shrine-bird{animation:ko-hop 13s steps(1,end) infinite}
    .komorebi-ornaments .ko-crossing-walker{animation:ko-crossing-walker 27s steps(1,end) infinite}
    .komorebi-ornaments .ko-walker-feet{animation:ko-walker-feet .45s steps(2,end) infinite}
    @keyframes ko-crossing-walker{
      0%,100%{transform:translate(0,0)}
      22%,72%{transform:translate(0,0);animation-timing-function:steps(10,end)}
      34%,60%{transform:translate(8px,8px);animation-timing-function:steps(10,end)}
    }
    @keyframes ko-walker-feet{50%{transform:scaleX(-1)}}
    .komorebi-ornaments .ko-scene .ko-light-layer{overflow:visible}
    .komorebi-ornaments .ko-scene .ko-light-layer{position:absolute;inset:0;shape-rendering:auto}
    .komorebi-ornaments .ko-scene .ko-ambient-layer{position:absolute;inset:0;pointer-events:none}
    .komorebi-ornaments .ko-air-petal{animation:ko-air-petal 8s linear infinite}
    .komorebi-ornaments .ko-air-light{animation:ko-air-light 7s ease-in-out infinite}
    .komorebi-ornaments .ko-air-moth{animation:ko-air-moth 11s ease-in-out infinite}
    .komorebi-ornaments .ko-air-wing{animation:ko-air-wing .22s steps(1,end) infinite}
    .komorebi-ornaments .ko-air-wind{animation:ko-air-wind 12s linear infinite}
    @keyframes ko-air-petal{
      0%{opacity:0;transform:translate(calc(var(--ko-drift) * -.5),calc(var(--ko-fall) * -.58)) rotate(-25deg)}
      16%,75%{opacity:.95}
      44%{transform:translate(1px,0) rotate(12deg)}
      100%{opacity:0;transform:translate(calc(var(--ko-drift) * .58),calc(var(--ko-fall) * .72)) rotate(62deg)}
    }
    @keyframes ko-air-light{
      0%,100%{opacity:.15;transform:translate(0,5px)}
      34%{opacity:.94;transform:translate(var(--ko-hover),-3px)}
      66%{opacity:.36;transform:translate(calc(var(--ko-hover) * -.45),-7px)}
    }
    @keyframes ko-air-moth{
      0%,100%{opacity:0;transform:translate(0,5px) rotate(-8deg)}
      18%{opacity:.9}
      38%{transform:translate(var(--ko-hover),-8px) rotate(18deg)}
      65%{opacity:.85;transform:translate(2px,-1px) rotate(-14deg)}
      87%{opacity:.2;transform:translate(calc(var(--ko-hover) * -.75),-11px)}
    }
    @keyframes ko-air-wing{50%{transform:scaleX(.42)}}
    @keyframes ko-air-wind{
      0%,51%,100%{opacity:0;transform:translateX(0)}
      62%{opacity:.55}
      82%{opacity:0;transform:translateX(var(--ko-drift))}
    }
    .komorebi-ornaments .ko-light-pool{opacity:.24;animation:ko-light-pulse 8s ease-in-out infinite alternate}
    .komorebi-ornaments .ko-neon-mark{animation:ko-light-pulse 6.5s ease-in-out infinite alternate}
    .komorebi-ornaments .ko-spirit{animation:ko-hop 5s steps(1,end) infinite}
    .komorebi-ornaments .ko-bob{animation:ko-bob 3.4s ease-in-out infinite}
    .komorebi-ornaments .ko-flame{animation:ko-flicker .85s steps(3) infinite alternate}
    .komorebi-ornaments .ko-glider{animation:ko-glider 13s ease-in-out infinite}
    @keyframes ko-light-pulse{0%,18%,100%{opacity:.18}50%{opacity:.25}69%{opacity:.15}}
    @keyframes ko-bob{50%{transform:translate(1px,2px)}}
    @keyframes ko-glider{0%,100%{transform:translate(0,0)}50%{transform:translate(17px,-3px)}}
    .komorebi-ornaments .ko-lane{filter:drop-shadow(0 1px 1px #211C21c0)}
    .komorebi-ornaments .ko-filter-defs{position:absolute;width:0;height:0;overflow:hidden}
    .komorebi-ornaments .ko-petal{animation:ko-fall 7s linear infinite}
    .komorebi-ornaments .ko-glow{animation:ko-flicker 3.4s ease-in-out infinite alternate}
    .komorebi-ornaments .ko-paper{animation:ko-flicker 2.6s steps(3) infinite alternate}
    .komorebi-ornaments .ko-ripple{animation:ko-ripple 5s ease-in-out infinite}
    .komorebi-ornaments .ko-pad{animation:ko-flicker 6s ease-in-out infinite alternate}
    .komorebi-ornaments .ko-tail{animation:ko-tail .9s ease-in-out infinite alternate;transform-origin:-6px 0}
    .komorebi-ornaments .ko-nap{animation:ko-breathe 4s ease-in-out infinite;transform-origin:99px 46px}
    @keyframes ko-fall{0%{transform:translate(-4px,-14px);opacity:0}20%{opacity:.9}70%{opacity:.7}100%{transform:translate(15px,19px);opacity:0}}
    @keyframes ko-flicker{0%,35%,100%{opacity:1}55%,75%{opacity:.58}}
    @keyframes ko-ripple{0%,100%{opacity:.15;transform:translateX(-2px)}50%{opacity:.72;transform:translateX(3px)}}
    @keyframes ko-tail{from{transform:rotate(-15deg)}to{transform:rotate(15deg)}}
    @keyframes ko-breathe{50%{transform:scaleY(1.12)}}
    .komorebi-ornaments .ko-firefly{animation:ko-firefly 7.5s ease-in-out infinite}
    .komorebi-ornaments .ko-sway{animation:ko-sway 4s ease-in-out infinite;transform-origin:0 0}
    .komorebi-ornaments .ko-bird{animation:ko-hop 11s steps(1,end) infinite}
    .komorebi-ornaments .ko-steam{animation:ko-steam 3.6s ease-out infinite}
    .komorebi-ornaments .ko-trolley{animation:ko-trolley 24s linear infinite}
    .komorebi-ornaments .ko-signal{animation:ko-signal 1.8s steps(1,end) infinite}
    .komorebi-ornaments .ko-flower,.komorebi-ornaments .ko-leaf{animation:ko-sway 4.7s ease-in-out infinite;transform-origin:0 3px}
    @keyframes ko-firefly{0%,100%{opacity:.12;transform:translate(-2px,2px)}45%{opacity:.9;transform:translate(3px,-2px)}75%{opacity:.35;transform:translate(1px,-5px)}}
    @keyframes ko-sway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
    @keyframes ko-hop{0%,71%,90%,100%{transform:translate(0,0)}74%,85%{transform:translate(2px,-3px)}77%,82%{transform:translate(4px,0)}}
    @keyframes ko-steam{0%{opacity:0;transform:translateY(1px)}28%{opacity:.92}100%{opacity:0;transform:translate(3px,-7px)}}
    @keyframes ko-trolley{0%{transform:translateX(-56px)}62%,100%{transform:translateX(486px)}}
    @keyframes ko-signal{0%,100%{opacity:1}50%{opacity:.28}}
    @media(prefers-reduced-motion:reduce){
      .komorebi-ornaments svg *{animation:none!important}
      .komorebi-ornaments .ko-scene .ko-ambient-layer{display:none}
    }
  `}</style>
  {scenes.filter(scene=>visible.includes(scene.id)).map(scene=>{
    const {id,x,y,w,h,route} = scene;
    const Art = route ? StoneLane : artwork[id];
    return <div key={id} className={'ko-scene'+(route?' ko-lane':'')} data-ornament={id}
      style={{left:x,top:y,width:w,height:h}}>
      <TownLights id={id} w={w} h={h}/>
      {Art && <div className="ko-art"><Art {...scene}/></div>}
      <AmbientMotion id={id} w={w} h={h}/>
    </div>;
  })}
  <EnvironmentLighting visible={visible} panels={panels} minute={minute} width={width} height={height}/>
  <PanelDetails panels={panels}/>
</div>;
