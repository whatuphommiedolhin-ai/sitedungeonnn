(function() {
  'use strict';

  const AnimationDelay = 50;

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  function hideLoadingShowContent() {
    const loader = document.getElementById('loader');
    const particles = document.getElementById('particles-container');
    if (!loader) return;

    if (particles && particles.parentNode === loader) {
      particles.style.cssText = 'position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:1;';
      document.body.insertBefore(particles, document.body.firstChild);
    }
    document.body.style.overflow = '';
    loader.classList.add('hidden');
    setTimeout(() => { loader.style.display = 'none'; }, 500);

    const heroSection = document.querySelector('main section:first-of-type');
    const header = document.querySelector('header.fixed.top-0');
    if (header) {
      header.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      header.style.opacity = '1';
      header.style.transform = 'translateY(0)';
    }
    heroSection && heroSection.querySelectorAll('[style*="opacity:0"], [style*="transform:scale(0)"]').forEach((el, i) => {
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      setTimeout(() => {
        el.style.opacity = '1';
        const t = (el.style.transform || '');
        if (t.includes('scale(0)')) el.style.transform = 'scale(1)';
        else if (t.includes('translate') || t.includes('rotate')) el.style.transform = 'none';
      }, AnimationDelay * Math.min(i, 25));
    });
  }

  function initScrollReveal() {
    const heroSection = document.querySelector('main section:first-of-type');
    const targets = document.querySelectorAll('main [style*="opacity:0"], main [style*="transform:scale(0)"], footer [style*="opacity:0"], footer [style*="transform:scale(0)"]');
    const toObserve = Array.from(targets).filter(el => !heroSection || !heroSection.contains(el));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.dataset.scrollRevealed) return;
        el.dataset.scrollRevealed = '1';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        el.style.opacity = '1';
        const t = (el.style.transform || '');
        if (t.includes('scale(0)')) el.style.transform = 'scale(1)';
        else if (t.includes('translate') || t.includes('rotate')) el.style.transform = 'none';
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    toObserve.forEach(el => observer.observe(el));
  }

  function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', () => nav.classList.toggle('mobile-open'));
    document.querySelectorAll('#main-nav a').forEach(link => {
      link.addEventListener('click', () => nav.classList.remove('mobile-open'));
    });
  }

  function initCopyIP() {
    const btn = document.getElementById('copy-ip-btn');
    if (!btn) return;
    const ip = btn.getAttribute('data-ip') || '198.1.195.91:25565';
    btn.addEventListener('click', () => {
      navigator.clipboard?.writeText(ip).then(() => {
        const orig = btn.innerHTML;
        btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="lucide lucide-check size-4"><path d="M20 6 9 17l-5-5"/></svg> Copied!';
        btn.disabled = true;
        setTimeout(() => { btn.innerHTML = orig; btn.disabled = false; }, 2000);
      });
    });
  }

  function initFAQ() {
    const faqContainer = document.querySelector('#faq .rounded-sm.border');
    if (!faqContainer) return;
    const allBorderB = faqContainer.querySelectorAll('.border-b');
    const items = Array.from(allBorderB).slice(1);
    const answers = {
      0: 'Yes! CraftSphere Dimensions is designed to be compatible with most popular mods. However, we recommend testing with a small mod list first. If you find any incompatibilities, please report them on our Discord server.',
      1: 'Craft Spark Dimensions is built for Minecraft Java Edition 1.21.11. Install a compatible Fabric Loader version and Fabric API before adding the mod.',
      2: 'We recommend allocating at least 4GB of RAM to Minecraft for optimal performance. 6GB or more is ideal for larger mod packs.',
      3: 'Yes! The mod works on both singleplayer and multiplayer. The server and all clients need to have the mod installed.',
      4: 'In most cases, yes. However, Optifine can sometimes cause conflicts with mods that add new dimensions. If you experience issues, try without Optifine first.',
      5: 'Make sure Fabric Loader and Fabric API are installed for Minecraft 1.21.11 and that the mod .jar is inside the mods folder. Do not extract the file; restart Minecraft completely.'
    };
    items.forEach((item, i) => {
      const btn = item.querySelector('button');
      if (!btn) return;
      item.classList.add('faq-item');
      let content = item.querySelector('.overflow-hidden');
      if (content) content.removeAttribute('style');
      if (!content) {
        content = document.createElement('div');
        content.className = 'overflow-hidden faq-answer';
        const p = document.createElement('p');
        p.className = 'pb-5 text-sm text-muted-foreground';
        p.textContent = answers[i] || '';
        content.appendChild(p);
        btn.after(content);
      } else {
        content.classList.add('faq-answer');
        const p = content.querySelector('p');
        if (!p && answers[i]) {
          const newP = document.createElement('p');
          newP.className = 'pb-5 text-sm text-muted-foreground';
          newP.textContent = answers[i];
          content.appendChild(newP);
        }
      }
      const chevron = btn.querySelector('svg');
      if (chevron) chevron.classList.add('faq-chevron');
      chevron.style.transition = 'transform 0.3s ease';
      btn.addEventListener('click', () => {
        const wasOpen = item.classList.contains('open');
        items.forEach(it => it.classList.remove('open'));
        if (!wasOpen) item.classList.add('open');
      });
    });
  }

  ready(function() {
    const loader = document.getElementById('loader');
    const loaderBar = document.getElementById('loader-bar');
    const loaderSegments = document.getElementById('loader-segments');
    const loaderText = document.getElementById('loader-text');
    const particlesContainer = document.getElementById('particles-container');

    if (particlesContainer) {
      const sizeClasses = ['particle-sm', 'particle-md', 'particle-md', 'particle-lg'];
      for (let i = 0; i < 100; i++) {
        const particle = document.createElement('div');
        particle.className = 'loader-particle ' + sizeClasses[i % sizeClasses.length];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = (Math.random() * 5) + 's';
        particle.style.animationDuration = (2.5 + Math.random() * 2) + 's';
        particlesContainer.appendChild(particle);
      }
    }

    function updateSegments(progress) {
      if (!loaderSegments) return;
      const count = Math.ceil(progress / 5);
      loaderSegments.innerHTML = '';
      for (let i = 0; i < count; i++) {
        const seg = document.createElement('div');
        seg.className = 'loader-segment';
        loaderSegments.appendChild(seg);
      }
    }

    function getLoadingText(progress) {
      if (progress < 30) return 'Loading assets...';
      if (progress < 60) return 'Generating dimensions...';
      if (progress < 90) return 'Preparing adventure...';
      return 'Almost ready!';
    }

    let progress = 0;
    const interval = setInterval(() => {
      progress = progress >= 100 ? 100 : progress + 15 * Math.random();
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        if (loaderBar) loaderBar.style.width = '100%';
        updateSegments(100);
        if (loaderText) loaderText.textContent = 'Almost ready!';
        setTimeout(() => {
          hideLoadingShowContent();
        }, 300);
      } else {
        if (loaderBar) loaderBar.style.width = progress + '%';
        updateSegments(progress);
        if (loaderText) loaderText.textContent = getLoadingText(progress);
      }
    }, 100);

    initMobileMenu();
    initCopyIP();
    initFAQ();
    initScrollReveal();
  });
})();
