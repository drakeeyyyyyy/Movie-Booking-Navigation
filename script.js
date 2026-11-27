const MOVIES = [
  {
    id: 1,
    title: "Ditto",
    genre: ["Drama", "Romance"],
    rating: 8.9,
    duration: "2h 18m",
    release: "2026",
    director: "ADOR Films",
    cast: ["Minji", "Hanni", "Danielle", "Haerin", "Hyein"],
    description: "A nostalgic story about youth, friendship, and a connection that feels real even when you're not sure it ever was. Set against cold winter days and memories that blur with reality.",
    posterImage: "https://wallpaperaccess.com/full/26621741.jpg",
    heroImage: "https://wallpaperaccess.com/full/26621741.jpg",
    trailerUrl: "https://www.youtube-nocookie.com/embed/pSUydWEqKwE?autoplay=1",
    regularPrice: 320
  },
  {
    id: 2,
    title: "What You Want",
    genre: ["Drama"],
    rating: 8.2,
    duration: "2h 04m",
    release: "2026",
    director: "HYBE Cinema",
    cast: ["Cortis", "K-Creative Studio"],
    description: "A young individual caught between rigid societal expectations and passion embarks on a late-night journey across the metropolitan lights.",
    posterImage: "https://phinf.wevpstatic.net/MjAyNTA4MTVfNzgg/MDAxNzU1MTg4MzE5MjIx.sk6sXT82gkeaVu8dGgs2zdRfBuPhAw3tPTKvvGxiH1Ag.EAa8L_cF19QaYax0Sk0fEUwqz4TRKPIfSaxzYPaRHkUg.JPEG/6cd0d1f2-4ad1-4700-a1d0-19098ed9aba3.jpeg",
    heroImage: "https://phinf.wevpstatic.net/MjAyNTA4MTVfNzgg/MDAxNzU1MTg4MzE5MjIx.sk6sXT82gkeaVu8dGgs2zdRfBuPhAw3tPTKvvGxiH1Ag.EAa8L_cF19QaYax0Sk0fEUwqz4TRKPIfSaxzYPaRHkUg.JPEG/6cd0d1f2-4ad1-4700-a1d0-19098ed9aba3.jpeg",
    trailerUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1",
    regularPrice: 320
  },
  {
    id: 3,
    title: "Silent Hill: The Forgotten",
    genre: ["Horror", "Thriller"],
    rating: 8.5,
    duration: "1h 48m",
    release: "2026",
    director: "Christophe Gans",
    cast: ["Adelaide Kane", "Thomas Doherty"],
    description: "When Mara enters Silent Hill in search of a missing friend, the impenetrable fog begins peeling away layers of reality and repressed guilt.",
    posterImage: "https://images3.alphacoders.com/137/1379104.jpg",
    heroImage: "https://images3.alphacoders.com/137/1379104.jpg",
    trailerUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1",
    regularPrice: 340
  },
  {
    id: 4,
    title: "The Last Of Us: Part III",
    genre: ["Action", "Drama", "Thriller"],
    rating: 9.2,
    duration: "3h 10m",
    release: "2026",
    director: "Neil Druckmann",
    cast: ["Bella Ramsey", "Kaitlyn Dever", "Isabela Merced"],
    description: "In a world scarred by catastrophic loss, survivors must confront compounding consequences of previous choices while forging paths toward redemption.",
    posterImage: "https://images5.alphacoders.com/137/thumb-1920-1377065.png",
    heroImage: "https://images5.alphacoders.com/137/thumb-1920-1377065.png",
    trailerUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1",
    regularPrice: 350
  },
  {
    id: 5,
    title: "Chungking Express (4K)",
    genre: ["Drama", "Romance"],
    rating: 8.8,
    duration: "1h 42m",
    release: "2026 Remaster",
    director: "Wong Kar Wai",
    cast: ["Takeshi Kaneshiro", "Faye Wong", "Tony Leung"],
    description: "Two lovelorn Hong Kong police officers navigate heartbreak and fleeting encounters in neon-soaked urban landscapes.",
    posterImage: "https://wallpaperaccess.com/full/4243368.jpg",
    heroImage: "https://wallpaperaccess.com/full/4243368.jpg",
    trailerUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1",
    regularPrice: 320
  },
  {
    id: 6,
    title: "Recollective",
    genre: ["Animation", "Drama", "Romance"],
    rating: 8.7,
    duration: "2h 10m",
    release: "2026",
    director: "Studio Lumière",
    cast: ["Koki Uchiyama", "Shun Oguri"],
    description: "An introspective student unexpectedly falls in love right before graduation, forcing him to decide whether to protect his heart or take the leap.",
    posterImage: "https://i.pinimg.com/1200x/b5/75/fd/b575fd57e0955536c4368cbbd6389740.jpg",
    heroImage: "https://i.pinimg.com/1200x/b5/75/fd/b575fd57e0955536c4368cbbd6389740.jpg",
    trailerUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1",
    regularPrice: 300
  }
];

const HERO_FEATURED = [MOVIES[0], MOVIES[1], MOVIES[4], MOVIES[2]];

const CINEMAS = [
  {
    id: 1,
    name: "Movie Booking Central",
    location: "BGC High Street, Taguig",
    screens: 12,
    features: ["IMAX Laser", "Dolby Atmos", "Laser Projection"],
    availableDays: [1, 2, 3, 4, 5, 6, 0],
    statusText: "Open All Week"
  },
  {
    id: 2,
    name: "Movie Booking Grand Luxe",
    location: "Rockwell Center, Makati",
    screens: 8,
    features: ["4K Sound", "Laser Projection"],
    availableDays: [1, 3, 4, 5, 6, 0],
    statusText: "Closed Tuesdays"
  },
  {
    id: 3,
    name: "Movie Booking Promenade",
    location: "Greenhills, San Juan",
    screens: 6,
    features: ["Laser Projection", "Dolby Atmos"],
    availableDays: [1, 2, 4, 5, 6, 0],
    statusText: "Closed Wednesdays"
  },
  {
    id: 4,
    name: "Movie Booking Seaside Dome",
    location: "Mall of Asia, Pasay",
    screens: 10,
    features: ["Giant IMAX", "Barco 4K", "Dolby Atmos"],
    availableDays: [4, 5, 6, 0],
    statusText: "Thu–Sun Only"
  }
];

const COMING_SOON = [
  { id: 101, title: "Aurora Rising", genre: "Sci-Fi / Adventure", date: "Mar 20, 2026", posterImage: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=300&h=450&fit=crop" },
  { id: 102, title: "Ghostlight", genre: "Horror / Mystery", date: "Apr 04, 2026", posterImage: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=300&h=450&fit=crop" },
  { id: 103, title: "The Glass Garden", genre: "Drama / Romance", date: "Apr 25, 2026", posterImage: "https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?w=300&h=450&fit=crop" },
  { id: 104, title: "Velocity 9", genre: "Action / Heist", date: "May 14, 2026", posterImage: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=300&h=450&fit=crop" }
];

const SHOWTIMES = [
  { time: "11:00 AM", hall: "Hall 1 (Dolby Atmos)" },
  { time: "1:45 PM", hall: "Hall 2 (Laser 4K)" },
  { time: "4:30 PM", hall: "Hall 1 (Dolby Atmos)" },
  { time: "7:15 PM", hall: "Hall 3 (IMAX Laser)" },
  { time: "10:00 PM", hall: "Hall 2 (Laser 4K)" }
];

const SERVICE_FEE = 45;
const ADMIN_PAGE_SIZE = 6;

const storedTickets = JSON.parse(localStorage.getItem("moviebooking_tickets") || "[]").map(t => ({
  status: "Confirmed",
  ...t
}));

const state = {
  currentFilter: "all",
  searchQuery: "",
  heroIndex: 0,
  activeBgLayer: 1,
  heroTimer: null,
  lightsDimmed: false,
  soundscapeActive: false,
  audioCtx: null,
  droneNodes: null,
  isAdminLoggedIn: false,
  favorites: JSON.parse(localStorage.getItem("moviebooking_favorites") || "[]"),
  booking: {
    movie: null,
    cinema: null,
    date: null,
    time: null,
    seats: [],
    paymentMethod: "gcash",
    discount: 0,
    step: 1,
    holdTimerInterval: null,
    secondsLeft: 600
  },
  tickets: storedTickets,
  adminNotifications: JSON.parse(localStorage.getItem("moviebooking_admin_notifications") || "[]"),
  adminSort: { field: "bookedAt", dir: "desc" },
  adminPage: 1,
  highlightedPassRef: null
};

const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);
const formatPeso = n => '₱' + Math.max(0, n).toLocaleString('en-PH');
const genRef = () => 'MB-' + new Date().getFullYear() + '-' + Math.floor(100000 + Math.random() * 900000);
const formatClockTime = (d = new Date()) => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

function haptic(ms = 12) {
  if (navigator.vibrate) navigator.vibrate(ms);
}

function getAudioContext() {
  if (!state.audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) state.audioCtx = new AudioContext();
  }
  if (state.audioCtx && state.audioCtx.state === 'suspended') {
    state.audioCtx.resume();
  }
  return state.audioCtx;
}

function playUiSound(type = 'click') {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(580, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } else if (type === 'success') {
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + (i * 0.08));
        gain.gain.setValueAtTime(0.1, ctx.currentTime + (i * 0.08));
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (i * 0.08) + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + (i * 0.08));
        osc.stop(ctx.currentTime + (i * 0.08) + 0.35);
      });
    }
  } catch (e) {}
}

