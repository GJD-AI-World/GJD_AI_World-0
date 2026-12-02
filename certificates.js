/**
 * Certificates Module - GJD_AI_World Portfolio
 * Manages certificate rendering, interactive modal view, 3D card tilt, tech stack tags,
 * right-to-left continuous moving marquee, and learning journey details.
 */

const certificatesData = [
  {
    id: "cert-01",
    title: "TechA Front End Development Foundation Certification",
    type: "Certificate of Achievement",
    category: "frontend",
    issuer: "Infosys Springboard",
    organization: "Infosys Limited",
    signatory: "Satheesha B. Nanjappa",
    signatoryRole: "Senior Vice President and Head, Education, Training and Assessment",
    partnerInstitution: "Arohan Institution (Pedabayalu Campus) & Fynity",
    completionDate: "November 24, 2026",
    issueDate: "Tuesday, November 24, 2026",
    image: "assets/certificates/techa-frontend-foundation.jpg",
    pdf: "assets/certificates/Infosys02.pdf",
    verifyUrl: "https://verify.onwingspan.com",
    techStacks: ["HTML5", "CSS3", "JavaScript", "Web Architecture", "Frontend Foundations"],
    skills: [
      "Core Frontend Architecture & Engineering",
      "Semantic HTML & Modern CSS Layouts",
      "DOM Manipulation & Client-Side Logic",
      "Industry Standard Best Practices & Code Structuring",
      "Cross-Browser Compatibility & Web Performance"
    ],
    journeyImportance: "Validates core front-end engineering proficiency under Infosys Springboard's rigorous standards. Marked a major leap in my transformation from non-tech beginnings into building structured, production-ready web interfaces."
  },
  {
    id: "cert-02",
    title: "Mastering Django Web Development",
    type: "Course Completion Certificate",
    category: "backend",
    issuer: "Infosys Springboard",
    organization: "Infosys Limited",
    signatory: "Satheesha B. Nanjappa",
    signatoryRole: "Senior Vice President and Head, Education, Training and Assessment",
    partnerInstitution: "Arohan Institution (Pedabayalu Campus) & Fynity",
    completionDate: "November 17, 2026",
    issueDate: "Thursday, November 19, 2026",
    image: "assets/certificates/mastering-django-web.jpg",
    pdf: null,
    verifyUrl: "https://verify.onwingspan.com",
    techStacks: ["Python", "Django", "MVT Architecture", "ORM", "SQLite / PostgreSQL", "REST APIs"],
    skills: [
      "Backend Architecture with Django & Python",
      "Model-View-Template (MVT) Implementation",
      "Object-Relational Mapping (ORM) & Database Modeling",
      "User Authentication, Security & Session Management",
      "Full-Stack Web Application Deployment"
    ],
    journeyImportance: "Mastering Django expanded my engineering horizon from client-side interfaces to powerful, database-backed web architectures. This directly powered the backend implementation of the YTC Students Attendence portal at Arohan Institution, Pedabayalu."
  },
  {
    id: "cert-03",
    title: "Responsive Web Development with HTML5, CSS3, JavaScript",
    type: "Course Completion Certificate",
    category: "responsive",
    issuer: "Infosys Springboard",
    organization: "Infosys Limited",
    signatory: "Satheesha B. Nanjappa",
    signatoryRole: "Senior Vice President and Head, Education, Training and Assessment",
    partnerInstitution: "Arohan Institution (Pedabayalu Campus) & Fynity",
    completionDate: "November 21, 2026",
    issueDate: "Monday, November 23, 2026",
    image: "assets/certificates/responsive-web-html-css-js.jpg",
    pdf: "assets/certificates/Infosys04.pdf",
    verifyUrl: "https://verify.onwingspan.com",
    techStacks: ["HTML5", "CSS3", "JavaScript (ES6+)", "Media Queries", "UI/UX Dynamics"],
    skills: [
      "Multi-Device Adaptive Layouts (Mobile, Tablet, Desktop)",
      "Modern JavaScript Event Listeners & Interactive Animations",
      "Dynamic UI State Transitions & Micro-Interactions",
      "CSS Flexbox, Grid & Media Breakpoint Strategy",
      "Touch & Mouse Fluid Usability"
    ],
    journeyImportance: "Bridged static web fundamentals with dynamic interactive programming, giving me the practical toolkit to create 3D interactive, responsive web applications that feel fluid across any screen size from mobile up to 1920x1080 screens."
  },
  {
    id: "cert-04",
    title: "Beginning Responsive Web Development with HTML and CSS",
    type: "Course Completion Certificate",
    category: "responsive",
    issuer: "Infosys Springboard",
    organization: "Infosys Limited",
    signatory: "Satheesha B. Nanjappa",
    signatoryRole: "Senior Vice President and Head, Education, Training and Assessment",
    partnerInstitution: "Arohan Institution (Pedabayalu Campus) & Fynity",
    completionDate: "November 21, 2026",
    issueDate: "Monday, November 23, 2026",
    image: "assets/certificates/beginning-responsive-web.jpg",
    pdf: "assets/certificates/Infosys03.pdf",
    verifyUrl: "https://verify.onwingspan.com",
    techStacks: ["HTML5", "CSS3", "CSS Grid", "Flexbox", "Viewport Metas"],
    skills: [
      "Responsive Fluid Grid Principles",
      "Flexible Media, Images & Containers",
      "CSS Box Model Mastery & Precise Spacing",
      "Modern Mobile-First CSS Methodologies",
      "Clean Code Separation & Semantic Architecture"
    ],
    journeyImportance: "Formed my core foundation in responsive design theory and practical stylesheet craft. It trained me to think in fluid proportion systems rather than rigid pixels, ensuring digital experiences look natural on any device."
  },
  {
    id: "cert-05",
    title: "Practical HTML and CSS",
    type: "Course Completion Certificate",
    category: "frontend",
    issuer: "Infosys Springboard",
    organization: "Infosys Limited",
    signatory: "Satheesha B. Nanjappa",
    signatoryRole: "Senior Vice President and Head, Education, Training and Assessment",
    partnerInstitution: "Arohan Institution (Pedabayalu Campus) & Fynity",
    completionDate: "November 21, 2026",
    issueDate: "Monday, November 23, 2026",
    image: "assets/certificates/practical-html-css.jpg",
    pdf: "assets/certificates/Infosys01.pdf",
    verifyUrl: "https://verify.onwingspan.com",
    techStacks: ["Semantic HTML", "CSS Styling", "Typography", "Form Elements", "W3C Standards"],
    skills: [
      "Semantic HTML Element Hierarchy",
      "CSS Selectors, Cascade & Specificity Rules",
      "Accessible Forms, Tables & Text Formatting",
      "Clean Source Code Organization & Debugging",
      "Web Content Accessibility Basics"
    ],
    journeyImportance: "The foundational bedrock of my web development journey. This course instilled discipline in writing semantic, accessible, and high-performance HTML/CSS before advancing into complex application frameworks."
  }
];

