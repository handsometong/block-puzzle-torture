const board = document.querySelector('#play-board');
const message = document.querySelector('#demo-message');
const count = document.querySelector('#fill-count');
const rack = document.querySelector('#piece-rack');
const reset = document.querySelector('#reset-demo');
const bin = document.querySelector('#bin-button');
const year = document.querySelector('#year');
const menu = document.querySelector('.menu-btn');
const nav = document.querySelector('.main-nav');

let filled = 0;
let pieces = 3;
function buildBoard(){
  board.innerHTML = '';
  for(let i=0;i<16;i++){const cell=document.createElement('i'); board.appendChild(cell)}
  filled=0; pieces=3; updateStatus();
}
function updateStatus(){
  count.textContent = `${String(filled).padStart(2,'0')} / 16 CELLS`;
  message.textContent = filled >= 16 ? 'Tray full. Bin the evidence.' : `${pieces} piece${pieces===1?'':'s'} waiting for a home.`;
  if(filled>=16){message.style.color='var(--coral)'} else message.style.color='';
}
function place(cells, button){
  const slots=[...board.querySelectorAll('i:not(.filled)')];
  const amount=Math.min(Number(cells), slots.length);
  slots.slice(0,amount).forEach(cell=>cell.classList.add('filled'));
  filled+=amount; pieces=Math.max(0,pieces-1); button.disabled=true; button.style.opacity='.25'; updateStatus();
}
rack.querySelectorAll('.demo-piece').forEach(button=>button.addEventListener('click',()=>place(button.dataset.cells,button)));
bin.addEventListener('click',()=>{if(pieces){pieces=0; message.textContent='Leftovers binned. Morally complicated.'; message.style.color='var(--lime)'; [...rack.querySelectorAll('.demo-piece')].forEach(b=>{b.disabled=true;b.style.opacity='.18'})}else{message.textContent='The bin is empty. Suspicious.'}});
reset.addEventListener('click',()=>{buildBoard();rack.querySelectorAll('.demo-piece').forEach(b=>{b.disabled=false;b.style.opacity='1'})});
year.textContent=new Date().getFullYear();
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('mobile-open',!open)});
buildBoard();
