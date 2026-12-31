// Six independent, offline games. State is JSON serializable.
const W=14,H=10, dirs={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const shapes=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[0,1,1],[1,1,0]],[[1,1,0],[0,1,1]]];
const rand=n=>Math.floor(Math.random()*n);
const matrix=(w,h,v=0)=>Array.from({length:h},()=>Array(w).fill(v));
function food(s){const empty=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!s.snake.some(p=>p[0]===x&&p[1]===y))empty.push([x,y]);return empty.length?empty[rand(empty.length)]:null;}
function piece(){const i=rand(shapes.length);return {shape:shapes[i].map(r=>r.slice()),x:3,y:0,id:i+1};}
function newGame(id){
 if(id==='snake'){const s={id,snake:[[5,5],[4,5],[3,5]],dir:'right',next:'right',score:0};s.food=food(s);return s;}
 if(id==='blocks')return {id,board:matrix(10,16),piece:piece(),ticks:0,score:0};
 if(id==='2048'){const s={id,board:matrix(4,4),score:0};spawnTile(s);spawnTile(s);return s;}
 if(id==='mines')return {id,board:matrix(9,9).map(row=>row.map(()=>({mine:false,open:false,flag:false,n:0}))),ready:false,score:0};
 if(id==='paddle')return {id,x:7,y:6,dx:1,dy:-1,paddle:6,score:0};
 if(id==='memory')return {id,sequence:[rand(4)],index:0,phase:'show',tick:0,score:0,lit:-1};
 throw Error('Unknown game');
}
function spawnTile(s){const empty=[];s.board.forEach((r,y)=>r.forEach((v,x)=>{if(!v)empty.push([x,y]);}));if(empty.length){const [x,y]=empty[rand(empty.length)];s.board[y][x]=Math.random()<.9?2:4;}}
function fits(board,p){return p.shape.every((r,y)=>r.every((v,x)=>!v||p.x+x>=0&&p.x+x<10&&p.y+y>=0&&p.y+y<16&&!board[p.y+y][p.x+x]));}
function dropBlock(s){let p=s.piece,n={...p,y:p.y+1};if(fits(s.board,n)){s.piece=n;return;}
 p.shape.forEach((r,y)=>r.forEach((v,x)=>{if(v)s.board[p.y+y][p.x+x]=p.id;}));
 const kept=s.board.filter(r=>r.some(v=>!v)),lines=16-kept.length;
 while(kept.length<16)kept.unshift(Array(10).fill(0));s.board=kept;s.score+=lines*100;s.piece=piece();if(!fits(s.board,s.piece))s.over=true;
}
function slide(s,dir){
 const old=JSON.stringify(s.board);const b=matrix(4,4);
 for(let i=0;i<4;i++){
  const coords=Array.from({length:4},(_,j)=>dir==='left'?[j,i]:dir==='right'?[3-j,i]:dir==='up'?[i,j]:[i,3-j]);
  const values=coords.map(([x,y])=>s.board[y][x]).filter(Boolean),out=[];
  for(let j=0;j<values.length;j++){if(values[j]===values[j+1]){out.push(values[j]*2);s.score+=values[j]*2;j++;}else out.push(values[j]);}
  coords.forEach(([x,y],j)=>b[y][x]=out[j]||0);
 }
 s.board=b;if(old!==JSON.stringify(b))spawnTile(s);
 const flat=b.flat();if(!flat.includes(0)&&!b.some((r,y)=>r.some((v,x)=>v===b[y]?.[x+1]||v===b[y+1]?.[x])))s.over=true;
}
function mineClick(s,x,y,flag){
 if(x<0||x>=9||y<0||y>=9)return;const cell=s.board[y][x];if(cell.open)return;
 if(flag){cell.flag=!cell.flag;return;}if(cell.flag)return;
 if(!s.ready){
  let placed=0;while(placed<10){const a=rand(9),b=rand(9);if(Math.abs(a-x)<=1&&Math.abs(b-y)<=1||s.board[b][a].mine)continue;s.board[b][a].mine=true;placed++;}
  s.ready=true;s.board.forEach((r,b)=>r.forEach((c,a)=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(s.board[b+j]?.[a+i]?.mine)c.n++;}));
 }
 if(cell.mine){cell.open=true;s.over=true;return;}
 function reveal(a,b){const c=s.board[b]?.[a];if(!c||c.open||c.flag||c.mine)return;c.open=true;s.score++;if(!c.n)for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)reveal(a+i,b+j);}
 reveal(x,y);if(s.score===71){s.over=true;s.won=true;}
}
function step(state,input='tick'){
 const s=JSON.parse(JSON.stringify(state));if(s.over)return s;
 if(s.id==='snake'){
  if(dirs[input]){const a=dirs[s.dir],b=dirs[input];if(a[0]!==-b[0]||a[1]!==-b[1])s.next=input;return s;}
  if(input!=='tick')return s;s.dir=s.next;const [dx,dy]=dirs[s.dir],head=[s.snake[0][0]+dx,s.snake[0][1]+dy],eat=s.food&&head[0]===s.food[0]&&head[1]===s.food[1];
  if(head[0]<0||head[0]>=W||head[1]<0||head[1]>=H||s.snake.slice(0,eat?undefined:-1).some(p=>p[0]===head[0]&&p[1]===head[1])){s.over=true;return s;}
  s.snake.unshift(head);if(eat){s.score++;s.food=food(s);if(!s.food){s.over=true;s.won=true;}}else s.snake.pop();
 } else if(s.id==='blocks'){
  let p=s.piece;
  if(input==='left'||input==='right'){const n={...p,x:p.x+(input==='left'?-1:1)};if(fits(s.board,n))s.piece=n;}
  if(input==='rotate'){const shape=Array.from({length:p.shape[0].length},(_,y)=>Array.from({length:p.shape.length},(_,x)=>p.shape[p.shape.length-1-x][y]));const n={...p,shape};if(fits(s.board,n))s.piece=n;}
  if(input==='down')dropBlock(s);
  if(input==='tick'&&++s.ticks%4===0)dropBlock(s);
 } else if(s.id==='2048'){if(dirs[input])slide(s,input);}
 else if(s.id==='mines'){if(typeof input==='object')mineClick(s,input.x,input.y,input.flag);}
 else if(s.id==='paddle'){
  if(input==='left'||input==='right')s.paddle=Math.max(0,Math.min(11,s.paddle+(input==='left'?-1:1)));
  if(input==='tick'){let x=s.x+s.dx,y=s.y+s.dy;if(x<0||x>=14){s.dx*=-1;x=s.x+s.dx;}if(y<0){s.dy=1;y=0;}
   if(y>=9&&s.dy>0){if(x>=s.paddle&&x<s.paddle+3){s.dy=-1;y=8;s.score++;}else{s.over=true;return s;}}s.x=x;s.y=y;}
 } else if(s.id==='memory'){
  if(input==='tick'&&s.phase==='show'){s.tick++;const index=Math.floor(s.tick/4);s.lit=s.tick%4<2?(s.sequence[index]??-1):-1;if(index>=s.sequence.length){s.phase='input';s.lit=-1;s.index=0;}}
  else if(typeof input==='number'&&s.phase==='input'){if(input!==s.sequence[s.index])s.over=true;else if(++s.index===s.sequence.length){s.score++;s.sequence.push(rand(4));s.phase='show';s.tick=0;s.lit=-1;}}
 }
 return s;
}
function screen(s){
 let b;
 if(s.id==='snake'){b=matrix(W,H);s.snake.forEach(([x,y],i)=>b[y][x]=i?1:2);if(s.food)b[s.food[1]][s.food[0]]=3;}
 else if(s.id==='blocks'){b=s.board.map(r=>r.slice());const p=s.piece;p.shape.forEach((r,y)=>r.forEach((v,x)=>{if(v&&b[p.y+y])b[p.y+y][p.x+x]=p.id;}));}
 else if(s.id==='2048')return s.board.map(r=>r.map(v=>({v:v?Math.min(7,Math.log2(v)):0,text:v||''})));
 else if(s.id==='mines')return s.board.map(r=>r.map(c=>({v:c.open?1:0,text:c.flag?'⚑':c.open?(c.mine?'✹':c.n||''):''})));
 else if(s.id==='paddle'){b=matrix(W,H);b[s.y][s.x]=3;for(let x=s.paddle;x<s.paddle+3;x++)b[9][x]=1;}
 else if(s.id==='memory')return [[0,1],[2,3]].map(r=>r.map(v=>({v:s.lit===v?3:1,text:v+1})));
 return b.map(r=>r.map(v=>({v,text:''})));
}
module.exports={newGame,step,screen};
