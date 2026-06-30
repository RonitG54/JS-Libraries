/* =====================================================
   GSAP — Hero entrance + Scroll reveal
   Library 1
   ===================================================== */
gsap.registerPlugin(ScrollTrigger);

// Hero entrance timeline
const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
heroTl
  .to('.hero__kanji',   { opacity: 1, duration: 1.4, delay: 0.2 })
  .to('.hero__eyebrow', { opacity: 1, y: 0, duration: 0.7 }, '-=0.8')
  .to('.hero__title',   { opacity: 1, y: 0, duration: 0.8 }, '-=0.45')
  .to('.hero__subtitle',{ opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
  .to('.hero__actions', { opacity: 1, y: 0, duration: 0.6 }, '-=0.35');

// Nav scroll behaviour
ScrollTrigger.create({
  start: 'top -60',
  onEnter:  () => document.getElementById('main-nav').classList.add('scrolled'),
  onLeaveBack: () => document.getElementById('main-nav').classList.remove('scrolled'),
});

// Scroll-triggered reveals for .gsap-fade elements
gsap.utils.toArray('.gsap-fade').forEach(el => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.75,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 88%',
      toggleActions: 'play none none none',
    }
  });
});

/* =====================================================
   GLIDE.JS — Destinations carousel
   Library 2
   ===================================================== */
new Glide('#dest-glide', {
  type:         'carousel',
  perView:      3,
  gap:          24,
  autoplay:     4500,
  hoverpause:   true,
  animationDuration: 600,
  breakpoints: {
    900:  { perView: 2 },
    560:  { perView: 1 },
  }
}).mount();

/* =====================================================
   LEAFLET.JS — Japan destinations map
   Library 3
   ===================================================== */
const map = L.map('japan-map', {
  center: [36.5, 137.5],
  zoom:   5,
  scrollWheelZoom: false,
});

L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
  subdomains: 'abcd',
  maxZoom: 19
}).addTo(map);

// Custom torii-red circle marker
function redMarker() {
  return L.divIcon({
    className: '',
    html: `<div style="
      width:14px; height:14px;
      background:#C9472B;
      border:2px solid #fff;
      border-radius:50%;
      box-shadow:0 2px 6px rgba(0,0,0,0.35);
    "></div>`,
    iconSize: [14,14],
    iconAnchor: [7,7],
  });
}

const destinations = [
  { latlng: [35.0116,  135.7681], name: 'Kyoto',     desc: 'Ancient capital — temples, tea, and tradition.' },
  { latlng: [35.6762,  139.6503], name: 'Tokyo',     desc: 'Megacity of contrasts and endless discovery.' },
  { latlng: [34.3963,  132.4596], name: 'Hiroshima', desc: 'Peace memorial and the floating torii of Miyajima.' },
  { latlng: [36.5944,  136.6256], name: 'Kanazawa',  desc: "Japan's best-preserved samurai district." },
  { latlng: [35.2329,  139.1069], name: 'Hakone',    desc: 'Onsen, ryokan, and Mt. Fuji views.' },
  { latlng: [43.0642,  141.3469], name: 'Sapporo',   desc: 'Hokkaido powder snow and lavender fields.' },
  { latlng: [26.2124,  127.6809], name: 'Okinawa',   desc: 'Coral reefs, Ryukyu culture, and turquoise water.' },
  { latlng: [33.5904,  130.4017], name: 'Fukuoka',   desc: 'Ramen capital and gateway to Kyushu.' },
];

destinations.forEach(d => {
  L.marker(d.latlng, { icon: redMarker() })
    .addTo(map)
    .bindPopup(`
      <strong style="font-family:'Playfair Display',serif;font-size:1rem;">${d.name}</strong>
      <br/><span style="font-size:0.82rem;color:#6B6459;">${d.desc}</span>
    `, { maxWidth: 200 });
});

/* =====================================================
   CHART.JS — Seasonal data visualizations
   Library 4
   ===================================================== */
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

// Crowd / popularity chart (line)
const crowdCtx = document.getElementById('crowdChart').getContext('2d');
new Chart(crowdCtx, {
  type: 'line',
  data: {
    labels: months,
    datasets: [{
      label: 'Visitor Volume',
      data: [55, 60, 90, 100, 75, 65, 70, 72, 80, 95, 70, 65],
      borderColor: '#C9472B',
      backgroundColor: 'rgba(201,71,43,0.08)',
      borderWidth: 2,
      pointBackgroundColor: '#C9472B',
      pointRadius: 4,
      tension: 0.4,
      fill: true,
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: {
        min: 0, max: 110,
        ticks: { font: { family: 'DM Sans', size: 11 }, color: '#8B7355' },
        grid:  { color: 'rgba(0,0,0,0.05)' },
      },
      x: {
        ticks: { font: { family: 'DM Sans', size: 11 }, color: '#8B7355' },
        grid:  { display: false },
      }
    }
  }
});

// Temperature chart (bar)
const tempCtx = document.getElementById('tempChart').getContext('2d');
new Chart(tempCtx, {
  type: 'bar',
  data: {
    labels: ['Sapporo', 'Tokyo', 'Kyoto', 'Okinawa'],
    datasets: [{
      label: 'Avg. Annual °C',
      data: [8.9, 15.4, 15.8, 23.1],
      backgroundColor: ['#4A7C8E','#C9472B','#8B7355','#4A7C8E'],
      borderRadius: 4,
      barPercentage: 0.55,
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: {
        min: 0, max: 30,
        ticks: {
          callback: v => v + '°',
          font: { family: 'DM Sans', size: 11 },
          color: '#8B7355',
        },
        grid: { color: 'rgba(0,0,0,0.05)' },
      },
      x: {
        ticks: { font: { family: 'DM Sans', size: 11 }, color: '#8B7355' },
        grid:  { display: false },
      }
    }
  }
});

/* =====================================================
   PARSLEY.JS — Form validation
   Library 5 (bonus, 5th library)
   ===================================================== */
$('#trip-form').parsley({
  errorClass:   'parsley-error',
  successClass: 'parsley-success',
  errorsWrapper: '<ul class="parsley-errors-list"></ul>',
  errorTemplate: '<li></li>',
});

$('#trip-form').on('submit', function(e) {
  e.preventDefault();
  if ($(this).parsley().isValid()) {
    this.reset();
    $(this).parsley().reset();
    document.getElementById('form-success').style.display = 'block';
    setTimeout(() => {
      document.getElementById('form-success').style.display = 'none';
    }, 6000);
  }
});

