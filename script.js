
/* ══════════════════════════════════════════════════════
   1. CUSTOM CURSOR
   ══════════════════════════════════════════════════════ */
(function initCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || window.matchMedia('(hover:none)').matches) return;

  let mx = -100, my = -100;
  let fx = -100, fy = -100;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  // Smooth follower via RAF
  function followCursor() {
    fx += (mx - fx) * 0.14;
    fy += (my - fy) * 0.14;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(followCursor);
  }
  followCursor();

  // Scale on interactive elements
  document.querySelectorAll('a, button, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
      follower.style.transform = 'translate(-50%,-50%) scale(1.5)';
      follower.style.borderColor = 'rgba(79,138,255,0.6)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = '';
      follower.style.transform = '';
      follower.style.borderColor = '';
    });
  });
})();


/* ══════════════════════════════════════════════════════
   2. NAVBAR — sticky + active section highlight
   ══════════════════════════════════════════════════════ */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const links     = document.querySelectorAll('.nav-link');

  // Scroll: add 'scrolled' class
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    highlightActive();
  }, { passive: true });

  // Mobile menu toggle
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Highlight active section
  const sections = ['hero', 'about', 'projects', 'certificates', 'contact'];
  function highlightActive() {
    const scrollY = window.scrollY;
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const top    = el.offsetTop - 90;
      const bottom = top + el.offsetHeight;
      const link   = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) link.classList.toggle('active', scrollY >= top && scrollY < bottom);
    });
  }
  highlightActive();
})();


/* ══════════════════════════════════════════════════════
   3. SCROLL REVEAL ANIMATION
   ══════════════════════════════════════════════════════ */
(function initReveal() {
  const targets = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
})();


/* ══════════════════════════════════════════════════════
   4. COUNTER ANIMATION (stats in About section)
   ══════════════════════════════════════════════════════ */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');

  const easeOut = t => 1 - Math.pow(1 - t, 3);

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const start    = performance.now();

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      el.textContent = Math.round(easeOut(progress) * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  // Trigger counters when about section is in view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(animateCounter);
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });

  const aboutSection = document.getElementById('about');
  if (aboutSection) observer.observe(aboutSection);
})();


/* ══════════════════════════════════════════════════════
   5. PROJECT MODAL
   ══════════════════════════════════════════════════════ */
