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
  { title:'The first little forever',
    body:'The beginning of us lives in all those firsts — the first plans, the first photos, the first time an ordinary evening felt like the best night of my life simply because you were there. I didn\'t know then how many favorite memories would follow, but I already knew I wanted to keep making them with you.',
    img:'media/photos/photo-01.jpg', label:'APRIL 2025 · THE BEGINNING' },
  { title:'A night worth keeping',
    body:'City lights, a fountain, and you beside me. I remember how easy it felt to be exactly where I was — no rushing, no pretending, just quiet happiness wrapped around the whole evening. If I could bottle one feeling from that night, it would be the warmth of getting to call you mine.',
    img:'media/photos/photo-02.jpg', label:'APRIL 2025 · OUR NIGHT OUT' },
  { title:'Red rails and slow afternoons',
    body:'A bridge, a walk, your hand near mine. Our dates never need to be grand to become something I carry forever. The best part is always the same: I get to look over and see your smile, and nothing else matters quite as much.',
    img:'media/photos/photo-09.jpg', label:'APRIL 2025 · WALKING TOGETHER' },
  { title:'Arcade lights and silly wins',
    body:'A little friendly competition, bright arcade lights, and the happiest kind of chaos. I love how you turn an ordinary outing into a story I want to tell again. You bring out the most playful side of me, and I never want to stop laughing beside you.',
    img:'media/photos/photo-10.jpg', label:'APRIL 2025 · PLAY DATE' },
  { title:'A favorite kind of quiet',
    body:'Some memories are soft and simple: just us, taking our time, letting the world slow down for a while. I treasure these gentle chapters just as deeply as the big adventures. With you, even stillness feels full.',
    img:'media/photos/photo-15.jpg', label:'JUNE 2025 · JUST US' },
  { title:'Here\'s to everything that is next',
    body:'So many photos, so many little glimpses of us — and still so much life ahead. My favorite chapter is always the one we haven\'t written yet. I cannot wait to keep discovering what that looks like, as long as it is with you.',
    img:'media/photos/photo-27.jpg', label:'OUR STORY · TO BE CONTINUED' },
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
let audioCtx = null, masterGain = null, reverbWet = null, delayNode = null,
    feedbackGain = null, activeOsc = [], musicPlaying = false,
    currentTrack = 0, volumeLevel = 0.3, scheduleTimer = null;

const hz = midi => 440 * Math.pow(2, (midi - 69) / 12);

const TRACKS = [
  { title:'Happy Birthday My Love ❤️', bpm:88, meter:4,
    melody:[65,65,67,65,70,69,65,65,67,65,72,70,65,65,77,74,70,69,67,75,75,74,70,72,70],
    chords:[[53,57,60,65],[48,52,55,60],[53,57,60,65],[55,58,62,67],[50,53,57,62],[53,57,60,65],[48,52,55,60],[53,57,60,65]],
    pad:[65,67,70,72] },
  { title:'Forever With You (Love Letter Theme)', bpm:72, meter:4,
    melody:[65,69,72,76,74,72,69,65,67,70,74,77,76,74,70,67],
    chords:[[53,57,60,65],[48,52,55,60],[53,57,60,65],[50,53,57,62],[55,58,62,67],[53,57,60,65],[48,52,55,60],[53,57,60,65]],
    pad:[60,64,67,69] },
  { title:'Starlight Waltz for Christine Joy', bpm:84, meter:3,
    melody:[72,74,76,77,76,74,72,69,67,65,67,69,72,76,79,81,79,76,72,70,69,67,65,64],
    chords:[[53,57,60],[48,52,55],[53,57,60],[50,54,57],[55,58,62],[53,57,60],[48,52,55],[53,57,60]],
    pad:[65,69,72] },
];

function setupAudio() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  masterGain = audioCtx.createGain();
  masterGain.gain.value = volumeLevel;
  masterGain.connect(audioCtx.destination);
  delayNode   = audioCtx.createDelay(1.5);  delayNode.delayTime.value = 0.38;
  feedbackGain= audioCtx.createGain();      feedbackGain.gain.value   = 0.22;
  reverbWet   = audioCtx.createGain();      reverbWet.gain.value      = 0.14;
  delayNode.connect(feedbackGain); feedbackGain.connect(delayNode);
  delayNode.connect(reverbWet);    reverbWet.connect(masterGain);
}

