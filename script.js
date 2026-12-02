/**
 * Main Interactive Script - GJD_AI_World Portfolio
 * Features:
 * 1. Point-Activated Letter-by-Letter Typewriter on all Headings (Activates whenever cursor points at heading)
 * 2. Silent, slow letter-by-letter repeating typewriter for Hero Name
 * 3. 3D Card Animations with smooth fluid transition effects on hover & mousemove
 * 4. Dynamic scroll-blur for fixed 1920x1080 background cover
 * 5. Multi-color dynamic typing effects for subheadings
 * 6. 3D cursor movement and interactive follower
 */

(function () {
  'use strict';

  // ========================================================
  // 1. POINT-ACTIVATED TYPING ON ALL HEADINGS
  // ========================================================
  function initHeadingLetterTypewriter() {
    const headings = document.querySelectorAll('.section-heading, .timeline-content h3');

    headings.forEach(heading => {
      // Cache original structured HTML
      if (!heading._originalHTML) {
        heading._originalHTML = heading.innerHTML;
      }
      const originalHTML = heading._originalHTML;

      // Extract raw readable text
      const rawText = heading.getAttribute('data-text') || heading.textContent.trim().replace(/\s+/g, ' ');
      heading.setAttribute('data-text', rawText);

      function activateTyping() {
        if (heading._isTyping) return;
        heading._isTyping = true;

        if (heading._typingTimer) {
          clearInterval(heading._typingTimer);
          heading._typingTimer = null;
        }

        heading.innerHTML = '<span class="typed-chars"></span><span class="active-typing-cursor">|</span>';
        const typedSpan = heading.querySelector('.typed-chars');
        let idx = 0;

        heading._typingTimer = setInterval(() => {
          if (idx < rawText.length) {
            typedSpan.textContent = rawText.substring(0, idx + 1);
            idx++;
          } else {
            clearInterval(heading._typingTimer);
            heading._typingTimer = null;
            // Restore formatted gradient HTML with blinking cursor
            heading.innerHTML = originalHTML + '<span class="active-typing-cursor">|</span>';
            heading._isTyping = false;

            // Fade out cursor after 2.5 seconds
            setTimeout(() => {
              const cur = heading.querySelector('.active-typing-cursor');
              if (cur) cur.classList.add('cursor-fading');
            }, 2500);
          }
        }, 34); // Crisp 34ms per character
      }

      // ACTIVATE ON POINT / MOUSEENTER / POINTERENTER
      heading.addEventListener('mouseenter', activateTyping);
      heading.addEventListener('pointerenter', activateTyping);
      heading.addEventListener('click', activateTyping);

      // Trigger once on initial viewport entrance
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !heading._hasInitTyped) {
            heading._hasInitTyped = true;
            activateTyping();
          }
        });
      }, { threshold: 0.25 });

      observer.observe(heading);
    });
  }

  // ========================================================
  // 2. HERO NAME SLOW REPEATING LETTER-BY-LETTER TYPEWRITER
  // ========================================================
  function initNavBrandTypewriter() {
    const brand = document.getElementById('nav-typed-brand');
    if (!brand || brand._typingStarted) return;
    brand._typingStarted = true;
    const fullText = 'GJD AI World';
    brand.textContent = '';
    let index = 0;
    let deleting = false;

    function typeBrand() {
      if (!deleting) {
        brand.textContent = fullText.slice(0, ++index);
        if (index === fullText.length) {
          deleting = true;
          setTimeout(typeBrand, 1200);
          return;
        }
      } else {
        brand.textContent = fullText.slice(0, --index);
        if (index === 0) {
          deleting = false;
          setTimeout(typeBrand, 350);
          return;
        }
      }
      setTimeout(typeBrand, deleting ? 55 : 95);
    }

    setTimeout(typeBrand, 250);
  }

  function initHeroIntroTypewriter() {
    const items = document.querySelectorAll('.hero-intro-type');
    items.forEach((item, itemIndex) => {
      if (item._heroIntroStarted) return;
      item._heroIntroStarted = true;
      const fullText = item.textContent.replace(/\s+/g, ' ').trim();
      item.textContent = '';
      let index = 0;
      const typeNext = () => {
        if (index >= fullText.length) return;
        item.textContent += fullText[index++];
        setTimeout(typeNext, 28);
      };
      setTimeout(typeNext, itemIndex * 450);
    });
  }

  function initHeroNameTypewriter() {
    const nameTarget = document.getElementById('hero-typed-name');
    if (!nameTarget) return;

    const fullName = "GADDANGI JAMAN DORA";
    let charIdx = 0;
    let isDeleting = false;
    let typeSpeed = 95;

    function loopName() {
      if (isDeleting) {
        nameTarget.textContent = fullName.substring(0, charIdx - 1);
        charIdx--;
        typeSpeed = 55;
      } else {
        nameTarget.textContent = fullName.substring(0, charIdx + 1);
        charIdx++;
        typeSpeed = 110;
      }

      if (!isDeleting && charIdx === fullName.length) {
        // Pause at full name before the next typing cycle.
        typeSpeed = 3800;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        typeSpeed = 700;
      }

      setTimeout(loopName, typeSpeed);
    }

    loopName();

    // Also activate on point/hover for hero name
    const heroNameWrap = document.querySelector('.hero-name');
    if (heroNameWrap) {
      heroNameWrap.addEventListener('mouseenter', () => {
        charIdx = 0;
        isDeleting = false;
      });
    }
  }

  // ========================================================
  // 3. MULTI-COLOR DYNAMIC TYPING FOR SUB-HEADLINE
  // ========================================================
  const typingWords = [
    { text: "Forward Deployed Engineer Learner", colorClass: "type-cyan" },
    { text: "Non-Tech Roots to Future Tech Expert", colorClass: "type-emerald" },
    { text: "Full-Stack Web & Django Developer", colorClass: "type-violet" }
  ];

  function initSubheadlineTypewriter() {
    const typedTarget = document.getElementById('hero-typed-text');
    if (!typedTarget) return;

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 85;

    function typeLoop() {
      const currentObj = typingWords[wordIndex];
      const fullText = currentObj.text;

      typedTarget.className = `dynamic-typed ${currentObj.colorClass}`;

      if (isDeleting) {
        typedTarget.textContent = fullText.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 35;
      } else {
        typedTarget.textContent = fullText.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 75;
      }

      if (!isDeleting && charIndex === fullText.length) {
        typingSpeed = 2200;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % typingWords.length;
        typingSpeed = 400;
      }

      setTimeout(typeLoop, typingSpeed);
    }

    typeLoop();
  }

  // ========================================================
  // 4. DYNAMIC SCROLL BLUR FOR PROFILE COVER (1920x1080)
  // ========================================================
  const coverImg = document.getElementById('profile-cover-img');
  const coverOverlay = document.getElementById('profile-cover-overlay');
  const particleCanvas = document.getElementById('cover-particles-canvas');
  const particleContext = particleCanvas ? particleCanvas.getContext('2d') : null;
  const coverParticles = [];
  let particleFrame = 0;
  let pointerBlur = 0;
  let pointerBlurTimer;

  function resizeParticleCanvas() {
    if (!particleCanvas || !particleContext) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    particleCanvas.width = Math.round(window.innerWidth * ratio);
    particleCanvas.height = Math.round(window.innerHeight * ratio);
    particleContext.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function animateCoverParticles() {
    particleFrame = 0;
    if (!particleCanvas || !particleContext) return;
    particleContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (let i = coverParticles.length - 1; i >= 0; i--) {
      const p = coverParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.018;
      if (p.life <= 0) {
        coverParticles.splice(i, 1);
        continue;
      }
      particleContext.globalAlpha = p.life * 0.72;
      particleContext.fillStyle = p.color;
      particleContext.shadowColor = p.color;
      particleContext.shadowBlur = 9;
      particleContext.beginPath();
      particleContext.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      particleContext.fill();
    }
    particleContext.globalAlpha = 1;
    particleContext.shadowBlur = 0;
    if (coverParticles.length) particleFrame = requestAnimationFrame(animateCoverParticles);
  }

  resizeParticleCanvas();
  window.addEventListener('resize', resizeParticleCanvas, { passive: true });
  window.addEventListener('pointermove', (event) => {
    if (!document.body.classList.contains('profile-cover-effects-ready')) return;
    for (let i = 0; i < 3; i++) {
      coverParticles.push({
        x: event.clientX + (Math.random() - 0.5) * 16,
        y: event.clientY + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -0.35 - Math.random() * 0.9,
        size: 1.5 + Math.random() * 2,
        life: 0.65 + Math.random() * 0.35,
        color: Math.random() > 0.5 ? '#49d6e8' : '#8bdcff'
      });
    }
    if (!particleFrame) particleFrame = requestAnimationFrame(animateCoverParticles);
    pointerBlur = Math.min(1.15, pointerBlur + 0.22);
    handleScrollBlur();
    clearTimeout(pointerBlurTimer);
    pointerBlurTimer = setTimeout(() => {
      pointerBlur = 0;
      handleScrollBlur();
    }, 180);
  }, { passive: true });

  function handleScrollBlur() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const maxScroll = 650;
    const progress = Math.min(scrollY / maxScroll, 1);
    
    const blurAmount = (progress * 2 + pointerBlur).toFixed(2);
    const brightness = (1 - progress * 0.12).toFixed(2);
    const scale = (1.005 + progress * 0.015).toFixed(3);

    if (coverImg) {
      coverImg.style.filter = `blur(${blurAmount}px) brightness(${brightness})`;
      coverImg.style.transform = `scale(${scale})`;
    }

    if (coverOverlay) {
      const baseAlpha = 0.42;
      const addedAlpha = progress * 0.45;
      coverOverlay.style.backgroundColor = `rgba(5, 12, 23, ${(baseAlpha + addedAlpha).toFixed(2)})`;
    }
  }

  window.addEventListener('scroll', handleScrollBlur, { passive: true });
  handleScrollBlur();

  // ========================================================
  // 5. 3D INTERACTIVE CURSOR FOLLOWER
  // ========================================================
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let isCursorVisible = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isCursorVisible) {
      isCursorVisible = true;
      if (cursorDot) cursorDot.style.opacity = '1';
      if (cursorRing) cursorRing.style.opacity = '1';
    }

    if (cursorDot) {
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    }
  });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;

    if (cursorRing) {
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    }

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  const hoverables = 'a, button, .fact-box, .hero-stat-card, .project-card, .cert-card-3d, .learning-card, .timeline-item, .contact-card, .section-heading';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverables)) {
      if (cursorRing) cursorRing.classList.add('cursor-hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverables)) {
      if (cursorRing) cursorRing.classList.remove('cursor-hover');
    }
  });

  // ========================================================
  // 6. 3D CARD ANIMATIONS WITH SMOOTH TRANSITION EFFECTS
  // ========================================================
  function initCard3DTransitions() {
    const cards = document.querySelectorAll(
      '.fact-box, .hero-stat-card, .project-card, .timeline-item, .learning-card, .contact-card, .cert-card-inner'
    );

    cards.forEach(card => {
      let glare = card.querySelector('.card-glare');
      if (!glare) {
        glare = document.createElement('div');
        glare.className = 'card-glare';
        card.appendChild(glare);
      }

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -9;
        const rotateY = ((x - centerX) / centerX) * 9;

        // Apply interactive 3D rotation, scale, and lift
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px) scale3d(1.03, 1.03, 1.03)`;

        const glareX = (x / rect.width) * 100;
        const glareY = (y / rect.height) * 100;
        glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(73, 214, 232, 0.22) 0%, transparent 60%)`;
        glare.style.opacity = '1';
      });

      card.addEventListener('mouseleave', () => {
        // Reset with smooth spring-like cubic-bezier transition
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)';
        card.style.transition = 'transform 0.45s cubic-bezier(0.2, 0.9, 0.3, 1), box-shadow 0.45s ease, border-color 0.4s ease';
        glare.style.opacity = '0';
      });

      card.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
      });
    });
  }

  // ========================================================
  // 7. PROJECT HEADINGS REPEATING TYPEWRITER EFFECT
  // ========================================================
  function initProjectHeadingsRepeatingTypewriter() {
    const projectTitles = document.querySelectorAll('.project-loop-title');

    projectTitles.forEach(titleWrap => {
      const fullText = titleWrap.getAttribute('data-title') || titleWrap.textContent.trim();
      const textSpan = titleWrap.querySelector('.typed-project-heading');
      if (!textSpan) return;

      let charIdx = 0;
      let isDeleting = false;
      let typeSpeed = 85;

      function loopHeading() {
        if (isDeleting) {
          textSpan.textContent = fullText.substring(0, charIdx - 1);
          charIdx--;
          typeSpeed = 40;
        } else {
          textSpan.textContent = fullText.substring(0, charIdx + 1);
          charIdx++;
          typeSpeed = 80;
        }

        if (!isDeleting && charIdx === fullText.length) {
          // Pause at full title for 3.5 seconds
          typeSpeed = 3500;
          isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
          isDeleting = false;
          typeSpeed = 650;
        }

        setTimeout(loopHeading, typeSpeed);
      }

      loopHeading();

      titleWrap.addEventListener('mouseenter', () => {
        charIdx = 0;
        isDeleting = false;
      });
    });
  }

  // ========================================================
  // 8. PROJECT BOTTOM LABELS SEQUENTIAL & POINT TYPING EFFECT
  // ========================================================
  function initProjectBottomLabelsTypewriter() {
    const labelGroups = document.querySelectorAll('.project-bottom-labels, .stack-tags');

    labelGroups.forEach(group => {
      const labels = group.querySelectorAll('.type-label-tag');

      labels.forEach(tag => {
        const fullText = tag.getAttribute('data-label') || tag.textContent.trim();
        tag.setAttribute('data-label', fullText);

        function typeTag() {
          if (tag._isTyping) return;
          tag._isTyping = true;
          tag.textContent = '';
          let cIdx = 0;

          const t = setInterval(() => {
            if (cIdx < fullText.length) {
              tag.textContent = fullText.substring(0, cIdx + 1);
              cIdx++;
            } else {
              clearInterval(t);
              tag.textContent = fullText;
              tag._isTyping = false;
            }
          }, 32);
        }

        // Type only the label the pointer is currently on.
        tag.addEventListener('pointerenter', typeTag);
      });
    });
  }

  function initEducationVerticalMarquee() {
    const viewport = document.querySelector('.education-viewport');
    const track = viewport?.querySelector('.timeline');
    if (!viewport || !track || track.dataset.marqueeReady) return;

    const originals = Array.from(track.children);
    if (!originals.length) return;

    track.dataset.marqueeReady = 'true';
    originals.forEach(card => {
      const clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a, button, [tabindex]').forEach(element => element.tabIndex = -1);
      track.appendChild(clone);
    });

    const updateMarqueeSize = () => {
      const style = getComputedStyle(track);
      const gap = parseFloat(style.rowGap) || 0;
      const groupHeight = originals.reduce((height, card) => height + card.getBoundingClientRect().height, 0)
        + gap * (originals.length - 1);
      const loopDistance = groupHeight + gap;
      viewport.style.height = `${groupHeight}px`;
      track.style.setProperty('--education-loop-distance', `${loopDistance}px`);
    };

    updateMarqueeSize();
    window.addEventListener('resize', updateMarqueeSize, { passive: true });
  }

  // ========================================================
  // 9. INITIALIZATION
  // ========================================================
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initEducationVerticalMarquee();
    initNavBrandTypewriter();
    initHeroIntroTypewriter();
    initHeroNameTypewriter();
    initHeadingLetterTypewriter();
    initSubheadlineTypewriter();
    initCard3DTransitions();
    initProjectHeadingsRepeatingTypewriter();
    initProjectBottomLabelsTypewriter();
  });

  if (document.readyState !== 'loading') {
    initEducationVerticalMarquee();
    initNavBrandTypewriter();
    initHeroIntroTypewriter();
    initHeroNameTypewriter();
    initHeadingLetterTypewriter();
    initSubheadlineTypewriter();
    initCard3DTransitions();
    initProjectHeadingsRepeatingTypewriter();
    initProjectBottomLabelsTypewriter();
  }
})();
