/* =====================================================================
   24th Birthday Keepsake — app.js  v3
   Christine Joy Z. Comaingking × Justine Dave Aguirre
   ===================================================================== */
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ── Chapter data ─────────────────────────────────────────────────── */
const CHAPTERS = [
  { title:'Where It All Started — Our Very First Picture ♡',
    body:'The beginning of us lives in all those firsts — that night by the illuminated fountain, the first plans, the first photos, the first time an ordinary evening felt like the best night of my life simply because you were there. I didn\'t know then how many favorite memories would follow, but I already knew I wanted to keep making them with you.',
    img:'./media/photos/first_pic.jpg', label:'OUR VERY FIRST PICTURE' },
  { title:'Sunny afternoon grins on the grass',
    body:'A warm, sunny afternoon sitting side by side on the grassy hillside, your black sunglasses on and that bright, effortless smile lighting up the whole frame. No grand plans needed — just fresh air, painted rocks behind us, and the simple joy of being close to you.',
    img:'media/photos/photo-07.jpg', label:'SUNNY AFTERNOON · PARK HILLSIDE' },
  { title:'Our simple outdoor pizza picnic',
    body:'An open pizza box between us on the outdoor bench, crispy snacks on the side, and a helmet resting nearby. Even a laid-back food stop in the park turns into one of my favorite dates when we are sharing every slice and laughing together.',
    img:'media/photos/photo-21.jpg', label:'OUTDOOR PICNIC · PIZZA DATE' },
  { title:'Greenery, palms, and your gentle smile',
    body:'Standing together by the silver railing with lush green hills and palm trees behind us, your head resting softly against my shoulder. I love how every bright, ordinary day out with you feels like a memory worth framing.',
    img:'media/photos/photo-01.jpg', label:'DAY OUT · TROPICAL GREENERY' },
  { title:'Shaded porch and candid sweetness',
    body:'Tucked under the shade of a quiet cottage porch with green gardens behind us, you leaning in close with your hand on your cheek and that soft, candid smile. Everything feels calm and natural when I am sitting shoulder to shoulder with you.',
    img:'media/photos/photo-25.jpg', label:'SHADED PORCH · CANDID MOMENT' },
  { title:'Above the bay, right where you belong',
    body:'Standing high on the grassy ridge overlooking the calm bay and coastline under a wide sky — yet my favorite view in the whole frame is still you. Here is to every horizon still waiting for us, hand in hand.',
    img:'media/photos/photo-18.jpg', label:'SCENIC OVERLOOK · TO BE CONTINUED' },
];

const REASONS = [
  'The way your smile makes my whole day softer the moment I see it.',
  'Your kind heart — especially in the small, unnoticed moments.',
  'How you turn the most ordinary afternoon into a favorite memory.',
  'Your laugh. The sound I would choose to hear on repeat, forever.',
  'The way you show up completely for the people you love.',
  'Your quiet strength — the kind you don\'t even notice in yourself.',
  'How safe and completely at home I feel when I am beside you.',
  'The thoughtful little gestures you do without thinking.',
  'The way you inspire me to grow into someone better every day.',
  'Your beautiful, wonderfully unique way of seeing the world.',
  'How you can make a simple date feel like the best night of my life.',
  'Your patience with me — including my very questionable jokes.',
  'The way you keep dreaming, even when it takes courage to.',
  'How you make every room warmer simply by walking into it.',
  'Your honesty, your softness, and your beautiful realness.',
  'The silly, private moments that belong only to us.',
  'How proud I feel every time I watch you just being yourself.',
  'Your hugs that make everything that was loud go quiet.',
  'The calm you carry — and how gently you share it with me.',
  'How you remember the small details that matter most to me.',
  'Your brave heart and the way you keep going no matter what.',
  'The future feels brighter whenever I picture it with you in it.',
  'You are my best friend and my absolute favorite person on earth.',
  'Simply because you are you, Christine Joy — and that is everything.',
];

const CAPTIONS = [
  'A little piece of my favorite day',
  'Your smile, saved for later',
  'Just us, right where we belong',
  'A moment I would happily relive',
  'The kind of day that stays with me',
  'My favorite view, always',
  'Little adventures, big feelings',
  'A lovely day with my lovely girl',
  'Us, making another memory',
  'A soft little forever',
  'The happiest place is beside you',
  'A memory tucked into my heart',
  'One for our scrapbook',
  'My palangga, my person',
  'More chapters, please',
  'The world got brighter here',
  'A moment made of sunshine',
  'My favorite company',
  'You make everything sweeter',
  'A day I want to remember',
  'My favorite kind of together',
  'A memory I keep coming back to',
  'Always glad it is you',
  'One little piece of our story',
  'The best is still ahead',
  'My whole heart, in one frame',
  'A day with you is a good day',
  'A tiny forever',
  'Still choosing this, always',
];

