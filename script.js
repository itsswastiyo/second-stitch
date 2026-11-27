/* ==========================================================================
   Second Stitch · Circular Fashion Platform
   Interactive SPA Router, Seed Data, Bidding Engine, & Form Handlers
   ========================================================================== */

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr = n => '₹' + Number(n).toLocaleString('en-IN');

const T0 = Date.now();
const STEP = 50;
const KEY = 'secondstitch_v2';

// Vector apparel shapes for clean illustrations
const SHAPES = {
  top: 'M30 14 L42 10 Q50 18 58 10 L70 14 L88 32 L78 42 L70 36 L70 90 L30 90 L30 36 L22 42 L12 32 Z',
  dress: 'M38 10 L46 10 Q50 18 54 10 L62 10 L66 38 L84 92 L16 92 L34 38 Z',
  coat: 'M28 12 L42 8 L50 22 L58 8 L72 12 L90 34 L80 46 L72 40 L72 94 L28 94 L28 40 L20 46 L10 34 Z',
  pants: 'M30 10 L70 10 L74 92 L56 92 L50 36 L44 92 L26 92 Z',
  skirt: 'M34 14 L66 14 L88 90 L12 90 Z',
  traditional: 'M26 10 L42 8 L50 20 L58 8 L74 10 L88 32 L78 42 L72 36 L76 94 L24 94 L28 36 L22 42 L12 32 Z'
};

// Default seed data for the college project prototype
const getSeedData = () => ({
  items: [
    {
      id: 'i1',
      name: 'Organic Linen Overshirt',
      cat: 'Tops',
      size: 'M',
      cond: 'Good',
      material: '100% Belgian Linen',
      donorCity: 'Jaipur',
      desc: 'Breathable, durable, and naturally dyed with plant extracts. Minimal wear on collar.',
      start: 450,
      hrs: 20,
      shape: 'top',
      bg: '#DCE7CF',
      fill: '#B8C7A5',
      bids: [
        { who: 'Meera K.', amt: 500, time: '2 hours ago' },
        { who: 'Karan S.', amt: 600, time: '1 hour ago' },
        { who: 'Isha P.', amt: 700, time: '35 mins ago' }
      ]
    },
    {
      id: 'i2',
      name: 'Hand-Blocked Indigo Kurta',
      cat: 'Traditional',
      size: 'M',
      cond: 'Like new',
      material: 'Khadicraft Pure Cotton',
      donorCity: 'Jaipur',
      desc: 'Traditional Bagru hand-block printed kurta. Worn only once for a festival celebration.',
      start: 650,
      hrs: 32,
      shape: 'traditional',
      bg: '#D9C8AE',
      fill: '#8A765E',
      bids: [
        { who: 'Rohan V.', amt: 750, time: '4 hours ago' },
        { who: 'You', amt: 850, time: '2 hours ago' },
        { who: 'Ananya M.', amt: 950, time: '15 mins ago' }
      ]
    },
    {
      id: 'i3',
      name: 'Raw Mulberry Silk Slip Dress',
      cat: 'Dresses',
      size: 'S',
      cond: 'Like new',
      material: 'Ethical Ahimsa Silk',
      donorCity: 'Delhi',
      desc: 'Subtle sheen, graceful bias drape, fully lined. Pristine condition with original replacement buttons.',
      start: 1100,
      hrs: 8,
      shape: 'dress',
      bg: '#B8C7A5',
      fill: '#4A3E31',
      bids: [
        { who: 'Tara G.', amt: 1250, time: '3 hours ago' },
        { who: 'Neha D.', amt: 1400, time: '45 mins ago' }
      ]
    },
    {
      id: 'i4',
      name: 'Tiered Cotton Midi Dress',
      cat: 'Dresses',
      size: 'L',
      cond: 'Good',
      material: 'Slub Cotton Weave',
      donorCity: 'Jaipur',
      desc: 'Relaxed tiered silhouette with pockets. Soft washed feel, zero shrinkage.',
      start: 550,
      hrs: 44,
      shape: 'dress',
      bg: '#FAF6EF',
      fill: '#8A765E',
      bids: [
        { who: 'Sana F.', amt: 600, time: '5 hours ago' },
        { who: 'Dev R.', amt: 700, time: '2 hours ago' }
      ]
    },
    {
      id: 'i5',
      name: 'Vintage Selvedge Denim Jacket',
      cat: 'Outerwear',
      size: 'M',
      cond: 'Good',
      material: '14oz Cotton Denim',
      donorCity: 'Jaipur',
      desc: 'Classic trucker fit with authentic natural patina. Solid brass hardware intact.',
      start: 850,
      hrs: 12,
      shape: 'coat',
      bg: '#D9C8AE',
      fill: '#B8C7A5',
      bids: [
        { who: 'Vikram T.', amt: 950, time: '3 hours ago' },
        { who: 'You', amt: 1150, time: '1 hour ago' }
      ]
    },
    {
      id: 'i6',
      name: 'Tailored Merino Wool Blazer',
      cat: 'Outerwear',
      size: 'L',
      cond: 'Like new',
      material: 'Australian Merino Wool',
      donorCity: 'Jaipur',
      desc: 'Unstructured soft-shoulder tailored blazer. Flawless condition, dry-cleaned and ready to wear.',
      start: 1500,
      hrs: 26,
      shape: 'coat',
      bg: '#B8C7A5',
      fill: '#8A765E',
      bids: [
        { who: 'Ira J.', amt: 1650, time: '6 hours ago' },
        { who: 'Aman C.', amt: 1850, time: '1 hour ago' }
      ]
    },
    {
      id: 'i7',
      name: 'High-Rise Wide-Leg Trousers',
      cat: 'Bottoms',
      size: 'S',
      cond: 'Good',
      material: 'Cotton & Hemp Twill',
      donorCity: 'Udaipur',
      desc: 'Tailored front pleats with deep welt pockets. Sustainable hemp blend with great drape.',
      start: 600,
      hrs: 36,
      shape: 'pants',
      bg: '#DCE7CF',
      fill: '#4A3E31',
      bids: [
        { who: 'Mehak B.', amt: 750, time: '3 hours ago' }
      ]
    },
    {
      id: 'i8',
      name: 'Knife-Pleated Sage Midi Skirt',
      cat: 'Bottoms',
      size: 'M',
      cond: 'Like new',
      material: 'Recycled Viscose',
      donorCity: 'Jaipur',
      desc: 'Elasticated waistband with crisp geometric accordion pleats that hold their shape.',
      start: 650,
      hrs: 6,
      shape: 'skirt',
      bg: '#FAF6EF',
      fill: '#B8C7A5',
      bids: []
    }
  ],
  gifts: [
    {
      id: 'REQ-1082',
      type: 'Selvedge Denim Jacket',
      pieces: 1,
      cond: 'Good',
      date: '2026-11-20',
      status: 'Listed in Marketplace',
      address: 'Malviya Nagar, Jaipur'
    },
    {
      id: 'REQ-1049',
      type: 'Worn Cotton Shirts (Bundle)',
      pieces: 4,
      cond: 'Worn',
      date: '2026-11-14',
      status: 'Dispatched to Loomback Recyclers',
      address: 'Vaishali Nagar, Jaipur'
    }
  ]
});

