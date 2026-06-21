
const ships=[{n:'Carrier',s:5},{n:'Battleship',s:4},{n:'Cruiser',s:3},{n:'Cruiser',s:3},{n:'Destroyer',s:2}];
let idx=0;
let h=true;

let placed=[];
let enemy=[];

let playerShots=[];
let aiShots=[];

let mode = "ai";

let player1Ships = [];
let player2Ships = [];

let player1Shots = [];
let player2Shots = [];

let player1HitsTaken = [];
let player2HitsTaken = [];

let player1MissesTaken = [];
let player2MissesTaken = [];

let phase = "menu";

let started=false;

function rotateShip(){h=!h;}

function make(id,click,hover){
 const b=document.getElementById(id); b.innerHTML=''; b.className='grid';
 for(let i=0;i<100;i++){
  let c=document.createElement('div');
  c.className='cell';
  c.dataset.i=i;
  if(click)c.onclick=()=>click(i);
  if(hover)c.onmouseover=()=>hover(i);
  b.appendChild(c);
 }
}
make('player',place,preview);
make('enemy',attack);

function startGame(){

 mode = document.getElementById('mode').value;


 idx=0;
 placed=[];
 enemy=[];
player1Ships=[];
player2Ships=[];
playerShots=[];
aiShots=[];

player1HitsTaken=[];
player2HitsTaken=[];

player1MissesTaken=[];
player2MissesTaken=[];

 started=false;

if(mode === "Human vs Human"){
   phase = "p1place";
}

 make('player',place,preview);
 make('enemy',attack);

 if(mode === "Human vs AI"){
   randomEnemy();
 }

 if(mode === "Human vs Human"){
   document.getElementById('status').innerText =
      'Player 1: Place Carrier (5)';
}else{
   document.getElementById('status').innerText =
      'Place: Carrier (5)';
}
}

function preview(i){
 if(started) return;
 drawPlayer();
 let len=ships[idx].s;
 for(let k=0;k<len;k++){
  let p=h?i+k:i+k*10;
  let c=document.querySelectorAll('#player .cell')[p];
  if(c) c.classList.add('preview');
 }
}

function drawPlayer(){

 document.querySelectorAll('#player .cell').forEach((c,n)=>{

   c.className='cell';

   if(mode === "Human vs AI"){

      if(placed.includes(n))
         c.classList.add('ship');

   }else{

      if(phase === "p1place" || phase === "p1turn"){

         if(player1Ships.includes(n))
            c.classList.add('ship');

      }

      if(phase === "p2place" || phase === "p2turn"){

         if(player2Ships.includes(n))
            c.classList.add('ship');

      }

     if(phase === "p1turn"){

   if(player1HitsTaken.includes(n))
      c.classList.add('hit');

   if(player1MissesTaken.includes(n))
      c.classList.add('miss');

}

if(phase === "p2turn"){

   if(player2HitsTaken.includes(n))
      c.classList.add('hit');

   if(player2MissesTaken.includes(n))
      c.classList.add('miss');

}

   }

 });

}

function place(i){

 if(started) return;

 let len=ships[idx].s;
 let cells=[];

 for(let k=0;k<len;k++){
  let p=h?i+k:i+k*10;

  if(p>=100) return;
  if(h && Math.floor(p/10)!=Math.floor(i/10)) return;
  if(mode === "Human vs AI"){
   if(placed.includes(p)) return;
}
else{
   if(phase === "p1place" && player1Ships.includes(p)) return;
   if(phase === "p2place" && player2Ships.includes(p)) return;
}

  cells.push(p);
 }

 if(mode === "Human vs AI"){
    placed.push(...cells);
 }
 else{
    if(phase === "p1place"){
        player1Ships.push(...cells);
    }
    else if(phase === "p2place"){
        player2Ships.push(...cells);
    }
 }

 drawPlayer();

 idx++;

 if(idx>=ships.length){

   if(mode === "Human vs Human" && phase === "p1place"){

      phase = "p2place";
      idx = 0;

      document.getElementById('player').innerHTML = '';

      make('player',place,preview);

      document.getElementById('status').innerText =
         'Player 2: Place Carrier (5)';

      return;
   }

   started=true;

if(mode === "Human vs Human"){

   phase = "p1turn";

   document.getElementById('status').innerText =
      'Player 1 Turn';
document.querySelectorAll('#player .cell')
   .forEach(c => c.className = 'cell');

drawEnemyBoard();

}else{

   document.getElementById('status').innerText =
      'Battle Started!';

}

}else{

   if(mode === "Human vs Human"){

      if(phase === "p1place"){
         document.getElementById('status').innerText =
            'Player 1: Place '+ships[idx].n+' ('+ships[idx].s+')';
      }

      if(phase === "p2place"){
         document.getElementById('status').innerText =
            'Player 2: Place '+ships[idx].n+' ('+ships[idx].s+')';
      }

   }else{

      document.getElementById('status').innerText =
         'Place: '+ships[idx].n+' ('+ships[idx].s+')';

   }

}


}