function initCertificates() {
  renderCertificatesGrid(certificatesData);
  setupFilterControls();
  setupCertificateModal();
}

function renderCertificatesGrid(items) {
  const container = document.getElementById("certificates-container");
  if (!container) return;

  container.innerHTML = items.map((cert, index) => `
    <article class="cert-card-3d" data-id="${cert.id}" data-category="${cert.category}">
      <div class="cert-card-inner">
        <div class="cert-card-glare"></div>
        <div class="cert-header">
          <div class="cert-badge-group">
            <span class="cert-tag issuer-tag">${cert.issuer}</span>
            <span class="cert-tag cat-tag">${cert.type}</span>
          </div>
          <span class="cert-number">#0${index + 1}</span>
        </div>

        <div class="cert-preview-wrap" onclick="openCertificateModal('${cert.id}')">
          <img src="${cert.image}" alt="${cert.title}" loading="lazy" class="cert-thumb">
          <div class="cert-overlay-action">
            <span class="view-pill"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg> Inspect Certificate</span>
          </div>
        </div>

        <div class="cert-body">
          <h3 class="cert-title">${cert.title}</h3>
          
          <div class="cert-meta">
            <div class="cert-meta-item">
              <span class="meta-label">COMPLETED</span>
              <span class="meta-val">${cert.completionDate}</span>
            </div>
            <div class="cert-meta-item">
              <span class="meta-label">SIGNATORY</span>
              <span class="meta-val">${cert.signatory}</span>
            </div>
          </div>

          <div class="cert-journey-snippet">
            <span class="journey-label"><span class="journey-dot"></span> LEARNING JOURNEY IMPACT</span>
            <p>${cert.journeyImportance}</p>
          </div>

          <div class="cert-skills-section">
            <span class="skills-label">PROFESSIONAL SKILLS GAINED</span>
            <ul class="skills-list">
              ${cert.skills.slice(0, 3).map(skill => `<li><span>✓</span> ${skill}</li>`).join('')}
            </ul>
          </div>

          <div class="cert-footer">
            <div class="cert-stacks">
              ${cert.techStacks.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
            
            <div class="cert-actions">
              <button type="button" class="btn-cert-detail" onclick="openCertificateModal('${cert.id}')">
                Read more ↗
              </button>
              ${cert.pdf ? `<a href="${cert.pdf}" target="_blank" rel="noreferrer" class="btn-cert-pdf" title="Download Official PDF">PDF ↗</a>` : ''}
            </div>
          </div>

          <div class="cert-funder-tag">
            <span class="partner-text">Institutional Partner: <strong>${cert.partnerInstitution}</strong></span>
          </div>
        </div>
      </div>
    </article>
  `).join('');

  // Duplicate the set so the horizontal certificate track can loop smoothly.
  const originals = Array.from(container.children);
  originals.forEach(card => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('a, button, [tabindex]').forEach(element => element.tabIndex = -1);
    container.appendChild(clone);
  });

  attach3DTiltToCards();
}

