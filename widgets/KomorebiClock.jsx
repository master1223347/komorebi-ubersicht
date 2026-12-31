import { beginDrag, restorePosition, widgetDraggingEnabled } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';
import { run } from 'uebersicht';

export const className = `top:0; left:0; width:100vw; height:100vh; pointer-events:none;`;
export const command = '';
export const refreshFrequency = false;
const key = "komorebi.clock.v1";
const widgetId = "clock";
const initialData = {"format": "24", "light": "auto", "seconds": false, "chime": false, "street": "quiet"};
export const initialState = { data: initialData, position: { x:0, y:0 }, form:null, menu:null, error:'', dragging:false };
function read() {
  try { return JSON.parse(localStorage.getItem(key)) ?? initialData; } catch { return initialData; }
}
export const init = dispatch => {
  dispatch({ type:'PATCH', patch:{ data:read(), position:restorePosition(widgetId) } });
  const hourKey = date => [date.toDateString(),date.getHours(),date.getTimezoneOffset()].join(':');
  let lastHour=hourKey(new Date());
  let lastMinute=Math.floor(Date.now()/60000);
  setInterval(()=>{
    const now=new Date(), settings=read();
    const hour=hourKey(now), minute=Math.floor(now.getTime()/60000);
    if(hour!==lastHour){
      lastHour=hour;
      if(settings.chime && now.getMinutes()===0)run('/usr/bin/afplay /System/Library/Sounds/Glass.aiff').catch(()=>{});
    }
    if(settings.seconds||minute!==lastMinute)dispatch({type:'PATCH',patch:{now}});
    lastMinute=minute;
  },1000);
};
export const updateState = (event, previous) => event.type === 'PATCH' ? { ...previous, ...event.patch } : previous;

const shopPalettes = {
  indigo:{roof:'#3A5367',tile:'#597180',beam:'#4E4143',wood:'#875749',paper:'#E7C68E',cloth:'#637D8C',clothLight:'#9AAEAC',trim:'#B18063'},
  persimmon:{roof:'#634B55',tile:'#825F64',beam:'#584146',wood:'#985E50',paper:'#F1D19B',cloth:'#AA6558',clothLight:'#D99473',trim:'#C29A74'}
};

function RoofPatina({color}) {
  return <g fill={color} opacity=".45">
    {Array.from({length:46},(_,i)=>{
      const row=i%3, x=15+row*2+(i*23)%69, y=34.5+row*3.5;
      return <rect key={i} x={x} y={y} width={i%4===0?2.5:1} height=".5"/>;
    })}
  </g>;
}

function DisplayShelves({tea}) {
  return <g>
    <path fill="#483943" d="M22 86.5h19v1.5H22z M45 86.5h29v1.5H45z"/>
    {[24,29,34,47,52,59,64,69].map((x,i)=><g key={x} transform={'translate('+x+' '+(i%2?83:82.5)+')'}>
      <path fill={tea?['#91A99C','#E7CCA5','#BD856C'][i%3]:['#BB826D','#D2A477','#8FA0A2'][i%3]} d={tea?'M0 1h4v2H3v1H1V3H0z M4 1h1v1H4z':'M.5 0h3v1h.5v3H0V1h.5z'}/>
      <path fill="#F8D8A4" opacity=".72" d="M.5 1h2v.5h-2z"/>
    </g>)}
    <path fill="#F5D6A6" opacity=".48" d="M22 88h19v.5H22z M45 88h29v.5H45z"/>
    <g className={tea?'tea-keeper':'book-keeper'} fill="#5C454B">
      <path d="M48 85v-2h1v-2h2v2h1v2h2v2h-8v-1z"/>
      <path fill="#B07E68" d="M49 81.5h1.5v1h-1.5z"/>
    </g>
  </g>;
}

function HangingSign({x,y,tea}) {
  return <g transform={'translate('+x+' '+y+')'}>
    <path fill="#674B4A" d="M0 0h10v1H0z M7 1h1v3H7z"/>
    <g className="hanging-sign">
      <path fill="#61454A" d="M4 3h7v10H4z"/>
      <path fill={tea?'#A4A98C':'#A56A62'} d="M5 4h5v8H5z"/>
      {tea?<path fill="#FFF0C5" d="M6 6h3v.5H6z M6 7.5h3v2H6z M9 8h.5v1H9z M6 10h3v.5H6z"/>
        :<path fill="#FFF0C5" d="M6 6h1.5v.5h.5V6h1v3.5h-1v.5H7v-.5H6z M7.5 6.5h.5v3h-.5z"/>}
    </g>
  </g>;
}