function tone({ freq, start, dur, type='sine', amp=0.04, pan=0 }) {
  const osc = audioCtx.createOscillator();
  const env = audioCtx.createGain();
  const p   = audioCtx.createStereoPanner();
  osc.type = type; osc.frequency.value = freq; p.pan.value = pan;
  env.gain.setValueAtTime(0.0001, start);
  env.gain.exponentialRampToValueAtTime(amp, start + 0.04);
  env.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(env); env.connect(p); p.connect(masterGain); p.connect(delayNode);
  osc.start(start); osc.stop(start + dur + 0.08); activeOsc.push(osc);
}

function stopAllOsc() { activeOsc.forEach(o => { try { o.stop(); } catch(_){} }); activeOsc = []; }

function scheduleTrack() {
  clearTimeout(scheduleTimer); stopAllOsc();
  const tr = TRACKS[currentTrack], beat = 60 / tr.bpm;
  const step = tr.meter === 3 ? beat : beat * 0.65;
  const cycleLen = tr.melody.length * step;
  const now = audioCtx.currentTime + 0.15;
  for (let loop = 0; loop < 4; loop++) {
    const base = now + loop * cycleLen;
    for (let i = 0; i < tr.melody.length; i++) {
      const at = base + i * step, n = tr.melody[i];
      tone({ freq:hz(n),    start:at, dur:step*0.82, type:'triangle', amp:0.028, pan:(i%3-1)*0.2 });
      tone({ freq:hz(n+12), start:at+0.01, dur:step*0.5, type:'sine', amp:0.011, pan:0.3 });
      if (i % tr.meter === 0) {
        const ch = tr.chords[Math.floor(i/tr.meter) % tr.chords.length];
        tone({ freq:hz(ch[0]-12), start:at, dur:beat*0.9, type:'sine', amp:0.022, pan:0 });
        ch.forEach((nn,j) => tone({ freq:hz(nn), start:at+0.02, dur:beat*0.7,
          type:j===0?'sine':'triangle', amp:j===0?0.015:0.009, pan:j%2?0.28:-0.28 }));
      }
      if (tr.meter===3) tone({ freq:hz(tr.pad[i%tr.pad.length]), start:at+beat*0.55,
        dur:beat*0.4, type:'sine', amp:0.007, pan:-0.3 });
    }
    for (let b = 0; b < tr.melody.length; b += tr.meter*2) {
      const at = base + b*step;
      tr.pad.forEach((nn,j) => tone({ freq:hz(nn-12), start:at, dur:beat*tr.meter*1.9,
        type:'sine', amp:0.006, pan:j%2?0.4:-0.4 }));
    }
  }
  scheduleTimer = setTimeout(() => { if (musicPlaying) scheduleTrack(); },
    Math.max(1200, cycleLen * 3.6 * 1000));
}