// Load state from localStorage or initialize with seed
let S;
try {
  const stored = localStorage.getItem(KEY);
  S = stored ? JSON.parse(stored) : getSeedData();
} catch (e) {
  S = getSeedData();
}

const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {
    console.error('Failed to save state to localStorage', e);
  }
};

// Utilities for bidding & time
const cur = it => it.bids && it.bids.length ? it.bids[it.bids.length - 1].amt : it.start;
const minBid = it => it.bids && it.bids.length ? cur(it) + STEP : it.start;
const left = it => {
  const ms = T0 + it.hrs * 36e5 - Date.now();
  if (ms <= 0) return 'Ended';
  const h = Math.floor(ms / 36e5);
  const m = Math.floor((ms % 36e5) / 6e4);
  return h >= 24 ? `${Math.floor(h / 24)}d ${h % 24}h left` : `${h}h ${m}m left`;
};

// Render vector apparel card artwork
const art = it => `
  <div class="art" style="background:${it.bg};">
    <span class="art-badge">${it.cond}</span>
    <svg viewBox="0 0 100 100" role="img" aria-label="${esc(it.name)}">
      <path d="${SHAPES[it.shape] || SHAPES.top}" fill="${it.fill}" />
      <path d="${SHAPES[it.shape] || SHAPES.top}" fill="none" stroke="#FAF6EF" stroke-width="1.3" stroke-dasharray="3.5 3.5" transform="translate(6.5 6.5) scale(.87)" />
    </svg>
  </div>
`;

// Dynamic routing determination for clothing intake
const routeFor = c => {
  if (c === 'Like new' || c === 'Good') {
    return {
      to: 'the Marketplace for bidding & second-hand resale',
      short: 'Listed in Marketplace',
      icon: '✨',
      badge: 'Resale & Reuse'
    };
  } else {
    return {
      to: 'certified textile recycling partners to be shredded and turned into new yarn or insulation',
      short: 'Routed to Recycler',
      icon: '♻️',
      badge: 'Textile Recycling'
    };
  }
};

// Recycling Partners Directory
const PARTNERS = [
  {
    n: 'Loomback Recyclers',
    c: 'Jaipur, Rajasthan',
    m: ['Cotton', 'Denim', 'Mixed'],
    o: 'Recycled open-end yarn and thermal insulation batting',
    desc: 'Mechanical textile shredding facility recovering natural fibers from discarded garments.'
  },
  {
    n: 'Thread & Fibre Works',
    c: 'Sitapura, Jaipur',
    m: ['Wool', 'Cotton'],
    o: 'Needle-punched felted blankets, acoustic soundproofing, and furniture padding',
    desc: 'Specialists in heavy winterwear and traditional wool blend deconstruction.'
  },
  {
    n: 'Renew Polymer Co.',
    c: 'Delhi NCR',
    m: ['Polyester', 'Mixed'],
    o: 'Secondary polyester chips and industrial non-woven geo-textiles',
    desc: 'Chemical and thermomechanical recycling for blended synthetic consumer fabrics.'
  },
  {
    n: 'Patchwork Collective',
    c: 'Jaipur, Rajasthan',
    m: ['Cotton', 'Denim', 'Traditional'],
    o: 'Upcycled durable tote bags, artisanal rugs, and home decor',
    desc: 'Community artisan cooperative giving pre-consumer scraps and sturdy garments a craft revival.'
  },
  {
    n: 'EcoSpun Fibres Ltd.',
    c: 'Surat, Gujarat',
    m: ['Polyester', 'Denim'],
    o: 'R-PET blended yarns for industrial canvas and workwear',
    desc: 'High-capacity synthetic spinning mill utilizing post-consumer apparel.'
  }
];

// Frequently Asked Questions
const FAQS = [
  {
    q: 'How does Second Stitch decide between resale and recycling?',
    a: 'When you submit clothing, our intake system categorizes garments based on physical condition. Garments rated "Like new" or "Good" undergo sanitation and are listed in the community Marketplace for transparent bidding. Items with heavy wear, stains, holes, or fabric fatigue ("Worn" or "Damaged") are carefully directed to partner facilities that shred the fibers into raw material.'
  },
  {
    q: 'Are doorstep pickups free of charge?',
    a: 'Yes! In our circular model, doorstep collection is completely complimentary. We coordinate with local logistics partners to bundle pickups sustainably by neighborhood, minimizing transport carbon emissions.'
  },
  {
    q: 'How does the community bidding process work in the Marketplace?',
    a: 'Each piece has a starting bid and an active countdown timer. Verified community members can place bids in minimum increments of ₹50. When the timer concludes, the highest bidder receives the item, keeping wearable fashion in continuous rotation.'
  },
  {
    q: 'What types of damaged clothes can be recycled?',
    a: 'Almost everything made of fabric! We accept torn jeans, moth-eaten wool sweaters, single socks, faded tees, and stained garments. We only ask that all textiles be clean and dry before collection.'
  },
  {
    q: 'Is real money or real courier service involved in this website?',
    a: 'No. Second Stitch is an academic prototype created for a college project demonstration. All pickups, bids, transactions, and partner listings use simulated sample data in your browser. No real banking details, payments, or physical couriers are engaged.'
  },
  {
    q: 'Can I track the clothes I donate or the bids I place?',
    a: 'Absolutely! Click the "Dashboard" tab in the top navigation at any time. You can view the real-time status of your pickup requests, see whether your active bids are currently "Winning" or "Outbid", and monitor your estimated landfill diversion.'
  }
];

/* ==========================================================================
   VIEWS / PAGES
   ========================================================================== */

// 1. Home Page
function home() {
  return `
    <section class="hero">
      <div class="hero-tag">🌿 Circular Fashion Platform · Zero Waste Initiative</div>
      <h1>A New Life for Every Thread.</h1>
      <p class="lead">
        Pass on the clothes you no longer wear. Second Stitch gives them a second life—curating 
        wearable garments for community resale and bidding, while ensuring worn-out textiles are responsibly recycled.
      </p>
      <div class="btn-group">
        <a class="btn primary" href="#give">
          <span>Give Clothes a New Life</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
        <a class="btn" href="#market">
          <span>Explore Marketplace</span>
        </a>
      </div>
    </section>

    <!-- Stitched Thread Wave Graphic -->
    <svg class="thread-svg" viewBox="0 0 1000 54" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 27 C 150 2, 250 52, 400 27 S 650 2, 800 27 S 950 48, 1000 27" 
            fill="none" stroke="#8A765E" stroke-width="2" stroke-dasharray="9 8" stroke-linecap="round"/>
    </svg>

    <!-- Core 3 Pillars -->
    <section class="trio">
      <div class="trio-card">
        <div class="trio-icon">📦</div>
        <h3>1. Give & Collect</h3>
        <p>Tell us what garments you have. Schedule an effortless doorstep pickup for single pieces or full bundles.</p>
        <a href="#give" class="trio-link">Schedule a pickup →</a>
      </div>
      <div class="trio-card">
        <div class="trio-icon">🏷️</div>
        <h3>2. Resell & Bid</h3>
        <p>High-quality, wearable clothing is steam-sanitized, photographed, and placed in our community bidding marketplace.</p>
        <a href="#market" class="trio-link">Browse listings →</a>
      </div>
      <div class="trio-card">
        <div class="trio-icon">♻️</div>
        <h3>3. Recycle & Regenerate</h3>
        <p>Torn or faded pieces are never landfilled. They are routed to certified textile mills to be shredded into new fiber.</p>
        <a href="#recycle" class="trio-link">Learn about recycling →</a>
      </div>
    </section>

    <!-- Impact Counter Strip -->
    <section class="impact-strip">
      <div class="impact-header">
        <span class="page-badge">PROJECTED COMMUNITY IMPACT</span>
        <h3>Closing the Loop on Textile Waste</h3>
        <p>Empowering conscious consumers to transform wardrobe clutter into ecological renewal.</p>
      </div>
      <div class="impact-grid">
        <div class="impact-item">
          <b>1,420+</b>
          <span>Garments Kept in Circulation</span>
        </div>
        <div class="impact-item">
          <b>860 kg</b>
          <span>Textiles Diverted from Landfill</span>
        </div>
        <div class="impact-item">
          <b>₹3.4L+</b>
          <span>Saved by Circular Fashion Buyers</span>
        </div>
        <div class="impact-item">
          <b>100%</b>
          <span>Zero-Landfill Pledge</span>
        </div>
      </div>
    </section>
  `;
}