// Enhanced Toast Notifications (supports optional title & meta for admin/pass alerts)
function toast(msg, type = 'info', opts = {}) {
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  const icon = type === 'success'
    ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg>'
    : type === 'error'
    ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>'
    : type === 'warning'
    ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 15 14"/></svg>'
    : '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>';

  const titleHtml = opts.title ? `<div class="toast-title">${opts.title}</div>` : '';
  const metaHtml = opts.meta ? `<div class="toast-meta">${opts.meta}</div>` : '';

  t.innerHTML = `
    <div class="toast-icon">${icon}</div>
    <div class="toast-body">
      ${titleHtml}
      <div class="toast-msg">${msg}</div>
      ${metaHtml}
    </div>
  `;
  $('#toastContainer').appendChild(t);
  setTimeout(() => {
    t.classList.add('out');
    setTimeout(() => t.remove(), 300);
  }, 3400);
}

// Admin Activity Notification Store
function addAdminNotification({ title, message, type = 'info', ref = null }) {
  const entry = {
    id: 'notif-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
    title,
    message,
    type,
    ref,
    time: formatClockTime(new Date()),
    unread: true
  };
  state.adminNotifications.unshift(entry);
  state.adminNotifications = state.adminNotifications.slice(0, 25);
  localStorage.setItem('moviebooking_admin_notifications', JSON.stringify(state.adminNotifications));
  renderAdminNotifications();
}

