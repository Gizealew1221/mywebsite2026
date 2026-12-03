(() => {
  "use strict";

  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  const storageKey = "gizealew-theme";

  /* 1. Theme Toggle */
  const savedTheme = localStorage.getItem(storageKey);
  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  }
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem(storageKey, root.dataset.theme);
  });

  /* 2. Mobile Navigation Menu */
  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  /* 3. Active Nav Link on Scroll */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  window.addEventListener("scroll", () => {
    let current = "home";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 130) {
        current = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  }, { passive: true });

  /* 4. Scroll Reveal */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  /* 5. Footer Year & Email Copy */
  document.getElementById("current-year").textContent = new Date().getFullYear();

  const copyBtn = document.getElementById("copy-email");
  copyBtn.addEventListener("click", async () => {
    const labelSpan = copyBtn.querySelector("span") || copyBtn;
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      labelSpan.textContent = "Copied";
      setTimeout(() => { labelSpan.textContent = "Copy"; }, 2000);
    } catch {
      labelSpan.textContent = "Email ready";
    }
  });

  /* 6. Contact Form (Mailto) */
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const scope = document.getElementById("project-scope").value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${scope}`);
    window.location.href = `mailto:gizealewtefera1992@gmail.com?subject=${subject}&body=${body}`;
    formStatus.textContent = "Opening your email app with your message draft.";
  });

  /* 7. Selected Projects Data & Filtering */
  const projects = [
    {
      filter: "Power BI",
      category: "Datheon Internship",
      title: "Corporate Financial Telemetry & Variance Dashboard",
      summary: "Income statement modeling from Gross Sales to Net Profit with actual-vs-budget variance and scenario sliders.",
      image: "assets/Images/Powr%20BI-Cover.jpg",
      problem: "Finance teams needed a unified view of budget variances across regions and cost centers without manual spreadsheet consolidation.",
      method: "Built a star-schema model in Power BI with dynamic DAX variance measures and waterfall erosion visuals.",
      insights: "Identified top cost-center overruns and isolated high-margin regional segments driving net income growth.",
      recommendation: "Reallocate Q4 marketing spend toward high-margin regions and enforce monthly variance alerts.",
      tools: ["Power BI", "DAX", "Financial Modeling"],
      code: "https://github.com/gizealew1992"
    },
    {
      filter: "Power BI",
      category: "Datheon Internship",
      title: "Executive Sales & Profitability Overview",
      summary: "Interactive retail sales dashboard tracking YoY revenue, category margins, and regional performance.",
      image: "assets/Images/Powr%20BI-Cover.jpg",
      problem: "Leadership lacked quick visibility into which product lines were generating volume versus actual profit.",
      method: "Cleaned transactional records in Power Query and designed drill-through KPI cards and regional slicers.",
      insights: "Technology led profit contribution while heavily discounted Furniture items dragged down overall margin.",
      recommendation: "Cap discretionary discounts at 15% on low-margin sub-categories.",
      tools: ["Power BI", "Power Query", "KPI Design"],
      code: "https://github.com/gizealew1992"
    },
    {
      filter: "Power BI",
      category: "Datheon Internship",
      title: "Customer Churn & Retention Dashboard",
      summary: "Cohort retention and churn analytics identifying high-risk customer windows and loyalty drivers.",
      image: "assets/Images/Task3.png",
      problem: "Customer attrition was rising in the first 60 days without clear visibility into root causes.",
      method: "Structured monthly customer cohorts and segmented churn rates by account tier and tenure.",
      insights: "SMB accounts experienced the sharpest drop-off between Month 1 and Month 2 due to onboarding friction.",
      recommendation: "Introduce structured 30-day onboarding check-ins for new SMB accounts.",
      tools: ["Power BI", "Cohort Analysis", "Retention"],
      code: "https://github.com/gizealew1992"
    },
    {
      filter: "Power BI",
      category: "Aviation Analytics",
      title: "Airline Fleet, Passenger & Fuel Efficiency Dashboard",
      summary: "Operational BI report monitoring load factors, route profitability, and fuel burn across fleet types.",
      image: "",
      problem: "Operations teams needed to benchmark route efficiency and fuel consumption across aircraft models.",
      method: "Integrated flight logs and passenger manifests into Power BI with route-level efficiency DAX metrics.",
      insights: "Highlighted underperforming short-haul routes and aircraft assignments with above-average fuel burn.",
      recommendation: "Optimize aircraft-to-route matching during off-peak travel windows.",
      tools: ["Power BI", "DAX", "Operations Analytics"],
      code: "https://github.com/gizealew1992"
    },
    {
      filter: "Python & ML",
      category: "Financial Risk",
      title: "Credit Risk & Probability of Default Pipeline",
      summary: "Machine learning pipeline in Python estimating borrower default risk with clear feature importance.",
      image: "",
      problem: "Manual credit screening was slow and inconsistent across borrower risk profiles.",
      method: "Built a scikit-learn classification pipeline with cross-validation, ROC-AUC evaluation, and feature scaling.",
      insights: "Debt-to-income ratio and payment history emerged as the strongest predictors of default.",
      recommendation: "Deploy tiered risk scoring to automate low-risk approvals and flag high-risk applications.",
      tools: ["Python", "scikit-learn", "Pandas"],
      code: "https://github.com/gizealew1992"
    },
    {
      filter: "Python & ML",
      category: "Quantitative Finance",
      title: "Multi-Timeframe Market Volatility Backtester",
      summary: "Python and MetaTrader 5 backtesting pipeline evaluating price-action strategies across forex and indices.",
      image: "assets/mt5-strategy-kpis.png",
      problem: "Manual strategy testing introduced bias and lacked standardized drawdown and Sharpe metrics.",
      method: "Automated historical OHLC extraction via MT5 Python API and vectorized trade simulation in Pandas.",
      insights: "Filtering entries by higher-timeframe volatility regimes significantly reduced maximum drawdown.",
      recommendation: "Apply strict volatility filters and fixed fractional position sizing before live deployment.",
      tools: ["Python", "MetaTrader 5", "NumPy"],
      code: "https://github.com/gizealew1992"
    },
    {
      filter: "STATA & Research",
      category: "Econometrics & Evaluation",
      title: "Survey Data Pipeline & Econometric Impact Evaluation",
      summary: "End-to-end survey validation and regression modeling measuring organizational and project outcomes.",
      image: "",
      problem: "Field survey datasets required rigorous cleaning and statistical testing to support policy decisions.",
      method: "Designed ODK/Kobo forms, ran automated validation checks, and estimated regression models in STATA and SPSS.",
      insights: "Quantified statistically significant links between knowledge management adoption and team performance.",
      recommendation: "Standardize digital knowledge workflows and track quarterly adoption KPIs.",
      tools: ["STATA", "SPSS", "Econometrics"],
      code: "https://github.com/gizealew1992"
    }
  ];

  const projectGrid = document.getElementById("project-grid");
  const projectModal = document.getElementById("project-modal");
  const pmCategory = document.getElementById("pm-category");
  const pmTitle = document.getElementById("pm-title");
  const pmBody = document.getElementById("pm-body");

  function renderProjects(filter = "All") {
    const items = filter === "All" ? projects : projects.filter((p) => p.filter === filter);
    projectGrid.innerHTML = items.map((p, idx) => `
      <article class="project-card" data-pidx="${projects.indexOf(p)}" tabindex="0" role="button">
        <span class="project-cat">${p.category}</span>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="tag-row">${p.tools.map((t) => `<span>${t}</span>`).join("")}</div>
        <span class="project-link-text">Read Case Study</span>
      </article>
    `).join("");

    projectGrid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(projects[Number(card.dataset.pidx)]);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    });
  }

  function openProjectModal(p) {
    pmCategory.textContent = p.category;
    pmTitle.textContent = p.title;
    pmBody.innerHTML = `
      ${p.image ? `<img class="case-img" src="${p.image}" alt="${p.title}">` : ""}
      <p style="margin:0;color:var(--text-muted);">${p.summary}</p>
      <div class="case-grid">
        <div class="case-block"><h4>Problem</h4><p>${p.problem}</p></div>
        <div class="case-block"><h4>Methodology</h4><p>${p.method}</p></div>
        <div class="case-block"><h4>Key Insights</h4><p>${p.insights}</p></div>
        <div class="case-block"><h4>Recommendation</h4><p>${p.recommendation}</p></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
        <div class="tag-row" style="padding:0;margin:0;">${p.tools.map((t) => `<span>${t}</span>`).join("")}</div>
        ${p.code ? `<a class="btn btn-outline" href="${p.code}" target="_blank" rel="noopener noreferrer">View on GitHub</a>` : ""}
      </div>
    `;
    projectModal.classList.add("is-open");
    projectModal.setAttribute("aria-hidden", "false");
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });
  renderProjects("All");

  /* 8. Interactive Datheon Dashboards (Chart.js) */
  const activeCharts = [];
  function destroyCharts() {
    while (activeCharts.length) {
      const c = activeCharts.pop();
      if (c) c.destroy();
    }
  }

  function chartColors() {
    const light = root.dataset.theme === "light";
    return {
      text: light ? "#334155" : "#94a3b8",
      grid: light ? "rgba(15,23,42,0.08)" : "rgba(148,163,184,0.12)"
    };
  }

  function initMiniCharts() {
    if (typeof Chart === "undefined") return;
    const opts = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      scales: { x: { display: false }, y: { display: false } }
    };

    new Chart(document.getElementById("mini-eda"), {
      type: "bar",
      data: { labels: ["Phones", "Chairs", "Storage", "Tables", "Binders"], datasets: [{ data: [330, 328, 224, 207, 203], backgroundColor: ["#3b82f6", "#60a5fa", "#38bdf8", "#f97316", "#10b981"], borderRadius: 4 }] },
      options: opts
    });
    new Chart(document.getElementById("mini-pbi"), {
      type: "line",
      data: { labels: ["J", "F", "M", "A", "M", "J", "J", "A"], datasets: [{ data: [42, 48, 55, 51, 64, 72, 69, 85], borderColor: "#f2c811", backgroundColor: "rgba(242,200,17,0.15)", fill: true, tension: 0.35, pointRadius: 0 }] },
      options: opts
    });
    new Chart(document.getElementById("mini-cohort"), {
      type: "line",
      data: { labels: ["M0", "M1", "M2", "M3", "M4", "M5"], datasets: [{ data: [100, 74, 62, 55, 49, 46], borderColor: "#f97316", backgroundColor: "rgba(249,115,22,0.15)", fill: true, tension: 0.3, pointRadius: 2 }] },
      options: opts
    });
    new Chart(document.getElementById("mini-finance"), {
      type: "bar",
      data: {
        labels: ["Q1", "Q2", "Q3", "Q4"],
        datasets: [
          { data: [12.4, 14.1, 15.8, 18.2], backgroundColor: "#3b82f6", borderRadius: 4 },
          { data: [2.8, 3.3, 3.9, 4.7], backgroundColor: "#10b981", borderRadius: 4 }
        ]
      },
      options: opts
    });
  }

  const dashModal = document.getElementById("dash-modal");
  const dmHeader = document.getElementById("dm-header");
  const dmTitle = document.getElementById("dm-title");
  const dmSub = document.getElementById("dm-subtitle");
  const dmBody = document.getElementById("dm-body");

  const edaData = {
    All: { sales: "$2.30M", profit: "$286.4K", margin: "12.5%", orders: "9,994", subs: ["Phones", "Chairs", "Storage", "Tables", "Binders"], rev: [330, 328, 224, 207, 203], prof: [44.5, 26.6, 21.3, -17.7, 30.2], insight: "Discounts above 20% consistently push Furniture (especially Tables) into negative profit margins despite strong sales volume." },
    Technology: { sales: "$836.2K", profit: "$145.5K", margin: "17.4%", orders: "1,847", subs: ["Phones", "Machines", "Accessories", "Copiers"], rev: [330, 189, 167, 150], prof: [44.5, 3.4, 41.9, 55.6], insight: "Copiers and Accessories deliver the strongest margins in Technology with minimal discounting." },
    Furniture: { sales: "$742.0K", profit: "$18.5K", margin: "2.5%", orders: "2,121", subs: ["Chairs", "Tables", "Bookcases", "Furnishings"], rev: [328, 207, 115, 92], prof: [26.6, -17.7, -3.5, 13.1], insight: "Furniture carries the lowest margin (2.5%) due to heavy discounting on Tables and Bookcases." },
    "Office Supplies": { sales: "$719.0K", profit: "$122.5K", margin: "17.0%", orders: "6,026", subs: ["Storage", "Binders", "Appliances", "Paper"], rev: [224, 203, 108, 78], prof: [21.3, 30.2, 18.1, 34.1], insight: "Paper and Binders generate steady, high-margin repeat orders across all segments." }
  };

  function renderEDA(cat = "All") {
    destroyCharts();
    const d = edaData[cat];
    const c = chartColors();
    dmHeader.classList.remove("is-pbi");
    dmSub.textContent = "Datheon Internship: Python & Pandas";
    dmTitle.textContent = "Superstore Exploratory Data Analysis";
    dmBody.innerHTML = `
      ${buildTabBar("eda", "dashboard")}
      <div class="controls-bar">
        <label>Category:
          <select id="eda-cat">
            <option value="All" ${cat === "All" ? "selected" : ""}>All Categories</option>
            <option value="Technology" ${cat === "Technology" ? "selected" : ""}>Technology</option>
            <option value="Furniture" ${cat === "Furniture" ? "selected" : ""}>Furniture</option>
            <option value="Office Supplies" ${cat === "Office Supplies" ? "selected" : ""}>Office Supplies</option>
          </select>
        </label>
      </div>
      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Total Sales</div><div class="kpi-value">${d.sales}</div><div class="kpi-delta up">+14.2% YoY</div></div>
        <div class="kpi-card"><div class="kpi-label">Net Profit</div><div class="kpi-value">${d.profit}</div><div class="kpi-delta up">+8.6% YoY</div></div>
        <div class="kpi-card"><div class="kpi-label">Profit Margin</div><div class="kpi-value">${d.margin}</div><div class="kpi-delta ${parseFloat(d.margin) < 5 ? "down" : "up"}">Target: 12.0%</div></div>
        <div class="kpi-card"><div class="kpi-label">Orders</div><div class="kpi-value">${d.orders}</div><div class="kpi-delta up">Avg 3.8 items</div></div>
      </div>
      <div class="charts-row">
        <div class="chart-box"><h4>Sales vs. Profit by Sub-Category ($K)</h4><div class="chart-canvas-wrap"><canvas id="c-eda-1"></canvas></div></div>
        <div class="chart-box"><h4>Discount Tier vs. Avg Margin (%)</h4><div class="chart-canvas-wrap"><canvas id="c-eda-2"></canvas></div></div>
      </div>
      <div class="insight-banner"><strong>Key Finding:</strong> ${d.insight}</div>
    `;
    bindTabBar("eda");
    document.getElementById("eda-cat").addEventListener("change", (e) => renderEDA(e.target.value));
    activeCharts.push(new Chart(document.getElementById("c-eda-1"), {
      type: "bar",
      data: { labels: d.subs, datasets: [{ label: "Sales ($K)", data: d.rev, backgroundColor: "#3b82f6", borderRadius: 4 }, { label: "Profit ($K)", data: d.prof, backgroundColor: d.prof.map((v) => v < 0 ? "#ef4444" : "#10b981"), borderRadius: 4 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: c.text } } }, scales: { x: { ticks: { color: c.text }, grid: { display: false } }, y: { ticks: { color: c.text }, grid: { color: c.grid } } } }
    }));
    activeCharts.push(new Chart(document.getElementById("c-eda-2"), {
      type: "line",
      data: { labels: ["0%", "10%", "20%", "30%", "40%", "50%+"], datasets: [{ label: "Avg Margin (%)", data: [24, 16, 8, -4, -18, -35], borderColor: "#f97316", backgroundColor: "rgba(249,115,22,0.15)", fill: true, tension: 0.3 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: c.text } } }, scales: { x: { ticks: { color: c.text }, grid: { display: false } }, y: { ticks: { color: c.text }, grid: { color: c.grid } } } }
    }));
  }

  function renderPBI(year = "2026", region = "All") {
    destroyCharts();
    const mult = (year === "2026" ? 1 : 0.86) * (region === "All" ? 1 : region === "West" ? 0.34 : region === "East" ? 0.31 : 0.22);
    const c = chartColors();
    dmHeader.classList.add("is-pbi");
    dmSub.textContent = "Power BI Executive Report";
    dmTitle.textContent = "Sales & Operations Performance";
    dmBody.innerHTML = `
      ${buildTabBar("pbi", "dashboard")}
      <div class="controls-bar">
        <label>Year:
          <select id="pbi-year">
            <option value="2026" ${year === "2026" ? "selected" : ""}>FY 2026</option>
            <option value="2025" ${year === "2025" ? "selected" : ""}>FY 2025</option>
          </select>
        </label>
        <label>Region:
          <select id="pbi-region">
            <option value="All" ${region === "All" ? "selected" : ""}>All Regions</option>
            <option value="West" ${region === "West" ? "selected" : ""}>West</option>
            <option value="East" ${region === "East" ? "selected" : ""}>East</option>
            <option value="Central" ${region === "Central" ? "selected" : ""}>Central</option>
          </select>
        </label>
      </div>
      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Total Revenue</div><div class="kpi-value">$${(4.82 * mult).toFixed(2)}M</div><div class="kpi-delta up">+16.4% vs PY</div></div>
        <div class="kpi-card"><div class="kpi-label">Gross Profit</div><div class="kpi-value">$${(0.74 * mult).toFixed(2)}M</div><div class="kpi-delta up">+11.8% vs PY</div></div>
        <div class="kpi-card"><div class="kpi-label">Avg Order Value</div><div class="kpi-value">$${Math.round(418 * (year === "2026" ? 1 : 0.94))}</div><div class="kpi-delta up">+5.2%</div></div>
        <div class="kpi-card"><div class="kpi-label">On-Time Delivery</div><div class="kpi-value">94.8%</div><div class="kpi-delta up">Target: 92.0%</div></div>
      </div>
      <div class="charts-row">
        <div class="chart-box"><h4>Monthly Revenue Trend ($K)</h4><div class="chart-canvas-wrap"><canvas id="c-pbi-1"></canvas></div></div>
        <div class="chart-box"><h4>Revenue Share by Segment</h4><div class="chart-canvas-wrap"><canvas id="c-pbi-2"></canvas></div></div>
      </div>
      <div class="chart-box">
        <h4>Top Product Lines</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Product Line</th><th>Revenue</th><th>Margin</th><th>Target Progress</th></tr></thead>
            <tbody>
              <tr><td>Enterprise Cloud Suites</td><td>$${(1.42 * mult).toFixed(2)}M</td><td>24.6%</td><td><div class="bar-track"><div class="bar-fill" style="width:92%"></div></div></td></tr>
              <tr><td>Analytics Hardware</td><td>$${(1.18 * mult).toFixed(2)}M</td><td>18.2%</td><td><div class="bar-track"><div class="bar-fill" style="width:81%"></div></div></td></tr>
              <tr><td>Managed BI Services</td><td>$${(0.95 * mult).toFixed(2)}M</td><td>31.4%</td><td><div class="bar-track"><div class="bar-fill" style="width:76%"></div></div></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
    bindTabBar("pbi");
    const update = () => renderPBI(document.getElementById("pbi-year").value, document.getElementById("pbi-region").value);
    document.getElementById("pbi-year").addEventListener("change", update);
    document.getElementById("pbi-region").addEventListener("change", update);
    activeCharts.push(new Chart(document.getElementById("c-pbi-1"), {
      type: "line",
      data: { labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], datasets: [{ label: "Revenue ($K)", data: [310, 340, 390, 375, 420, 455, 440, 490, 515, 540, 590, 640].map((v) => Math.round(v * mult)), borderColor: "#f2c811", backgroundColor: "rgba(242,200,17,0.12)", fill: true, tension: 0.3 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: c.text } } }, scales: { x: { ticks: { color: c.text }, grid: { display: false } }, y: { ticks: { color: c.text }, grid: { color: c.grid } } } }
    }));
    activeCharts.push(new Chart(document.getElementById("c-pbi-2"), {
      type: "doughnut",
      data: { labels: ["Enterprise", "Corporate", "SMB", "Consumer"], datasets: [{ data: [44, 28, 18, 10], backgroundColor: ["#3b82f6", "#f2c811", "#10b981", "#f97316"], borderWidth: 0 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "right", labels: { color: c.text } } } }
    }));
  }

  const cohortSets = {
    All: { churn: "5.8%", ltv: "$1,840", m6: "48%", rows: [["Jan 2026", 100, 76, 65, 58, 52, 48], ["Feb 2026", 100, 79, 68, 60, 55, null], ["Mar 2026", 100, 74, 63, 56, null, null], ["Apr 2026", 100, 81, 70, null, null, null]] },
    Enterprise: { churn: "2.9%", ltv: "$4,920", m6: "71%", rows: [["Jan 2026", 100, 91, 85, 79, 75, 71], ["Feb 2026", 100, 93, 87, 82, 77, null], ["Mar 2026", 100, 89, 83, 78, null, null], ["Apr 2026", 100, 92, 86, null, null, null]] },
    SMB: { churn: "7.4%", ltv: "$980", m6: "39%", rows: [["Jan 2026", 100, 68, 55, 48, 42, 39], ["Feb 2026", 100, 71, 59, 51, 45, null], ["Mar 2026", 100, 66, 54, 46, null, null], ["Apr 2026", 100, 73, 60, null, null, null]] }
  };

  function renderCohort(seg = "All") {
    destroyCharts();
    const d = cohortSets[seg];
    const c = chartColors();
    const cell = (v) => v === null ? "<td></td>" : `<td style="background:rgba(59,130,246,${((v / 100) * 0.85).toFixed(2)});color:${v > 55 ? "#fff" : "inherit"}">${v}%</td>`;
    dmHeader.classList.remove("is-pbi");
    dmSub.textContent = "Datheon Internship: Retention Analytics";
    dmTitle.textContent = "Customer Cohort & Churn Analysis";
    dmBody.innerHTML = `
      ${buildTabBar("cohort", "dashboard")}
      <div class="controls-bar">
        <label>Segment:
          <select id="coh-seg">
            <option value="All" ${seg === "All" ? "selected" : ""}>All Customers</option>
            <option value="Enterprise" ${seg === "Enterprise" ? "selected" : ""}>Enterprise</option>
            <option value="SMB" ${seg === "SMB" ? "selected" : ""}>SMB</option>
          </select>
        </label>
      </div>
      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Monthly Churn</div><div class="kpi-value">${d.churn}</div><div class="kpi-delta up">-1.1% vs Q1</div></div>
        <div class="kpi-card"><div class="kpi-label">6-Month Retention</div><div class="kpi-value">${d.m6}</div><div class="kpi-delta up">Improving</div></div>
        <div class="kpi-card"><div class="kpi-label">Avg LTV</div><div class="kpi-value">${d.ltv}</div><div class="kpi-delta up">+9.4% YoY</div></div>
        <div class="kpi-card"><div class="kpi-label">Risk Window</div><div class="kpi-value">Month 1 to 2</div><div class="kpi-delta down">Onboarding</div></div>
      </div>
      <div class="chart-box">
        <h4>Monthly Cohort Retention Heatmap (%)</h4>
        <div class="data-table-wrap">
          <table class="heatmap-table">
            <thead><tr><th>Cohort</th><th>M0</th><th>M1</th><th>M2</th><th>M3</th><th>M4</th><th>M5</th></tr></thead>
            <tbody>${d.rows.map((r) => `<tr><th>${r[0]}</th>${r.slice(1).map(cell).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>
      </div>
      <div class="chart-box"><h4>Primary Churn Drivers (%)</h4><div class="chart-canvas-wrap"><canvas id="c-coh-1"></canvas></div></div>
    `;
    bindTabBar("cohort");
    document.getElementById("coh-seg").addEventListener("change", (e) => renderCohort(e.target.value));
    activeCharts.push(new Chart(document.getElementById("c-coh-1"), {
      type: "bar",
      data: { labels: ["Pricing / Value", "Onboarding Friction", "Missing Features", "Competitor Switch", "Support Delay"], datasets: [{ data: [34, 27, 19, 12, 8], backgroundColor: ["#ef4444", "#f97316", "#3b82f6", "#8b5cf6", "#64748b"], borderRadius: 4 }] },
      options: { indexAxis: "y", responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: c.text }, grid: { color: c.grid } }, y: { ticks: { color: c.text }, grid: { display: false } } } }
    }));
  }

  const finData = {
    "FY 2026": { rev: "$60.5M", ebitda: "$14.7M", net: "18.4%", roe: "21.6%", qRev: [12.4, 14.1, 15.8, 18.2], qNet: [2.2, 2.6, 3.0, 3.6] },
    "FY 2025": { rev: "$51.2M", ebitda: "$11.8M", net: "16.1%", roe: "18.9%", qRev: [11.0, 12.2, 13.4, 14.6], qNet: [1.7, 1.9, 2.2, 2.5] }
  };

  function renderFinance(period = "FY 2026") {
    destroyCharts();
    const d = finData[period];
    const c = chartColors();
    dmHeader.classList.remove("is-pbi");
    dmSub.textContent = "Datheon Internship: Financial Modeling";
    dmTitle.textContent = "Corporate Financial Performance";
    dmBody.innerHTML = `
      ${buildTabBar("finance", "dashboard")}
      <div class="controls-bar">
        <label>Fiscal Period:
          <select id="fin-period">
            <option value="FY 2026" ${period === "FY 2026" ? "selected" : ""}>FY 2026</option>
            <option value="FY 2025" ${period === "FY 2025" ? "selected" : ""}>FY 2025</option>
          </select>
        </label>
      </div>
      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Annual Revenue</div><div class="kpi-value">${d.rev}</div><div class="kpi-delta up">+18.2% YoY</div></div>
        <div class="kpi-card"><div class="kpi-label">EBITDA</div><div class="kpi-value">${d.ebitda}</div><div class="kpi-delta up">24.3% Margin</div></div>
        <div class="kpi-card"><div class="kpi-label">Net Margin</div><div class="kpi-value">${d.net}</div><div class="kpi-delta up">+230 bps</div></div>
        <div class="kpi-card"><div class="kpi-label">Return on Equity</div><div class="kpi-value">${d.roe}</div><div class="kpi-delta up">Above sector</div></div>
      </div>
      <div class="charts-row">
        <div class="chart-box"><h4>Quarterly Revenue &amp; Net Income ($M)</h4><div class="chart-canvas-wrap"><canvas id="c-fin-1"></canvas></div></div>
        <div class="chart-box"><h4>Operating Expense Breakdown</h4><div class="chart-canvas-wrap"><canvas id="c-fin-2"></canvas></div></div>
      </div>
      <div class="chart-box">
        <h4>Financial Ratios Scorecard</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Ratio</th><th>Value</th><th>Benchmark</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>Current Ratio</td><td>2.15x</td><td>&gt; 1.50x</td><td class="up">Healthy</td></tr>
              <tr><td>Debt-to-Equity</td><td>0.48x</td><td>&lt; 0.75x</td><td class="up">Conservative</td></tr>
              <tr><td>Operating Margin</td><td>22.1%</td><td>18.0%</td><td class="up">Outperforming</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
    bindTabBar("finance");
    document.getElementById("fin-period").addEventListener("change", (e) => renderFinance(e.target.value));
    activeCharts.push(new Chart(document.getElementById("c-fin-1"), {
      type: "bar",
      data: { labels: ["Q1", "Q2", "Q3", "Q4"], datasets: [{ label: "Revenue ($M)", data: d.qRev, backgroundColor: "#3b82f6", borderRadius: 4 }, { label: "Net Income ($M)", data: d.qNet, backgroundColor: "#10b981", borderRadius: 4 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: c.text } } }, scales: { x: { ticks: { color: c.text }, grid: { display: false } }, y: { ticks: { color: c.text }, grid: { color: c.grid } } } }
    }));
    activeCharts.push(new Chart(document.getElementById("c-fin-2"), {
      type: "doughnut",
      data: { labels: ["COGS", "R&D", "Sales & Marketing", "G&A"], datasets: [{ data: [42, 22, 21, 15], backgroundColor: ["#3b82f6", "#10b981", "#f97316", "#64748b"], borderWidth: 0 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "right", labels: { color: c.text } } } }
    }));
  }


  /* 8B. Datheon Project Workflow & Clean Data Tabs */
  const workflowData = {
  "eda": {
    "csvFile": "assets/data/Task1_Superstore_EDA.csv",
    "sheetName": "Task1_Superstore_EDA",
    "rowNote": "Showing all 12 sub-category summary rows from Datheon_Projects_Clean_Data.xlsx.",
    "steps": [
      {
        "stage": "Step 1: Raw Data Audit",
        "desc": "Profiled retail order records to check missing postal codes, duplicate order IDs, and date formatting."
      },
      {
        "stage": "Step 2: Data Cleaning",
        "desc": "Standardized category hierarchies, verified discount decimals, and aggregated sales and profit by sub-category."
      },
      {
        "stage": "Step 3: Margin & Discount EDA",
        "desc": "Calculated sub-category profit margins and grouped orders into discount tiers (0% to 50%+) to isolate margin erosion."
      },
      {
        "stage": "Step 4: Visual Reporting",
        "desc": "Built interactive comparison charts highlighting that discounts above 20% push Furniture into net losses."
      }
    ],
    "headers": [
      "Category",
      "Sub-Category",
      "Total Sales ($)",
      "Net Profit ($)",
      "Profit Margin",
      "Orders",
      "Avg Discount"
    ],
    "rows": [
      [
        "Technology",
        "Phones",
        "$330,000",
        "$44,500",
        "13.5%",
        "889",
        "15%"
      ],
      [
        "Technology",
        "Machines",
        "$189,000",
        "$3,400",
        "1.8%",
        "115",
        "31%"
      ],
      [
        "Technology",
        "Accessories",
        "$167,000",
        "$41,900",
        "25.1%",
        "775",
        "8%"
      ],
      [
        "Technology",
        "Copiers",
        "$150,000",
        "$55,600",
        "37.1%",
        "68",
        "16%"
      ],
      [
        "Furniture",
        "Chairs",
        "$328,000",
        "$26,600",
        "8.1%",
        "617",
        "17%"
      ],
      [
        "Furniture",
        "Tables",
        "$207,000",
        "$-17,700",
        "-8.6%",
        "319",
        "26%"
      ],
      [
        "Furniture",
        "Bookcases",
        "$115,000",
        "$-3,500",
        "-3.0%",
        "228",
        "21%"
      ],
      [
        "Furniture",
        "Furnishings",
        "$92,000",
        "$13,100",
        "14.2%",
        "957",
        "14%"
      ],
      [
        "Office Supplies",
        "Storage",
        "$224,000",
        "$21,300",
        "9.5%",
        "846",
        "7%"
      ],
      [
        "Office Supplies",
        "Binders",
        "$203,000",
        "$30,200",
        "14.9%",
        "1,523",
        "37%"
      ],
      [
        "Office Supplies",
        "Appliances",
        "$108,000",
        "$18,100",
        "16.8%",
        "466",
        "17%"
      ],
      [
        "Office Supplies",
        "Paper",
        "$78,000",
        "$34,100",
        "43.7%",
        "1,370",
        "7%"
      ]
    ]
  },
  "pbi": {
    "csvFile": "assets/data/Task2_PowerBI_Sales.csv",
    "sheetName": "Task2_PowerBI_Sales",
    "rowNote": "Showing 16 of 96 clean monthly regional rows (FY 2025 - FY 2026). Download the full dataset below.",
    "steps": [
      {
        "stage": "Step 1: Power Query Ingestion",
        "desc": "Connected regional sales extracts, removed blank rows, enforced data types, and standardized Fiscal Year labels."
      },
      {
        "stage": "Step 2: Star-Schema Modeling",
        "desc": "Structured clean fact sales rows across Year, Month, Region, and Customer Segment for fast cross-filtering."
      },
      {
        "stage": "Step 3: DAX KPI Measures",
        "desc": "Created Total Revenue, Gross Profit, YoY growth comparisons, Average Order Value, and On-Time Delivery %."
      },
      {
        "stage": "Step 4: Executive Report",
        "desc": "Assembled interactive Year and Region slicers paired with trend lines, segment mix, and product target bars."
      }
    ],
    "headers": [
      "Fiscal Year",
      "Month",
      "Region",
      "Segment",
      "Revenue ($)",
      "Gross Profit ($)",
      "Orders",
      "On-Time Delivery"
    ],
    "rows": [
      [
        "FY 2026",
        "Jan",
        "West",
        "Enterprise",
        "$105,400",
        "$16,232",
        "252",
        "93.5%"
      ],
      [
        "FY 2026",
        "Jan",
        "East",
        "Corporate",
        "$96,100",
        "$14,799",
        "230",
        "93.5%"
      ],
      [
        "FY 2026",
        "Jan",
        "Central",
        "SMB",
        "$68,200",
        "$10,503",
        "163",
        "93.5%"
      ],
      [
        "FY 2026",
        "Jan",
        "South",
        "Consumer",
        "$40,300",
        "$6,206",
        "96",
        "93.5%"
      ],
      [
        "FY 2026",
        "Feb",
        "West",
        "Corporate",
        "$115,600",
        "$17,802",
        "277",
        "94.3%"
      ],
      [
        "FY 2026",
        "Feb",
        "East",
        "SMB",
        "$105,400",
        "$16,232",
        "252",
        "94.3%"
      ],
      [
        "FY 2026",
        "Feb",
        "Central",
        "Consumer",
        "$74,800",
        "$11,519",
        "179",
        "94.3%"
      ],
      [
        "FY 2026",
        "Feb",
        "South",
        "Enterprise",
        "$44,200",
        "$6,807",
        "106",
        "94.3%"
      ],
      [
        "FY 2026",
        "Mar",
        "West",
        "SMB",
        "$132,600",
        "$20,420",
        "317",
        "95.1%"
      ],
      [
        "FY 2026",
        "Mar",
        "East",
        "Consumer",
        "$120,900",
        "$18,619",
        "289",
        "95.1%"
      ],
      [
        "FY 2026",
        "Mar",
        "Central",
        "Enterprise",
        "$85,800",
        "$13,213",
        "205",
        "95.1%"
      ],
      [
        "FY 2026",
        "Mar",
        "South",
        "Corporate",
        "$50,700",
        "$7,808",
        "121",
        "95.1%"
      ],
      [
        "FY 2026",
        "Apr",
        "West",
        "Consumer",
        "$127,500",
        "$19,635",
        "305",
        "93.5%"
      ],
      [
        "FY 2026",
        "Apr",
        "East",
        "Enterprise",
        "$116,250",
        "$17,902",
        "278",
        "93.5%"
      ],
      [
        "FY 2026",
        "Apr",
        "Central",
        "Corporate",
        "$82,500",
        "$12,705",
        "197",
        "93.5%"
      ],
      [
        "FY 2026",
        "Apr",
        "South",
        "SMB",
        "$48,750",
        "$7,508",
        "117",
        "93.5%"
      ]
    ]
  },
  "cohort": {
    "csvFile": "assets/data/Task3_Cohort_Churn.csv",
    "sheetName": "Task3_Cohort_Churn",
    "rowNote": "Showing all 12 cohort retention rows across All Customers, Enterprise, and SMB segments.",
    "steps": [
      {
        "stage": "Step 1: Account Activity Prep",
        "desc": "Assigned each customer to their acquisition month cohort (Jan to Apr 2026) and tracked monthly active renewals."
      },
      {
        "stage": "Step 2: Retention Indexing",
        "desc": "Calculated M0 through M5 retention percentages across All Customers, Enterprise, and SMB tiers."
      },
      {
        "stage": "Step 3: Churn Driver Tagging",
        "desc": "Categorized closed accounts by primary exit reason (Pricing, Onboarding Friction, Missing Features, Support)."
      },
      {
        "stage": "Step 4: Retention Playbook",
        "desc": "Visualized the cohort heatmap to pinpoint Month 1-2 SMB drop-off and prioritize 30-day onboarding support."
      }
    ],
    "headers": [
      "Segment",
      "Cohort",
      "M0",
      "M1",
      "M2",
      "M3",
      "M4",
      "M5"
    ],
    "rows": [
      [
        "All Customers",
        "Jan 2026",
        "100%",
        "76%",
        "65%",
        "58%",
        "52%",
        "48%"
      ],
      [
        "All Customers",
        "Feb 2026",
        "100%",
        "79%",
        "68%",
        "60%",
        "55%",
        "-"
      ],
      [
        "All Customers",
        "Mar 2026",
        "100%",
        "74%",
        "63%",
        "56%",
        "-",
        "-"
      ],
      [
        "All Customers",
        "Apr 2026",
        "100%",
        "81%",
        "70%",
        "-",
        "-",
        "-"
      ],
      [
        "Enterprise",
        "Jan 2026",
        "100%",
        "91%",
        "85%",
        "79%",
        "75%",
        "71%"
      ],
      [
        "Enterprise",
        "Feb 2026",
        "100%",
        "93%",
        "87%",
        "82%",
        "77%",
        "-"
      ],
      [
        "Enterprise",
        "Mar 2026",
        "100%",
        "89%",
        "83%",
        "78%",
        "-",
        "-"
      ],
      [
        "Enterprise",
        "Apr 2026",
        "100%",
        "92%",
        "86%",
        "-",
        "-",
        "-"
      ],
      [
        "SMB",
        "Jan 2026",
        "100%",
        "68%",
        "55%",
        "48%",
        "42%",
        "39%"
      ],
      [
        "SMB",
        "Feb 2026",
        "100%",
        "71%",
        "59%",
        "51%",
        "45%",
        "-"
      ],
      [
        "SMB",
        "Mar 2026",
        "100%",
        "66%",
        "54%",
        "46%",
        "-",
        "-"
      ],
      [
        "SMB",
        "Apr 2026",
        "100%",
        "73%",
        "60%",
        "-",
        "-",
        "-"
      ]
    ]
  },
  "finance": {
    "csvFile": "assets/data/Task4_Corporate_Financials.csv",
    "sheetName": "Task4_Corporate_Financials",
    "rowNote": "Showing all 8 quarterly financial summary rows (FY 2025 - FY 2026) from the clean workbook.",
    "steps": [
      {
        "stage": "Step 1: P&L Consolidation",
        "desc": "Reconciled quarterly Revenue, Operating Expenses, EBITDA, and Net Income across FY 2025 and FY 2026."
      },
      {
        "stage": "Step 2: Ratio Computation",
        "desc": "Computed Net Margin, Operating Margin, Current Ratio, Debt-to-Equity, and Return on Equity against benchmarks."
      },
      {
        "stage": "Step 3: Cost Structure Split",
        "desc": "Segmented operating expenses across COGS, R&D, Sales & Marketing, and G&A to evaluate operating leverage."
      },
      {
        "stage": "Step 4: Executive Scorecard",
        "desc": "Delivered a period-selectable financial dashboard with quarterly revenue-to-net-income comparisons."
      }
    ],
    "headers": [
      "Fiscal Year",
      "Quarter",
      "Revenue ($M)",
      "Operating Expenses ($M)",
      "EBITDA ($M)",
      "Net Income ($M)",
      "Net Margin"
    ],
    "rows": [
      [
        "FY 2025",
        "Q1",
        "$11.0M",
        "$8.6M",
        "$2.4M",
        "$1.7M",
        "15.5%"
      ],
      [
        "FY 2025",
        "Q2",
        "$12.2M",
        "$9.4M",
        "$2.8M",
        "$1.9M",
        "15.6%"
      ],
      [
        "FY 2025",
        "Q3",
        "$13.4M",
        "$10.2M",
        "$3.2M",
        "$2.2M",
        "16.4%"
      ],
      [
        "FY 2025",
        "Q4",
        "$14.6M",
        "$11.2M",
        "$3.4M",
        "$2.5M",
        "17.1%"
      ],
      [
        "FY 2026",
        "Q1",
        "$12.4M",
        "$9.5M",
        "$2.9M",
        "$2.2M",
        "17.7%"
      ],
      [
        "FY 2026",
        "Q2",
        "$14.1M",
        "$10.7M",
        "$3.4M",
        "$2.6M",
        "18.4%"
      ],
      [
        "FY 2026",
        "Q3",
        "$15.8M",
        "$11.9M",
        "$3.9M",
        "$3.0M",
        "19.0%"
      ],
      [
        "FY 2026",
        "Q4",
        "$18.2M",
        "$13.7M",
        "$4.5M",
        "$3.6M",
        "19.8%"
      ]
    ]
  }
};

  function buildTabBar(type, activeTab) {
    const wf = workflowData[type];
    return `
      <div class="modal-tabs">
        <div class="modal-tab-group" role="tablist">
          <button type="button" class="modal-tab-btn ${activeTab === "dashboard" ? "active" : ""}" data-tab="dashboard" role="tab" aria-selected="${activeTab === "dashboard"}">Interactive Dashboard</button>
          <button type="button" class="modal-tab-btn ${activeTab === "workflow" ? "active" : ""}" data-tab="workflow" role="tab" aria-selected="${activeTab === "workflow"}">Workflow &amp; Clean Data</button>
        </div>
        <div class="modal-dl-group">
          <a class="btn-small" href="${wf.csvFile}" download>Download Task CSV</a>
          <a class="btn-small" href="assets/data/Datheon_Projects_Clean_Data.xlsx" download>Full Excel (.xlsx)</a>
        </div>
      </div>
    `;
  }

  function bindTabBar(type) {
    dmBody.querySelectorAll(".modal-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.tab;
        if (tab === "workflow") {
          renderWorkflowView(type);
        } else {
          if (type === "eda") renderEDA();
          else if (type === "pbi") renderPBI();
          else if (type === "cohort") renderCohort();
          else if (type === "finance") renderFinance();
        }
      });
    });
  }

  function renderWorkflowView(type) {
    destroyCharts();
    const wf = workflowData[type];
    dmBody.innerHTML = `
      ${buildTabBar(type, "workflow")}
      <div class="wf-modal-grid">
        ${wf.steps.map((s) => `
          <div class="wf-modal-card">
            <strong>${s.stage}</strong>
            <p>${s.desc}</p>
          </div>
        `).join("")}
      </div>
      <div class="chart-box">
        <h4>Clean Dataset Preview (Sheet: ${wf.sheetName})</h4>
        <p class="data-note">${wf.rowNote}</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>${wf.headers.map((h) => `<th>${h}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${wf.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
    bindTabBar(type);
  }

  document.querySelectorAll("[data-dash]").forEach((card) => {
    const open = () => {
      const type = card.dataset.dash;
      dashModal.classList.add("is-open");
      dashModal.setAttribute("aria-hidden", "false");
      if (type === "eda") renderEDA();
      else if (type === "pbi") renderPBI();
      else if (type === "cohort") renderCohort();
      else if (type === "finance") renderFinance();
    };
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
    });
  });

  /* 9. Close Modals */
  function closeAllModals() {
    [projectModal, dashModal].forEach((m) => {
      m.classList.remove("is-open");
      m.setAttribute("aria-hidden", "true");
    });
    destroyCharts();
  }
  document.querySelectorAll("[data-close-modal]").forEach((btn) => btn.addEventListener("click", closeAllModals));
  [projectModal, dashModal].forEach((m) => m.addEventListener("click", (e) => { if (e.target === m) closeAllModals(); }));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAllModals(); });


  /* 10. Dynamic Hero Showcase Slideshow & Subtle Tilt */
  const heroBox = document.getElementById("hero-dynamic");
  if (heroBox) {
    const slides = Array.from(heroBox.querySelectorAll(".hero-slide"));
    const dots = Array.from(heroBox.querySelectorAll(".hero-dot"));
    const captionEl = document.getElementById("hero-slide-caption");
    const prevBtn = document.getElementById("hero-prev");
    const nextBtn = document.getElementById("hero-next");
    let currentSlide = 0;
    let timer = null;

    function showSlide(index) {
      currentSlide = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === currentSlide));
      dots.forEach((d, i) => d.classList.toggle("is-active", i === currentSlide));
      if (captionEl) captionEl.textContent = slides[currentSlide].dataset.caption || "";
    }

    function startAuto() {
      stopAuto();
      timer = setInterval(() => showSlide(currentSlide + 1), 4500);
    }

    function stopAuto() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    if (prevBtn) prevBtn.addEventListener("click", () => { showSlide(currentSlide - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { showSlide(currentSlide + 1); startAuto(); });
    dots.forEach((dot) => {
      dot.addEventListener("click", () => { showSlide(Number(dot.dataset.slide)); startAuto(); });
    });

    heroBox.addEventListener("mouseenter", stopAuto);
    heroBox.addEventListener("mouseleave", () => {
      heroBox.style.transform = "";
      startAuto();
    });

    heroBox.addEventListener("mousemove", (e) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rect = heroBox.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
      heroBox.style.transform = `perspective(900px) rotateX(${y.toFixed(2)}deg) rotateY(${x.toFixed(2)}deg)`;
    });

    startAuto();
  }

  window.addEventListener("load", initMiniCharts);
})();