// 2. About Us Page
function about() {
  return `
    <section class="page">
      <div class="page-header">
        <span class="page-badge">OUR MISSION & PHILOSOPHY</span>
        <h2>Rethinking Fast Fashion</h2>
        <p class="lead">
          Every year, millions of tonnes of garments end up incinerated or dumped in landfills. 
          Second Stitch was founded as an academic design initiative to build a practical, circular alternative.
        </p>
      </div>

      <!-- Problem Breakdown -->
      <div class="problem-grid">
        <div class="stat-card">
          <b>92 Million</b>
          <h4>Tonnes of Textile Waste Annually</h4>
          <p>The global fashion industry consumes excessive freshwater and discards trucks of clothing every single second.</p>
        </div>
        <div class="stat-card">
          <b>7 to 10</b>
          <h4>Average Wears per Garment</h4>
          <p>Rapid trend cycles have reduced garment longevity by 36% over the last fifteen years, leaving closets full of unused threads.</p>
        </div>
        <div class="stat-card">
          <b>200+ Years</b>
          <h4>Synthetic Fabric Decomposition</h4>
          <p>Polyester and nylon blends do not break down naturally in soil, continuously shedding microplastics into groundwater.</p>
        </div>
      </div>

      <!-- Mission Statement Box -->
      <div class="about-mission-box">
        <span class="page-badge">OUR CIRCULAR COMMITMENT</span>
        <h3 style="margin-bottom:0.8rem;">A Closed-Loop Life Cycle for Every Fabric</h3>
        <p style="font-size:1.05rem; color:var(--ink-muted); max-width:72ch; margin-bottom:1.5rem;">
          Second Stitch operates on a strict zero-landfill principle. We believe that wearability is a spectrum: 
          if a garment can still be cherished, it belongs in someone’s wardrobe. If it cannot, its raw fibres 
          belong back in manufacturing supply chains as insulation, yarn, and craft materials.
        </p>
        <div class="btn-group">
          <a class="btn primary" href="#give">Donate or Request Pickup</a>
          <a class="btn" href="#recycle">Explore Recycling Partners</a>
        </div>
      </div>

      <!-- How It Works (4 Steps) -->
      <h3 style="margin-top:2.5rem;">How Second Stitch Works</h3>
      <p style="color:var(--ink-muted); margin-bottom:1.5rem;">Our four-stage circular pipeline ensures total transparency from pickup to reproduction:</p>
      
      <div class="circular-flow-grid">
        <div class="flow-step">
          <div class="step-num">01</div>
          <h4>Doorstep Intake</h4>
          <p>Donors list clothing details through a simple request form. Pickups are scheduled at your convenience without shipping fees.</p>
        </div>
        <div class="flow-step">
          <div class="step-num">02</div>
          <h4>Grading & Sorting</h4>
          <p>Garments are carefully examined. "Like-new" and "Good" items are sanitized for resale; "Worn" items are segregated by fiber type.</p>
        </div>
        <div class="flow-step">
          <div class="step-num">03</div>
          <h4>Marketplace Bidding</h4>
          <p>Wearable pre-loved pieces are listed with open community bidding, making sustainable fashion accessible and fun.</p>
        </div>
        <div class="flow-step">
          <div class="step-num">04</div>
          <h4>Industrial Recycling</h4>
          <p>Non-wearable fabrics are delivered to verified regional partners to be garnetted into insulation, felt, and new yarn.</p>
        </div>
      </div>
    </section>
  `;
}