function alleyPaving() {
  const colors=['#9B7D71','#665565','#B68F79','#776777'];
  return Array.from({length:39},(_,i)=>{
    const x=9+(i*53)%204,y=99+(i*11)%7;
    return <rect key={i} x={x+.5} y={y+.5} width={i%5===0?5.5:2.5} height=".5" fill={colors[i%4]} opacity={i%3===0?.75:.48}/>;
  });
}

function Roof({color,tile}) {
  return <g>
    <path fill="#302F3C" d="M11 30H8v-4h5v-2h5v2h61v-2h5v2h4v4h-8z"/>
    <path fill="#765B63" d="M10 26h7v2h-7z M80 26h6v2h-6z"/>
    <path fill="#302F3C" d="M8 29h72v3h5v4h5v4h5v4h4v5H1v-5h4v-4h4v-4h4v-4h-5z"/>
    <path fill={color} d="M13 30h67v3h5v4h5v4h5v4H5v-3h4v-4h4v-4h4v-2h-4z"/>
    <path fill={tile} d="M11 38h78v1H11z M7 43h86v1H7z M17 32h63v1H17z"/>
    {Array.from({length:9},(_,i)=><path key={i} fill={tile} opacity=".8" d={'M'+(18+i*7)+' 34h1v4h-1z M'+(14+i*8)+' 39h1v4h-1z'}/>)}
    <path fill="#B28668" d="M8 28h72v2H8z"/><path fill="#D4A27A" d="M12 28h65v1H12z"/>
    <RoofPatina color={tile} />
    <path fill="#DFC5A6" opacity=".35" d="M14 31h39v1H14z M59 31h18v1H59z M11 39h23v1H11z M65 39h22v1H65z"/>
    <path fill="#EBC183" opacity=".54" d="M15 44h68v1H15z M16 48h3v3h-3z M80 48h3v3h-3z"/>
    <path fill="#443640" d="M22 47h2v3h-2z M33 47h2v3h-2z M64 47h2v3h-2z M75 47h2v3h-2z"/>
    <path fill="#242A35" d="M1 46h98v3H1z"/>
    <path fill="#9A7E72" d="M5 46h88v1H5z M14 34h1v1h-1z M28 34h2v1h-2z M49 35h2v1h-2z M70 34h1v1h-1z M86 41h2v1h-2z"/>
    <path fill="#292C38" d="M7 45h3v3H7z M18 45h3v3h-3z M29 45h3v3h-3z M40 45h3v3h-3z M51 45h3v3h-3z M62 45h3v3h-3z M73 45h3v3h-3z M84 45h3v3h-3z M94 45h3v3h-3z"/>
  </g>;
}