const VIDEO_CAPTIONS = [
  'A little movie of us ♡',
  'Moving memories, just for you',
  'Our story in motion',
  'A moment worth replaying',
];

const NOTES = [
  'You make even the quiet days feel like a gift. ♡',
  'I am so proud of you — on the big days and all the small ones.',
  'You are my favorite hello and my safest, warmest place.',
  'Your smile is still one of my absolute favorite things.',
  'No matter how today went, you are deeply, completely loved.',
  'I choose you today, and all the ordinary days that come after.',
  'You make the world kinder just by being in it, palangga.',
  'Your dreams matter to me. I will cheer for every single one — always. ♡',
  'Take a breath, my love. You do not have to do it all at once.',
  'I would find my way back to you in every version of this life.',
  'You are enough, exactly as you are, right now, today.',
  'Happy birthday, palangga nako. My whole heart is yours. ♡',
  'My future nurse — I am already so proud of you. Keep going. ♡',
  'Eat on time, rest well, be healthy always, palangga. I need you here. ♡',
  'Ug unta sa 24, dli na kaayo mag minaldita ha 😄 — pero palangga gihapon tika pirmi!',
  'Every late night you studied was worth it. I see all your hard work, and I am proud.',
];

/* ===================================================================
   PHOTO LOADER + SHUFFLE
=================================================================== */
let photos = [];
let heroPhotos = { center: null, left: null, right: null };

