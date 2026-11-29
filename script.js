// DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {

  // 1. Navbar Scroll background effect
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // 2. Mobile Navigation Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
      });
    });
  }

  // 3. Portfolio Filter System
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterVal === 'all' || category === filterVal) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // 4. Project Detail Lightbox Modal
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const modalOverlay = document.getElementById('modalOverlay');

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const title = card.querySelector('.proj-title').innerText;
      const desc = card.querySelector('.proj-desc').innerText;
      const imgSrc = card.querySelector('img').src;
      const cat = card.querySelector('.proj-category').innerText;
      const meta = card.querySelector('.proj-meta').innerHTML;

      if (modalBody) {
        modalBody.innerHTML = `
          <div style="height: 350px; overflow: hidden;">
            <img src="${imgSrc}" style="width: 100%; height: 100%; object-fit: cover;" alt="${title}">
          </div>
          <div style="padding: 2rem;">
            <span style="color: var(--accent); font-weight: 700; text-transform: uppercase; font-size: 0.8rem; letter-spacing: 1px;">${cat}</span>
            <h2 style="margin: 0.5rem 0 1rem 0; font-size: 1.8rem; color: #fff;">${title}</h2>
            <p style="color: var(--text-muted); line-height: 1.7; margin-bottom: 1.5rem;">${desc}</p>
            <div style="background: rgba(255,255,255,0.03); padding: 1.2rem; border-radius: 6px; border: 1px solid var(--border-color); display: flex; gap: 2rem; color: var(--text-muted);">
              ${meta}
            </div>
            <div style="margin-top: 1.5rem;">
              <a href="contact.html" class="btn btn-primary" onclick="closeModal()">Loyiha bo'yicha bog'lanish</a>
            </div>
          </div>
        `;
      }

      if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  window.closeModal = () => {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  };

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

  // 5. Contact Form Submission (Telegram @Trendboxx_admin ga yuborish)
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name') ? document.getElementById('name').value.trim() : '';
      const phone = document.getElementById('phone') ? document.getElementById('phone').value.trim() : '';
      const serviceSelect = document.getElementById('serviceType');
      const service = serviceSelect ? serviceSelect.options[serviceSelect.selectedIndex].text : '';
      const message = document.getElementById('message') ? document.getElementById('message').value.trim() : 'Kiritilmadi';

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.innerHTML = `<span>Yuborilmoqda...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
      submitBtn.disabled = true;

      // Telegramga yuboriladigan chiroyli xabar matni
      const text = `Assalomu alaykum, KESHLOYIHA saytidan yangi ariza:\n\n👤 Ism: ${name}\n📞 Telefon: ${phone}\n🏢 Xizmat: ${service}\n📝 Izoh: ${message}`;

      // Xabarni Telegram @Trendboxx_admin ga yo'naltirish
      const telegramUrl = `https://t.me/Trendboxx_admin?text=${encodeURIComponent(text)}`;

      setTimeout(() => {
        submitBtn.innerHTML = `<span>Yuborish</span> <i class="fa-solid fa-paper-plane"></i>`;
        submitBtn.disabled = false;

        formStatus.innerHTML = `<span style="color: #10b981; font-weight: 600;"><i class="fa-solid fa-circle-check"></i> Ma'lumotlaringiz tayyorlandi! Telegram ochilmoqda...</span>`;

        // Telegramni yangi oynada ochib, xabarni to'g'ridan-to'g'ri @Trendboxx_admin ga jo'natish
        window.open(telegramUrl, '_blank');

        contactForm.reset();

        setTimeout(() => {
          formStatus.innerHTML = '';
        }, 5000);
      }, 600);
    });
  }

});
