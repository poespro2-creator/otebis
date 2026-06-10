/* ═══════════════════════════════════════
   OteBis – app.js  |  Core Application
   ═══════════════════════════════════════ */

'use strict';

// ─── DATA ────────────────────────────────────────────────────────────────

const CITIES = [
  { id:'istanbul', name:'İstanbul', emoji:'🌉', pop:'15.8M', routes:628, traffic:'heavy',    trafficLabel:'Yoğun Trafik', popular:true  },
  { id:'kocaeli',  name:'Kocaeli',  emoji:'🏭', pop:'2.1M',  routes:284, traffic:'moderate', trafficLabel:'Hafif Yoğun',  popular:true  },
  { id:'ankara',   name:'Ankara',   emoji:'🏛️', pop:'5.8M',  routes:350, traffic:'moderate', trafficLabel:'Akıcı-Hafif',  popular:true  },
  { id:'izmir',    name:'İzmir',    emoji:'🌊', pop:'4.5M',  routes:290, traffic:'light',    trafficLabel:'Rahat Ulaşım',  popular:true  },
  { id:'bursa',    name:'Bursa',    emoji:'🏔️', pop:'3.2M',  routes:180, traffic:'moderate', trafficLabel:'Kısmi Yoğun',  popular:true  },
];


const CITY_ROUTES = {
  istanbul: [
    { num:'500T', name:'Tuzla – Cevizlibağ',           color:'#00D4AA', colorBg:'rgba(0,212,170,.15)',    type:'Ana Hat',     stops:48, freq:5,  km:72.4 },
    { num:'34G',  name:'Beylikdüzü – Söğütlüçeşme',   color:'#5B8DEF', colorBg:'rgba(91,141,239,.15)',   type:'Metrobüs',    stops:44, freq:2,  km:52.2 },
    { num:'11ÜS', name:'Sultanbeyli – Üsküdar',       color:'#FFB347', colorBg:'rgba(255,179,71,.15)',   type:'Ana Hat',     stops:32, freq:8,  km:28.6 },
    { num:'15BK', name:'Beykoz – Kadıköy',            color:'#FF5F6D', colorBg:'rgba(255,95,109,.15)',   type:'Sahil Hattı', stops:38, freq:12, km:31.1 },
    { num:'129T', name:'Bostancı – Taksim',           color:'#A78BFA', colorBg:'rgba(167,139,250,.15)',  type:'Ekspres',     stops:18, freq:15, km:18.7 },
    { num:'15F',  name:'Beykoz – Kadıköy',            color:'#34D399', colorBg:'rgba(52,211,153,.15)',   type:'Ana Hat',     stops:42, freq:10, km:29.3 },
    { num:'500L', name:'Cevizlibağ – Levent',         color:'#FB923C', colorBg:'rgba(251,146,60,.15)',   type:'Ring',        stops:14, freq:8,  km:12.8 },
    { num:'E-10', name:'Sabiha Gökçen – Kadıköy',    color:'#22D3EE', colorBg:'rgba(34,211,238,.15)',   type:'Ekspres',     stops:12, freq:20, km:38.0 },
  ],
  kocaeli: [
    { num:'200',   name:'İzmit Otogar – Kartal Metro', color:'#00D4AA', colorBg:'rgba(0,212,170,.15)',    type:'Ekspres',     stops:12, freq:15, km:62.5 },
    { num:'435',   name:'Gebze – Umuttepe',            color:'#5B8DEF', colorBg:'rgba(91,141,239,.15)',   type:'Ana Hat',     stops:45, freq:10, km:58.8 },
    { num:'100',   name:'Yenikent – Bayındırlık',      color:'#FFB347', colorBg:'rgba(255,179,71,.15)',   type:'Şehir İçi',   stops:28, freq:8,  km:15.3 },
    { num:'700',   name:'Gölcük – Gebze',              color:'#FF5F6D', colorBg:'rgba(255,95,109,.15)',   type:'Hat-700',     stops:22, freq:20, km:42.2 },
    { num:'800',   name:'İzmit – Kandıra Otogar',      color:'#A78BFA', colorBg:'rgba(167,139,250,.15)',  type:'İlçe Hattı',  stops:15, freq:30, km:48.0 },
    { num:'500',   name:'Hereke – Darıca',             color:'#34D399', colorBg:'rgba(52,211,153,.15)',   type:'Ana Hat',     stops:32, freq:15, km:34.4 },
    { num:'435MR', name:'Çayırova – İzmit Otogar',     color:'#22D3EE', colorBg:'rgba(34,211,238,.15)',   type:'Marmaray HT', stops:18, freq:25, km:52.0 },
    { num:'133',   name:'Sopalı – İzmit Merkez',       color:'#FB923C', colorBg:'rgba(251,146,60,.15)',   type:'Şehir İçi',   stops:14, freq:12, km:11.7 },
  ],
  ankara: [
    { num:'M1',   name:'Batıkent – Kızılay',          color:'#FF5F6D', colorBg:'rgba(255,95,109,.15)',   type:'Metro',     stops:12, freq:4,  km:14.6 },
    { num:'A1',   name:'AŞTİ – Dikimevi (Ankaray)',   color:'#5B8DEF', colorBg:'rgba(91,141,239,.15)',   type:'Hafif Ray', stops:11, freq:5,  km:8.5  },
    { num:'185',  name:'Oran Şehri – Güvenpark',      color:'#00D4AA', colorBg:'rgba(0,212,170,.15)',    type:'Ana Hat',   stops:25, freq:10, km:18.2 },
    { num:'413',  name:'Altınpark – Kızılay – Çankaya',color:'#FFB347', colorBg:'rgba(255,179,71,.15)',   type:'Ana Hat',   stops:30, freq:8,  km:22.4 },
  ],
  izmir: [
    { num:'M1',   name:'Evka 3 – Fahrettin Altay',    color:'#5B8DEF', colorBg:'rgba(91,141,239,.15)',   type:'Metro',     stops:17, freq:5,  km:20.0 },
    { num:'T2',   name:'Alaybey – Ataşehir (Tramvay)',color:'#00D4AA', colorBg:'rgba(0,212,170,.15)',    type:'Tramvay',   stops:14, freq:8,  km:8.8  },
    { num:'121',  name:'Mavişehir Aktarma – Konak',   color:'#22D3EE', colorBg:'rgba(34,211,238,.15)',   type:'Ekspres',   stops:15, freq:12, km:16.5 },
    { num:'525',  name:'Ege Üniversitesi – Urla',     color:'#FFB347', colorBg:'rgba(255,179,71,.15)',   type:'İlçe Hattı',stops:22, freq:20, km:32.0 },
  ],
  bursa: [
    { num:'1',    name:'Geçit – Arabayatağı (Bursaray)',color:'#5B8DEF', colorBg:'rgba(91,141,239,.15)',  type:'Metro',     stops:22, freq:6,  km:22.8 },
    { num:'38',   name:'Kent Meydanı – Terminal',     color:'#FFB347', colorBg:'rgba(255,179,71,.15)',   type:'Ana Hat',   stops:18, freq:10, km:12.5 },
    { num:'9/M',  name:'Özlüce – Atatürk Caddesi',    color:'#00D4AA', colorBg:'rgba(0,212,170,.15)',    type:'Ana Hat',   stops:28, freq:12, km:19.8 },
    { num:'F/3',  name:'Mudanya – Teleferik',         color:'#FF5F6D', colorBg:'rgba(255,95,109,.15)',   type:'Sahil Hattı',stops:35, freq:15, km:34.2 },
  ],
};

const STOPS_TEMPLATE = [
  'Terminal / Otogar','Ana Cadde','Üniversite Kapısı','Hastane',
  'Çarşı Merkezi','Belediye Meydanı','Köprübaşı','Stadyum',
  'Sanayi Bölgesi','Alışveriş Merkezi','Park & Ride','Son Durak',
];

const NOTIFS = [
  { text:'25E Ekspres hattı bugün 08:00–10:00 arası rota değişikliği yapacaktır.', time:'5 dk önce', read:false },
  { text:'Kartınıza yüklenen ₺50 bakiye hesabınıza geçti.', time:'1 saat önce', read:false },
  { text:'101 numaralı hat kötü hava nedeniyle gecikmeli. Tahmini 10 dk gecikme.', time:'3 saat önce', read:true },
  { text:'Yeni sefer saatleri yayınlandı. Detaylar için güzergah sayfasını inceleyin.', time:'1 gün önce', read:true },
];

// ─── STATE ───────────────────────────────────────────────────────────────

const state = {
  city: null,
  routes: [],
  arrivals: [],
  cards: [],
  activeCardId: null,
  transactions: [],
  favorites: [],
  filterType: 'Tümü',
  currentPage: 'page-cities',
  pageHistory: [],
  selectedRoute: null,
  selectedSeferMins: null,
  dashboardStopName: null,
  activeDayTab: 'weekday',
  liveTimers: [],
  myStop: null,
  mapSearchQuery: '',
  mapSelectedRouteId: null,
  theme: 'dark',
  notifEnabled: false,
  sentNotifIds: new Set(),
  activeTrip: null,
  selectedStars: 0,
  simTime: {
    hour: new Date().getHours(),
    min: new Date().getMinutes(),
    isSimulated: false
  },
};

// ─── INIT ─────────────────────────────────────────────────────────────────

window.addEventListener('load', () => {
  loadTheme();
  state.simTime.hour = new Date().getHours();
  state.simTime.min = new Date().getMinutes();
  setTimeout(() => {
    document.getElementById('splash').style.display = 'none';
    document.getElementById('app').classList.remove('hidden');
    renderCities();
    setGreeting();
    loadStorage();
    startLiveUpdates();
  }, 2800);
});

function loadStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem('otebis') || '{}');
    
    // Migrate old format to multi-card format
    if (saved.cards && saved.cards.length > 0) {
      state.cards = saved.cards.map(c => ({
        autoTopupEnabled: false,
        autoTopupLimit: 15,
        autoTopupAmount: 50,
        ...c
      }));
      state.activeCardId = saved.activeCardId || saved.cards[0].id;
    } else {
      // Default initial cards
      const defaultCards = [
        {
          id: 'card-default-istanbul',
          label: 'Ana İstanbulkartım',
          number: saved.cardNumber || '4355 8821 9012 4291',
          name: saved.cardName || 'AHMET YILMAZ',
          balance: saved.balance !== undefined ? saved.balance : 142.00,
          abonman: saved.abonman !== undefined ? saved.abonman : 0,
          type: 'tam',
          city: 'istanbul',
          autoTopupEnabled: false,
          autoTopupLimit: 15,
          autoTopupAmount: 50
        },
        {
          id: 'card-kocaeli-kentkart',
          label: 'Öğrenci Kentkart',
          number: '3021 5489 1205 6678',
          name: 'AHMET YILMAZ',
          balance: 35.50,
          abonman: 120, // 58 kontör biniş ücretine uygun başlangıç bakiyesi
          type: 'ogrenci',
          city: 'kocaeli',
          autoTopupEnabled: false,
          autoTopupLimit: 15,
          autoTopupAmount: 50
        }
      ];
      state.cards = defaultCards;
      state.activeCardId = 'card-default-istanbul';
    }
    
    if (saved.transactions) state.transactions = saved.transactions;
    if (saved.favorites) state.favorites = saved.favorites;
    state.favoriteStops = saved.favoriteStops || [];
    if (saved.dashboardStopName) state.dashboardStopName = saved.dashboardStopName;
    if (saved.cityId) {
      const c = CITIES.find(x => x.id === saved.cityId);
      if (c) selectCity(c, true);
    }
    updateCardUI();
  } catch(e) {
    // Fallback if localStorage fails
    state.cards = [
      {
        id: 'card-default-istanbul',
        label: 'Ana İstanbulkartım',
        number: '4355 8821 9012 4291',
        name: 'AHMET YILMAZ',
        balance: 142.00,
        abonman: 0,
        type: 'tam',
        city: 'istanbul',
        autoTopupEnabled: false,
        autoTopupLimit: 15,
        autoTopupAmount: 50
      }
    ];
    state.activeCardId = 'card-default-istanbul';
    state.favoriteStops = [];
    updateCardUI();
  }
}

function saveStorage() {
  try {
    localStorage.setItem('otebis', JSON.stringify({
      cards: state.cards,
      activeCardId: state.activeCardId,
      favorites: state.favorites,
      favoriteStops: state.favoriteStops,
      cityId: state.city?.id,
      transactions: state.transactions.slice(0,30),
      dashboardStopName: state.dashboardStopName
    }));
  } catch(e) {}
}

function setGreeting() {
  const h = getSimulatedDate().getHours();
  const g = h < 6 ? 'İyi geceler 🌙' : h < 12 ? 'Günaydın ☀️' : h < 18 ? 'İyi günler 👋' : 'İyi akşamlar 🌙';
  const el = document.getElementById('hero-greeting');
  if (el) el.textContent = g;
}

// ─── THEME ──────────────────────────────────────────────────

function loadTheme() {
  try { state.theme = localStorage.getItem('otebis-theme') || 'dark'; } catch(e) {}
  applyTheme();
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const btn = document.getElementById('btn-theme');
  if (btn) btn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  if (typeof mapInstance !== 'undefined' && mapInstance) updateMapTiles();
}

window.toggleTheme = function() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  try { localStorage.setItem('otebis-theme', state.theme); } catch(e) {}
  showToast(state.theme === 'dark' ? '🌙 Karanlık Mod' : '☀️ Aydınlık Mod');
};

// ─── PUSH NOTIFICATIONS ────────────────────────────────────

window.togglePushNotif = async function() {
  const btn = document.getElementById('push-toggle');
  if (!state.notifEnabled) {
    if (!('Notification' in window)) { showToast('⚠ Tarayıcınız bildirimleri desteklemiyor'); return; }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      state.notifEnabled = true;
      if (btn) btn.classList.add('on');
      showToast('🔔 Anlık bildirimler etkinleştirildi!');
    } else {
      showToast('⚠ Bildirim izni reddedildi. Tarayıcı ayarlarından izin verin.');
    }
  } else {
    state.notifEnabled = false;
    if (btn) btn.classList.remove('on');
    showToast('🔕 Bildirimler kapatıldı');
  }
};

function checkAndSendNotif(arrival) {
  if (!state.notifEnabled || !state.myStop) return;
  const key = arrival.id + '_alert';
  if (arrival.etaTotal <= 2 && !state.sentNotifIds.has(key)) {
    state.sentNotifIds.add(key);
    try {
      new Notification(`🚌 ${arrival.num} Hattı Geliyor!`, {
        body: `${arrival.name} hattı durağınıza ~2 dakika sonra ulaşacak.`,
        tag: key,
      });
    } catch(e) {}
  }
  if (arrival.etaTotal > 5) state.sentNotifIds.delete(key); // reset after bus passes
}

// ─── CITY ─────────────────────────────────────────────────────────────────

function renderCities() {
  const grid = document.getElementById('city-grid');
  const list = document.getElementById('city-list');
  const popular = CITIES.filter(c => c.popular);
  const all     = CITIES;

  grid.innerHTML = popular.map(c => `
    <div class="city-card" onclick="selectCity(${JSON.stringify(c).replace(/"/g,"'")})">
      ${c.popular && c.id === 'istanbul' ? '<div class="city-card-badge">HOT</div>' : ''}
      <div class="city-card-emoji">${c.emoji}</div>
      <div class="city-card-name">${c.name}</div>
      <div class="city-card-meta">${c.routes} hat • ${c.pop}</div>
    </div>
  `).join('');

  list.innerHTML = all.map(c => `
    <div class="city-row" onclick="selectCityById('${c.id}')">
      <div class="city-row-emoji">${c.emoji}</div>
      <div class="city-row-info">
        <div class="city-row-name">${c.name}</div>
        <div class="city-row-meta">${c.routes} hat aktif • Nüfus ${c.pop}</div>
      </div>
      <svg class="city-row-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
    </div>
  `).join('');
}

window.filterCities = function(q) {
  const v = q.toLowerCase();
  document.querySelectorAll('.city-row').forEach(row => {
    row.style.display = row.innerText.toLowerCase().includes(v) ? '' : 'none';
  });
  document.querySelectorAll('.city-card').forEach(card => {
    card.style.display = card.innerText.toLowerCase().includes(v) ? '' : 'none';
  });
};

window.selectCityById = function(id) {
  const c = CITIES.find(x => x.id === id);
  if (c) selectCity(c);
};

window.selectCity = function(city, silent=false) {
  if (typeof city === 'string') { selectCityById(city); return; }
  state.city = city;
  state.myStop = null;
  state.dashboardStopName = null;
  generateRoutes(city);
  generateArrivals();
  renderDashboard();
  renderRoutes();
  renderMap();
  // Planlayıcıyı sıfırla ve yeni şehrin durakları ile güncelle
  const plannerResult = document.getElementById('planner-result');
  if (plannerResult) plannerResult.innerHTML = '';
  initPlanner();
  updateCardUI();
  showPage('page-dashboard');
  document.getElementById('bottom-nav').style.display = 'flex';
  if (!silent) {
    showToast(`${city.emoji} ${city.name} seçildi!`);
    saveStorage();
  }
};


window.changeCity = function() {
  state.city = null;
  state.routes = [];
  state.arrivals = [];
  state.myStop = null;
  state.dashboardStopName = null;
  state.pageHistory = [];
  state.currentPage = 'page-cities';
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-cities').classList.add('active');
  document.getElementById('bottom-nav').style.display = 'none';
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('nav-home').classList.add('active');
  updateTopbar('page-cities');
  // Planlayıcıyı sıfırla
  const plannerResult = document.getElementById('planner-result');
  if (plannerResult) plannerResult.innerHTML = '';
  const fromEl = document.getElementById('planner-from');
  const toEl   = document.getElementById('planner-to');
  if (fromEl) fromEl.innerHTML = '<option>Önce şehir seçin</option>';
  if (toEl)   toEl.innerHTML   = '<option>Önce şehir seçin</option>';
  saveStorage();
  showToast('🏙️ Şehir seçimi sıfırlandı');
};

// ─── DATA GENERATION ─────────────────────────────────────────────────────

