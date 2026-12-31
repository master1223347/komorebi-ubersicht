import { beginDrag, restorePosition, widgetDraggingEnabled } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';
import { dateKey, addDays, occurrences, validDate } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/calendar.cjs';

export const className = `top:0; left:0; width:100vw; height:100vh; pointer-events:none;`;
export const command = '';
export const refreshFrequency = false;
const storage = 'komorebi.calendar.v1';
const palette = ['#80977d', '#b77d60', '#819eac', '#ab985e', '#927fa4'];
const defaults = {
  categories: [
    { id: 'academic', name: 'Academic', color: palette[0] },
    { id: 'projects', name: 'Projects', color: palette[1] },
    { id: 'personal', name: 'Personal', color: palette[2] }
  ], events: []
};
const today = dateKey(new Date());
export const initialState = {
  data: defaults, selected: today, month: today.slice(0, 7), filter: 'all',
  position: { x: 1100, y: 40 }, form: null, dragging: false, error: '', menu: null
};
function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(storage));
    return saved && Array.isArray(saved.events) && Array.isArray(saved.categories) ? saved : defaults;
  } catch { return defaults; }
}
export const init = dispatch => {
  dispatch({ type: 'PATCH', patch: { data: read(), position: restorePosition('calendar') } });
  let signature = JSON.stringify(read());
  function refresh() {
    const data = read(), next = JSON.stringify(data);
    if (next !== signature) {
      signature = next;
      dispatch({ type: 'PATCH', patch: { data } });
    }
  }
  window.addEventListener('storage', refresh);
  setInterval(refresh, 5000);
};
export const updateState = (event, previous) =>
  event.type === 'PATCH' ? { ...previous, ...event.patch } : previous;
function id() { return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2); }
function monthStart(month) { return new Date(month + '-01T12:00:00'); }
function shiftMonth(month, amount) {
  const date = monthStart(month);
  date.setMonth(date.getMonth() + amount);
  return dateKey(date).slice(0, 7);
}
function monthCells(month) {
  const first = monthStart(month);
  const offset = first.getDay();
  const start = addDays(month + '-01', -offset);
  return Array.from({ length: 42 }, (_, index) => addDays(start, index));
}
function displayDate(key, options) {
  return new Date(key + 'T12:00:00').toLocaleDateString('en-US', options);
}

const scenes = [
  ['Snow shrine','#C5D5DB','A vermilion gate at a snowy mountain shrine'],
  ['Plum courtyard','#E5CBD0','Plum flowers over a courtyard wall'],
  ['First green','#C8D9C5','A local train crossing newly green hills'],
  ['Sakura canal','#EBCFD7','Cherry blossoms above an arched canal bridge'],
  ['Carp in the wind','#BDDADF','Carp streamers flying above a riverside meadow'],
  ['Hydrangea rain','#A9BEC9','Hydrangeas, wet paving, and a paper umbrella'],
  ['Star festival','#303E65','A lantern-lit bridge beneath the Milky Way'],
  ['Fireworks harbor','#343854','Summer fireworks reflected in the harbor'],
  ['Golden rice fields','#E8CB91','Rice terraces and a small harvest hut'],
  ['Maple temple','#E3AF88','Crimson maples framing a temple staircase'],
  ['Ginkgo avenue','#CED1AE','A golden avenue with a stone lantern'],
  ['Snow village','#627A92','Warm windows in a snowy village at blue hour']
];

function Mountain({x=0,y=0,color='#91AAB1',snow='#ECF0E9'}) {
  return <g transform={'translate('+x+' '+y+')'}><path fill={color} d="M0 56h9V49h8v-7h8v-7h8v-8h8v-7h8v-8h8V5h9v7h8v7h8v7h8v7h8v7h9v8h9v8z"/><path fill={snow} d="M42 20h7v-8h8V5h9v7h8v7h8v7h-9v-4h-8v-4h-9v8h-8v4h-9z"/></g>;
}

function House({x,y,wall='#C59675',roof='#564F53',win='#F5CA80',snow=false}) {
  return <g transform={'translate('+x+' '+y+')'}><path fill="#3D4850" d="M3 19h41v21H3z"/><path fill={wall} d="M7 18h33v20H7z"/><path fill={roof} d="M0 19h47v-4h-4v-4h-5V7h-5V3H14v4H9v4H5v4H0z"/>{snow&&<path fill="#ECF0EE" d="M14 3h19v4h5v4h5v4h-8v-3H12v3H5v-4h4V7h5z"/>}<path fill={win} d="M11 23h8v8h-8z M28 23h8v8h-8z"/><path fill="#6E5651" d="M14 23h1v8h-1z M31 23h1v8h-1z M21 27h5v11h-5z"/></g>;
}

function Blossom({x,y,color,light}) {
  return <g transform={'translate('+x+' '+y+')'}><path fill={color} d="M4 0h6v3h4v6h-3v4H4V10H0V5h4z"/><path fill={light} d="M4 3h5v3h3v2H8v3H5V7H2V5h2z"/><rect x="6" y="6" width="2" height="2" fill="#D6A258"/></g>;
}

