const screens = [...document.querySelectorAll('.screen')];
const skip = document.getElementById('skip');
const notice = document.getElementById('notice');
let timers = [];
function clearTimers(){timers.forEach(clearTimeout);timers=[]}
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));}
function runIntro(){
  clearTimers(); show('intro-ms'); skip.style.display='block';
  timers.push(setTimeout(()=>show('intro-sp'),2600));
  timers.push(setTimeout(()=>{show('home');skip.style.display='none';},5200));
}
function finishIntro(){clearTimers();show('home');skip.style.display='none';}
skip.addEventListener('click',finishIntro);
document.querySelectorAll('.mode-card').forEach(btn=>btn.addEventListener('click',()=>{
  const mode=btn.dataset.mode;
  notice.textContent=mode==='street'?'Naija Street Football is next in development.':'Professional Football is next in development.';
  notice.classList.add('show');setTimeout(()=>notice.classList.remove('show'),2300);
}));
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
if(screen.orientation && screen.orientation.lock){screen.orientation.lock('landscape').catch(()=>{});}
runIntro();
