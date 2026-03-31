/* ============================================================
   MIFTAHUL AZZAHRA — PORTFOLIO SCRIPT
   CMS Data, DOM Rendering, Animations & Interactivity
   ============================================================ */

// ════════════════════════════════════════════════════════════
// ❶ DATA CMS — Replace placeholder images with your own photos
//    How to replace: search for "placehold.co" or "picsum.photos"
//    and replace with: "./images/filename.jpg"
// ════════════════════════════════════════════════════════════
const portfolioData = {
  home: {
    name: "Miftahul Azzahra",
    roles: ["Software Engineering Student", "Digital Creator", "Public Speaker", "Google Student Ambassador", "Wardah Youth Ambassador", "Glow & Lovely Ambassador"],
    greeting: "Hi there! I'm",
    tagline: "A versatile professional combining technology expertise with creative content creation and public speaking skills. Passionate about bridging innovation and community engagement.",
    // → Replace this URL with your profile photo, example: "./images/profile-photo.jpg"
    profilePic: "./images/profil-miftah.jpeg",
    // → Replace with your Google Drive CV link
    cvLink: "https://drive.google.com/file/d/1jBm1sGvLha2hEhSni2Lii696KZfQZlLy/view?usp=sharing"
  },

  introduction: {
    description: "D4 Software Engineering Technology student at Politeknik Negeri Padang with strong experience in leadership, digital communication, event management, and community engagement. Proficient in public speaking, organizational management, and project execution at campus and city levels. Passionate about technology, education, and community development. Adaptive, collaborative, and committed to contributing to dynamic professional environments."
  },

  tools: [
    "HTML", "CSS", "C", "Java", "PHP", "Figma", "Canva", "CapCut",
    "Public Speaking", "Project Management", "Digital Communication",
    "MC & Moderator", "Leadership", "Time Management", "Promotion & Endorsement"
  ],

  socialMedia: {
    email: "azzahramiftahul783@gmail.com",
    linkedin: "https://linkedin.com/in/miftahul-azzahra/",
    instagram: "https://instagram.com/miftahul.31",
    github: "https://github.com/miftah3105",
    tiktok: "https://www.tiktok.com/@miftahact",
    // → Fill with your Instagram Reels embed URL
    // How to: open Instagram post → three dots → Embed → copy src from <iframe>
    reelsEmbed: "https://www.instagram.com/reel/DVPxpo-kh7E/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
  },

  recentWork: [
    {
      title: "Aplikasi IRIS",
      category: "Project",
      image: "https://placehold.co/800x500/C9A84C/0a0a0a?text=Mockup+IRIS",
      desc: "2nd Runner-up (Product Category) Mobile Apps Competition 8.0 – International Level at Universiti Malaysia Sarawak (UNIMAS) with Team FLEXD. Developed an innovative mobile application showcasing technical excellence and creative problem-solving."
    },
    {
      title: "Google Student Ambassador",
      category: "Scholarship",
      image: "https://placehold.co/800x500/4285F4/ffffff?text=Google+Student+Ambassador",
      desc: "Selected as Rising Star among 200 best GSA from 800+ participants across Indonesia. Participated in fully-funded Inauguration & Graduation Delegation in Jakarta. Completed Google DeepMind Immersion (1 of 5 selected GSA). Exclusive visit to Google Indonesia office."
    },
    {
      title: "Wardah Youth Ambassador Batch 5",
      category: "Ambassador",
      image: "https://placehold.co/800x500/e91e8c/ffffff?text=Wardah+Youth+Ambassador",
      desc: "Representing Wardah Beauty & ParagonCorp brand. Successfully surpassed more than 6,000 applicants from across Indonesia. Engaged in digital marketing campaigns and brand promotion activities."
    },
    {
      title: "Hackathon National Cybertech 2025",
      category: "Competition",
      image: "https://placehold.co/800x500/9b59b6/ffffff?text=Juara+2+Hackathon+Cybertech",
      desc: "Won 2nd Place Nationally representing Team FLEXD. Presented cutting-edge technology innovation at the national level. Demonstrated technical expertise and teamwork in competitive environment."
    },
    {
      title: "Glow & Lovely Mini Ambassador",
      category: "Content Challenge",
      image: "https://placehold.co/800x500/ff6b9d/0a0a0a?text=Glow+%26+Lovely+Ambassador",
      desc: "Selected as Glow & Lovely Scholarship Star Awardee from 13,000+ female applicants across Indonesia. Won Glow & Lovely Content Challenge with Samsung Galaxy A26 as prize. Created engaging content for beauty and lifestyle campaigns."
    },
    {
      title: "Campus Ambassador PNP 2024",
      category: "Organization",
      image: "https://placehold.co/800x500/34495e/ffffff?text=Uni+Intelegensia+PNP",
      desc: "Achieved Uni Intelegensia title at Politeknik Negeri Padang 2024. Responsible for campus publication and communication as HumasInfo (Public Relations & Information). Led campus engagement and strategic communications initiatives."
    }
  ],

  galleryImages: [
    {
      url: "https://picsum.photos/800/600?random=40",
      title: "Google DeepMind Immersion",
      category: "Achievement"
    },
    {
      url: "https://picsum.photos/800/600?random=41",
      title: "GSA Inauguration Jakarta",
      category: "Experience"
    },
    {
      url: "https://picsum.photos/800/600?random=42",
      title: "Wardah Ambassador Campaign",
      category: "Activity"
    },
    {
      url: "https://picsum.photos/800/600?random=43",
      title: "Hackathon Cybertech 2025",
      category: "Achievement"
    },
    {
      url: "https://picsum.photos/800/600?random=44",
      title: "Campus Leadership Event",
      category: "Activity"
    },
    {
      url: "https://picsum.photos/800/600?random=45",
      title: "Public Speaking Session",
      category: "Experience"
    }
  ],

  brandCollaboration: [
    { name: "Google", logo: "./images/logos/google.png" },
    { name: "Wardah Beauty", logo: "./images/logos/wardah.png" },
    { name: "ParagonCorp", logo: "./images/logos/paragon.png" },
    { name: "Glow & Lovely", logo: "./images/logos/glowandlovely.png" },
    { name: "Lazismu Sumbar", logo: "./images/logos/lazismu.png" },
  ],

  packageCollaboration: [
    {
      icon: "./images/icons/megaphone.png",
      package: "Endorsement & Promotion",
      desc: "Promote your product/service on Instagram & TikTok with creative concepts, authentic storytelling, and high engagement. Perfect for beauty, lifestyle, and education brands.",
      cta: "Contact Me Now"
    },
    {
      icon: "./images/icons/microphone.png",
      package: "MC & Moderator",
      desc: "Host formal and non-formal events — seminars, workshops, graduations, and city-level events. Experience at campus, city, and national levels.",
      cta: "Book Now"
    },
    {
      icon: "./images/icons/camera.png",
      package: "Digital Content Creation",
      desc: "Create short-form videos for Reels/TikTok, professional editing with CapCut, content strategy, and structured social media management.",
      cta: "Free Consultation"
    }
  ],

  termCondition: [
    {
      icon: "./images/icons/money.png",
      q: "Payment & Down Payment",
      a: "Minimum 50% down payment required before project or collaboration begins. Balance due before content publication. Payment methods: Bank Transfer / GoPay / OVO."
    },
    {
      icon: "./images/icons/clipboard.png",
      q: "Brief & Materials Delivery",
      a: "Promotional materials or client brief must be submitted at least 3 days before scheduled publication. Brief should include: main points to convey, visual references, and hashtags to use."
    },
    {
      icon: "./images/icons/edit.png",
      q: "Content Revisions",
      a: "Maximum 2 content revisions before final publication. Additional revisions beyond this may incur extra charges to be discussed beforehand."
    },
    {
      icon: "./images/icons/calendar.png",
      q: "Publication Schedule",
      a: "Publication schedule to be agreed upon before work begins. Client must confirm schedule 1 day before publication. Unilateral client delays without notice will incur rescheduling charges."
    },
    {
      icon: "./images/icons/handshake.png",
      q: "Collaboration Ethics",
      a: "I am committed to collaborating professionally, honestly, and transparently. Content created will align with positive values. I reserve the right to decline collaborations that contradict my principles and values."
    }
  ]
};

