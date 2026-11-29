// ZAHH Ozonized Mineral Water - Interactive Logic & Visual Effects

document.addEventListener('DOMContentLoaded', () => {
  initBubblesCanvas();
  initNavbarScroll();
  initHeroParallax();
  initStudioTabs();
  initFacilityTabs();
  initBatchVerifier();
  initMineralBars();
  initHydrationCalculator();
  initProductFilters();
  initCartDrawer();
  initCinemaTheatre();
  initPackStudio();
  initDeliveryForm();
});

/* ==========================================================================
   1. BUBBLES & CAUSTICS CANVAS ANIMATION
   ========================================================================== */
function initBubblesCanvas() {
  const canvas = document.getElementById('bubblesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const bubbles = [];
  const bubbleCount = 50;

  class Bubble {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + 20 + Math.random() * 50;
      this.radius = Math.random() * 5 + 2;
      this.speedY = Math.random() * 0.8 + 0.3;
      this.speedX = Math.sin(Math.random() * Math.PI) * 0.3;
      this.opacity = Math.random() * 0.4 + 0.15;
      this.wobble = Math.random() * Math.PI * 2;
      this.wobbleSpeed = Math.random() * 0.02 + 0.01;
    }

    update() {
      this.y -= this.speedY;
      this.wobble += this.wobbleSpeed;
      this.x += Math.sin(this.wobble) * 0.5 + this.speedX;

      if (this.y < -30) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(56, 189, 248, ${this.opacity})`;
      ctx.fill();

      // Highlight shimmer
      ctx.beginPath();
      ctx.arc(this.x - this.radius * 0.3, this.y - this.radius * 0.3, this.radius * 0.35, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 1.5})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < bubbleCount; i++) {
    bubbles.push(new Bubble());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let b of bubbles) {
      b.update();
      b.draw();
    }
    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   2. NAVBAR ON SCROLL
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.querySelector('.nav-links');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      navLinks.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        navLinks.style.position = 'absolute';
        navLinks.style.top = '80px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'rgba(3, 7, 18, 0.96)';
        navLinks.style.flexDirection = 'column';
        navLinks.style.padding = '24px';
        navLinks.style.borderBottom = '1px solid rgba(56, 189, 248, 0.2)';
      }
    });
  }
}

/* ==========================================================================
   3. HERO BOTTLE 3D MOUSE PARALLAX
   ========================================================================== */
function initHeroParallax() {
  const heroVisual = document.getElementById('heroVisual');
  const heroBottle = document.getElementById('heroBottle');
  if (!heroVisual || !heroBottle) return;

  heroVisual.addEventListener('mousemove', (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotX = -(y / rect.height) * 20;
    const rotY = (x / rect.width) * 20;

    heroBottle.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.03, 1.03, 1.03)`;
  });

  heroVisual.addEventListener('mouseleave', () => {
    heroBottle.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
}

/* ==========================================================================
   4. INTERACTIVE 360° & MEDIA STUDIO
   ========================================================================== */
function initStudioTabs() {
  const tabBtns = document.querySelectorAll('.studio-tab-btn');
  const mediaViews = document.querySelectorAll('.studio-media-view');
  const studioStatus = document.getElementById('studioStatus');

  const statusMap = {
    'turntable': '360° Dynamic Turntable Studio (16:9 4K Cinema)',
    'pushin': 'Cinematic Macro Push-In (Luxury Bottle Silhouette)',
    'condensation': 'Sub-Zero Chilled Condensation (Micro-Droplet Capture)',
    'model3d': 'Interactive 3D Three.js Studio (Real 1500ml Geometry & Label)'
  };

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      mediaViews.forEach(v => {
        v.classList.remove('active');
        if (v.tagName === 'VIDEO') {
          v.pause();
        }
      });

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      const targetEl = document.getElementById(targetId);

      if (targetEl) {
        targetEl.classList.add('active');
        if (targetEl.tagName === 'VIDEO') {
          targetEl.currentTime = 0;
          targetEl.play().catch(() => {});
        }
      }

      const viewKey = btn.getAttribute('data-view');
      if (studioStatus && statusMap[viewKey]) {
        studioStatus.textContent = statusMap[viewKey];
      }
    });
  });
}

