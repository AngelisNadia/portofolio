document.addEventListener('DOMContentLoaded', () => {
  // 1. Efek Navbar Terbungkus Menjadi Transparan Saat Scroll
  const navbarPill = document.getElementById('navbar-pill');

  const syncNavbar = () => {
    if (!navbarPill) return;
    if (window.scrollY > 24) {
      navbarPill.classList.remove('bg-white', 'border-stone-200/90');
      navbarPill.classList.add('bg-white/60', 'backdrop-blur-md', 'border-white/70', 'shadow-md');
    } else {
      navbarPill.classList.add('bg-white', 'border-stone-200/90');
      navbarPill.classList.remove('bg-white/60', 'backdrop-blur-md', 'border-white/70', 'shadow-md');
    }
  };

  syncNavbar();
  window.addEventListener('scroll', syncNavbar, { passive: true });

  // 2. Scroll Reveal (IntersectionObserver)
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Subtle 3D Tilt Saat Disentuh / Diarahkan Pointer
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  if (!isTouchDevice) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--ry', `${(px * 7).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${(-py * 7).toFixed(2)}deg`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--rx', '0deg');
      });
    });

    // 4. Magnetic Pull Ringan pada Tombol Utama
    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });

      btn.addEventListener('pointerleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  // 5. Data & Interaksi Kartu Tools (Figma & FigJam)
  const toolDetails = {
    figma: {
      badge: 'Output Utama di Figma',
      desc: 'Menghasilkan 12+ layar High-Fidelity, Design System dengan tipografi Plus Jakarta Sans, serta komponen kartu menu dan promo interaktif.',
      tags: ['Design System', 'Hi-Fi Mockup', 'Interactive Flow'],
    },
    figjam: {
      badge: 'Output Utama di FigJam',
      desc: 'Menyusun User Flow pemesanan dine-in dari meja, Information Architecture 4 tab utama (Beranda, Telusuri, Pesanan, Pengaturan), dan pemetaan kebutuhan pengguna.',
      tags: ['User Flow', 'Information Architecture', 'Brainstorming'],
    },
  };

  const toolCards = document.querySelectorAll('.tool-card');
  const detailPanel = document.getElementById('tool-detail-panel');
  const detailBadge = document.getElementById('tool-detail-badge');
  const detailDesc = document.getElementById('tool-detail-desc');
  const detailTags = document.getElementById('tool-detail-tags');

  toolCards.forEach((card) => {
    card.addEventListener('click', () => {
      const selectedTool = card.dataset.tool;
      const data = toolDetails[selectedTool];
      if (!data) return;

      toolCards.forEach((item) => {
        const isSelected = item === card;
        const indicator = item.querySelector('.tool-indicator');

        item.classList.toggle('active', isSelected);
        item.setAttribute('aria-pressed', String(isSelected));

        if (isSelected) {
          item.classList.remove('border-stone-200/90', 'bg-white/85');
          item.classList.add('border-[#18372A]', 'bg-white');
          indicator.classList.remove('border', 'border-stone-300', 'bg-white', 'text-transparent');
          indicator.classList.add('bg-[#18372A]', 'text-white');
        } else {
          item.classList.add('border-stone-200/90', 'bg-white/85');
          item.classList.remove('border-[#18372A]', 'bg-white');
          indicator.classList.add('border', 'border-stone-300', 'bg-white', 'text-transparent');
          indicator.classList.remove('bg-[#18372A]', 'text-white');
        }
      });

      detailPanel.classList.add('panel-updating');
      setTimeout(() => {
        detailBadge.textContent = data.badge;
        detailDesc.textContent = data.desc;
        detailTags.innerHTML = data.tags
          .map(
            (tag) =>
              `<span class="px-3.5 py-1.5 rounded-full bg-white border border-stone-200 text-xs font-semibold text-stone-700">${tag}</span>`
          )
          .join('');
        detailPanel.classList.remove('panel-updating');
      }, 140);
    });
  });

  // 6. Interaksi Tab Bagian Ideate
  const ideateData = {
    lofi: {
      title: 'Low-Fidelity Sketches',
      url: 'https://www.figma.com/proto/V94mJkLoC4PP3IPaXNmoUC/Roti.In?node-id=185-1288&t=cnNgS52lwN7wrZby-1',
    },
    userflow: {
      title: 'User Flow',
      url: 'https://www.figma.com/design/V94mJkLoC4PP3IPaXNmoUC/Roti.In?node-id=185-1138&t=cnNgS52lwN7wrZby-1',
    },
    uikit: {
      title: 'UI Kit & Desain Sistem',
      url: 'https://www.figma.com/design/V94mJkLoC4PP3IPaXNmoUC/Roti.In?node-id=307-274&t=cnNgS52lwN7wrZby-1',
    },
  };

  const ideateTabs = document.querySelectorAll('.ideate-tab');
  const ideatePreviewLink = document.getElementById('ideate-preview-link');
  const ideatePreviewTitle = document.getElementById('ideate-preview-title');
  const ideateFigmaIframe = document.getElementById('ideate-figma-iframe');

  ideateTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const data = ideateData[tab.dataset.ideate];
      if (!data) return;

      ideateTabs.forEach((item) => {
        const isSelected = item === tab;
        item.classList.toggle('active', isSelected);

        if (isSelected) {
          item.classList.remove('bg-white', 'border', 'border-stone-200', 'text-stone-700');
          item.classList.add('bg-[#18372A]', 'text-white');
        } else {
          item.classList.add('bg-white', 'border', 'border-stone-200', 'text-stone-700');
          item.classList.remove('bg-[#18372A]', 'text-white');
        }
      });

      ideatePreviewTitle.textContent = data.title;
      ideatePreviewLink.href = data.url;
      ideateFigmaIframe.src = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(data.url)}`;
    });
  });
});