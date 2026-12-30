// a tiny table for the front page: four guests, four chairs in a row, one way to keep the peace
(()=>{
const $=i=>document.getElementById(i),G={gran:'Gran',boss:'Mr Grump',cat:'The cat',dog:'The dog'};
const seats=[...document.querySelectorAll('.seat')],btns=[...document.querySelectorAll('.guest')],at=[null,null,null,null];
let pick=null,done=false;
const next=(a,b)=>Math.abs(at.indexOf(a)-at.indexOf(b))===1;
const say=t=>{$('say').textContent=t};
function draw(face={}){
  seats.forEach((s,i)=>{const w=at[i],im=s.querySelector('.who');im.hidden=!w;if(w)im.src=`img/${w}_${face[w]||'calm'}.webp`;
    s.classList.toggle('mad',face[w]==='angry');s.classList.toggle('can',!!pick&&!done);
    s.setAttribute('aria-label',`Chair ${i+1}, ${w?G[w]:'empty'}`)});
  btns.forEach(b=>{b.setAttribute('aria-pressed',b.dataset.g===pick);b.classList.toggle('in',at.includes(b.dataset.g)&&b.dataset.g!==pick)})}
function check(){
  const f={};let why='';
  if(next('gran','boss')){f.gran=f.boss='angry';why='Gran: "He only talks about work!" Move one of them.'}
  if(next('dog','cat')){f.dog=f.cat='angry';why=why||'The cat and the dog have started. Move one of them.'}
  if(!next('cat','gran')){f.cat='angry';why=why||'The cat wants to be next to Gran.'}
  if(!why){for(const k in G)f[k]='happy';done=true;$('again').hidden=false}
  pick=null;draw(f);say(why||'A lovely dinner! Nobody threw anything.')}
btns.forEach(b=>b.onclick=()=>{if(done)return;pick=pick===b.dataset.g?null:b.dataset.g;draw();say(pick?`Now pick a chair for ${G[pick].replace('The','the')}.`:'Pick a guest, then pick a chair.')});
seats.forEach((s,i)=>s.onclick=()=>{if(done)return;
  if(!pick){if(at[i]){pick=at[i];draw();say(`Now pick a chair for ${G[pick].replace('The','the')}.`)}return}
  const from=at.indexOf(pick),old=at[i];if(from>=0)at[from]=old!==pick?old:pick;at[i]=pick;pick=null;
  if(at.every(Boolean))check();else{draw();say('Who is next?')}});
$('again').onclick=()=>{at.fill(null);done=false;pick=null;$('again').hidden=true;draw();say('Pick a guest, then pick a chair.')};
draw();
})();