// ════════════════════════════════════════════════════════════
// ❷ CUSTOM CURSOR
// ════════════════════════════════════════════════════════════
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .work-card, .social-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
    follower.style.opacity = '0';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    follower.style.opacity = '0.5';
  });
});

// ════════════════════════════════════════════════════════════
// ❸ NAVBAR — scroll & mobile hamburger
// ════════════════════════════════════════════════════════════
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ════════════════════════════════════════════════════════════
// ❹ DARK / LIGHT MODE TOGGLE
// ════════════════════════════════════════════════════════════
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('miftah-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('miftah-theme', next);
});

// ════════════════════════════════════════════════════════════
// ❺ TYPING ANIMATION
// ════════════════════════════════════════════════════════════
function initTyping(el, roles, speed = 90, pause = 1800, deleteSpeed = 50) {
  let roleIdx = 0, charIdx = 0, isDeleting = false;

  function type() {
    const current = roles[roleIdx];
    el.textContent = isDeleting
      ? current.substring(0, charIdx--)
      : current.substring(0, charIdx++);

    let delay = isDeleting ? deleteSpeed : speed;

    if (!isDeleting && charIdx === current.length + 1) {
      delay = pause; isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
    setTimeout(type, delay);
  }
  type();
}

// ════════════════════════════════════════════════════════════
// ❻ RENDER HOME
// ════════════════════════════════════════════════════════════
function renderHome() {
  const { name, roles, greeting, tagline, profilePic, cvLink } = portfolioData.home;
  document.getElementById('homeGreeting').textContent = greeting;
  document.getElementById('homeName').textContent = name;
  document.getElementById('homeTagline').textContent = tagline;
  document.getElementById('profilePic').src = profilePic;
  const cvBtn = document.getElementById('cvBtn');
  cvBtn.href = cvLink;
  cvBtn.target = '_blank';
  cvBtn.rel = 'noopener noreferrer';
  initTyping(document.getElementById('typingText'), roles);
}

// ════════════════════════════════════════════════════════════
// ❼ RENDER INTRODUCTION
// ════════════════════════════════════════════════════════════
function renderIntroduction() {
  document.getElementById('introDesc').textContent = portfolioData.introduction.description;
}

// ════════════════════════════════════════════════════════════
// ❽ RENDER TOOLS MARQUEE & CHIPS
// ════════════════════════════════════════════════════════════
function renderTools() {
  const track = document.getElementById('marqueeTrack');
  const bento = document.getElementById('skillsBento');
  const tools = portfolioData.tools;

  // Marquee — duplicate for seamless loop
  const all = [...tools, ...tools];
  track.innerHTML = all.map(t =>
    `<span class=\"marquee-item\">${t} <span class=\"marquee-dot\">•</span></span>`
  ).join('');

  // Chips
  bento.innerHTML = tools.map(t =>
    `<span class="skill-chip fade-up">${t}</span>`
  ).join('');
}

// ════════════════════════════════════════════════════════════
// ❾ RENDER SOCIAL MEDIA
// ════════════════════════════════════════════════════════════
function renderSocial() {
  const { email, linkedin, instagram, github, tiktok, reelsEmbed } = portfolioData.socialMedia;

  const cards = [
    { icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>', name: 'Email', handle: email, href: `mailto:${email}` },
    { icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.39v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>', name: 'LinkedIn', handle: '@miftahul-azzahra', href: linkedin },
    { icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>', name: 'GitHub', handle: '@miftah3105', href: github },
    { icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 8.2v7.6c0 3.6-2.6 6.2-6.2 6.2H7.8C4.4 22 2 19.4 2 15.8V8.2C2 4.6 4.4 2 7.8 2zm10.6 5.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z"/></svg>', name: 'Instagram', handle: '@miftahul.31', href: instagram },
    { icon: '<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><rect width=\"24\" height=\"24\" rx=\"4\" fill=\"currentColor\"/><path d=\"M17 3.5c.8 0 1.5.7 1.5 1.5v9.5c0 2.5-2 4.5-4.5 4.5s-4.5-2-4.5-4.5v-9c-.5 0-1 .5-1 1v8c0 3.3 2.7 6 6 6s6-2.7 6-6V5c0-.8-.7-1.5-1.5-1.5s-1.5.7-1.5 1.5v8.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V5c0-.8-.7-1.5-1.5-1.5s-1.5.7-1.5 1.5v8c0 2.2 1.8 4 4 4s4-1.8 4-4V5c0-.8.7-1.5 1.5-1.5z\" fill=\"white\"/></svg>', name: 'TikTok', handle: '@miftahact', href: tiktok }
  ];

  document.getElementById('socialGrid').innerHTML = cards.map(c => `
    <a class="social-card fade-up" href="${c.href}" target="_blank" rel="noopener noreferrer">
      <div class="social-icon">${c.icon}</div>
      <div>
        <div class="social-name">${c.name}</div>
        <div class="social-handle">${c.handle}</div>
      </div>
      <div class="social-arrow">→</div>
    </a>
  `).join('');

  // Reels embed - removed since social media moved to footer
  // This section is no longer needed
}

// ════════════════════════════════════════════════════════════
// ❿ RENDER RECENT WORK + FILTER
// ════════════════════════════════════════════════════════════
function renderWork() {
  const work = portfolioData.recentWork;
  const categories = ['All', ...new Set(work.map(w => w.category))];

  // Filter buttons
  document.getElementById('filterBar').innerHTML = categories.map((cat, i) =>
    `<button class="filter-btn${i === 0 ? ' active' : ''}" data-filter="${cat}">${cat}</button>`
  ).join('');

  // Work cards
  document.getElementById('workGrid').innerHTML = work.map(w => `
    <article class="work-card fade-up" data-category="${w.category}">
      <div class="work-thumb">
        <img src="${w.image}" alt="${w.title}" loading="lazy" />
        <span class="work-category">${w.category}</span>
      </div>
      <div class="work-body">
        <h3 class="work-title">${w.title}</h3>
        <p class="work-desc">${w.desc}</p>
        <span class=\"work-arrow\">View Details →</span>
      </div>
    </article>
  `).join('');

  // Filter logic
  document.getElementById('filterBar').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    document.querySelectorAll('.work-card').forEach(card => {
      const match = filter === 'All' || card.dataset.category === filter;
      card.style.display = match ? 'block' : 'none';
      if (match) {
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = '';
      }
    });
  });
}

// ════════════════════════════════════════════════════════════
// ⓫ RENDER GALLERY
// ════════════════════════════════════════════════════════════
let currentGalleryIndex = 0;
let galleryAutoplayInterval;

function renderGallery() {
  const gallery = portfolioData.galleryImages;
  const total = gallery.length;
  
  // Render thumbnails
  document.getElementById('galleryThumbnails').innerHTML = gallery.map((img, i) => `
    <div class="gallery-thumbnail${i === 0 ? ' active' : ''}" data-index="${i}">
      <img src="${img.url}" alt="${img.title}" />
    </div>
  `).join('');

  // Set first image
  updateGalleryImage(0);

  // Thumbnail click handlers
  document.querySelectorAll('.gallery-thumbnail').forEach(thumb => {
    thumb.addEventListener('click', (e) => {
      const index = parseInt(e.currentTarget.dataset.index);
      updateGalleryImage(index);
      resetGalleryAutoplay();
    });
  });

  // Prev/Next buttons
  document.getElementById('galleryPrev').addEventListener('click', () => {
    currentGalleryIndex = (currentGalleryIndex - 1 + total) % total;
    updateGalleryImage(currentGalleryIndex);
    resetGalleryAutoplay();
  });

  document.getElementById('galleryNext').addEventListener('click', () => {
    currentGalleryIndex = (currentGalleryIndex + 1) % total;
    updateGalleryImage(currentGalleryIndex);
    resetGalleryAutoplay();
  });

  // Auto-play
  startGalleryAutoplay();
}

function updateGalleryImage(index) {
  const gallery = portfolioData.galleryImages;
  currentGalleryIndex = index;

  document.getElementById('galleryMainImage').src = gallery[index].url;
  document.getElementById('galleryCounter').textContent = index + 1;
  document.getElementById('galleryTotal').textContent = gallery.length;

  // Update active thumbnail
  document.querySelectorAll('.gallery-thumbnail').forEach((thumb, i) => {
    thumb.classList.toggle('active', i === index);
  });
}

function startGalleryAutoplay() {
  galleryAutoplayInterval = setInterval(() => {
    const total = portfolioData.galleryImages.length;
    currentGalleryIndex = (currentGalleryIndex + 1) % total;
    updateGalleryImage(currentGalleryIndex);
  }, 5000); // Change image every 5 seconds
}

function resetGalleryAutoplay() {
  clearInterval(galleryAutoplayInterval);
  startGalleryAutoplay();
}

// ════════════════════════════════════════════════════════════
// ⓬ RENDER BRAND MARQUEE — REMOVED (Section deleted)
// ════════════════════════════════════════════════════════════
// function renderBrands() {
//   // Brand section removed from portfolio
// }

// ════════════════════════════════════════════════════════════
// ⓬ RENDER PACKAGES — REMOVED (Section deleted)
// ════════════════════════════════════════════════════════════
// function renderPackages() {
//   // Package section removed from portfolio
// }

// ════════════════════════════════════════════════════════════
// ⓭ RENDER ACCORDION (TERMS) — REMOVED (Section deleted)
// ════════════════════════════════════════════════════════════
// function renderTerms() {
//   // Terms section removed from portfolio
// }

// ════════════════════════════════════════════════════════════
// ⓮ RENDER FOOTER
// ════════════════════════════════════════════════════════════
function renderFooter() {
  // Footer is now integrated with social media in bottom section
}

// ════════════════════════════════════════════════════════════
// ⓯ INTERSECTION OBSERVER — Scroll Animations
// ════════════════════════════════════════════════════════════
function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  // Delay for stagger effect
  document.querySelectorAll('.fade-up, .fade-right').forEach((el, i) => {
    // For groups of same parent, add stagger delay
    el.style.transitionDelay = `${(i % 6) * 0.1}s`;
    observer.observe(el);
  });
}

// ════════════════════════════════════════════════════════════
// ⓰ SMOOTH ACTIVE NAV HIGHLIGHT on scroll
// ════════════════════════════════════════════════════════════
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.style.color = '');
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.style.color = 'var(--gold)';
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
}

