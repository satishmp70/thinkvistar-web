// Dedicated, indexable page per product (/products/<slug>/) plus the /products/ overview.
// Content is factual and kept in one place so the overview and detail pages stay in sync.

const CHECK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

export const PRODUCT_PAGES = [
  {
    id: 'real-estate-cms',
    slug: 'real-estate-cms',
    badge: 'REAL ESTATE ERP & PWA',
    name: 'Real Estate CMS',
    title: 'Real Estate CMS & Construction ERP (PWA) | Thinkvistar',
    description: 'End-to-end Real Estate CMS (PWA) for builders: project hierarchy, 3D tours, DPR, procurement, CRM, milestone recovery, RERA escrow, and Tally sync.',
    h1: 'Real Estate CMS — end-to-end platform across the whole PWA',
    lead: 'A complete, role-based Progressive Web App built for builders and real estate developers — connecting sites, towers, construction, procurement, sales, RERA escrow, Tally accounting and AI insights in one system.',
    highlights: [
      'Company → Project → Site → Tower/Wing → Floor → Unit hierarchy',
      'Excel wing import, redevelopment allotment & 3D virtual site tours',
      'DPR, snags, procurement (GRN to payment) & site material inventory',
      'Lead-to-registration CRM, milestone recovery, RERA 70% escrow & Tally sync',
    ],
    modules: [
      {
        title: '1. Project Management',
        items: [
          '<strong>Structure:</strong> Company &rarr; Project &rarr; Site &rarr; Tower/Wing &rarr; Floor &rarr; Unit.',
          '<strong>Project setup:</strong> wizard, facilities, budgets (with land cost), documents &amp; inventory.',
          '<strong>Excel import:</strong> "+ Add Wing" creates a full wing from one Excel file.',
          '<strong>3D Tours:</strong> virtual site visit with real location, surroundings &amp; enquiry form.',
          '<strong>Redevelopment:</strong> society Excel allotment (best fit, floor order or lottery), carpet-area &amp; discount rules.',
          '<strong>Financial plan:</strong> pricing, budgeting, DPR &amp; cashflow dashboards.',
        ],
      },
      {
        title: '2. Construction',
        items: [
          'Phases, activities, milestones &amp; schedule baselines.',
          'Daily site reports (DPR).',
          '<strong>Quality &amp; safety:</strong> inspections, snags, NCRs &amp; incidents.',
          'Contractors, workforce, machinery &amp; on-site material usage.',
        ],
      },
      {
        title: '3. Purchase & Procurement',
        items: [
          'Requisition &rarr; quote &rarr; PO &rarr; dispatch &rarr; site GRN &rarr; vendor invoice &rarr; payment.',
        ],
      },
      {
        title: '4. Material Inventory',
        items: [
          'Site-wise stock, movements, reorder alerts &amp; damaged goods.',
        ],
      },
      {
        title: '5. Sales / CRM',
        items: [
          '<strong>Inquiries:</strong> leads, follow-ups &amp; site visits.',
          '<strong>Live inventory:</strong> real-time available units.',
          '<strong>Booking flow:</strong> lead &rarr; booking &rarr; payment schedule &rarr; agreement &rarr; registration, edits, cancellations &amp; targets.',
          '<strong>Client statements:</strong> Excel or PDF export.',
        ],
      },
      {
        title: '6. Recovery',
        items: [
          'Milestone demands, verified collections, dues &amp; follow-ups.',
        ],
      },
      {
        title: '7. Accounts & Finance',
        items: [
          '<strong>Accounts:</strong> income/expense, vouchers, costing, Tally sync, bank reconciliation, GST, split cheques &amp; custom receipts.',
          '<strong>Barter / JV:</strong> vendor bill settled against a unit (valuation &rarr; approval &rarr; booking &rarr; Tally).',
          '<strong>RERA Escrow:</strong> 70% collection escrow, withdrawals &amp; certification.',
        ],
      },
      {
        title: '8. Documents',
        items: [
          'Project, customer, vendor &amp; compliance documents in one place.',
        ],
      },
      {
        title: '9. Reports',
        items: [
          'Filterable overview plus department, recovery &amp; sales reports (PDF or WhatsApp).',
        ],
      },
      {
        title: '10. Insight',
        items: [
          '<strong>AI Business Assistant:</strong> permission-aware Q&amp;A (prototype) + notifications &amp; alerts.',
        ],
      },
      {
        title: '11. Administration',
        items: [
          '<strong>Masters &amp; Roles:</strong> global masters, per-project permissions &amp; full audit trail.',
          '<strong>Settings &amp; Owner Console:</strong> company rules, Tally/RERA config &amp; module access per role/user.',
        ],
      },
    ],
    spotlight: {
      badge: '3D VIRTUAL SITE TOURS',
      title: 'Interactive 3D Tours for every project',
      subtitle: 'Let buyers experience the real location, building and surroundings online — connected directly to your live unit inventory and CRM.',
      cards: [
        ['Real location &amp; surroundings', 'Show the actual site context, approach roads, views and nearby landmarks in 3D so buyers understand the neighborhood before visiting in person.'],
        ['Building, wings &amp; amenities', 'Walk prospects through the tower elevation, wing orientation, open spaces and facilities right inside the browser or PWA.'],
        ['Built-in enquiry &amp; CRM sync', 'Every 3D tour includes an embedded enquiry form that feeds leads directly into Sales / CRM for follow-ups and scheduled site visits.'],
        ['Shareable for remote buyers', 'Share the tour link on WhatsApp or your website so outstation and NRI buyers can take a virtual site visit anytime.'],
      ],
    },
  },
  {
    id: 'school-management-system',
    slug: 'school-management-system',
    badge: 'EDUCATION ERP & MOBILE APPS',
    name: 'School Management System',
    title: 'School Management System & Bus Tracking App | Thinkvistar',
    description: 'Complete School Management System with web ERP, parent, student and teacher mobile app, plus real-time GPS school bus tracking and fee reminders.',
    h1: 'School Management System with mobile app & live bus tracking',
    lead: 'An integrated school ERP paired with dedicated mobile apps for parents, teachers and drivers — uniting admissions, attendance, fees, exams and real-time school bus GPS tracking.',
    highlights: [
      'Student admissions, academic calendar, timetable & attendance',
      'Fee management, online receipts, dues & automated reminders',
      'Parent, student & teacher mobile app (homework, notices, report cards)',
      'Live GPS bus tracking app with route stops & boarding alerts',
    ],
    modules: [
      {
        title: '1. Academics & Student Lifecycle',
        items: [
          'Admissions, student profiles, class &amp; section allocation, ID cards.',
          'Timetables, daily attendance, homework, exam schedules and report cards.',
        ],
      },
      {
        title: '2. Fees & Finance',
        items: [
          'Custom fee structures, instalments, discounts, online payment links and automated receipts.',
          'Pending-fee tracking and WhatsApp / app reminders.',
        ],
      },
      {
        title: '3. Parent, Student & Teacher App',
        items: [
          'Instant circulars, attendance alerts, homework updates and exam results.',
          'Direct teacher-parent communication and leave requests.',
        ],
      },
      {
        title: '4. Live Bus Tracking App',
        items: [
          'Real-time GPS tracking for school buses on a live map.',
          'Route &amp; stop management, pickup/drop notifications and driver/attendant companion app.',
        ],
      },
    ],
  },
  {
    id: 'hospital-management-cms',
    slug: 'hospital-management-cms',
    badge: 'HEALTHCARE & CLINIC CMS',
    name: 'Hospital Management CMS',
    title: 'Hospital Management CMS: OPD, IPD & Billing | Thinkvistar',
    description: 'Hospital Management CMS for clinics and hospitals covering patient registration, OPD, IPD, EMR, doctor scheduling, lab, pharmacy, and billing.',
    h1: 'Hospital Management CMS for clinics and multi-specialty hospitals',
    lead: 'A unified clinical and administrative platform covering patient registration, OPD & IPD workflows, electronic medical records (EMR), diagnostics, pharmacy inventory and billing.',
    highlights: [
      'Patient registration, appointments, token queues & OPD management',
      'IPD admissions, bed & ward allocation, discharge summaries',
      'Electronic Medical Records (EMR), prescriptions & lab integration',
      'OPD/IPD billing, insurance/TPA tracking, pharmacy stock & reports',
    ],
    modules: [
      {
        title: '1. Front Desk, OPD & Appointments',
        items: [
          'Patient registration, unique health ID, doctor schedules and queue tokens.',
          'Digital prescriptions and follow-up reminders.',
        ],
      },
      {
        title: '2. IPD, Wards & Beds',
        items: [
          'Admissions, bed &amp; ward availability board, nursing notes and discharge summaries.',
        ],
      },
      {
        title: '3. Lab, Diagnostics & Pharmacy',
        items: [
          'Lab test orders, sample tracking and printable/digital reports.',
          'Pharmacy stock, batch/expiry tracking and direct billing.',
        ],
      },
      {
        title: '4. Billing, Accounts & Compliance',
        items: [
          'Itemized OPD/IPD invoices, receipts, TPA/insurance claims and daily collection reports.',
          'Role-based access control and audit logs for patient data.',
        ],
      },
    ],
  },
  {
    id: 'hrms-project-management',
    slug: 'hrms-project-management',
    badge: 'WORKFORCE & DELIVERY',
    name: 'HRMS & Project Management',
    title: 'HRMS & Project Management System | Thinkvistar',
    description: 'Combined HRMS and Project Management system for employee onboarding, attendance, leave, payroll, tasks, milestones and time tracking.',
    h1: 'HRMS & Project Management System for growing teams',
    lead: 'One workspace connecting people operations and project delivery — from onboarding, attendance, leave and payroll to tasks, milestones, timesheets and team utilization.',
    highlights: [
      'Employee directory, onboarding, documents & role-based access',
      'Biometric/geo attendance, shift rosters, leave approvals & payroll',
      'Projects, sprints, tasks, milestones & Kanban/list views',
      'Timesheets linked to projects, utilization & productivity reports',
    ],
    modules: [
      {
        title: '1. Core HR & Onboarding',
        items: [
          'Employee profiles, departments, designations, document vault and asset tracking.',
          'Structured onboarding &amp; exit checklists.',
        ],
      },
      {
        title: '2. Attendance, Leave & Payroll',
        items: [
          'Check-in/check-out, shift schedules, holiday calendars and multi-level leave approvals.',
          'Salary structures, deductions, payslips and reimbursement workflows.',
        ],
      },
      {
        title: '3. Project & Task Management',
        items: [
          'Projects, milestones, tasks, subtasks, priorities and due-date tracking.',
          'Team workload visibility and status updates.',
        ],
      },
      {
        title: '4. Timesheets & Analytics',
        items: [
          'Log hours against projects and tasks, compare planned vs. actual effort, and export reports.',
        ],
      },
    ],
  },
];

