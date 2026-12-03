document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Footer Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // 2. Dark / Light Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  htmlEl.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });

  // 3. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // 4. Typing Effect for Hero Roles
  const roles = [
    'Cloud Infrastructure Architect',
    'DevSecOps & Automation Engineer',
    'Kubernetes Platform Specialist',
    'Site Reliability Engineer (SRE)'
  ];
  const typedRoleEl = document.getElementById('typed-role');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typedRoleEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedRoleEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentRole.length) {
      speed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400;
    }

    setTimeout(typeLoop, speed);
  }
  typeLoop();

  // 5. Interactive Hero Terminal
  const terminalInput = document.getElementById('terminal-input');
  const terminalHistory = document.getElementById('terminal-history');
  const terminalBody = document.getElementById('terminal-body');

  const commands = {
    help: 'Available commands: skills, certs, status, contact, clear',
    skills: 'Cloud: AWS, GCP, Terraform | Containers: K8s, Docker, Helm | Code: Go, Python, Bash',
    certs: 'AWS Solutions Architect Pro, CKA, CompTIA Security+, Terraform Associate',
    status: 'All clusters healthy. Latency: 14ms | Packet Loss: 0.00%',
    contact: 'Email: alex.rivera@sysops-demo.io (or scroll down to send a message)'
  };

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const raw = terminalInput.value.trim();
      const cmd = raw.toLowerCase();
      terminalInput.value = '';

      if (!raw) return;

      if (cmd === 'clear') {
        terminalHistory.innerHTML = '';
        return;
      }

      const cmdLine = document.createElement('div');
      cmdLine.className = 'terminal-line';
      cmdLine.innerHTML = `<span class="t-prompt">alex@prod-cluster:~$</span> ${escapeHTML(raw)}`;

      const outLine = document.createElement('div');
      outLine.className = 'terminal-output';
      outLine.textContent = commands[cmd] || `Command not found: ${raw}. Type 'help' for options.`;

      terminalHistory.appendChild(cmdLine);
      terminalHistory.appendChild(outLine);
      terminalBody.scrollTop = terminalBody.scrollHeight;
    }
  });

  function escapeHTML(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  // 6. Skill Domain Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 7. Project Architecture Modal
  const projectDetails = {
    eks: {
      title: 'Multi-Region Active-Active EKS Platform',
      body: 'Provisioned across us-east-1 and eu-west-1 using modular Terraform. Traffic is routed via AWS Global Accelerator with automated Route53 health checks, Istio mTLS service mesh, and Karpenter spot-instance node autoscaling.',
      metrics: [
        'Availability: 99.995% SLA',
        'Cost Savings: -38% EC2 Spend',
        'Failover Time: < 12 seconds',
        'Deployments: 45+ daily via ArgoCD'
      ]
    },
    vault: {
      title: 'Zero-Trust Secret Rotation Engine',
      body: 'Eliminated static credentials across all staging and production environments. Integrated HashiCorp Vault dynamic secrets with short-lived IAM roles and automated PostgreSQL credential rotation without dropping active connection pools.',
      metrics: [
        'Secret TTL: 24 Hours Max',
        'Workloads Secured: 150+ Pods',
        'Zero-Downtime Rotations: 100%',
        'Audit Compliance: SOC 2 Type II'
      ]
    },
    telemetry: {
      title: 'Unified Telemetry & Incident Auto-Remediation',
      body: 'Replaced three legacy monitoring agents with a single OpenTelemetry Collector daemonset. Built event-driven webhook handlers in Python that automatically cordon unhealthy nodes and capture thread dumps prior to pod restarts.',
      metrics: [
        'MTTR Reduction: -62%',
        'Ingestion Rate: 85k events/sec',
        'Alert Noise Cut: -54%',
        'Retention: 90 Days Hot / 1 Yr Cold'
      ]
    }
  };

  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalMetrics = document.getElementById('modal-metrics');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-project');
      const data = projectDetails[key];
      if (!data) return;

      modalTitle.textContent = data.title;
      modalBody.textContent = data.body;
      modalMetrics.innerHTML = data.metrics.map((m) => `<div>&bull; ${m}</div>`).join('');
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  // 8. Copy Email & Contact Form Validation
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailText = document.getElementById('email-text').textContent;
  const copyFeedback = document.getElementById('copy-feedback');

  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailText);
      copyFeedback.textContent = 'Copied to clipboard!';
      setTimeout(() => (copyFeedback.textContent = ''), 2500);
    } catch {
      copyFeedback.textContent = 'Unable to copy automatically.';
    }
  });

  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      formStatus.style.color = '#ef4444';
      formStatus.textContent = 'Please fill in all fields before transmitting.';
      return;
    }

    formStatus.style.color = 'var(--accent-secondary)';
    formStatus.textContent = `Message transmitted! Thanks ${name}, I will respond shortly.`;
    contactForm.reset();
  });
});