// ════════════════════════════════════════════════════════════
// ⓱ INIT — Run everything
// ════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  renderHome();
  renderIntroduction();
  renderTools();
  renderSocial();
  renderWork();
  renderGallery();
  renderFooter();

  // Animations (after DOM is populated)
  setTimeout(() => {
    initScrollAnimations();
    initActiveNav();

    // Trigger home animations immediately
    document.querySelectorAll('.section-home .fade-up, .section-home .fade-right')
      .forEach(el => el.classList.add('visible'));
  }, 100);
});

// ════════════════════════════════════════════════════════════
// ⓲ PARALLAX EFFECT on profile image
// ════════════════════════════════════════════════════════════
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const profileFrame = document.querySelector('.profile-frame');
  if (profileFrame && scrollY < window.innerHeight) {
    profileFrame.style.transform = `translateY(${scrollY * 0.05}px)`;
  }
});

// ════════════════════════════════════════════════════════════
// ⓳ CONSOLE EASTER EGG
// ════════════════════════════════════════════════════════════
console.log('%c✤ Miftahul Azzahra Portfolio', 'font-size:18px;font-weight:bold;color:#C9A84C;');
console.log('%cDibuat dengan HTML, CSS & Vanilla JavaScript', 'font-size:12px;color:#9A9590;');
console.log('%c✉ azzahramiftahul783@gmail.com', 'font-size:12px;color:#C9A84C;');