function fixGarbageTurkish(str) {
  if (!str) return str;
  try {
    return decodeURIComponent(escape(str));
  } catch (e) {
    return str
      .replace(/GidiÅŸ YÃ¶nÃ¼/g, 'Gidiş Yönü')
      .replace(/DÃ¶nÃ¼ÅŸ YÃ¶nÃ¼/g, 'Dönüş Yönü')
      .replace(/GeliÅŸ YÃ¶nÃ¼/g, 'Geliş Yönü')
      .replace(/ÅŸ/g, 'ş')
      .replace(/Ã¶/g, 'ö')
      .replace(/Ã¼/g, 'ü')
      .replace(/Ä±/g, 'ı')
      .replace(/Ã§/g, 'ç')
      .replace(/ÄŸ/g, 'ğ')
      .replace(/Åž/g, 'Ş')
      .replace(/Ã–/g, 'Ö')
      .replace(/Ãœ/g, 'Ü')
      .replace(/Ä°/g, 'İ')
      .replace(/Ã‡/g, 'Ç')
      .replace(/Äž/g, 'Ğ');
  }
}

function generateRoutes(city) {
  if (city.id === 'kocaeli' && window.KOCAELI_ROUTES_DATA) {
    const data = window.KOCAELI_ROUTES_DATA;
    state.routes = Object.keys(data).map((code, i) => {
      const r = Array.isArray(data[code]) ? data[code][0] : data[code];
      
      let type = 'Şehir İçi';
      if (code.startsWith('200') || code.startsWith('700') || code.startsWith('800') || r.name.toLowerCase().includes('ekspres')) {
        type = 'Ekspres';
      } else if (r.name.toLowerCase().includes('ilçe')) {
        type = 'İlçe Hattı';
      } else if (r.name.toLowerCase().includes('tramvay')) {
        type = 'Tramvay';
      } else if (code.includes('MR')) {
        type = 'Marmaray HT';
      }
      
      const cleanedDirections = {};
      Object.keys(r.directions).forEach(dirKey => {
        const dObj = r.directions[dirKey];
        cleanedDirections[dirKey] = {
          name: fixGarbageTurkish(dObj.name),
          schedule: dObj.schedule,
          stops: (dObj.stops || []).map(s => ({
            ...s,
            name: fixGarbageTurkish(s.name)
          }))
        };
      });

      const dirKeys = Object.keys(cleanedDirections);
      const defaultDir = dirKeys.includes('0') ? '0' : dirKeys[0];
      const dirObj = cleanedDirections[defaultDir];
      
      let cleanName = r.name;
      if (cleanName.startsWith(code + ' - ')) {
        cleanName = cleanName.substring((code + ' - ').length);
      }
      
      const colors = ['#00D4AA', '#5B8DEF', '#FFB347', '#FF5F6D', '#A78BFA', '#34D399', '#FB923C', '#22D3EE'];
      const color = colors[i % colors.length];
      
      const stopsArray = dirObj && dirObj.stops ? dirObj.stops.map((s, idx) => ({
        name: s.name,
        isMajor: idx === 0 || idx === dirObj.stops.length - 1 || idx % 5 === 0,
        time: s.time || `${String(6 + Math.floor(idx * 0.8)).padStart(2, '0')}:${String((idx * 12) % 60).padStart(2, '0')}`,
        index: idx,
        code: s.code,
        lat: s.lat,
        lng: s.lng
      })) : [];
      
      return {
        id: `route-${code}`,
        num: code,
        name: fixGarbageTurkish(cleanName),
        color: color,
        colorBg: hexToRgba(color, 0.15),
        type: type,
        stopsCount: stopsArray.length,
        freq: 10 + (i % 3) * 5,
        km: 15 + (i % 5) * 8.5,
        delay: calcDelay(city.traffic),
        speed: city.traffic === 'heavy' ? 22 : city.traffic === 'moderate' ? 36 : 50,
        busCount: 2 + (i % 4),
        isFav: state.favorites.includes(code),
        rawDirections: cleanedDirections,
        stops: stopsArray,
        crowdedness: ['low', 'moderate', 'high'][i % 3],
        ac: (i % 2 === 0),
        accessible: (i % 3 !== 0)
      };
    });
  } else {
    const template = CITY_ROUTES[city.id] || CITY_ROUTES['istanbul'];
    state.routes = template.map((r, i) => ({
      ...r,
      id: `route-${i}`,
      delay: calcDelay(city.traffic),
      speed: city.traffic === 'heavy' ? 22 : city.traffic === 'moderate' ? 36 : 50,
      busCount: 2 + Math.floor(Math.random()*4),
      isFav: state.favorites.includes(r.num),
      stops: generateStops(r.name, r.km),
      crowdedness: ['low', 'moderate', 'high'][i % 3],
      ac: (i % 2 === 0),
      accessible: (i % 3 !== 0)
    }));
  }
}

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function calcDelay(traffic) {
  if (traffic === 'heavy')    return Math.floor(Math.random()*12)+5;
  if (traffic === 'moderate') return Math.floor(Math.random()*6)+1;
  return 0;
}

function generateStops(routeName, km) {
  const parts = routeName.split(' – ');
  const start = parts[0] || 'Başlangıç';
  const end   = parts[1] || 'Varış';
  
  const stops = [];
  const count = 12 + Math.floor(Math.random() * 8);
  
  for (let i = 0; i < count; i++) {
    let name;
    if (i === 0) name = start;
    else if (i === count - 1) name = end;
    else {
      const templates = state.city?.id === 'istanbul' 
        ? ['Beşiktaş','Kadıköy','Üsküdar','Mecidiyeköy','Levent','Kartal','Pendik','Bakırköy','Avcılar','Şişli','Taksim','Zincirlikuyu','Altunizade','Söğütlüçeşme']
        : ['Çarşı','Belediye','Hastane','Üniversite','Otogar','Stadyum','Valilik','Meydan','D-100','Tren Garı','Yeni Cuma','Halkevi','Fuar','Doğu Kışla'];
      name = templates[Math.floor(Math.random() * templates.length)] + ' ' + (i % 3 === 0 ? 'Meydanı' : i % 3 === 1 ? 'Durağı' : 'Caddesi');
    }
    
    stops.push({
      name,
      isMajor: i === 0 || i === count - 1 || i % 5 === 0,
      time: `${(6 + Math.floor(i * 0.8)).toString().padStart(2, '0')}:${(i * 12 % 60).toString().padStart(2, '0')}`,
      index: i
    });
  }
  return stops;
}

function getPerStopMins(r) {
  const cruiseSpeed = r.speed || 30;
  
  let stopsCount = 0;
  if (r.rawDirections) {
    const keys = Object.keys(r.rawDirections);
    if (keys.length > 0) {
      stopsCount = r.rawDirections[keys[0]].stops?.length || 0;
    }
  }
  if (!stopsCount && r.stops) {
    stopsCount = r.stops.length;
  }
  
  const isExpress = r.type === 'Ekspres' || r.num?.startsWith('5') || r.num?.startsWith('8');
  const isLong = stopsCount > 60;
  
  // Speed coefficient scales up for regional/highway routes
  const speedCoeff = isExpress ? 0.75 : (isLong ? 0.70 : 0.45);
  const avgSpeed = cruiseSpeed * speedCoeff;
  
  // Dwell time per stop is lower on long routes where most stops are bypassed
  const dwellTime = isLong ? 0.1 : 0.3; // 0.1 mins (6s) for long regional routes, 0.3 mins (18s) for local
  
  const dist = r.km / Math.max(1, stopsCount);
  const travelTime = (dist / avgSpeed) * 60 + dwellTime;
  
  // Set realistic minimum cap based on stop count
  const isKocaeli = r.id && r.id.includes('kocaeli') || (state.city?.id === 'kocaeli');
  let minCap = isKocaeli ? 1.2 : 0.8;
  if (stopsCount > 90) {
    minCap = 0.5;
  } else if (stopsCount > 60) {
    minCap = 0.7;
  } else if (stopsCount > 30) {
    minCap = 0.9;
  }
  
  return Math.max(minCap, Math.min(6.0, travelTime));
}

function calcEtaFromStop(route, stopIndex) {
  const perStop = getPerStopMins(route);
  return Math.round(stopIndex * perStop);
}

function isLineOperating24h(num) {
  const n = num.toLowerCase();
  return n.includes('34g') || n === '200' || n.includes('gece');
}

function getRouteActiveBusCount(r) {
  const simDate = getSimulatedDate();
  const nowMins = simDate.getHours() * 60 + simDate.getMinutes();
  return getActiveBusesOnRoute(r, nowMins).length;
}

function generateArrivals() {
  if (!state.dashboardStopName) {
    state.arrivals = [];
    return;
  }
  
  const simDate = getSimulatedDate();
  const hour = simDate.getHours();
  const min = simDate.getMinutes();
  const nowMins = hour * 60 + min;
  
  const tempArrivals = [];
  
  state.routes.forEach(r => {
    const isStandard = !isLineOperating24h(r.num);
    const isClosed = isStandard && (hour >= 0 && hour < 6);
    const perStop = getPerStopMins(r);
    
    if (r.rawDirections) {
      // Kocaeli bidirectional routes
      Object.keys(r.rawDirections).forEach(dirKey => {
        const dirObj = r.rawDirections[dirKey];
        const stopsList = dirObj.stops || [];
        const stopIdx = stopsList.findIndex(s => s.name === state.dashboardStopName);
        
        if (stopIdx !== -1) {
          const depMins = getRouteDepartureTimeMins(r, dirKey, nowMins, stopIdx, perStop);
          const arrivalMins = depMins + stopIdx * perStop + (stopIdx > 0 ? r.delay : 0);
          let etaTotal = Math.round(arrivalMins - nowMins);
          if (etaTotal < 0) etaTotal = 0;
          
          const dirLabel = dirKey === '0' ? 'Gidiş Yönü' : 'Geliş Yönü';
          
          tempArrivals.push({
            ...r,
            id: `${r.id}-${dirKey}`,
            originalId: r.id,
            dirKey,
            dirName: `${dirLabel} (${dirObj.name})`,
            etaBase: Math.max(0, etaTotal - (stopIdx > 0 ? r.delay : 0)),
            etaTotal,
            stopOffset: stopIdx * perStop,
            isClosed,
            targetStopName: state.dashboardStopName,
            targetStopIndex: stopIdx
          });
        }
      });
    } else {
      // Istanbul template routes
      const stopIdx = r.stops.findIndex(s => s.name === state.dashboardStopName);
      if (stopIdx !== -1) {
        const depMins = getRouteDepartureTimeMins(r, '0', nowMins, stopIdx, perStop);
        const arrivalMins = depMins + stopIdx * perStop + (stopIdx > 0 ? r.delay : 0);
        let etaTotal = Math.round(arrivalMins - nowMins);
        if (etaTotal < 0) etaTotal = 0;
        
        tempArrivals.push({
          ...r,
          id: `${r.id}-0`,
          originalId: r.id,
          dirKey: '0',
          dirName: 'Gidiş Yönü',
          etaBase: Math.max(0, etaTotal - (stopIdx > 0 ? r.delay : 0)),
          etaTotal,
          stopOffset: stopIdx * perStop,
          isClosed,
          targetStopName: state.dashboardStopName,
          targetStopIndex: stopIdx
        });
      }
    }
  });
  
  tempArrivals.sort((a, b) => {
    if (a.isClosed && !b.isClosed) return 1;
    if (!a.isClosed && b.isClosed) return -1;
    return a.etaTotal - b.etaTotal;
  });
  
  state.arrivals = tempArrivals;
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────

function renderDashboard() {
  const c = state.city;
  document.getElementById('city-banner-emoji').textContent = c.emoji;
  document.getElementById('city-banner-name').textContent  = c.name;
  document.getElementById('city-banner-meta').textContent  = `${c.routes} Hat Aktif • Nüfus ${c.pop}`;

  const badge = document.getElementById('traffic-badge');
  badge.textContent = c.trafficLabel;
  badge.className   = 'traffic-badge';
  if (c.traffic === 'moderate') badge.classList.add('yellow');
  if (c.traffic === 'heavy')    badge.classList.add('red');

  const active = state.routes.reduce((s,r) => s + getRouteActiveBusCount(r), 0);
  document.getElementById('quick-stats').innerHTML = `
    <div class="stat-card"><div class="stat-val">${c.routes}</div><div class="stat-label">Toplam Hat</div></div>
    <div class="stat-card"><div class="stat-val">${active}</div><div class="stat-label">Aktif Otobüs</div></div>
    <div class="stat-card"><div class="stat-val">${avgDelay()}dk</div><div class="stat-label">Ort. Gecikme</div></div>
  `;

  populateDashboardStops();
  renderFavoriteStopsWidget();
  renderArrivals();
  renderFavSection();
  updateCardUI();
  initNearbyStops();
}

function avgDelay() {
  if (!state.arrivals.length) return 0;
  return Math.round(state.arrivals.reduce((s,a)=>s+a.delay,0)/state.arrivals.length);
}

function renderArrivals() {
  const list = document.getElementById('arrivals-list');
  if (!list) return;
  
  if (!state.dashboardStopName) {
    list.innerHTML = `
      <div style="text-align: center; color: var(--text3); padding: 30px 15px; background: rgba(255,255,255,0.02); border-radius: 12px; border: 1px dashed var(--border); font-size: 13px; display: flex; flex-direction: column; align-items: center; gap: 8px;">
        <span style="font-size: 24px;">📍</span>
        <div style="font-weight: 700; color: var(--text);">Yaklaşan Otobüsleri Görmek İçin Durak Seçin</div>
        <div style="line-height:1.4;">Yukarıdaki listeden bulunduğunuz durağı seçerek o durağa yaklaşan otobüsleri ve varış sürelerini canlı olarak takip edebilirsiniz.</div>
      </div>
    `;
    return;
  }
  
  if (state.arrivals.length === 0) {
    list.innerHTML = `
      <div style="text-align: center; color: var(--text3); padding: 30px 15px; background: rgba(255,255,255,0.02); border-radius: 12px; border: 1px dashed var(--border); font-size: 13px; display: flex; flex-direction: column; align-items: center; gap: 8px;">
        <span style="font-size: 24px;">🚏</span>
        <div style="font-weight: 700; color: var(--text);">Yaklaşan Otobüs Bulunmamaktadır</div>
        <div style="line-height:1.4;">Seçilen duraktan (${state.dashboardStopName}) yakın zamanda geçen aktif otobüs seferi bulunmamaktadır.</div>
      </div>
    `;
    return;
  }

  list.innerHTML = state.arrivals.slice(0, 8).map(a => {
    const stopDelay = (a.targetStopIndex > 0 ? a.delay : 0);
    const status = a.isClosed ? 'delayed' : (stopDelay === 0 ? 'on-time' : stopDelay < 5 ? 'slight' : 'delayed');
    const stopLabel = `📍 ${state.dashboardStopName}`;

    let arrivalInfo;
    if (a.isClosed) {
      arrivalInfo = `<span class="arrival-eta-text delayed" style="color:var(--amber)">🌙 Gece Kapalı • İlk Sefer Sabah <strong>06:00</strong>'da</span>`;
    } else {
      arrivalInfo = `<span class="arrival-eta-text ${stopDelay > 0 ? 'delayed' : 'on-time'}">Tahmini Varış: <strong>${a.etaTotal} dk</strong></span>`;
    }

    const crowdedEmoji = { low: '🟢 Boş', moderate: '🟡 Orta', high: '🔴 Dolu' }[a.crowdedness || 'low'];
    const acIcon = a.ac ? ' ❄️ Klima' : '';
    const accIcon = a.accessible ? ' ♿ Rampa' : '';
    const comfortLabel = `<span style="font-size: 11px; color: var(--text2); background: var(--surface); padding: 2px 6px; border-radius: 4px; margin-top: 4px; display: inline-flex; gap: 6px; border:1px solid var(--border);">${crowdedEmoji}${acIcon}${accIcon}</span>`;

    let timeVal = a.etaTotal;
    let unitLabel = 'dk';
    
    if (a.isClosed) {
      const hrs = Math.floor(a.etaTotal / 60);
      const mins = a.etaTotal % 60;
      if (hrs > 0) {
        timeVal = `${hrs}s`;
        unitLabel = mins > 0 ? `${mins}dk` : 'sonra';
      } else {
        timeVal = mins;
        unitLabel = 'dk';
      }
    }

    return `
      <div class="arrival-card" onclick="openRouteDetail('${a.id}')">
        <div class="bus-num-badge" style="background:${a.colorBg};color:${a.color}">${a.num}</div>
        <div class="arrival-info">
          <div class="arrival-route">${a.name}</div>
          <div style="font-size: 10px; color: var(--teal); font-weight: 700; margin-top: 2px;">🔄 ${a.dirName}</div>
          <div class="arrival-stop" style="margin-top: 4px;">${stopLabel}</div>
          ${arrivalInfo}
          <div style="margin-top: 5px;">${comfortLabel}</div>
        </div>
        <div class="arrival-time-col">
          <div class="arrival-min ${status}">${timeVal}</div>
          <div class="arrival-min-label">${unitLabel}</div>
        </div>
      </div>
    `;
  }).join('');
}

function populateDashboardStops() {
  const listEl = document.getElementById('dashboard-stop-list');
  const inputEl = document.getElementById('dashboard-stop-select');
  if (!listEl || !inputEl) return;
  
  const stops = [...new Set(state.routes.flatMap(r => {
    if (r.rawDirections) {
      return Object.values(r.rawDirections).flatMap(d => d.stops.map(s => s.name));
    }
    return r.stops.map(s => s.name);
  }))].sort();
  
  if (stops.length === 0) {
    listEl.innerHTML = '';
    inputEl.placeholder = 'Önce şehir seçin';
    return;
  }
  
  inputEl.placeholder = 'Durak adı yazın veya seçin...';
  listEl.innerHTML = stops.map(sName => `<option value="${sName}"></option>`).join('');
  
  if (state.dashboardStopName) {
    inputEl.value = state.dashboardStopName;
  } else {
    inputEl.value = '';
  }
}

window.changeDashboardStop = function(sName) {
  state.dashboardStopName = sName || null;
  generateArrivals();
  renderArrivals();
  saveStorage();
  
  if (state.currentPage === 'page-map') {
    renderMap();
  }
  if (state.currentPage === 'page-route-detail' && state.selectedRoute) {
    const r = state.selectedRoute;
    const stopIdx = r.stops.findIndex(s => s.name === sName);
    if (stopIdx !== -1) {
      state.myStop = {
        routeId: r.id,
        stopIndex: stopIdx,
        stopName: sName
      };
    } else {
      state.myStop = null;
    }
    renderStopTimeline(r);
  }
};


function renderFavSection() {
  const favs = state.routes.filter(r => state.favorites.includes(r.num));
  const sec  = document.getElementById('fav-section');
  const list = document.getElementById('fav-list');
  if (!favs.length) { sec.style.display='none'; return; }
  sec.style.display = '';
  list.innerHTML = favs.map(r => `
    <div class="fav-row" onclick="openRouteDetail('${r.id}')">
      <div class="fav-icon" style="color:${r.color}">🚌</div>
      <div class="fav-info">
        <div class="fav-name">${r.num} – ${r.name}</div>
        <div class="fav-sub">Sonraki: ${r.delay===0?'Zamanında':'+'+r.delay+' dk'}</div>
      </div>
      <button class="fav-btn-remove" onclick="event.stopPropagation();removeFav('${r.num}')">★</button>
    </div>
  `).join('');
}

// ─── ROUTES ───────────────────────────────────────────────────────────────

function renderRoutes() {
  const chips = document.getElementById('filter-chips');
  const types = ['Tümü', ...new Set(state.routes.map(r=>r.type))];
  chips.innerHTML = types.map(t => `
    <button class="chip${t===state.filterType?' active':''}" onclick="setFilter('${t}')">${t}</button>
  `).join('');
  renderRouteList();
}

window.setFilter = function(type) {
  state.filterType = type;
  document.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c.textContent===type));
  renderRouteList();
};