async function startMusic() {
  // On track 0: try local MP3 first, then YT IFrame, then Web Audio
  if (currentTrack === 0 && !localAudio) {
    try {
      const a = tryLocalAudio();
      await a.play();
      localAudio = a;
      $('#track-title').textContent = 'Happy Birthday My Love ❤️';
    } catch(_) {
      localAudio = null;
      loadYouTubeIframe();
      if (ytPlayer && typeof ytPlayer.playVideo === 'function') {
        ytPlayer.playVideo();
        $('#track-title').textContent = 'Happy Birthday My Love ❤️';
      }
    }
  }
  setupAudio(); await audioCtx.resume(); musicPlaying = true;
  $('#music-pill').classList.add('playing'); $('#music-toggle').textContent = 'II';
  if (!activeOsc.length) scheduleTrack();
}
function pauseMusic() {
  if (localAudio) { localAudio.pause(); }
  if (ytPlayer && typeof ytPlayer.pauseVideo === 'function') ytPlayer.pauseVideo();
  musicPlaying = false; $('#music-pill').classList.remove('playing');
  $('#music-toggle').textContent = '▶'; clearTimeout(scheduleTimer); stopAllOsc();
}
function switchTrack(i) {
  if (localAudio) { localAudio.pause(); localAudio = null; }
  if (ytPlayer && typeof ytPlayer.pauseVideo === 'function') ytPlayer.pauseVideo();
  currentTrack = ((i % TRACKS.length) + TRACKS.length) % TRACKS.length;
  $('#track-title').textContent = TRACKS[currentTrack].title;
  clearTimeout(scheduleTimer); stopAllOsc(); if (musicPlaying) scheduleTrack();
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

function playChime() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  [72,76,79,84,88].forEach((n,i) =>
    tone({ freq:hz(n), start:now+i*0.1, dur:0.9, type:'sine', amp:0.038, pan:(i-2)*0.25 }));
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
  const p2 = heroPhotos.left?.src   || photos[1]?.src || photos[0]?.src;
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
      <img src="${p2}" alt="A couple memory">
      <span>palangga ♡</span>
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
let reelTimer = null, reelIndex = 0, reelRunning = false;

function buildReel() {
  const screen = $('#reel-screen');
  if (!screen || !photos.length) return;

  // Ensure the img element is there and has first photo
  let img = screen.querySelector('img');
  if (!img) {
    img = document.createElement('img');
    img.alt = 'Keepsake slideshow frame';
    screen.prepend(img);
  }
  img.src = photos[0].src;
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
  if (!img) return;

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
    reelIndex = (reelIndex+1) % photos.length;
    img.classList.remove('kb-active');
    void img.offsetWidth; // force reflow so CSS animation restarts
    img.src = photos[reelIndex].src;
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

  // Auto-duck music when any video plays
  $$('#video-grid video').forEach(vid => {
    vid.addEventListener('play',() => {
      musicBeforeVideo=musicPlaying;
      if(audioCtx&&masterGain) {
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.setTargetAtTime(0.025, audioCtx.currentTime, 0.25);
      }
    });
    const restore=()=>{
      if(audioCtx&&masterGain) {
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.setTargetAtTime(volumeLevel, audioCtx.currentTime, 0.5);
        if(musicBeforeVideo&&!musicPlaying) startMusic();
      }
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

/* ── YouTube IFrame fallback + local MP3 primary ─────────────────── */
let ytPlayer = null;
const YT_VIDEO_ID = 'wk9_1j3937s';

function loadYouTubeIframe() {
  if (ytPlayer || document.getElementById('yt-hidden-player')) return;
  const div = document.createElement('div');
  div.id = 'yt-hidden-player';
  div.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;bottom:0;left:0;';
  document.body.appendChild(div);
  if (!window.YT) {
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
    height: '1', width: '1',
    videoId: YT_VIDEO_ID,
    playerVars: { autoplay: 0, loop: 1, playlist: YT_VIDEO_ID, controls: 0 },
    events: {
      onReady: e => { e.target.setVolume(30); },
      onStateChange: e => {
        if (e.data === YT.PlayerState.ENDED) e.target.playVideo();
      }
    }
  });
}

// Try local MP3 first; fall back to YT IFrame
let localAudio = null;
function tryLocalAudio() {
  const src = 'media/audio/happy-birthday-my-love.mp3';
  localAudio = new Audio(src);
  localAudio.loop = true;
  localAudio.volume = 0.30;
  return localAudio;
}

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

  $('#track-title').textContent = TRACKS[0].title;

  /* Welcome */
  $('#open-gift').addEventListener('click', async () => {
    await startMusic(); await wait(220);
    $('#welcome').classList.add('dismissed');
  });

  /* Music pill */
  $('#music-toggle').addEventListener('click', ()=> musicPlaying ? pauseMusic() : startMusic());
  $('#next-track').addEventListener('click', ()=> switchTrack(currentTrack+1));
  $('#volume').addEventListener('input', e=>{
    volumeLevel=Number(e.target.value)/100;
    if(masterGain) masterGain.gain.setTargetAtTime(volumeLevel, audioCtx.currentTime, 0.1);
  });
  $('#music-dismiss').addEventListener('click', ()=>{
    volumeLevel=0; if(masterGain) masterGain.gain.setTargetAtTime(0,audioCtx.currentTime,0.12);
    $('#volume').value=0;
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
    setTimeout(()=>{ $('#blessing').classList.add('show'); launchConfetti(); playChime(); },900);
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
    launchConfetti(); playChime();
    window.scrollTo({top:0,behavior:'smooth'});
  });
}

document.addEventListener('DOMContentLoaded', init);
