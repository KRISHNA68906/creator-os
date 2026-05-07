// ===== Tabs =====
const navItems = document.querySelectorAll('.nav-item');
const tabs = document.querySelectorAll('.tab');
navItems.forEach(n => n.addEventListener('click', () => {
  navItems.forEach(x => x.classList.remove('active'));
  n.classList.add('active');
  const id = n.dataset.tab;
  tabs.forEach(t => t.classList.add('hidden'));
  document.getElementById('tab-' + id).classList.remove('hidden');
}));

// ===== Chip toggles (single-select within group) =====
document.querySelectorAll('.chips').forEach(group => {
  group.addEventListener('click', e => {
    if (!e.target.classList.contains('chip')) return;
    group.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    e.target.classList.add('active');
  });
});

// ===== SVG Line Chart helper =====
function drawLineChart(svgId, data, opts = {}) {
  const svg = document.getElementById(svgId);
  if (!svg) return;
  const W = 600, H = opts.height || 240, P = 36;
  const max = Math.max(...data.flat()) * 1.15;
  const min = 0;
  const xs = i => P + (i * (W - P * 2)) / (data[0].length - 1);
  const ys = v => H - P - ((v - min) / (max - min)) * (H - P * 2);

  let html = `<defs>
    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7c5cff" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#7c5cff" stop-opacity="0"/>
    </linearGradient>
  </defs>`;

  // grid
  for (let i = 0; i <= 4; i++) {
    const y = P + (i * (H - P * 2)) / 4;
    html += `<line class="grid" x1="${P}" y1="${y}" x2="${W - P}" y2="${y}"/>`;
    const val = Math.round(max - (i * max) / 4);
    html += `<text class="axis" x="8" y="${y + 3}">${val >= 1000 ? (val / 1000).toFixed(0) + 'k' : val}</text>`;
  }
  // x labels
  (opts.labels || []).forEach((l, i) => {
    html += `<text class="axis" x="${xs(i)}" y="${H - 12}" text-anchor="middle">${l}</text>`;
  });

  // primary series area + line
  const pts = data[0].map((v, i) => `${xs(i)},${ys(v)}`).join(' ');
  const areaPts = `${P},${H - P} ${pts} ${W - P},${H - P}`;
  html += `<polygon class="area" points="${areaPts}"/>`;
  html += `<polyline class="line" points="${pts}"/>`;
  data[0].forEach((v, i) => html += `<circle class="pt" cx="${xs(i)}" cy="${ys(v)}" r="3.5"/>`);

  if (data[1]) {
    const pts2 = data[1].map((v, i) => `${xs(i)},${ys(v)}`).join(' ');
    html += `<polyline class="line2" points="${pts2}"/>`;
  }
  svg.innerHTML = html;
}

// Growth chart
drawLineChart('growthChart',
  [[12, 19, 15, 28, 24, 38, 45]],
  { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] }
);

// Analytics chart (two series)
drawLineChart('analyticsChart',
  [[42,56,48,71,65,82,90,86,95,110,102,128],
   [30,38,35,52,48,60,68,64,72,82,78,95]],
  { labels: ['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10','W11','W12'], height: 260 }
);

// Revenue trend
drawLineChart('revChart',
  [[8,11,9,13,15,14,18,21,19,24,22,28]],
  { labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] }
);

// ===== Revenue bars =====
const revStreams = [
  { name: 'Brand Deals', v: 142000, pct: 62 },
  { name: 'AdSense', v: 48000, pct: 21 },
  { name: 'Merch', v: 22000, pct: 10 },
  { name: 'Memberships', v: 12000, pct: 5 },
  { name: 'Affiliate', v: 4500, pct: 2 },
];
const revBars = document.getElementById('revBars');
if (revBars) {
  revBars.innerHTML = revStreams.map(s => `
    <div class="bar-row">
      <div>${s.name}</div>
      <div class="bar-track"><div class="bar-fill" style="width:0"></div></div>
      <div class="bar-amt">$${(s.v/1000).toFixed(1)}k</div>
    </div>
  `).join('');
  // animate
  setTimeout(() => {
    revBars.querySelectorAll('.bar-fill').forEach((el, i) => {
      el.style.width = revStreams[i].pct + '%';
    });
  }, 100);
}

