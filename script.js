document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Hero Typewriter Role Cycler
  const typewriterEl = document.getElementById("typewriter");
  if (typewriterEl) {
    const roles = [
      "AI-Enabled Healthcare IT (Per Scholas)",
      "CompTIA A+ Prep -> Cybersecurity Next",
      "Custom Gaming PC Builds & Diagnostics",
      "Public Records Data & Lead Automation",
      "Multilingual Technical Support (4 Languages)"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const current = roles[roleIndex];
      if (isDeleting) {
        typewriterEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typewriterEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? 35 : 70;
      if (!isDeleting && charIndex === current.length) {
        delay = 1900;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 350;
      }
      setTimeout(typeEffect, delay);
    }
    typeEffect();
  }

  // 3. Working Skill Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");
  const filterStatus = document.getElementById("filter-status");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selected = btn.getAttribute("data-filter");
      let visibleCount = 0;

      skillCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const match = selected === "all" || category === selected;
        card.classList.toggle("is-hidden", !match);
        if (match) visibleCount++;
      });

      if (filterStatus) {
        filterStatus.textContent =
          selected === "all"
            ? `Showing all ${visibleCount} skill areas`
            : `Showing: ${btn.textContent} (${visibleCount})`;
      }
    });
  });

  // 4. Interactive Project Details Modal
  const projectData = {
    leads: {
      tag: "Data Gathering & Automation",
      title: "County Public Records B2B Lead Pipeline",
      desc: "Built an end-to-end data collection and outreach workflow using public municipal and county records.",
      bullets: [
        "Submitted formal public records (OPRA) requests to county and municipal offices for commercial building permit logs and site plan approvals.",
        "Extracted, cleaned, and organized raw permit records into structured tracking tables in Google Sheets.",
        "Connected the cleaned dataset to automated outreach campaigns using GMass."
      ]
    },
    pcbuild: {
      tag: "Custom Hardware Build",
      title: "Custom Gaming PC Assembly & Optimization",
      desc: "Planned, built, and configured a custom gaming PC from individual components.",
      bullets: [
        "Verified hardware compatibility across CPU, motherboard, RAM, GPU, storage, and power supply.",
        "Completed full physical assembly, thermal paste application, airflow routing, and clean cable management.",
        "Configured UEFI/BIOS settings, installed OS and drivers, and validated system stability under load."
      ]
    },
    hardware: {
      tag: "IT Support & Diagnostics",
      title: "Precision Hardware & Endpoint Servicing Guide",
      desc: "Documented technician driver kits, screw standards, and safe hardware disassembly practices.",
      bullets: [
        "Cataloged 15 precision bit types including Phillips, Torx, Security Torx, JIS, Pentalobe, Tri-wing, and Tri-point.",
        "Mapped specific fasteners to laptops, mobile devices, and desktop chassis repairs.",
        "Standardized ESD precautions and screw-mapping steps for repeatable endpoint maintenance."
      ]
    },
    portfolio: {
      tag: "Frontend & Version Control",
      title: "GitHub Pages Interactive IT Portfolio",
      desc: "Designed and deployed a three-file web application hosted on GitHub Pages.",
      bullets: [
        "Separated structure (index.html), visual styling (style.css), and interactivity (script.js).",
        "Implemented category filtering, modal inspection dialogs, and an integrated email contact form.",
        "Built an HTML5 Canvas particle network that reacts to cursor movement."
      ]
    }
  };

  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");

  document.querySelectorAll(".detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const info = projectData[btn.getAttribute("data-project")];
      if (!info || !modal) return;

      document.getElementById("modal-tag").textContent = info.tag;
      document.getElementById("modal-title").textContent = info.title;
      document.getElementById("modal-desc").textContent = info.desc;

      const bulletList = document.getElementById("modal-bullets");
      bulletList.innerHTML = info.bullets.map((item) => `<li>${item}</li>`).join("");

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  if (modal && modalClose) {
    modalClose.addEventListener("click", () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
      }
    });
  }

  // 5. Fallback "Open in Email App" Button -> morgrem@gmail.com
  const mailtoBtn = document.getElementById("mailto-btn");
  if (mailtoBtn) {
    mailtoBtn.addEventListener("click", () => {
      const contact = (document.getElementById("contact-info")?.value || "").trim();
      const subject = (document.getElementById("contact-subject")?.value || "").trim() || "Portfolio Inquiry";
      const message = (document.getElementById("contact-message")?.value || "").trim();
      const bodyText = contact ? `From: ${contact}\n\n${message}` : message;

      window.location.href = `mailto:morgrem@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    });
  }

  // 6. Cursor-Reactive Cyber Constellation Canvas
  const canvas = document.getElementById("network-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width, height, nodes;
    const mouse = { x: null, y: null };

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener("mouseleave", () => {
      mouse.x = null;
      mouse.y = null;
    });

    function initCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(60, Math.floor((width * height) / 20000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 1.1
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.7)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(168, 85, 247, ${0.24 * (1 - dist / 135)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (mDist < 160) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.42 * (1 - mDist / 160)})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", initCanvas);
    initCanvas();
    draw();
  }
});
