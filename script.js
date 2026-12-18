
    const ZONES_DATA = {
      focus: {
        tag: '01 · FOCUS ZONE',
        title: 'Individual Study & Work Booths',
        desc: 'Acoustic wooden partitions, warm task lighting, and generous desk depth engineered for solo deep-work blocks, coding sessions, and exam prep.',
        noiseLabel: 'Quiet Etiquette',
        noisePercent: 20,
        capacity: '18 Individual Booths',
        outlets: '2 AC + 2 USB-C per desk',
        rate: '₱99 / 2-Hr Pass · ₱50 / Extra Hr · ₱280 Day Pass',
        image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85'
      },
      room: {
        tag: '02 · RESERVATION ROOM',
        title: 'Private Group & Meeting Room',
        desc: 'Glass-enclosed collaboration suite equipped with a 50-inch presentation screen, whiteboard wall, and dedicated router for thesis defenses or team sprints.',
        noiseLabel: 'Collaborative / Private',
        noisePercent: 60,
        capacity: '4–8 Guests',
        outlets: '8 Table Power Outlets',
        rate: '₱380/hr (₱150/hr Consumable Credit Included)',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85'
      },
      lounge: {
        tag: '03 · CHILL LOUNGE',
        title: 'Soft Beige Lounge & Bean Bags',
        desc: 'Unwind between classes or read casually with cushioned armchairs, oak coffee tables, and oversized bean bags bathed in warm afternoon light.',
        noiseLabel: 'Relaxed Conversations',
        noisePercent: 45,
        capacity: '14 Seats + Bean Bags',
        outlets: 'Shared Wall Stations',
        rate: 'Free with Any Café Order',
        image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85'
      }
    };

    const MENU_ITEMS = [
      { id: 1, title: 'Spanish Oat Latte', cat: 'coffee', price: 135, desc: 'Double espresso, creamy oat milk, and a warm muscovado touch.' },
      { id: 2, title: 'Sea Salt Cold Brew', cat: 'coffee', price: 140, desc: '18-hour steeped cold brew topped with lightly salted sweet cream.' },
      { id: 3, title: 'Uji Matcha Cream Latte', cat: 'non-coffee', price: 145, desc: 'Ceremonial Uji matcha whisked to order with velvety vanilla foam.' },
      { id: 4, title: 'Roasted Hojicha Milk', cat: 'non-coffee', price: 135, desc: 'Toasty, low-caffeine Japanese green tea steamed with whole milk.' },
      { id: 5, title: 'Cultured Butter Croissant', cat: 'pastries', price: 95, desc: 'Flaky morning bake with crisp golden honeycomb layers.' },
      { id: 6, title: 'Cinnamon Brioche Roll', cat: 'pastries', price: 110, desc: 'Soft swirled brioche glazed with light vanilla bean icing.' },
      { id: 7, title: 'Focus Zone (2-Hr Pass)', cat: 'spaces', price: 99, desc: 'Two-hour access to the Focus Zone with individual workspace amenities.' },
      { id: 8, title: 'Focus Zone Day Pass', cat: 'spaces', price: 280, desc: 'Full-day access to the Focus Zone for uninterrupted study and independent work.' },
      { id: 9, title: 'Hourly Extension', cat: 'spaces', price: 50, desc: 'One additional hour of access to the Focus Zone.' }
    ];

    document.addEventListener('DOMContentLoaded', () => {
      // Mobile nav toggle
      const mobileMenuBtn = document.getElementById('mobileMenuBtn');
      const mobileNav = document.getElementById('mobileNav');
      mobileMenuBtn?.addEventListener('click', () => mobileNav.classList.toggle('hidden'));
      mobileNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => mobileNav.classList.add('hidden')));

      // Live café status uses the prototype hours shown in the footer (Philippine time).
      const cafeStatus = document.getElementById('cafeStatus');
      const cafeHours = document.getElementById('cafeHours');
      const cafeStatusMobile = document.getElementById('cafeStatusMobile');
      const cafeHoursMobile = document.getElementById('cafeHoursMobile');
      function updateCafeStatus() {
        if (!cafeStatus) return;
        const parts = new Intl.DateTimeFormat('en-PH', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
        const hour = Number(parts.find(p => p.type === 'hour')?.value || 0);
        const minute = Number(parts.find(p => p.type === 'minute')?.value || 0);
        const now = hour * 60 + minute;
        const opens = 7 * 60 + 30;
        const closes = 23 * 60;
        const isOpen = now >= opens && now < closes;
        cafeStatus.textContent = isOpen ? 'Open Now' : 'Closed Now';
        cafeStatus.classList.toggle('status-open', isOpen);
        cafeStatus.classList.toggle('status-closed', !isOpen);
        const hoursMessage = isOpen ? 'Daily · Closes at 11:00 PM' : (now < opens ? 'Daily · Opens at 7:30 AM' : 'Daily · Opens tomorrow at 7:30 AM');
        cafeHours.textContent = hoursMessage;
        if (cafeStatusMobile) {
          cafeStatusMobile.textContent = cafeStatus.textContent;
          cafeStatusMobile.className = cafeStatus.className;
        }
        if (cafeHoursMobile) cafeHoursMobile.textContent = hoursMessage;
      }
      updateCafeStatus();
      window.setInterval(updateCafeStatus, 60000);

      // Subtle reveal motion; disabled automatically for reduced-motion preferences.
      const revealTargets = document.querySelectorAll('main section, footer');
      revealTargets.forEach(el => el.classList.add('reveal-on-scroll'));
      if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const revealObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08 });
        revealTargets.forEach(el => revealObserver.observe(el));
      } else {
        revealTargets.forEach(el => el.classList.add('is-visible'));
      }

      // Zone Switcher
      const zonePanel = document.getElementById('zonePanel');
      const zoneTabs = document.querySelectorAll('.zone-tab');

      function renderZone(key) {
        const z = ZONES_DATA[key] || ZONES_DATA.focus;
        zonePanel.innerHTML = `
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-5">
              <div class="zone-photo-frame overflow-hidden rounded-xl border border-sand bg-oat">
                <img src="${z.image}" alt="${z.title} at HARAYA" loading="lazy" class="zone-photo w-full h-64 sm:h-80 object-cover" />
              </div>
            </div>
            <div class="lg:col-span-7 space-y-4">
              <span class="inline-block text-[11px] font-bold tracking-[0.18em] uppercase text-caramel">${z.tag}</span>
              <h3 class="font-serif text-3xl sm:text-4xl font-semibold text-espresso">${z.title}</h3>
              <p class="text-sm sm:text-base text-muted leading-relaxed">${z.desc}</p>
              <div class="pt-2">
                <div class="flex items-center justify-between text-xs font-semibold text-espresso mb-1.5">
                  <span>Ambient Noise Level</span>
                  <span class="text-caramel">${z.noiseLabel}</span>
                </div>
                <div class="w-full h-2.5 bg-oat rounded-full overflow-hidden">
                  <div class="h-full bg-espresso rounded-full transition-all duration-300" style="width: ${z.noisePercent}%"></div>
                </div>
              </div>
            </div>
            <div class="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-3">
              <div class="p-4 rounded-xl bg-oat/70 border border-sand flex justify-between items-center text-sm">
                <span class="text-muted">Capacity</span>
                <strong class="text-espresso">${z.capacity}</strong>
              </div>
              <div class="p-4 rounded-xl bg-oat/70 border border-sand flex justify-between items-center text-sm">
                <span class="text-muted">Power Outlets</span>
                <strong class="text-espresso">${z.outlets}</strong>
              </div>
              <div class="p-4 rounded-xl bg-espresso text-alabaster flex justify-between items-center text-sm">
                <span class="text-[#C5B6A4]">Rate Summary</span>
                <strong class="text-[#E5CCB0]">${z.rate}</strong>
              </div>
            </div>
          </div>
        `;
      }
      renderZone('focus');

      zoneTabs.forEach(tab => {
        tab.addEventListener('click', () => {
          zoneTabs.forEach(t => {
            t.classList.remove('active', 'bg-espresso', 'text-alabaster', 'border-espresso');
            t.classList.add('bg-white', 'text-muted', 'border-sand');
          });
          tab.classList.add('active', 'bg-espresso', 'text-alabaster', 'border-espresso');
          tab.classList.remove('bg-white', 'text-muted', 'border-sand');
          renderZone(tab.dataset.zone);
        });
      });

      // Menu & Search Rendering
      const menuGrid = document.getElementById('menuGrid');
      const menuEmptyState = document.getElementById('menuEmptyState');
      const menuSearch = document.getElementById('menuSearch');
      const filterPills = document.querySelectorAll('.filter-pill');
      let activeCategory = 'all';

      function renderMenu() {
        const query = (menuSearch?.value || '').trim().toLowerCase();
        const filtered = MENU_ITEMS.filter(item => {
          const matchesCat = activeCategory === 'all' || item.cat === activeCategory;
          const matchesQuery = !query || item.title.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
          return matchesCat && matchesQuery;
        });

        if (!filtered.length) {
          menuGrid.innerHTML = '';
          menuEmptyState.classList.remove('hidden');
          return;
        }
        menuEmptyState.classList.add('hidden');
        menuGrid.innerHTML = filtered.map(item => `
          <article class="flex flex-col justify-between p-5 rounded-2xl border border-sand ${item.cat === 'spaces' ? 'bg-oat/65' : 'bg-white'} hover:shadow-md transition-shadow">
            <div>
              <div class="flex items-center justify-between mb-2">
                <span class="text-[10px] font-bold uppercase tracking-[0.14em] text-caramel">${item.cat}</span>
                <strong class="text-sm font-bold text-espresso">₱${item.price}</strong>
              </div>
              <h3 class="font-serif text-2xl font-semibold text-espresso mb-1.5 leading-snug">${item.title}</h3>
              <p class="text-xs text-muted leading-relaxed mb-5">${item.desc}</p>
            </div>
            <button type="button" data-id="${item.id}" class="add-to-tray w-full py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${item.cat === 'spaces' ? 'bg-espresso text-alabaster hover:bg-caramel' : 'bg-oat text-espresso hover:bg-espresso hover:text-alabaster'}">
              + Add to Tray
            </button>
          </article>
        `).join('');
      }
      renderMenu();

      filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
          filterPills.forEach(p => {
            p.classList.remove('active', 'bg-espresso', 'text-alabaster', 'border-espresso');
            p.classList.add('bg-white', 'text-muted', 'border-sand');
          });
          pill.classList.add('active', 'bg-espresso', 'text-alabaster', 'border-espresso');
          pill.classList.remove('bg-white', 'text-muted', 'border-sand');
          activeCategory = pill.dataset.cat;
          renderMenu();
        });
      });

      menuSearch?.addEventListener('input', renderMenu);

      // Slide-out Tray State
      const trayDrawer = document.getElementById('trayDrawer');
      const trayBackdrop = document.getElementById('trayBackdrop');
      const openTrayBtn = document.getElementById('openTrayBtn');
      const closeTrayBtn = document.getElementById('closeTrayBtn');
      const trayList = document.getElementById('trayList');
      const trayCount = document.getElementById('trayCount');
      const trayTotal = document.getElementById('trayTotal');
      const studentCodeInput = document.getElementById('studentCodeInput');
      const verifyStudentCodeBtn = document.getElementById('verifyStudentCodeBtn');
      const studentCodeStatus = document.getElementById('studentCodeStatus');
      const generateDemoCodeBtn = document.getElementById('generateDemoCodeBtn');
      const demoCodeOutput = document.getElementById('demoCodeOutput');
      const paymentMethod = document.getElementById('paymentMethod');
      const confirmTrayBtn = document.getElementById('confirmTrayBtn');
      const trayFeedback = document.getElementById('trayFeedback');
      let tray = [];
      let issuedDemoCode = '';
      let studentVerified = false;
      let visitOrderNumber = 0;

      function openTray() {
        trayBackdrop.classList.remove('opacity-0', 'pointer-events-none');
        trayDrawer.classList.remove('translate-x-full');
      }
      function closeTray() {
        trayBackdrop.classList.add('opacity-0', 'pointer-events-none');
        trayDrawer.classList.add('translate-x-full');
      }

      function updateTrayUI() {
        trayCount.textContent = String(tray.length);
        if (!tray.length) {
          trayList.innerHTML = `<li class="text-center text-sm text-muted py-12">Your tray is empty. Add a drink, pastry, or study pass from the menu.</li>`;
        } else {
          trayList.innerHTML = tray.map((item, idx) => `
            <li class="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-sand">
              <div>
                <strong class="block text-sm text-espresso">${item.title}</strong>
                <span class="text-xs text-muted">₱${item.price}</span>
              </div>
              <button type="button" data-remove="${idx}" class="w-7 h-7 rounded-full border border-sand hover:bg-oat text-espresso text-sm flex items-center justify-center cursor-pointer" aria-label="Remove item">×</button>
            </li>
          `).join('');
        }
        const rawTotal = tray.reduce((sum, item) => sum + item.price, 0);
        const eligibleTotal = tray.filter(item => ['coffee', 'non-coffee', 'pastries', 'spaces'].includes(item.cat)).reduce((sum, item) => sum + item.price, 0);
        const discount = studentVerified ? Math.round(eligibleTotal * 0.15) : 0;
        const finalTotal = rawTotal - discount;
        trayTotal.textContent = `₱${finalTotal.toLocaleString()}`;
        if (studentVerified) studentCodeStatus.textContent = `Student discount verified · 15% off eligible items (−₱${discount}).`;
      }
      updateTrayUI();

      menuGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('.add-to-tray');
        if (!btn) return;
        const found = MENU_ITEMS.find(m => m.id === Number(btn.dataset.id));
        if (!found) return;
        if (found.id === 9 && !tray.some(item => item.id === 7 || item.id === 8)) {
          trayFeedback.textContent = 'Add a Focus Zone pass before adding an hourly extension.';
          openTray();
          return;
        }
        tray.push(found);
        trayFeedback.textContent = '';
        updateTrayUI();
        openTray();
      });

      trayList.addEventListener('click', (e) => {
        const idx = e.target.dataset.remove;
        if (idx === undefined) return;
        tray.splice(Number(idx), 1);
        updateTrayUI();
      });

      generateDemoCodeBtn?.addEventListener('click', () => {
        issuedDemoCode = `HRY-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
        demoCodeOutput.textContent = `Issued demo code: ${issuedDemoCode}`;
        studentCodeStatus.textContent = 'A one-visit demo code has been generated by the simulated staff tool.';
      });
      verifyStudentCodeBtn?.addEventListener('click', () => {
        const entered = (studentCodeInput?.value || '').trim().toUpperCase();
        if (issuedDemoCode && entered === issuedDemoCode) {
          studentVerified = true;
          studentCodeStatus.textContent = 'Student discount verified for this demo visit.';
          studentCodeInput.disabled = true;
          verifyStudentCodeBtn.disabled = true;
          verifyStudentCodeBtn.textContent = 'Verified';
          updateTrayUI();
        } else {
          studentVerified = false;
          studentCodeStatus.textContent = 'Code not recognized. Please ask staff to verify your current school ID.';
          updateTrayUI();
        }
      });
      openTrayBtn?.addEventListener('click', openTray);
      closeTrayBtn?.addEventListener('click', closeTray);
      trayBackdrop?.addEventListener('click', closeTray);
      confirmTrayBtn?.addEventListener('click', () => {
        if (!tray.length) {
          trayFeedback.textContent = 'Add at least one item before checkout.';
          return;
        }
        visitOrderNumber += 1;
        const orderCode = `HRY-ORD-${String(visitOrderNumber).padStart(3, '0')}`;
        const method = paymentMethod?.value || 'Cash at counter';
        trayFeedback.textContent = `Demo order ${orderCode} created · ${trayTotal.textContent} · ${method}. No payment was processed.`;
        tray = [];
        updateTrayUI();
      });

      // Live Reservation Estimator
      const slotChips = document.querySelectorAll('.slot-chip');
      const selectedSlotText = document.getElementById('selectedSlotText');
      const estimatedHoursLabel = document.getElementById('estimatedHoursLabel');
      const estimatedRateText = document.getElementById('estimatedRateText');
      const bookingHours = document.getElementById('bookingHours');
      const bookingForm = document.getElementById('bookingForm');
      const bookingPass = document.getElementById('bookingPass');
      const passCode = document.getElementById('passCode');
      const passDetails = document.getElementById('passDetails');
      let selectedSlot = '7:30 AM';

      function updateEstimate() {
        const hrs = Number(bookingHours?.value || 2);
        selectedSlotText.textContent = selectedSlot;
        estimatedHoursLabel.textContent = `Estimated Rate (${hrs} hrs)`;
        estimatedRateText.textContent = `₱${(hrs * 380).toLocaleString()}`;
      }
      updateEstimate();

      slotChips.forEach(chip => {
        chip.addEventListener('click', () => {
          slotChips.forEach(c => {
            c.classList.remove('active', 'bg-espresso', 'text-alabaster', 'border-espresso');
            c.classList.add('bg-white', 'text-muted', 'border-sand');
          });
          chip.classList.add('active', 'bg-espresso', 'text-alabaster', 'border-espresso');
          chip.classList.remove('bg-white', 'text-muted', 'border-sand');
          selectedSlot = chip.dataset.slot;
          updateEstimate();
        });
      });

      bookingHours?.addEventListener('change', updateEstimate);

      bookingForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const guest = document.getElementById('bookingName').value.trim();
        const safeGuest = guest.replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
        const hrs = Number(bookingHours.value);
        const pax = document.getElementById('bookingPax').value;
        const code = `HRY-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
        passCode.textContent = code;
        passDetails.innerHTML = `
          <p><strong>Guest Lead:</strong> ${safeGuest}</p>
          <p><strong>Start time:</strong> ${selectedSlot} (${hrs} hrs · ${pax} guests)</p>
          <p><strong>Estimated total:</strong> ₱${(hrs * 380).toLocaleString()} (includes ₱${hrs * 150} consumable credit)</p>
          <p><strong>Note:</strong> Demo request only; staff must confirm availability.</p>
        `;
        bookingPass.classList.remove('hidden');
      });

      // FAQ Accordion
      document.querySelectorAll('.faq-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
          const item = trigger.closest('.faq-item');
          const isOpen = item.getAttribute('data-open') === 'true';
          item.setAttribute('data-open', isOpen ? 'false' : 'true');
        });
      });
    });
  


    // HARAYA motion system: elegant reveals, staggered cards, and graceful image entrance.
    (function () {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const revealTargets = document.querySelectorAll('main section, .contact-card, .contact-heading, footer .footer-column');
      revealTargets.forEach((el, index) => {
        el.classList.add('haraya-reveal');
        el.style.setProperty('--reveal-delay', (index % 5) * 85 + 'ms');
      });
      if (!reduceMotion && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealTargets.forEach(el => observer.observe(el));
      } else {
        revealTargets.forEach(el => el.classList.add('is-in'));
      }
      // Gentle image parallax on pointer devices only.
      if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
        document.querySelectorAll('.zone-photo-frame, .hero-visual').forEach(el => {
          el.addEventListener('pointermove', e => {
            const r = el.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - .5;
            const y = (e.clientY - r.top) / r.height - .5;
            el.style.setProperty('--mx', (x * 7) + 'px');
            el.style.setProperty('--my', (y * 7) + 'px');
          });
          el.addEventListener('pointerleave', () => {
            el.style.setProperty('--mx', '0px'); el.style.setProperty('--my', '0px');
          });
        });
      }
    })();
  