function setupFilterControls() {
  const filterBtns = document.querySelectorAll(".cert-filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");

      if (filter === "all") {
        renderCertificatesGrid(certificatesData);
      } else {
        const filtered = certificatesData.filter(c => c.category === filter);
        renderCertificatesGrid(filtered);
      }
    });
  });
}

function attach3DTiltToCards() {
  const cards = document.querySelectorAll(".cert-card-3d");
  
  cards.forEach(card => {
    const inner = card.querySelector(".cert-card-inner");
    const glare = card.querySelector(".cert-card-glare");
    if (!inner) return;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      inner.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px) scale3d(1.025, 1.025, 1.025)`;

      if (glare) {
        const glareX = (x / rect.width) * 100;
        const glareY = (y / rect.height) * 100;
        glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(73, 214, 232, 0.2) 0%, transparent 65%)`;
        glare.style.opacity = "1";
      }
    });

    card.addEventListener("mouseleave", () => {
      inner.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)";
      inner.style.transition = "transform 0.45s cubic-bezier(0.2, 0.9, 0.3, 1)";
      if (glare) glare.style.opacity = "0";
    });

    card.addEventListener("mouseenter", () => {
      inner.style.transition = "none";
    });
  });
}

// Modal handling
let currentModalId = null;

function setupCertificateModal() {
  const modal = document.getElementById("cert-modal");
  const closeBtn = document.getElementById("cert-modal-close");
  const backdrop = document.getElementById("cert-modal-backdrop");

  if (!modal) return;

  const closeModal = () => {
    modal.classList.remove("active");
    document.body.style.overflow = "";
    currentModalId = null;
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (backdrop) backdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
}

function openCertificateModal(id) {
  const cert = certificatesData.find(c => c.id === id);
  if (!cert) return;

  currentModalId = id;
  const modal = document.getElementById("cert-modal");
  if (!modal) return;

  const modalImg = document.getElementById("modal-cert-img");
  const modalTitle = document.getElementById("modal-cert-title");
  const modalType = document.getElementById("modal-cert-type");
  const modalIssuer = document.getElementById("modal-cert-issuer");
  const modalDate = document.getElementById("modal-cert-date");
  const modalSignatory = document.getElementById("modal-cert-signatory");
  const modalPartner = document.getElementById("modal-cert-partner");
  const modalJourney = document.getElementById("modal-cert-journey");
  const modalSkills = document.getElementById("modal-cert-skills");
  const modalTech = document.getElementById("modal-cert-tech");
  const modalPdfBtn = document.getElementById("modal-cert-pdf-btn");
  const modalVerifyLink = document.getElementById("modal-cert-verify-link");

  if (modalImg) modalImg.src = cert.image;
  if (modalTitle) modalTitle.textContent = cert.title;
  if (modalType) modalType.textContent = cert.type;
  if (modalIssuer) modalIssuer.textContent = `${cert.issuer} (${cert.organization})`;
  if (modalDate) modalDate.textContent = cert.completionDate;
  if (modalSignatory) modalSignatory.textContent = `${cert.signatory} — ${cert.signatoryRole}`;
  if (modalPartner) modalPartner.textContent = cert.partnerInstitution;
  if (modalJourney) modalJourney.textContent = cert.journeyImportance;

  if (modalSkills) {
    modalSkills.innerHTML = cert.skills.map(s => `<li><span class="skill-tick">✔</span> ${s}</li>`).join('');
  }

  if (modalTech) {
    modalTech.innerHTML = cert.techStacks.map(t => `<span class="tech-tag">${t}</span>`).join('');
  }

  if (modalPdfBtn) {
    if (cert.pdf) {
      modalPdfBtn.href = cert.pdf;
      modalPdfBtn.style.display = "inline-flex";
    } else {
      modalPdfBtn.style.display = "none";
    }
  }

  if (modalVerifyLink) {
    modalVerifyLink.href = cert.verifyUrl;
  }

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCertificates);
} else {
  initCertificates();
}