// 3. Give Clothes a New Life Page
function give() {
  const types = [
    'Tops & Shirts',
    'Dresses & Jumpsuits',
    'Jackets & Outerwear',
    'Trousers, Jeans & Skirts',
    'Traditional & Ethnic Wear',
    'Mixed Wardrobe Bundle'
  ];

  return `
    <section class="page">
      <div class="page-header">
        <span class="page-badge">DOORSTEP PICKUP REQUEST</span>
        <h2>Give Clothes a New Life</h2>
        <p class="lead">
          Free your wardrobe with zero waste. Tell us what you have, select the condition, 
          and we will ensure every piece either finds a new owner or is recycled into industrial materials.
        </p>
      </div>

      <div class="split">
        <div id="give-form-container">
          <form id="give-form" class="panel white" style="padding:2rem;">
            <label>
              Type of Clothing
              <select name="type" required>
                <option value="">Select garment category...</option>
                ${types.map(t => `<option value="${t}">${t}</option>`).join('')}
              </select>
            </label>

            <label>
              Estimated Number of Items
              <select name="pieces" required>
                <option value="1">1 item</option>
                <option value="2-3" selected>2 - 3 items</option>
                <option value="4-6">4 - 6 items</option>
                <option value="7-10">7 - 10 items (Bag)</option>
                <option value="10+">More than 10 items (Large Box)</option>
              </select>
            </label>

            <fieldset>
              <legend>Overall Garment Condition</legend>
              <div class="radio-group" id="cond-radio-group">
                <label class="radio-card active">
                  <input type="radio" name="cond" value="Like new" checked>
                  <strong>Like new</strong>
                  <div style="font-size:0.75rem; color:var(--brown);">Pristine / Unworn</div>
                </label>
                <label class="radio-card">
                  <input type="radio" name="cond" value="Good">
                  <strong>Good</strong>
                  <div style="font-size:0.75rem; color:var(--brown);">Wearable / Minor wear</div>
                </label>
                <label class="radio-card">
                  <input type="radio" name="cond" value="Worn">
                  <strong>Worn</strong>
                  <div style="font-size:0.75rem; color:var(--brown);">Faded / Stretched</div>
                </label>
                <label class="radio-card">
                  <input type="radio" name="cond" value="Damaged">
                  <strong>Damaged</strong>
                  <div style="font-size:0.75rem; color:var(--brown);">Torn / Scraps</div>
                </label>
              </div>
            </fieldset>

            <!-- Dynamic Route Advisory -->
            <div class="route-advisory" id="route-advisory">
              <span class="route-advisory-icon">✨</span>
              <div id="route-text">
                <strong>Next Step for Like new garments:</strong> Cleaned, steam-sanitized, and listed in the community Marketplace for transparent bidding.
              </div>
            </div>

            <label>
              Garment Notes or Fabric Details (Optional)
              <input type="text" name="notes" placeholder="e.g. 100% linen shirt, brass buttons, floral print">
            </label>

            <div class="two-col">
              <label>
                Your Full Name
                <input type="text" name="name" required autocomplete="name" placeholder="e.g. Swasti Gupta">
              </label>
              <label>
                Contact Phone Number
                <input type="tel" name="phone" required pattern="[0-9+ -]{10,}" title="Please provide a valid 10-digit number" autocomplete="tel" placeholder="e.g. +91 98765 43210">
              </label>
            </div>

            <label>
              Doorstep Pickup Address
              <input type="text" name="addr" required autocomplete="street-address" placeholder="Flat / House No., Landmark, Sector, City">
            </label>

            <div class="two-col">
              <label>
                Preferred Pickup Date
                <input type="date" name="date" required id="pickup-date-input">
              </label>
              <label>
                Preferred Time Slot
                <select name="timeSlot" required>
                  <option value="Morning (9:00 AM - 1:00 PM)">Morning (9:00 AM - 1:00 PM)</option>
                  <option value="Afternoon (1:00 PM - 5:00 PM)" selected>Afternoon (1:00 PM - 5:00 PM)</option>
                  <option value="Evening (5:00 PM - 8:00 PM)">Evening (5:00 PM - 8:00 PM)</option>
                </select>
              </label>
            </div>

            <div style="margin-top:1.5rem;">
              <button class="btn primary" type="submit" style="width:100%;">
                <span>Confirm Pickup Request</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </button>
            </div>
            <div id="give-msg" class="msg" role="status"></div>
          </form>
        </div>

        <!-- Sidebar Info -->
        <div>
          <div class="panel" style="margin-bottom:1.5rem;">
            <div style="font-size:1.6rem; margin-bottom:0.4rem;">🚛</div>
            <h3>What Happens After Pickup?</h3>
            <p style="font-size:0.92rem; color:var(--ink-muted);">
              A simulated courier partner picks up your bundle on your chosen date. 
              Our sorting hub inspects every piece:
            </p>
            <ul style="padding-left:1.2rem; font-size:0.9rem; color:var(--ink-muted); margin:0 0 1rem;">
              <li style="margin-bottom:0.4rem;"><strong>Good & Like New:</strong> Professionally photographed and listed for bidding in the Marketplace.</li>
              <li><strong>Worn & Damaged:</strong> Baled and dispatched directly to regional textile recycling facilities.</li>
            </ul>
            <p style="font-size:0.85rem; color:var(--brown); margin:0;">
              You can track the progress of this request directly on your <strong>Dashboard</strong>.
            </p>
          </div>

          <div class="panel beige">
            <h3>Accepted Items Checklist</h3>
            <div style="font-size:0.9rem; color:var(--ink-muted);">
              <p>✔️ All everyday wear (shirts, pants, dresses, jeans)</p>
              <p>✔️ Traditional & ethnic apparel (kurtas, sarees)</p>
              <p>✔️ Light home textiles (cushion covers, fabric napkins)</p>
              <p style="color:var(--warn); margin-top:0.75rem;">❌ Wet, oily, or biohazard-contaminated fabrics cannot be recycled.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function bindGive() {
  const f = $('#give-form');
  if (!f) return;

  const dateInput = $('#pickup-date-input');
  if (dateInput) {
    const today = new Date().toISOString().slice(0, 10);
    dateInput.min = today;
    dateInput.value = today;
  }

  // Handle radio styling & dynamic advisory
  const radios = f.querySelectorAll('input[name="cond"]');
  const advisory = $('#route-advisory');
  const advisoryText = $('#route-text');

  const updateAdvisory = val => {
    radios.forEach(r => {
      r.closest('.radio-card').classList.toggle('active', r.value === val);
    });
    const info = routeFor(val);
    if (advisoryText) {
      advisoryText.innerHTML = `<strong>Next Step for ${val} garments:</strong> Will be directed to ${info.to}.`;
    }
  };

  // If redirected from recycling page with preset
  if (window.presetCond) {
    radios.forEach(r => {
      r.checked = (r.value === window.presetCond);
    });
    updateAdvisory(window.presetCond);
    window.presetCond = null;
  }

  radios.forEach(r => {
    r.addEventListener('change', () => updateAdvisory(r.value));
  });

  // Submission handler
  f.addEventListener('submit', e => {
    e.preventDefault();
    const condVal = f.querySelector('input[name="cond"]:checked')?.value || 'Good';
    const typeVal = f.type.value;
    const piecesVal = f.pieces.value;
    const dateVal = f.date.value;
    const addrVal = f.addr.value;
    const nameVal = f.name.value;
    const timeSlotVal = f.timeSlot.value;

    const rInfo = routeFor(condVal);
    const trackingId = 'REQ-' + Math.floor(1000 + Math.random() * 9000);

    // Save to global state
    S.gifts.unshift({
      id: trackingId,
      type: `${typeVal} (${piecesVal} items)`,
      pieces: piecesVal,
      cond: condVal,
      date: dateVal,
      status: 'Pickup Requested',
      address: addrVal,
      name: nameVal,
      slot: timeSlotVal
    });
    save();

    // Render interactive confirmation card
    $('#give-form-container').innerHTML = `
      <div class="panel white" style="padding:2.5rem; text-align:center;">
        <div style="width:60px; height:60px; background:var(--pist); border:1px solid var(--sage); border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:1.8rem; margin:0 auto 1.25rem;">
          ✓
        </div>
        <span class="page-badge" style="color:var(--success);">REQUEST CONFIRMED</span>
        <h3 style="margin-bottom:0.5rem;">Thank You, ${esc(nameVal)}!</h3>
        <p style="font-size:1.05rem; color:var(--ink-muted); max-width:48ch; margin:0 auto 1.5rem;">
          Your simulated pickup request has been scheduled for <strong>${esc(dateVal)}</strong> during the <strong>${esc(timeSlotVal)}</strong> window.
        </p>

        <div class="panel" style="background:var(--cream-soft); text-align:left; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; margin-bottom:0.4rem;">
            <span style="font-size:0.85rem; color:var(--brown);">Tracking Reference</span>
            <span style="font-weight:600; font-family:monospace;">${trackingId}</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:0.4rem;">
            <span style="font-size:0.85rem; color:var(--brown);">Items</span>
            <span>${esc(typeVal)} (${esc(piecesVal)})</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:0.4rem;">
            <span style="font-size:0.85rem; color:var(--brown);">Intake Routing</span>
            <span class="tag">${rInfo.badge}</span>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="font-size:0.85rem; color:var(--brown);">Address</span>
            <span style="font-size:0.9rem; text-align:right;">${esc(addrVal)}</span>
          </div>
        </div>

        <div class="btn-group" style="justify-content:center;">
          <a class="btn primary" href="#dash">View in Dashboard</a>
          <a class="btn" href="#give">Request Another Pickup</a>
        </div>
      </div>
    `;
  });
}

// 4. Marketplace Page
let selectedCat = 'All';
let searchQuery = '';

function market() {
  const categories = ['All', 'Tops', 'Dresses', 'Outerwear', 'Bottoms', 'Traditional'];

  return `
    <section class="page">
      <div class="page-header">
        <span class="page-badge">COMMUNITY BIDDING & RESALE</span>
        <h2>Curated Pre-Loved Marketplace</h2>
        <p class="lead">
          Verified, steam-sanitized garments looking for their next wardrobe. 
          Place your bid before the countdown expires—highest bid wins when time runs out!
        </p>
      </div>

      <div class="chips-bar">
        <div class="chips" id="market-chips">
          ${categories.map(c => `
            <button class="chip ${c === selectedCat ? 'on' : ''}" data-cat="${c}" aria-pressed="${c === selectedCat}">
              ${c}
            </button>
          `).join('')}
        </div>
        <div class="search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="text" id="market-search" placeholder="Search by name, fabric, size..." value="${esc(searchQuery)}">
        </div>
      </div>

      <div class="market-grid" id="market-grid">
        <!-- Rendered by bindMarket -->
      </div>
    </section>
  `;
}

function bindMarket() {
  const grid = $('#market-grid');
  const chipsContainer = $('#market-chips');
  const searchInput = $('#market-search');

  const renderItems = () => {
    const q = searchQuery.toLowerCase().trim();
    const filtered = S.items.filter(i => {
      const matchCat = (selectedCat === 'All' || i.cat === selectedCat);
      const matchQuery = !q || (
        i.name.toLowerCase().includes(q) ||
        i.cat.toLowerCase().includes(q) ||
        i.size.toLowerCase().includes(q) ||
        (i.material && i.material.toLowerCase().includes(q))
      );
      return matchCat && matchQuery;
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align:center; padding:4rem 1rem;">
          <div style="font-size:2.5rem; margin-bottom:0.5rem;">🔍</div>
          <h3>No items found</h3>
          <p style="color:var(--ink-muted);">Try adjusting your category filter or search query.</p>
          <button class="btn" id="reset-filter-btn" style="margin-top:1rem;">Clear Filters</button>
        </div>
      `;
      const resetBtn = $('#reset-filter-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          selectedCat = 'All';
          searchQuery = '';
          if (searchInput) searchInput.value = '';
          document.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.cat === 'All'));
          renderItems();
        });
      }
      return;
    }

    grid.innerHTML = filtered.map(i => {
      const ended = left(i) === 'Ended';
      const currentPrice = cur(i);
      const bidCount = i.bids ? i.bids.length : 0;
      const isLeading = i.bids && i.bids.length && i.bids[i.bids.length - 1].who === 'You';

      return `
        <a class="item-card" href="#item/${i.id}">
          ${art(i)}
          <div class="item-body">
            <span class="item-cat">${esc(i.cat)} · Size ${esc(i.size)}</span>
            <h3>${esc(i.name)}</h3>
            <div class="item-meta">
              <span>${esc(i.material || 'Natural Fiber')}</span>
              ${isLeading ? '<span class="tag success" style="margin-left:0.4rem;">Your Bid Leads</span>' : ''}
            </div>

            <div class="item-footer">
              <div class="price-box">
                <span class="price-label">${bidCount ? 'Current Bid' : 'Starting Price'}</span>
                <span class="price-val">${inr(currentPrice)}</span>
              </div>
              <div class="time-pill">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>${left(i)}</span>
              </div>
            </div>

            <div style="margin-top:0.85rem;">
              <button class="btn primary small" style="width:100%;" ${ended ? 'disabled' : ''}>
                ${ended ? 'Auction Closed' : (bidCount ? 'Place Bid · ' + inr(minBid(i)) : 'Start Bidding')}
              </button>
            </div>
          </div>
        </a>
      `;
    }).join('');
  };

  if (chipsContainer) {
    chipsContainer.addEventListener('click', e => {
      const chip = e.target.closest('.chip');
      if (chip && chip.dataset.cat) {
        selectedCat = chip.dataset.cat;
        chipsContainer.querySelectorAll('.chip').forEach(c => {
          c.classList.toggle('on', c.dataset.cat === selectedCat);
          c.setAttribute('aria-pressed', c.dataset.cat === selectedCat);
        });
        renderItems();
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', e => {
      searchQuery = e.target.value;
      renderItems();
    });
  }

  renderItems();
}