window.filterRoutes = function(q) {
  const v = q.toLowerCase();
  document.querySelectorAll('.route-card').forEach(card => {
    card.style.display = card.innerText.toLowerCase().includes(v) ? '' : 'none';
  });
};

function renderRouteList() {
  const list = document.getElementById('routes-list');
  const routes = state.filterType === 'Tümü' ? state.routes : state.routes.filter(r=>r.type===state.filterType);
  list.innerHTML = routes.map(r => {
    const isFav = state.favorites.includes(r.num);
    return `
      <div class="route-card" onclick="openRouteDetail('${r.id}')">
        <div class="route-card-top">
          <span class="route-badge" style="background:${r.colorBg};color:${r.color}">${r.num}</span>
          <span class="route-name">${r.name}</span>
          <button class="route-fav-btn${isFav?' active':''}" onclick="event.stopPropagation();toggleFav('${r.num}')">★</button>
        </div>
        <div class="route-card-meta">
          <span class="route-meta-item">🚏 ${r.stops.length} durak</span>
          <span class="route-meta-item">🕐 Her ${r.freq} dk</span>
          <span class="route-meta-item">📍 ${r.km} km</span>
          ${r.delay>0?`<span class="route-meta-item" style="color:var(--amber)">⚠ +${r.delay}dk</span>`:'<span class="route-meta-item" style="color:var(--teal)">✓ Zamanında</span>'}
        </div>
      </div>
    `;
  }).join('');
}

window.toggleFav = function(num) {
  const i = state.favorites.indexOf(num);
  if (i === -1) { state.favorites.push(num); showToast('⭐ Favorilere eklendi!'); }
  else          { state.favorites.splice(i,1); showToast('Favorilerden çıkarıldı');  }
  state.routes.forEach(r => r.isFav = state.favorites.includes(r.num));
  renderRouteList();
  renderFavSection();
  saveStorage();
};

window.removeFav = function(num) { toggleFav(num); };

// ─── ROUTE DETAIL ─────────────────────────────────────────────────────────

window.openRouteDetail = function(id, dirKey = null) {
  let origId = id;
  let selectedDir = dirKey;
  
  if (id.includes('-') && !id.startsWith('card-') && !id.startsWith('route-default')) {
    const lastDash = id.lastIndexOf('-');
    origId = id.substring(0, lastDash);
    if (!selectedDir) {
      selectedDir = id.substring(lastDash + 1);
    }
  }
  
  const r = state.routes.find(x => x.id === origId || x.id === id);
  if (!r) return;
  state.selectedRoute = r;
  state.selectedSeferMins = null;
  
  if (r.rawDirections) {
    const keys = Object.keys(r.rawDirections);
    state.selectedDirection = (selectedDir && r.rawDirections[selectedDir]) ? selectedDir : keys[0];
    const dirObj = r.rawDirections[state.selectedDirection];
    if (dirObj) {
      r.stops = dirObj.stops.map((s, idx) => ({
        name: s.name,
        isMajor: idx === 0 || idx === dirObj.stops.length - 1 || idx % 5 === 0,
        time: s.time || `${String(6 + Math.floor(idx * 0.8)).padStart(2, '0')}:${String((idx * 12) % 60).padStart(2, '0')}`,
        index: idx,
        code: s.code,
        lat: s.lat,
        lng: s.lng
      }));
    }
  }

  // Auto-set state.myStop if dashboard stop is active to align Homepage ETA and Detail Stop times
  if (state.dashboardStopName) {
    const stopIdx = r.stops.findIndex(s => s.name === state.dashboardStopName);
    if (stopIdx !== -1) {
      state.myStop = {
        routeId: r.id,
        stopIndex: stopIdx,
        stopName: state.dashboardStopName
      };
    }
  }

  const crowdedEmoji = { low: '🟢 Boş', moderate: '🟡 Orta Yoğun', high: '🔴 Çok Yoğun' }[r.crowdedness || 'low'];
  const acText = r.ac ? '❄️ Klima Aktif' : '💨 Doğal Havalandırma';
  const accText = r.accessible ? '♿ Engelli Rampası' : '';
  const comfortRow = `<div class="rdh-comfort" style="margin-top: 14px; font-size: 12px; color: var(--text2); display: flex; gap: 12px; align-items: center; background: rgba(255,255,255,0.05); padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border);">
    <span>${crowdedEmoji}</span>
    <span>•</span>
    <span>${acText}</span>
    ${accText ? `<span>•</span><span>${accText}</span>` : ''}
  </div>`;

  const activeBusCount = getRouteActiveBusCount(r);
  const hero = document.getElementById('route-detail-hero');
  hero.innerHTML = `
    <div class="rdh-top">
      <span class="rdh-badge" style="background:${r.colorBg};color:${r.color}">${r.num}</span>
      <div>
        <div class="rdh-name">${r.name}</div>
        <div class="rdh-sub">${r.type} • ${activeBusCount} aktif otobüs</div>
      </div>
    </div>
    <div class="rdh-stats">
      <div class="rdh-stat"><div class="rdh-stat-val">${r.stops.length}</div><div class="rdh-stat-lbl">Durak</div></div>
      <div class="rdh-stat"><div class="rdh-stat-val">${r.km}km</div><div class="rdh-stat-lbl">Mesafe</div></div>
      <div class="rdh-stat"><div class="rdh-stat-val">${r.delay===0?'⏱ OK':'+'+r.delay+'dk'}</div><div class="rdh-stat-lbl">Durum</div></div>
    </div>
    ${comfortRow}
    ${getDirectionSelectorHtml(r)}
    <div id="sefer-selector-container">${getSeferSelectorHtml(r)}</div>
  `;

  renderStopTimeline(r);



  showPage('page-route-detail');
  switchDetailTab('stops');
};

function getDirectionSelectorHtml(r) {
  if (!r.rawDirections) return '';
  const dirKeys = Object.keys(r.rawDirections);
  if (dirKeys.length <= 1) return '';
  
  const firstDirKey = dirKeys[0];
  let html = `<div class="direction-selector-wrap" style="padding: 10px 16px 0; display: flex; gap: 8px;">`;
  dirKeys.forEach(dirKey => {
    const dir = r.rawDirections[dirKey];
    const activeClass = state.selectedDirection === dirKey ? 'active' : '';
    const dirLabel = dirKey === firstDirKey ? '🔄 Gidiş Yönü' : '🔄 Geliş Yönü';
    html += `
      <button class="dir-btn ${activeClass}" 
              onclick="changeDirection('${dirKey}')"
              style="flex: 1; padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border); 
                     background: ${state.selectedDirection === dirKey ? 'var(--teal-dim)' : 'var(--surface)'}; 
                     color: ${state.selectedDirection === dirKey ? 'var(--teal)' : 'var(--text)'}; 
                     border-color: ${state.selectedDirection === dirKey ? 'var(--teal)' : 'var(--border)'};
                     font-family: var(--font); font-size: 12px; font-weight: 600; cursor: pointer; display:flex; flex-direction:column; align-items:center; justify-content:center;">
        <span>${dirLabel}</span>
        <span style="font-size: 9px; font-weight: 500; opacity: 0.75; margin-top: 2px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; max-width: 100%;">${dir.name}</span>
      </button>
    `;
  });
  html += `</div>`;
  return html;
}

window.changeDirection = function(dirKey) {
  state.selectedDirection = dirKey;
  state.selectedSeferMins = null;
  
  const r = state.selectedRoute;
  if (!r || !r.rawDirections) return;
  
  const dirObj = r.rawDirections[dirKey];
  if (dirObj) {
    r.stops = dirObj.stops.map((s, idx) => ({
      name: s.name,
      isMajor: idx === 0 || idx === dirObj.stops.length - 1 || idx % 5 === 0,
      time: s.time || `${String(6 + Math.floor(idx * 0.8)).padStart(2, '0')}:${String((idx * 12) % 60).padStart(2, '0')}`,
      index: idx,
      code: s.code,
      lat: s.lat,
      lng: s.lng
    }));
  }

  // Update state.myStop index for the new direction to maintain alignment
  if (state.dashboardStopName) {
    const stopIdx = r.stops.findIndex(s => s.name === state.dashboardStopName);
    if (stopIdx !== -1) {
      state.myStop = {
        routeId: r.id,
        stopIndex: stopIdx,
        stopName: state.dashboardStopName
      };
    } else {
      state.myStop = null;
    }
  } else if (state.myStop) {
    const newStopIdx = r.stops.findIndex(s => s.name === state.myStop.stopName);
    if (newStopIdx !== -1) {
      state.myStop.stopIndex = newStopIdx;
    } else {
      state.myStop = null;
    }
  }
  
  const heroStopsCountEl = document.querySelector('.rdh-stat:first-child .rdh-stat-val');
  if (heroStopsCountEl) {
    heroStopsCountEl.textContent = r.stops.length;
  }
  
  const selectorWrap = document.querySelector('.direction-selector-wrap');
  if (selectorWrap) {
    selectorWrap.outerHTML = getDirectionSelectorHtml(r);
  }
  
  const seferContainer = document.getElementById('sefer-selector-container');
  if (seferContainer) {
    seferContainer.innerHTML = getSeferSelectorHtml(r);
  }
  
  renderStopTimeline(r);
  if (document.getElementById('detail-content-schedule').style.display !== 'none') {
    renderSchedule(r);
  }
};

function getRouteDepartureTimeMins(r, dirKey, nowMins, stopIndex, perStop) {
  let times = [];
  if (r.rawDirections && r.rawDirections[dirKey]) {
    const sched = r.rawDirections[dirKey].schedule || {};
    times = sched[state.activeDayTab || 'weekday'] || [];
  } else {
    // Generate template schedule starting at 06:00 every r.freq mins
    let h = 6, m = 0;
    while (h < 24) {
      times.push(`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`);
      m += r.freq;
      if (m >= 60) { h += Math.floor(m / 60); m = m % 60; }
    }
  }
  
  const minsArray = times.map(tStr => {
    const p = tStr.split(':');
    return parseInt(p[0]) * 60 + parseInt(p[1]);
  }).sort((a,b) => a - b);
  
  if (minsArray.length === 0) {
    return nowMins;
  }
  
  const targetStopIdx = stopIndex >= 0 ? stopIndex : r.stops.length - 1;
  // Find first departure such that the bus reaches targetStopIdx in the future (>= nowMins)
  const nextDep = minsArray.find(dep => dep + targetStopIdx * perStop + (targetStopIdx > 0 ? r.delay : 0) >= nowMins);
  if (nextDep !== undefined) {
    return nextDep;
  }
  
  return minsArray[0] + 24 * 60; // next day
}

function isStopFavorited(cityId, stopName) {
  if (!state.favoriteStops) return false;
  return state.favoriteStops.some(f => f.cityId === cityId && f.stopName === stopName);
}

// Durak zaman çizelgesini çiz (durak seçimi ile)
function renderStopTimeline(r) {
  const myStopIdx = (state.myStop && state.myStop.routeId === r.id) ? state.myStop.stopIndex : -1;
  const perStop = getPerStopMins(r);

  const startTripBtn = myStopIdx >= 0 && myStopIdx < r.stops.length - 1
    ? `<button class="btn-primary" onclick="startActiveTrip('${r.id}', ${myStopIdx})" style="margin: 12px 0 16px; background: linear-gradient(135deg, var(--teal), var(--indigo));">🚌 Otobüse Bin (Seyahati Başlat)</button>`
    : '';

  const simDate = getSimulatedDate();
  const nowMins = simDate.getHours() * 60 + simDate.getMinutes();
  const dirKey = r.rawDirections ? state.selectedDirection : '0';
  const depMins = state.selectedSeferMins !== null 
    ? state.selectedSeferMins 
    : getRouteDepartureTimeMins(r, dirKey, nowMins, myStopIdx, perStop);

  const stopsEl = document.getElementById('route-stops');
  stopsEl.innerHTML = `
    <div class="stop-header">
      <h3>🚏 Güzergah Durakları</h3>
      ${myStopIdx >= 0
        ? `<span class="my-stop-tag">📍 ${r.stops[myStopIdx].name}</span>`
        : '<span class="stop-hint">Durağınızı seçin 👇</span>'}
    </div>
    ${startTripBtn}
    <div class="stop-timeline">` +
    r.stops.map((s, i) => {
      const isMyStop = i === myStopIdx;
      const arrivalMins = Math.round(depMins + i * perStop + (i > 0 ? r.delay : 0));
      const isPassed = arrivalMins < nowMins;
      const minsAway = Math.max(0, arrivalMins - nowMins);
      
      const etaLabel = myStopIdx >= 0
        ? (isPassed
            ? '<span class="stop-passed">Geçildi</span>'
            : isMyStop
              ? '<span class="stop-here-label">📍 Buradasınız</span>'
              : `<span class="stop-eta">${minsAway} dk sonra</span>`)
        : (isPassed
            ? '<span class="stop-passed">Geçildi</span>'
            : `<span class="stop-eta">${minsAway} dk sonra</span>`);
        
      const date = getSimulatedDate();
      date.setHours(Math.floor(arrivalMins / 60) % 24);
      date.setMinutes(arrivalMins % 60);
      const clockTimeStr = String(date.getHours()).padStart(2, '0') + ':' + String(date.getMinutes()).padStart(2, '0');

      return `
      <div class="stop-item${isMyStop?' stop-item-active':''}${isPassed?' stop-item-passed':''}">
        <div class="stop-line">
          <div class="stop-dot${s.isMajor?' major':''}${isMyStop?' stop-dot-me':''}"></div>
          ${i<r.stops.length-1 ? '<div class="stop-connector"></div>' : ''}
        </div>
        <div class="stop-info">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="stop-name">${s.name}</div>
            <button class="btn-fav-stop" onclick="event.stopPropagation(); toggleFavoriteStop('${state.city.id}', '${s.name.replace(/'/g, "\\'")}')" 
                    style="background:none; border:none; color:var(--amber); font-size:16px; cursor:pointer; padding:2px; display:inline-flex; align-items:center;" 
                    title="Favorilere Ekle">
              ${isStopFavorited(state.city.id, s.name) ? '★' : '☆'}
            </button>
          </div>
          <div class="stop-time-row">
            <span class="stop-time">${clockTimeStr}</span>
            ${etaLabel}
          </div>
        </div>
        <button class="btn-im-here${isMyStop?' active':''}"
          onclick="selectMyStop('${r.id}',${i},'${s.name}')"
          title="Ben buradayım">
          ${isMyStop ? '✓' : '📍'}
        </button>
      </div>`;
    }).join('') + '</div>';
}

window.selectMyStop = function(routeId, stopIndex, stopName) {
  if (state.myStop && state.myStop.routeId === routeId && state.myStop.stopIndex === stopIndex) {
    state.myStop = null;
    state.dashboardStopName = null;
    showToast('📍 Durak seçimi kaldırıldı');
  } else {
    state.myStop = { routeId, stopIndex, stopName };
    state.dashboardStopName = stopName;
    showToast(`📍 ${stopName} – durağına geliş süreleri hesaplanıyor`);
  }
  const r = state.routes.find(x=>x.id===routeId);
  if (r) renderStopTimeline(r);
  generateArrivals();
  if (state.currentPage === 'page-dashboard') renderArrivals();
};

window.toggleFavoriteStop = function(cityId, stopName) {
  if (!state.favoriteStops) state.favoriteStops = [];
  const idx = state.favoriteStops.findIndex(f => f.cityId === cityId && f.stopName === stopName);
  if (idx >= 0) {
    state.favoriteStops.splice(idx, 1);
    showToast(`☆ Durak favorilerden çıkarıldı: ${stopName}`);
  } else {
    state.favoriteStops.push({ cityId, stopName });
    showToast(`★ Durak favorilere eklendi: ${stopName}`);
  }
  saveStorage();
  
  if (state.selectedRoute) {
    renderStopTimeline(state.selectedRoute);
  }
  
  renderFavoriteStopsWidget();
};

function getArrivalsForStop(stopName) {
  const simDate = getSimulatedDate();
  const hour = simDate.getHours();
  const min = simDate.getMinutes();
  const nowMins = hour * 60 + min;
  
  const tempArrivals = [];
  
  state.routes.forEach(r => {
    const isStandard = !isLineOperating24h(r.num);
    const isClosed = isStandard && (hour >= 0 && hour < 6);
    const perStop = getPerStopMins(r);
    
    if (r.rawDirections) {
      // Kocaeli bidirectional routes
      Object.keys(r.rawDirections).forEach(dirKey => {
        const dirObj = r.rawDirections[dirKey];
        const stopsList = dirObj.stops || [];
        const stopIdx = stopsList.findIndex(s => s.name === stopName);
        
        if (stopIdx !== -1) {
          const depMins = getRouteDepartureTimeMins(r, dirKey, nowMins, stopIdx, perStop);
          const arrivalMins = depMins + stopIdx * perStop + (stopIdx > 0 ? r.delay : 0);
          let etaTotal = Math.round(arrivalMins - nowMins);
          if (etaTotal < 0) etaTotal = 0;
          
          const dirLabel = dirKey === '0' ? 'Gidiş Yönü' : 'Geliş Yönü';
          
          tempArrivals.push({
            num: r.num,
            color: r.color,
            colorBg: r.colorBg,
            dirName: `${dirLabel} (${dirObj.name})`,
            etaTotal,
            isClosed
          });
        }
      });
    } else {
      // Istanbul template routes
      const stopIdx = r.stops.findIndex(s => s.name === stopName);
      if (stopIdx !== -1) {
        const depMins = getRouteDepartureTimeMins(r, '0', nowMins, stopIdx, perStop);
        const arrivalMins = depMins + stopIdx * perStop + (stopIdx > 0 ? r.delay : 0);
        let etaTotal = Math.round(arrivalMins - nowMins);
        if (etaTotal < 0) etaTotal = 0;
        
        tempArrivals.push({
          num: r.num,
          color: r.color,
          colorBg: r.colorBg,
          dirName: 'Gidiş Yönü',
          etaTotal,
          isClosed
        });
      }
    }
  });
  
  tempArrivals.sort((a, b) => {
    if (a.isClosed && !b.isClosed) return 1;
    if (!a.isClosed && b.isClosed) return -1;
    return a.etaTotal - b.etaTotal;
  });
  
  return tempArrivals;
}