export const productUrl = (slug) => `/products/${slug}/`;

const ctaBanner = (title, text) => `
  <section class="section-cta">
    <div class="container">
      <div class="cta-card">
        <div class="cta-inner">
          <div class="cta-content">
            <div class="section-badge">BOOK A DEMO</div>
            <h2 class="cta-headline">${title}</h2>
            <p class="cta-subtext">${text}</p>
          </div>
          <div class="cta-action">
            <a href="/contact/" class="btn btn-primary btn-lg">Request a live demo &rarr;</a>
            <a href="https://wa.me/917021067824?text=Hi%20Thinkvistar%2C%20I%27d%20like%20to%20see%20a%20product%20demo." target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-lg">Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;

export function productsOverviewBody() {
  return `
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span aria-hidden="true">/</span>
        <span class="current" aria-current="page">Products</span>
      </nav>
      <div class="hero-badge">OUR PRODUCTS</div>
      <h1 class="page-title">Ready-to-deploy software products, tailored to your operations.</h1>
      <p class="page-subtitle">
        Alongside custom engineering, Thinkvistar builds and supports four core industry platforms — customizable to your workflows, branding and compliance requirements.
      </p>
    </div>
  </section>

  <section class="section section-alt" id="products-list">
    <div class="container">
      <div class="info-grid">
        ${PRODUCT_PAGES.map((p) => `
        <article class="card product-card">
          <div class="section-badge">${p.badge}</div>
          <h2>${p.name}</h2>
          <p>${p.lead}</p>
          <ul class="feature-list">
            ${p.highlights.map((h) => `<li>${CHECK}<span>${h}</span></li>`).join('')}
          </ul>
          <div class="card-link">
            <a href="${productUrl(p.slug)}" class="link-arrow">Explore ${p.name} &rarr;</a>
          </div>
        </article>`).join('\n        ')}
      </div>
    </div>
  </section>

  ${ctaBanner('Want to see a product tailored to your business?', 'Tell us which platform fits your team and we will walk you through a live demo and customization plan.')}