// 5. Individual Item Details & Bidding View
function item(id) {
  const it = S.items.find(i => i.id === id);
  if (!it) {
    return `
      <section class="page" style="text-align:center; padding:5rem 1rem;">
        <h2>Garment Not Found</h2>
        <p style="color:var(--ink-muted);">This piece may have ended or was removed from the active catalog.</p>
        <a class="btn primary" href="#market">Return to Marketplace</a>
      </section>
    `;
  }

  const ended = left(it) === 'Ended';
  const m = minBid(it);
  const currentPrice = cur(it);
  const bidCount = it.bids ? it.bids.length : 0;
  const youAreHighest = it.bids && it.bids.length && it.bids[it.bids.length - 1].who === 'You';

  return `
    <section class="page">
      <a class="back-link" href="#market">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        <span>Back to Marketplace</span>
      </a>

      <div class="item-detail-grid">
        <!-- Visual Column -->
        <div>
          <div class="item-detail-art" style="background:${it.bg};">
            <svg viewBox="0 0 100 100" role="img" aria-label="${esc(it.name)}">
              <path d="${SHAPES[it.shape] || SHAPES.top}" fill="${it.fill}" />
              <path d="${SHAPES[it.shape] || SHAPES.top}" fill="none" stroke="#FAF6EF" stroke-width="1.3" stroke-dasharray="3.5 3.5" transform="translate(6.5 6.5) scale(.87)" />
            </svg>
          </div>

          <div class="panel" style="margin-top:1.5rem; background:var(--cream-soft);">
            <h4>The Circular Journey</h4>
            <p style="font-size:0.9rem; color:var(--ink-muted); margin-bottom:0.5rem;">
              Donated by a conscious community member in <strong>${esc(it.donorCity || 'Jaipur')}</strong>. 
              Cleaned, authenticated, and diverted from landfill.
            </p>
            <div style="font-size:0.85rem; color:var(--brown);">
              🌱 Estimated carbon offset: <strong>~2.6 kg CO₂e</strong>
            </div>
          </div>
        </div>

        <!-- Info & Bidding Column -->
        <div>
          <span class="page-badge">${esc(it.cat)} · SIZE ${esc(it.size)}</span>
          <h2>${esc(it.name)}</h2>
          <p style="color:var(--ink-muted); font-size:1.05rem; margin-bottom:1.25rem;">
            ${esc(it.desc || 'A timeless circular fashion piece.')}
          </p>

          <div style="display:flex; gap:1rem; flex-wrap:wrap; margin-bottom:1.5rem;">
            <div class="tag">Condition: ${esc(it.cond)}</div>
            <div class="tag">Fabric: ${esc(it.material || 'Natural Fibers')}</div>
            <div class="tag">Sanitized & Inspected</div>
          </div>

          <!-- Bidding Box -->
          <div class="bid-panel">
            <div class="bid-headline">
              <div>
                <span class="meta">${bidCount ? 'Current Highest Bid' : 'Starting Price'}</span>
                <div class="bidbox" id="cur-bid-box">${inr(currentPrice)}</div>
              </div>
              <div style="text-align:right;">
                <div class="time-pill">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span>${left(it)}</span>
                </div>
                <div class="meta" style="margin-top:0.35rem;">${bidCount} bid${bidCount === 1 ? '' : 's'} recorded</div>
              </div>
            </div>

            ${youAreHighest ? `
              <div style="background:var(--pist); border:1px solid var(--sage); border-radius:var(--radius-sm); padding:0.6rem 0.9rem; font-size:0.9rem; margin-bottom:1rem; color:var(--deep); font-weight:500;">
                🎉 You are currently the highest bidder on this item!
              </div>
            ` : ''}

            <form id="bid-form">
              <label for="bid-amt" style="margin-bottom:0.4rem;">
                Your Offer (Minimum bid: <strong>${inr(m)}</strong>)
              </label>

              <div style="display:flex; gap:0.6rem; align-items:center;">
                <input id="bid-amt" type="number" inputmode="numeric" step="${STEP}" min="${m}" value="${m}" style="max-width:160px; margin:0;" ${ended ? 'disabled' : ''}>
                <button class="btn primary" type="submit" ${ended ? 'disabled' : ''} style="flex:1;">
                  <span>Place Bid</span>
                </button>
              </div>

              <!-- Quick Increment Buttons -->
              <div class="bid-increments">
                <button type="button" class="chip" data-quick="50" ${ended ? 'disabled' : ''}>+₹50</button>
                <button type="button" class="chip" data-quick="100" ${ended ? 'disabled' : ''}>+₹100</button>
                <button type="button" class="chip" data-quick="250" ${ended ? 'disabled' : ''}>+₹250</button>
              </div>

              <div id="bid-msg" class="msg" role="status"></div>
            </form>
          </div>

          <!-- Bid History -->
          <h4 style="margin-top:2rem; margin-bottom:0.5rem;">Bid Activity</h4>
          <ul class="history-list">
            ${it.bids && it.bids.length ? it.bids.slice().reverse().map((b, idx) => `
              <li>
                <div>
                  <span class="history-user">${esc(b.who)}</span>
                  ${b.who === 'You' ? '<span class="history-tag">You</span>' : ''}
                  ${idx === 0 ? '<span class="history-tag" style="background:var(--sage);">Highest</span>' : ''}
                  <div style="font-size:0.75rem; color:var(--brown);">${esc(b.time || 'Recently')}</div>
                </div>
                <div style="font-weight:600; font-family:'Cormorant Garamond', serif; font-size:1.25rem;">
                  ${inr(b.amt)}
                </div>
              </li>
            `).join('') : `
              <li style="color:var(--ink-muted); padding:1rem 0;">
                No bids placed yet. Be the first to start the auction at ${inr(it.start)}!
              </li>
            `}
          </ul>
        </div>
      </div>
    </section>
  `;
}