window.renderFavoriteStopsWidget = function() {
  const widgetEl = document.getElementById('favorite-stops-widget');
  if (!widgetEl) return;
  
  const currentCityId = state.city ? state.city.id : '';
  if (!state.favoriteStops) state.favoriteStops = [];
  
  const cityFavs = state.favoriteStops.filter(f => f.cityId === currentCityId);
  
  if (cityFavs.length === 0) {
    widgetEl.style.display = 'none';
    widgetEl.innerHTML = '';
    return;
  }
  
  widgetEl.style.display = 'block';
  
  let html = `
    <div class="section-header">
      <span class="section-label">⭐ Favori Duraklarım</span>
    </div>
    <div class="fav-stops-container" style="display:flex; flex-direction:column; gap:12px;">
  `;
  
  cityFavs.forEach(fav => {
    const arrivals = getArrivalsForStop(fav.stopName).slice(0, 3);
    
    let arrivalsHtml = '';
    if (arrivals.length === 0) {
      arrivalsHtml = `<div style="font-size:12px; color:var(--text3); padding:4px 0;">Bu duraktan geçen aktif sefer bulunmamaktadır.</div>`;
    } else {
      arrivalsHtml = arrivals.map(arr => {
        const etaText = arr.isClosed 
          ? '<span style="font-size:11px; font-weight:700; color:var(--text3);">Servis Dışı</span>' 
          : `<span style="font-size:13px; font-weight:800; color:var(--teal);">${arr.etaTotal} <span style="font-size:10px; font-weight:600; color:var(--text3);">dk</span></span>`;
          
        return `
          <div class="fav-stop-arrival-row">
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="route-badge" style="background:${arr.colorBg}; color:${arr.color}; border: 1.5px solid ${arr.color}; padding:2px 8px; border-radius:6px; font-size:11px; font-weight:800; font-family:var(--font);">${arr.num}</span>
              <span style="font-size:12px; font-weight:700; color:var(--text2); text-overflow:ellipsis; overflow:hidden; white-space:nowrap; max-width:160px;">${arr.dirName}</span>
            </div>
            <div>
              ${etaText}
            </div>
          </div>
        `;
      }).join('');
    }
    
    html += `
      <div class="fav-stop-card">
        <div class="fav-stop-header">
          <div>
            <div class="fav-stop-name">${fav.stopName}</div>
            <div class="fav-stop-city">${state.city ? state.city.name : ''} Ulaşım</div>
          </div>
          <button onclick="event.stopPropagation(); toggleFavoriteStop('${currentCityId}', '${fav.stopName.replace(/'/g, "\\'")}')" 
                  style="background:none; border:none; color:var(--amber); font-size:18px; cursor:pointer; padding:2px;"
                  title="Favoriden Kaldır">★</button>
        </div>
        <div class="fav-stop-arrivals">
          ${arrivalsHtml}
        </div>
      </div>
    `;
  });
  
  html += `</div>`;
  widgetEl.innerHTML = html;
};

// ─── ROUTE DETAIL TABS ───────────────────────────────────────────

window.switchDetailTab = function(tab) {
  ['stops','schedule'].forEach(t => {
    const btn = document.getElementById(`tab-${t}`);
    const content = document.getElementById(`detail-content-${t}`);
    if (btn) btn.classList.toggle('active', t === tab);
    if (content) content.style.display = t === tab ? '' : 'none';
  });
  if (tab === 'schedule' && state.selectedRoute) renderSchedule(state.selectedRoute);
};

function getRouteScheduleTimes(r, dirKey) {
  let times = [];
  if (r.rawDirections && r.rawDirections[dirKey]) {
    const sched = r.rawDirections[dirKey].schedule || {};
    times = sched[state.activeDayTab || 'weekday'] || [];
  } else {
    let h = 6, m = 0;
    while (h < 24) {
      times.push(`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`);
      m += r.freq;
      if (m >= 60) { h += Math.floor(m / 60); m = m % 60; }
    }
  }
  return times;
}

function getSeferSelectorHtml(r) {
  const dirKey = r.rawDirections ? state.selectedDirection : '0';
  const times = getRouteScheduleTimes(r, dirKey);
  if (times.length === 0) return '';
  
  const simDate = getSimulatedDate();
  const nowMins = simDate.getHours() * 60 + simDate.getMinutes();
  
  const minsArray = times.map(tStr => {
    const p = tStr.split(':');
    return parseInt(p[0]) * 60 + parseInt(p[1]);
  });
  
  let defaultMins = minsArray.find(m => m >= nowMins);
  if (defaultMins === undefined) defaultMins = minsArray[0];
  
  if (state.selectedSeferMins === null) {
    state.selectedSeferMins = defaultMins;
  }
  
  let html = `
    <div class="sefer-selector-wrap" style="padding: 10px 0 0; display: flex; flex-direction: column; gap: 6px;">
      <label style="font-size: 11px; font-weight: 800; color: var(--text2); text-transform: uppercase; letter-spacing: 0.5px;">Sefer Seçimi (Kalkış Saati)</label>
      <select id="sefer-select" onchange="changeSelectedSefer(this.value)" 
              style="width: 100%; background: var(--surface); border: 1.5px solid var(--border); border-radius: 8px; padding: 10px 12px; color: var(--text); font-family: var(--font); font-size: 13px; font-weight: 700; cursor: pointer; outline: none; transition: 0.2s;">
  `;
  
  times.forEach((tStr, idx) => {
    const mMins = minsArray[idx];
    const isSelected = mMins === state.selectedSeferMins ? 'selected' : '';
    const status = mMins >= nowMins ? '' : ' (Geçmiş)';
    html += `<option value="${mMins}" ${isSelected}>Sefer: ${tStr}${status}</option>`;
  });
  
  html += `
      </select>
    </div>
  `;
  return html;
}

window.changeSelectedSefer = function(seferMins) {
  state.selectedSeferMins = parseInt(seferMins);
  if (state.selectedRoute) {
    renderStopTimeline(state.selectedRoute);
  }
};

window.selectSeferFromSchedule = function(tStr) {
  const p = tStr.split(':');
  const mMins = parseInt(p[0]) * 60 + parseInt(p[1]);
  changeSelectedSefer(mMins);
  const selectEl = document.getElementById('sefer-select');
  if (selectEl) {
    selectEl.value = mMins;
  }
  if (state.selectedRoute) {
    renderSchedule(state.selectedRoute);
  }
  showToast(`🕒 Sefer seçildi: ${tStr}`);
};

function generateSchedule(route) {
  const groups = {
    'Sabah':  { label: '06:00 – 10:00', times: [] },
    'Öğle':   { label: '10:00 – 16:00', times: [] },
    'Akşam':  { label: '16:00 – 22:00', times: [] },
    'Gece':   { label: '22:00 – 00:30', times: [] },
  };
  const now = getSimulatedDate();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  
  let targetMins = nowMins;
  if (state.selectedSeferMins !== null) {
    targetMins = state.selectedSeferMins;
  }
  
  let closestTime = null;
  let closestDiff = Infinity;
  let h = 6, m = 0;
  while (h < 24) {
    const timeStr = `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}`;
    const timeMins = h * 60 + m;
    const diff = Math.abs(timeMins - targetMins);
    if (diff < closestDiff) { closestDiff = diff; closestTime = timeStr; }
    const delayed = route.delay > 0 && Math.random() < 0.25;
    const entry = { time: timeStr, delayed };
    if (h < 10) groups['Sabah'].times.push(entry);
    else if (h < 16) groups['Öğle'].times.push(entry);
    else if (h < 22) groups['Akşam'].times.push(entry);
    else groups['Gece'].times.push(entry);
    m += route.freq;
    if (m >= 60) { h += Math.floor(m / 60); m = m % 60; }
    if (h >= 24) break;
  }
  return { groups, closestTime };
}

function renderSchedule(route) {
  const content = document.getElementById('schedule-content');
  if (!content) return;
  
  if (route.rawDirections && state.selectedDirection) {
    const dirObj = route.rawDirections[state.selectedDirection];
    const sched = dirObj.schedule || { weekday: [], saturday: [], sunday: [] };
    
    if (!state.activeDayTab) state.activeDayTab = 'weekday';
    
    const times = sched[state.activeDayTab] || [];
    
    let tabsHtml = `
      <div class="schedule-day-tabs" style="display: flex; gap: 8px; margin-bottom: 16px;">
        <button class="day-tab ${state.activeDayTab === 'weekday' ? 'active' : ''}" 
                onclick="changeScheduleDay('weekday')"
                style="flex: 1; padding: 8px; border-radius: 6px; border: 1px solid var(--border);
                       background: ${state.activeDayTab === 'weekday' ? 'var(--teal-dim)' : 'var(--surface)'};
                       color: ${state.activeDayTab === 'weekday' ? 'var(--teal)' : 'var(--text)'};
                       border-color: ${state.activeDayTab === 'weekday' ? 'var(--teal)' : 'var(--border)'};
                       font-size: 11px; font-weight: 700; cursor: pointer; font-family: var(--font);">
          Hafta İçi (${sched.weekday.length})
        </button>
        <button class="day-tab ${state.activeDayTab === 'saturday' ? 'active' : ''}" 
                onclick="changeScheduleDay('saturday')"
                style="flex: 1; padding: 8px; border-radius: 6px; border: 1px solid var(--border);
                       background: ${state.activeDayTab === 'saturday' ? 'var(--teal-dim)' : 'var(--surface)'};
                       color: ${state.activeDayTab === 'saturday' ? 'var(--teal)' : 'var(--text)'};
                       border-color: ${state.activeDayTab === 'saturday' ? 'var(--teal)' : 'var(--border)'};
                       font-size: 11px; font-weight: 700; cursor: pointer; font-family: var(--font);">
          Cumartesi (${sched.saturday.length})
        </button>
        <button class="day-tab ${state.activeDayTab === 'sunday' ? 'active' : ''}" 
                onclick="changeScheduleDay('sunday')"
                style="flex: 1; padding: 8px; border-radius: 6px; border: 1px solid var(--border);
                       background: ${state.activeDayTab === 'sunday' ? 'var(--teal-dim)' : 'var(--surface)'};
                       color: ${state.activeDayTab === 'sunday' ? 'var(--teal)' : 'var(--text)'};
                       border-color: ${state.activeDayTab === 'sunday' ? 'var(--teal)' : 'var(--border)'};
                       font-size: 11px; font-weight: 700; cursor: pointer; font-family: var(--font);">
          Pazar (${sched.sunday.length})
        </button>
      </div>
    `;
    
    let timesHtml = '';
    if (times.length === 0) {
      timesHtml = `<div style="text-align: center; color: var(--text3); padding: 20px; font-size: 13px;">Bu gün için sefer saati bulunmamaktadır.</div>`;
    } else {
      const now = getSimulatedDate();
      const nowMins = now.getHours() * 60 + now.getMinutes();
      
      let closestIdx = -1;
      if (state.selectedSeferMins !== null) {
        closestIdx = times.findIndex(tStr => {
          const parts = tStr.split(':');
          return parseInt(parts[0]) * 60 + parseInt(parts[1]) === state.selectedSeferMins;
        });
      }
      
      if (closestIdx === -1) {
        let closestDiff = Infinity;
        times.forEach((tStr, idx) => {
          const parts = tStr.split(':');
          if (parts.length === 2) {
            const tMins = parseInt(parts[0]) * 60 + parseInt(parts[1]);
            const diff = tMins - nowMins;
            if (diff >= 0 && diff < closestDiff) {
              closestDiff = diff;
              closestIdx = idx;
            }
          }
        });
      }
      
      if (closestIdx === -1) closestIdx = 0;
      
      timesHtml = `<div class="schedule-times" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;">`;
      times.forEach((tStr, idx) => {
        const isActive = idx === closestIdx;
        timesHtml += `
          <div class="schedule-time ${isActive ? 'active' : ''}" 
               onclick="selectSeferFromSchedule('${tStr}')"
               style="padding: 10px; border-radius: 8px; border: 1px solid ${isActive ? 'var(--teal)' : 'var(--border)'};
                      background: ${isActive ? 'var(--teal-dim)' : 'var(--surface)'};
                      color: ${isActive ? 'var(--teal)' : 'var(--text)'};
                      text-align: center; font-weight: 700; font-size: 13px; cursor: pointer; transition: 0.2s;">
            ${tStr}
          </div>
        `;
      });
      timesHtml += `</div>`;
    }
    
    content.innerHTML = tabsHtml + timesHtml;
  } else {
    const { groups, closestTime } = generateSchedule(route);
    content.innerHTML = Object.entries(groups).map(([name, g]) => {
      if (!g.times.length) return '';
      return `
        <div class="schedule-group">
          <div class="schedule-group-title">${name} <span style="font-weight:500;font-size:11px">${g.label}</span></div>
          <div class="schedule-times">
            ${g.times.map(t => {
              const isActive = t.time === closestTime;
              return `
              <div class="schedule-time${isActive ? ' active' : ''}${t.delayed ? ' delayed' : ''}"
                   onclick="selectSeferFromSchedule('${t.time}')"
                   style="cursor: pointer; transition: 0.2s;">
                ${t.time}${t.delayed ? ' ⚠' : ''}
              </div>`;
            }).join('')}
          </div>
        </div>`;
    }).join('');
  }
}

window.changeScheduleDay = function(day) {
  state.activeDayTab = day;
  state.selectedSeferMins = null;
  const seferContainer = document.getElementById('sefer-selector-container');
  if (seferContainer && state.selectedRoute) {
    seferContainer.innerHTML = getSeferSelectorHtml(state.selectedRoute);
  }
  if (state.selectedRoute) {
    renderSchedule(state.selectedRoute);
    renderStopTimeline(state.selectedRoute);
  }
};

// ─── NEARBY STOPS ───────────────────────────────────────────────

function simpleHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function haversineDist(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

window.initNearbyStops = function() {
  const sec  = document.getElementById('nearby-section');
  const list = document.getElementById('nearby-list');
  if (!sec || !list) return;
  if (!state.city) return;

  if (!navigator.geolocation) {
    sec.style.display = 'none'; return;
  }

  sec.style.display = '';
  list.innerHTML = '<button class="nearby-location-btn" style="cursor:default">📍 Konum alınıyor...</button>';

  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude: lat, longitude: lng } = pos.coords;
      const allStops = [];
      state.routes.forEach(r => {
        r.stops.forEach((s, i) => {
          const h = simpleHash(r.num + s.name + i);
          const sLat = s.lat || (lat + (((h % 1000) - 500) / 45000));
          const sLng = s.lng || (lng + (((Math.floor(h/1000) % 1000) - 500) / 45000));
          const dist = haversineDist(lat, lng, sLat, sLng);
          const walkMins = Math.max(1, Math.round(dist / 80));
          allStops.push({ routeNum: r.num, routeName: r.name, color: r.color, stopName: s.name, dist, walkMins, routeId: r.id });
        });
      });
      allStops.sort((a, b) => a.dist - b.dist);
      const near = allStops.slice(0, 3);
      list.innerHTML = near.map(s => `
        <div class="nearby-item" onclick="openRouteDetail('${s.routeId}')">
          <div class="nearby-icon">🚏</div>
          <div class="nearby-info">
            <div class="nearby-name">${s.stopName}</div>
            <div class="nearby-route"><span style="color:${s.color};font-weight:700">${s.routeNum}</span> • ${s.routeName}</div>
          </div>
          <div class="nearby-walk">🚶 ${s.walkMins} dk</div>
        </div>
      `).join('');
    },
    () => {
      list.innerHTML = '<button class="nearby-location-btn" onclick="initNearbyStops()">📍 Konuma İzin Ver</button>';
    }
  );
};

// ─── ROUTE PLANNER ──────────────────────────────────────────────

function normalizeStopName(name) {
  if (!name) return '';
  try {
    return name.toString().toLocaleUpperCase('tr-TR').replace(/\s+/g, ' ').replace(/\s+\d+$/, '').trim();
  } catch (e) {
    return name.toString().toUpperCase().replace(/\s+/g, ' ').replace(/\s+\d+$/, '').trim();
  }
}

function getDisplayName(name) {
  if (!name) return '';
  return name.toString().replace(/\s+\d+$/, '').trim();
}

function initPlanner() {
  const fromEl = document.getElementById('planner-from');
  const toEl   = document.getElementById('planner-to');
  const fromListEl = document.getElementById('planner-from-list');
  const toListEl   = document.getElementById('planner-to-list');
  if (!fromEl || !toEl || !fromListEl || !toListEl || !state.city) {
    const res = document.getElementById('planner-result');
    if (res) res.innerHTML = '<div class="planner-no-city">🏩 Önce ana sayfadan bir şehir seçin.</div>';
    return;
  }
  // Display ALL stops of all routes for both cities, normalized to display names without trailing platform digits
  const rawStops = state.routes.flatMap(r => {
    if (r.rawDirections) {
      return Object.values(r.rawDirections).flatMap(d => d.stops.map(s => s.name));
    }
    return r.stops.map(s => s.name);
  });
  const stops = [...new Set(rawStops.map(getDisplayName))].sort();
  
  const opts = stops.map(s => `<option value="${s}"></option>`).join('');
  fromListEl.innerHTML = opts;
  toListEl.innerHTML   = opts;
  
  fromEl.placeholder = 'Durak adı yazın veya seçin...';
  toEl.placeholder   = 'Durak adı yazın veya seçin...';
  
  if (stops.length > 0 && !fromEl.value) fromEl.value = stops[0];
  if (stops.length > 1 && !toEl.value) toEl.value = stops[Math.min(2, stops.length-1)];
}

window.swapPlannerStops = function() {
  const f = document.getElementById('planner-from');
  const t = document.getElementById('planner-to');
  if (!f || !t) return;
  [f.value, t.value] = [t.value, f.value];
};