/* ==========================================================================
   5. FACILITY VIRTUAL TOUR TABS
   ========================================================================== */
const facilityData = {
  exterior: {
    title: 'Ozonized Plant Architecture',
    subtitle: 'Zero-Footprint Mountain Bottling Sanctuary',
    desc: 'Nestled at the base of the glacial peak at 2,400m altitude. The entire facility operates on 100% closed-loop renewable hydroelectric power, completely sequestered from urban contamination.',
    img: '/images/42_plant_exterior.webp',
    specs: [
      { label: 'Altitude', val: '2,400 m' },
      { label: 'Energy Grid', val: '100% Hydro' },
      { label: 'Footprint', val: 'Net Zero' },
      { label: 'Spring Buffer', val: '5,000 Ha' }
    ]
  },
  ro_room: {
    title: 'Stainless Ozonization & RO Core',
    subtitle: 'Medical-Grade 316L Pharmaceutical Steel',
    desc: 'The heart of our processing: pharmaceutical-grade ozone generators infuse micro-bubbles of nascent O3 into the water stream, sterilizing every organism with zero halogenated chemical compounds.',
    img: '/images/35_factory_ro_room.webp',
    specs: [
      { label: 'Chamber Steel', val: '316L Surgical' },
      { label: 'Ozone Dissolution', val: '0.4 ppm' },
      { label: 'Chemical Residual', val: '0.00%' },
      { label: 'Microbial Kill', val: '99.9999%' }
    ]
  },
  bottling_line: {
    title: 'Sterile High-Speed Cleanroom Line',
    subtitle: 'ISO Class 5 Positive-Pressure Enclosure',
    desc: 'European flint glass bottles are transferred via air-conveyors bathed in medical laminar air flows. Automated robotic arms ensure zero human contact during the entire bottling lifecycle.',
    img: '/images/33_factory_line_wide.webp',
    specs: [
      { label: 'Air Cleanliness', val: 'ISO Class 5' },
      { label: 'Line Speed', val: '18,000 BPH' },
      { label: 'HEPA Filtration', val: '0.01 µm' },
      { label: 'Human Contact', val: 'Zero' }
    ]
  },
  filling_closeup: {
    title: 'Precision Robotic Filling & Capping',
    subtitle: 'Micro-Volumetric Acoustic Dosing',
    desc: 'Ultra-pure cold water is metered down to the microliter under negative-pressure vacuum fill nozzles, followed by instant hermetic crown capping with an ozone-shielded headspace barrier.',
    img: '/images/34_factory_filling_closeup.webp',
    specs: [
      { label: 'Fill Temp', val: '4.0 °C' },
      { label: 'Cap Seal', val: 'Borosilicate' },
      { label: 'Headspace', val: 'Pure O2' },
      { label: 'Cycle Time', val: '120 ms' }
    ]
  },
  quality_lab: {
    title: 'Analytical Quality Spectroscopy Lab',
    subtitle: 'Continuous Atomic Emission Telemetry',
    desc: 'Every 15-minute batch aliquot is tested by ICP-MS mass spectrometers. We inspect 78 elemental parameters, microplastic fluorescence, and isotopic oxygen ratios before release.',
    img: '/images/36_quality_lab.webp',
    specs: [
      { label: 'Spectroscopy', val: 'ICP-MS' },
      { label: 'Test Parameters', val: '78 Metrics' },
      { label: 'Microplastics', val: 'ND (<0.01)' },
      { label: 'Release Gate', val: '100% Pass' }
    ]
  },
  distribution: {
    title: 'Refrigerated Cold-Chain Fleet',
    subtitle: 'Zero-Emission Temperature-Regulated Logistics',
    desc: 'From our bottling warehouse to premier hotels and private homes, ZAHH is shipped in temperature-controlled electric haulers at a constant 8°C to prevent thermal stress on the water structure.',
    img: '/images/38_warehouse_truck.webp',
    specs: [
      { label: 'Transit Temp', val: '6 - 8 °C' },
      { label: 'Fleet Type', val: '100% Electric' },
      { label: 'Protection', val: 'UV Shielded' },
      { label: 'Cold Chain', val: 'Continuous' }
    ]
  }
};

