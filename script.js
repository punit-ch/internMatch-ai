/* =========================================================
   InternMatch AI — Interactions
   ========================================================= */
(function(){
  "use strict";

  /* ---------- Preloader ---------- */
  window.addEventListener("load", () => {
    const pre = document.getElementById("preloader");
    setTimeout(() => pre && pre.classList.add("hidden"), 700);
  });

  /* ---------- Sticky nav ---------- */
  const nav = document.getElementById("mainNav");
  const onScroll = () => {
    if(window.scrollY > 24) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
    backToTop.classList.toggle("visible", window.scrollY > 500);
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  hamburger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  }));

  /* ---------- Theme toggle (session only, respects system preference) ---------- */
  const themeToggle = document.getElementById("themeToggle");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  let currentTheme = prefersDark ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", currentTheme);
  themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
  });

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById("backToTop");
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Animated stat counters ---------- */
  const statNums = document.querySelectorAll(".stat-num");
  const animateCount = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1600;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString("en-IN") + suffix;
      if(progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => statObserver.observe(el));

  /* ---------- Animated insight bars ---------- */
  const insightBars = document.querySelectorAll(".insight-bar");
  const insightObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const bar = entry.target;
        const value = bar.dataset.value;
        const fill = bar.querySelector(".bar-fill");
        requestAnimationFrame(() => { fill.style.width = value + "%"; });
        insightObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });
  insightBars.forEach(el => insightObserver.observe(el));

  /* ---------- Work preference pills ---------- */
  const pills = document.querySelectorAll(".pill-group .pill");
  const workPrefInput = document.getElementById("fWorkPref");
  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      workPrefInput.value = pill.dataset.value;
    });
  });

  /* ---------- Resume upload label ---------- */
  const resumeInput = document.getElementById("fResume");
  const resumeLabel = document.getElementById("fResumeLabel");
  resumeInput.addEventListener("change", () => {
    resumeLabel.textContent = resumeInput.files.length ? resumeInput.files[0].name : "Upload PDF";
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach(item => {
    const btn = item.querySelector(".faq-q");
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(i => i.classList.remove("open"));
      if(!isOpen) item.classList.add("open");
    });
  });

  /* ---------- AI Internship Finder (simulated) ---------- */
  const listingPool = [
    { title: "Software Development Intern", company: "TechNova", skills: ["JavaScript", "React", "Git"], reason: "Strong front-end profile and problem-solving skills." },
    { title: "Data Analyst Intern", company: "DataSpark", skills: ["SQL", "Excel", "Power BI"], reason: "Excellent analytical background and attention to detail." },
    { title: "AI/ML Research Intern", company: "FutureLabs", skills: ["Python", "TensorFlow", "Statistics"], reason: "Coursework and projects align closely with the ML track." },
    { title: "Cloud Engineering Intern", company: "CloudNest", skills: ["AWS", "Docker", "Linux"], reason: "Solid grasp of deployment fundamentals for an entry role." },
    { title: "UI/UX Design Intern", company: "CodeHive", skills: ["Figma", "Prototyping", "User Research"], reason: "Portfolio shows a strong eye for interaction design." },
    { title: "Digital Marketing Intern", company: "ByteWorks", skills: ["SEO", "Content Strategy", "Analytics"], reason: "Communication skills and campaign thinking stand out." },
    { title: "Cyber Security Intern", company: "TechNova", skills: ["Networking", "Linux", "Threat Analysis"], reason: "Foundational security coursework matches the role's scope." },
    { title: "Product Management Intern", company: "FutureLabs", skills: ["Roadmapping", "SQL", "Communication"], reason: "Cross-functional project experience fits a PM track well." },
  ];

  const finderForm = document.getElementById("finderForm");
  const finderResults = document.getElementById("finderResults");
  const analyzeBtn = document.getElementById("analyzeBtn");

  function scoreListing(skillsInput, industry){
    const userSkills = skillsInput.toLowerCase().split(",").map(s => s.trim()).filter(Boolean);
    let base = 78;
    listingPool.forEach(() => {}); // no-op to keep structure explicit
    return { userSkills, base };
  }

  finderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    analyzeBtn.classList.add("is-loading");
    analyzeBtn.disabled = true;

    const skillsVal = document.getElementById("fSkills").value;
    const { userSkills } = scoreListing(skillsVal, document.getElementById("fIndustry").value);

    setTimeout(() => {
      analyzeBtn.classList.remove("is-loading");
      analyzeBtn.disabled = false;

      const picks = [...listingPool]
        .map(listing => {
          const overlap = listing.skills.filter(s => userSkills.some(us => us && s.toLowerCase().includes(us))).length;
          const score = Math.min(98, 74 + overlap * 7 + Math.floor(Math.random() * 6));
          return { ...listing, score };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 6);

      finderResults.innerHTML = `
        <div class="results-grid">
          ${picks.map(p => `
            <div class="result-card">
              <div class="result-top">
                <div>
                  <div class="result-title">${p.title}</div>
                  <div class="result-company">${p.company}</div>
                </div>
                <div class="result-score">${p.score}%</div>
              </div>
              <div class="result-skills">${p.skills.map(s => `<span>${s}</span>`).join("")}</div>
              <p class="result-reason">${p.reason}</p>
            </div>
          `).join("")}
        </div>
      `;
      finderResults.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 1400);
  });

  /* ---------- Newsletter + Contact forms (simulated) ---------- */
  const newsletterForm = document.getElementById("newsletterForm");
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = newsletterForm.querySelector("button");
    const original = btn.textContent;
    btn.textContent = "Subscribed ✓";
    newsletterForm.reset();
    setTimeout(() => { btn.textContent = original; }, 2400);
  });

  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector("button");
    const original = btn.textContent;
    btn.textContent = "Message Sent ✓";
    contactForm.reset();
    setTimeout(() => { btn.textContent = original; }, 2400);
  });

})();