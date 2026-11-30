// WANDY - shared magic
function makeLayer(cls, count, maker){
  const el=document.querySelector(cls); if(!el) return;
  for(let i=0;i<count;i++){ const s=document.createElement('span'); maker(s,i); el.appendChild(s); }
}
makeLayer('.bg-hearts',16,s=>{ s.textContent=['💗','💖','💕','🤍'][Math.floor(Math.random()*4)]; s.style.left=Math.random()*100+'%'; s.style.animationDuration=(9+Math.random()*10)+'s'; s.style.animationDelay=(Math.random()*8)+'s'; s.style.fontSize=(14+Math.random()*22)+'px'; });
makeLayer('.petals',14,s=>{ s.style.left=Math.random()*100+'%'; s.style.animationDuration=(10+Math.random()*10)+'s'; s.style.animationDelay=(Math.random()*8)+'s'; });
makeLayer('.sparkles',26,s=>{ s.style.left=Math.random()*100+'%'; s.style.top=Math.random()*100+'%'; s.style.animationDelay=(Math.random()*2)+'s'; });

// Music - soft romantic melody via WebAudio (no external file needed, respects autoplay rules)
let audioCtx=null, musicTimer=null, musicOn=false;
const notes=[523.25,587.33,659.25,783.99,659.25,587.33,523.25,440,493.88,523.25];
let ni=0;
function playNote(f){
  if(!audioCtx) return;
  const o=audioCtx.createOscillator(), g=audioCtx.createGain();
  o.type='sine'; o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.12,audioCtx.currentTime+0.08);
  g.gain.exponentialRampToValueAtTime(0.0001,audioCtx.currentTime+1.1);
  o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime+1.2);
}
function startMusic(){
  if(musicOn) return;
  try{
    audioCtx = audioCtx || new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==='suspended') audioCtx.resume();
    musicOn=true; sessionStorage.setItem('wandyMusic','1');
    playNote(notes[0]);
    musicTimer=setInterval(()=>{ ni=(ni+1)%notes.length; playNote(notes[ni]); },650);
    updateMusicBtn();
  }catch(e){}
}
function stopMusic(){ musicOn=false; sessionStorage.removeItem('wandyMusic'); if(musicTimer) clearInterval(musicTimer); updateMusicBtn(); }
function updateMusicBtn(){ const b=document.getElementById('musicBtn'); if(b) b.textContent=musicOn?'🎵':'🔇'; }
document.addEventListener('DOMContentLoaded',()=>{
  const b=document.getElementById('musicBtn');
  if(b) b.addEventListener('click',()=> musicOn?stopMusic():startMusic());
  if(sessionStorage.getItem('wandyMusic')==='1'){
    // browsers require a gesture - start on first click anywhere
    const once=()=>{ startMusic(); document.removeEventListener('click',once); };
    document.addEventListener('click',once);
  }
  // reveal on scroll
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); }),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
});

// Heart explosion + go to memory page
function heartBurst(x,y){
  for(let i=0;i<90;i++){
    const p=document.createElement('div'); p.className='particle'; p.textContent=['💗','💖','✨','💕','🌸'][Math.floor(Math.random()*5)];
    p.style.left=x+'px'; p.style.top=y+'px';
    const ang=Math.random()*Math.PI*2, dist=90+Math.random()*340;
    p.style.setProperty('--x',Math.cos(ang)*dist+'px'); p.style.setProperty('--y',Math.sin(ang)*dist-80+'px');
    p.style.fontSize=(12+Math.random()*22)+'px'; document.body.appendChild(p); setTimeout(()=>p.remove(),1500);
  }
}
const bigHeart=document.getElementById('bigHeart');
if(bigHeart){
  bigHeart.addEventListener('click',e=>{
    const r=bigHeart.getBoundingClientRect(); heartBurst(r.left+r.width/2,r.top+r.height/2);
    startMusic();
    bigHeart.style.transform='scale(1.35)';
    setTimeout(()=>{ window.location.href='memory.html'; },1450);
  });
}

// Video custom controls
const vid=document.getElementById('memoryVideo');
if(vid){
  const toggle=document.getElementById('playToggle');
  const mute=document.getElementById('muteToggle');
  if(toggle) toggle.addEventListener('click',()=>{ if(vid.paused){vid.play(); toggle.textContent='⏸ Pause';} else {vid.pause(); toggle.textContent='▶ Play';} });
  vid.addEventListener('play',()=>{ if(toggle) toggle.textContent='⏸ Pause'; });
  vid.addEventListener('pause',()=>{ if(toggle) toggle.textContent='▶ Play'; });
  if(mute) mute.addEventListener('click',()=>{ vid.muted=!vid.muted; mute.textContent=vid.muted?'🔇 Unmute':'🔊 Sound On'; });
}

// Envelope
const env=document.getElementById('envelope');
if(env){ env.addEventListener('click',()=>{ env.classList.toggle('open'); const h=document.getElementById('envHint'); if(h) h.textContent=env.classList.contains('open')?'Tap again to close 💌':'Tap the envelope to open 💌'; }); }