function initFacilityTabs() {
  const navBtns = document.querySelectorAll('.facility-nav-btn');
  const facilityImg = document.getElementById('facilityImg');
  const facilityTitle = document.getElementById('facilityTitle');
  const facilitySubtitle = document.getElementById('facilitySubtitle');
  const facilityDesc = document.getElementById('facilityDesc');
  const facilitySpecs = document.getElementById('facilitySpecs');

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const stageKey = btn.getAttribute('data-stage');
      const data = facilityData[stageKey];
      if (!data) return;

      if (facilityImg) {
        facilityImg.style.opacity = '0.3';
        setTimeout(() => {
          facilityImg.src = data.img;
          facilityImg.style.opacity = '1';
        }, 180);
      }

      if (facilityTitle) facilityTitle.textContent = data.title;
      if (facilitySubtitle) facilitySubtitle.textContent = data.subtitle;
      if (facilityDesc) facilityDesc.textContent = data.desc;

      if (facilitySpecs) {
        facilitySpecs.innerHTML = data.specs.map(s => `
          <div>
            <div class="spec-item-val">${s.val}</div>
            <div class="spec-item-lbl">${s.label}</div>
          </div>
        `).join('');
      }
    });
  });
}

/* ==========================================================================
   6. BATCH QUALITY VERIFIER
   ========================================================================== */
function initBatchVerifier() {
  const verifyBtn = document.getElementById('verifyBatchBtn');
  const batchInput = document.getElementById('batchInput');
  const batchTimestamp = document.getElementById('batchTimestamp');
  const batchCodeDisplay = document.getElementById('batchCodeDisplay');

  if (!verifyBtn || !batchInput) return;

  verifyBtn.addEventListener('click', () => {
    const code = batchInput.value.trim().toUpperCase() || 'ZH-2026-ALP-09';
    if (batchCodeDisplay) batchCodeDisplay.textContent = `Batch #${code}`;
    if (batchTimestamp) {
      const now = new Date();
      batchTimestamp.textContent = `Certified Released: ${now.toLocaleDateString()} ${now.toLocaleTimeString()}`;
    }
    showToast(`Laboratory Telemetry Verified for ${code}: 100% Purity Passed`);
  });
}

/* ==========================================================================
   7. MINERAL COMPOSITION ANIMATION
   ========================================================================== */
function initMineralBars() {
  const bars = document.querySelectorAll('.mineral-bar-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        bars.forEach(bar => {
          const width = bar.getAttribute('data-width');
          bar.style.width = width;
        });
      }
    });
  }, { threshold: 0.2 });

  const section = document.getElementById('mineralSection');
  if (section) observer.observe(section);
}

/* ==========================================================================
   8. INTERACTIVE HYDRATION CALCULATOR
   ========================================================================== */
function initHydrationCalculator() {
  const weightSlider = document.getElementById('calcWeight');
  const weightVal = document.getElementById('weightVal');
  const workoutSlider = document.getElementById('calcWorkout');
  const workoutVal = document.getElementById('workoutVal');
  const climateSelect = document.getElementById('calcClimate');

  const resultLiters = document.getElementById('resultLiters');
  const resultBottles = document.getElementById('resultBottles');
  const resultElectrolytes = document.getElementById('resultElectrolytes');

  function calculateHydration() {
    if (!weightSlider || !workoutSlider || !climateSelect) return;
    const weight = parseFloat(weightSlider.value);
    const workout = parseFloat(workoutSlider.value);
    const climateFactor = parseFloat(climateSelect.value);

    weightVal.textContent = `${weight} kg (${Math.round(weight * 2.2)} lbs)`;
    workoutVal.textContent = `${workout} mins`;

    // Baseline: ~35ml per kg of body weight
    let baseline = weight * 0.035;
    // Add workout: ~12ml per minute of exercise
    let workoutAdd = (workout / 60) * 0.75;
    // Climate adjustment
    let totalLiters = (baseline + workoutAdd) * climateFactor;

    totalLiters = Math.max(1.8, Math.min(6.5, totalLiters));
    const bottles750 = Math.ceil(totalLiters / 0.75);
    const caMgReplenish = Math.round(totalLiters * 60);

    if (resultLiters) resultLiters.textContent = totalLiters.toFixed(1);
    if (resultBottles) resultBottles.textContent = bottles750;
    if (resultElectrolytes) resultElectrolytes.textContent = `+${caMgReplenish}mg Natural Electrolytes`;
  }

  if (weightSlider && workoutSlider && climateSelect) {
    weightSlider.addEventListener('input', calculateHydration);
    workoutSlider.addEventListener('input', calculateHydration);
    climateSelect.addEventListener('change', calculateHydration);
    calculateHydration();
  }
}