function renderAdminNotifications() {
  const badge = $('#adminNotifBadge');
  const unreadText = $('#adminNotifUnreadText');
  const list = $('#adminNotifList');
  if (!badge || !list) return;

  const unreadCount = state.adminNotifications.filter(n => n.unread).length;
  if (unreadCount > 0) {
    badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

  if (unreadText) {
    unreadText.textContent = `${unreadCount} unread alert${unreadCount === 1 ? '' : 's'}`;
  }

  if (state.adminNotifications.length === 0) {
    list.innerHTML = `<div class="admin-notif-empty">No box-office alerts yet. Bookings and pass updates will appear here.</div>`;
    return;
  }

  list.innerHTML = state.adminNotifications.map(n => `
    <div class="admin-notif-item ${n.unread ? 'unread' : ''} type-${n.type}" data-nid="${n.id}" data-ref="${n.ref || ''}">
      <span class="admin-notif-dot"></span>
      <div class="admin-notif-content">
        <div class="admin-notif-title">${n.title}</div>
        <div class="admin-notif-msg">${n.message}</div>
        <div class="admin-notif-time">
          <span>${n.ref ? n.ref : 'System Event'}</span>
          <span>${n.time}</span>
        </div>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('.admin-notif-item').forEach(item => {
    item.addEventListener('click', () => {
      const nid = item.dataset.nid;
      const ref = item.dataset.ref;
      const target = state.adminNotifications.find(x => x.id === nid);
      if (target) target.unread = false;
      localStorage.setItem('moviebooking_admin_notifications', JSON.stringify(state.adminNotifications));
      renderAdminNotifications();

      if (ref) {
        $('#adminBookingSearch').value = ref;
        state.highlightedPassRef = ref;
        state.adminPage = 1;
        filterAdminTable();
        $('#adminNotifDropdown').classList.add('hidden');
        $('#adminNotifBtn').classList.remove('active');
      }
    });
  });
}

// Full Monday to Sunday Calendar Helper
function getMondayToSundayWeek() {
  const daysShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const daysFull = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthsFull = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const now = new Date();
  const currentDayOfWeek = now.getDay();
  const distanceToMonday = (currentDayOfWeek + 6) % 7;
  const mondayDate = new Date(now);
  mondayDate.setDate(now.getDate() - distanceToMonday);

  const week = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(mondayDate);
    d.setDate(mondayDate.getDate() + i);

    const dayIdx = d.getDay();
    week.push({
      dayIndex: dayIdx,
      day: daysShort[dayIdx],
      dayFull: daysFull[dayIdx],
      month: months[d.getMonth()],
      monthFull: monthsFull[d.getMonth()],
      num: d.getDate(),
      year: d.getFullYear(),
      iso: d.toISOString().slice(0, 10),
      shortDate: `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`,
      formattedDate: `${monthsFull[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`
    });
  }
  return week;
}

// Hero
function renderHeroIndicators() {
  const c = $('#heroIndicators');
  c.innerHTML = HERO_FEATURED.map((_, i) => `
    <div class="hero-dot-wrap ${i === state.heroIndex ? 'active' : ''}" data-i="${i}">
      <div class="hero-dot-fill"></div>
    </div>
  `).join('');

  c.querySelectorAll('.hero-dot-wrap').forEach(d => {
    d.addEventListener('click', () => {
      haptic(10);
      playUiSound('click');
      clearInterval(state.heroTimer);
      setHero(parseInt(d.dataset.i));
      startHeroTimer();
    });
  });
}

function setHero(i) {
  state.heroIndex = i;
  const m = HERO_FEATURED[i];
  const content = $('#heroContent');

  content.classList.remove('text-enter');
  content.classList.add('text-exit');

  const layer1 = $('#heroBg1');
  const layer2 = $('#heroBg2');

  if (state.activeBgLayer === 1) {
    layer2.style.backgroundImage = `url('${m.heroImage}')`;
    layer2.classList.add('active');
    layer1.classList.remove('active');
    state.activeBgLayer = 2;
  } else {
    layer1.style.backgroundImage = `url('${m.heroImage}')`;
    layer1.classList.add('active');
    layer2.classList.remove('active');
    state.activeBgLayer = 1;
  }

  setTimeout(() => {
    $('#heroTitle').textContent = m.title;
    $('#heroMeta').innerHTML = `
      <span class="hero-rating">★ ${m.rating}</span>
      <span class="dot">•</span>
      <span>${m.genre.join(', ')}</span>
      <span class="dot">•</span>
      <span>${m.duration}</span>
      <span class="dot">•</span>
      <span class="badge-format">IMAX 4K LASER</span>
    `;
    $('#heroDesc').textContent = m.description;
    $('#heroPriceTag').textContent = formatPeso(m.regularPrice);

    content.classList.remove('text-exit');
    content.classList.add('text-enter');
  }, 320);

  renderHeroIndicators();
}

function startHeroTimer() {
  clearInterval(state.heroTimer);
  state.heroTimer = setInterval(() => {
    const nextIdx = (state.heroIndex + 1) % HERO_FEATURED.length;
    setHero(nextIdx);
  }, 6500);
}

// Movies Grid
function toggleFavorite(id, e) {
  e.stopPropagation();
  haptic(15);
  playUiSound('click');
  const idx = state.favorites.indexOf(id);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    toast('Removed from favorites.');
  } else {
    state.favorites.push(id);
    toast('Added to favorites! ❤️', 'success');
  }
  localStorage.setItem('moviebooking_favorites', JSON.stringify(state.favorites));
  updateFavCount();
  renderMovies();
}

function updateFavCount() {
  $('#favCount').textContent = state.favorites.length;
}

function renderMovies() {
  const grid = $('#moviesGrid');
  const q = state.searchQuery;
  const filtered = MOVIES.filter(m => {
    let matchFilter = true;
    if (state.currentFilter === 'favorites') {
      matchFilter = state.favorites.includes(m.id);
    } else if (state.currentFilter !== 'all') {
      matchFilter = m.genre.includes(state.currentFilter);
    }
    const matchSearch = !q || m.title.toLowerCase().includes(q) || m.genre.join(' ').toLowerCase().includes(q) || m.director.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    $('#emptyState').classList.remove('hidden');
    return;
  }
  $('#emptyState').classList.add('hidden');

  grid.innerHTML = filtered.map((m) => {
    const isFav = state.favorites.includes(m.id);
    return `
      <article class="movie-card" data-id="${m.id}">
        <div class="movie-poster">
          <img src="${m.posterImage}" alt="${m.title}" loading="lazy" />
          <button class="fav-btn ${isFav ? 'favorited' : ''}" data-fav="${m.id}" title="Save to favorites">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.5"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </button>
          <div class="movie-rating-badge">${m.rating}</div>
        </div>
        <div class="movie-info">
          <h3 class="movie-title">${m.title}</h3>
          <div class="movie-meta">
            <span>${m.genre.slice(0, 2).join(', ')}</span>
            <span>${m.duration}</span>
          </div>

          <div class="movie-price-tag">
            <span>Seat Ticket</span>
            <strong>${formatPeso(m.regularPrice)}</strong>
          </div>

          <button class="movie-book" data-book="${m.id}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M4 4h16v16H4z"/><path d="M4 10h16"/></svg>
            Select &amp; Book
          </button>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.fav-btn').forEach(btn => {
    btn.addEventListener('click', e => toggleFavorite(parseInt(btn.dataset.fav), e));
  });

  grid.querySelectorAll('.movie-card').forEach(card => {
    card.addEventListener('click', e => {
      const bookBtn = e.target.closest('[data-book]');
      if (bookBtn) {
        haptic(15);
        playUiSound('click');
        const m = MOVIES.find(x => x.id == bookBtn.dataset.book);
        openBooking(m);
      } else {
        haptic(10);
        openMovieModal(MOVIES.find(x => x.id == card.dataset.id));
      }
    });
  });
}

$$('.filter').forEach(f => f.addEventListener('click', () => {
  haptic(10);
  playUiSound('click');
  $$('.filter').forEach(x => x.classList.remove('active'));
  f.classList.add('active');
  state.currentFilter = f.dataset.filter;
  renderMovies();
}));

// Modal Management
function openModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.remove('open');
  document.body.style.overflow = '';
  if (id === 'trailerModal') $('#trailerWrapper').innerHTML = '';
  if (id === 'bookingModal' && state.booking.holdTimerInterval) {
    clearInterval(state.booking.holdTimerInterval);
  }
}

document.addEventListener('click', e => {
  const closeBtn = e.target.closest('[data-close]');
  const isBackdrop = e.target.classList.contains('modal-backdrop');

  if (closeBtn || isBackdrop) {
    haptic(10);
    playUiSound('click');
    const openModals = document.querySelectorAll('.modal.open');
    openModals.forEach(m => closeModal(m.id));
  }

  // Close admin notification dropdown when clicking outside
  const dropdown = $('#adminNotifDropdown');
  const notifWrap = e.target.closest('.admin-notif-wrapper');
  if (dropdown && !dropdown.classList.contains('hidden') && !notifWrap) {
    dropdown.classList.add('hidden');
    $('#adminNotifBtn')?.classList.remove('active');
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal.open').forEach(m => closeModal(m.id));
    $('#adminNotifDropdown')?.classList.add('hidden');
    $('#adminNotifBtn')?.classList.remove('active');
  }
});

function openTrailer(m) {
  $('#trailerWrapper').innerHTML = `
    <iframe src="${m.trailerUrl}" title="${m.title} Trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
  `;
  openModal('trailerModal');
}

function openMovieModal(m) {
  $('#movieModalInner').innerHTML = `
    <div class="modal-movie-poster">
      <img src="${m.posterImage}" alt="${m.title}" />
    </div>
    <div class="modal-movie-details">
      <h2 class="modal-movie-title">${m.title}</h2>
      <div class="modal-movie-meta">
        <span class="hero-rating">★ ${m.rating}</span>
        <span>•</span>
        <span>${m.genre.join(', ')}</span>
        <span>•</span>
        <span>${m.duration}</span>
        <span>•</span>
        <span>${m.release}</span>
      </div>
      <p class="modal-movie-desc">${m.description}</p>

      <div class="movie-price-tag" style="max-width:200px;margin-bottom:16px">
        <span>Standard Seat</span>
        <strong>${formatPeso(m.regularPrice)}</strong>
      </div>

      <div class="modal-movie-section">
        <h4 style="font-size:11px;letter-spacing:1px;color:var(--accent);margin-bottom:6px">DIRECTOR</h4>
        <div class="cast-list"><div class="cast-chip">${m.director}</div></div>
      </div>
      <div class="modal-movie-section" style="margin-top:10px">
        <h4 style="font-size:11px;letter-spacing:1px;color:var(--accent);margin-bottom:6px">CAST</h4>
        <div class="cast-list">${m.cast.map(c => `<div class="cast-chip">${c}</div>`).join('')}</div>
      </div>

      <div style="display:flex;gap:10px;margin-top:20px">
        <button class="btn btn-outline" style="flex:1" id="modalTrailerBtn">Watch Trailer</button>
        <button class="btn btn-primary" style="flex:2" id="modalBookBtn">Book Seats</button>
      </div>
    </div>
  `;
  openModal('movieModal');

  $('#modalTrailerBtn').addEventListener('click', () => {
    closeModal('movieModal');
    setTimeout(() => openTrailer(m), 250);
  });
  $('#modalBookBtn').addEventListener('click', () => {
    closeModal('movieModal');
    setTimeout(() => openBooking(m), 250);
  });
}

// Seat Reservation Timer
function startSeatHoldTimer() {
  clearInterval(state.booking.holdTimerInterval);
  state.booking.secondsLeft = 600;
  $('#seatTimerBanner').classList.remove('hidden');

  state.booking.holdTimerInterval = setInterval(() => {
    state.booking.secondsLeft--;
    const mins = Math.floor(state.booking.secondsLeft / 60);
    const secs = state.booking.secondsLeft % 60;
    const str = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const el = $('#seatCountdown');
    if (el) el.textContent = str;

    if (state.booking.secondsLeft <= 0) {
      clearInterval(state.booking.holdTimerInterval);
      toast('Seat reservation window expired.', 'error');
      closeModal('bookingModal');
    }
  }, 1000);
}

function openBooking(movie) {
  const week = getMondayToSundayWeek();
  const defaultCinema = CINEMAS[0];
  const firstAvailDate = week.find(d => defaultCinema.availableDays.includes(d.dayIndex)) || week[0];

  state.booking = {
    movie,
    cinema: defaultCinema,
    date: firstAvailDate,
    time: SHOWTIMES[0].time,
    seats: [],
    paymentMethod: "gcash",
    discount: 0,
    step: 1,
    holdTimerInterval: null,
    secondsLeft: 600
  };
  openModal('bookingModal');
  $('#seatTimerBanner').classList.add('hidden');
  renderBookingStep();
}

function updateProgress() {
  $$('.progress-step').forEach(s => {
    const n = parseInt(s.dataset.step);
    s.classList.toggle('active', n === state.booking.step);
    s.classList.toggle('done', n < state.booking.step);
  });
}

function renderBookingStep() {
  updateProgress();
  const body = $('#bookingBody');
  const b = state.booking;

  if (b.step === 1) renderStep1(body);
  else if (b.step === 2) renderStep2(body);
  else if (b.step === 3) renderStep3(body);
  else if (b.step === 4) {
    renderStep4(body);
    startSeatHoldTimer();
  }
  else if (b.step === 5) renderStep5(body);
}

function renderStep1(body) {
  const m = state.booking.movie;
  body.innerHTML = `
    <div class="booking-step">
      <h3>Select Film</h3>
      <p class="sub">Verify your film and standard auditorium seat rate.</p>
      <div class="selected-movie-box">
        <div class="selected-movie-poster"><img src="${m.posterImage}" alt="${m.title}" /></div>
        <div class="selected-movie-details">
          <h4>${m.title}</h4>
          <p>${m.genre.join(' • ')}</p>
          <p>★ ${m.rating} • ${m.duration} • ${m.director}</p>
          <div class="movie-price-tag" style="max-width:180px;margin-top:8px">
            <span>Ticket Price</span>
            <strong>${formatPeso(m.regularPrice)}</strong>
          </div>
        </div>
      </div>
      <div class="booking-nav">
        <button class="btn btn-outline" data-close>Cancel</button>
        <button class="btn btn-primary" id="nextBtn">Select Cinema Branch →</button>
      </div>
    </div>
  `;
  $('#nextBtn').addEventListener('click', () => {
    haptic(12);
    playUiSound('click');
    state.booking.step = 2;
    renderBookingStep();
  });
}

function renderStep2(body) {
  const weekDaysShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  body.innerHTML = `
    <div class="booking-step">
      <h3>Select Cinema Branch</h3>
      <p class="sub">Check operating screening days and format availability per branch.</p>
      
      <div class="cinema-options-enhanced">
        ${CINEMAS.map(c => {
          const isSelected = state.booking.cinema?.id === c.id;
          return `
            <div class="cinema-option-card ${isSelected ? 'selected' : ''}" data-cid="${c.id}">
              <div class="cinema-option-header">
                <h5>${c.name}</h5>
                <span class="cinema-status-badge ${c.availableDays.length >= 6 ? 'open' : 'maintenance'}">
                  ${c.statusText}
                </span>
              </div>
              <p class="cinema-option-location">${c.location}</p>

              <div class="cinema-available-schedule">
                <span class="schedule-label">Weekly Schedule (Mon - Sun):</span>
                <div class="cinema-mini-days">
                  ${[1, 2, 3, 4, 5, 6, 0].map(dayIdx => {
                    const isAvail = c.availableDays.includes(dayIdx);
                    return `
                      <span class="mini-day-chip ${isAvail ? 'active' : 'disabled'}" title="${weekDaysShort[dayIdx]}: ${isAvail ? 'Available' : 'No Screenings'}">
                        ${weekDaysShort[dayIdx]}
                      </span>
                    `;
                  }).join('')}
                </div>
              </div>

              <div style="margin-top:10px;display:flex;gap:4px;flex-wrap:wrap">
                ${c.features.map(f => `<span class="badge">${f}</span>`).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="booking-nav">
        <button class="btn btn-outline" id="backBtn">← Back</button>
        <button class="btn btn-primary" id="nextBtn">Choose Screening Schedule →</button>
      </div>
    </div>
  `;

  body.querySelectorAll('.cinema-option-card').forEach(card => {
    card.addEventListener('click', () => {
      haptic(10);
      playUiSound('click');
      body.querySelectorAll('.cinema-option-card').forEach(x => x.classList.remove('selected'));
      card.classList.add('selected');
      const selectedCinema = CINEMAS.find(c => c.id == card.dataset.cid);
      state.booking.cinema = selectedCinema;

      const week = getMondayToSundayWeek();
      if (!selectedCinema.availableDays.includes(state.booking.date?.dayIndex)) {
        state.booking.date = week.find(d => selectedCinema.availableDays.includes(d.dayIndex)) || week[0];
      }
    });
  });

  $('#backBtn').addEventListener('click', () => { state.booking.step = 1; renderBookingStep(); });
  $('#nextBtn').addEventListener('click', () => { state.booking.step = 3; renderBookingStep(); });
}

function renderStep3(body) {
  const cinema = state.booking.cinema || CINEMAS[0];
  const week = getMondayToSundayWeek();

  if (!state.booking.date || !cinema.availableDays.includes(state.booking.date.dayIndex)) {
    state.booking.date = week.find(d => cinema.availableDays.includes(d.dayIndex)) || week[0];
  }
  if (!state.booking.time) state.booking.time = SHOWTIMES[0].time;

  body.innerHTML = `
    <div class="booking-step">
      <h3>Select Date &amp; Showtime</h3>
      <p class="sub">Showing full Monday to Sunday calendar for <strong>${cinema.name}</strong>.</p>

      <div class="schedule-preview-box">
        <div class="schedule-preview-icon">📅</div>
        <div class="schedule-preview-content">
          <span class="schedule-preview-label">Active Screening Choice</span>
          <span class="schedule-preview-value" id="schedulePreviewText">
            ${state.booking.date.dayFull}, ${state.booking.date.formattedDate} • ${state.booking.time}
          </span>
        </div>
      </div>

      <h4 class="step-subheading">1. Weekly Calendar (Monday to Sunday)</h4>
      <div class="week-calendar-container">
        ${week.map(d => {
          const isAvail = cinema.availableDays.includes(d.dayIndex);
          const isSelected = state.booking.date.iso === d.iso;
          return `
            <div class="day-cell ${isSelected ? 'selected' : ''} ${!isAvail ? 'disabled' : ''}" data-iso="${d.iso}" data-avail="${isAvail}">
              <span class="day-name">${d.day}</span>
              <span class="day-number">${d.num}</span>
              <span class="day-month">${d.month}</span>
              <span class="day-badge ${isAvail ? 'avail' : 'na'}">${isAvail ? 'Open' : 'Off'}</span>
            </div>
          `;
        }).join('')}
      </div>

      <h4 class="step-subheading">2. Select Showtime</h4>
      <div class="time-grid-enhanced">
        ${SHOWTIMES.map(s => `
          <div class="time-chip-enhanced ${state.booking.time === s.time ? 'selected' : ''}" data-time="${s.time}">
            <div class="time-val">${s.time}</div>
            <div class="time-hall">${s.hall}</div>
          </div>
        `).join('')}
      </div>

      <div class="booking-nav">
        <button class="btn btn-outline" id="backBtn">← Change Branch</button>
        <button class="btn btn-primary" id="nextBtn">Select Seats →</button>
      </div>
    </div>
  `;

  function updatePreview() {
    $('#schedulePreviewText').textContent = `${state.booking.date.dayFull}, ${state.booking.date.formattedDate} • ${state.booking.time}`;
  }

  body.querySelectorAll('.day-cell:not(.disabled)').forEach(cell => {
    cell.addEventListener('click', () => {
      haptic(10);
      playUiSound('click');
      body.querySelectorAll('.day-cell').forEach(c => c.classList.remove('selected'));
      cell.classList.add('selected');
      state.booking.date = week.find(d => d.iso === cell.dataset.iso);
      updatePreview();
    });
  });

  body.querySelectorAll('.time-chip-enhanced').forEach(chip => {
    chip.addEventListener('click', () => {
      haptic(10);
      playUiSound('click');
      body.querySelectorAll('.time-chip-enhanced').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      state.booking.time = chip.dataset.time;
      updatePreview();
    });
  });

  $('#backBtn').addEventListener('click', () => { state.booking.step = 2; renderBookingStep(); });
  $('#nextBtn').addEventListener('click', () => { state.booking.step = 4; renderBookingStep(); });
}

function renderStep4(body) {
  const b = state.booking;
  const m = b.movie;
  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
  const seatsPerRow = 10;
  const occupied = new Set(['A3', 'A4', 'B8', 'C2', 'D5', 'D6', 'E3', 'E4']);

  body.innerHTML = `
    <div class="booking-step">
      <h3>Select Seats</h3>
      <p class="sub">Standard Cinema Recliners: ${formatPeso(m.regularPrice)} per seat.</p>

      <div class="seat-layout">
        <div class="seat-map-wrapper">
          <div class="screen-container">
            <div class="screen-arc"></div>
            <div class="screen-text">Curved Laser Screen</div>
          </div>

          <div class="seat-map-pan-container">
            <div class="seat-rows">
              ${rows.map(r => `
                <div class="seat-row">
                  <div class="row-label">${r}</div>
                  ${Array.from({ length: seatsPerRow }).map((_, i) => {
                    const num = i + 1;
                    const id = `${r}${num}`;
                    const isOcc = occupied.has(id);
                    const isSelected = b.seats.some(s => s.id === id);
                    const aisle = (i === 2 || i === 7) ? '<div class="aisle"></div>' : '';

                    return `
                      <div class="seat ${isOcc ? 'occupied' : ''} ${isSelected ? 'selected' : ''}"
                           data-seat="${id}">
                        ${num}
                      </div>${aisle}
                    `;
                  }).join('')}
                  <div class="row-label">${r}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="seat-legend">
            <div class="legend-item"><div class="legend-box"></div>Available</div>
            <div class="legend-item"><div class="legend-box sel"></div>Selected</div>
            <div class="legend-item"><div class="legend-box occ"></div>Reserved</div>
          </div>
        </div>

        <div class="booking-summary" id="seatSummary">
          ${renderSummaryHtml()}
        </div>
      </div>

      <div class="booking-nav">
        <button class="btn btn-outline" id="backBtn">← Back</button>
        <button class="btn btn-primary" id="nextBtn" ${b.seats.length === 0 ? 'disabled' : ''}>Proceed to Checkout →</button>
      </div>
    </div>
  `;

  body.querySelectorAll('.seat').forEach(seat => {
    seat.addEventListener('click', () => {
      if (seat.classList.contains('occupied')) return;
      haptic(15);
      playUiSound('click');
      const id = seat.dataset.seat;
      const idx = b.seats.findIndex(s => s.id === id);

      if (idx >= 0) {
        b.seats.splice(idx, 1);
        seat.classList.remove('selected');
        toast(`Seat ${id} deselected`);
      } else {
        if (b.seats.length >= 8) {
          toast('Maximum 8 seats per booking transaction.', 'error');
          return;
        }
        b.seats.push({ id, price: m.regularPrice });
        seat.classList.add('selected');
        toast(`Seat ${id} selected`, 'success');
      }

      $('#seatSummary').innerHTML = renderSummaryHtml();
      $('#nextBtn').disabled = b.seats.length === 0;
    });
  });

  $('#backBtn').addEventListener('click', () => { state.booking.step = 3; renderBookingStep(); });
  $('#nextBtn').addEventListener('click', () => { state.booking.step = 5; renderBookingStep(); });
}

function calculateTotal() {
  const b = state.booking;
  const seatsTotal = b.seats.reduce((sum, s) => sum + s.price, 0);
  const discountAmt = seatsTotal * b.discount;
  const fee = b.seats.length > 0 ? SERVICE_FEE : 0;
  const total = Math.max(0, seatsTotal - discountAmt + fee);

  return { seatsTotal, discountAmt, fee, total };
}

function renderSummaryHtml() {
  const b = state.booking;
  const { seatsTotal, discountAmt, fee, total } = calculateTotal();
  const scheduleFormatted = b.date
    ? `${b.date.day}, ${b.date.formattedDate} • ${b.time}`
    : '—';

  return `
    <h4>Booking Summary</h4>
    <div class="summary-row"><span>Film</span><strong>${b.movie?.title || '—'}</strong></div>
    <div class="summary-row"><span>Cinema</span><strong>${b.cinema?.name || '—'}</strong></div>
    <div class="summary-row"><span>Schedule</span><strong>${scheduleFormatted}</strong></div>
    <div class="summary-divider"></div>
    <div class="summary-row">
      <span>Seats (${b.seats.length})</span>
      <div class="summary-chips">
        ${b.seats.length ? b.seats.map(s => `<span class="seat-chip">${s.id}</span>`).join('') : 'None'}
      </div>
    </div>
    <div class="summary-row"><span>Tickets Subtotal</span><strong>${formatPeso(seatsTotal)}</strong></div>
    ${b.discount > 0 ? `<div class="summary-row" style="color:var(--success)"><span>Promo Voucher</span><strong>-${formatPeso(discountAmt)}</strong></div>` : ''}
    <div class="summary-row"><span>Convenience Fee</span><strong>${formatPeso(fee)}</strong></div>
    <div class="summary-divider"></div>
    <div class="summary-total">
      <span>Total</span>
      <span>${formatPeso(total)}</span>
    </div>
  `;
}

function renderStep5(body) {
  const b = state.booking;
  const { total } = calculateTotal();

  body.innerHTML = `
    <div class="booking-step">
      <h3>Select Payment</h3>
      <p class="sub">Instant encrypted checkout and seat reservation ticket generation.</p>

      <div class="seat-layout">
        <div style="flex:1">
          <div class="payment-section-title">Payment Method</div>
          <div class="payment-modes">
            <div class="payment-mode-card ${b.paymentMethod === 'gcash' ? 'selected' : ''}" data-method="gcash">
              <div class="payment-mode-icon" style="color:#007DFE">📱</div>
              <div class="payment-mode-title">GCash</div>
              <span class="payment-mode-badge">E-Wallet</span>
            </div>
            <div class="payment-mode-card ${b.paymentMethod === 'maya' ? 'selected' : ''}" data-method="maya">
              <div class="payment-mode-icon" style="color:#00D66C">🟢</div>
              <div class="payment-mode-title">Maya</div>
              <span class="payment-mode-badge">E-Wallet</span>
            </div>
            <div class="payment-mode-card ${b.paymentMethod === 'card' ? 'selected' : ''}" data-method="card">
              <div class="payment-mode-icon" style="color:var(--accent)">💳</div>
              <div class="payment-mode-title">Card</div>
              <span class="payment-mode-badge">Visa/MC</span>
            </div>
            <div class="payment-mode-card ${b.paymentMethod === 'applepay' ? 'selected' : ''}" data-method="applepay">
              <div class="payment-mode-icon"></div>
              <div class="payment-mode-title">Apple Pay</div>
              <span class="payment-mode-badge">Express</span>
            </div>
          </div>

          <div class="payment-fields" id="paymentFieldsContainer">
            ${renderPaymentFields(b.paymentMethod)}
          </div>

          <div class="payment-section-title">Promo Code</div>
          <div class="promo-box">
            <input type="text" class="promo-input" id="promoInput" placeholder="Try promo: CINEMA20" />
            <button class="promo-btn" id="applyPromoBtn">Apply</button>
          </div>
        </div>

        <div class="booking-summary" id="paySummary">
          ${renderSummaryHtml()}
        </div>
      </div>

      <div class="booking-nav">
        <button class="btn btn-outline" id="backBtn">← Change Seats</button>
        <button class="btn btn-primary btn-lg" id="payNowBtn">Pay ${formatPeso(total)}</button>
      </div>
    </div>
  `;

  body.querySelectorAll('.payment-mode-card').forEach(card => {
    card.addEventListener('click', () => {
      haptic(10);
      playUiSound('click');
      body.querySelectorAll('.payment-mode-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      b.paymentMethod = card.dataset.method;
      $('#paymentFieldsContainer').innerHTML = renderPaymentFields(b.paymentMethod);
    });
  });

  $('#applyPromoBtn').addEventListener('click', () => {
    const code = $('#promoInput').value.trim().toUpperCase();
    if (code === 'CINEMA20') {
      haptic(20);
      playUiSound('success');
      b.discount = 0.20;
      toast('20% Discount Voucher Applied!', 'success');
      $('#paySummary').innerHTML = renderSummaryHtml();
      const updated = calculateTotal();
      $('#payNowBtn').textContent = `Pay ${formatPeso(updated.total)}`;
    } else {
      haptic(30);
      toast('Invalid promo code. Try "CINEMA20"', 'error');
    }
  });

  $('#backBtn').addEventListener('click', () => { state.booking.step = 4; renderBookingStep(); });
  $('#payNowBtn').addEventListener('click', processPayment);
}

function renderPaymentFields(method) {
  if (method === 'gcash' || method === 'maya') {
    return `
      <div class="form-group">
        <label class="form-label">${method === 'gcash' ? 'GCash' : 'Maya'} Registered Mobile</label>
        <input type="tel" class="form-input" placeholder="09XX XXX XXXX" value="0917 888 1234" />
      </div>
      <p style="font-size:11px;color:var(--text-muted);margin-top:4px">One-Time Pin (OTP) will be dispatched instantly via SMS.</p>
    `;
  } else if (method === 'card') {
    return `
      <div class="form-group">
        <label class="form-label">Cardholder Name</label>
        <input type="text" class="form-input" placeholder="Juan Dela Cruz" value="Movie Fanatic" />
      </div>
      <div class="form-group">
        <label class="form-label">Card Number</label>
        <input type="text" class="form-input" placeholder="4123 •••• •••• 9876" value="•••• •••• •••• 5689" />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Expiry</label>
          <input type="text" class="form-input" placeholder="MM/YY" value="12/28" />
        </div>
        <div class="form-group">
          <label class="form-label">CVV</label>
          <input type="password" class="form-input" placeholder="•••" value="888" />
        </div>
      </div>
    `;
  } else {
    return `
      <div style="text-align:center;padding:12px;color:var(--text-dim);font-size:12px">
        <span> Double click side button to authenticate biometrics.</span>
      </div>
    `;
  }
}

function processPayment() {
  haptic(25);
  const payBtn = $('#payNowBtn');
  payBtn.disabled = true;
  payBtn.innerHTML = `Securing Gateway Authorization...`;

  setTimeout(() => {
    confirmBooking();
  }, 950);
}

function confirmBooking() {
  const b = state.booking;
  const { total } = calculateTotal();
  const ref = genRef();
  const formattedDate = `${b.date.dayFull}, ${b.date.formattedDate}`;
  const seatList = b.seats.map(s => s.id).join(', ');

  const ticket = {
    ref,
    movie: b.movie.title,
    poster: b.movie.posterImage,
    cinema: b.cinema.name,
    date: formattedDate,
    time: b.time,
    seats: seatList,
    qty: b.seats.length,
    paymentMethod: b.paymentMethod.toUpperCase(),
    total,
    status: "Confirmed",
    bookedAt: Date.now()
  };

  state.tickets.unshift(ticket);
  localStorage.setItem('moviebooking_tickets', JSON.stringify(state.tickets));

  // Log live alert for the Admin Operations Console
  addAdminNotification({
    title: "New Customer Reservation",
    message: `${ticket.movie} (${ticket.qty}x ${ticket.seats}) at ${ticket.cinema} • ${formatPeso(ticket.total)}`,
    type: "success",
    ref: ticket.ref
  });

  closeModal('bookingModal');
  playUiSound('success');

  setTimeout(() => {
    showConfirmationModal(ticket);
    renderTickets();
    toast('Pass added to wallet.', 'success', {
      title: 'Reservation Confirmed',
      meta: `${ticket.ref} • ${formatPeso(ticket.total)}`
    });
  }, 150);
}

function showConfirmationModal(t) {
  const status = t.status || 'Confirmed';
  const statusLabel = status === 'Confirmed'
    ? 'Your digital ticket pass is active in your pass wallet.'
    : status === 'Pending'
    ? 'This reservation is currently pending box-office verification.'
    : 'This reservation has been cancelled and refunded.';

  $('#confirmInner').innerHTML = `
    <div class="confirm-check">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg>
    </div>
    <h2 class="confirm-title">Reservation ${status}!</h2>
    <p class="confirm-sub">${statusLabel}</p>

    <div class="confirm-ticket">
      <div class="confirm-ticket-row"><span>Movie</span><span>${t.movie}</span></div>
      <div class="confirm-ticket-row"><span>Cinema Branch</span><span>${t.cinema}</span></div>
      <div class="confirm-ticket-row"><span>Screening</span><span>${t.date} • ${t.time}</span></div>
      <div class="confirm-ticket-row"><span>Reserved Seats</span><span>${t.seats} (${t.qty} Passes)</span></div>
      <div class="confirm-ticket-row"><span>Payment</span><span>${t.paymentMethod}</span></div>
      <div class="confirm-ticket-row"><span>Amount Paid</span><span>${formatPeso(t.total)}</span></div>
      <div class="confirm-ref">
        <small>Booking Pass ID</small>
        <strong>${t.ref}</strong>
      </div>
    </div>

    <div style="display:flex;gap:8px">
      <button class="btn btn-outline" style="flex:1" id="dlTicketBtn">Print / Save PDF</button>
      <button class="btn btn-primary" style="flex:1" id="viewPassesBtn">View My Passes</button>
    </div>
  `;

  openModal('confirmModal');

  $('#dlTicketBtn').addEventListener('click', () => {
    haptic(10);
    window.print();
  });

  $('#viewPassesBtn').addEventListener('click', () => {
    haptic(10);
    closeModal('confirmModal');
    document.getElementById('tickets').scrollIntoView({ behavior: 'smooth' });
  });
}

// User Ticket Wallet
function renderTickets() {
  const grid = $('#ticketsGrid');
  const countBadgeNav = $('#ticketCountBadgeNav');
  const countBadgeMob = $('#ticketCountBadgeMob');

  const activeTickets = state.tickets.filter(t => t.status !== 'Cancelled');
  const count = activeTickets.length;

  if (count > 0) {
    if (countBadgeNav) { countBadgeNav.textContent = count; countBadgeNav.classList.remove('hidden'); }
    if (countBadgeMob) { countBadgeMob.textContent = count; countBadgeMob.classList.remove('hidden'); }
  } else {
    if (countBadgeNav) countBadgeNav.classList.add('hidden');
    if (countBadgeMob) countBadgeMob.classList.add('hidden');
  }

  if (count === 0) {
    grid.innerHTML = '';
    $('#ticketsEmpty').classList.remove('hidden');
    return;
  }
  $('#ticketsEmpty').classList.add('hidden');

  grid.innerHTML = activeTickets.map(t => `
    <div class="ticket-card" data-ref="${t.ref}">
      <div class="ticket-head">
        <div class="ticket-poster"><img src="${t.poster}" alt="${t.movie}" /></div>
        <div class="ticket-info">
          <div class="ticket-movie">${t.movie}</div>
          <div class="ticket-detail"><strong>${t.cinema}</strong></div>
          <div class="ticket-detail">📅 <strong>${t.date}</strong> • ⏰ <strong>${t.time}</strong></div>
          <div class="ticket-detail">Seats: <strong>${t.seats}</strong> • <span style="color:${t.status === 'Pending' ? 'var(--accent)' : 'var(--success)'};font-weight:700">${t.status || 'Confirmed'}</span></div>
        </div>
      </div>
      <div class="ticket-body">
        <div class="ticket-id">
          <small>PASS ID</small>
          <strong>${t.ref}</strong>
        </div>
        <div class="ticket-qr">
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            <rect width="100" height="100" fill="#fff" />
            <path d="M10 10h30v30h-30zM15 15v20h20v-20zM60 10h30v30h-30zM65 15v20h20v-20zM10 60h30v30h-30zM15 65v20h20v-20zM50 10h5v15h-5zM50 35h5v25h-5zM70 60h20v5h-20zM60 70h15v20h-15zM80 80h10v10h-10z" fill="#000"/>
          </svg>
        </div>
      </div>
      <div class="ticket-actions">
        <button data-act="view">View Pass</button>
        <button data-act="download">PDF</button>
        <button data-act="cancel" class="cancel">Cancel</button>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.ticket-card').forEach(card => {
    card.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        haptic(10);
        const ref = card.dataset.ref;
        const act = btn.dataset.act;
        const t = state.tickets.find(x => x.ref === ref);
        if (!t) return;

        if (act === 'view') {
          showConfirmationModal(t);
        } else if (act === 'download') {
          showConfirmationModal(t);
          setTimeout(() => window.print(), 300);
        } else if (act === 'cancel') {
          if (confirm(`Cancel reservation for ${t.movie}? Full refund will be automatically processed.`)) {
            haptic(20);
            t.status = 'Cancelled';
            localStorage.setItem('moviebooking_tickets', JSON.stringify(state.tickets));

            addAdminNotification({
              title: "Customer Cancelled Pass",
              message: `${t.movie} (${t.seats}) cancelled by customer • Refund ${formatPeso(t.total)}`,
              type: "error",
              ref: t.ref
            });

            renderTickets();
            toast('Pass cancelled and refund issued.', 'error', {
              title: 'Cancellation Processed',
              meta: t.ref
            });
          }
        }
      });
    });
  });
}

// Cinema Branches Showcase
function renderCinemas() {
  const weekDaysShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  $('#cinemasGrid').innerHTML = CINEMAS.map(c => `
    <div class="cinema-card">
      <div class="cinema-name">${c.name}</div>
      <div class="cinema-location">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
        ${c.location}
      </div>
      <div class="cinema-screens">${c.screens} State-of-the-Art Halls</div>

      <div class="cinema-schedule-box">
        <div class="cinema-schedule-title">Screening Schedule Availability:</div>
        <div class="cinema-days-pills">
          ${[1, 2, 3, 4, 5, 6, 0].map(d => {
            const isAvail = c.availableDays.includes(d);
            return `
              <span class="day-status-pill ${isAvail ? 'open' : 'closed'}">
                ${weekDaysShort[d]}: ${isAvail ? 'Open' : 'Off'}
              </span>
            `;
          }).join('')}
        </div>
      </div>

      <div class="cinema-badges">${c.features.map(f => `<span class="badge">${f}</span>`).join('')}</div>
    </div>
  `).join('');
}

function renderComingSoon() {
  $('#comingGrid').innerHTML = COMING_SOON.map(m => `
    <div class="coming-card">
      <div class="coming-poster"><img src="${m.posterImage}" alt="${m.title}" loading="lazy" /></div>
      <div class="coming-info">
        <div>
          <div class="coming-title">${m.title}</div>
          <div class="coming-genre">${m.genre}</div>
          <div class="coming-date">Premieres ${m.date}</div>
        </div>
        <button class="notify-btn" data-id="${m.id}">Notify Me</button>
      </div>
    </div>
  `).join('');

  $$('.notify-btn').forEach(b => b.addEventListener('click', () => {
    haptic(10);
    playUiSound('click');
    if (b.classList.contains('notified')) {
      b.classList.remove('notified');
      b.textContent = 'Notify Me';
      toast('Notification cancelled');
    } else {
      b.classList.add('notified');
      b.textContent = '✓ Reminder Set';
      toast("We'll alert you when tickets open!", 'success');
    }
  }));
}

// Audio soundscape toggle
function toggleSoundscape() {
  const btn = $('#soundscapeBtn');
  const ctx = getAudioContext();
  if (!ctx) return toast('Web Audio not supported.');

  if (!state.soundscapeActive) {
    try {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(160, ctx.currentTime);

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(55, ctx.currentTime);

      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(110.5, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 2.5);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start();

      state.droneNodes = { osc1, osc2, gain };
      state.soundscapeActive = true;
      btn.classList.add('active-audio');
      toast('Ambient theater audio active 🎧', 'success');
    } catch(err) {
      toast('Audio context unavailable.');
    }
  } else {
    if (state.droneNodes) {
      state.droneNodes.gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
      setTimeout(() => {
        state.droneNodes.osc1.stop();
        state.droneNodes.osc2.stop();
        state.soundscapeActive = false;
        btn.classList.remove('active-audio');
        toast('Soundscape muted.');
      }, 850);
    }
  }
}

// ================= DEDICATED ADMIN PORTAL LOGIC =================

function getStatusBadgeHtml(status = 'Confirmed') {
  if (status === 'Pending') {
    return `<span class="status-pill pending"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 15 14"/></svg>Pending</span>`;
  }
  if (status === 'Cancelled') {
    return `<span class="status-pill cancelled"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>Cancelled</span>`;
  }
  return `<span class="status-pill confirmed"><svg width="9" height="9" viewBox="0 0 10 10" fill="currentColor"><circle cx="5" cy="5" r="5"/></svg>Confirmed</span>`;
}

function openAdminPortal() {
  state.isAdminLoggedIn = true;
  $('#publicSite').classList.add('hidden');
  $('#adminPortalView').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'instant' });
  renderAdminDashboard();

  const unread = state.adminNotifications.filter(n => n.unread).length;
  if (unread > 0) {
    toast(`You have ${unread} unread box-office alert${unread > 1 ? 's' : ''}.`, 'warning', {
      title: 'Admin Notifications'
    });
  }
}

function exitAdminPortal() {
  state.isAdminLoggedIn = false;
  $('#adminPortalView').classList.add('hidden');
  $('#publicSite').classList.remove('hidden');
  $('#adminNotifDropdown')?.classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderAdminDashboard() {
  const tickets = state.tickets;
  const totalRev = tickets.reduce((sum, t) => sum + (Number(t.total) || 0), 0);
  const totalSeats = tickets.reduce((sum, t) => sum + (Number(t.qty) || 1), 0);

  $('#kpiGrossRevenue').textContent = formatPeso(totalRev);
  $('#kpiTotalBookings').textContent = tickets.length;
  $('#kpiTotalSeats').textContent = totalSeats;
  $('#kpiActiveBranches').textContent = CINEMAS.length;
  $('#adminLastUpdatedTime').textContent = formatClockTime(new Date());

  renderAdminNotifications();
  filterAdminTable();
}

function updateSortHeaderStates() {
  $$('.admin-table th.sortable').forEach(th => {
    const field = th.dataset.sort;
    const isActive = state.adminSort.field === field;
    th.classList.toggle('sort-active', isActive);
    const icon = th.querySelector('.sort-icon');
    if (icon) {
      icon.textContent = isActive ? (state.adminSort.dir === 'asc' ? '↑' : '↓') : '↑↓';
    }
  });
}

function filterAdminTable() {
  const query = ($('#adminBookingSearch')?.value || '').toLowerCase().trim();
  const branchFilter = $('#adminBranchFilter')?.value || 'all';

  let filtered = state.tickets.filter(t => {
    const matchQuery = !query ||
      t.ref.toLowerCase().includes(query) ||
      t.movie.toLowerCase().includes(query) ||
      t.cinema.toLowerCase().includes(query) ||
      t.seats.toLowerCase().includes(query) ||
      (t.status || 'Confirmed').toLowerCase().includes(query);

    const matchBranch = branchFilter === 'all' || t.cinema.includes(branchFilter);
    return matchQuery && matchBranch;
  });

  // Sort
  const { field, dir } = state.adminSort;
  filtered.sort((a, b) => {
    let va = a[field] ?? '';
    let vb = b[field] ?? '';
    if (typeof va === 'number' && typeof vb === 'number') {
      return dir === 'asc' ? va - vb : vb - va;
    }
    return dir === 'asc'
      ? String(va).localeCompare(String(vb))
      : String(vb).localeCompare(String(va));
  });
  updateSortHeaderStates();

  const totalCount = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ADMIN_PAGE_SIZE));
  if (state.adminPage > totalPages) state.adminPage = totalPages;

  const startIdx = (state.adminPage - 1) * ADMIN_PAGE_SIZE;
  const pageItems = filtered.slice(startIdx, startIdx + ADMIN_PAGE_SIZE);

  const tbody = $('#adminBookingsTableBody');
  const empty = $('#adminEmptyTable');

  if (totalCount === 0) {
    tbody.innerHTML = '';
    empty.classList.remove('hidden');
  } else {
    empty.classList.add('hidden');
    tbody.innerHTML = pageItems.map(t => {
      const status = t.status || 'Confirmed';
      const isHighlighted = state.highlightedPassRef === t.ref;
      return `
        <tr class="${isHighlighted ? 'row-highlight' : ''}">
          <td><span class="pass-id-chip">${t.ref}</span></td>
          <td><strong>${t.movie}</strong></td>
          <td>${t.cinema}</td>
          <td>${t.date} • ${t.time}</td>
          <td><span class="seat-chip">${t.seats}</span> (${t.qty}x)</td>
          <td><span class="payment-pill">${t.paymentMethod}</span></td>
          <td><strong style="color:var(--accent)">${formatPeso(t.total)}</strong></td>
          <td>${getStatusBadgeHtml(status)}</td>
          <td style="text-align:right">
            <div class="admin-row-actions">
              <button class="btn-table-edit" data-edit-ref="${t.ref}">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
                Edit
              </button>
              <button class="btn-table-action" data-void-ref="${t.ref}">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                Void / Refund
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  // Pagination Info & Controls
  const showingFrom = totalCount === 0 ? 0 : startIdx + 1;
  const showingTo = Math.min(startIdx + ADMIN_PAGE_SIZE, totalCount);
  $('#adminPaginationInfo').textContent = `Showing ${showingFrom}–${showingTo} of ${totalCount} reservation${totalCount === 1 ? '' : 's'}`;

  const pagEl = $('#adminPaginationControls');
  let pagHtml = `<button class="page-btn" data-page="${state.adminPage - 1}" ${state.adminPage <= 1 ? 'disabled' : ''}>&lsaquo;</button>`;
  for (let p = 1; p <= totalPages; p++) {
    pagHtml += `<button class="page-btn ${p === state.adminPage ? 'active' : ''}" data-page="${p}">${p}</button>`;
  }
  pagHtml += `<button class="page-btn" data-page="${state.adminPage + 1}" ${state.adminPage >= totalPages ? 'disabled' : ''}>&rsaquo;</button>`;
  pagEl.innerHTML = pagHtml;

  pagEl.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      haptic(8);
      state.adminPage = parseInt(btn.dataset.page);
      filterAdminTable();
    });
  });

  tbody.querySelectorAll('[data-edit-ref]').forEach(btn => {
    btn.addEventListener('click', () => {
      haptic(10);
      openAdminEditModal(btn.dataset.editRef);
    });
  });

  tbody.querySelectorAll('[data-void-ref]').forEach(btn => {
    btn.addEventListener('click', () => {
      const ref = btn.dataset.voidRef;
      const ticket = state.tickets.find(t => t.ref === ref);
      if (!ticket) return;

      if (ticket.status === 'Cancelled') {
        if (confirm(`Pass ${ref} is already cancelled. Permanently remove this archived record?`)) {
          haptic(15);
          state.tickets = state.tickets.filter(t => t.ref !== ref);
          localStorage.setItem('moviebooking_tickets', JSON.stringify(state.tickets));
          addAdminNotification({
            title: "Archived Pass Removed",
            message: `Removed cancelled record for ${ticket.movie}`,
            type: "info",
            ref
          });
          renderAdminDashboard();
          renderTickets();
          toast(`Archived pass ${ref} removed.`, 'info', { title: 'Record Removed' });
        }
        return;
      }

      if (confirm(`Manager Action: Void pass ${ref} and issue customer refund (${formatPeso(ticket.total)})?`)) {
        haptic(15);
        ticket.status = 'Cancelled';
        localStorage.setItem('moviebooking_tickets', JSON.stringify(state.tickets));

        addAdminNotification({
          title: "Pass Voided & Refunded",
          message: `${ticket.movie} (${ticket.seats}) marked as Cancelled • Refund ${formatPeso(ticket.total)}`,
          type: "error",
          ref
        });

        renderAdminDashboard();
        renderTickets();
        toast(`Pass voided and refund processed.`, 'error', {
          title: 'Admin Void Action',
          meta: `${ref} • ${formatPeso(ticket.total)}`
        });
      }
    });
  });
}

function openAdminEditModal(ref) {
  const t = state.tickets.find(x => x.ref === ref);
  if (!t) return;

  $('#editRefInput').value = t.ref;
  $('#editPassBadge').textContent = t.ref;
  $('#editMovieSubtitle').textContent = `${t.movie} • Manage reservation status, branch, or seats.`;

  const branchSelect = $('#editCinemaInput');
  branchSelect.innerHTML = CINEMAS.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
  branchSelect.value = t.cinema;

  $('#editStatusInput').value = t.status || 'Confirmed';
  $('#editPaymentInput').value = t.paymentMethod || 'GCASH';
  $('#editDateInput').value = t.date;
  $('#editTimeInput').value = t.time;
  $('#editSeatsInput').value = t.seats;
  $('#editTotalInput').value = t.total;

  openModal('adminEditModal');
}

function saveAdminEdit(forcedStatus = null) {
  const ref = $('#editRefInput').value;
  const t = state.tickets.find(x => x.ref === ref);
  if (!t) return;

  const prevStatus = t.status || 'Confirmed';
  const nextStatus = forcedStatus || $('#editStatusInput').value;
  const seatsStr = $('#editSeatsInput').value
    .split(',')
    .map(s => s.trim().toUpperCase())
    .filter(Boolean)
    .join(', ');
  const seatCount = seatsStr ? seatsStr.split(',').length : t.qty;

  t.status = nextStatus;
  t.paymentMethod = $('#editPaymentInput').value;
  t.cinema = $('#editCinemaInput').value;
  t.date = $('#editDateInput').value.trim() || t.date;
  t.time = $('#editTimeInput').value.trim() || t.time;
  t.seats = seatsStr || t.seats;
  t.qty = seatCount;
  t.total = Math.max(0, Number($('#editTotalInput').value) || 0);

  localStorage.setItem('moviebooking_tickets', JSON.stringify(state.tickets));

  const notifType = nextStatus === 'Confirmed' ? 'success' : nextStatus === 'Pending' ? 'warning' : 'error';
  addAdminNotification({
    title: forcedStatus === 'Confirmed' ? 'Pass Admitted & Confirmed' : 'Reservation Updated',
    message: `${t.movie} (${t.seats}) status: ${prevStatus} → ${nextStatus}`,
    type: notifType,
    ref: t.ref
  });

  closeModal('adminEditModal');
  renderAdminDashboard();
  renderTickets();

  toast(
    forcedStatus === 'Confirmed'
      ? `${t.movie} (${t.seats}) admitted & confirmed.`
      : `Reservation details updated (${nextStatus}).`,
    notifType,
    {
      title: forcedStatus === 'Confirmed' ? 'Admit Notification' : 'Pass Updated',
      meta: t.ref
    }
  );
}

// Edit Form & Quick Admit Handlers
$('#adminEditForm').addEventListener('submit', (e) => {
  e.preventDefault();
  haptic(15);
  playUiSound('success');
  saveAdminEdit();
});

$('#quickAdmitPassBtn').addEventListener('click', () => {
  haptic(20);
  playUiSound('success');
  saveAdminEdit('Confirmed');
});

// Sortable Headers
$$('.admin-table th.sortable').forEach(th => {
  th.addEventListener('click', () => {
    const field = th.dataset.sort;
    if (state.adminSort.field === field) {
      state.adminSort.dir = state.adminSort.dir === 'asc' ? 'desc' : 'asc';
    } else {
      state.adminSort.field = field;
      state.adminSort.dir = 'asc';
    }
    state.adminPage = 1;
    filterAdminTable();
  });
});

// Admin Notification Dropdown Controls
$('#adminNotifBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  haptic(8);
  const dd = $('#adminNotifDropdown');
  const isHidden = dd.classList.contains('hidden');
  dd.classList.toggle('hidden', !isHidden);
  $('#adminNotifBtn').classList.toggle('active', isHidden);
  if (isHidden) renderAdminNotifications();
});

$('#adminMarkAllReadBtn').addEventListener('click', () => {
  state.adminNotifications.forEach(n => { n.unread = false; });
  localStorage.setItem('moviebooking_admin_notifications', JSON.stringify(state.adminNotifications));
  renderAdminNotifications();
  toast('All admin notifications marked as read.', 'info');
});

$('#adminClearNotifsBtn').addEventListener('click', () => {
  state.adminNotifications = [];
  localStorage.setItem('moviebooking_admin_notifications', JSON.stringify(state.adminNotifications));
  renderAdminNotifications();
  toast('Admin alert history cleared.', 'info');
});

// Staff Portal Login Form
$('#adminLoginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const user = $('#adminUsernameInput').value.trim();
  const pass = $('#adminPasswordInput').value.trim();

  if (user === 'admin' && pass === 'cinema2026') {
    haptic(20);
    playUiSound('success');
    closeModal('adminLoginModal');
    $('#adminUsernameInput').value = '';
    $('#adminPasswordInput').value = '';
    toast('Entering Operations & Revenue Console...', 'success', { title: 'Admin Authorized' });
    setTimeout(openAdminPortal, 250);
  } else {
    haptic(30);
    toast('Invalid admin credentials. Check demo hint.', 'error');
  }
});

$('#fillDemoCredentialsBtn').addEventListener('click', () => {
  $('#adminUsernameInput').value = 'admin';
  $('#adminPasswordInput').value = 'cinema2026';
});

$('#staffPortalBtn').addEventListener('click', () => {
  haptic(10);
  openModal('adminLoginModal');
});

$('#footerStaffLink').addEventListener('click', (e) => {
  e.preventDefault();
  haptic(10);
  openModal('adminLoginModal');
});

$('#adminExitBtn').addEventListener('click', () => {
  haptic(10);
  exitAdminPortal();
});

$('#adminRefreshBtn').addEventListener('click', () => {
  haptic(10);
  state.highlightedPassRef = null;
  renderAdminDashboard();
  toast('Live reservations and revenue synced.', 'success', {
    title: 'Admin Telemetry Updated',
    meta: `Last updated: ${formatClockTime(new Date())}`
  });
});

$('#adminBookingSearch').addEventListener('input', () => {
  state.highlightedPassRef = null;
  state.adminPage = 1;
  filterAdminTable();
});
$('#adminBranchFilter').addEventListener('change', () => {
  state.adminPage = 1;
  filterAdminTable();
});

// General Listeners
window.addEventListener('load', () => {
  setTimeout(() => $('#loader').classList.add('done'), 650);
});

window.addEventListener('scroll', () => {
  $('#header').classList.toggle('scrolled', window.scrollY > 20);
  updateActiveNav();
});

function updateActiveNav() {
  const sections = ['home', 'movies', 'cinemas', 'coming', 'tickets'];
  let current = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 200) current = id;
  });
  $$('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.section === current));
  $$('.mobile-nav-item').forEach(l => l.classList.toggle('active', l.dataset.section === current));
}

$('#soundscapeBtn').addEventListener('click', toggleSoundscape);

$('#dimmerBtn').addEventListener('click', () => {
  haptic(15);
  playUiSound('click');
  state.lightsDimmed = !state.lightsDimmed;
  document.body.classList.toggle('lights-dimmed', state.lightsDimmed);
  toast(state.lightsDimmed ? 'Theater mode on (Lights Dimmed).' : 'Theater lights restored.');
});

$('#hamburger').addEventListener('click', () => {
  haptic(10);
  $('#hamburger').classList.toggle('active');
  $('#nav').classList.toggle('open');
});

$$('.nav-link').forEach(l => l.addEventListener('click', () => {
  $('#hamburger').classList.remove('active');
  $('#nav').classList.remove('open');
}));

$('#searchToggle').addEventListener('click', () => {
  haptic(10);
  playUiSound('click');
  $('#searchBar').classList.add('open');
  setTimeout(() => $('#searchInput').focus(), 250);
});

$('#searchClose').addEventListener('click', () => {
  $('#searchBar').classList.remove('open');
  $('#searchInput').value = '';
  state.searchQuery = '';
  renderMovies();
});

$('#searchInput').addEventListener('input', e => {
  state.searchQuery = e.target.value.toLowerCase().trim();
  renderMovies();
});

$('#heroBookBtn').addEventListener('click', () => {
  haptic(15);
  playUiSound('click');
  openBooking(HERO_FEATURED[state.heroIndex]);
});

$('#heroTrailerBtn').addEventListener('click', () => {
  haptic(10);
  playUiSound('click');
  openTrailer(HERO_FEATURED[state.heroIndex]);
});

$('#newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const emailInput = $('#newsletterEmail');
  if (emailInput.value.trim()) {
    haptic(20);
    playUiSound('success');
    toast(`Premiere notifications enabled for ${emailInput.value}!`, 'success');
    emailInput.value = '';
  }
});

function init() {
  setHero(0);
  startHeroTimer();
  updateFavCount();
  renderMovies();
  renderCinemas();
  renderComingSoon();
  renderTickets();
  renderAdminNotifications();
  updateActiveNav();
}

init();
