/* ==========================================================================
   Index7 — Main JS
   قائمة الموبايل، السلايدر، الفلاتر، النماذج، التبويبات، الأنيميشن
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Mobile Menu ---------- */
  var menuToggle = document.querySelector('.menu-toggle');
  var navLinks = document.querySelector('.nav-links');
  var navOverlay = document.querySelector('.nav-overlay');
  if (menuToggle && navLinks && !navOverlay) {
    navOverlay = document.createElement('div');
    navOverlay.className = 'nav-overlay';
    document.body.appendChild(navOverlay);
  }
  function closeMenu() {
    if (!navLinks || !menuToggle) return;
    navLinks.classList.remove('open');
    if (navOverlay) navOverlay.classList.remove('show');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  function openMenu() {
    if (!navLinks || !menuToggle) return;
    navLinks.classList.add('open');
    if (navOverlay) navOverlay.classList.add('show');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      if (navLinks.classList.contains('open')) { closeMenu(); } else { openMenu(); }
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { closeMenu(); });
    });
    if (navOverlay) navOverlay.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', function (e) {
      if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        closeMenu();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) closeMenu();
    });
  }

  /* ---------- Search widget tabs (بيع / إيجار) ---------- */
  var searchTabs = document.querySelectorAll('.search-tabs button');
  searchTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      searchTabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      var widget = document.querySelector('.search-widget');
      if (widget) widget.dataset.mode = tab.dataset.mode || 'sale';
    });
  });

  var searchForm = document.getElementById('heroSearchForm');
  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var widget = document.querySelector('.search-widget');
      var mode = (widget && widget.dataset.mode) || 'sale';
      var params = new URLSearchParams();
      params.set('type', mode);
      new FormData(searchForm).forEach(function (value, key) {
        if (value) params.set(key, value);
      });
      window.location.href = 'listings.html?' + params.toString();
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      el.textContent = Math.floor(progress * target).toLocaleString('ar-EG');
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString('ar-EG') + (el.getAttribute('data-suffix') || '');
      }
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- Back to top ---------- */
  var backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('show', window.scrollY > 400);
    });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Sticky header shadow ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 10);
    });
  }

  /* ---------- Tabs (listing details) ---------- */
  var tabsNav = document.querySelectorAll('.tabs-nav button');
  tabsNav.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-tab');
      document.querySelectorAll('.tabs-nav button').forEach(function (b) { b.classList.remove('active'); });
      document.querySelectorAll('.tab-panel').forEach(function (p) { p.classList.remove('active'); });
      btn.classList.add('active');
      var panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });

  /* ---------- Gallery thumbnails (listing details) ---------- */
  var mainImg = document.querySelector('.gallery-main img');
  var thumbs = document.querySelectorAll('.gallery-thumbs img');
  thumbs.forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      if (mainImg) mainImg.src = thumb.src;
      thumbs.forEach(function (t) { t.classList.remove('active'); });
      thumb.classList.add('active');
    });
  });

  /* ---------- Filters panel: chips toggle ---------- */
  document.querySelectorAll('.chip').forEach(function (chip) {
    var input = chip.querySelector('input');
    if (!input) return;
    chip.addEventListener('click', function (e) {
      // Take full control of the chip's state. The default <label> behaviour
      // forwards the click to the input and a browser will never let a radio
      // be un-checked, so without preventDefault() a second tap on an active
      // chip could not clear the filter.
      e.preventDefault();

      var wasChecked = input.checked;
      var scope = chip.closest('.filters-panel') || document;

      if (input.type === 'radio' && input.name) {
        // Radios are mutually exclusive — clear the whole group first, then
        // re-select this one unless the user tapped the active chip (toggle off).
        scope.querySelectorAll('[name="' + input.name + '"]').forEach(function (sibling) {
          sibling.checked = false;
          var siblingChip = sibling.closest('.chip');
          if (siblingChip) siblingChip.classList.remove('active');
        });
        input.checked = !wasChecked;
      } else {
        input.checked = !wasChecked;
      }

      chip.classList.toggle('active', input.checked);
      filterListings();
    });
  });

  /* ---------- Listings filtering (client-side, demo dataset) ---------- */
  var listingCards = Array.prototype.slice.call(document.querySelectorAll('[data-listing]'));
  var resultsWrap = document.getElementById('listingsGrid');
  var countEl = document.querySelector('.listings-toolbar .count');
  var noResults = document.querySelector('.no-results');

  function getQueryParams() {
    return new URLSearchParams(window.location.search);
  }

  function applyQueryToForm() {
    var params = getQueryParams();
    if (!params.toString()) return;
    ['type', 'area', 'ptype', 'bedrooms', 'minprice', 'maxprice', 'keyword'].forEach(function (key) {
      var val = params.get(key);
      if (!val) return;
      var field = document.querySelector('[name="' + key + '"]');
      if (field) field.value = val;
      var chipInput = document.querySelector('.chip input[value="' + val + '"][data-key="' + key + '"]');
      if (chipInput) {
        chipInput.checked = true;
        chipInput.closest('.chip').classList.add('active');
      }
    });
  }

  /* Reads a filter value by field name.
     Radio/checkbox groups must only report a value when one is actually
     CHECKED. Using querySelector('[name=x]').value returns the FIRST
     radio's value even when nothing is selected, which made the page load
     with an implicit type=sale + bedrooms=1 filter and hid all listings. */
  function getFilterValue(name) {
    var scope = document.querySelector('.filters-panel') || document;
    var group = scope.querySelectorAll('[name="' + name + '"]');
    if (!group.length) return '';
    if (group[0].type === 'radio' || group[0].type === 'checkbox') {
      for (var i = 0; i < group.length; i++) {
        if (group[i].checked) return group[i].value;
      }
      return '';
    }
    return group[0].value || '';
  }

  function filterListings() {
    if (!listingCards.length) return;
    var type = getFilterValue('type');
    var area = getFilterValue('area');
    var ptype = getFilterValue('ptype');
    var bedrooms = getFilterValue('bedrooms');
    var minPriceRaw = getFilterValue('minprice');
    var maxPriceRaw = getFilterValue('maxprice');
    var minPrice = minPriceRaw !== '' ? parseFloat(minPriceRaw) : null;
    var maxPrice = maxPriceRaw !== '' ? parseFloat(maxPriceRaw) : null;
    if (minPrice !== null && isNaN(minPrice)) minPrice = null;
    if (maxPrice !== null && isNaN(maxPrice)) maxPrice = null;
    var keyword = getFilterValue('keyword').trim().toLowerCase();

    var visibleCount = 0;
    listingCards.forEach(function (card) {
      var d = card.dataset;
      var matches = true;
      if (type && d.type !== type) matches = false;
      if (area && d.area !== area) matches = false;
      if (ptype && d.ptype !== ptype) matches = false;
      if (bedrooms && d.bedrooms !== bedrooms) matches = false;
      if (minPrice !== null && parseFloat(d.price) < minPrice) matches = false;
      if (maxPrice !== null && parseFloat(d.price) > maxPrice) matches = false;
      if (keyword && !(d.title || '').toLowerCase().includes(keyword) && !(d.area || '').toLowerCase().includes(keyword)) matches = false;

      card.style.display = matches ? '' : 'none';
      if (matches) visibleCount++;
    });

    if (countEl) countEl.textContent = 'عدد النتائج: ' + visibleCount.toLocaleString('ar-EG');
    if (noResults) noResults.classList.toggle('show', visibleCount === 0);
  }

  var filterInputs = document.querySelectorAll('.filters-panel select, .filters-panel input');
  filterInputs.forEach(function (input) {
    input.addEventListener('change', filterListings);
  });

  var resetBtn = document.getElementById('resetFilters');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      document.querySelectorAll('.filters-panel select').forEach(function (s) { s.value = ''; });
      document.querySelectorAll('.filters-panel input[type="text"], .filters-panel input[type="number"]').forEach(function (i) { i.value = ''; });
      document.querySelectorAll('.filters-panel input[type="radio"], .filters-panel input[type="checkbox"]').forEach(function (c) {
        c.checked = false;
        var chip = c.closest('.chip');
        if (chip) chip.classList.remove('active');
      });
      filterListings();
    });
  }

  if (listingCards.length) {
    applyQueryToForm();
    filterListings();
  }

  /* ---------- Sort listings ---------- */
  var sortSelect = document.getElementById('sortListings');
  if (sortSelect && resultsWrap) {
    sortSelect.addEventListener('change', function () {
      var cards = Array.prototype.slice.call(resultsWrap.querySelectorAll('[data-listing]'));
      var value = sortSelect.value;
      cards.sort(function (a, b) {
        if (value === 'price-asc') return parseFloat(a.dataset.price) - parseFloat(b.dataset.price);
        if (value === 'price-desc') return parseFloat(b.dataset.price) - parseFloat(a.dataset.price);
        if (value === 'newest') return parseInt(b.dataset.id) - parseInt(a.dataset.id);
        return 0;
      });
      cards.forEach(function (card) { resultsWrap.appendChild(card); });
    });
  }

  /* ---------- View toggle grid/list ---------- */
  var viewButtons = document.querySelectorAll('.view-toggle button');
  viewButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      viewButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      if (resultsWrap) {
        resultsWrap.classList.toggle('grid-list', btn.dataset.view === 'list');
      }
    });
  });

  /* ---------- Favorite toggle ---------- */
  document.querySelectorAll('.card-fav').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      btn.classList.toggle('active-fav');
      btn.style.background = btn.classList.contains('active-fav') ? '#d9b45c' : '';
    });
  });

  /* ---------- Contact / lead forms validation ---------- */
  function validateForm(form) {
    var valid = true;
    form.querySelectorAll('[required]').forEach(function (field) {
      field.classList.remove('field-error');
      if (!field.value || (field.type === 'checkbox' && !field.checked)) {
        valid = false;
        field.classList.add('field-error');
        field.style.borderColor = '#c0392b';
      } else {
        field.style.borderColor = '';
      }
      if (field.type === 'tel' && field.value) {
        var phoneRegex = /^01[0125][0-9]{8}$/;
        if (!phoneRegex.test(field.value.replace(/\s/g, ''))) {
          valid = false;
          field.style.borderColor = '#c0392b';
        }
      }
      if (field.type === 'email' && field.value) {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
          valid = false;
          field.style.borderColor = '#c0392b';
        }
      }
    });
    return valid;
  }

  document.querySelectorAll('form[data-validate]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msgBox = form.querySelector('.form-msg');
      if (validateForm(form)) {
        if (msgBox) {
          msgBox.textContent = 'تم استلام طلبك بنجاح، فريق Index7 هيتواصل معاك في أقرب وقت 🎉';
          msgBox.classList.remove('error');
          msgBox.classList.add('show', 'success');
        }
        form.reset();
        document.querySelectorAll('.chip.active').forEach(function (c) { c.classList.remove('active'); });
      } else {
        if (msgBox) {
          msgBox.textContent = 'في بيانات ناقصة أو غير صحيحة، من فضلك راجع الحقول باللون الأحمر.';
          msgBox.classList.remove('success');
          msgBox.classList.add('show', 'error');
        }
      }
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item .faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.faq-item');
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) { i.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* ---------- Current year in footer ---------- */
  var yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});