function canPlaceEnemy(start,len,horizontal){
 let cells=[];

 for(let k=0;k<len;k++){
   let p=horizontal ? start+k : start+k*10;

   if(p>=100) return null;

   if(horizontal &&
      Math.floor(p/10)!==Math.floor(start/10))
      return null;

   if(enemy.includes(p))
      return null;

   cells.push(p);
 }

 return cells;
}

function randomEnemy(){

 enemy=[];

 for(let ship of ships){

   let placedShip=false;

   while(!placedShip){

     let horizontal=Math.random()<0.5;
     let start=Math.floor(Math.random()*100);

     let cells=canPlaceEnemy(
       start,
       ship.s,
       horizontal
     );

     if(cells){
       enemy.push(...cells);
       placedShip=true;
     }

   }

 }

}

function attack(i){

 if(!started) return;

 if(mode === "Human vs AI"){

   if(playerShots.includes(i)) return;
   playerShots.push(i);

}else{

   if(phase === "p1turn"){
      if(player1Shots.includes(i)) return;
      player1Shots.push(i);
   }

   if(phase === "p2turn"){
      if(player2Shots.includes(i)) return;
      player2Shots.push(i);
   }

}

 let c=document.querySelectorAll('#enemy .cell')[i];

 let hit = false;

if(mode === "Human vs AI"){

   hit = enemy.includes(i);

}else{

   if(phase === "p1turn"){
      hit = player2Ships.includes(i);
   }

   if(phase === "p2turn"){
      hit = player1Ships.includes(i);
   }

}

if(hit){

   c.classList.add('hit');

   if(mode === "Human vs Human"){

      if(phase === "p1turn"){
         player2HitsTaken.push(i);
      }

      if(phase === "p2turn"){
         player1HitsTaken.push(i);
      }

      drawPlayer();
   }

   document.getElementById('status').innerText='Hit!';
}else{

   c.classList.add('miss');

   if(mode === "Human vs Human"){

      if(phase === "p1turn"){
         player2MissesTaken.push(i);
      }

      if(phase === "p2turn"){
         player1MissesTaken.push(i);
      }

      drawPlayer();
   }

   document.getElementById('status').innerText='Miss!';
}

if(mode === "Human vs Human"){

   if(checkWin()) return;

   if(phase === "p1turn"){

   phase = "p2turn";

   drawPlayer();
   drawEnemyBoard();

   document.getElementById('status').innerText =
      'Player 2 Turn';

   alert("Pass device to Player 2");

}
else if(phase === "p2turn"){

   phase = "p1turn";

   drawPlayer();
   drawEnemyBoard();

   document.getElementById('status').innerText =
      'Player 1 Turn';

   alert("Pass device to Player 1");

}

   return;
}

if(checkWin()) return;

if(mode === "Human vs AI"){
   aiTurn();
}
}

function aiTurn(){

 let shot;

 do{
   shot=Math.floor(Math.random()*100);
 }while(aiShots.includes(shot));

 aiShots.push(shot);

 let playerCell=
   document.querySelectorAll('#player .cell')[shot];

 if(placed.includes(shot)){
   playerCell.classList.add('hit');
 }else{
   playerCell.classList.add('miss');

 }

checkWin();

}

function checkWin(){

if(mode === "Human vs Human"){

   let p1Hits = 0;

   for(let cell of player2Ships){
      if(player1Shots.includes(cell)){
         p1Hits++;
      }
   }

   if(p1Hits === player2Ships.length){
      document.getElementById('status').innerText =
         '🏆 Player 1 Wins!';
      started = false;
      return true;
   }

   let p2Hits = 0;

   for(let cell of player1Ships){
      if(player2Shots.includes(cell)){
         p2Hits++;
      }
   }

   if(p2Hits === player1Ships.length){
      document.getElementById('status').innerText =
         '🏆 Player 2 Wins!';
      started = false;
      return true;
   }

   return false;
}

  let playerHits = 0;

  for(let cell of enemy){
    if(playerShots.includes(cell)){
      playerHits++;
    }
  }

  if(mode === "Human vs AI" &&
   playerHits === enemy.length){
    document.getElementById('status').innerText =
      '🏆 You Win!';
    started = false;
    return true;
  }

  let aiHits = 0;

  for(let cell of placed){
    if(aiShots.includes(cell)){
      aiHits++;
    }
  }

  if(mode === "Human vs AI" &&
   aiHits === placed.length){
    document.getElementById('status').innerText =
      '💀 AI Wins!';
    started = false;
    return true;
  }

  return false;
}

function drawEnemyBoard(){
   // redraw enemy grid from player1Shots or player2Shots
}

function drawEnemyBoard(){

   let cells =
      document.querySelectorAll('#enemy .cell');

   cells.forEach(c => c.className = 'cell');

   if(phase === "p1turn"){

      for(let shot of player1Shots){

         if(player2Ships.includes(shot))
            cells[shot].classList.add('hit');
         else
            cells[shot].classList.add('miss');

      }

   }

   if(phase === "p2turn"){

      for(let shot of player2Shots){

         if(player1Ships.includes(shot))
            cells[shot].classList.add('hit');
         else
            cells[shot].classList.add('miss');

      }

   }

}

startGame();