function bindItem(id) {
  const it = S.items.find(i => i.id === id);
  if (!it) return;

  const f = $('#bid-form');
  const amtInput = $('#bid-amt');
  const msg = $('#bid-msg');

  if (!f || !amtInput) return;

  // Quick increment buttons
  f.querySelectorAll('button[data-quick]').forEach(btn => {
    btn.addEventListener('click', () => {
      const increment = Number(btn.dataset.quick);
      const base = cur(it);
      amtInput.value = base + increment;
      amtInput.focus();
    });
  });

  // Submit bid
  f.addEventListener('submit', e => {
    e.preventDefault();
    const val = Math.round(Number(amtInput.value));
    const m = minBid(it);

    if (!val || val < m) {
      msg.className = 'msg err';
      msg.textContent = `Your bid must be at least ${inr(m)}.`;
      return;
    }

    // Append new bid
    if (!it.bids) it.bids = [];
    it.bids.push({
      who: 'You',
      amt: val,
      time: 'Just now'
    });
    save();

    // Re-render route to reflect updated current bid & history
    route();

    // Provide friendly success notification
    const updatedMsg = $('#bid-msg');
    if (updatedMsg) {
      updatedMsg.className = 'msg success';
      updatedMsg.textContent = `✓ Bid placed for ${inr(val)}! You are now the highest bidder.`;
    }
  });
}

// 6. Recycling Page
let selectedMaterial = 'All';