function shuffleArray(arr) {
  // Fisher-Yates in-place shuffle
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

async function loadPhotos() {
  try {
    const r = await fetch('media/photos/manifest.json');
    if (r.ok) {
      const data = await r.json();
      if (Array.isArray(data) && data.length) photos = data;
    }
  } catch (_) {}

  if (!photos.length) {
    photos = [];
    for (let i = 1; i <= 31; i++) {
      photos.push({
        src: `media/photos/photo-${String(i).padStart(2,'0')}.jpg`,
        caption: `Memory ${i}`,
        type: 'couple',
        hero: null,
      });
    }
  }

  // Extract hero assignments from manifest
  photos.forEach(p => {
    if (p.hero === 'center') heroPhotos.center = p;
    else if (p.hero === 'left')  heroPhotos.left   = p;
    else if (p.hero === 'right') heroPhotos.right  = p;
  });
  // Fallback hero assignments if manifest didn't include them
  if (!heroPhotos.center) heroPhotos.center = photos.find(p => p.type === 'solo') || photos[0];
  if (!heroPhotos.left)   heroPhotos.left   = photos.find(p => p.type === 'couple') || photos[1] || photos[0];
  if (!heroPhotos.right)  heroPhotos.right  = photos.find(p => p.type === 'couple' && p !== heroPhotos.left) || photos[2] || photos[0];

  return photos;
}

/* VIDEO LOADER — scans media/videos/ via manifest if present */
let videos = [];
async function loadVideos() {
  try {
    const r = await fetch('media/videos/manifest.json');
    if (r.ok) {
      const data = await r.json();
      if (Array.isArray(data) && data.length) videos = data;
    }
  } catch (_) {}
  return videos;
}

/* ===================================================================
   WEB AUDIO ENGINE
=================================================================== */



/* ===================================================================
   DEDICATED AUDIO ENGINE — "Happy Birthday My Love ❤️"
   Primary: ./media/audio/happy-birthday-my-love.mp3 (looping HTML5 <audio>)
   Fallback: YouTube IFrame Player API (wk9_1j3937s)
   =================================================================== */
const SONG_TITLE = 'Happy Birthday My Love ❤️';
const YT_VIDEO_ID = 'wk9_1j3937s';
let localAudio = null;
let ytPlayer = null;
let ytReady = false;
let musicPlaying = false;
let volumeLevel = 0.30;

function getLocalAudio() {
  if (!localAudio) {
    localAudio = new Audio('./media/audio/happy-birthday-my-love.mp3');
    localAudio.loop = true;
    localAudio.preload = 'auto';
  }
  localAudio.volume = volumeLevel;
  return localAudio;
}

function loadYouTubeIframe() {
  if (ytPlayer || document.getElementById('yt-hidden-player')) return;
  const div = document.createElement('div');
  div.id = 'yt-hidden-player';
  div.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;bottom:0;left:0;';
  document.body.appendChild(div);
  if (!window.YT || !window.YT.Player) {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
    window.onYouTubeIframeAPIReady = createYTPlayer;
  } else {
    createYTPlayer();
  }
}

function createYTPlayer() {
  ytPlayer = new YT.Player('yt-hidden-player', {
    height: '1',
    width: '1',
    videoId: YT_VIDEO_ID,
    playerVars: { autoplay: 0, loop: 1, playlist: YT_VIDEO_ID, controls: 0 },
    events: {
      onReady: e => {
        ytReady = true;
        e.target.setVolume(Math.round(volumeLevel * 100));
        if (musicPlaying && (!localAudio || localAudio.paused)) {
          e.target.playVideo();
        }
      },
      onStateChange: e => {
        if (e.data === YT.PlayerState.ENDED && musicPlaying) e.target.playVideo();
      }
    }
  });
}

function applyVolume(level) {
  volumeLevel = Math.max(0, Math.min(1, level));
  if (localAudio) localAudio.volume = volumeLevel;
  if (ytPlayer && ytReady && typeof ytPlayer.setVolume === 'function') {
    ytPlayer.setVolume(Math.round(volumeLevel * 100));
  }
}

async function startMusic() {
  const titleEl = $('#track-title');
  if (titleEl) titleEl.textContent = SONG_TITLE;

  try {
    const audio = getLocalAudio();
    await audio.play();
  } catch (_) {
    loadYouTubeIframe();
    if (ytPlayer && ytReady && typeof ytPlayer.playVideo === 'function') {
      ytPlayer.playVideo();
    }
  }

  musicPlaying = true;
  $('#music-pill').classList.add('playing');
  $('#music-toggle').textContent = 'II';
}

function pauseMusic() {
  if (localAudio && !localAudio.paused) localAudio.pause();
  if (ytPlayer && ytReady && typeof ytPlayer.pauseVideo === 'function') {
    ytPlayer.pauseVideo();
  }
  musicPlaying = false;
  $('#music-pill').classList.remove('playing');
  $('#music-toggle').textContent = '▶';
}



/* ===================================================================
   CONFETTI
=================================================================== */
const CONFETTI_COLORS = ['#d4af37','#f4c9bd','#bd7379','#f9e8b2','#fff9f5','#c88a7b','#e8d5a3'];
let confettiBits = [], confettiRAF = null;

function launchConfetti() {
  const canvas = $('#confetti'), ctx = canvas.getContext('2d');
  canvas.width  = innerWidth  * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  ctx.scale(devicePixelRatio, devicePixelRatio);
  confettiBits = Array.from({length:220}, () => ({
    x: innerWidth*0.5 + (Math.random()-0.5)*320,
    y: innerHeight*0.42,
    vx:(Math.random()-0.5)*11, vy:-Math.random()*13-4,
    size:3+Math.random()*6, rot:Math.random()*6.28, spin:(Math.random()-0.5)*0.35,
    color:CONFETTI_COLORS[Math.floor(Math.random()*CONFETTI_COLORS.length)],
    life:110+Math.random()*80,
    shape:Math.random()<0.5?'rect':'circle',
  }));
  cancelAnimationFrame(confettiRAF);
  (function draw() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    confettiBits.forEach(b => {
      b.x+=b.vx; b.y+=b.vy; b.vy+=0.17; b.vx*=0.998; b.rot+=b.spin; b.life--;
      ctx.save(); ctx.translate(b.x,b.y); ctx.rotate(b.rot);
      ctx.fillStyle=b.color; ctx.globalAlpha=Math.min(1,b.life/40);
      if (b.shape==='circle') { ctx.beginPath(); ctx.arc(0,0,b.size*0.7,0,Math.PI*2); ctx.fill(); }
      else ctx.fillRect(-b.size/2,-b.size/2,b.size,b.size*1.7);
      ctx.restore();
    });
    confettiBits = confettiBits.filter(b => b.life>0 && b.y<innerHeight+30);
    if (confettiBits.length) confettiRAF = requestAnimationFrame(draw);
    else ctx.clearRect(0,0,innerWidth,innerHeight);
  })();
}