function Tree({x,y,color,light}) {
  return <g transform={'translate('+x+' '+y+')'}><path fill="#70544C" d="M18 49V24h5v25z M6 27h7v5h8v4h-7v-4H6z M22 30h7v-4h9v4h-8v4h-8z"/><path fill={color} d="M3 13h5V7h8V2h13v4h9v5h6v11h-5v7H26v4H11v-4H3v-6H0v-6h3z"/><path fill={light} d="M8 12h7V7h11v5h8v5H20v5H8z M28 20h11v5H28z M4 22h7v4H4z"/></g>;
}

function Starfield({count=31}) {
  return <g fill="#F0D9A4">{Array.from({length:count},(_,i)=><rect key={i} x={(i*43+7)%257} y={(i*19+3)%49} width={i%7===0?2:1} height={i%7===0?2:1} opacity={i%3===0?.55:.9}/>)}</g>;
}

function Scene({month}) {
  const [name,sky,description] = scenes[month];
  return <svg className="calendar-art" viewBox="0 0 264 84" shapeRendering="crispEdges" role="img" aria-label={description}>
    <rect width="264" height="84" fill={sky}/>
    {month===0&&<g>
      <Mountain x={95} y={-5}/><Mountain x={-23} y={16} color="#A7B8BD"/>
      <path fill="#E9F0ED" d="M0 60h56v-4h59v5h64v-5h85v28H0z"/><path fill="#ADBBC2" d="M110 84l25-26h18l28 26z"/>
      <path fill="#456367" d="M26 71V32h3v39z M18 48h19v-7h-4v-6h-4v-7h-3v7h-4v6h-4z M13 59h29v-7H13z M18 48h19v5H18z M224 73V37h3v36z M216 49h19v-5h-4v-5h-4v-7h-3v7h-4v5h-4z M211 62h29v-7h-29z M216 49h19v6h-19z"/>
      <path fill="#8B443F" d="M115 37h6v34h-6z M167 37h6v34h-6z M108 43h73v5h-73z"/><path fill="#B75C4B" d="M104 28h7v4h66v-4h7v7h-7v3h-66v-3h-7z M116 48h4v20h-4z M168 48h4v20h-4z"/><path fill="#F5F4E8" d="M111 30h66v3h-66z M108 42h73v2h-73z M17 49h20v2H17z M216 50h19v2h-19z"/>
      <g className="drift" fill="#FBFAEF">{[3,31,57,85,120,157,195,216,248].map((x,i)=><rect key={x} x={x} y={9+i*7%42} width="2" height="2"/>)}</g>
    </g>}
    {month===1&&<g>
      <path fill="#B19E8E" d="M0 51h264v33H0z"/><path fill="#EAD4B8" d="M0 54h264v19H0z"/><path fill="#857A76" d="M0 46h264v6H0z M0 53h264v2H0z"/><path stroke="#C2AA95" strokeDasharray="23 4" d="M0 63h264 M12 69h252"/>
      <path fill="#7E5559" d="M0 13h28v4h27v6h28v4h29v4h34v4h30v4h-37v-3h-31v-4H80v-4H52v-5H27v-5H0z M54 26h6v9h18v4h16v3H74v-4H57v-5h-3z M104 30h12v-9h22v-5h17v4h-15v5h-20v8h-16z"/>
      {[[20,8],[38,15],[60,12],[72,29],[91,21],[112,27],[129,14],[149,10],[161,31],[190,35],[44,31]].map(([x,y])=><Blossom key={x} x={x} y={y} color="#A95571" light="#F3B4BD"/>)}
      <path fill="#7D6967" d="M197 78h36v4h-36z M208 63h13v16h-13z M202 60h25v5h-25z M205 53h19v7h-19z M202 51h25v3h-25z"/><rect x="211" y="54" width="7" height="5" fill="#E6B77B"/>
    </g>}
    {month===2&&<g>
      <Mountain x={108} y={-5} color="#9FB5A2" snow="#DFE5CB"/>
      <path fill="#8FAA7B" d="M0 54h28v-6h29v-5h31v5h27v7h42v-4h46v5h61v28H0z"/><path fill="#A9B982" d="M0 68h110v-5h87v4h67v17H0z"/>
      <path fill="#826E61" d="M0 68h264v3H0z M0 75h264v2H0z"/><path stroke="#72665A" strokeDasharray="4 8" d="M0 73h264"/>
      <g className="train"><path fill="#EEE4BF" d="M27 48h139v4h6v13h-4v4H27z"/><path fill="#708F6B" d="M27 60h145v6H27z"/><path fill="#B98F65" d="M28 47h136v3H28z"/><path fill="#6E9093" d="M33 52h12v7H33z M52 52h12v7H52z M71 52h12v7H71z M91 52h12v7H91z M110 52h12v7h-12z M130 52h12v7h-12z M150 52h13v7h-13z"/><path fill="#514F4A" d="M39 67h9v4h-9z M70 67h9v4h-9z M118 67h9v4h-9z M150 67h9v4h-9z"/></g>
      <path fill="#E5D590" d="M11 79h3v2h-3z M88 77h3v2h-3z M214 79h4v2h-4z M247 76h3v2h-3z"/>
    </g>}
    {month===3&&<g>
      <path fill="#A3BEC1" d="M0 52h264v32H0z"/><path fill="#C9DAD7" d="M4 65h45v2H4z M155 73h72v2h-72z M89 79h47v2H89z"/><path fill="#A6A88B" d="M0 47h264v6H0z"/>
      <path fill="#8F625A" d="M53 63v-6h10v-7h12v-6h15v-5h22v-4h37v4h22v5h15v6h12v7h10v6h-12v-6h-13v-6h-16v-5h-19v-3h-36v3H93v5H77v6H65v6z"/><path fill="#C78E82" d="M53 54h11v-7h12v-6h15v-5h20v-4h39v4h22v5h15v6h12v7h9v3h-11v-7h-12v-6h-15v-5h-21v-4h-37v4H92v5H77v6H65v7H53z"/>
      <Tree x={5} y={6} color="#C17E96" light="#E8B0BC"/><Tree x={213} y={-1} color="#CB849B" light="#F2BDCA"/>
      <g className="drift" fill="#F6DCE1">{[38,57,84,117,145,164,192,227].map((x,i)=><rect key={x} x={x} y={16+i*9%52} width="3" height="2"/>)}</g>
    </g>}
    {month===4&&<g>
      <path fill="#E6ECE1" d="M15 13h14V9h24v4h14v4H15z M179 18h12v-5h18v5h25v4h-55z"/><path fill="#8DB2AA" d="M0 51h27v-6h34v-6h32v5h26v6h32v-5h30v-7h35v6h28v7h20v33H0z"/>
      <path fill="#94A973" d="M0 59h264v25H0z"/><path fill="#A9CBC4" d="M0 68h62v-3h50v3h38v4h114v12H0z"/><path fill="#D8E3C9" d="M13 74h54v2H13z M157 77h63v2h-63z"/>
      <path fill="#82644F" d="M62 65V12h3v53z M213 66V25h3v41z"/><path fill="#F1E8D0" d="M65 13h24v2h25v2h26v2h25v2h25v2h23v2h-24v-2h-25v-2h-26v-2h-25v-2H88v-2H65z"/>
      <g className="streamers">{[[80,17,'#4C7584'],[125,21,'#BD645B'],[166,25,'#D7A251']].map(([x,y,c])=><g key={x} transform={'translate('+x+' '+y+')'}><path fill={c} d="M0 0h31v3h7v-3h7v4h-6v4h6v4h-7V9h-7v3H0z"/><path fill="#EDE6CB" d="M3 2h7v7H3z M16 2h4v2h-4z M22 5h4v2h-4z M29 3h4v2h-4z"/><rect x="5" y="4" width="3" height="3" fill="#3B4E54"/></g>)}</g>
    </g>}
    {month===5&&<g>
      <path fill="#778E9B" d="M0 29h44v-5h31v3h49v-3h52v4h88v56H0z"/><path fill="#9EAAA7" d="M0 63h264v21H0z"/>
      <path stroke="#C3CDC6" d="M0 70h264 M0 77h264 M36 63l-8 21 M105 63l-3 21 M167 63l8 21 M231 63l13 21"/>
      <path fill="#52776D" d="M0 58h16v-9h23v5h18v14h13v16H0z M264 47h-18v7h-22v7h-18v23h58z"/>
      {[[5,53],[18,46],[32,53],[47,62],[7,68],[216,62],[231,50],[245,54],[240,69]].map(([x,y],i)=><Blossom key={x+':'+y} x={x} y={y} color={i%2?'#717FA9':'#947EAA'} light={i%2?'#A9B9D5':'#C9B0D2'}/>)}
      <path fill="#995D67" d="M98 40h8v-6h10v-4h12v-4h12v4h12v4h9v6h9v5h-72z"/><path fill="#CB8D93" d="M106 40h13v-6h10v-4h9v15h-32z M141 34h9v6h11v5h-20z"/><path fill="#5C5055" d="M133 45h3v24h-3z M136 69h5v3h-5z"/>
      <g className="rain" stroke="#D7E1E2" opacity=".65">{Array.from({length:29},(_,i)=><path key={i} d={'M'+((i*37)%264)+' '+((i*17)%69)+'l-3 6'}/>)}</g>
    </g>}
    {month===6&&<g>
      <path fill="#43547C" d="M0 27h48v-3h41v-4h36v-4h44v-4h45V8h50v11h-50v5h-45v4h-44v4H89v4H48v3H0z"/><Starfield/>
      <path fill="#222F4B" d="M0 53h34v-5h28v6h56v5h49v-8h41v-6h23v8h33v31H0z"/><path fill="#3B536E" d="M0 65h264v19H0z"/><path fill="#66788E" d="M33 73h72v2H33z M163 77h68v2h-68z"/>
      <path fill="#886758" d="M47 71h12v-6h16v-6h20v-4h27v-3h18v3h27v4h20v6h17v6h13v4h-16v-6h-17v-6h-18v-4h-27v-3h-16v3H96v4H77v6H60v6H47z"/>
      <path fill="#9C7662" d="M70 60V43h2v17z M130 53V35h2v18z M191 60V43h2v17z"/>
      <path className="twinkle" fill="#F0C479" d="M67 44h8v8h-8z M127 36h8v8h-8z M188 44h8v8h-8z"/>
      <path fill="#8CA28F" d="M235 67V30h2v37z M228 38h8v2h-8z M236 44h11v2h-11z M225 49h11v2h-11z"/><path fill="#CF8092" d="M229 39h4v9h-4z"/><path fill="#D8BC75" d="M241 45h4v9h-4z"/>
    </g>}
    {month===7&&<g>
      <Starfield count={20}/>
      {[[64,25,'#F2B77B'],[130,18,'#DC88A1'],[200,28,'#A7CFCA']].map(([x,y,c],j)=><g className={'burst burst-'+j} key={x} transform={'translate('+x+' '+y+')'} fill={c}>
        {Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return <g key={i}><rect x={Math.round(Math.cos(a)*13)} y={Math.round(Math.sin(a)*13)} width="3" height="3"/><rect x={Math.round(Math.cos(a)*21)} y={Math.round(Math.sin(a)*21)} width="2" height="2"/></g>;})}<rect x="-2" y="-2" width="4" height="4" fill="#F9E7BA"/></g>)}
      <path fill="#252D43" d="M0 50h17v-5h16v5h15v5h36v-4h12v-7h20v8h27v4h20v-5h17v-6h17v5h22v6h45v28H0z"/><path fill="#3D506A" d="M0 62h264v22H0z"/>
      <path fill="#BA877A" d="M54 64h20v2H54z M61 69h14v2H61z M46 76h32v2H46z"/><path fill="#BB7797" d="M119 64h27v2h-27z M124 70h15v2h-15z M113 78h38v2h-38z"/><path fill="#7EA5AF" d="M190 64h22v2h-22z M194 70h13v2h-13z M185 77h35v2h-35z"/>
      <path fill="#252D43" d="M82 73h26l-5 5H87z M93 64h1v9h-1z M214 70h28l-5 5h-18z"/><path fill="#E4BA83" d="M22 49h3v2h-3z M102 48h4v2h-4z M185 49h4v2h-4z"/>
    </g>}
    {month===8&&<g>
      <Mountain x={22} y={-2} color="#A4AC8F" snow="#E4D6A6"/><Mountain x={158} y={5} color="#B4AB84" snow="#E9D4A0"/>
      <path fill="#B79652" d="M0 52h64v-8h55v-7h77v5h68v42H0z"/>
      <path fill="#DABC65" d="M0 55h65v-8h58v-7h69v4h72v8h-76v-5h-60v8H69v8H0z M0 69h76v-8h59v-6h55v4h74v8h-79v-4h-45v7H83v8H0z M83 84v-3h61v-7h39v-4h81v6h-76v5h-39v3z"/>
      <path fill="#F1D98A" d="M0 55h65v-8h58v-7h69v2h-67v7H67v8H0z M0 69h76v-8h59v-6h55v2h-53v6H78v8H0z"/>
      <House x={168} y={25} wall="#9C7658" roof="#63594E" win="#DBB97B"/>
      <path stroke="#8C794B" strokeDasharray="2 6" d="M3 60h55 M10 76h57 M86 66h39 M150 69h29 M205 74h52 M211 49h51"/>
      <path fill="#5C6159" d="M38 15h5v2h4v-2h5v2h-5v2h-4v-2h-5z M63 11h4v2h4v-2h4v2h-4v2h-4v-2h-4z"/>
    </g>}
    {month===9&&<g>
      <path fill="#B47B65" d="M0 51h27v-6h27v-5h43v7h72v-5h23v-6h35v6h37v42H0z"/><path fill="#806E5D" d="M0 70h264v14H0z"/>
      <path fill="#714741" d="M86 43h95v24H86z"/><path fill="#C28A70" d="M90 46h87v20H90z M99 36h69v13H99z"/>
      <path fill="#625552" d="M77 43h10v-4h12v-4h69v4h12v4h10v4H77z M93 30h10v-4h12v-5h37v5h12v4h10v5H93z"/>
      <path fill="#E9B87D" d="M104 49h9v12h-9z M125 49h15v17h-15z M153 49h9v12h-9z"/>
      <path fill="#B9A38D" d="M108 67h51v4h7v4h7v4h8v5H86v-5h8v-4h7v-4h7z"/><path fill="#807268" d="M101 72h65v2h-65z M94 77h79v2H94z M86 82h95v2H86z"/>
      <Tree x={9} y={18} color="#A94F49" light="#D77A55"/><Tree x={52} y={7} color="#BD5850" light="#E49260"/><Tree x={205} y={17} color="#9F5147" light="#D77650"/><Tree x={176} y={3} color="#AC534C" light="#DA8458"/>
    </g>}
    {month===10&&<g>
      <path fill="#9B9D80" d="M0 52h264v32H0z"/><path fill="#B4AA8E" d="M116 43h29l82 41H36z"/><path fill="#D0C0A0" d="M123 43h14l66 41H60z"/>
      <Tree x={83} y={15} color="#AC8C48" light="#D0AE54"/><Tree x={147} y={15} color="#AF904D" light="#D6B15D"/>
      <Tree x={47} y={8} color="#B99345" light="#DDB65B"/><Tree x={173} y={8} color="#B08B42" light="#DEB65E"/>
      <Tree x={7} y={10} color="#BE9444" light="#E2BB65"/><Tree x={212} y={9} color="#B9893F" light="#DAB258"/>
      <path fill="#796C61" d="M66 75h22v4H66z M73 63h8v12h-8z M69 60h16v4H69z M71 54h12v6H71z M67 52h20v3H67z"/><rect x="75" y="55" width="4" height="4" fill="#E0B66B"/>
      <g className="drift" fill="#E1B559">{[8,32,51,76,112,143,159,184,209,235,253].map((x,i)=><rect key={x} x={x} y={46+i*7%37} width="4" height="2"/>)}</g>
    </g>}
    {month===11&&<g>
      <Starfield count={18}/><Mountain x={118} y={-7} color="#7F94A8" snow="#C9D5DC"/><Mountain x={12} y={8} color="#8199AB" snow="#D4DEE1"/>
      <path fill="#C8D6DE" d="M0 51h47v5h42v-5h62v7h56v-5h57v31H0z"/><path fill="#E3E9E7" d="M0 67h45v-5h52v5h49v-4h55v5h63v16H0z"/>
      <House x={34} y={33} wall="#9F7773" roof="#4C596E" snow/><House x={98} y={28} wall="#8F7C76" roof="#485567" snow/><House x={172} y={34} wall="#A58173" roof="#50596E" snow/>
      <path fill="#B0C2CF" d="M57 77h38v2H57z M133 75h43v2h-43z M205 80h48v2h-48z"/>
      <g className="drift" fill="#FBF8ED">{[5,19,30,56,75,95,109,146,158,188,210,230,252].map((x,i)=><rect key={x} x={x} y={4+i*13%54} width="2" height="2"/>)}</g>
    </g>}
    <title>{name}</title>
    <path fill={month === 11 || month === 0 ? '#E3EDEB' : '#F4D8A5'} opacity=".65" d="M7 70h11v1H7z M46 67h5v1h-5z M91 73h11v1H91z M136 70h8v1h-8z M184 73h9v1h-9z M240 69h13v1h-13z"/>
    {month === 11 && <path fill="#F6D299" opacity=".73" d="M75 75h12v1H75z M145 71h11v1h-11z M206 77h13v1h-13z"/>}
  </svg>;
}