(function initModal() {
  const overlay  = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');
  const content  = document.getElementById('modalContent');

  const projects = {
    1: {
      title: 'Hệ thống SOC & Big Data Analytics',
      img: './images/soc-dashboard.png',
      desc: `Xây dựng luồng xử lý web logs thời gian thực sử dụng Apache Kafka, Apache Spark và Docker để giám sát an ninh mạng (SOC), phát hiện tấn công xâm nhập, tự động đưa IP bất thường vào danh sách đen và trực quan hóa chỉ số kinh doanh (BI).`,
      tech: ['Apache Kafka', 'Apache Spark', 'Docker', 'Python', 'Cybersecurity', 'BI'],
      github: 'https://github.com/SGHPK0905/Bigdata',
      pdf: './cert/SOC_BigData_Report.pdf'
    },
    2: {
      title: 'Tối ưu hóa Lộ trình Logistics (MISOA-TSP)',
      img: './images/misoa-tsp.png',
      desc: `Phát triển Web App (Python, Streamlit) ứng dụng thuật toán Đàn mòng biển cải tiến đa chiến lược (MISOA) kết hợp Ánh xạ hỗn mang Logistic, tham số kiểm soát phi tuyến và bước nhảy Lévy để giải bài toán người giao hàng (TSP), giúp tối ưu chi phí và thời gian vận chuyển.`,
      tech: ['Python', 'Streamlit', 'MISOA', 'TSP', 'Optimization'],
      github: 'https://github.com/SGHPK0905/SOA_AI',
      pdf: './cert/MISOA_TSP_Report.pdf'
    },
    3: {
      title: 'Phân tích Dữ liệu Không khí (PM2.5)',
      img: './images/pm25-modeling.png',
      desc: `Ứng dụng mô hình hóa đa tầng tích hợp phương trình vi phân (ODE Box Model) và phân phối Poisson để phân tích dữ liệu bụi mịn PM2.5, đánh giá tác động phát thải và dự báo rủi ro sức khỏe hô hấp.`,
      tech: ['ODE Box Model', 'Poisson Regression', 'Python', 'Mathematical Modeling'],
      github: 'https://github.com/SGHPK0905/PPNCKH_5Bros',
      pdf: './cert/PM25_Mathematical_Modeling.pdf'
    },
    4: {
      title: 'Mô phỏng Máy giặt Thông minh (Fuzzy Logic)',
      img: './images/fuzzy-washer.png',
      desc: `Thiết kế bộ điều khiển logic mờ đa biến bằng Python (scikit-fuzzy) kết hợp giao diện Streamlit tương tác để tự động hóa chu trình giặt (lượng nước, nhiệt độ, thời gian, tốc độ vắt) và mô phỏng tham số thời gian thực.`,
      tech: ['Python', 'scikit-fuzzy', 'Streamlit', 'Fuzzy Control'],
      github: 'https://github.com/SGHPK0905/Intelligent-Computing',
      pdf: './cert/Fuzzy_Smart_Washing_Machine.pdf'
    },
    5: {
      title: 'CyberViz5: Phân tích Gian lận Thương mại Điện tử',
      img: './images/cyberviz5.png',
      desc: `Trực quan hóa dữ liệu và phân tích rủi ro gian lận giao dịch trên tập dữ liệu IEEE-CIS Fraud Detection (590.540 giao dịch), xây dựng dashboard tương tác đa chiều theo dõi xu hướng LOESS, khoảng tin cậy Wilson và điều tra điểm nóng gian lận.`,
      tech: ['Python', 'IEEE-CIS', 'LOESS', 'Data Visualization'],
      github: 'https://github.com/SGHPK0905/-CyberViz5'
    },
    6: {
      title: 'Image Captioning & Chuyển ngữ Anh–Việt',
      img: './images/image-captioning.png',
      desc: `Xây dựng quy trình Deep Learning tự động sinh chú thích ảnh trên Flickr8k (ResNet-50/ViT-B/16, Bahdanau Spatial Attention, Transformer Decoder) kết hợp giải mã Beam Search và mô hình EnViT5 chuyển ngữ Anh–Việt thích ứng ngữ cảnh.`,
      tech: ['PyTorch', 'ResNet-50', 'ViT-B/16', 'Bahdanau Attention', 'EnViT5'],
      github: 'https://github.com/SGHPK0905/DeepLearning_3SV_DDU1231'
    }
  };

  function openModal(id) {
    const p = projects[id];
    if (!p) return;

    const links = [];
    if (p.github) {
      links.push(`<a href="${p.github}" target="_blank" class="modal-link"><i class="ph ph-github-logo"></i> Xem trên GitHub</a>`);
    }
    if (p.pdf) {
      const cls = p.github ? 'modal-link secondary' : 'modal-link';
      links.push(`<a href="${p.pdf}" target="_blank" class="${cls}"><i class="ph ph-file-pdf"></i> Đọc báo cáo PDF</a>`);
    }

    content.innerHTML = `
      <img src="${p.img}" alt="${p.title}" />
      <h2>${p.title}</h2>
      <p>${p.desc}</p>
      <div class="modal-tech-list">
        ${p.tech.map(t => `<span>${t}</span>`).join('')}
      </div>
      <div class="modal-links">
        ${links.join('')}
      </div>
    `;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Listen to project-card clicks
  document.querySelector('.projects-grid').addEventListener('click', e => {
    if (e.target.closest('.overlay-btn') || e.target.closest('.card-link')) return;

    const card = e.target.closest('.project-card');
    if (card) openModal(parseInt(card.dataset.id, 10));
  });

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
})();


/* ══════════════════════════════════════════════════════
   6. CONTACT FORM VALIDATION
   ══════════════════════════════════════════════════════ */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fields = {
    name:    { el: form.name,    err: document.getElementById('nameErr'),    min: 2,  label: 'Tên' },
    email:   { el: form.email,   err: document.getElementById('emailErr'),   label: 'Email' },
    subject: { el: form.subject, err: document.getElementById('subjectErr'), min: 3,  label: 'Chủ đề' },
    message: { el: form.message, err: document.getElementById('msgErr'),     min: 10, label: 'Tin nhắn' }
  };

  const submitBtn  = document.getElementById('submitBtn');
  const successBox = document.getElementById('formSuccess');

  function validateEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  }

  function validateField(key) {
    const { el, err, min, label } = fields[key];
    const val = el.value.trim();
    let msg = '';

    if (!val) {
      msg = `${label} không được để trống.`;
    } else if (key === 'email' && !validateEmail(val)) {
      msg = 'Email không hợp lệ.';
    } else if (min && val.length < min) {
      msg = `${label} tối thiểu ${min} ký tự.`;
    }

    err.textContent = msg;
    el.classList.toggle('error', !!msg);
    return !msg;
  }

  // Real-time validation on blur
  Object.keys(fields).forEach(key => {
    fields[key].el.addEventListener('blur', () => validateField(key));
    fields[key].el.addEventListener('input', () => {
      if (fields[key].el.classList.contains('error')) validateField(key);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    // Validate all fields
    const valid = Object.keys(fields).map(validateField).every(Boolean);
    if (!valid) return;

    // Simulate async submit
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').textContent = 'Đang gửi...';

    setTimeout(() => {
      form.reset();
      Object.values(fields).forEach(({ el }) => el.classList.remove('error'));
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-text').textContent = 'Gửi tin nhắn';
      successBox.classList.add('show');
      setTimeout(() => successBox.classList.remove('show'), 5000);
    }, 1400);
  });
})();


/* ══════════════════════════════════════════════════════
   7. TYPING EFFECT (hero subtitle badge)
   ══════════════════════════════════════════════════════ */
(function initTypingBadge() {
  const target = document.getElementById('typingText');
  if (!target) return;
  const texts = [
    'Data Science · Edge AI & Security',
    'Big Data & SOC Systems',
    'Deep Learning & Computer Vision',
    'Mathematical Modeling & AI'
  ];
  let i = 0, charIdx = texts[0].length, deleting = true;

  setTimeout(function tick() {
    const current = texts[i];
    if (!deleting) {
      charIdx++;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
    } else {
      charIdx--;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        i = (i + 1) % texts.length;
      }
    }
    setTimeout(tick, deleting ? 45 : 85);
  }, 2400);
})();


/* ══════════════════════════════════════════════════════
   8. SMOOTH PARALLAX — subtle hero grid shift on scroll
   ══════════════════════════════════════════════════════ */
(function initParallax() {
  const gridBg = document.querySelector('.hero-grid-bg');
  if (!gridBg) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    gridBg.style.transform = `translateY(${y * 0.3}px)`;
  }, { passive: true });
})();