/* ===================================================================
   AMBIENT PARTICLES
=================================================================== */
function startAmbient() {
  const root = $('#ambient'), sym = ['✿','✧','❋','✦','✾','❀'];
  setInterval(() => {
    const p = document.createElement('i');
    p.className = 'float-particle' + (Math.random()<0.4?' gold':'');
    p.textContent = sym[Math.floor(Math.random()*sym.length)];
    p.style.left = Math.random()*100+'%';
    p.style.setProperty('--drift',(Math.random()*160-80)+'px');
    p.style.animationDuration = (8+Math.random()*13)+'s';
    p.style.fontSize = (9+Math.random()*14)+'px';
    root.append(p); setTimeout(()=>p.remove(),23000);
  }, 700);
}

/* ===================================================================
   TIMELINE
=================================================================== */
function buildTimeline() {
  const root = $('#timeline');
  CHAPTERS.forEach((ch,i) => {
    const el = document.createElement('article');
    el.className = 'chapter reveal';
    el.innerHTML = `
      <div class="chapter-image">
        <img loading="lazy" src="${ch.img}" alt="${ch.title}">
      </div>
      <span class="chapter-dot"></span>
      <div class="chapter-copy">
        <span class="chapter-no">CHAPTER 0${i+1} · ${ch.label}</span>
        <h3>${ch.title}</h3>
        <p>${ch.body}</p>
      </div>`;
    root.append(el);
  });
}

/* ===================================================================
   REASON CARDS
=================================================================== */
function buildReasons() {
  const root = $('#reasons-grid');
  REASONS.forEach((reason,i) => {
    const btn = document.createElement('button');
    btn.className='reason-card'; btn.type='button';
    btn.setAttribute('aria-label',`Flip card ${i+1}`);
    btn.innerHTML = `
      <span class="reason-inner">
        <span class="reason-face reason-front">
          <span class="num">#${String(i+1).padStart(2,'0')}</span>
          <span class="heart-icon">♡</span>
          <small>tap to reveal</small>
        </span>
        <span class="reason-face reason-back"><p>${reason}</p></span>
      </span>`;
    btn.addEventListener('click', ()=>btn.classList.toggle('flipped'));
    root.append(btn);
  });
}

/* ===================================================================
   POLAROID WALL
=================================================================== */
const ROTS = [-2.1,1.4,-1.3,2.1,0.8,-1.7,1.9,-0.9,2.4,-1.6];

function buildWall(ordered) {
  const wall = $('#memory-wall');
  wall.innerHTML = '';
  const pool = ordered ? [...photos] : shuffleArray([...photos]);
  pool.forEach((p, i) => {
    const fig = document.createElement('figure');
    fig.className = 'polaroid reveal';
    fig.style.setProperty('--rot', ROTS[i % ROTS.length] + 'deg');
    fig.innerHTML = `
      <img loading="lazy" src="${p.src}" alt="${CAPTIONS[i % CAPTIONS.length]}">
      <figcaption>${CAPTIONS[i % CAPTIONS.length]}</figcaption>`;
    fig.addEventListener('click', () => {
      const ri = photos.indexOf(p);
      openLightbox(ri >= 0 ? ri : i);
    });
    wall.append(fig);
  });
  observeReveals();
}

/* ===================================================================
   HERO SCRAPBOOK COLLAGE  (called after photos loaded)
=================================================================== */
function buildHeroCollage() {
  const art = $('#hero-art');
  if (!art || !photos.length) return;

  const p1 = heroPhotos.center?.src || photos[0]?.src;
  const p2 = './media/photos/first_pic.jpg';
  const p3 = heroPhotos.right?.src  || photos[2]?.src || photos[0]?.src;

  art.innerHTML = `
    <div class="orbit orbit-one"></div>
    <div class="orbit orbit-two"></div>
    <div class="collage-main">
      <img src="${p1}" alt="Christine Joy — a favorite photo">
      <div class="collage-badge">
        <span>24th</span>
        <strong>Birthday</strong>
        <span>Queen ♡</span>
      </div>
    </div>
    <div class="collage-mini collage-mini-left">
      <img src="${p2}" alt="Our very first picture together at the fountain">
      <span>our very first pic ♡</span>
    </div>
    <div class="collage-mini collage-mini-right">
      <img src="${p3}" alt="A couple memory">
      <span>forever ✧</span>
    </div>
    <span class="col-petal col-petal-a">✿</span>
    <span class="col-petal col-petal-b">❀</span>
    <span class="col-petal col-petal-c">✧</span>
  `;
}