function findRoutePaths(from, to) {
  const directPaths = [];
  const transferPaths = [];
  
  const normFrom = normalizeStopName(from);
  const normTo = normalizeStopName(to);
  
  // 1. Direct paths
  for (const r of state.routes) {
    if (r.rawDirections) {
      Object.keys(r.rawDirections).forEach(dirKey => {
        const dirObj = r.rawDirections[dirKey];
        const stops = dirObj.stops || [];
        const fi = stops.findIndex(s => normalizeStopName(s.name) === normFrom);
        const ti = stops.findIndex(s => normalizeStopName(s.name) === normTo);
        if (fi !== -1 && ti !== -1 && ti > fi) {
          const dirLabel = dirKey === '0' ? 'Gidiş Yönü' : 'Geliş Yönü';
          directPaths.push([
            {
              route: r,
              dirKey: dirKey,
              dirName: `${dirLabel} (${dirObj.name})`,
              from: stops[fi].name,
              to: stops[ti].name,
              stopsCount: ti - fi,
              km: r.km * ((ti - fi) / Math.max(1, stops.length))
            }
          ]);
        }
      });
    } else {
      const fi = r.stops.findIndex(s => normalizeStopName(s.name) === normFrom);
      const ti = r.stops.findIndex(s => normalizeStopName(s.name) === normTo);
      if (fi !== -1 && ti !== -1 && ti > fi) {
        directPaths.push([
          {
            route: r,
            dirKey: '0',
            dirName: "Gidiş Yönü",
            from: r.stops[fi].name,
            to: r.stops[ti].name,
            stopsCount: ti - fi,
            km: r.km * ((ti - fi) / Math.max(1, r.stops.length))
          }
        ]);
      }
    }
  }
  
  // 2. Transfer paths (limit to max 1 transfer)
  if (directPaths.length === 0) { // Only search transfers if we have NO direct paths
    for (const r1 of state.routes) {
      const dirKeys1 = r1.rawDirections ? Object.keys(r1.rawDirections) : ['0'];
      for (const dk1 of dirKeys1) {
        const stops1 = r1.rawDirections ? r1.rawDirections[dk1].stops : r1.stops;
        const fi = stops1.findIndex(s => normalizeStopName(s.name) === normFrom);
        if (fi === -1) continue;
        
        // Loop intermediate stops
        for (let i = fi + 1; i < stops1.length; i++) {
          const transferStopObj = stops1[i];
          const normTransferStop = normalizeStopName(transferStopObj.name);
          
          for (const r2 of state.routes) {
            if (r1.num === r2.num) continue;
            const dirKeys2 = r2.rawDirections ? Object.keys(r2.rawDirections) : ['0'];
            for (const dk2 of dirKeys2) {
              const stops2 = r2.rawDirections ? r2.rawDirections[dk2].stops : r2.stops;
              const ti = stops2.findIndex(s => normalizeStopName(s.name) === normTo);
              const tfi = stops2.findIndex(s => normalizeStopName(s.name) === normTransferStop);
              
              if (ti !== -1 && tfi !== -1 && ti > tfi) {
                const dirLabel1 = r1.rawDirections ? (dk1 === '0' ? 'Gidiş Yönü' : 'Geliş Yönü') : 'Gidiş Yönü';
                const dirLabel2 = r2.rawDirections ? (dk2 === '0' ? 'Gidiş Yönü' : 'Geliş Yönü') : 'Gidiş Yönü';
                const name1 = r1.rawDirections ? r1.rawDirections[dk1].name : r1.name;
                const name2 = r2.rawDirections ? r2.rawDirections[dk2].name : r2.name;
                
                transferPaths.push([
                  {
                    route: r1,
                    dirKey: dk1,
                    dirName: `${dirLabel1} (${name1})`,
                    from: stops1[fi].name,
                    to: transferStopObj.name,
                    stopsCount: i - fi,
                    km: r1.km * ((i - fi) / Math.max(1, stops1.length))
                  },
                  {
                    route: r2,
                    dirKey: dk2,
                    dirName: `${dirLabel2} (${name2})`,
                    from: stops2[tfi].name,
                    to: stops2[ti].name,
                    stopsCount: ti - tfi,
                    km: r2.km * ((ti - tfi) / Math.max(1, stops2.length))
                  }
                ]);
              }
            }
          }
        }
      }
    }
  }
  
  // Combine, sort by duration
  const allPaths = [...directPaths, ...transferPaths];
  allPaths.sort((a, b) => {
    const getDur = path => {
      let total = 0;
      path.forEach(step => {
        const perStop = getPerStopMins(step.route);
        total += step.stopsCount * perStop + step.route.delay;
      });
      if (path.length > 1) total += 5 * (path.length - 1);
      return total;
    };
    return getDur(a) - getDur(b);
  });
  
  return allPaths.slice(0, 5);
}

window.planRoute = function() {
  const from = document.getElementById('planner-from')?.value;
  const to   = document.getElementById('planner-to')?.value;
  const res  = document.getElementById('planner-result');
  if (!res) return;
  if (!state.city) { res.innerHTML = '<div class="planner-no-city">🏩 Önce bir şehir seçin.</div>'; return; }
  if (!from || !to || from === to) { showToast('⚠ Farklı iki durak seçin'); return; }

  const paths = findRoutePaths(from, to);

  if (paths && paths.length > 0) {
    const isKocaeli = (state.city?.id === 'kocaeli');

    let html = `
      <div style="font-size:12px; font-weight:800; color:var(--text3); text-transform:uppercase; margin: 15px 0 10px; letter-spacing:0.5px;">
        🔍 Bulunan Güzergah Seçenekleri (${paths.length} Alternatif)
      </div>
      <div style="display:flex; flex-direction:column; gap:16px;">
    `;

    paths.forEach((path, pathIdx) => {
      if (path.length === 1) {
        const step = path[0];
        const r = step.route;
        const stops = step.stopsCount;
        const perStop = getPerStopMins(r);
        const dur = Math.round(stops * perStop + r.delay);
        html += `
          <div class="planner-result-card">
            <div class="planner-result-header">✅ Seçenek ${pathIdx + 1}: Direkt Hat (${r.num})</div>
            <div class="planner-step">
              <div class="planner-step-icon">🚶</div>
              <div class="planner-step-info"><div class="planner-step-title">📍 ${from}</div><div class="planner-step-sub">Başlangıç durağı</div></div>
            </div>
            <div class="planner-step" onclick="openRouteDetail('${r.id}', '${step.dirKey}')" style="cursor:pointer; border-radius:8px; padding:4px; transition: .2s; background: rgba(255,255,255,0.02); border:1px dashed var(--border);">
              <div class="planner-step-icon" style="background:${r.colorBg};color:${r.color}">${r.num}</div>
              <div class="planner-step-info"><div class="planner-step-title">${r.num} – ${r.name} ➔</div><div class="planner-step-sub">${stops} durak • ${r.type}${r.delay>0?` • ⚠ +${r.delay}dk`:''} (${step.dirName})</div></div>
            </div>
            <div class="planner-step">
              <div class="planner-step-icon">🏁</div>
              <div class="planner-step-info"><div class="planner-step-title">🏁 ${to}</div><div class="planner-step-sub">Varış durağı</div></div>
            </div>
            <div class="planner-summary">
              <div class="planner-sum-item"><div class="planner-sum-val">~${dur}dk</div><div class="planner-sum-label">Süre</div></div>
              <div class="planner-sum-item"><div class="planner-sum-val">0</div><div class="planner-sum-label">Aktarma</div></div>
              <div class="planner-sum-item" style="flex-grow: 1;">
                <div class="planner-sum-label" style="margin-bottom: 4px;">${isKocaeli ? 'Kentkart Ücret Detayı' : 'İstanbulkart Ücret Detayı'}</div>
                <div style="display: flex; flex-wrap: wrap; gap: 8px 12px; background: rgba(255,255,255,0.03); border: 1px solid var(--border); padding: 6px 12px; border-radius: 8px; font-size: 11px; width: fit-content; line-height: 1.4;">
                  <span style="color:var(--text1)">👨‍💼 Tam: <b style="color:var(--teal)">₺${isKocaeli ? '42.00' : '8.00'}</b></span>
                  <span style="border-left: 1px solid var(--border); padding-left: 12px; color:var(--text1)">🎓 Öğrenci: <b style="color:var(--teal)">₺${isKocaeli ? '20.50' : '4.00'}</b></span>
                  <span style="border-left: 1px solid var(--border); padding-left: 12px; color:var(--text1)">💳 Abonman: <b style="color:var(--teal)">${isKocaeli ? '58 Knt.' : '1 Knt.'}</b></span>
                </div>
              </div>
            </div>
          </div>`;
      } else if (path.length === 2) {
        const step1 = path[0];
        const step2 = path[1];
        const r1 = step1.route;
        const r2 = step2.route;
        
        const perStop1 = getPerStopMins(r1);
        const dur1 = Math.round(step1.stopsCount * perStop1 + r1.delay);
        
        const perStop2 = getPerStopMins(r2);
        const dur2 = Math.round(step2.stopsCount * perStop2 + r2.delay);
        
        const totalDur = dur1 + dur2 + 5; // 5 mins transfer wait time
        
        html += `
          <div class="planner-result-card">
            <div class="planner-result-header">🔄 Seçenek ${pathIdx + 1}: Aktarmalı Güzergah (${r1.num} ➔ ${r2.num})</div>
            <div class="planner-step">
              <div class="planner-step-icon">🚶</div>
              <div class="planner-step-info"><div class="planner-step-title">📍 ${from}</div><div class="planner-step-sub">Başlangıç durağı</div></div>
            </div>
            <div class="planner-step" onclick="openRouteDetail('${r1.id}', '${step1.dirKey}')" style="cursor:pointer; border-radius:8px; padding:4px; transition: .2s; background: rgba(255,255,255,0.02); border:1px dashed var(--border);">
              <div class="planner-step-icon" style="background:${r1.colorBg};color:${r1.color}">${r1.num}</div>
              <div class="planner-step-info"><div class="planner-step-title">${r1.num} – ${r1.name} ➔</div><div class="planner-step-sub">${step1.stopsCount} durak • ${r1.type}${r1.delay>0?` • ⚠ +${r1.delay}dk`:''} (${step1.dirName})</div></div>
            </div>
            <div class="planner-step">
              <div class="planner-step-icon">🔄</div>
              <div class="planner-step-info"><div class="planner-step-title">Aktarma Noktası: ${step1.to}</div><div class="planner-step-sub">Diğer hatta geçiş yapın (~5 dk beklemeli)</div></div>
            </div>
            <div class="planner-step" onclick="openRouteDetail('${r2.id}', '${step2.dirKey}')" style="cursor:pointer; border-radius:8px; padding:4px; transition: .2s; background: rgba(255,255,255,0.02); border:1px dashed var(--border);">
              <div class="planner-step-icon" style="background:${r2.colorBg};color:${r2.color}">${r2.num}</div>
              <div class="planner-step-info"><div class="planner-step-title">${r2.num} – ${r2.name} ➔</div><div class="planner-step-sub">${step2.stopsCount} durak • ${r2.type}${r2.delay>0?` • ⚠ +${r2.delay}dk`:''} (${step2.dirName})</div></div>
            </div>
            <div class="planner-step">
              <div class="planner-step-icon">🏁</div>
              <div class="planner-step-info"><div class="planner-step-title">🏁 ${to}</div><div class="planner-step-sub">Varış durağı</div></div>
            </div>
            <div class="planner-summary">
              <div class="planner-sum-item"><div class="planner-sum-val">~${totalDur}dk</div><div class="planner-sum-label">Süre</div></div>
              <div class="planner-sum-item"><div class="planner-sum-val">1</div><div class="planner-sum-label">Aktarma</div></div>
              <div class="planner-sum-item" style="flex-grow: 1;">
                <div class="planner-sum-label" style="margin-bottom: 4px;">${isKocaeli ? 'Kentkart Ücret Detayı (2 Geçiş)' : 'İstanbulkart Ücret Detayı (2 Geçiş)'}</div>
                <div style="display: flex; flex-wrap: wrap; gap: 8px 12px; background: rgba(255,255,255,0.03); border: 1px solid var(--border); padding: 6px 12px; border-radius: 8px; font-size: 11px; width: fit-content; line-height: 1.4;">
                  <span style="color:var(--text1)">👨‍💼 Tam: <b style="color:var(--teal)">₺${isKocaeli ? '84.00' : '16.00'}</b></span>
                  <span style="border-left: 1px solid var(--border); padding-left: 12px; color:var(--text1)">🎓 Öğrenci: <b style="color:var(--teal)">₺${isKocaeli ? '41.00' : '8.00'}</b></span>
                  <span style="border-left: 1px solid var(--border); padding-left: 12px; color:var(--text1)">💳 Abonman: <b style="color:var(--teal)">${isKocaeli ? '116 Knt.' : '2 Knt.'}</b></span>
                </div>
              </div>
            </div>
          </div>`;
      }
    });

    html += `</div>`;
    res.innerHTML = html;
  } else {
    res.innerHTML = `
      <div class="planner-result-card" style="text-align:center; padding: 24px;">
        <div style="font-size: 32px; margin-bottom: 12px;">🚫</div>
        <div class="planner-result-header" style="margin-bottom:8px; font-weight:800; font-size:15px; color:var(--red);">Doğrudan veya Tek Aktarmalı Rota Bulunamadı</div>
        <p style="font-size:12px; color:var(--text2); line-height:1.5;">Seçtiğiniz duraklar arasında doğrudan veya tek aktarmalı bir bağlantı kurulamadı. Lütfen farklı duraklar seçmeyi deneyin.</p>
      </div>`;
  }
};

// ─── MAP ─────────────────────────────────────────────────────────────────

// ─── MAP ─────────────────────────────────────────────────────────────────

let mapInstance = null;
let mapMarkers = [];
let mapPolylines = [];
let mapStopMarkers = [];
let mapAnimationInterval = null;

function initLeafletMap() {
  if (mapInstance) return;
  
  const center = state.city?.id === 'istanbul' ? [41.0082, 28.9784] : [40.7654, 29.9408];
  const zoom = state.city?.id === 'istanbul' ? 11 : 12;
  
  mapInstance = L.map('map-element', {
    zoomControl: false,
    attributionControl: false
  }).setView(center, zoom);
  
  L.control.zoom({ position: 'bottomright' }).addTo(mapInstance);
  
  updateMapTiles();
}

function updateMapTiles() {
  if (!mapInstance) return;
  
  // Remove existing tile layers if any
  mapInstance.eachLayer(layer => {
    if (layer instanceof L.TileLayer) {
      mapInstance.removeLayer(layer);
    }
  });
  
  const isDark = state.theme === 'dark';
  const tileUrl = isDark 
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
    
  L.tileLayer(tileUrl, {
    maxZoom: 19
  }).addTo(mapInstance);
}