function Lantern({x,y,caption,seconds=false}) {
  return <g className={seconds?'alley-seconds alley-lantern':'alley-lantern'} transform={'translate('+x+' '+y+')'}>
    <g className="lantern-sway">
      <path fill="#493B47" d="M-1 0h2v7h-2z M-4 6h8v2h-8z M-4 22h8v2h-8z M-1 24h2v3h-2z"/>
      <path className="lantern-shell" d="M-4 8h8v2h2v10H4v2h-8v-2h-2V10h2z"/>
      <path className="lantern-core" d="M-2 9h4v12h-4z M-5 13h10v1h-10z M-5 17h10v1h-10z"/>
      {caption&&<text className="lantern-caption" x="0" y="17.6" textAnchor="middle">{caption}</text>}
    </g>
  </g>;
}
function Store({x,variant,digits,caption,children}) {
  const colors=shopPalettes[variant];
  return <g transform={'translate('+x+' 0)'}>
    <path fill={colors.beam} d="M9 44h81v55H9z"/>
    <path fill={colors.wood} d="M12 48h75v45H12z"/>
    <path fill={colors.trim} d="M13 65h72v2H13z M15 71h3v20h-3z M82 69h3v24h-3z"/>
    <path fill="#D3AB80" opacity=".6" d="M14 52h71v1H14z M14 58h71v1H14z M14 72h71v1H14z M14 90h71v1H14z"/>
    <Roof color={colors.roof} tile={colors.tile}/>
    <path fill="#6C4B47" d="M11 49h4v44h-4z M84 49h4v44h-4z"/>
    <path fill="#AF7960" d="M12 51h1v40h-1z M85 51h1v40h-1z"/>
    <path fill="#47363E" d="M17 48h64v23H17z"/><path fill={colors.trim} d="M19 50h60v19H19z"/>
    <path className="sign-paper" d="M21 52h56v15H21z"/><path fill="#FFF1CF" opacity=".45" d="M22 52h54v1H22z"/>
    <text key={digits} className={'shop-digits flip-digit '+(variant==='indigo'?'hours':'minutes')} x="49" y="65" textAnchor="middle">{digits}</text>
    <path fill="#513D43" d="M20 72h57v21H20z"/>
    <path className="interior-light" d="M22 75h19v16H22z M45 75h29v16H45z"/>
    <path fill="#79564E" d="M30 75h2v16h-2z M22 81h19v1H22z M45 82h29v1H45z M55 75h2v16h-2z M66 75h2v16h-2z"/>
    <g className="alley-window-light">
      <path fill="#FFDCA0" opacity=".48" d="M24 75h14v5H24z M47 75h25v5H47z"/>
      <path fill="#FFE8BA" opacity=".64" d="M24 88h5v1h-5z M33 87h7v1h-7z M48 89h6v1h-6z M57 88h8v1h-8z M68 89h5v1h-5z"/>
    </g>
    <DisplayShelves tea={variant==='indigo'} />
    <path fill="#927362" d="M19 72h1v19h-1z M77 72h1v19h-1z M20 90h57v1H20z"/>
    <path fill="#E5BE89" opacity=".56" d="M16 69h65v1H16z M17 94h64v1H17z"/>
    <path fill="#E4BA91" opacity=".6" d="M32.5 76h.5v14h-.5z M58.5 76h.5v14h-.5z M67.5 76h.5v14h-.5z M14 67h.5v22H14z M84 67h.5v23H84z"/>
    <path fill="#684D50" d="M11 51h2v1h-2z M11 67h2v1h-2z M11 84h2v1h-2z M86 53h2v1h-2z M86 70h2v1h-2z M86 87h2v1h-2z"/>
    <HangingSign x={variant==='indigo'?77:3} y={68} tea={variant==='indigo'} />
    <path fill="#5D484A" d="M18 91h62v3H18z M14 95h71v3H14z"/>
    <path fill={colors.trim} d="M12 96h75v2H12z"/>
    <g className="noren">
      <path fill={colors.cloth} d="M20 72h57v4H20z M22 76h15v6H22z M40 76h16v7H40z M59 76h16v6H59z"/>
      <path fill={colors.clothLight} d="M24 78h9v1h-9z M43 78h10v1H43z M63 78h8v1h-8z"/>
    </g>
    <path fill="#564047" d="M7 97h87v3H7z"/>
    {variant==='persimmon'&&<text className="ampm" x="75" y="65" textAnchor="end">{caption}</text>}
    {children}
  </g>;
}
function Alley({hour='08',minute='42',seconds='00',date='Jan 1',ampm=''}) {
  return <svg className="alley-art" viewBox="0 0 224 110" shapeRendering="crispEdges" role="img" aria-label="Two lantern-lit Japanese storefronts displaying the hour and minute">
    <defs>
      <radialGradient id="alley-amber-halo">
        <stop stopColor="#FFD598" stopOpacity=".67"/>
        <stop offset=".48" stopColor="#F5A660" stopOpacity=".32"/>
        <stop offset="1" stopColor="#F5A660" stopOpacity="0"/>
      </radialGradient>
      <radialGradient id="alley-cool-halo">
        <stop stopColor="#A8DDD6" stopOpacity=".4"/>
        <stop offset="1" stopColor="#82B6CF" stopOpacity="0"/>
      </radialGradient>
    </defs>
    <g className="alley-halos" shapeRendering="auto">
      <ellipse cx="53" cy="78" rx="52" ry="28" fill="url(#alley-cool-halo)"/>
      <ellipse cx="176" cy="78" rx="47" ry="30" fill="url(#alley-amber-halo)"/>
      <ellipse cx="110" cy="91" rx="29" ry="17" fill="url(#alley-amber-halo)"/>
    </g>
    <g className="alley-moon">
      <path fill="#E4BA86" d="M194 3h9v2h-4v4h-1v5h3v2h5v2h-10v-2h-4v-4h-2V7h2V5h2z"/>
      <path fill="#F5D6A5" d="M193 7h2v6h2v3h-3v-4h-2V8h1z"/>
    </g>
    <path className="alley-wire" fill="none" d="M21 18h39v2h40v2h23v-2h39v-2h42"/>
    <path fill="#56434A" d="M107 17h2v8h-2z M116 17h2v8h-2z"/>
    <path fill="#533D45" d="M78 6h69v16H78z"/><path fill="#A67961" d="M80 7h65v13H80z"/>
    <path className="date-paper" d="M82 9h61v9H82z"/><text className="date-text" x="112" y="16" textAnchor="middle">{date}</text>
    <g className="alley-stars" fill="#EED09D"><path d="M22 8h2v2h-2z M54 3h2v2h-2z M163 10h2v2h-2z M196 4h2v2h-2z M216 15h2v2h-2z"/><path className="twinkle-star" d="M38 12h1v5h-1z M36 14h5v1h-5z M185 12h1v5h-1z M183 14h5v1h-5z"/></g>
    <g className="festoon">
      <path stroke="#725760" fill="none" d="M48 20h18v3h18v3h19v2h18v-2h19v-3h18v-3h18"/>
      {[[62,23,'#D88E73'],[78,26,'#E4BB79'],[94,29,'#8DB3A6'],[112,31,'#D88E73'],[130,29,'#E4BB79'],[146,26,'#8DB3A6'],[162,23,'#D88E73']].map(([x,y,color],i)=>
        <g key={x} transform={'translate('+x+' '+y+')'}><path className="festival-flag" style={{animationDelay:(i*-.35)+'s'}} fill={color} d="M-3-2h6v5H1v2H-1V3h-2z"/></g>)}
    </g>
    <path className="ground-shadow" d="M3 99h218v3h-9v2h-16v2H27v-2H12v-2H3z"/>
    <g className="alley-paving">{alleyPaving()}</g>
    <path className="stone" d="M10 98h31v2H10z M52 101h33v2H52z M97 99h29v2H97z M138 102h25v2h-25z M179 99h33v2h-33z"/>
    <Store x={4} variant="indigo" digits={hour}><Lantern x={14} y={68}/></Store>
    <Store x={121} variant="persimmon" digits={minute} caption={ampm}><Lantern x={85} y={68}/></Store>
    <g className="shop-signboard" transform="translate(25 90)">
      <path fill="#543D44" d="M0 2h11v11H0z M1 12h2v2H1z M8 12h2v2H8z"/>
      <path fill="#D9B68A" d="M1 3h9v8H1z"/>
      <path fill="#637A77" d="M3 5h5v1H3z M3 7h5v1H3z M4 9h3v1H4z"/>
    </g>
    <g className="bicycle" transform="translate(190 94)">
      <circle cx="-8" cy="4" r="4" fill="none" stroke="#332D39"/>
      <circle cx="6" cy="4" r="4" fill="none" stroke="#332D39"/>
      <path fill="none" stroke="#B77469" d="M-8 4l5-6 4 6h-9m9 0 3-7 2 7m-9-6-2-2h-3m12 1 2-3h3"/>
      <path fill="#D2B58D" d="M6-6h3v2H6z"/>
    </g>
    <g className="street-rain-reflection">
      <path fill="#A47D70" d="M38 103h32v1H38z M47 105h24v1H47z M151 103h25v1h-25z M155 105h35v1h-35z"/>
      <path fill="#C99973" d="M13 102h13v1H13z M103 103h18v1h-18z M198 102h13v1h-13z"/>
    </g>
    <path className="colon-light" d="M109 54h5v5h-5z M109 64h5v5h-5z"/>
    <path fill="#765A54" d="M110 81h3v18h-3z M104 97h16v3h-16z M105 83h13v4h-13z M107 80h9v3h-9z"/>
    <path className="interior-light" d="M107 85h9v6h-9z"/>
    <Lantern x={112} y={73} caption={seconds} seconds/>
    <path fill="#6C5554" d="M9 92h12v7H9z M197 91h12v8h-12z"/><path fill="#BC8265" d="M8 91h14v2H8z M196 90h14v2h-14z"/>
    <g className="potted-leaves" fill="#72948B"><path d="M14 92V79h2v13z M10 81h5v3h-5z M16 84h6v3h-6z M12 77h4v4h-4z M202 91V77h2v14z M198 82h5v3h-5z M204 79h5v3h-5z M202 75h4v4h-4z"/></g>
    <g className="tea-steam" fill="#D1D6C7"><path d="M46 25h2v-4h-2v-4h2v-3h-2v3h-3v5h3z M54 23h2v-4h-2v-5h2v-3h-2v3h-2v6h2z"/></g>
    <g className="alley-cat"><path fill="#3B3545" d="M162 98v-4h3v-4h3v2h4v-2h2v4h3v4z"/><path className="cat-tail" fill="#3B3545" d="M176 97h5v-2h2v-3h2v5h-3v2h-6z"/><path fill="#D0AF7E" d="M166 94h1v1h-1z M172 94h1v1h-1z"/></g>
    <g className="alley-halos" shapeRendering="auto">
      <ellipse cx="50" cy="100" rx="35" ry="8" fill="url(#alley-amber-halo)"/>
      <ellipse cx="170" cy="100" rx="37" ry="8" fill="url(#alley-amber-halo)"/>
    </g>
    <g className="window-cast-light">
      <path fill="#DEAA7F" opacity=".27" d="M33 96h22v3h4v2H28v-2h5z M145 96h30v3h5v2h-40v-2h5z"/>
      <path fill="#F4C999" opacity=".55" d="M35 98h18v.5H35z M148 99h25v.5h-25z M108 101h9v.5h-9z"/>
    </g>
    <g className="passing-figure">
      <path fill="#4F3D50" d="M5 85h4v4H5z M4 89h6v7H4z M4 96h2v4H4z M8 96h2v4H8z"/>
      <path fill="#9D665E" d="M3 88h8v1H3z M8 89h3v3H8z"/>
      <path fill="#E5B884" d="M5 86h1v2H5z"/>
      <g className="figure-step"><path fill="#4F3D50" d="M3 98h3v2H3z M8 98h3v2H8z"/></g>
    </g>
    <g className="rain-curtain" stroke="#BCD5D9" strokeWidth="1">
      {Array.from({length:39},(_,i)=><path key={i} className="rain-drop" style={{animationDelay:(i%7*-.14)+'s',opacity:.24+(i%4)*.13}}
        d={'M'+((i*43+9)%224)+' '+((i*19)%105)+'l-3 6'}/>)}
      <path className="gutter-drop" fill="#D4DEDC" stroke="none" d="M99 47h1v2h-1z M123 47h1v2h-1z M215 48h1v2h-1z"/>
      <path className="puddle-ripple" fill="none" stroke="#E6B381" d="M36 104h10m57 1h11m61-2h12"/>
    </g>
    <g className="alley-petals" fill="#E5AE98">
      <path className="petal petal-a" d="M14 19h2.5v1H14z M52 25h2v1h-2z"/>
      <path className="petal petal-b" d="M154 19h2v1h-2z M205 28h2v1h-2z"/>
    </g>
    <g className="roof-sparrow" transform="translate(154 27)">
      <path fill="#392F3B" d="M0 1h3v-3h4v1h3v2H8v2H2z M3 3h1v2H3z M6 3h1v2H6z"/>
      <rect x="7" y="-1" width="1" height="1" fill="#E7C691"/>
    </g>
    <g className="night-motes" fill="#F6CA86">
      <g transform="translate(101 76)"><g className="mote mote-one"><rect width="2" height="2"/><path fill="#DCA57A" opacity=".36" d="M-1 0h4v2h-4z"/></g></g>
      <g transform="translate(119 32)"><g className="mote mote-two"><rect width="2" height="2"/><path fill="#DCA57A" opacity=".36" d="M0-1h2v4H0z"/></g></g>
      <g transform="translate(213 72)"><rect className="mote mote-three" width="2" height="2"/></g>
    </g>
    <path fill="#DAA872" opacity=".8" d="M14 100h16v1H14z M61 101h11v1H61z M137 101h15v1h-15z M179 100h12v1h-12z"/>
    <path fill="var(--sign)" opacity=".75" d="M10 58h2v2h-2z M93 59h2v2h-2z M128 58h2v2h-2z M207 59h2v2h-2z"/>
  </svg>;
}