/* ===================================================================
   LIGHTBOX
=================================================================== */
let lightIndex = 0;
function openLightbox(i) {
  lightIndex = ((i%photos.length)+photos.length)%photos.length;
  const p = photos[lightIndex];
  $('#lightbox-image').src = p.src;
  $('#lightbox-image').alt = p.caption || `Memory ${lightIndex+1}`;
  $('#lightbox-caption').textContent = CAPTIONS[lightIndex%CAPTIONS.length];
  $('#lightbox-count').textContent =
    `${String(lightIndex+1).padStart(2,'0')} / ${String(photos.length).padStart(2,'0')}`;
  $('#lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  $('#lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

/* ===================================================================
   BIRTHDAY CAKE
=================================================================== */
function initCandles() {
  const row = $('#candles');
  for (let i = 0; i < 24; i++) {
    const c = document.createElement('span');
    c.className='candle'; c.innerHTML='<i class="flame"></i>';
    row.append(c);
  }
}

/* ===================================================================
   ANIMATED REEL  — always starts immediately, cycles all photos
=================================================================== */
let reelTimer = null, reelIndex = 0, reelRunning = false, reelPhotos = [];

function buildReel() {
  const screen = $('#reel-screen');
  if (!screen || !photos.length) return;
  reelPhotos = shuffleArray([...photos]);

  // Ensure the img element is there and has first photo
  let img = screen.querySelector('img');
  if (!img) {
    img = document.createElement('img');
    img.alt = 'Keepsake slideshow frame';
    screen.prepend(img);
  }
  img.src = reelPhotos[0].src;
  img.classList.add('kb-active');

  let lbl = screen.querySelector('.reel-label');
  if (!lbl) { lbl = document.createElement('span'); lbl.className='reel-label'; screen.append(lbl); }
  lbl.textContent = CAPTIONS[0];
}

function toggleReel() {
  const img  = $('#reel-screen img');
  const lbl  = $('#reel-screen .reel-label');
  const btn1 = $('#reel-play');
  const btn2 = $('#reel-toggle');
  if (!img || !reelPhotos.length) return;

  if (reelRunning) {
    clearInterval(reelTimer); reelTimer=null; reelRunning=false;
    if(btn1) btn1.textContent='▶';
    if(btn2) btn2.textContent='Play the reel ↗';
    return;
  }
  reelRunning=true;
  if(btn1) btn1.textContent='II';
  if(btn2) btn2.textContent='Pause the reel ‖';

  function advance() {
    reelIndex = (reelIndex+1) % reelPhotos.length;
    img.classList.remove('kb-active');
    void img.offsetWidth; // force reflow so CSS animation restarts
    img.src = reelPhotos[reelIndex].src;
    img.classList.add('kb-active');
    if(lbl) lbl.textContent = CAPTIONS[reelIndex%CAPTIONS.length];
  }
  reelTimer = setInterval(advance, 4800);
}

/* ===================================================================
   VIDEO GRID
=================================================================== */
let musicBeforeVideo = true;

function buildVideoGrid() {
  const grid = $('#video-grid');
  if (!grid) return;

  if (!videos.length) {
    grid.innerHTML = `
      <div class="video-empty">
        <span>🎬</span>
        <h3>Video Memories — Coming Soon</h3>
        <p>This cinema is ready. Add <strong>.mp4</strong> files into <code>media/videos/</code> and they will appear here automatically.</p>
      </div>`;
    return;
  }

  grid.innerHTML = '';
  videos.forEach((v,i) => {
    const fig = document.createElement('figure');
    fig.className='video-frame';
    fig.innerHTML = `
      <video src="${v.src}" controls preload="metadata" poster="${v.poster||''}"></video>
      <figcaption>${v.caption || VIDEO_CAPTIONS[i%VIDEO_CAPTIONS.length]}</figcaption>`;
    grid.append(fig);
  });

  // Auto-pause/resume background music when any personal video clip plays
  $$('#video-grid video').forEach(vid => {
    vid.addEventListener('play', () => {
      musicBeforeVideo = musicPlaying;
      if (musicPlaying) pauseMusic();
    });
    const restore = () => {
      const anyPlaying = $$('#video-grid video').some(v => !v.paused && !v.ended);
      if (!anyPlaying && musicBeforeVideo && !musicPlaying) startMusic();
    };
    vid.addEventListener('pause', restore);
    vid.addEventListener('ended', restore);
  });
}

/* ===================================================================
   SCROLL REVEAL
=================================================================== */
function observeReveals() {
  const io = new IntersectionObserver(entries =>
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); } }),
    {threshold:0.1}
  );
  $$('.reveal').forEach(el => io.observe(el));
}

