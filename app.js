{
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const byId = Object.fromEntries([...FILMS, REEL].map(f => [f.id, f]));
  const playable = FILMS.filter(f => f.src);
  const ratios = { '16:9': '16/9', '9:16': '9/16' };
  const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  const card = f => {
    const meta = [f.kind, f.client, f.year].filter(Boolean).join(', ');
    const frame = f.src
      ? `<button class="frame" type="button" data-open="${f.id}" aria-label="Watch ${esc(f.title)}">
          <img src="${f.still}" alt="" loading="lazy">
          ${f.clip ? `<video data-loop="${f.clip}" muted loop playsinline preload="none"></video>` : ''}
          <span class="go">Watch film, ${f.length}</span>
        </button>`
      : f.still
        ? `<div class="frame slate photo"><img src="${f.still}" alt="" loading="lazy"><span>Photo from the shoot. Film to be added.</span></div>`
        : `<div class="frame slate"><strong${f.ar ? ' lang="ar" dir="rtl"' : ''}>${esc(f.ar || f.title)}</strong><span>Film to be added</span></div>`;
    return `${frame}<div class="cap">
      ${!f.src && !f.still && !f.ar ? '' : `<h3 class="t">${f.ar && f.src ? `<span class="ar" lang="ar" dir="rtl">${esc(f.ar)}</span>` : ''}${esc(f.title)}</h3>`}
      <p class="m">${esc(meta)}<br>${esc(f.role)}: <span class="nw">Fawzi Al-Mashni</span></p>
      ${f.desc ? `<p class="d">${esc(f.desc)}</p>` : ''}
      ${f.result ? `<p class="d res">${esc(f.result)}</p>` : ''}</div>`;
  };

  const visible = f => SHOW_EMPTY_SLOTS || f.src;
  document.body.classList.toggle('trim', !SHOW_EMPTY_SLOTS);
  if (!SHOW_EMPTY_SLOTS) document.querySelectorAll('[data-empty]').forEach(el => el.remove());

  document.querySelectorAll('[data-film]').forEach(el => {
    const f = byId[el.dataset.film];
    if (!visible(f)) return el.remove();
    el.classList.add('film');
    el.style.setProperty('--r', ratios[f.ratio]);
    el.innerHTML = card(f);
  });

  $('cats').innerHTML = CATEGORIES.map(c => {
    const n = FILMS.filter(f => f.cat === c.id && visible(f)).length;
    return `<li><a href="#${c.id}" data-cat="${c.id}">${esc(c.name)}<span>${c.count || `${n} ${n === 1 ? 'film' : 'films'}`}</span></a></li>`;
  }).join('');

  $('clientList').innerHTML = CLIENTS.map(c => {
    const logo = `<img src="${c.logo}" alt="${esc(c.name)}" style="width:${c.size}%">`;
    return `<li>${c.film ? `<button type="button" data-open="${c.film}" aria-label="${esc(c.name)}, watch a film">${logo}<span>Watch film</span></button>` : logo}</li>`;
  }).join('');

  const SCENES = [
    ['Sunrise from a high point in town', 'A single static frame, the whole town below the first light', 'Extreme wide', 'Static', 'High, from a high point', 'Sunrise, golden light'],
    ['Entering the town with the camera on the car', 'Three frames: behind the car, a pan to the town, the car driving in', 'Medium and wide', 'Pan, then tracking', 'Eye level, behind the car', 'Day, natural light'],
    ['Daily life: streets, shops, neighbors talking', 'Four frames: people walking, a car passing, neighbors chatting, a shop detail', 'Wide, medium, close-up', 'Static, tracking, handheld', 'Eye level', 'Day, natural light'],
    ['Children playing football', 'Children chase a ball between stone walls, the town on the hill behind them', 'Wide', 'Tracking, handheld', 'Low, behind the players', 'Day, natural light'],
    ['The people of the town talk about it, cut into one scene', 'Four frames: an older man, a woman, a man, and a view of the town', 'Medium close-up', 'Static', 'Eye level', 'Day, natural light']
  ];
  $('scenes').innerHTML = SCENES.map(([t, alt, size, move, angle, light], i) => `<li>
    <h3>${i + 1}. ${t}</h3>
    <div class="strip" tabindex="0" role="group" aria-label="Storyboard frames, scene ${i + 1}"><img src="i/board-${i + 1}.jpg" loading="lazy" alt="${alt}"></div>
    <dl><div><dt>Shot size</dt><dd>${size}</dd></div><div><dt>Movement</dt><dd>${move}</dd></div><div><dt>Angle</dt><dd>${angle}</dd></div><div><dt>Light</dt><dd>${light}</dd></div></dl>
  </li>`).join('');

  const seen = new IntersectionObserver(list => {
    for (const { target: v, isIntersecting } of list) {
      if (!isIntersecting) { v.pause(); continue; }
      if (!v.src) {
        v.addEventListener('playing', () => v.classList.add('on'), { once: true });
        v.src = v.dataset.loop;
      }
      v.play().catch(() => {});
    }
  }, { threshold: .25 });
  if (!still) document.querySelectorAll('[data-loop]').forEach(v => seen.observe(v));

  const peekImg = $('peekImg'), peekVideo = $('peekVideo');
  const peek = id => {
    const c = CATEGORIES.find(x => x.id === id);
    if (peekImg.dataset.cat === id) return;
    peekImg.dataset.cat = id;
    peekImg.src = c.still;
    peekVideo.hidden = true;
    peekVideo.pause();
    if (c.clip && !still) {
      peekVideo.src = c.clip;
      peekVideo.onplaying = () => { peekVideo.hidden = false; };
      peekVideo.play().catch(() => {});
    }
  };
  peek('commercials');
  for (const type of ['pointerover', 'focusin']) $('cats').addEventListener(type, e => {
    const a = e.target.closest('[data-cat]');
    if (a) peek(a.dataset.cat);
  });

  const hero = $('heroVideo'), portrait = matchMedia('(max-aspect-ratio: 4/5)');
  let marks = [], current = '';
  const mark = () => {
    let id = marks[0][1];
    for (const [t, f] of marks) if (hero.currentTime >= t - .02) id = f;
    if (id === current) return;
    current = id;
    $('nowTitle').textContent = byId[id].title;
  };
  const setHero = () => {
    const tall = portrait.matches;
    marks = tall ? ON_SCREEN.tall : ON_SCREEN.wide;
    hero.poster = tall ? 'i/hero-tall.jpg' : 'i/hero.jpg';
    hero.src = tall ? 'c/hero-tall.mp4' : 'c/hero.mp4?v=2';
    mark();
    if (!still) hero.play().catch(() => {});
  };
  const heroLabel = () => { $('heroToggle').textContent = hero.paused ? 'Play' : 'Pause'; };
  let heldByUser = still;
  hero.addEventListener('timeupdate', mark);
  hero.addEventListener('play', heroLabel);
  hero.addEventListener('pause', heroLabel);
  portrait.addEventListener('change', setHero);
  $('heroToggle').addEventListener('click', () => {
    heldByUser = !hero.paused;
    hero.paused ? hero.play().catch(() => {}) : hero.pause();
  });
  $('now').addEventListener('click', () => open(current));
  setHero();
  heroLabel();
  new IntersectionObserver(([e]) => {
    document.body.classList.toggle('past', !e.isIntersecting);
    if (!e.isIntersecting) hero.pause();
    else if (!heldByUser && !player.open) hero.play().catch(() => {});
  }, { threshold: .15 }).observe(document.querySelector('.hero'));

  let lastY = scrollY;
  addEventListener('scroll', () => {
    if (Math.abs(scrollY - lastY) < 6) return;
    document.body.classList.toggle('away', scrollY > lastY && scrollY > 200);
    lastY = scrollY;
  }, { passive: true });

  const player = $('player'), film = $('pVideo'), stage = player.querySelector('.stage');
  let showing = null, idle = 0;
  const load = id => {
    const f = byId[id];
    if (!f?.src) return;
    showing = f;
    player.classList.toggle('tall', f.ratio === '9:16');
    $('pTitle').textContent = f.title;
    $('pAr').textContent = f.ar || '';
    $('pDesc').textContent = f.desc;
    $('pMeta').innerHTML = [['Type', f.kind], ['Client', f.client], ['Year', f.year], ['Role', f.role], ['Format', f.ratio], ['Result', f.result]]
      .filter(r => r[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
    $('pMute').hidden = f.id === 'reel';
    $('pSeek').value = 0;
    film.poster = f.still;
    film.src = f.src;
    film.play().catch(() => {});
  };
  function open(id) {
    if (!byId[id]?.src) return;
    hero.pause();
    if (!player.open) player.showModal();
    load(id);
    $('pPlay').focus({ preventScroll: true });
    wake();
  }
  const step = d => {
    const i = playable.indexOf(showing);
    load(playable[i < 0 ? (d > 0 ? 0 : playable.length - 1) : (i + d + playable.length) % playable.length].id);
  };
  const toggle = () => film.paused ? film.play().catch(() => {}) : film.pause();
  const wake = () => {
    stage.classList.remove('idle');
    clearTimeout(idle);
    idle = setTimeout(() => { if (!film.paused) stage.classList.add('idle'); }, 2600);
  };
  const tick = () => {
    const d = film.duration || 0, p = d ? film.currentTime / d : 0;
    $('pSeek').value = Math.round(p * 1000);
    $('pSeek').style.setProperty('--p', `${p * 100}%`);
    $('pSeek').setAttribute('aria-valuetext', `${clock(film.currentTime)} of ${clock(Math.round(d))}`);
    $('pTime').textContent = `${clock(film.currentTime)} / ${clock(Math.round(d))}`;
  };

  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]');
    if (o) return open(o.dataset.open);
    const c = e.target.closest('[data-copy]');
    if (c) navigator.clipboard.writeText(c.dataset.copy).then(() => {
      c.textContent = 'Copied';
      setTimeout(() => { c.textContent = 'Copy'; }, 1600);
    }).catch(() => { c.textContent = 'Select the text to copy it'; });
  });
  film.addEventListener('click', () => { toggle(); wake(); });
  film.addEventListener('timeupdate', tick);
  film.addEventListener('loadedmetadata', tick);
  film.addEventListener('play', () => { $('pPlay').textContent = 'Pause'; wake(); });
  film.addEventListener('pause', () => { $('pPlay').textContent = 'Play'; stage.classList.remove('idle'); });
  film.addEventListener('volumechange', () => { $('pMute').textContent = film.muted ? 'Unmute' : 'Mute'; });
  stage.addEventListener('pointermove', wake);
  $('pPlay').addEventListener('click', toggle);
  $('pMute').addEventListener('click', () => { film.muted = !film.muted; });
  $('pSeek').addEventListener('input', e => { if (film.duration) film.currentTime = e.target.value / 1000 * film.duration; });
  $('pFull').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (stage.requestFullscreen) stage.requestFullscreen().catch(() => {});
    else film.webkitEnterFullscreen?.();
  });
  document.addEventListener('fullscreenchange', () => { $('pFull').textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; });
  $('pPrev').addEventListener('click', () => step(-1));
  $('pNext').addEventListener('click', () => step(1));
  $('pClose').addEventListener('click', () => player.close());
  player.addEventListener('close', () => {
    film.pause();
    film.removeAttribute('src');
    film.load();
    if (!heldByUser && !document.body.classList.contains('past')) hero.play().catch(() => {});
  });
  player.addEventListener('keydown', e => {
    if (e.target.id === 'pSeek') return;
    if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); toggle(); }
    if (e.key === 'ArrowRight') film.currentTime += 5;
    if (e.key === 'ArrowLeft') film.currentTime -= 5;
    if (e.key === 'f') $('pFull').click();
    wake();
  });
}