function recycle() {
  const materials = ['All', 'Cotton', 'Denim', 'Wool', 'Polyester', 'Traditional'];

  return `
    <section class="page">
      <div class="page-header">
        <span class="page-badge">CLOSED-LOOP FIBRE RECOVERY</span>
        <h2>Textile Recycling & Upcycling</h2>
        <p class="lead">
          Garments that cannot be worn again still retain immense structural and material value. 
          We partner with specialized mechanical recyclers and artisan cooperatives to convert worn textiles 
          into yarn, thermal insulation, acoustic panels, and felt.
        </p>
      </div>

      <!-- 4 Stages of Recycling -->
      <h3>The Textile Breakdown Journey</h3>
      <p style="color:var(--ink-muted); margin-bottom:1.5rem;">How your damaged garments are recycled step-by-step:</p>
      
      <div class="recycling-flow">
        <div class="stage-card">
          <div class="stage-badge">Stage 01</div>
          <h4>Intake & Fiber Audit</h4>
          <p style="font-size:0.9rem; color:var(--ink-muted); margin:0;">
            Non-wearable textiles are segregated by fiber composition: 100% cellulose (cotton/linen), animal fibers (wool), or synthetic blends.
          </p>
        </div>
        <div class="stage-card">
          <div class="stage-badge">Stage 02</div>
          <h4>De-hardware & Stripping</h4>
          <p style="font-size:0.9rem; color:var(--ink-muted); margin:0;">
            Buttons, zippers, metal rivets, and polyester thread seams are mechanically stripped to ensure pure fiber lots.
          </p>
        </div>
        <div class="stage-card">
          <div class="stage-badge">Stage 03</div>
          <h4>Garnetting & Shredding</h4>
          <p style="font-size:0.9rem; color:var(--ink-muted); margin:0;">
            Fabrics are pulled apart using high-speed rotary drums, returning rigid weaves back into clean, fluffy raw staple fibers.
          </p>
        </div>
        <div class="stage-card">
          <div class="stage-badge">Stage 04</div>
          <h4>Re-Spinning & Remanufacture</h4>
          <p style="font-size:0.9rem; color:var(--ink-muted); margin:0;">
            Fibers are carded into batting for denim home insulation, acoustic damping felt, or spun into rustic recycled yarns.
          </p>
        </div>
      </div>

      <!-- Recycling Partners Section -->
      <div style="display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:1rem; margin-top:3rem; margin-bottom:1.25rem;">
        <div>
          <h3>Our Regional Recycling Partners</h3>
          <p style="color:var(--ink-muted); margin:0;">Verified recycling facilities handling our non-resale textile stream:</p>
        </div>
        <div class="chips" id="recycle-chips">
          ${materials.map(m => `
            <button class="chip ${m === selectedMaterial ? 'on' : ''}" data-mat="${m}" aria-pressed="${m === selectedMaterial}">
              ${m}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="partners-grid" id="partners-grid">
        <!-- Rendered by bindRecycle -->
      </div>

      <!-- Material Transformation Table -->
      <h3 style="margin-top:2.5rem;">Material Guide: What Your Clothes Become</h3>
      <table class="material-table">
        <thead>
          <tr>
            <th>Material Type</th>
            <th>Primary Examples</th>
            <th>Industrial Output</th>
            <th>Environmental Benefit</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>100% Cotton</strong></td>
            <td>Old t-shirts, shirts, bedlinens</td>
            <td>Open-end cotton yarn, rag paper, industrial wipes</td>
            <td>Saves up to 2,700 liters of freshwater per shirt</td>
          </tr>
          <tr>
            <td><strong>Denim</strong></td>
            <td>Worn jeans, frayed jackets</td>
            <td>Thermal & acoustic building insulation, fiberboard</td>
            <td>Replaces fiberglass; non-toxic and flame-retardant</td>
          </tr>
          <tr>
            <td><strong>Wool & Cashmere</strong></td>
            <td>Moth-eaten sweaters, coats</td>
            <td>Pressed needle-felt, mattress padding, blankets</td>
            <td>Biodegradable and naturally fire-resistant fiber cycle</td>
          </tr>
          <tr>
            <td><strong>Synthetics & Blends</strong></td>
            <td>Polyester gym wear, windbreakers</td>
            <td>Recycled plastic pellets, geo-textiles for road foundations</td>
            <td>Prevents microfibers from entering ocean sewage streams</td>
          </tr>
        </tbody>
      </table>

      <!-- Direct Call to Action -->
      <div class="panel" style="margin-top:2rem; text-align:center; padding:2.5rem 1.5rem;">
        <h3>Have Worn or Damaged Clothes to Donate?</h3>
        <p style="color:var(--ink-muted); max-width:55ch; margin:0 auto 1.5rem;">
          Don't throw them in the dustbin. We will pick them up from your doorstep and route them directly to these recycling partners.
        </p>
        <button class="btn primary" id="schedule-recycle-btn">
          <span>Schedule a Recycling Pickup</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>
      </div>
    </section>
  `;
}

function bindRecycle() {
  const grid = $('#partners-grid');
  const chipsContainer = $('#recycle-chips');
  const recycleBtn = $('#schedule-recycle-btn');

  const renderPartners = () => {
    const filtered = PARTNERS.filter(p => selectedMaterial === 'All' || p.m.includes(selectedMaterial));
    grid.innerHTML = filtered.map(p => `
      <div class="partner-card">
        <span class="partner-loc">📍 ${esc(p.c)}</span>
        <h3>${esc(p.n)}</h3>
        <p style="font-size:0.9rem; color:var(--ink-muted); margin-bottom:0.75rem;">${esc(p.desc)}</p>
        
        <div style="font-size:0.82rem; font-weight:600; color:var(--brown); margin-top:0.35rem;">ACCEPTED FIBRES:</div>
        <div class="partner-fibres">
          ${p.m.map(mat => `<span class="tag" style="background:var(--pist-light); border:1px solid var(--sage);">${mat}</span>`).join('')}
        </div>

        <div class="partner-output">
          <strong>Converted Into:</strong> ${esc(p.o)}
        </div>
      </div>
    `).join('');
  };

  if (chipsContainer) {
    chipsContainer.addEventListener('click', e => {
      const chip = e.target.closest('.chip');
      if (chip && chip.dataset.mat) {
        selectedMaterial = chip.dataset.mat;
        chipsContainer.querySelectorAll('.chip').forEach(c => {
          c.classList.toggle('on', c.dataset.mat === selectedMaterial);
          c.setAttribute('aria-pressed', c.dataset.mat === selectedMaterial);
        });
        renderPartners();
      }
    });
  }

  if (recycleBtn) {
    recycleBtn.addEventListener('click', () => {
      window.presetCond = 'Damaged';
      location.hash = '#give';
    });
  }

  renderPartners();
}

// 7. Contact / Help & FAQ Page
function contact() {
  return `
    <section class="page">
      <div class="page-header">
        <span class="page-badge">ASSISTANCE & COMMON QUESTIONS</span>
        <h2>Contact & Help Center</h2>
        <p class="lead">
          Have questions about our circular fashion model, scheduling a doorstep pickup, or placing a bid? 
          We are here to assist. Check our frequently asked questions or drop us a message below.
        </p>
      </div>

      <div class="split">
        <!-- Contact Form -->
        <div class="panel white" style="padding:2rem;">
          <h3 style="margin-bottom:0.5rem;">Send Us a Message</h3>
          <p style="font-size:0.92rem; color:var(--ink-muted); margin-bottom:1.5rem;">
            Whether you want to partner for textile recycling or need help with a listing, reach out to the Second Stitch team.
          </p>

          <form id="contact-form">
            <div class="two-col">
              <label>
                Your Name
                <input type="text" name="name" required placeholder="e.g. Swasti Gupta">
              </label>
              <label>
                Email Address
                <input type="email" name="email" required placeholder="name@example.com">
              </label>
            </div>

            <label>
              Inquiry Type
              <select name="subject" required>
                <option value="Pickup Assistance">Pickup & Collection Inquiry</option>
                <option value="Marketplace Bidding">Marketplace & Bidding Assistance</option>
                <option value="Recycling Partnership">Textile Recycling / Partner Facility</option>
                <option value="Academic Inquiry">College Project & Academic Inquiry</option>
                <option value="Other">General Feedback</option>
              </select>
            </label>

            <label>
              Message
              <textarea name="message" required placeholder="How can we assist you with circular fashion today?"></textarea>
            </label>

            <button class="btn primary" type="submit" style="width:100%; margin-top:0.5rem;">
              <span>Send Message</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
            </button>
            <div id="contact-msg" class="msg" role="status"></div>
          </form>
        </div>

        <!-- Contact Info & Academic Context -->
        <div>
          <div class="panel" style="margin-bottom:1.5rem;">
            <h3>Project Secretariat</h3>
            <p style="font-size:0.94rem; color:var(--ink-muted);">
              Second Stitch is developed as a student engineering and design project at <strong>JECRC University, Jaipur</strong>.
            </p>

            <div style="display:flex; flex-direction:column; gap:0.85rem; font-size:0.92rem; margin-top:1.25rem;">
              <div style="display:flex; gap:0.6rem; align-items:center;">
                <span>📍</span>
                <span>JECRC University Campus, Vidhani, Jaipur, Rajasthan 303905</span>
              </div>
              <div style="display:flex; gap:0.6rem; align-items:center;">
                <span>✉️</span>
                <span>contact@secondstitch.college (Academic Demo)</span>
              </div>
              <div style="display:flex; gap:0.6rem; align-items:center;">
                <span>🕒</span>
                <span>Mon – Fri, 9:00 AM – 5:00 PM IST</span>
              </div>
            </div>
          </div>

          <div class="panel beige">
            <h4>College Prototype Notice</h4>
            <p style="font-size:0.88rem; color:var(--ink-muted); margin:0;">
              This contact form records your feedback locally in your active session. 
              No real-world emails or spam will be transmitted.
            </p>
          </div>
        </div>
      </div>

      <!-- FAQ Accordion -->
      <div style="margin-top:3.5rem;">
        <span class="page-badge">FREQUENTLY ASKED QUESTIONS</span>
        <h3>Everything You Need to Know</h3>
        
        <div class="faq-list" id="faq-list">
          ${FAQS.map((f, i) => `
            <div class="faq-item ${i === 0 ? 'open' : ''}">
              <button class="faq-question" type="button" aria-expanded="${i === 0}">
                <span>${esc(f.q)}</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div class="faq-answer">
                ${esc(f.a)}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function bindContact() {
  const f = $('#contact-form');
  const msg = $('#contact-msg');
  const faqList = $('#faq-list');

  if (f) {
    f.addEventListener('submit', e => {
      e.preventDefault();
      const name = f.name.value;
      f.reset();
      msg.className = 'msg success';
      msg.textContent = `✓ Thank you, ${name}! Your simulated message has been recorded.`;
    });
  }

  if (faqList) {
    faqList.addEventListener('click', e => {
      const qBtn = e.target.closest('.faq-question');
      if (qBtn) {
        const item = qBtn.closest('.faq-item');
        const isOpen = item.classList.contains('open');
        item.classList.toggle('open', !isOpen);
        qBtn.setAttribute('aria-expanded', !isOpen);
      }
    });
  }
}

// 8. User Dashboard
function dash() {
  const mine = S.items.filter(i => i.bids && i.bids.some(b => b.who === 'You'));
  const winning = mine.filter(i => i.bids && i.bids[i.bids.length - 1].who === 'You').length;
  const outbid = mine.length - winning;
  const totalKgDiverted = (S.gifts.length * 2.8).toFixed(1);

  return `
    <section class="page">
      <div class="page-header">
        <span class="page-badge">USER PORTAL & CIRCULAR TRACKING</span>
        <h2>Your Activity Dashboard</h2>
        <p class="lead">
          Monitor your active marketplace bids, check status updates on requested pickups, 
          and review your cumulative textile footprint reduction.
        </p>
      </div>

      <!-- Stats Bar -->
      <div class="stats-cards">
        <div class="stat-tile">
          <b>${S.gifts.length}</b>
          <span>Pickups Requested</span>
        </div>
        <div class="stat-tile">
          <b>${mine.length}</b>
          <span>Items Bid On</span>
        </div>
        <div class="stat-tile">
          <b style="color:var(--success);">${winning}</b>
          <span>Auctions Winning Now</span>
        </div>
        <div class="stat-tile">
          <b>~${totalKgDiverted} kg</b>
          <span>Landfill Fabric Diverted</span>
        </div>
      </div>

      <div class="split">
        <!-- Left: Active Bids -->
        <div class="panel white">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
            <h3>Your Marketplace Bids</h3>
            <span class="meta">${mine.length} active</span>
          </div>

          <ul class="dash-list">
            ${mine.length ? mine.map(i => {
              const top = i.bids[i.bids.length - 1].who === 'You';
              const myHighest = Math.max(...i.bids.filter(b => b.who === 'You').map(b => b.amt));
              return `
                <li>
                  <div>
                    <a href="#item/${i.id}" style="font-weight:600; color:var(--deep); text-decoration:underline;">
                      ${esc(i.name)}
                    </a>
                    <div class="dash-meta">
                      Your Bid: <strong>${inr(myHighest)}</strong> · Current Highest: <strong>${inr(cur(i))}</strong>
                    </div>
                    <div class="dash-meta">
                      ${left(i)}
                    </div>
                  </div>
                  <div>
                    <span class="tag ${top ? 'success' : 'warn'}">
                      ${top ? '👑 Winning' : '⚠️ Outbid'}
                    </span>
                  </div>
                </li>
              `;
            }).join('') : `
              <li style="padding:2rem 0; text-align:center; display:block; color:var(--ink-muted);">
                You haven't placed any bids yet.<br>
                <a class="btn primary small" href="#market" style="margin-top:0.8rem;">Browse Marketplace</a>
              </li>
            `}
          </ul>
        </div>

        <!-- Right: Pickups & Donations -->
        <div class="panel white">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
            <h3>Your Pickups & Donations</h3>
            <span class="meta">${S.gifts.length} records</span>
          </div>

          <ul class="dash-list">
            ${S.gifts.length ? S.gifts.map(g => `
              <li>
                <div>
                  <div style="font-weight:600; color:var(--deep);">${esc(g.type)}</div>
                  <div class="dash-meta">
                    Condition: ${esc(g.cond)} · Scheduled: ${esc(g.date)}
                  </div>
                  ${g.id ? `<div class="dash-meta" style="font-family:monospace; font-size:0.75rem;">ID: ${esc(g.id)}</div>` : ''}
                </div>
                <div>
                  <span class="tag ${g.status.includes('Recycled') || g.status.includes('Loomback') ? 'out' : ''}">
                    ${esc(g.status)}
                  </span>
                </div>
              </li>
            `).join('') : `
              <li style="padding:2rem 0; text-align:center; display:block; color:var(--ink-muted);">
                No pickups scheduled yet.<br>
                <a class="btn primary small" href="#give" style="margin-top:0.8rem;">Give Clothes</a>
              </li>
            `}
          </ul>

          <div style="margin-top:1.5rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.8rem;">
            <a class="btn primary small" href="#give">+ Request New Pickup</a>
            <button class="btn outline small" id="reset-demo-btn" title="Restore default sample data for presentation">
              ↺ Reset Demo Data
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function bindDash() {
  const resetBtn = $('#reset-demo-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('Reset Second Stitch back to initial presentation demo data?')) {
        S = getSeedData();
        save();
        route();
      }
    });
  }
}