function renderMap() {
  if (!window.L) {
    // Leaflet not loaded yet, retry in 200ms
    setTimeout(renderMap, 200);
    return;
  }
  
  initLeafletMap();
  
  const center = state.city?.id === 'istanbul' ? [41.0082, 28.9784] : [40.7654, 29.9408];
  const zoom = state.city?.id === 'istanbul' ? 11 : 12;
  
  if (mapInstance._lastCityId !== state.city?.id) {
    mapInstance.setView(center, zoom);
    mapInstance._lastCityId = state.city?.id;
    updateMapTiles();
  }
  
  // Clear existing paths
  mapPolylines.forEach(p => mapInstance.removeLayer(p));
  mapPolylines = [];
  
  // Clear existing stop markers
  mapStopMarkers.forEach(m => mapInstance.removeLayer(m));
  mapStopMarkers = [];
  
  const simDate = getSimulatedDate();
  const nowMins = simDate.getHours() * 60 + simDate.getMinutes();
  
  // Draw Route Polylines & Stops
  state.routes.forEach(r => {
    // Only draw polyline if route is selected
    const isSelected = (state.mapSelectedRouteId === r.id);
    
    if (isSelected) {
      const perStop = getPerStopMins(r);
      const activeBuses = getActiveBusesOnRoute(r, nowMins);
      if (activeBuses.length > 0) {
        if (r.stops && r.stops.length > 0) {
          const latlngs = [];
          r.stops.forEach(s => {
            if (s.lat && s.lng) {
              latlngs.push([s.lat, s.lng]);
            } else {
              // Generate mock coordinates
              const offsetAngle = (parseInt(r.num.replace(/\D/g, '') || 500) * 17 + s.index * 13) * Math.PI / 180;
              const distOffset = 0.003 * s.index + 0.01;
              const mockLat = center[0] + Math.sin(offsetAngle) * distOffset;
              const mockLng = center[1] + Math.cos(offsetAngle) * distOffset;
              s.lat = mockLat;
              s.lng = mockLng;
              latlngs.push([mockLat, mockLng]);
            }
            
            // Draw stop marker
            const isDashboardStop = (state.dashboardStopName && s.name === state.dashboardStopName);
            const stopColor = isDashboardStop ? '#EF4444' : (r.color || '#00D4AA');
            const stopRadius = isDashboardStop ? 8 : (s.isMajor ? 6 : 4);
            const stopWeight = isDashboardStop ? 3 : 1.5;
            
            const stopMarker = L.circleMarker([s.lat, s.lng], {
              radius: stopRadius,
              color: '#ffffff',
              fillColor: stopColor,
              fillOpacity: 1.0,
              weight: stopWeight
            }).addTo(mapInstance);
            
            // Calculate arrival time for this stop for the next approaching bus
            const dirKey = r.rawDirections ? (state.selectedDirection || '0') : '0';
            const stopDepMins = getRouteDepartureTimeMins(r, dirKey, nowMins, s.index, perStop);
            const stopArrivalMins = stopDepMins + s.index * perStop + (s.index > 0 ? r.delay : 0);
            const stopMinsAway = Math.max(0, Math.round(stopArrivalMins - nowMins));
            
            const stopDate = getSimulatedDate();
            stopDate.setHours(Math.floor(stopArrivalMins / 60) % 24);
            stopDate.setMinutes(stopArrivalMins % 60);
            const stopTimeStr = String(stopDate.getHours()).padStart(2, '0') + ':' + String(stopDate.getMinutes()).padStart(2, '0');
            
            let popupContent = `
              <div style="font-family: var(--font); color: var(--text); padding: 4px;">
                <div style="font-weight: 700; font-size: 13px; margin-bottom: 4px;">🚏 ${s.name}</div>
                <div style="font-size: 11px; color: var(--text2);">Hat: <strong>${r.num} - ${r.name}</strong></div>
                <div style="font-size: 11px; color: var(--text2); margin-top: 2px;">Sıra: <strong>${s.index + 1} / ${r.stops.length}</strong></div>
                <div style="font-size: 12px; font-weight: 700; color: var(--teal); margin-top: 6px; border-top: 1px solid var(--border); padding-top: 4px;">
                  Tahmini Varış: ${stopTimeStr} (${stopMinsAway} dk sonra)
                </div>
              </div>
            `;
            
            stopMarker.bindPopup(popupContent);
            mapStopMarkers.push(stopMarker);
          });
          
          if (latlngs.length > 1) {
            const polyline = L.polyline(latlngs, {
              color: r.color || '#00D4AA',
              weight: 5.5, // Thicker polyline for selected route
              opacity: 0.95,
              lineJoin: 'round'
            }).addTo(mapInstance);
            mapPolylines.push(polyline);
          }
        }
      }
    }
  });
  
  const mapList = document.getElementById('map-route-list');
  if (mapList) {
    const hasActiveFilter = state.mapSelectedRouteId || state.mapSearchQuery;
    let hintHtml = '';
    if (!hasActiveFilter) {
      hintHtml = `
        <div style="background: rgba(255,255,255,0.02); border: 1.5px dashed var(--border); padding: 12px; border-radius: 10px; text-align: center; margin-bottom: 12px; font-size: 12px; color: var(--text3); line-height: 1.4;">
          🔍 Haritada güzergahı ve otobüsleri görmek için yukarıdan bir <strong>hat arayın</strong>.
        </div>
      `;
      mapList.innerHTML = hintHtml;
    } else {
      // Filter list dynamically based on search query or selection
      let filteredRoutes = [];
      if (state.mapSearchQuery) {
        filteredRoutes = state.routes.filter(r => 
          r.num.toLowerCase().includes(state.mapSearchQuery) || 
          r.name.toLowerCase().includes(state.mapSearchQuery)
        );
      } else if (state.mapSelectedRouteId) {
        const r = state.routes.find(x => x.id === state.mapSelectedRouteId);
        if (r) filteredRoutes = [r];
      }
      
      const displayRoutes = filteredRoutes.slice(0, 15);
      
      let routesHtml = displayRoutes.map(r => {
        const activeBusCount = getRouteActiveBusCount(r);
        const isSelected = state.mapSelectedRouteId === r.id;
        return `
          <div class="map-route-item" onclick="toggleMapRouteSelection('${r.id}')"
               style="border: 1px solid ${isSelected ? 'var(--teal)' : 'var(--border)'}; background: ${isSelected ? 'var(--teal-dim)' : 'var(--surface)'}; margin-bottom: 8px; padding: 12px; border-radius: 10px; cursor: pointer; transition: 0.2s; display: flex; align-items: center; justify-content: space-between;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <div class="mri-line" style="background:${r.color}; width: 4px; height: 32px; border-radius: 2px;"></div>
              <div class="mri-info">
                <div class="mri-name" style="font-weight: 700; font-size: 13px; color: var(--text);">${r.num} – ${r.name}</div>
                <div class="mri-sub" style="font-size: 11px; color: var(--text3); margin-top: 2px;">
                  ${activeBusCount === 0 ? '<span style="color:var(--text3); font-weight:700;">⚠️ Şu an aktif otobüs yok</span>' : `<span style="color:var(--teal); font-weight:700;">🚌 ${activeBusCount} aktif otobüs</span>`} • ${r.type}
                </div>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 12px;">
              <div class="mri-speed" style="font-size: 12px; font-weight: 700; color:${activeBusCount===0?'var(--text3)':(r.delay===0?'var(--teal)':r.delay<5?'var(--amber)':'var(--red)')}">
                ${activeBusCount===0?'Sefer Dışı':`${r.speed} km/s`}
              </div>
              ${isSelected ? `
                <button onclick="event.stopPropagation(); openRouteDetail('${r.id}')"
                        style="background: var(--teal); border: none; border-radius: 6px; color: #fff; padding: 6px 10px; font-size: 11px; font-weight: 700; cursor: pointer; font-family: var(--font);">
                  Detaylar ➔
                </button>
              ` : ''}
            </div>
          </div>
        `;
      }).join('');
      
      if (filteredRoutes.length === 0) {
        routesHtml = `
          <div style="text-align: center; font-size: 12px; color: var(--text3); padding: 16px;">
            ℹ️ Aramanızla eşleşen hat bulunamadı.
          </div>
        `;
      } else if (filteredRoutes.length > 15) {
        routesHtml += `
          <div style="text-align: center; font-size: 11px; color: var(--text3); padding: 8px 4px 4px;">
            ...ve ${filteredRoutes.length - 15} hat daha bulundu. Aramayı daraltın.
          </div>
        `;
      }
      
      mapList.innerHTML = hintHtml + routesHtml;
    }
  }
  
  startMapAnimationLoop();
}

window.toggleMapRouteSelection = function(routeId) {
  const r = state.routes.find(x => x.id === routeId);
  if (!r) return;
  
  if (state.mapSelectedRouteId === routeId) {
    state.mapSelectedRouteId = null;
    renderMap();
  } else {
    state.mapSelectedRouteId = routeId;
    
    const simDate = getSimulatedDate();
    const nowMins = simDate.getHours() * 60 + simDate.getMinutes();
    const activeBuses = getActiveBusesOnRoute(r, nowMins);
    
    if (activeBuses.length === 0) {
      showToast(`⚠️ ${r.num} hattının bu saatte aktif seferi yoktur. Haritada gösterilmeyecektir.`, "warning");
    } else {
      // Zoom to route bounds only if active
      if (r.stops && r.stops.length > 0 && mapInstance) {
        const latlngs = r.stops.map(s => [s.lat, s.lng]).filter(pt => pt[0] && pt[1]);
        if (latlngs.length > 0) {
          mapInstance.fitBounds(latlngs, { padding: [20, 20] });
        }
      }
    }
    renderMap();
  }
};

function getActiveBusesOnRoute(r, nowMins) {
  const activeBuses = [];
  const perStop = getPerStopMins(r);
  
  if (r.rawDirections) {
    Object.keys(r.rawDirections).forEach(dirKey => {
      const dirObj = r.rawDirections[dirKey];
      const stops = dirObj.stops || [];
      if (stops.length < 2) return;
      
      const sched = dirObj.schedule || {};
      const times = sched[state.activeDayTab || 'weekday'] || [];
      
      times.forEach(tStr => {
        const p = tStr.split(':');
        const depMins = parseInt(p[0]) * 60 + parseInt(p[1]);
        const tripDuration = (stops.length - 1) * perStop + r.delay;
        const endMins = depMins + tripDuration;
        
        if (nowMins >= depMins && nowMins <= endMins) {
          const elapsed = nowMins - depMins;
          const floatIdx = Math.max(0, elapsed - (elapsed > 0 ? r.delay : 0)) / perStop;
          activeBuses.push({
            dirKey,
            stops,
            floatIdx: Math.min(stops.length - 1, floatIdx)
          });
        }
      });
    });
  } else {
    const stops = r.stops || [];
    if (stops.length < 2) return [];
    
    const times = [];
    let h = 6, m = 0;
    while (h < 24) {
      times.push(`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`);
      m += r.freq;
      if (m >= 60) { h += Math.floor(m / 60); m = m % 60; }
    }
    
    times.forEach(tStr => {
      const p = tStr.split(':');
      const depMins = parseInt(p[0]) * 60 + parseInt(p[1]);
      const tripDuration = (stops.length - 1) * perStop + r.delay;
      const endMins = depMins + tripDuration;
      
      if (nowMins >= depMins && nowMins <= endMins) {
        const elapsed = nowMins - depMins;
        const floatIdx = Math.max(0, elapsed - (elapsed > 0 ? r.delay : 0)) / perStop;
        activeBuses.push({
          dirKey: '0',
          stops,
          floatIdx: Math.min(stops.length - 1, floatIdx)
        });
      }
    });
  }
  
  return activeBuses;
}

function startMapAnimationLoop() {
  if (mapAnimationInterval) clearInterval(mapAnimationInterval);
  
  updateBusMarkers();
  
  mapAnimationInterval = setInterval(() => {
    if (state.currentPage === 'page-map') {
      updateBusMarkers();
    } else {
      clearInterval(mapAnimationInterval);
      mapAnimationInterval = null;
    }
  }, 2000);
}

function updateBusMarkers() {
  if (!mapInstance) return;
  
  mapMarkers.forEach(m => mapInstance.removeLayer(m));
  mapMarkers = [];
  
  const simDate = getSimulatedDate();
  const baseMins = simDate.getHours() * 60 + simDate.getMinutes();
  const fraction = state.simTime.isSimulated 
    ? (Date.now() % 30000) / 30000 
    : new Date().getSeconds() / 60;
  const nowMins = baseMins + fraction;
  
  const center = state.city?.id === 'istanbul' ? [41.0082, 28.9784] : [40.7654, 29.9408];
  
  state.routes.forEach(r => {
    // Only display bus markers if route is selected
    const isSelected = (state.mapSelectedRouteId === r.id);
    
    if (isSelected) {
      const activeBuses = getActiveBusesOnRoute(r, nowMins);
      
      activeBuses.forEach(bus => {
        const stops = bus.stops;
        const floatIdx = bus.floatIdx;
        const currentStopIdx = Math.min(stops.length - 1, Math.floor(floatIdx));
        const currentStop = stops[currentStopIdx];
        
        if (currentStop) {
          if (!currentStop.lat || !currentStop.lng) {
            const offsetAngle = (parseInt(r.num.replace(/\D/g, '') || 500) * 17 + currentStop.index * 13) * Math.PI / 180;
            const distOffset = 0.003 * currentStop.index + 0.01;
            currentStop.lat = center[0] + Math.sin(offsetAngle) * distOffset;
            currentStop.lng = center[1] + Math.cos(offsetAngle) * distOffset;
          }
          
          let lat = currentStop.lat;
          let lng = currentStop.lng;
          
          if (currentStopIdx < stops.length - 1) {
            const nextStop = stops[currentStopIdx + 1];
            if (!nextStop.lat || !nextStop.lng) {
              const offsetAngle = (parseInt(r.num.replace(/\D/g, '') || 500) * 17 + nextStop.index * 13) * Math.PI / 180;
              const distOffset = 0.003 * nextStop.index + 0.01;
              nextStop.lat = center[0] + Math.sin(offsetAngle) * distOffset;
              nextStop.lng = center[1] + Math.cos(offsetAngle) * distOffset;
            }
            
            const frac = floatIdx - currentStopIdx;
            lat = currentStop.lat + (nextStop.lat - currentStop.lat) * frac;
            lng = currentStop.lng + (nextStop.lng - currentStop.lng) * frac;
          }
          
          const iconHtml = `
            <div class="custom-leaflet-bus-marker" style="border: 2px solid ${r.color};">
              <span class="marker-emoji">🚌</span>
              <span class="marker-badge" style="background:${r.color};">${r.num}</span>
            </div>
          `;
          
          const busIcon = L.divIcon({
            html: iconHtml,
            className: 'leaflet-bus-div-icon',
            iconSize: [42, 42],
            iconAnchor: [21, 21]
          });
          
          const dirName = r.rawDirections && r.rawDirections[bus.dirKey] 
            ? r.rawDirections[bus.dirKey].name 
            : (bus.dirKey === '0' ? 'Gidiş Yönü' : 'Geliş Yönü');
          
          const nextStopName = stops[currentStopIdx + 1]?.name || 'Son Durak';
          
          let busPopupContent = `
            <div style="font-family: var(--font); color: var(--text); padding: 4px; min-width: 160px;">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                <span style="background:${r.colorBg}; color:${r.color}; border: 1.5px solid ${r.color}; padding: 2px 6px; border-radius: 4px; font-weight: 800; font-size: 11px;">${r.num}</span>
                <span style="font-weight: 700; font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 110px;">${r.name}</span>
              </div>
              <div style="font-size: 11px; color: var(--text2); margin-top: 2px;">Yön: <strong>${dirName}</strong></div>
              <div style="font-size: 11px; color: var(--text2); margin-top: 2px;">Son Geçilen: <strong>${currentStop.name}</strong></div>
              <div style="font-size: 11px; color: var(--teal); margin-top: 2px; font-weight: 700;">Sıradaki: <strong>${nextStopName}</strong></div>
              <div style="font-size: 11px; color: var(--text3); margin-top: 2px;">Hız: <strong>${r.speed} km/s</strong></div>
              <div style="margin-top: 8px; border-top: 1px solid var(--border); padding-top: 6px; text-align: center;">
                <button onclick="openRouteDetail('${r.id}', '${bus.dirKey}')" 
                        style="width: 100%; background: var(--teal); border: none; border-radius: 4px; color: #fff; padding: 4px 8px; font-size: 10px; font-weight: 700; cursor: pointer; font-family: var(--font);">
                  Hat Detayına Git ➔
                </button>
              </div>
            </div>
          `;
          
          const marker = L.marker([lat, lng], { icon: busIcon })
            .addTo(mapInstance)
            .bindPopup(busPopupContent);
          
          mapMarkers.push(marker);
        }
      });
    }
  });
}

window.filterMapRouteList = function(val) {
  state.mapSearchQuery = val.toLowerCase().trim();
  
  if (window._mapFilterTimeout) clearTimeout(window._mapFilterTimeout);
  window._mapFilterTimeout = setTimeout(() => {
    // If the user types an exact match of a route number, let's select it automatically!
    if (state.mapSearchQuery) {
      const exactMatch = state.routes.find(r => r.num.toLowerCase() === state.mapSearchQuery);
      if (exactMatch) {
        const simDate = getSimulatedDate();
        const nowMins = simDate.getHours() * 60 + simDate.getMinutes();
        const activeBuses = getActiveBusesOnRoute(exactMatch, nowMins);
        
        // Only select if it is active and not already selected
        if (activeBuses.length > 0 && state.mapSelectedRouteId !== exactMatch.id) {
          state.mapSelectedRouteId = exactMatch.id;
          if (exactMatch.stops && exactMatch.stops.length > 0 && mapInstance) {
            const latlngs = exactMatch.stops.map(s => [s.lat, s.lng]).filter(pt => pt[0] && pt[1]);
            if (latlngs.length > 0) {
              mapInstance.fitBounds(latlngs, { padding: [20, 20] });
            }
          }
        }
      }
    }
    
    renderMap();
  }, 150);
};

// ─── CARD ─────────────────────────────────────────────────────────────────

function updateCardUI() {
  const cityId = state.city ? state.city.id : 'istanbul';
  const cityCards = state.cards.filter(c => c.city === cityId);
  
  let activeCard = cityCards.find(c => c.id === state.activeCardId);
  if (!activeCard && cityCards.length > 0) {
    activeCard = cityCards[0];
    state.activeCardId = activeCard.id;
  }
  
  if (!activeCard) {
    // Fallback: create a default card for this city if none exists
    const defaultLabel = cityId === 'kocaeli' ? 'Öğrenci Kentkart' : 'Ana İstanbulkartım';
    const randDigit = () => Math.floor(Math.random()*10);
    const part = () => `${randDigit()}${randDigit()}${randDigit()}${randDigit()}`;
    const number = `${part()} ${part()} ${part()} ${part()}`;
    activeCard = {
      id: 'card-' + cityId + '-' + Date.now(),
      label: defaultLabel,
      number: number,
      name: 'YOLCU',
      balance: cityId === 'kocaeli' ? 35.50 : 142.00,
      abonman: cityId === 'kocaeli' ? 120 : 0, // 58 kontör biniş ücretine uygun başlangıç bakiyesi
      type: cityId === 'kocaeli' ? 'ogrenci' : 'tam',
      city: cityId,
      autoTopupEnabled: false,
      autoTopupLimit: 15,
      autoTopupAmount: 50
    };
    state.cards.push(activeCard);
    state.activeCardId = activeCard.id;
    saveStorage();
  }

  const fmt = v => '₺' + v.toFixed(2);
  
  // Dashboard card mini
  const miniBal = document.getElementById('mini-balance');
  if (miniBal) miniBal.textContent = fmt(activeCard.balance);
  const miniAb = document.getElementById('mini-abonman');
  if (miniAb) miniAb.textContent = `${activeCard.abonman} Knt.`;
  
  const miniLabel = document.getElementById('mini-card-label');
  if (miniLabel) miniLabel.textContent = activeCard.label;
  
  const miniBadge = document.getElementById('mini-card-type-badge');
  if (miniBadge) {
    const typeLabel = { tam: 'Tam', ogrenci: 'Öğrenci', sosyal: 'Sosyal', ogretmen: 'Öğretmen' }[activeCard.type];
    miniBadge.textContent = typeLabel;
    
    // style badge color
    if (activeCard.type === 'ogrenci') {
      miniBadge.style.color = 'var(--teal)';
      miniBadge.style.background = 'var(--teal-dim)';
    } else if (activeCard.type === 'sosyal') {
      miniBadge.style.color = 'var(--amber)';
      miniBadge.style.background = 'var(--amber-dim)';
    } else if (activeCard.type === 'ogretmen') {
      miniBadge.style.color = '#7C3AED';
      miniBadge.style.background = 'rgba(124, 58, 237, 0.15)';
    } else {
      miniBadge.style.color = 'var(--indigo)';
      miniBadge.style.background = 'var(--indigo-dim)';
    }
  }

  // Card page 3D Card details
  const cardNum = document.getElementById('card-number');
  if (cardNum) cardNum.textContent = activeCard.number;
  
  const cardName = document.getElementById('card-name');
  if (cardName) cardName.textContent = activeCard.name.toUpperCase();
  
  const cardBalDisplay = document.getElementById('card-balance-display');
  if (cardBalDisplay) cardBalDisplay.textContent = fmt(activeCard.balance);
  
  const cardAbDisplay = document.getElementById('card-abonman-display');
  if (cardAbDisplay) cardAbDisplay.textContent = `${activeCard.abonman} Knt.`;
  
  // Update 3D card style/background based on card type
  const cardElement = document.getElementById('card-3d');
  if (cardElement) {
    const cardFront = cardElement.querySelector('.card-front');
    if (cardFront) {
      if (activeCard.type === 'ogrenci') {
        cardFront.style.background = 'linear-gradient(135deg, #10B981 0%, #064E3B 50%, #047857 100%)';
      } else if (activeCard.type === 'sosyal') {
        cardFront.style.background = 'linear-gradient(135deg, #D97706 0%, #78350F 50%, #B45309 100%)';
      } else if (activeCard.type === 'ogretmen') {
        cardFront.style.background = 'linear-gradient(135deg, #7C3AED 0%, #4C1D95 50%, #6D28D9 100%)';
      } else {
        cardFront.style.background = 'linear-gradient(135deg, #1A3A6E 0%, #0A1F44 50%, #152B5E 100%)';
      }
    }
  }

  // Auto-topup settings UI synchronization
  if (activeCard.autoTopupEnabled === undefined) activeCard.autoTopupEnabled = false;
  if (activeCard.autoTopupLimit === undefined) activeCard.autoTopupLimit = 15;
  if (activeCard.autoTopupAmount === undefined) activeCard.autoTopupAmount = 50;

  const autoToggle = document.getElementById('auto-topup-toggle');
  if (autoToggle) {
    if (activeCard.autoTopupEnabled) {
      autoToggle.classList.add('on');
    } else {
      autoToggle.classList.remove('on');
    }
  }

  const autoLimitInput = document.getElementById('auto-topup-limit-input');
  if (autoLimitInput) autoLimitInput.value = activeCard.autoTopupLimit;

  const autoAmountInput = document.getElementById('auto-topup-amount-input');
  if (autoAmountInput) autoAmountInput.value = activeCard.autoTopupAmount;

  const settingsPanel = document.getElementById('auto-topup-settings-panel');
  if (settingsPanel) {
    settingsPanel.style.display = activeCard.autoTopupEnabled ? 'flex' : 'none';
  }

  renderTransactions();
  renderCardSwitcher();
}

