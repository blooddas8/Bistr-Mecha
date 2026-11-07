/* ============================================
   BISTRÓ MECHA PRIMERO DE MAYO
   Interactive Features & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // Initialize Lucide Icons
  // ============================================
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ============================================
  // Navbar Scroll Effect
  // ============================================
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });

  // ============================================
  // Mobile Menu Toggle
  // ============================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ============================================
  // Smooth Scrolling for anchor links
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 20;
        const targetPosition = target.offsetTop - offset;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================================
  // Scroll Animations (Intersection Observer)
  // ============================================
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => observer.observe(el));

  // ============================================
  // Menu Tabs Filter with smooth transitions
  // ============================================
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuCards = document.querySelectorAll('.menu-card');

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      menuTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      menuCards.forEach((card, index) => {
        if (filter === 'todos' || card.dataset.category === filter) {
          card.style.display = '';
          // Staggered re-entrance animation
          card.style.opacity = '0';
          card.style.transform = 'translateY(30px) scale(0.95)';
          setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, index * 80);
        } else {
          card.style.transition = 'all 0.3s ease';
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ============================================
  // Gallery Lightbox
  // ============================================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  // ============================================
  // Reservation Form
  // ============================================
  const reservationForm = document.getElementById('reservation-form');

  // Set minimum date to today
  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('res-name').value;
    const phone = document.getElementById('res-phone').value;
    const date = document.getElementById('res-date').value;
    const time = document.getElementById('res-time').value;
    const guests = document.getElementById('res-guests').value;
    const occasion = document.getElementById('res-occasion').value;

    // Format date for display
    const formattedDate = new Date(date + 'T12:00:00').toLocaleDateString('es-MX', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Build WhatsApp message
    let message = `¡Hola! Me gustaría reservar una mesa:\n\n`;
    message += `*Nombre:* ${name}\n`;
    message += `*Teléfono:* ${phone}\n`;
    message += `*Fecha:* ${formattedDate}\n`;
    message += `*Hora:* ${time}\n`;
    message += `*Personas:* ${guests}\n`;
    if (occasion) {
      message += `*Ocasión:* ${occasion}\n`;
    }
    message += `\n¡Gracias!`;

    const whatsappUrl = `https://wa.me/15556454114?text=${encodeURIComponent(message)}`; //luego regresarlo a mi numero personal

    // Show success feedback
    showReservationSuccess(name, formattedDate, time, guests);

    // Open WhatsApp after a brief delay
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 2000);
  });

  function showReservationSuccess(name, date, time, guests) {
    const form = document.getElementById('reservation-form');
    const originalContent = form.innerHTML;

    form.innerHTML = `
      <div style="text-align: center; padding: 2.5rem 0;">
        <div style="
          width: 72px; height: 72px; margin: 0 auto 1.5rem;
          background: linear-gradient(135deg, #c9a96e, #e8c97d);
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
          animation: scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        ">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2a2019" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
        </div>
        <h3 style="font-family: 'Playfair Display', serif; font-size: 1.8rem; color: #c9a96e; margin-bottom: 1rem; animation: fadeInUp 0.5s ease-out 0.2s both;">
          ¡Reservación Enviada!
        </h3>
        <p style="color: #b8a99a; font-size: 1rem; margin-bottom: 0.5rem; animation: fadeInUp 0.5s ease-out 0.3s both;">
          Gracias, <strong style="color: #fdf8f0;">${name}</strong>
        </p>
        <div style="display: flex; justify-content: center; gap: 1.5rem; flex-wrap: wrap; margin: 1.5rem 0; animation: fadeInUp 0.5s ease-out 0.4s both;">
          <span style="color: #b8a99a; font-size: 0.9rem; display: flex; align-items: center; gap: 0.4rem;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
            ${date}
          </span>
          <span style="color: #b8a99a; font-size: 0.9rem; display: flex; align-items: center; gap: 0.4rem;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${time}
          </span>
          <span style="color: #b8a99a; font-size: 0.9rem; display: flex; align-items: center; gap: 0.4rem;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            ${guests} personas
          </span>
        </div>
        <p style="color: #7a6e62; font-size: 0.85rem; margin-top: 1.5rem; animation: fadeInUp 0.5s ease-out 0.5s both;">
          Te redirigimos a WhatsApp para confirmar tu reservación...
        </p>
      </div>
    `;

    // Restore form after 5 seconds
    setTimeout(() => {
      form.innerHTML = originalContent;
      attachFormListeners();
      // Re-initialize Lucide icons for the restored form
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    }, 5000);
  }

  function attachFormListeners() {
    const dateInput = document.getElementById('res-date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }
  }

  // ============================================
  // Counter Animation for About Badge
  // ============================================
  const aboutBadge = document.querySelector('.about-badge .number');
  if (aboutBadge) {
    let counted = false;
    const badgeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counted) {
          counted = true;
          animateCounter(aboutBadge, 0, 4.5, 1500, 1);
        }
      });
    }, { threshold: 0.5 });

    badgeObserver.observe(aboutBadge);
  }

  function animateCounter(element, start, end, duration, decimals) {
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = start + (end - start) * eased;

      element.textContent = current.toFixed(decimals);

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // ============================================
  // Parallax effect on hero
  // ============================================
  const heroBg = document.querySelector('.hero-bg');
  const heroContent = document.querySelector('.hero-content');
  if (heroBg && heroContent) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      if (scrolled < window.innerHeight) {
        heroBg.style.transform = `scale(${1.05 + scrolled * 0.0003}) translateY(${scrolled * 0.4}px)`;
        heroContent.style.transform = `translateY(${scrolled * 0.15}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 1.5;
      }
    }, { passive: true });
  }

  // ============================================
  // Active Nav Link Highlight
  // ============================================
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset + 200;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.querySelectorAll('a').forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { passive: true });

  // ============================================
  // Infinite Review Marquee Clone
  // ============================================
  const reviewsTrack = document.getElementById('reviews-track');
  if (reviewsTrack) {
    const cards = Array.from(reviewsTrack.children);
    cards.forEach(card => {
      const clone = card.cloneNode(true);
      // Remove id from clones to avoid duplicates
      clone.removeAttribute('id');
      reviewsTrack.appendChild(clone);
    });
  }

  // ============================================
  // Tilt effect on service cards (subtle)
  // ============================================
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 25;
      const rotateY = (centerX - x) / 25;

      card.style.transform = `translateY(-10px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) perspective(1000px) rotateX(0) rotateY(0)';
    });
  });

  // ============================================
  // Floating Action Menu (FAB) Toggle
  // ============================================
  const fabMenu = document.getElementById('fab-menu');
  const fabTrigger = document.getElementById('fab-trigger');

  if (fabTrigger && fabMenu) {
    fabTrigger.addEventListener('click', (e) => {
      e.stopPropagation(); // Avoid immediate close from document listener
      fabMenu.classList.toggle('active');
      
      const icon = document.getElementById('fab-icon');
      if (icon) {
        if (fabMenu.classList.contains('active')) {
          icon.setAttribute('data-lucide', 'x');
        } else {
          icon.setAttribute('data-lucide', 'message-square-plus');
        }
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!fabMenu.contains(e.target) && fabMenu.classList.contains('active')) {
        fabMenu.classList.remove('active');
        const icon = document.getElementById('fab-icon');
        if (icon) {
          icon.setAttribute('data-lucide', 'message-square-plus');
          if (typeof lucide !== 'undefined') {
            lucide.createIcons();
          }
        }
      }
    });
  }

});


// ============================================
// Global: Order Online Function
// ============================================
function openOrderOnline(e) {
  if (e) e.preventDefault();
  
  const modal = document.createElement('div');
  modal.id = 'order-modal';
  modal.style.cssText = `
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(10,10,10,0.9); z-index: 10000;
    display: flex; align-items: center; justify-content: center;
    animation: fadeInUp 0.3s ease-out;
    backdrop-filter: blur(10px);
  `;

  modal.innerHTML = `
    <div id="order-modal-content" style="
      background: linear-gradient(145deg, #1a1a1a 0%, #2a2019 100%);
      border: 1px solid rgba(201,169,110,0.2);
      border-radius: 16px;
      padding: 2.5rem;
      max-width: 500px;
      width: 90%;
      text-align: center;
      position: relative;
      animation: scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      max-height: 90vh;
      overflow-y: auto;
    ">
      <button id="close-order" style="
        position: absolute; top: 15px; right: 20px;
        background: none; border: none; color: #b8a99a;
        font-size: 1.5rem; cursor: pointer;
        transition: all 0.3s ease;
      ">&times;</button>
      
      <div style="
        width: 50px; height: 50px; margin: 0 auto 1rem;
        background: rgba(107,29,42,0.15); border-radius: 12px;
        display: flex; align-items: center; justify-content: center;
      ">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
      </div>
      <h3 style="
        font-family: 'Playfair Display', serif;
        font-size: 1.5rem; color: #fdf8f0;
        margin-bottom: 0.5rem;
      ">Tu Pedido</h3>
      <p style="
        color: #b8a99a; font-size: 0.9rem;
        margin-bottom: 1.5rem; line-height: 1.4;
      ">Llena los datos para enviártelo a domicilio o pasarlo a recoger.</p>
      
      <form id="order-form" style="text-align: left; display: flex; flex-direction: column; gap: 1rem;">
        <div>
          <label style="display: block; color: #c9a96e; font-size: 0.8rem; margin-bottom: 0.3rem; text-transform: uppercase; letter-spacing: 1px;">Nombre</label>
          <input type="text" id="order-name" required placeholder="Tu nombre completo" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); background: rgba(0,0,0,0.2); color: #fdf8f0; font-family: inherit; font-size: 0.95rem; box-sizing: border-box;">
        </div>
        
        <div>
          <label style="display: block; color: #c9a96e; font-size: 0.8rem; margin-bottom: 0.3rem; text-transform: uppercase; letter-spacing: 1px;">Teléfono</label>
          <input type="tel" id="order-phone" required placeholder="Ej: 722 XXX XXXX" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); background: rgba(0,0,0,0.2); color: #fdf8f0; font-family: inherit; font-size: 0.95rem; box-sizing: border-box;">
        </div>

        <div>
          <label style="display: block; color: #c9a96e; font-size: 0.8rem; margin-bottom: 0.3rem; text-transform: uppercase; letter-spacing: 1px;">Dirección de Entrega</label>
          <input type="text" id="order-address" required placeholder="Calle, Número, Colonia (O pon 'Pasaré a recoger')" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); background: rgba(0,0,0,0.2); color: #fdf8f0; font-family: inherit; font-size: 0.95rem; box-sizing: border-box;">
        </div>

        <div>
          <label style="display: block; color: #c9a96e; font-size: 0.8rem; margin-bottom: 0.3rem; text-transform: uppercase; letter-spacing: 1px;">Tu Pedido</label>
          <textarea id="order-items" required placeholder="Ej. 1 Pizza Ardiente, 2 Carajillos..." rows="3" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); background: rgba(0,0,0,0.2); color: #fdf8f0; font-family: inherit; font-size: 0.95rem; resize: vertical; box-sizing: border-box;"></textarea>
        </div>

        <button type="submit" style="margin-top: 0.5rem; width: 100%; padding: 1rem; background: #25d366; color: white; border: none; border-radius: 8px; font-weight: 600; font-size: 0.95rem; cursor: pointer; text-transform: uppercase; letter-spacing: 1px; transition: all 0.3s ease; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
          Enviar Pedido
        </button>
      </form>
    </div>
  `;

  document.body.appendChild(modal);

  // Form submission handler
  const form = document.getElementById('order-form');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const name = document.getElementById('order-name').value;
    const phone = document.getElementById('order-phone').value;
    const address = document.getElementById('order-address').value;
    const items = document.getElementById('order-items').value;

    let message = `¡Hola! Me gustaría hacer un pedido:\n\n`;
    message += `*Nombre:* ${name}\n`;
    message += `*Teléfono:* ${phone}\n`;
    message += `*Dirección:* ${address}\n\n`;
    message += `*PEDIDO:*\n${items}\n\n`;
    message += `¡Quedo a la espera de confirmación del total y tiempo de entrega!`;

    const whatsappUrl = `https://wa.me/527202393637?text=${encodeURIComponent(message)}`;

    // Show success view inside modal
    const modalContent = document.getElementById('order-modal-content');
    modalContent.innerHTML = `
      <div style="padding: 2rem 0;">
        <div style="width: 64px; height: 64px; margin: 0 auto 1.5rem; background: #25d366; border-radius: 50%; display: flex; align-items: center; justify-content: center; animation: scaleIn 0.4s ease-out;">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h3 style="font-family: 'Playfair Display', serif; font-size: 1.5rem; color: #fdf8f0; margin-bottom: 0.5rem;">¡Pedido Listo!</h3>
        <p style="color: #b8a99a; font-size: 0.95rem;">Te estamos redirigiendo a WhatsApp para enviarlo...</p>
      </div>
    `;

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      modal.remove();
    }, 1500);
  });

  // Close logic
  const closeBtn = document.getElementById('close-order');
  if (closeBtn) closeBtn.addEventListener('click', () => modal.remove());
  
  modal.addEventListener('click', (ev) => {
    if (ev.target === modal) modal.remove();
  });

  const escHandler = (ev) => {
    if (ev.key === 'Escape') {
      modal.remove();
      document.removeEventListener('keydown', escHandler);
    }
  };
  document.addEventListener('keydown', escHandler);
}