/* ==========================================================================
   ROUTER & NAVIGATION
   ========================================================================== */

const views = {
  home,
  about,
  give,
  market,
  item,
  recycle,
  contact,
  dash
};

function updateNavBadges() {
  const mine = S.items.filter(i => i.bids && i.bids.some(b => b.who === 'You'));
  const dashBadge = $('#nav-dash-badge');
  if (dashBadge) {
    dashBadge.textContent = mine.length + S.gifts.length;
  }
}

function route() {
  const hash = location.hash.slice(1) || 'home';
  const [name, arg] = hash.split('/');
  const targetView = views[name] || home;

  // Render view
  const app = $('#app');
  if (app) {
    app.innerHTML = targetView(arg);
  }

  // Update navigation link highlights
  const mainNavLinks = $$('nav.main-nav a');
  const activeSection = name === 'item' ? 'market' : name;
  mainNavLinks.forEach(a => {
    const href = a.getAttribute('href');
    a.classList.toggle('on', href === `#${activeSection}`);
  });

  // Close mobile drawer if open
  const mainNav = $('nav.main-nav');
  if (mainNav && mainNav.classList.contains('active')) {
    mainNav.classList.remove('active');
  }

  // Bind view-specific interactions
  if (name === 'give') bindGive();
  if (name === 'market') bindMarket();
  if (name === 'item') bindItem(arg);
  if (name === 'recycle') bindRecycle();
  if (name === 'contact') bindContact();
  if (name === 'dash') bindDash();

  updateNavBadges();
  window.scrollTo(0, 0);
}

// Global initialization
const initApp = () => {
  // Mobile hamburger toggle
  const mobileToggle = $('#mobile-toggle');
  const mainNav = $('nav.main-nav');
  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
    });
  }

  // Hash router events
  window.addEventListener('hashchange', route);
  route();
};

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