export const render = (state, dispatch) => {
  const { data, selected, month, filter, position, form, dragging, error, menu } = state;
  const cells = monthCells(month);
  const entries = occurrences(data.events, cells[0], cells[41]);
  const visible = entries.filter(event => filter === 'all' || event.category === filter);
  const agenda = visible.filter(event => {
    const last = event.allDay || event.end.endsWith('T00:00')
      ? addDays(event.end.slice(0, 10), -1) : event.end.slice(0, 10);
    return event.start.slice(0, 10) <= selected && last >= selected;
  });
  function patch(value) { dispatch({ type: 'PATCH', patch: value }); }
  function save(next) {
    try {
      const current = read();
      if (JSON.stringify(current) !== JSON.stringify(data)) {
        patch({ data: current, error: 'Calendar changed elsewhere. Review and retry.' }); return;
      }
      localStorage.setItem(storage, JSON.stringify(next));
      patch({ data: next, form: null, menu: null, error: '' });
    } catch { patch({ error: 'Could not save calendar.' }); }
  }
  function changeForm(value) { patch({ form: { ...form, ...value } }); }
  function navigate(amount) {
    const next = shiftMonth(month, amount);
    patch({ month: next, selected: next + '-01', form: null, menu: null });
  }
  function openNew() {
    if (form?.kind === 'event' && !form.id) { patch({ form: null }); return; }
    patch({ form: { kind: 'event', title: '', start: selected + 'T09:00', end: selected + 'T10:00',
      allDay: false, category: data.categories[0]?.id || '', recurrence: 'none', until: '' }, menu: null });
  }
  function edit(event, scope) {
    const original = data.events.find(item => item.id === event.seriesId);
    const source = scope === 'series' ? original : event;
    patch({ form: { ...source, kind: 'event', id: event.seriesId, occurrence: event.occurrence, scope,
      until: source.until || '', end: source.allDay ? addDays(source.end.slice(0, 10), -1) : source.end,
      start: source.allDay ? source.start.slice(0, 10) : source.start }, menu: null });
  }
  function saveEvent() {
    const start = form.start;
    if (!validDate(start.slice(0, 10)) || !validDate(form.end.slice(0, 10))) {
      patch({ error: 'Enter valid start and end dates.' }); return;
    }
    const end = form.allDay ? addDays(form.end, 1) : form.end;
    if (!form.title.trim() || !validDate(start.slice(0, 10)) || !validDate(end.slice(0, 10)) ||
        end <= start || !form.category || form.until && form.until < start.slice(0, 10)) {
      patch({ error: 'Enter a title and a valid end after the start.' }); return;
    }
    const original = data.events.find(item => item.id === form.id);
    const event = { ...(original?.schedule ? { schedule: true, action: original.action, link: original.link } : {}),
      id: form.id || id(), title: form.title.trim(), start, end, allDay: form.allDay,
      category: form.category, recurrence: form.scope === 'occurrence' ? 'none' : form.recurrence,
      until: form.until || '' };
    let events;
    if (form.scope === 'occurrence') {
      events = data.events.map(item => item.id === form.id
        ? { ...item, exceptions: { ...item.exceptions, [form.occurrence]: event } } : item);
    } else {
      const existing = data.events.find(item => item.id === form.id);
      if (existing?.exceptions) event.exceptions = existing.exceptions;
      events = form.id ? data.events.map(item => item.id === form.id ? event : item) : [...data.events, event];
    }
    save({ ...data, events });
  }
  function removeEvent() {
    if (form.scope === 'occurrence') {
      save({ ...data, events: data.events.map(item => item.id === form.id
        ? { ...item, exceptions: { ...item.exceptions, [form.occurrence]: null } } : item) });
    } else save({ ...data, events: data.events.filter(item => item.id !== form.id) });
  }
  function toggleAllDay(checked) {
    const startDay = form.start.slice(0, 10);
    const endDay = form.end.slice(0, 10);
    changeForm(checked ? { allDay: true, start: startDay, end: endDay } :
      { allDay: false, start: startDay + 'T09:00', end: endDay + 'T10:00' });
  }
  function drag(event) {
    beginDrag(event, position, event.currentTarget.closest('.komorebi-calendar'), (next, active) =>
      patch({ position: next, dragging: active }));
  }
  return <div onKeyDown={event => { if (event.key === 'Escape') patch({ form: null, menu: null }); }}>
    <section className="komorebi-calendar" data-layout-id="calendar" style={{ left: position.x, top: position.y }}>
      <div className="calendar-content">
        {widgetDraggingEnabled && <button className="calendar-drag" title="Drag to move" onMouseDown={drag}>⠿</button>}
        <div className="calendar-banner">
          <Scene month={Number(month.slice(5)) - 1} />
          <span className="scene-label">{scenes[Number(month.slice(5)) - 1][0]}</span>
        </div>
        <div className="calendar-month">
          <button onClick={() => navigate(-1)} aria-label="Previous month">‹</button>
          <div><strong>{monthStart(month).toLocaleDateString('en-US', { month: 'long' })}</strong>
            <small>{Number(month.slice(5))}月 · {month.slice(0, 4)}</small></div>
          <button onClick={() => navigate(1)} aria-label="Next month">›</button>
        </div>
        <div className="calendar-days">
          {['S','M','T','W','T','F','S'].map((day, index) => <span className="day-label" key={index}>{day}</span>)}
          {cells.map((day, index) => <button key={day} className={[
            'day-cell', (index % 7 === 0 || index % 7 === 6) ? 'weekend' : '', !day.startsWith(month) ? 'outside' : '',
            day === selected ? 'selected' : ''
          ].join(' ')} onClick={() => patch({ selected: day, month: day.slice(0, 7), form: null, menu: null })}
            aria-label={day} aria-pressed={day === selected}>
            {Number(day.slice(8))}
            <span className="day-dots">{visible.filter(item => item.start.slice(0, 10) === day).slice(0, 3).map(item =>
              <i key={item.seriesId + item.occurrence} style={{ background: data.categories.find(c => c.id === item.category)?.color }} />)}</span>
          </button>)}
        </div>
        <div className="calendar-scroll" role="region" aria-label="Agenda and event options" tabIndex={0}
          ref={node => {
            if (!node) return;
            const view = form?.kind || selected;
            if (node.dataset.view !== view) node.scrollTop = 0;
            node.dataset.view = view;
          }}>
        {!form && <div className="calendar-agenda">
        <div className="calendar-line agenda-heading">
          <strong>{displayDate(selected, { weekday: 'short', month: 'short', day: 'numeric' })}</strong>
          <span>{agenda.length} events</span>
        </div>
        {agenda.map(event => <div className="agenda-event" key={event.seriesId + event.occurrence}>
          <span className="event-time">{event.allDay ? 'All day' : event.start.slice(11, 16)}</span>
          <div className="event-body" style={{ borderColor: data.categories.find(c => c.id === event.category)?.color }}>
            <button onClick={() => patch({ menu: menu === event.seriesId + event.occurrence ? null : event.seriesId + event.occurrence })}>
              {event.title}
            </button>
            <small>{data.categories.find(c => c.id === event.category)?.name}</small>
            {menu === event.seriesId + event.occurrence && <div className="event-menu">
              <button onClick={() => edit(event, 'occurrence')}>Edit occurrence</button>
              {event.recurrence !== 'none' && <button onClick={() => edit(event, 'series')}>Edit series</button>}
              <button onClick={() => patch({ form: { kind: 'delete', id: event.seriesId,
                occurrence: event.occurrence, scope: 'occurrence', recurring: event.recurrence !== 'none' }, menu: null })}>Delete</button>
            </div>}
          </div>
        </div>)}
        {!agenda.length && <div className="agenda-empty">No events</div>}
        </div>}
        {form && <div className="calendar-form">
          <div className="calendar-line"><strong>{form.kind === 'event' ? (form.id ? 'Edit event' : 'New event')
            : form.kind === 'delete' ? 'Delete event?' : form.kind === 'category' ? 'Calendar' : 'Manage calendars'}</strong>
            <button onClick={() => patch({ form: null, error: '' })} aria-label="Close panel">×</button></div>
          {form.kind === 'event' && <div className="calendar-fields">
            <label>Title<input value={form.title} onChange={event => changeForm({ title: event.target.value })} /></label>
            <label><input type="checkbox" checked={form.allDay} onChange={event => toggleAllDay(event.target.checked)} /> All day</label>
            <label>Start<input type={form.allDay ? 'date' : 'datetime-local'} value={form.start}
              onChange={event => changeForm({ start: event.target.value })} /></label>
            <label>End<input type={form.allDay ? 'date' : 'datetime-local'} value={form.end}
              onChange={event => changeForm({ end: event.target.value })} /></label>
            <label>Calendar<select value={form.category} onChange={event => changeForm({ category: event.target.value })}>
              {data.categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
            {form.scope !== 'occurrence' && <div>
              <label>Repeat<select value={form.recurrence} onChange={event => changeForm({ recurrence: event.target.value })}>
                {['none','daily','weekly','monthly'].map(value => <option key={value} value={value}>{value}</option>)}
              </select></label>
              {form.recurrence !== 'none' && <label>Until (optional)<input type="date" value={form.until}
                onChange={event => changeForm({ until: event.target.value })} /></label>}
            </div>}
            <button className="calendar-primary" onClick={saveEvent}>Save event</button>
          </div>}
          {form.kind === 'delete' && <div>
            {form.recurring && <label>Scope<select value={form.scope} onChange={event => changeForm({ scope: event.target.value })}>
              <option value="occurrence">This occurrence</option><option value="series">Entire series</option>
            </select></label>}
            <button onClick={removeEvent}>Confirm delete</button>
          </div>}
          {form.kind === 'categories' && <div>
          <div className="filter-chips">
            {[{ id: 'all', name: 'All', color: '#a99b80' }, ...data.categories].map(category =>
              <button key={category.id} className={filter === category.id ? 'active' : ''}
                onClick={() => patch({ filter: category.id, form: null })}><i style={{ background: category.color }} />{category.name}</button>)}
          </div>

            {data.categories.map(c => <div className="calendar-line" key={c.id}><span>{c.name}</span>
              <button onClick={() => patch({ form: { kind: 'category', ...c } })}>Edit</button></div>)}
            <button onClick={() => patch({ form: { kind: 'category', name: '', color: palette[0] } })}>+ Calendar</button>
          </div>}
          {form.kind === 'category' && <div className="calendar-fields">
            <label>Name<input value={form.name} onChange={event => changeForm({ name: event.target.value })} /></label>
            <label>Color<select value={form.color} onChange={event => changeForm({ color: event.target.value })}>
              {palette.map((color, i) => <option key={color} value={color}>{['Matcha','Terracotta','Sky','Gold','Lavender'][i]}</option>)}
            </select></label>
            <button disabled={!form.name.trim()} onClick={() => {
              const category = { id: form.id || id(), name: form.name.trim(), color: form.color };
              save({ ...data, categories: form.id ? data.categories.map(c => c.id === form.id ? category : c) : [...data.categories, category] });
            }}>Save calendar</button>
          </div>}
        </div>}
        {error && <p role="alert">{error}</p>}
        </div>
        <div className="calendar-actions">
          <button className="calendar-primary" aria-expanded={form?.kind === 'event' && !form.id} onClick={openNew}>＋ Event</button>
          <button aria-expanded={form?.kind === 'categories'} onClick={() => patch({
            form: form?.kind === 'categories' ? null : { kind: 'categories' }, menu: null
          })}>Calendars</button>
          <button className="calendar-today" onClick={() => patch({ selected: dateKey(new Date()), month: dateKey(new Date()).slice(0, 7), form: null, menu: null })}>Today</button>
        </div>
      </div>
      <style>{`
        .komorebi-calendar { position:absolute; pointer-events:auto; box-sizing:border-box; width:288px; height:352px; max-width:100vw; max-height:100vh; overflow:hidden; border:1px solid #f2f0de; border-radius:12px; background:#eeecdc; color:#28484b; font:11px/1.3 system-ui,sans-serif; box-shadow:0 8px 24px #1f303355; }
        .komorebi-calendar * { box-sizing:border-box; }
        .komorebi-calendar .calendar-content { height:100%; display:grid; grid-template-rows:80px 34px 115px minmax(0,1fr) 25px; gap:5px; padding:11px; }
        .komorebi-calendar .calendar-banner { position:relative; overflow:hidden; border-radius:6px; background:#648588; }
        .komorebi-calendar .calendar-art { display:block; width:100%; height:84px; }
        .komorebi-calendar .scene-label { position:absolute; left:6px; bottom:5px; padding:2px 5px; border-radius:3px; background:#193b3be8; color:#fff4d8; font-size:8px; letter-spacing:.04em; }
        .komorebi-calendar button { appearance:none; border:0; border-radius:5px; background:#dce4db; color:inherit; box-shadow:0 2px 0 #98aea4; font:650 10px system-ui; cursor:pointer; padding:3px 7px; transition:transform .22s cubic-bezier(.25,1.55,.55,1),box-shadow .14s,background .15s; }
        .komorebi-calendar button:hover { background:#d0dfd7; }
        .komorebi-calendar button:active { transform:translateY(2px); box-shadow:none; transition-duration:.08s; }
        .komorebi-calendar button:disabled { opacity:.5; cursor:default; }
        .komorebi-calendar :focus-visible { outline:2px solid #a64f3d; outline-offset:1px; }
        .komorebi-calendar .calendar-drag { position:absolute; z-index:1; top:2px; right:3px; padding:0 3px; background:#eeecdc; box-shadow:none; cursor:grab; }
        .komorebi-calendar .calendar-month { display:grid; grid-template-columns:27px 1fr 27px; align-items:center; gap:7px; text-align:center; }
        .komorebi-calendar .calendar-month strong { display:block; font:normal 23px/1 Georgia,serif; }
        .komorebi-calendar .calendar-month small { color:#546861; font-size:9px; }
        .komorebi-calendar .calendar-month button { font-size:17px; height:24px; padding:0 6px; }
        .komorebi-calendar .calendar-days { display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); grid-template-rows:11px repeat(6,minmax(0,1fr)); gap:2px; text-align:center; }
        .komorebi-calendar .day-label { font-size:8px; font-weight:700; letter-spacing:.05em; color:#526b67; }
        .komorebi-calendar .day-label:first-child { color:#925745; }
        .komorebi-calendar .day-cell { position:relative; padding:0; background:#f7f3e4; box-shadow:none; min-width:0; font-size:9px; font-variant-numeric:tabular-nums; }
        .komorebi-calendar .day-cell:hover { background:#dce4db; }
        .komorebi-calendar .day-cell.outside { color:#5e726c; background:transparent; }
        .komorebi-calendar .day-cell.selected { color:#fff3df; background:#326669; }
        .komorebi-calendar .day-dots { position:absolute; left:calc(50% + 5px); top:4px; display:flex; gap:1px; }
        .komorebi-calendar .day-dots i { width:3px; height:3px; border-radius:50%; background:#aa5a46; }
        .komorebi-calendar .calendar-scroll { min-height:0; overflow:auto; overscroll-behavior:contain; border-top:1px solid #b7c7bb; padding:3px; scrollbar-width:thin; scrollbar-color:#a8beb2 transparent; }
        .komorebi-calendar .calendar-line { display:flex; align-items:center; justify-content:space-between; gap:5px; }
        .komorebi-calendar .agenda-heading { font-size:9px; }
        .komorebi-calendar .agenda-empty { font-size:9px; margin-top:3px; }
        .komorebi-calendar .agenda-event { margin-top:4px; display:flex; align-items:flex-start; gap:5px; font-size:9px; }
        .komorebi-calendar .event-time { flex:none; color:#8a4a3d; min-width:32px; font-weight:650; }
        .komorebi-calendar .event-body { min-width:0; flex:1; border-left:2px solid #aa5a46; padding-left:4px; }
        .komorebi-calendar .event-body small { display:block; color:#546861; }
        .komorebi-calendar .event-body button:first-child { padding:0; background:transparent; box-shadow:none; text-align:left; overflow-wrap:anywhere; }
        .komorebi-calendar .event-menu,.komorebi-calendar .filter-chips { display:flex; flex-wrap:wrap; gap:4px; margin:4px 0; }
        .komorebi-calendar .filter-chips i { display:inline-block; width:5px; height:5px; border-radius:50%; margin-right:3px; }
        .komorebi-calendar .filter-chips .active { background:#326669; color:#fff3df; }
        .komorebi-calendar .calendar-actions { display:flex; align-items:start; gap:5px; padding-top:1px; }
        .komorebi-calendar .calendar-today { margin-left:auto; }
        .komorebi-calendar .calendar-primary { color:#fff3df; background:#326669; box-shadow:0 2px 0 #1c494d; }
        .komorebi-calendar .calendar-primary:hover { background:#3e7274; }
        .komorebi-calendar .calendar-form { background:#f3efdd; border-radius:5px; padding:5px; }
        .komorebi-calendar .calendar-form .calendar-line { margin-bottom:4px; }
        .komorebi-calendar .calendar-form label { display:block; margin:4px 0; }
        .komorebi-calendar .calendar-form input,.komorebi-calendar .calendar-form select { max-width:100%; background:#fff6e5; color:inherit; border:1px solid #a8beb2; border-radius:4px; font:inherit; padding:3px 5px; }
        .komorebi-calendar .calendar-form input:not([type=checkbox]),.komorebi-calendar .calendar-form select { display:block; width:100%; margin-top:2px; }
        .komorebi-calendar .drift { animation:calendar-drift 8s steps(5,end) infinite alternate; }
        .komorebi-calendar .mist { animation:calendar-mist 15s steps(7,end) infinite alternate; }
        .komorebi-calendar .train { animation:calendar-mist 8s steps(9,end) infinite alternate; }
        .komorebi-calendar .streamers { animation:calendar-drift 4s steps(3,end) infinite alternate; }
        .komorebi-calendar .rain { animation:calendar-rain 1.3s steps(4,end) infinite; }
        .komorebi-calendar .twinkle,.komorebi-calendar .burst { animation:calendar-light 4s steps(3,end) infinite alternate; }
        .komorebi-calendar .burst-1 { animation-delay:.5s; }
        .komorebi-calendar .burst-2 { animation-delay:1s; }
        @keyframes calendar-drift { to { transform:translate(4px,3px); } }
        @keyframes calendar-mist { to { transform:translateX(8px); } }
        @keyframes calendar-rain { to { transform:translate(-4px,8px); opacity:.35; } }
        @keyframes calendar-light { to { opacity:.6; } }
        @media(prefers-reduced-motion:reduce) { .komorebi-calendar * { animation:none!important; transition:none!important; } }
      `}</style>
    </section>
  </div>;
};