function renderTransactions() {
  const list = document.getElementById('tx-list');
  if (!list) return;
  if (!state.transactions.length) {
    list.innerHTML = '<div style="text-align:center;color:var(--text3);padding:20px;font-size:14px;">Henüz işlem yok</div>';
    return;
  }
  list.innerHTML = state.transactions.slice(0,10).map(t => `
    <div class="tx-item">
      <div class="tx-icon" style="background:${t.plus?'var(--teal-dim)':'rgba(255,255,255,.05)'}">
        ${t.plus ? '💳' : '🚌'}
      </div>
      <div class="tx-info">
        <div class="tx-desc">${t.desc}</div>
        <div class="tx-date">${t.date}</div>
      </div>
      <div class="tx-amount ${t.plus?'plus':'minus'}">${t.plus?'+':''}${t.amount}</div>
    </div>
  `).join('');
}

window.toggleAutoTopupEnabled = function() {
  const activeCard = state.cards.find(c => c.id === state.activeCardId) || state.cards[0];
  if (!activeCard) return;
  
  if (activeCard.autoTopupEnabled === undefined) activeCard.autoTopupEnabled = false;
  activeCard.autoTopupEnabled = !activeCard.autoTopupEnabled;
  
  if (activeCard.autoTopupLimit === undefined) activeCard.autoTopupLimit = 15;
  if (activeCard.autoTopupAmount === undefined) activeCard.autoTopupAmount = 50;
  
  updateCardUI();
  saveStorage();
  showToast(activeCard.autoTopupEnabled ? '🔄 Otomatik yükleme etkinleştirildi' : '📴 Otomatik yükleme kapatıldı');
};

window.updateAutoTopupSettings = function() {
  const activeCard = state.cards.find(c => c.id === state.activeCardId) || state.cards[0];
  if (!activeCard) return;
  
  const limitInput = document.getElementById('auto-topup-limit-input');
  const amountInput = document.getElementById('auto-topup-amount-input');
  
  if (limitInput) {
    const val = parseFloat(limitInput.value);
    activeCard.autoTopupLimit = isNaN(val) ? 15 : val;
  }
  if (amountInput) {
    const val = parseFloat(amountInput.value);
    activeCard.autoTopupAmount = isNaN(val) ? 50 : val;
  }
  
  saveStorage();
};

window.addBalance = function(amount) {
  const activeCard = state.cards.find(c => c.id === state.activeCardId) || state.cards[0];
  if (!activeCard) return;
  
  activeCard.balance += amount;
  state.transactions.unshift({
    desc: `${activeCard.label} Bakiye Yükleme`,
    date: nowStr(),
    amount: '₺'+amount.toFixed(2),
    plus: true,
  });
  updateCardUI();
  saveStorage();
  showToast(`✅ ${activeCard.label} kartına ₺${amount} başarıyla yüklendi!`);
  const card = document.getElementById('card-3d');
  if(card){ card.style.transform='scale(1.04)'; setTimeout(()=>card.style.transform='',300); }
};

window.addAbonman = function(kontor, tl) {
  const activeCard = state.cards.find(c => c.id === state.activeCardId) || state.cards[0];
  if (!activeCard) return;

  activeCard.abonman += kontor;
  state.transactions.unshift({
    desc: `${activeCard.label} ${kontor} Kontör Yükleme`,
    date: nowStr(),
    amount: `₺${tl.toFixed(2)}`,
    plus: true
  });
  updateCardUI();
  saveStorage();
  
  const card = document.getElementById('card-3d');
  if (card) {
    card.style.transform = 'scale(1.04)';
    setTimeout(() => card.style.transform = '', 300);
  }
  showToast(`✅ ${activeCard.label} kartına ${kontor} Kontör başarıyla yüklendi!`);
};

window.openCustomLoad = function() {
  document.getElementById('modal-custom').classList.add('open');
  setTimeout(() => document.getElementById('custom-amount')?.focus(), 100);
};
window.closeCustomLoad= function() { document.getElementById('modal-custom').classList.remove('open'); };

window.loadCustomAmount = function() {
  const val = parseFloat(document.getElementById('custom-amount').value);
  if (!val || val < 1) { showToast('⚠ Geçerli bir tutar giriniz'); return; }
  if (val > 1000)      { showToast('⚠ Maksimum ₺1000 yüklenebilir'); return; }
  addBalance(val);
  document.getElementById('custom-amount').value = '';
  closeCustomLoad();
};

window.quickLoad = function() { showPage('page-card'); };

function getPaymentMethod() {
  const pm = document.querySelector('input[name="pm"]:checked');
  const map = {credit:'Kredi Kartı', mobile:'Mobil Ödeme', bank:'EFT/Havale'};
  return map[pm?.value] || 'Kredi Kartı';
}

// ─── NOTIFICATIONS ────────────────────────────────────────────────────────

window.showNotif = function() {
  const body = document.getElementById('notif-items');
  if (body) {
    body.innerHTML = NOTIFS.map(n => `
      <div class="notif-item">
        <div class="notif-dot${n.read?' read':''}"></div>
        <div>
          <div class="notif-text">${n.text}</div>
          <div class="notif-time">${n.time}</div>
        </div>
      </div>
    `).join('');
  }
  const toggle = document.getElementById('push-toggle');
  if (toggle) toggle.classList.toggle('on', state.notifEnabled);
  document.getElementById('modal-notif').classList.add('open');
  document.getElementById('notif-badge').style.display='none';
};
window.closeNotif = function() { document.getElementById('modal-notif').classList.remove('open'); };

// ─── NAVIGATION ───────────────────────────────────────────────────────────

function showPage(pageId) {
  if (state.currentPage === pageId) return;
  const prev = document.getElementById(state.currentPage);
  if (prev) prev.classList.remove('active');
  const next = document.getElementById(pageId);
  if (next) { next.classList.add('active'); next.classList.add('pg-enter'); setTimeout(()=>next.classList.remove('pg-enter'),400); }
  state.pageHistory.push(state.currentPage);
  state.currentPage = pageId;
  updateTopbar(pageId);
}

window.navTo = function(pageId, navId) {
  if (state.activeTrip && pageId !== 'page-active-trip') {
    showToast('⚠️ Aktif bir seyahatiniz var. Lütfen önce seyahati sonlandırın.');
    return;
  }
  
  // Şehir seçilmeden diğer sayfalara erişimi engelle (Geri dönüş imkanı sağla)
  if (!state.city && pageId !== 'page-cities') {
    showToast('🏙️ Lütfen önce bir şehir seçin');
    showPage('page-cities');
    return;
  }
  
  if (pageId === 'page-planner') initPlanner();
  if (pageId === 'page-dashboard') renderDashboard();
  showPage(pageId);
  
  if (pageId === 'page-map') {
    setTimeout(() => {
      renderMap();
      if (typeof mapInstance !== 'undefined' && mapInstance) {
        mapInstance.invalidateSize();
      }
    }, 150);
  }
  
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(navId)?.classList.add('active');
  state.pageHistory = [];
};

window.goBack = function() {
  if (state.currentPage === 'page-active-trip') {
    abortActiveTrip();
    return;
  }
  if (!state.pageHistory.length) return;
  const prev = state.pageHistory.pop();
  const curr = document.getElementById(state.currentPage);
  if (curr) curr.classList.remove('active');
  const target = document.getElementById(prev);
  if (target) target.classList.add('active');
  state.currentPage = prev;
  updateTopbar(prev);
  if (prev === 'page-dashboard') renderDashboard();
};

function updateTopbar(pageId) {
  const titles = {
    'page-cities':       '',
    'page-dashboard':    '',
    'page-routes':       'Güzergahlar',
    'page-route-detail': state.selectedRoute ? `${state.selectedRoute.num} Hattı` : 'Hat Detay',
    'page-map':          'Canlı Harita',
    'page-card':         'Otobüs Kartım',
    'page-planner':      'Güzergah Planla',
    'page-active-trip':  'Canlı Yolculuk',
  };
  document.getElementById('topbar-title').textContent = titles[pageId] || '';
  const brand = document.getElementById('topbar-brand');
  const back  = document.getElementById('btn-back');
  if (pageId === 'page-route-detail' || pageId === 'page-active-trip') {
    brand.style.display='none'; back.style.display='flex';
  } else {
    brand.style.display='flex'; back.style.display='none';
  }
}

// ─── LIVE UPDATES ─────────────────────────────────────────────────────────

function startLiveUpdates() {
  updateSimTimeClockDisplay();
  
  setInterval(() => {
    if (state.simTime.isSimulated) {
      state.simTime.min += 1;
      if (state.simTime.min >= 60) {
        state.simTime.min = 0;
        state.simTime.hour = (state.simTime.hour + 1) % 24;
      }
      updateSimTimeClockDisplay();
      setGreeting();
    } else {
      state.simTime.hour = new Date().getHours();
      state.simTime.min = new Date().getMinutes();
      updateSimTimeClockDisplay();
    }

    if (!state.city) return;
    
    generateArrivals();
    
    state.arrivals.forEach(a => {
      if (!a.isClosed) {
        checkAndSendNotif(a);
      }
    });
    
    if (state.currentPage === 'page-dashboard') renderDashboard();
    if (state.currentPage === 'page-map') renderMap();
  }, 30000);

  if (!state.transactions.length) {
    const samples = [
      { desc:'101 Hat Kullanımı – Kadıköy', date:offsetDate(-1), amount:'₺8.00', plus:false },
      { desc:'Kart Yükleme – Kredi Kartı',  date:offsetDate(-2), amount:'₺50.00', plus:true },
      { desc:'25E Hat Kullanımı – Bostancı', date:offsetDate(-2), amount:'₺8.00', plus:false },
      { desc:'Kart Yükleme – Mobil Ödeme',  date:offsetDate(-5), amount:'₺100.00', plus:true },
      { desc:'34 Hat Kullanımı – Beşiktaş',  date:offsetDate(-5), amount:'₺8.00', plus:false },
    ];
    state.transactions = samples;
    if (state.balance === 0) state.balance = 142.00;
    updateCardUI();
    saveStorage();
  }
}

// ─── HELPERS ─────────────────────────────────────────────────────────────

function nowStr() {
  return new Date().toLocaleString('tr-TR', {day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
}
function offsetDate(days) {
  const d = new Date(); d.setDate(d.getDate()+days);
  return d.toLocaleString('tr-TR', {day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
}

window.showToast = function(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
};

// payment method highlight
document.querySelectorAll('.payment-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.payment-card').forEach(c=>c.classList.remove('active'));
    card.classList.add('active');
  });
});

// ==========================================
// ── NEW FEATURES IMPLEMENTATION ──
// ==========================================

// Audio Synthesizer using Web Audio API
function playAudioTone(type) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    
    if (type === 'beep') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } else if (type === 'error') {
      [0, 0.2].forEach(delay => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, ctx.currentTime + delay);
        gain.gain.setValueAtTime(0.1, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + 0.18);
      });
    } else if (type === 'nfc') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1600, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else if (type === 'bell') {
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(587.33, ctx.currentTime);
      gain1.gain.setValueAtTime(0.15, ctx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start();
      osc1.stop(ctx.currentTime + 0.3);

      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(440, ctx.currentTime + 0.25);
      gain2.gain.setValueAtTime(0.15, ctx.currentTime + 0.25);
      gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25 + 0.45);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(ctx.currentTime + 0.25);
      osc2.stop(ctx.currentTime + 0.25 + 0.45);
    }
  } catch (e) {
    console.error("Audio Context error: ", e);
  }
}

// QR and NFC Modal Controls
let qrTimerInterval = null;

window.openQrModal = function() {
  document.getElementById('modal-qr').classList.add('open');
  let sec = 45;
  const timerEl = document.getElementById('qr-timer');
  if (timerEl) timerEl.textContent = `Geçerlilik süresi: ${sec} sn`;
  
  if (qrTimerInterval) clearInterval(qrTimerInterval);
  qrTimerInterval = setInterval(() => {
    sec--;
    if (sec <= 0) {
      sec = 45;
      showToast("🔄 QR Kod yenilendi");
    }
    if (timerEl) timerEl.textContent = `Geçerlilik süresi: ${sec} sn`;
  }, 1000);
};

window.closeQrModal = function() {
  document.getElementById('modal-qr').classList.remove('open');
  if (qrTimerInterval) {
    clearInterval(qrTimerInterval);
    qrTimerInterval = null;
  }
};

window.openNfcModal = function() {
  document.getElementById('modal-nfc').classList.add('open');
};

window.closeNfcModal = function() {
  document.getElementById('modal-nfc').classList.remove('open');
};

// NFC Tap Simulation
window.simulateNfcTap = function() {
  playAudioTone('nfc');
  
  const activeCard = state.cards.find(c => c.id === state.activeCardId) || state.cards[0];
  if (!activeCard) return;

  activeCard.balance += 50.00;
  state.transactions.unshift({
    desc: `${activeCard.label} NFC Yükleme`,
    date: nowStr(),
    amount: '₺50.00',
    plus: true,
  });
  
  updateCardUI();
  saveStorage();
  
  if (navigator.vibrate) navigator.vibrate(100);
  
  showToast(`📳 NFC ile okundu: ${activeCard.label} +₺50.00!`);
  closeNfcModal();
};

// Turnstile QR Tap Simulation
window.simulateTurnstile = function() {
  const activeCard = state.cards.find(c => c.id === state.activeCardId) || state.cards[0];
  if (!activeCard) return;

  const isKocaeli = (activeCard.city === 'kocaeli');
  const fares = isKocaeli 
    ? { tam: 42.00, ogrenci: 20.50, sosyal: 20.50, ogretmen: 20.50 }
    : { tam: 8.00, ogrenci: 4.00, sosyal: 5.50, ogretmen: 5.50 };
  const fare = fares[activeCard.type] || (isKocaeli ? 42.00 : 8.00);
  const abonmanCost = isKocaeli ? 58 : 1;

  let isAbonmanUsed = false;
  
  if (activeCard.abonman >= abonmanCost) {
    isAbonmanUsed = true;
  } else {
    // Auto-topup check before deduction if balance is insufficient
    if (activeCard.balance < fare && activeCard.autoTopupEnabled) {
      const topupAmount = activeCard.autoTopupAmount || 50;
      activeCard.balance += topupAmount;
      state.transactions.unshift({
        desc: `${activeCard.label} Otomatik Bakiye Yükleme (Yetersiz Bakiye)`,
        date: nowStr(),
        amount: '₺' + topupAmount.toFixed(2),
        plus: true,
      });
      showToast(`🔄 Yetersiz bakiye nedeniyle otomatik olarak ₺${topupAmount.toFixed(2)} yüklendi!`);
    }
    
    if (activeCard.balance < fare) {
      playAudioTone('error');
      showToast("❌ Yetersiz Bakiye! Lütfen bakiye veya abonman yükleyin.");
      return;
    }
  }
  
  playAudioTone('beep');
  
  if (isAbonmanUsed) {
    activeCard.abonman -= abonmanCost;
    state.transactions.unshift({
      desc: `${activeCard.label} Abonman Geçişi`,
      date: nowStr(),
      amount: `-${abonmanCost} Knt.`,
      plus: false
    });
  } else {
    activeCard.balance -= fare;
    state.transactions.unshift({
      desc: `${activeCard.label} QR Geçişi`,
      date: nowStr(),
      amount: '-₺' + fare.toFixed(2),
      plus: false,
    });

    // Auto-topup check after successful deduction if balance falls below threshold
    if (activeCard.autoTopupEnabled && activeCard.balance < (activeCard.autoTopupLimit || 15)) {
      const topupAmount = activeCard.autoTopupAmount || 50;
      activeCard.balance += topupAmount;
      state.transactions.unshift({
        desc: `${activeCard.label} Otomatik Bakiye Yükleme (Eşik Altı)`,
        date: nowStr(),
        amount: '₺' + topupAmount.toFixed(2),
        plus: true,
      });
      setTimeout(() => {
        showToast(`🔄 Bakiye eşik değerinin altına düştü, otomatik olarak ₺${topupAmount.toFixed(2)} yüklendi!`);
      }, 1000);
    }
  }
  
  updateCardUI();
  saveStorage();
  
  const qrContainer = document.querySelector('.qr-container');
  if (qrContainer) {
    const originalSvg = qrContainer.innerHTML;
    qrContainer.innerHTML = `
      <div style="font-size: 80px; color: var(--teal); animation: pgIn .3s ease; display:flex; align-items:center; justify-content:center; height:100%;">✓</div>
      <div style="position:absolute; bottom: 10px; font-size:11px; font-weight:700; color:var(--teal); text-align:center; width:100%; left:0;">GEÇİŞ BAŞARILI</div>
    `;
    setTimeout(() => {
      qrContainer.innerHTML = originalSvg;
      closeQrModal();
    }, 1800);
  } else {
    closeQrModal();
  }
  
  if (isAbonmanUsed) {
    showToast(`🎫 ${activeCard.label} tarandı (Abonman). İyi yolculuklar! 🚌`);
  } else {
    showToast(`🎫 ${activeCard.label} tarandı. İyi yolculuklar! 🚌`);
  }
};

// Active Trip Simulation (Seyahat Modu)
let tripProgressInterval = null;
let tripSpeedInterval = null;

