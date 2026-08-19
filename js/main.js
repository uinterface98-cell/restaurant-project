// Scroll reveal
    const ro = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

    // Navbar scroll state
    let navbarScrollTicking = false;
    window.addEventListener('scroll', () => {
      if (navbarScrollTicking) return;
      navbarScrollTicking = true;
      requestAnimationFrame(() => {
        document.getElementById('navbar').classList.toggle('scrolled', scrollY > 60);
        navbarScrollTicking = false;
      });
    }, { passive: true });

    // Menu filter
    document.querySelectorAll('.menu-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.menu-tab').forEach(t => {
          t.classList.remove('active', 'text-k-amber', 'border-k-amber');
          t.classList.add('text-k-muted', 'border-transparent');
        });
        tab.classList.add('active', 'text-k-amber', 'border-k-amber');
        tab.classList.remove('text-k-muted', 'border-transparent');

        const filter = tab.dataset.filter;
        document.querySelectorAll('.menu-row').forEach(row => {
          const show = filter === 'all' || row.dataset.cat === filter;
          row.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          if (show) {
            row.style.display = 'flex';
            requestAnimationFrame(() => { row.style.opacity = '1'; row.style.transform = ''; });
          } else {
            row.style.opacity = '0';
            row.style.transform = 'translateX(-6px)';
            setTimeout(() => { if (row.style.opacity === '0') row.style.display = 'none'; }, 280);
          }
        });
      });
    });

    // Reservation form
    function handleReservation(e) {
      e.preventDefault();
      const btn = document.getElementById('submit-btn');
      btn.disabled = true;
      btn.textContent = 'Securing your table…';
      btn.style.animation = 'none';
      setTimeout(() => {
        btn.textContent = '✓ Confirmed — See you soon!';
        btn.style.background = 'linear-gradient(135deg, #3a7d44, #2d6a30)';
        btn.style.boxShadow = '0 0 20px rgba(45,106,48,0.28)';
      }, 1400);
    }

    // Modal
    let mS = 1, mX = 0, mY = 0, drag = false, dSX = 0, dSY = 0, dOX = 0, dOY = 0;
    const mModal = document.getElementById('menu-modal');
    const mWrap  = document.getElementById('modal-wrap');
    const mImg   = document.getElementById('modal-img');

    function applyT() { mImg.style.transform = `translate(${mX}px,${mY}px) scale(${mS})`; }
    function openModal()  { mS=1;mX=0;mY=0;applyT(); mModal.classList.add('open'); document.body.style.overflow='hidden'; }
    function closeModal() { mModal.classList.remove('open'); document.body.style.overflow=''; }
    function handleModalBg(e) { if (e.target === mModal) closeModal(); }
    function mZoom(d) { mS=Math.min(4,Math.max(0.4,mS+d)); if(mS<=1){mX=0;mY=0;} applyT(); }
    function mReset() {
      mS=1;mX=0;mY=0;
      mImg.style.transition='transform 0.3s ease'; applyT();
      setTimeout(()=>{ mImg.style.transition=''; },300);
    }
    function mDownload() {
      const a=document.createElement('a');
      a.href='assets/images/menu.webp';
      a.download='kravin-menu.png';
      document.body.appendChild(a);a.click();document.body.removeChild(a);
    }

    mWrap.addEventListener('wheel', e=>{ e.preventDefault(); mZoom(e.deltaY<0?0.2:-0.2); }, { passive:false });
    mWrap.addEventListener('dblclick', mReset);
    mWrap.addEventListener('mousedown', e=>{
      drag=true; mWrap.style.cursor='grabbing';
      dSX=e.clientX;dSY=e.clientY;dOX=mX;dOY=mY;e.preventDefault();
    });
    document.addEventListener('mousemove', e=>{ if(!drag)return; mX=dOX+(e.clientX-dSX); mY=dOY+(e.clientY-dSY); applyT(); });
    document.addEventListener('mouseup',   ()=>{ drag=false; mWrap.style.cursor='grab'; });
    document.addEventListener('keydown',   e=>{ if(e.key==='Escape')closeModal(); });

    let lastP=null;
    mWrap.addEventListener('touchstart', e=>{ if(e.touches.length===2) lastP=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY); },{passive:true});
    mWrap.addEventListener('touchmove',  e=>{ if(e.touches.length===2){e.preventDefault();const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);if(lastP)mZoom((d-lastP)*0.008);lastP=d;}},{passive:false});
    mWrap.addEventListener('touchend',   ()=>{ lastP=null; });


    // ── Language switcher ──────────────────────────────────────────
    const i18n = {
      en: {
        nav_story:'Our Story', nav_bar:'The Bar', nav_menu:'Menu', nav_gallery:'Gallery',
        nav_reserve_short:'Reserve', nav_reserve:'Reserve a Table',
        voucher_title:'Gift Vouchers', voucher_desc:'Treat someone to a great evening at Kravín — food, drinks & atmosphere included.',
        voucher_cta:'Buy a Voucher',
        reviews_label:'Guest Reviews', reviews_heading_1:'Loved by', reviews_heading_2:'Vinohrady',
        reviews_on_google:'reviews on Google', reviews_write:'Write a Review',
        res_label:'Reserve', res_sub:'Secure your spot in the warmth.',
        res_tab_instant:'⚡ Book Instantly', res_tab_thefork:'🍴 TheFork', res_tab_custom:'✍ Custom Request',
        res_reservio_desc:'Choose your date, time, and party size directly in our live booking calendar. Instant confirmation by email & SMS.',
        res_thefork_desc:'Book via TheFork and earn YUMS — loyalty points you can redeem for dining discounts at thousands of restaurants.',
        res_thefork_btn:'Book on TheFork', res_confirm_book:'Confirm Booking',
        map_label:'Find Us', map_heading:'Vinohrady, Praha 2',
        map_metro:'Metro A — 2 min walk', map_parking:'Parking on Mánesova', map_bike:'Nextbike station nearby',
        fab_wa:'WhatsApp us', fab_tel:'123 456 789',
        v_title:'Purchase a Voucher', v_sub:'An evening at Kravín — beautifully wrapped.',
        v_amount:'Select Amount', v_recipient:"Recipient's Name", v_buyer_name:'Your Name',
        v_email:'Your Email', v_message:'Personal Message (optional)',
        v_payment:'Payment Method', v_buy_btn:'Buy Gift Voucher',
        v_note:'Voucher valid 12 months · Redeemable for food, drinks, or a combination. Non-refundable after purchase.',
      },
      cs: {
        nav_story:'Náš Příběh', nav_bar:'Bar', nav_menu:'Jídelní Lístek', nav_gallery:'Galerie',
        nav_reserve_short:'Rezervace', nav_reserve:'Rezervovat Stůl',
        voucher_title:'Dárkové Poukazy', voucher_desc:'Darujte výjimečný večer v Kravínu — jídlo, pití i atmosféra v jednom.',
        voucher_cta:'Koupit Poukaz',
        reviews_label:'Hodnocení Hostů', reviews_heading_1:'Milovaní', reviews_heading_2:'Vinohrady',
        reviews_on_google:'hodnocení na Google', reviews_write:'Napsat Hodnocení',
        res_label:'Rezervace', res_sub:'Zajistěte si místo v teple.',
        res_tab_instant:'⚡ Okamžitá Rezervace', res_tab_thefork:'🍴 TheFork', res_tab_custom:'✍ Vlastní Žádost',
        res_reservio_desc:'Vyberte datum, čas a počet hostů přímo v našem rezervačním kalendáři. Okamžité potvrzení e-mailem a SMS.',
        res_thefork_desc:'Rezervujte přes TheFork a sbírejte YUMS — věrnostní body, které lze uplatnit na slevy v tisících restaurací.',
        res_thefork_btn:'Rezervovat přes TheFork', res_confirm_book:'Potvrdit Rezervaci',
        map_label:'Kde Nás Najdete', map_heading:'Vinohrady, Praha 2',
        map_metro:'Metro A — 2 min pěšky', map_parking:'Parkování na Mánesově', map_bike:'Nextbike stanice v blízkosti',
        fab_wa:'Napište na WhatsApp', fab_tel:'123 456 789',
        v_title:'Koupit Poukaz', v_sub:'Večer v Kravínu — krásně zabalený.',
        v_amount:'Vyberte Hodnotu', v_recipient:'Jméno Obdarovaného', v_buyer_name:'Vaše Jméno',
        v_email:'Váš Email', v_message:'Osobní Zpráva (volitelné)',
        v_payment:'Způsob Platby', v_buy_btn:'Koupit Dárkový Poukaz',
        v_note:'Platnost poukazu 12 měsíců · Lze uplatnit na jídlo, pití nebo kombinaci. Po zakoupení nevratný.',
      }
    };
    let currentLang = 'en';
    function setLang(lang) {
      currentLang = lang;
      document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
      });
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[lang][key]) el.textContent = i18n[lang][key];
      });
    }


    // ── Mobile menu ────────────────────────────────────────────────
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu    = document.getElementById('mobile-menu');

    function toggleMobileMenu() {
      if (!mobileMenu || !mobileMenuBtn) return;
      const isOpen = !mobileMenu.classList.contains('open');
      mobileMenu.classList.toggle('open', isOpen);
      mobileMenuBtn.classList.toggle('open', isOpen);
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }
    function closeMobileMenu() {
      if (!mobileMenu || !mobileMenuBtn) return;
      mobileMenu.classList.remove('open');
      mobileMenuBtn.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMobileMenu(); });
    window.addEventListener('resize', () => { if (window.innerWidth >= 768) closeMobileMenu(); });


    // ── Booking tabs ───────────────────────────────────────────────
    function switchBookTab(tab) {
      document.querySelectorAll('.book-tab-btn').forEach((b,i) => {
        const tabs = ['reservio','thefork','custom'];
        b.classList.toggle('active', tabs[i]===tab);
      });
      document.querySelectorAll('.book-tab-panel').forEach(p => p.classList.remove('active'));
      document.getElementById('tab-'+tab).classList.add('active');
    }


    // ── Mini Reservio calendar (demo) ──────────────────────────────
    (function buildMiniCal() {
      const cal = document.getElementById('mini-cal');
      if (!cal) return;
      const days = ['M','T','W','T','F','S','S'];
      days.forEach(d => {
        const h = document.createElement('div');
        h.className = 'font-caps text-[0.48rem] text-k-dim text-center pb-1';
        h.textContent = d; cal.appendChild(h);
      });
      const today = new Date().getDate();
      for (let i=1; i<=28; i++) {
        const btn = document.createElement('button');
        const past = i < today;
        btn.className = `text-[0.65rem] py-1.5 rounded text-center transition-all duration-200 ${
          past ? 'text-k-dim/30 cursor-not-allowed' :
          i===today ? 'bg-gold text-k-dark font-semibold' :
          'text-k-oak hover:bg-k-amber/20 hover:text-k-amber'
        }`;
        btn.textContent = i;
        if (!past) btn.addEventListener('click', () => {
          cal.querySelectorAll('button').forEach(b => b.classList.remove('bg-gold','text-k-dark','font-semibold'));
          btn.classList.add('bg-gold','text-k-dark','font-semibold');
        });
        cal.appendChild(btn);
      }
      const times = document.getElementById('mini-times');
      ['12:00','13:00','14:00','18:00','19:00','20:00','21:00'].forEach(t => {
        const btn = document.createElement('button');
        btn.className = 'font-caps text-[0.58rem] tracking-wider px-3 py-1.5 border border-k-amber/25 text-k-amber hover:bg-k-amber hover:text-k-dark hover:border-transparent transition-all duration-200 active:scale-95';
        btn.textContent = t;
        btn.addEventListener('click', () => {
          times.querySelectorAll('button').forEach(b => { b.classList.remove('bg-k-amber','text-k-dark'); b.classList.add('text-k-amber'); });
          btn.classList.add('bg-k-amber','text-k-dark'); btn.classList.remove('text-k-amber');
        });
        times.appendChild(btn);
      });
    })();

    function reservioConfirm() {
      const btn = event.target;
      btn.textContent = '✓ Redirecting to Reservio…';
      btn.style.background = 'linear-gradient(135deg,#3a7d44,#2d6a30)';
      setTimeout(() => { window.open('https://www.reservio.com/en', '_blank'); btn.textContent = i18n[currentLang].res_confirm_book; btn.style.background=''; }, 1200);
    }


    // ── Voucher modal ──────────────────────────────────────────────
    let voucherAmt = 500, voucherPay = 'gopay';
    function openVoucher(amt) {
      document.getElementById('voucher-modal').classList.add('open');
      document.body.style.overflow = 'hidden';
      if (amt > 0) {
        document.querySelectorAll('.v-amt-btn').forEach(b => {
          b.classList.toggle('sel', parseInt(b.textContent.replace(/\s|Kč/g,''))===amt);
        });
        voucherAmt = amt;
      }
    }
    function closeVoucher() {
      document.getElementById('voucher-modal').classList.remove('open');
      document.body.style.overflow = '';
      // Reset form state
      ['v-recipient','v-sender-name','v-sender-email'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.value = ''; el.classList.remove('v-field-err'); }
      });
      ['v-err-recipient','v-err-name','v-err-email'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('show');
      });
      document.getElementById('v-error-banner').classList.remove('show');
      const buyBtn = document.querySelector('#voucher-modal button[onclick="buyVoucher(this)"]');
      if (buyBtn) { buyBtn.disabled = false; buyBtn.textContent = 'Buy Gift Voucher'; buyBtn.style.background = ''; }
    }
    function vModalBg(e) { if (e.target.id==='voucher-modal') closeVoucher(); }
    function selectAmt(btn, amt) {
      document.querySelectorAll('.v-amt-btn').forEach(b => b.classList.remove('sel'));
      btn.classList.add('sel'); voucherAmt = amt;
    }
    function selectPay(btn, pay) {
      document.querySelectorAll('.v-pay-opt').forEach(b => b.classList.remove('sel'));
      btn.classList.add('sel'); voucherPay = pay;
    }
    function vMarkErr(inputId, msgId, msg) {
      const input = document.getElementById(inputId);
      const span  = document.getElementById(msgId);
      if (input) input.classList.add('v-field-err');
      if (span)  { span.textContent = msg; span.classList.add('show'); }
    }
    function vClearErr(input, msgId) {
      input.classList.remove('v-field-err');
      const span = document.getElementById(msgId);
      if (span) span.classList.remove('show');
      document.getElementById('v-error-banner').classList.remove('show');
    }
    function buyVoucher(btn) {
      const recipient  = document.getElementById('v-recipient');
      const senderName = document.getElementById('v-sender-name');
      const senderEmail= document.getElementById('v-sender-email');
      const banner     = document.getElementById('v-error-banner');
      const bannerText = document.getElementById('v-error-banner-text');

      // Clear previous errors
      [['v-recipient','v-err-recipient'],['v-sender-name','v-err-name'],['v-sender-email','v-err-email']]
        .forEach(([id, mid]) => {
          const el = document.getElementById(id);
          if (el) el.classList.remove('v-field-err');
          const sp = document.getElementById(mid);
          if (sp) sp.classList.remove('show');
        });
      banner.classList.remove('show','v-shake');

      const missing = [];
      if (!recipient.value.trim())   { vMarkErr('v-recipient','v-err-recipient','Recipient\'s name is required'); missing.push('recipient'); }
      if (!senderName.value.trim())  { vMarkErr('v-sender-name','v-err-name','Your name is required'); missing.push('name'); }
      const emailVal = senderEmail.value.trim();
      if (!emailVal) {
        vMarkErr('v-sender-email','v-err-email','Your email address is required');
        missing.push('email');
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        vMarkErr('v-sender-email','v-err-email','Please enter a valid email address');
        missing.push('email');
      }

      if (missing.length) {
        const labels = { recipient:'recipient\'s name', name:'your name', email:'your email' };
        bannerText.textContent = missing.length === 1
          ? `Please fill in ${labels[missing[0]]} before continuing.`
          : `Please fill in all required fields: ${missing.map(k=>labels[k]).join(', ')}.`;
        banner.classList.add('show');
        void banner.offsetWidth;
        banner.classList.add('v-shake');
        banner.addEventListener('animationend', ()=> banner.classList.remove('v-shake'), {once:true});
        // Scroll to first error field
        document.getElementById(missing[0]==='recipient'?'v-recipient':missing[0]==='name'?'v-sender-name':'v-sender-email')
                .scrollIntoView({behavior:'smooth', block:'center'});
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Processing…';
      setTimeout(() => {
        btn.textContent = '✓ Voucher Ordered — Check your email!';
        btn.style.background = 'linear-gradient(135deg,#3a7d44,#2d6a30)';
        setTimeout(closeVoucher, 2200);
      }, 1400);
    }
    document.addEventListener('keydown', e => { if (e.key==='Escape') closeVoucher(); });