export const render = (state, dispatch) => {
  const {data,position,menu,error}=state;
  const settingsOpen=menu==='settings';
  const now=state.now||new Date();
  const hour=now.getHours();
  const autoLight=hour>=6&&hour<8||hour>=17&&hour<19?'dusk':hour>=8&&hour<17?'day':'night';
  const light=['day','dusk','night'].includes(data.light)?data.light:autoLight;
  const street=['rain','festival'].includes(data.street)?data.street:'quiet';
  const two=value=>String(value).padStart(2,'0');
  const hourText=data.format==='12'?String(hour%12||12):two(hour);
  const minute=two(now.getMinutes());
  function patch(value){dispatch({type:'PATCH',patch:value});}
  function setPreference(name,value){
    const next={...data,[name]:value};
    try{localStorage.setItem(key,JSON.stringify(next));patch({data:next,now:new Date(),error:''});}
    catch{patch({error:'Could not save clock settings.'});}
  }
  function drag(event){
    beginDrag(event,position,event.currentTarget.closest('.lantern-alley'),(next,active)=>patch({position:next,dragging:active}));
  }
  function toggleSettings(){patch({menu:settingsOpen?null:'settings',error:''});}
  return <div onKeyDown={event=>{if(event.key==='Escape')patch({menu:null,error:''});}}>
    <section className="lantern-alley" data-layout-id={widgetId} data-light={light} data-street={street}
      data-seconds={data.seconds?'on':'off'} style={{left:position.x,top:position.y}}>
      {widgetDraggingEnabled && <button className="alley-drag" title="Drag to move" aria-label="Move Lantern Alley" onMouseDown={drag}>⠿</button>}
      <button className="alley-face" aria-label={'Clock settings. '+hourText+':'+minute} aria-expanded={settingsOpen} onClick={toggleSettings}>
        <Alley hour={hourText} minute={minute} seconds={two(now.getSeconds())}
          date={now.toLocaleDateString('en-US',{month:'short',day:'numeric'})}
          ampm={data.format==='12'?(hour<12?'AM':'PM'):''} />
      </button>
      {settingsOpen && <section className="alley-settings" aria-label="Clock options" tabIndex={0}>
        <div className="settings-head"><strong>Lantern Alley</strong><button aria-label="Close settings" onClick={toggleSettings}>×</button></div>
        <div className="setting-row"><span>Light</span><div className="segmented" aria-label="Lighting">
          {['day','dusk','night','auto'].map(mode=><button key={mode} aria-pressed={(data.light||'auto')===mode} onClick={()=>setPreference('light',mode)}>{mode}</button>)}
        </div></div>
        <div className="setting-row"><span>Street</span><div className="segmented" aria-label="Street scene">
          {['quiet','rain','festival'].map(mode=><button key={mode} aria-pressed={street===mode} onClick={()=>setPreference('street',mode)}>{mode}</button>)}
        </div></div>
        <div className="setting-row"><span>Clock</span><div className="segmented" aria-label="Time format and clock options">
          {['12','24'].map(format=><button key={format} aria-pressed={data.format===format} onClick={()=>setPreference('format',format)}>{format}h</button>)}
          <button aria-pressed={!!data.seconds} onClick={()=>setPreference('seconds',!data.seconds)}>Seconds</button>
          <button aria-pressed={!!data.chime} onClick={()=>setPreference('chime',!data.chime)}>Chime</button>
        </div></div>
        {error&&<p role="alert">{error}</p>}
      </section>}
      <style>{`

        .lantern-alley{position:absolute;pointer-events:auto;box-sizing:border-box;overflow:hidden;background:transparent;font:11px system-ui,sans-serif;width:254.55px;height:125px;--sign:#efc88d;--digit:#382b34;--date:#efd8a2;--interior:#e5ab71;--lantern:#d8815f;--core:#f5c888;--ground:#4c4d5a;--stone:#867367;--wire:#7e7073;--star:1}
        .lantern-alley[data-light=day]{--sign:#e4dfbd;--digit:#32474b;--date:#eee2c5;--interior:#849d9d;--lantern:#bc7564;--core:#d89777;--ground:#797671;--stone:#aaa28e;--wire:#766a66;--star:0}
        .lantern-alley[data-light=dusk]{--sign:#EBC398;--digit:#4A3440;--date:#ECD0A3;--interior:#D89171;--lantern:#C27166;--core:#F1B182;--ground:#645461;--stone:#9F7773;--wire:#978085;--star:.45}
        .lantern-alley .alley-face{appearance:none;display:block;width:100%;height:100%;padding:0;border:0;background:transparent;cursor:pointer;border-radius:7px}
        .lantern-alley .alley-face:focus-visible,.lantern-alley .alley-settings button:focus-visible{outline:2px solid #e4ad78;outline-offset:2px}
        .lantern-alley .alley-art{width:100%;height:100%;display:block;overflow:hidden}
        .lantern-alley .alley-halos{opacity:.91}
        .lantern-alley[data-light=dusk] .alley-halos{opacity:.68}
        .lantern-alley[data-light=day] .alley-halos{opacity:.34}
        .lantern-alley[data-light=day] .alley-window-light{opacity:.4}
        .lantern-alley .sign-paper{fill:var(--sign)}
        .lantern-alley .date-paper{fill:var(--date)}
        .lantern-alley .interior-light{fill:var(--interior)}
        .lantern-alley .lantern-shell{fill:var(--lantern)}
        .lantern-alley .lantern-core,.lantern-alley .colon-light{fill:var(--core)}
        .lantern-alley .ground-shadow{fill:var(--ground)}
        .lantern-alley .stone{fill:var(--stone)}
        .lantern-alley .alley-wire{stroke:var(--wire);stroke-width:1}
        .lantern-alley .alley-stars{opacity:var(--star)}
        .lantern-alley .shop-digits{fill:var(--digit);font:800 15px ui-monospace,SFMono-Regular,monospace;letter-spacing:1px}
        .lantern-alley .date-text{fill:#524149;font:700 7px ui-monospace,SFMono-Regular,monospace;letter-spacing:.35px}
        .lantern-alley .lantern-caption{font:750 6px ui-monospace,monospace;fill:#4d3239}
        .lantern-alley .ampm{font:800 4px system-ui;fill:#67464b}
        .lantern-alley .lantern-sway{transform-origin:0 0;animation:alley-sway 5s ease-in-out infinite alternate}
        .lantern-alley .alley-seconds .lantern-sway{animation-delay:-2.3s}
        .lantern-alley .lantern-core{animation:alley-light 6s steps(3,end) infinite alternate}
        .lantern-alley .colon-light{animation:alley-colon 2s steps(2,end) infinite alternate}
        .lantern-alley .twinkle-star{animation:alley-star 6s steps(3,end) infinite alternate}
        .lantern-alley .noren{transform-origin:46px 72px;animation:alley-cloth 5.8s ease-in-out infinite alternate}
        .lantern-alley .potted-leaves{animation:alley-leaves 5s steps(3,end) infinite alternate}
        .lantern-alley .tea-steam{animation:alley-steam 4.2s steps(6,end) infinite}
        .lantern-alley .cat-tail{transform-origin:176px 98px;animation:alley-tail 5s ease-in-out infinite alternate}
        .lantern-alley .mote{animation:alley-mote 8s steps(7,end) infinite alternate}
        .lantern-alley[data-light=day] .night-motes{display:none}
        .lantern-alley .street-rain-reflection{animation:alley-reflect 7s steps(4,end) infinite alternate}
        .lantern-alley .mote-one{animation:alley-drift-one 7s linear infinite}
        .lantern-alley .mote-two{animation:alley-drift-two 9s linear infinite}
        .lantern-alley .mote-three{animation:alley-drift-three 6s linear -3s infinite}
        .lantern-alley .shop-stock{animation:alley-stock-light 11s steps(1,end) infinite alternate}
        @keyframes alley-reflect{
        from{opacity:.54}
        to{opacity:1}}
        @keyframes alley-drift-one{
        0%,100%{opacity:.1;transform:translate(0,0)}
        30%{opacity:1;transform:translate(3px,-5px)}
        65%{opacity:.55;transform:translate(-2px,-10px)}}
        @keyframes alley-drift-two{
        0%,100%{opacity:.1;transform:translate(0,0)}
        35%{opacity:.7;transform:translate(-3px,3px)}
        70%{opacity:1;transform:translate(5px,7px)}}
        @keyframes alley-drift-three{
        0%,100%{opacity:.2;transform:translate(0,0)}
        40%{opacity:.95;transform:translate(-3px,-6px)}
        75%{opacity:.35;transform:translate(2px,-13px)}}
        @keyframes alley-stock-light{
        0%,91%,100%{opacity:1}
        94%{opacity:.72}}
        .lantern-alley[data-seconds=off] .alley-seconds{display:none}
        @keyframes alley-sway{
        from{transform:rotate(-3deg)}
        to{transform:rotate(4deg)}}
        @keyframes alley-light{
        0%,73%,100%{opacity:1}
        78%{opacity:.72}
        84%{opacity:.96}}
        @keyframes alley-colon{
        to{opacity:.72}}
        @keyframes alley-star{
        to{opacity:.34}}
        @keyframes alley-cloth{
        to{transform:skewX(2deg) scaleY(.94)}}
        @keyframes alley-leaves{
        to{transform:translateX(1px)}}
        @keyframes alley-steam{
        0%{transform:translateY(2px);opacity:.1}
        35%{opacity:.68}
        100%{transform:translate(3px,-6px);opacity:0}}
        @keyframes alley-tail{
        to{transform:rotate(-13deg)}}
        @keyframes alley-mote{
        to{transform:translate(5px,-6px);opacity:.3}}
        .lantern-alley .alley-settings{position:absolute;inset:5px 8px;overflow:auto;overscroll-behavior:contain;padding:4px 8px;border:1px solid #af826c;border-radius:7px;background:#eaddc1;color:#483940;box-shadow:0 4px 10px #2026338c;animation:alley-panel .18s ease-out}
        .lantern-alley .settings-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:3px}
        .lantern-alley .setting-row{display:flex;align-items:center;justify-content:space-between;gap:4px;margin:4px 0;font-size:9px}
        .lantern-alley .segmented{display:flex;gap:2px;padding:2px;background:#d6c3ad;border-radius:5px}
        .lantern-alley .alley-settings button{appearance:none;border:0;border-radius:4px;padding:2px 5px;background:#e8d9bf;color:inherit;font:650 9px system-ui;text-transform:capitalize;cursor:pointer;box-shadow:0 1px 0 #ae927e;transition:transform .22s cubic-bezier(.25,1.55,.55,1),background .15s}
        .lantern-alley .alley-settings button[aria-pressed=true]{background:#615064;color:#fff0d0;box-shadow:0 1px 0 #433649}
        .lantern-alley .alley-settings button:active{transform:translateY(1px);box-shadow:none}
        .lantern-alley .festoon,.lantern-alley .rain-curtain,.lantern-alley .alley-moon,.lantern-alley .roof-sparrow{display:none}
        .lantern-alley[data-light=night] .alley-moon,.lantern-alley[data-light=dusk] .alley-moon,.lantern-alley[data-light=day] .roof-sparrow{display:block}
        .lantern-alley[data-street=festival] .festoon,.lantern-alley[data-street=rain] .rain-curtain{display:block}
        .lantern-alley[data-street=rain] .alley-stars,.lantern-alley[data-street=rain] .alley-moon,.lantern-alley[data-street=rain] .night-motes{display:none}
        .lantern-alley[data-street=rain] .ground-shadow{fill:#3B4656}
        .lantern-alley[data-street=rain] .street-rain-reflection{opacity:.92;animation-duration:2.4s}
        .lantern-alley .festival-flag{transform-origin:center top;animation:alley-flag 2.7s ease-in-out infinite alternate}
        .lantern-alley .rain-drop{animation:alley-raindrop .95s steps(6,end) infinite}
        .lantern-alley .puddle-ripple{animation:alley-ripple 1.5s steps(5,end) infinite}
        .lantern-alley .shop-digits.flip-digit{animation:alley-tick .22s steps(4,end)}
        @keyframes alley-flag{
        from{transform:skewX(-9deg)}
        to{transform:skewX(10deg) scaleY(.8)}}
        @keyframes alley-raindrop{
        to{transform:translate(-5px,12px)}}
        @keyframes alley-ripple{
        0%{opacity:.2}
        50%{opacity:.85}
        100%{opacity:.18}}
        @keyframes alley-tick{
        from{opacity:.38;transform:translateY(-2px)}
        to{opacity:1;transform:translateY(0)}}
        .lantern-alley .hanging-sign{transform-origin:7.5px 3px;animation:alley-sign-sway 5.2s ease-in-out infinite alternate}
        .lantern-alley .tea-keeper{animation:alley-keeper 13s steps(1,end) infinite}
        .lantern-alley .book-keeper{animation:alley-keeper 17s steps(1,end) -7s infinite}
        .lantern-alley .window-cast-light{animation:alley-window-cast 7s steps(4,end) infinite alternate}
        .lantern-alley .passing-figure{animation:alley-walk 36s steps(88,end) infinite}
        .lantern-alley .figure-step{animation:alley-step .7s steps(2,end) infinite}
        .lantern-alley .roof-sparrow{animation:alley-sparrow 8s steps(1,end) infinite}
        .lantern-alley .alley-petals{display:none}
        .lantern-alley[data-light=day][data-street=quiet] .alley-petals,.lantern-alley[data-light=dusk][data-street=festival] .alley-petals{display:block}
        .lantern-alley .petal-a{animation:alley-petal 9s steps(14,end) infinite}
        .lantern-alley .petal-b{animation:alley-petal 11s steps(14,end) -4s infinite}
        .lantern-alley .gutter-drop{animation:alley-gutter .85s steps(6,end) infinite}
        .lantern-alley .alley-cat{animation:alley-cat-blink 9s steps(1,end) infinite}
        .lantern-alley[data-light=day] .window-cast-light{display:none}
        @keyframes alley-sign-sway{
        from{transform:rotate(-4deg)}
        to{transform:rotate(4deg)}}
        @keyframes alley-keeper{
        0%,58%,100%{transform:translateX(0)}
        61%{transform:translateX(3px)}
        65%,80%{transform:translateX(8px)}
        85%{transform:translateX(4px)}}
        @keyframes alley-window-cast{
        from{opacity:.57}
        to{opacity:1}}
        @keyframes alley-walk{
        0%,73%{transform:translateX(-18px)}
        98%,100%{transform:translateX(228px)}}
        @keyframes alley-step{
        50%{transform:translateX(1px)}}
        @keyframes alley-sparrow{
        0%,72%,100%{opacity:1}
        74%,82%{opacity:.5}
        75%,81%{opacity:0}}
        @keyframes alley-petal{
        0%{transform:translateY(-7px);opacity:.1}
        28%{opacity:.9}
        100%{transform:translate(12px,28px);opacity:.05}}
        @keyframes alley-gutter{
        to{transform:translateY(12px);opacity:.15}}
        @keyframes alley-cat-blink{
        0%,96%,100%{opacity:1}
        97%{opacity:.86}}
        .lantern-alley [hidden]{display:none!important}
        @keyframes alley-panel{
        from{opacity:.55;transform:translateY(2px)}}
        @media(prefers-reduced-motion:reduce){
        .lantern-alley *{animation:none!important;transition:none!important}
        .lantern-alley .tea-steam{opacity:.4}}

        .lantern-alley *{box-sizing:border-box}
        .lantern-alley .alley-drag{position:absolute;right:1px;top:0;z-index:2;padding:1px 3px;border:0;background:transparent;color:#d3aa86;opacity:0;cursor:grab}
        .lantern-alley:hover .alley-drag,.lantern-alley .alley-drag:focus-visible{opacity:1}
        .lantern-alley .alley-settings{z-index:3}
        .lantern-alley .alley-settings p{margin:3px 0;font-size:9px}
      `}</style>
    </section>
  </div>;
};