window.startActiveTrip = function(routeId, startStopIndex) {
  const r = state.routes.find(x => x.id === routeId);
  if (!r) return;
  
  // Gerçek sefer kalkış saatini hesapla
  const simDate = getSimulatedDate();
  const nowMins = simDate.getHours() * 60 + simDate.getMinutes();
  const perStopMins = getPerStopMins(r);
  const dirKey = r.rawDirections ? (state.selectedDirection || '0') : '0';
  const tripDepMins = getRouteDepartureTimeMins(r, dirKey, nowMins, startStopIndex, perStopMins);
  
  state.activeTrip = {
    routeId,
    routeNum: r.num,
    routeName: r.name,
    routeType: r.type,
    color: r.color,
    colorBg: r.colorBg,
    startStopIndex: startStopIndex,
    currentStopIndex: startStopIndex,
    totalStops: r.stops.length,
    stops: r.stops,
    speed: 0,
    crowdedness: r.crowdedness || 'low',
    ac: r.ac,
    accessible: r.accessible,
    progress: 0,
    currentStopProgress: 0,
    alarmStopIndex: null,
    depMins: tripDepMins,       // Gerçek sefer kalkış dakikası (00:00'dan itibaren)
    perStop: perStopMins        // Durak başı süre
  };
  
  document.getElementById('trip-route-title').textContent = r.name;
  
  const numBadge = document.getElementById('trip-bus-num');
  if (numBadge) {
    numBadge.textContent = r.num;
    numBadge.style.background = r.colorBg;
    numBadge.style.color = r.color;
  }
  
  const crowdedEmoji = { low: '🟢 Boş', moderate: '🟡 Orta', high: '🔴 Dolu' }[state.activeTrip.crowdedness];
  const acEmoji = state.activeTrip.ac ? '❄️ Klima' : '💨 Hav.';
  document.getElementById('trip-comfort').textContent = `${crowdedEmoji} • ${acEmoji}`;
  
  document.getElementById('trip-start-stop').textContent = r.stops[startStopIndex].name;
  document.getElementById('trip-next-stop').textContent = r.stops[startStopIndex + 1]?.name || 'Son Durak';
  document.getElementById('trip-speed').textContent = "0";
  document.getElementById('trip-progress-bar').style.width = "0%";
  document.getElementById('trip-progress-bus').style.left = "0%";
  
  renderTripRemainingStops();
  showPage('page-active-trip');
  
  if (tripSpeedInterval) clearInterval(tripSpeedInterval);
  tripSpeedInterval = setInterval(() => {
    const targetSpeed = Math.floor(Math.random() * 40) + 25;
    document.getElementById('trip-speed').textContent = targetSpeed;
  }, 1500);
  
  // Son durağın gerçek varış saati – şimdiki saat farkı
  const lastStopArrivalMins = tripDepMins + (r.stops.length - 1) * perStopMins + r.delay;
  let timeRemainingMins = Math.max(1, Math.round(lastStopArrivalMins - nowMins));
  document.getElementById('trip-eta').textContent = `~${timeRemainingMins} dk kaldı`;
  
  let currentStopProgress = 0;
  if (tripProgressInterval) clearInterval(tripProgressInterval);
  tripProgressInterval = setInterval(() => {
    currentStopProgress += 10;
    state.activeTrip.currentStopProgress = currentStopProgress;
    if (currentStopProgress >= 100) {
      currentStopProgress = 0;
      state.activeTrip.currentStopProgress = 0;
      state.activeTrip.currentStopIndex++;
      
      const currentIdx = state.activeTrip.currentStopIndex;
      const alarmIdx = state.activeTrip.alarmStopIndex;
      
      if (currentIdx >= r.stops.length - 1) {
        clearInterval(tripProgressInterval);
        clearInterval(tripSpeedInterval);
        
        playAudioTone('bell');
        showToast("🏁 Son durağa ulaştınız!");
        
        setTimeout(() => {
          openFeedbackModal();
        }, 1500);
        return;
      }
      
      document.getElementById('trip-start-stop').textContent = r.stops[currentIdx].name;
      document.getElementById('trip-next-stop').textContent = r.stops[currentIdx + 1]?.name || 'Son Durak';
      
      playAudioTone('bell');
      showToast(`🚏 Otobüs durağa ulaştı: ${r.stops[currentIdx].name}`);
      
      // ALARM TRIGGER CHECK
      if (alarmIdx !== null) {
        if (currentIdx === alarmIdx - 1) {
          triggerAlarmNotification(r.stops[alarmIdx].name, 'next');
        } else if (currentIdx === alarmIdx) {
          triggerAlarmNotification(r.stops[alarmIdx].name, 'now');
        }
      }
    }
    
    const totalStopsToTravel = r.stops.length - 1 - startStopIndex;
    const travelledStops = state.activeTrip.currentStopIndex - startStopIndex;
    const overallProgress = ((travelledStops + (currentStopProgress / 100)) / totalStopsToTravel) * 100;
    
    document.getElementById('trip-progress-bar').style.width = `${overallProgress}%`;
    document.getElementById('trip-progress-bus').style.left = `${overallProgress}%`;
    
    const pSm = state.activeTrip.perStop || getPerStopMins(r);
    const depM = state.activeTrip.depMins || nowMins;
    const lastArr = depM + (r.stops.length - 1) * pSm + r.delay;
    const nowM = getSimulatedDate().getHours() * 60 + getSimulatedDate().getMinutes();
    timeRemainingMins = Math.max(1, Math.round(lastArr - nowM - (currentStopProgress / 100) * pSm));
    document.getElementById('trip-eta').textContent = `~${timeRemainingMins} dk kaldı`;
    
    renderTripRemainingStops();
  }, 3500);
};

window.abortActiveTrip = function() {
  if (tripProgressInterval) clearInterval(tripProgressInterval);
  if (tripSpeedInterval) clearInterval(tripSpeedInterval);
  state.activeTrip = null;
  showToast("🚪 Canlı yolculuk sonlandırıldı");
  goBack();
};

function renderTripRemainingStops() {
  const container = document.getElementById('trip-remaining-stops');
  if (!container || !state.activeTrip) return;
  
  const trip = state.activeTrip;
  const nextIdx = trip.currentStopIndex + 1;
  const remaining = trip.stops.slice(nextIdx); // Render all remaining stops
  
  if (remaining.length === 0) {
    container.innerHTML = `<div style="text-align:center; font-size:12px; color:var(--text3); padding:10px;">Sonraki durak bulunmamaktadır (Varış noktasına yaklaşıyorsunuz)</div>`;
    return;
  }
  
  const progress = trip.currentStopProgress || 0;
  
  const rObj = state.routes.find(x => x.id === trip.routeId);
  const perStop = trip.perStop || (rObj ? getPerStopMins(rObj) : 2);
  const depMins = trip.depMins || (getSimulatedDate().getHours() * 60 + getSimulatedDate().getMinutes());
  const rDelay = rObj ? rObj.delay : 0;

  container.innerHTML = remaining.map((s, idx) => {
    const isImmediateNext = idx === 0;
    const cls = isImmediateNext ? 'trip-stop-remaining next' : 'trip-stop-remaining';
    
    // Gerçek sefer saatine göre bu durağın varış dakikası
    const stopArrivalMins = depMins + s.index * perStop + (s.index > 0 ? rDelay : 0);
    const nowM = getSimulatedDate().getHours() * 60 + getSimulatedDate().getMinutes();
    const minsAway = Math.max(0, Math.round(stopArrivalMins - nowM - (progress / 100) * perStop));
    const distText = isImmediateNext ? 'Sonraki Durak' : `~${minsAway} dk sonra`;
    
    // Durak saatini sefer tarifesinden al (depMins + stopIndex * perStop)
    const stopTotalMins = depMins + s.index * perStop + (s.index > 0 ? rDelay : 0);
    const stopHour = Math.floor(stopTotalMins / 60) % 24;
    const stopMin = Math.round(stopTotalMins) % 60;
    const clockTimeStr = String(stopHour).padStart(2, '0') + ':' + String(stopMin < 0 ? 0 : stopMin).padStart(2, '0');
    
    const isAlarmSet = trip.alarmStopIndex === s.index;
    const bellBtn = `
      <button class="btn-alarm-stop" onclick="event.stopPropagation(); toggleAlarmStop(${s.index})" 
              style="background:none; border:none; cursor:pointer; font-size:16px; padding:6px; display:flex; align-items:center; justify-content:center; border-radius:50%; width:30px; height:30px; transition:.2s;
                     background: ${isAlarmSet ? 'var(--amber-dim)' : 'transparent'};
                     color: ${isAlarmSet ? 'var(--amber)' : 'var(--text3)'};" 
              title="${isAlarmSet ? 'Alarmı Kaldır' : 'Durağa Yaklaşınca Alarm Çal'}">
        ${isAlarmSet ? '🔔' : '🔕'}
      </button>
    `;
    
    return `
      <div class="${cls}" style="display:flex; align-items:center; justify-content:space-between; padding:10px 0; border-bottom:1px solid var(--border-light); margin-bottom:8px;">
        <div style="display:flex; align-items:center; gap:12px; flex:1;">
          <div class="ts-dot" style="width:8px; height:8px; border-radius:50%; background:${isImmediateNext ? 'var(--teal)' : 'var(--border)'};"></div>
          <div style="flex:1;">
            <div class="ts-name" style="font-size:13px; font-weight:600; color:${isImmediateNext ? 'var(--teal)' : 'var(--text)'};">${s.name}</div>
            <div style="font-size:10px; color:var(--text3); margin-top:2px;">${distText}</div>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:12px;">
          <span style="font-size:11px; color:var(--text3);">${clockTimeStr}</span>
          ${bellBtn}
        </div>
      </div>
    `;
  }).join('');
}

// Ride Feedback Modal Controls
window.openFeedbackModal = function() {
  state.selectedStars = 0;
  document.querySelectorAll('.stars-rating .star').forEach(s => {
    s.style.color = 'var(--text3)';
    s.classList.remove('active');
  });
  document.querySelectorAll('.feedback-tags .tag-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.getElementById('modal-feedback').classList.add('open');
};

window.closeFeedbackModal = function() {
  document.getElementById('modal-feedback').classList.remove('open');
  state.activeTrip = null;
  state.pageHistory = [];
  
  state.currentPage = 'page-dashboard';
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-dashboard').classList.add('active');
  updateTopbar('page-dashboard');
  
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('nav-home')?.classList.add('active');
  renderDashboard();
};

window.rateTrip = function(stars) {
  state.selectedStars = stars;
  const starElements = document.querySelectorAll('.stars-rating .star');
  starElements.forEach((el, idx) => {
    if (idx < stars) {
      el.style.color = 'var(--amber)';
      el.classList.add('active');
    } else {
      el.style.color = 'var(--text3)';
      el.classList.remove('active');
    }
  });
};

window.toggleFeedbackTag = function(btn) {
  btn.classList.toggle('active');
};

window.submitFeedback = function() {
  if (state.selectedStars === 0) {
    showToast("⚠ Lütfen bir yıldız seçerek derecelendirin");
    return;
  }
  showToast("💖 Geri bildiriminiz gönderildi. Teşekkürler!");
  closeFeedbackModal();
};

// ==========================================
// ── TIME SIMULATOR IMPLEMENTATION ──
// ==========================================

function getSimulatedDate() {
  const d = new Date();
  if (state.simTime.isSimulated) {
    d.setHours(state.simTime.hour);
    d.setMinutes(state.simTime.min);
  }
  return d;
}

function updateSimTimeClockDisplay() {
  const display = document.getElementById('sim-time-display');
  if (display) {
    const hh = String(state.simTime.hour).padStart(2, '0');
    const mm = String(state.simTime.min).padStart(2, '0');
    display.textContent = `${hh}:${mm}`;
    
    if (state.simTime.isSimulated) {
      display.style.color = 'var(--amber)';
    } else {
      display.style.color = 'var(--teal)';
    }
  }
}

window.openTimeSimModal = function() {
  document.getElementById('sim-hour').value = state.simTime.hour;
  const m = state.simTime.min;
  const closestMin = Math.round(m / 5) * 5;
  document.getElementById('sim-min').value = closestMin >= 60 ? 55 : closestMin;
  
  document.getElementById('modal-time-sim').classList.add('open');
};

window.closeTimeSimModal = function() {
  document.getElementById('modal-time-sim').classList.remove('open');
};

window.setSimPreset = function(h, m) {
  document.getElementById('sim-hour').value = h;
  document.getElementById('sim-min').value = m;
  applySimTime();
};

window.applySimTime = function() {
  const h = parseInt(document.getElementById('sim-hour').value);
  const m = parseInt(document.getElementById('sim-min').value);
  
  state.simTime.hour = h;
  state.simTime.min = m;
  state.simTime.isSimulated = true;
  
  updateSimTimeClockDisplay();
  setGreeting();
  generateArrivals();
  
  if (state.currentPage === 'page-dashboard') renderDashboard();
  if (state.currentPage === 'page-routes') renderRouteList();
  if (state.currentPage === 'page-map') renderMap();
  if (state.currentPage === 'page-route-detail' && state.selectedRoute) {
    openRouteDetail(state.selectedRoute.id);
  }
  
  closeTimeSimModal();
  showToast(`🕒 Zaman ayarlandı: ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`);
};

window.useSystemTime = function() {
  state.simTime.isSimulated = false;
  state.simTime.hour = new Date().getHours();
  state.simTime.min = new Date().getMinutes();
  
  updateSimTimeClockDisplay();
  setGreeting();
  generateArrivals();
  
  if (state.currentPage === 'page-dashboard') renderDashboard();
  if (state.currentPage === 'page-routes') renderRouteList();
  if (state.currentPage === 'page-map') renderMap();
  if (state.currentPage === 'page-route-detail' && state.selectedRoute) {
    openRouteDetail(state.selectedRoute.id);
  }
  
  closeTimeSimModal();
  showToast("💻 Sistem saati aktif");
};

// ==========================================
// ── DESTINATION ALARM IMPLEMENTATION ──
// ==========================================

window.toggleAlarmStop = function(stopIndex) {
  if (!state.activeTrip) return;
  const s = state.activeTrip.stops[stopIndex];
  if (state.activeTrip.alarmStopIndex === stopIndex) {
    state.activeTrip.alarmStopIndex = null;
    showToast(`🔕 ${s.name} için alarm kaldırıldı`);
  } else {
    state.activeTrip.alarmStopIndex = stopIndex;
    showToast(`🔔 ${s.name} için alarm kuruldu! Durak yaklaşınca uyarılacaksınız.`);
  }
  renderTripRemainingStops();
};

window.closeAlarmAlertModal = function() {
  document.getElementById('modal-alarm-alert').classList.remove('open');
  if (navigator.vibrate) navigator.vibrate(0);
};

window.showAlarmAlertModal = function(stopName, alertType) {
  const typeEl = document.getElementById('alarm-alert-type');
  const stopEl = document.getElementById('alarm-alert-stop');
  if (typeEl) typeEl.textContent = alertType;
  if (stopEl) stopEl.textContent = stopName;
  document.getElementById('modal-alarm-alert').classList.add('open');
};

function triggerAlarmNotification(stopName, type) {
  playAudioTone('bell');
  if (navigator.vibrate) {
    if (type === 'now') {
      navigator.vibrate([300, 100, 300, 100, 300]);
    } else {
      navigator.vibrate([200, 100, 200]);
    }
  }
  
  if (type === 'next') {
    showToast(`🔔 UYARI: Sıradaki durak alarm durağınız: ${stopName}!`);
    showAlarmAlertModal(stopName, "Sıradaki Durak!");
  } else if (type === 'now') {
    showToast(`🚨 ALARM: İnilecek durağa ulaştınız: ${stopName}!`);
    showAlarmAlertModal(stopName, "Geldiniz! Lütfen İnin.");
  }
}

// ==========================================
// ── MULTI-CARD WALLET IMPLEMENTATION ──
// ==========================================

window.openAddCardModal = function() {
  document.getElementById('add-card-label').value = '';
  document.getElementById('add-card-holder').value = '';
  document.getElementById('add-card-number').value = '';
  document.getElementById('add-card-type').value = 'tam';
  document.getElementById('add-card-city').value = state.city?.id || 'istanbul';
  document.getElementById('modal-add-card').classList.add('open');
};

window.closeAddCardModal = function() {
  document.getElementById('modal-add-card').classList.remove('open');
};

window.submitAddCard = function() {
  const label = document.getElementById('add-card-label').value.trim();
  const holder = document.getElementById('add-card-holder').value.trim();
  const customNum = document.getElementById('add-card-number').value.trim();
  const type = document.getElementById('add-card-type').value;
  const city = document.getElementById('add-card-city').value;
  
  if (!label || !holder || !customNum) {
    showToast("⚠ Lütfen kart etiketini, kart sahibini ve kart numarasını girin.");
    return;
  }
  
  const number = customNum;
  const id = 'card-' + Date.now();
  
  const newCard = {
    id,
    label,
    number,
    name: holder.toUpperCase(),
    balance: 0.00,
    abonman: city === 'kocaeli' ? 120 : 0, // Kocaeli için 120 kontör başlangıç bakiyesi
    type,
    city,
    autoTopupEnabled: false,
    autoTopupLimit: 15,
    autoTopupAmount: 50
  };
  
  state.cards.push(newCard);
  state.activeCardId = id;
  
  updateCardUI();
  saveStorage();
  closeAddCardModal();
  
  showToast(`💳 Yeni kart eklendi ve seçildi: ${label}`);
};

window.selectActiveCard = function(cardId) {
  state.activeCardId = cardId;
  updateCardUI();
  saveStorage();
  const activeCard = state.cards.find(c => c.id === cardId);
  if (activeCard) showToast(`💳 Aktif Kart: ${activeCard.label}`);
};

function renderCardSwitcher() {
  const container = document.getElementById('card-list-horizontal');
  if (!container) return;

  const cityId = state.city ? state.city.id : 'istanbul';
  const cityCards = state.cards.filter(c => c.city === cityId);
  
  container.innerHTML = cityCards.map(c => {
    const isActive = c.id === state.activeCardId;
    const emoji = { tam: '🔵', ogrenci: '🟢', sosyal: '🟡', ogretmen: '🟣' }[c.type] || '🔵';
    
    const activeStyle = isActive 
      ? `background: var(--teal-dim); border-color: var(--teal); color: var(--teal);`
      : `background: var(--surface); border-color: var(--border); color: var(--text2);`;
      
    return `
      <div class="card-capsule" onclick="selectActiveCard('${c.id}')" 
           style="padding: 10px 14px; border-radius: 12px; border: 1.5px solid; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; transition: .2s; white-space: nowrap; ${activeStyle}">
        <span>${emoji}</span>
        <div style="display:flex; flex-direction:column; text-align:left;">
          <span style="font-size:12px; line-height:1.2; color:${isActive ? 'var(--text)' : 'var(--text2)'};">${c.label}</span>
          <span style="font-size:10px; color:${isActive ? 'var(--teal)' : 'var(--text3)'}; font-weight:500;">₺${c.balance.toFixed(2)}</span>
        </div>
      </div>
    `;
  }).join('');
}