`;
}

export function productBody(pp) {
  const others = PRODUCT_PAGES.filter((x) => x.slug !== pp.slug);
  return `
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span aria-hidden="true">/</span>
        <a href="/products/">Products</a>
        <span aria-hidden="true">/</span>
        <span class="current" aria-current="page">${pp.name}</span>
      </nav>
      <div class="hero-badge">${pp.badge}</div>
      <h1 class="page-title">${pp.h1}</h1>
      <p class="page-subtitle">${pp.lead}</p>
      <div class="hero-cta-group">
        <a href="/contact/" class="btn btn-primary btn-lg">Request a live demo &rarr;</a>
        <a href="/products/" class="btn btn-secondary btn-lg">All products</a>
      </div>
    </div>
  </section>

  <section class="section section-alt" id="modules">
    <div class="container">
      <div class="section-header text-center">
        <div class="section-badge">MODULES &amp; CAPABILITIES</div>
        <h2 class="section-title">End-to-end features included</h2>
        <p class="section-subtitle">Every module works together with role-based permissions, audit trails and mobile-ready PWA access.</p>
      </div>
      <div class="${pp.modules.length > 4 ? 'product-modules-masonry' : 'info-grid'}">
        ${pp.modules.map((m) => `
        <article class="card product-module-card">
          <h3>${m.title}</h3>
          <ul class="product-module-list">
            ${m.items.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </article>`).join('\n        ')}
      </div>
    </div>
  </section>

  ${pp.spotlight ? `
  <section class="section" id="3d-tour">
    <div class="container">
      <div class="section-header text-center">
        <div class="section-badge">${pp.spotlight.badge}</div>
        <h2 class="section-title">${pp.spotlight.title}</h2>
        <p class="section-subtitle">${pp.spotlight.subtitle}</p>
      </div>
      <div class="info-grid">
        ${pp.spotlight.cards.map(([heading, desc]) => `
        <article class="card">
          <h3>${heading}</h3>
          <p>${desc}</p>
        </article>`).join('\n        ')}
      </div>
    </div>
  </section>` : ''}

  <section class="section${pp.spotlight ? ' section-alt' : ''}" id="other-products">
    <div class="container">
      <div class="section-header text-center">
        <div class="section-badge">MORE PRODUCTS</div>
        <h2 class="section-title">Explore our other platforms</h2>
      </div>
      <div class="info-grid cols-3">
        ${others.map((o) => `
        <article class="card">
          <h3>${o.name}</h3>
          <p>${o.lead}</p>
          <div class="card-link">
            <a href="${productUrl(o.slug)}" class="link-arrow">View ${o.name} &rarr;</a>
          </div>
        </article>`).join('\n        ')}
      </div>
    </div>
  </section>

  ${ctaBanner(`See ${pp.name} in action`, 'Book a walkthrough with our engineers — we can also adapt modules, reports and integrations to match your exact workflow.')}
`;
}