// ===== Planner Kanban =====
const planner = {
  'Ideas': [
    { tag: 'YouTube', title: 'Color grading 101 series' },
    { tag: 'Short', title: 'Day in the life of an editor' },
    { tag: 'Long-form', title: 'My honest review of FCP 11' },
  ],
  'Scripting': [
    { tag: 'Sponsor: Notion', title: 'How I plan content with Notion' },
    { tag: 'YouTube', title: 'Best lenses under $500' },
  ],
  'Editing': [
    { tag: 'YouTube', title: 'I tried filming for 30 days straight' },
    { tag: 'Short', title: 'Mic comparison reel' },
  ],
  'Scheduled': [
    { tag: 'YouTube · Fri', title: 'Studio tour 2026' },
    { tag: 'IG · Sat', title: 'Behind the scenes carousel' },
  ],
};
const board = document.getElementById('board');
if (board) {
  board.innerHTML = Object.entries(planner).map(([col, items]) => `
    <div class="col">
      <div class="col-head"><span>${col}</span><span class="col-count">${items.length}</span></div>
      ${items.map(t => `<div class="task" draggable="true"><span class="tag">${t.tag}</span>${t.title}</div>`).join('')}
    </div>
  `).join('');
}

// ===== AI Captions =====
const captionLib = {
  Energetic: [
    "🔥 Stop scrolling — this changes EVERYTHING about {topic}.",
    "I tried {topic} for 7 days and the results? Insane. 👇",
    "POV: you finally understand {topic} 🚀",
    "The #1 mistake creators make with {topic} (avoid this!)",
  ],
  Cinematic: [
    "Some moments don't need words. {topic} — captured frame by frame.",
    "A quiet love letter to {topic}. 🎞️",
    "Light. Motion. {topic}. — three things I'll never get tired of.",
  ],
  Witty: [
    "{topic}: a love story in 3 acts (with one plot twist).",
    "I'm not saying {topic} is life-changing… but my therapist agrees.",
    "Plot twist: {topic} was the side quest all along.",
  ],
  Inspiring: [
    "Two years ago I knew nothing about {topic}. Today I'm sharing what changed everything.",
    "{topic} taught me that consistency > perfection. Here's proof.",
    "Your dream version of {topic} is one decision away. 💫",
  ],
};
const platformTags = {
  YouTube: ' #YouTubeShorts #CreatorLife #BehindTheScenes',
  Instagram: ' #Reels #InstaGood #ContentCreator #Creator',
  TikTok: ' #fyp #foryou #creatorsoftiktok #viral',
};

const genBtn = document.getElementById('genBtn');
const aiResults = document.getElementById('aiResults');
const genCount = document.getElementById('genCount');
let totalGen = 0;

if (genBtn) {
  genBtn.addEventListener('click', () => {
    const topic = (document.getElementById('aiTopic').value || 'my creative process').trim();
    const tone = document.querySelector('#toneChips .chip.active').textContent;
    const platform = document.querySelector('#platformChips .chip.active').textContent;
    const pool = captionLib[tone];
    aiResults.innerHTML = '';
    pool.forEach((tpl, i) => {
      const text = tpl.replace('{topic}', topic) + platformTags[platform];
      const card = document.createElement('div');
      card.className = 'cap';
      card.style.animationDelay = (i * 80) + 'ms';
      card.innerHTML = `
        <div>${text}</div>
        <div class="cap-meta">
          <span>${platform} · ${tone} · ${text.length} chars</span>
          <button class="copy-btn">Copy ✦</button>
        </div>`;
      card.querySelector('.copy-btn').addEventListener('click', e => {
        navigator.clipboard?.writeText(text);
        e.target.textContent = 'Copied ✓';
        setTimeout(() => e.target.textContent = 'Copy ✦', 1500);
      });
      aiResults.appendChild(card);
    });
    totalGen += pool.length;
    genCount.textContent = totalGen + ' generated';
  });
}