/* ===================================================================
   MAIN INIT
=================================================================== */

async function init() {
  await Promise.all([loadPhotos(), loadVideos()]);

  buildHeroCollage();
  buildTimeline();
  buildReasons();
  buildWall();
  buildVideoGrid();
  buildReel();
  initCandles();
  observeReveals();
  startAmbient();

  $('#track-title').textContent = SONG_TITLE;

  /* Welcome */
  $('#open-gift').addEventListener('click', async () => {
    await startMusic(); await wait(220);
    $('#welcome').classList.add('dismissed');
  });

  /* Music pill */
  $('#music-toggle').addEventListener('click', () => musicPlaying ? pauseMusic() : startMusic());
  $('#volume').addEventListener('input', e => applyVolume(Number(e.target.value) / 100));
  $('#music-dismiss').addEventListener('click', () => {
    applyVolume(0);
    $('#volume').value = 0;
  });

  /* Shuffle memories button */
  const shuffleBtn = $('#shuffle-memories');
  if (shuffleBtn) shuffleBtn.addEventListener('click', () => buildWall(false));

  /* Flip cards */
  $('#flip-all').addEventListener('click', ()=> $$('.reason-card').forEach(c=>c.classList.add('flipped')));
  $('#reset-cards').addEventListener('click', ()=> $$('.reason-card').forEach(c=>c.classList.remove('flipped')));

  /* Cake */
  $('#wish-btn').addEventListener('click', ()=>{
    const btn=$('#wish-btn'); if(btn.disabled)return; btn.disabled=true;
    btn.textContent='Your wish is on its way ✨';
    $$('.candle').forEach((c,i)=> setTimeout(()=>{
      c.classList.add('out');
      const s=document.createElement('b'); s.className='smoke'; s.textContent='〰'; c.append(s);
      setTimeout(()=>s.remove(),2200);
    },i*38));
    setTimeout(()=>{ $('#blessing').classList.add('show'); launchConfetti(); },900);
  });

  /* Lightbox */
  $('#lightbox-close').addEventListener('click', closeLightbox);
  $('#lightbox-prev').addEventListener('click',  ()=>openLightbox(lightIndex-1));
  $('#lightbox-next').addEventListener('click',  ()=>openLightbox(lightIndex+1));
  $('#lightbox').addEventListener('click', e=>{ if(e.target.id==='lightbox') closeLightbox(); });
  document.addEventListener('keydown', e=>{
    if(!$('#lightbox').classList.contains('open')) return;
    if(e.key==='Escape') closeLightbox();
    if(e.key==='ArrowLeft') openLightbox(lightIndex-1);
    if(e.key==='ArrowRight') openLightbox(lightIndex+1);
  });

  /* Envelope */
  $('#envelope').addEventListener('click',()=>{
    const env=$('#envelope'); if(env.classList.contains('open'))return;
    env.classList.add('open'); env.setAttribute('aria-expanded','true');
    setTimeout(()=>{
      const letter=$('#love-letter'); letter.classList.add('open');
      letter.scrollIntoView({behavior:'smooth',block:'center'});
    },580);
  });

  /* Love jar */
  let noteIdx=0;
  $('#love-jar').addEventListener('click',()=>{
    const pop=$('#love-note-pop'); pop.classList.remove('show');
    setTimeout(()=>{
      pop.textContent=NOTES[noteIdx%NOTES.length];
      $('#jar-counter').textContent=`${String((noteIdx%NOTES.length)+1).padStart(2,'0')} / ${String(NOTES.length).padStart(2,'0')}`;
      noteIdx++; pop.classList.add('show');
    },130);
  });

  /* Reel */
  $('#reel-toggle').addEventListener('click', toggleReel);
  $('#reel-play').addEventListener('click',   toggleReel);

  /* Replay */
  $('#replay').addEventListener('click', async()=>{
    if(!musicPlaying) await startMusic();
    launchConfetti();
    window.scrollTo({top:0,behavior:'smooth'});
  });
}

document.addEventListener('DOMContentLoaded', init);