/* ==========================================================================
   9. PRODUCT FILTERING
   ========================================================================== */
function initProductFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      productCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          setTimeout(() => { card.style.opacity = '1'; }, 20);
        } else {
          card.style.opacity = '0';
          setTimeout(() => { card.style.display = 'none'; }, 250);
        }
      });
    });
  });
}

/* ==========================================================================
   10. CART DRAWER & ORDER FLOW
   ========================================================================== */
const cart = [
  {
    id: 'pack-500-6',
    title: 'ZAHH 500ml 6-Pack Ozonized Crate',
    price: 18.00,
    qty: 1,
    img: '/images/pack6_500_nobg.webp'
  }
];

function initCartDrawer() {
  const cartTrigger = document.getElementById('cartTrigger');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartCloseBtn = document.getElementById('cartCloseBtn');
  const cartItemsContainer = document.getElementById('cartItemsList');
  const cartTotal = document.getElementById('cartTotal');
  const cartCountBadge = document.getElementById('cartCountBadge');
  const checkoutBtn = document.getElementById('checkoutBtn');

  function openCart() {
    if (cartOverlay && cartDrawer) {
      cartOverlay.classList.add('open');
      cartDrawer.classList.add('open');
    }
    renderCart();
  }

  function closeCart() {
    if (cartOverlay && cartDrawer) {
      cartOverlay.classList.remove('open');
      cartDrawer.classList.remove('open');
    }
  }

  if (cartTrigger) cartTrigger.addEventListener('click', openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  function renderCart() {
    if (!cartItemsContainer || !cartTotal || !cartCountBadge) return;

    cartItemsContainer.innerHTML = '';
    let total = 0;
    let itemCount = 0;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div style="text-align: center; padding: 40px 10px; color: var(--text-secondary);">
          <div style="font-size: 2.5rem; margin-bottom: 12px;">💧</div>
          <p style="font-size: 1.1rem; color: #fff; font-weight: 600;">Your Cart is Empty</p>
          <p style="font-size: 0.85rem; margin-top: 6px;">Experience the pristine mountain ozonized water today.</p>
        </div>
      `;
      cartTotal.textContent = '$0.00';
      cartCountBadge.textContent = '0';
      return;
    }

    cart.forEach(item => {
      total += item.price * item.qty;
      itemCount += item.qty;

      const itemEl = document.createElement('div');
      itemEl.className = 'cart-item';
      itemEl.innerHTML = `
        <img src="${item.img}" alt="${item.title}" class="cart-item-img">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.title}</div>
          <div class="cart-item-price">Price on Request</div>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn" data-action="decrease" data-id="${item.id}">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
        </div>
      `;
      cartItemsContainer.appendChild(itemEl);
    });

    cartTotal.textContent = 'Price on Request';
    cartCountBadge.textContent = itemCount;

    // Attach qty button listeners
    cartItemsContainer.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const action = btn.getAttribute('data-action');
        const item = cart.find(i => i.id === id);

        if (item) {
          if (action === 'increase') {
            item.qty += 1;
          } else if (action === 'decrease') {
            item.qty -= 1;
            if (item.qty <= 0) {
              const idx = cart.indexOf(item);
              cart.splice(idx, 1);
            }
          }
          renderCart();
        }
      });
    });
  }

  // Hook Add-To-Cart Buttons
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const title = btn.getAttribute('data-title');
      const price = parseFloat(btn.getAttribute('data-price'));
      const img = btn.getAttribute('data-img');

      const existing = cart.find(i => i.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id, title, price, qty: 1, img });
      }

      showToast(`Added "${title}" to your reserve`);
      openCart();
    });
  });

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        alert('Your reserve is currently empty.');
        return;
      }
      alert('Thank you for choosing ZAHH Mineral Water. Proceeding to Secure Concierge Checkout...');
    });
  }

  renderCart();
}

/* ==========================================================================
   11. TOAST NOTIFICATION
   ========================================================================== */
function showToast(message) {
  let toast = document.getElementById('luxuryToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'luxuryToast';
    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%) translateY(100px)';
    toast.style.background = 'rgba(6, 18, 44, 0.95)';
    toast.style.border = '1px solid #00d2ff';
    toast.style.color = '#fff';
    toast.style.padding = '14px 28px';
    toast.style.borderRadius = '9999px';
    toast.style.fontFamily = 'Outfit, sans-serif';
    toast.style.fontSize = '0.9rem';
    toast.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.7), 0 0 20px rgba(0, 210, 255, 0.4)';
    toast.style.zIndex = '9999';
    toast.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(40px)';
  }, 3200);
}

/* ==========================================================================
   12. CINEMATIC VIDEO & MOTION THEATRE
   ========================================================================== */
const videoTracks = {
  turntable: {
    title: '360° Studio Turntable Rotation',
    badge: '16:9 4K Cinema • Turntable Loop',
    src: '/images/vid_21_turntable_16x9.mp4',
    vertical: false,
    duration: '0:12',
    desc: 'High-contrast studio illumination capturing light refraction across the fluted flint glass contours.'
  },
  pushin: {
    title: 'Dynamic Push-In & Refraction Reveal',
    badge: '16:9 Macro Push-In • Fluid Optics',
    src: '/images/vid_22_hero_pushin_16x9.mp4',
    vertical: false,
    duration: '0:08',
    desc: 'Precision dolly movement revealing the pristine meniscus and subterranean crystal clarity.'
  },
  condensation: {
    title: 'Micro-Condensation & Sub-Zero Chill',
    badge: '9:16 Vertical Macro • 120 FPS Slow-Mo',
    src: '/images/vid_23_macro_condensation_9x16.mp4',
    vertical: true,
    duration: '0:15',
    desc: 'High-speed capture of crisp condensation droplets descending at the optimal 4.0°C serving temperature.'
  }
};

function initCinemaTheatre() {
  const videoEl = document.getElementById('cinemaMainVideo');
  const playlistItems = document.querySelectorAll('.playlist-item-card');
  const activeTitle = document.getElementById('cinemaActiveTitle');
  const activeBadge = document.getElementById('cinemaActiveBadge');
  const playBtn = document.getElementById('cinemaPlayBtn');
  const muteBtn = document.getElementById('cinemaMuteBtn');
  const fsBtn = document.getElementById('cinemaFullscreenBtn');
  const playerWrapper = document.getElementById('cinemaPlayerWrapper');

  if (!videoEl || !playlistItems.length) return;

  function switchTrack(key) {
    const track = videoTracks[key];
    if (!track) return;

    playlistItems.forEach(item => {
      item.classList.toggle('active', item.getAttribute('data-track') === key);
    });

    if (playerWrapper) {
      if (track.vertical) {
        playerWrapper.classList.add('vertical-mode');
      } else {
        playerWrapper.classList.remove('vertical-mode');
      }
    }

    if (activeTitle) activeTitle.textContent = track.title;
    if (activeBadge) activeBadge.textContent = track.badge;

    videoEl.style.opacity = '0.3';
    setTimeout(() => {
      videoEl.src = track.src;
      videoEl.currentTime = 0;
      videoEl.play().catch(() => {});
      videoEl.style.opacity = '1';
    }, 180);
  }

  playlistItems.forEach(item => {
    item.addEventListener('click', () => {
      const key = item.getAttribute('data-track');
      switchTrack(key);
    });
  });

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (videoEl.paused) {
        videoEl.play();
        playBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';
      } else {
        videoEl.pause();
        playBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>';
      }
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      videoEl.muted = !videoEl.muted;
      if (videoEl.muted) {
        muteBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';
      } else {
        muteBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>';
      }
    });
  }

  if (fsBtn) {
    fsBtn.addEventListener('click', () => {
      if (videoEl.requestFullscreen) {
        videoEl.requestFullscreen();
      } else if (videoEl.webkitRequestFullscreen) {
        videoEl.webkitRequestFullscreen();
      }
    });
  }
}

/* ==========================================================================
   13. INTERACTIVE MULTIPACK & CASE STUDIO (500ml & 1500ml: 1, 6, 8, 10 PACKS)
   ========================================================================== */
const packCatalog = {
  '500': {
    '1': {
      title: 'ZAHH 500ml Active Ozonized Bottle',
      badge: 'Single Pocket Edition',
      desc: 'Ergonomically contoured lightweight flint glass designed for active transit, trail running, and luxury gym bags.',
      img: '/images/bottle_500_floating_nobg.webp',
      price: 3.25,
      unitPrice: '$3.25 / bottle',
      liters: '0.5 L Total Volume',
      weight: '0.78 kg',
      dims: '66 x 224 mm',
      pallet: '1,440 btls / pallet'
    },
    '6': {
      title: 'ZAHH 500ml 6-Pack Ozonized Crate',
      badge: 'Active Commuter Pack',
      desc: 'Compact 6-pack cluster wrap with reinforced organic fiber carry handle. Perfect weekly hydration reserve for urban mobility.',
      img: '/images/pack6_500_nobg.webp',
      price: 18.00,
      unitPrice: '$3.00 / bottle',
      liters: '3.0 L Total Volume',
      weight: '4.7 kg Case Mass',
      dims: '20 x 14 x 23 cm',
      pallet: '180 Crates / pallet'
    },
    '8': {
      title: 'ZAHH 500ml 8-Pack Executive Case',
      badge: 'Executive Boardroom Edition',
      desc: 'Eight individual 500ml vessels in dual-column rigid packaging, designed for private aviation, yachts, and executive conference suites.',
      img: '/images/pack8_500_nobg.webp',
      price: 23.00,
      unitPrice: '$2.88 / bottle',
      liters: '4.0 L Total Volume',
      weight: '6.2 kg Case Mass',
      dims: '27 x 14 x 23 cm',
      pallet: '135 Cases / pallet'
    },
    '10': {
      title: 'ZAHH 500ml 10-Pack Club Reserve',
      badge: 'Best Value • Save 15%',
      desc: 'Full ten-bottle case offering the highest value per milliliter. Ideal for wellness sanctuaries, boutique fitness studios, and luxury residences.',
      img: '/images/pack10_500_nobg.webp',
      price: 27.50,
      unitPrice: '$2.75 / bottle',
      liters: '5.0 L Total Volume',
      weight: '7.8 kg Case Mass',
      dims: '34 x 14 x 23 cm',
      pallet: '110 Cases / pallet'
    }
  },
  '1500': {
    '1': {
      title: 'ZAHH 1500ml Grand Magnum Bottle',
      badge: 'Grand Banquet Single',
      desc: 'The commanding flagship table presence. Generous 1.5-liter magnum silhouette engineered to anchor Michelin dining service.',
      img: '/images/bottle_1500_floating_nobg.webp',
      price: 6.50,
      unitPrice: '$6.50 / bottle',
      liters: '1.5 L Total Volume',
      weight: '2.31 kg Single Mass',
      dims: '98 x 342 mm',
      pallet: '640 btls / pallet'
    },
    '6': {
      title: 'ZAHH 1500ml 6-Pack Magnum Crate',
      badge: 'Sommelier Choice • Case of 6',
      desc: 'Classic six-magnum European cellar crate. Precision cardboard dividers protect heavy flint bases during transit.',
      img: '/images/pack6_1500_nobg.webp',
      price: 36.00,
      unitPrice: '$6.00 / bottle',
      liters: '9.0 L Total Volume',
      weight: '13.9 kg Case Mass',
      dims: '30 x 20 x 35 cm',
      pallet: '72 Crates / pallet'
    },
    '8': {
      title: 'ZAHH 1500ml 8-Pack Reserve Case',
      badge: 'Hospitality Master Case',
      desc: 'Eight 1.5L magnums packaged for high-turnover luxury hospitality, fine banqueting, and estate cellars.',
      img: '/images/pack8_1500_nobg.webp',
      price: 46.00,
      unitPrice: '$5.75 / bottle',
      liters: '12.0 L Total Volume',
      weight: '18.5 kg Case Mass',
      dims: '40 x 20 x 35 cm',
      pallet: '54 Cases / pallet'
    },
    '10': {
      title: 'ZAHH 1500ml 10-Pack Estate Cellar Allocation',
      badge: 'Estate Reserve • Save 15%',
      desc: 'The ultimate 15-liter private cellar allocation. Ten grand magnums delivered with climate-controlled white-glove courier.',
      img: '/images/pack10_1500_nobg.webp',
      price: 55.00,
      unitPrice: '$5.50 / bottle',
      liters: '15.0 L Total Volume',
      weight: '23.1 kg Case Mass',
      dims: '50 x 20 x 35 cm',
      pallet: '42 Cases / pallet'
    }
  }
};

let currentSize = '500';
let currentPack = '6';

function initPackStudio() {
  const sizeBtns = document.querySelectorAll('.bottle-size-btn');
  const countBtns = document.querySelectorAll('.pack-count-btn');
  const packImg = document.getElementById('packVisualImg');
  const packBadge = document.getElementById('packBadgePill');
  const packTitle = document.getElementById('packTitleDisplay');
  const packDesc = document.getElementById('packDescDisplay');
  const packPrice = document.getElementById('packPriceDisplay');
  const packUnitPrice = document.getElementById('packUnitPriceDisplay');
  const packLiters = document.getElementById('packLitersDisplay');
  const packWeight = document.getElementById('packWeightDisplay');
  const packDims = document.getElementById('packDimsDisplay');
  const packPallet = document.getElementById('packPalletDisplay');
  const packOrderBtn = document.getElementById('packOrderBtn');

  if (!packImg && !sizeBtns.length) return;

  function updateDisplay() {
    const data = packCatalog[currentSize]?.[currentPack];
    if (!data) return;

    if (packImg) {
      packImg.style.opacity = '0';
      packImg.style.transform = 'scale(0.96)';
      setTimeout(() => {
        packImg.src = data.img;
        packImg.alt = data.title;
        packImg.style.opacity = '1';
        packImg.style.transform = 'scale(1)';
      }, 150);
    }

    if (packBadge) packBadge.textContent = data.badge;
    if (packTitle) packTitle.textContent = data.title;
    if (packDesc) packDesc.textContent = data.desc;
    if (packPrice) packPrice.textContent = 'Price on Request';
    if (packUnitPrice) packUnitPrice.textContent = '(Request for Quote)';
    if (packLiters) packLiters.textContent = data.liters;
    if (packWeight) packWeight.textContent = data.weight;
    if (packDims) packDims.textContent = data.dims;
    if (packPallet) packPallet.textContent = data.pallet;

    if (packOrderBtn) {
      packOrderBtn.setAttribute('data-id', `pack-${currentSize}-${currentPack}`);
      packOrderBtn.setAttribute('data-title', data.title);
      packOrderBtn.setAttribute('data-price', data.price.toFixed(2));
      packOrderBtn.setAttribute('data-img', data.img);
    }
  }

  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentSize = btn.getAttribute('data-size') || '500';
      updateDisplay();
    });
  });

  countBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      countBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentPack = btn.getAttribute('data-pack') || '6';
      updateDisplay();
    });
  });

  if (packOrderBtn) {
    packOrderBtn.addEventListener('click', () => {
      const id = packOrderBtn.getAttribute('data-id');
      const title = packOrderBtn.getAttribute('data-title');
      const price = parseFloat(packOrderBtn.getAttribute('data-price'));
      const img = packOrderBtn.getAttribute('data-img');

      const existing = cart.find(i => i.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id, title, price, qty: 1, img });
      }

      showToast(`Added "${title}" to your reserve`);
      const cartDrawer = document.getElementById('cartDrawer');
      const cartOverlay = document.getElementById('cartOverlay');
      if (cartDrawer && cartOverlay) {
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('open');
        initCartDrawer();
      }
    });
  }

  updateDisplay();
}

