// ===== DEMO DATA =====
let currentRole = 'HOD';
let currentApprovalFilter = 'Pending';

const leads = [
    { id: 1, name: 'Rajesh Kumar', company: 'Reliance Industries', email: 'rajesh@ril.com', phone: '+91 98765 43210', source: 'Website', division: 'Polymers', score: 92, status: 'Evaluation', assigned: 'Priya Sharma', date: '2026-02-10', lastActivity: '2 hours ago' },
    { id: 2, name: 'Anita Desai', company: 'Tata Chemicals', email: 'anita@tata.com', phone: '+91 87654 32109', source: 'Referral', division: 'Chemicals', score: 85, status: 'Negotiation', assigned: 'Amit Patel', date: '2026-02-09', lastActivity: '1 day ago' },
    { id: 3, name: 'Vikram Singh', company: 'Adani Enterprises', email: 'vikram@adani.com', phone: '+91 76543 21098', source: 'Trade Show', division: 'Metals', score: 78, status: 'New', assigned: 'Neha Gupta', date: '2026-02-11', lastActivity: '5 hours ago' },
    { id: 4, name: 'Priya Mehta', company: 'Mahindra & Mahindra', email: 'priya@mahindra.com', phone: '+91 65432 10987', source: 'Cold Call', division: 'Polymers', score: 65, status: 'Contacted', assigned: 'Priya Sharma', date: '2026-02-08', lastActivity: '3 days ago' },
    { id: 5, name: 'Suresh Nair', company: 'Hindustan Unilever', email: 'suresh@hul.com', phone: '+91 54321 09876', source: 'LinkedIn', division: 'Chemicals', score: 88, status: 'Converted', assigned: 'Amit Patel', date: '2026-01-28', lastActivity: '1 week ago' },
    { id: 6, name: 'Deepa Joshi', company: 'Asian Paints', email: 'deepa@asianpaints.com', phone: '+91 43210 98765', source: 'Website', division: 'Chemicals', score: 71, status: 'Evaluation', assigned: 'Neha Gupta', date: '2026-02-07', lastActivity: '4 days ago' },
    { id: 7, name: 'Arjun Reddy', company: 'JSW Steel', email: 'arjun@jsw.com', phone: '+91 32109 87654', source: 'Trade Show', division: 'Metals', score: 82, status: 'New', assigned: 'Priya Sharma', date: '2026-02-12', lastActivity: '30 min ago' },
    { id: 8, name: 'Kavita Rao', company: 'Godrej Industries', email: 'kavita@godrej.com', phone: '+91 21098 76543', source: 'Referral', division: 'Polymers', score: 56, status: 'Lost', assigned: 'Amit Patel', date: '2026-01-20', lastActivity: '3 weeks ago' },
    { id: 9, name: 'Manish Agarwal', company: 'Birla Corp', email: 'manish@birla.com', phone: '+91 10987 65432', source: 'Website', division: 'Textiles', score: 74, status: 'Contacted', assigned: 'Neha Gupta', date: '2026-02-11', lastActivity: '8 hours ago' },
    { id: 10, name: 'Sanjay Gupta', company: 'Vedanta Ltd', email: 'sanjay@vedanta.com', phone: '+91 99887 76655', source: 'Cold Call', division: 'Metals', score: 69, status: 'Evaluation', assigned: 'Priya Sharma', date: '2026-02-06', lastActivity: '5 days ago' },
    { id: 11, name: 'Ritu Kapoor', company: 'Dabur India', email: 'ritu@dabur.com', phone: '+91 88776 65544', source: 'Referral', division: 'Chemicals', score: 91, status: 'Negotiation', assigned: 'Amit Patel', date: '2026-02-05', lastActivity: '6 days ago' },
    { id: 12, name: 'Nikhil Verma', company: 'UltraTech Cement', email: 'nikhil@ultratech.com', phone: '+91 77665 54433', source: 'Website', division: 'Polymers', score: 63, status: 'New', assigned: 'Neha Gupta', date: '2026-02-12', lastActivity: '1 hour ago' }
];

const prices = [
    { id: 1, division: 'Polymers', item: 'HDPE Granules', price: 125.50, date: '2026-02-12', publishedAt: '08:00 AM', status: 'Published' },
    { id: 2, division: 'Polymers', item: 'LDPE Film Grade', price: 118.75, date: '2026-02-12', publishedAt: '08:00 AM', status: 'Published' },
    { id: 3, division: 'Chemicals', item: 'Caustic Soda Flakes', price: 42.00, date: '2026-02-12', publishedAt: '08:15 AM', status: 'Published' },
    { id: 4, division: 'Chemicals', item: 'Soda Ash Dense', price: 28.50, date: '2026-02-12', publishedAt: '08:15 AM', status: 'Published' },
    { id: 5, division: 'Metals', item: 'HR Coil', price: 52.30, date: '2026-02-12', publishedAt: '09:00 AM', status: 'Published' },
    { id: 6, division: 'Metals', item: 'CR Sheet', price: 61.80, date: '2026-02-12', publishedAt: '09:00 AM', status: 'Published' },
    { id: 7, division: 'Textiles', item: 'Polyester Staple Fiber', price: 95.00, date: '2026-02-11', publishedAt: '08:30 AM', status: 'Expired' },
    { id: 8, division: 'Polymers', item: 'PP Homopolymer', price: 108.25, date: '2026-02-13', publishedAt: '-', status: 'Draft' },
];

let orders = [
    { id: 'BO-2601', customer: 'Reliance Industries', division: 'Polymers', item: 'HDPE Granules', qty: 10000, price: 125.50, cam: 'Priya Sharma', stage: 'ERP Created', erpNo: 'ERP-78421', poVerified: true },
    { id: 'BO-2602', customer: 'Tata Chemicals', division: 'Chemicals', item: 'Caustic Soda Flakes', qty: 25000, price: 42.00, cam: 'Amit Patel', stage: 'PO Verified', erpNo: '-', poVerified: true },
    { id: 'BO-2603', customer: 'Adani Enterprises', division: 'Metals', item: 'HR Coil', qty: 5000, price: 50.00, cam: 'Neha Gupta', stage: 'Awaiting PO', erpNo: '-', poVerified: false },
    { id: 'BO-2604', customer: 'Mahindra & Mahindra', division: 'Polymers', item: 'LDPE Film Grade', qty: 8000, price: 118.75, cam: 'Priya Sharma', stage: 'Confirmed', erpNo: '-', poVerified: false },
    { id: 'BO-2605', customer: 'Hindustan Unilever', division: 'Chemicals', item: 'Soda Ash Dense', qty: 15000, price: 27.00, cam: 'Amit Patel', stage: 'Awaiting PO', erpNo: '-', poVerified: false },
];
let orderCounter = 2606;

let approvals = [
    { id: 1, customer: 'Adani Enterprises', type: 'Discount Approval', requestedBy: 'Neha Gupta', date: '2026-02-12', notes: 'Bulk order 5000kg HR Coil – price ₹50/kg vs published ₹52.30/kg (4.4% discount). Long-term customer.', status: 'Pending' },
    { id: 2, customer: 'Hindustan Unilever', type: 'Special Pricing', requestedBy: 'Amit Patel', date: '2026-02-11', notes: 'Strategic account requests special annual contract pricing for Soda Ash Dense.', status: 'Pending' },
    { id: 3, customer: 'Mahindra & Mahindra', type: 'Credit Terms', requestedBy: 'Priya Sharma', date: '2026-02-10', notes: 'Request 60-day credit extension (currently 30 days). Order value ₹9.5L.', status: 'Pending' },
    { id: 4, customer: 'Birla Corp', type: 'Exception Case', requestedBy: 'Neha Gupta', date: '2026-02-10', notes: 'Customer requests sample order of 500kg – below minimum order qty of 1000kg.', status: 'Pending' },
    { id: 5, customer: 'Reliance Industries', type: 'Discount Approval', requestedBy: 'Priya Sharma', date: '2026-02-08', notes: 'Volume discount approved for 10,000kg HDPE Granules order.', status: 'Approved' },
    { id: 6, customer: 'Dabur India', type: 'Special Pricing', requestedBy: 'Amit Patel', date: '2026-02-06', notes: 'Export order pricing – rejected as margin below threshold.', status: 'Rejected' },
];
let approvalCounter = 7;

const agents = [
    { name: 'WhatsApp / Email Agent', icon: '💬', desc: 'Automated outreach campaigns & reply capture across WhatsApp and Email channels.', activity: '28 messages sent, 12 replies captured', actIcon: '📩', active: true },
    { name: 'Lead Qualification Agent', icon: '🎯', desc: 'Portfolio matching, lead scoring based on 15+ parameters, and auto-categorization.', activity: '15 leads qualified today', actIcon: '⚡', active: true },
    { name: 'Personalization / Follow-up Agent', icon: '🧠', desc: 'Smart follow-up reminders, drafted responses, and personalized outreach suggestions.', activity: '8 follow-ups scheduled', actIcon: '📅', active: true },
    { name: 'Analysis Agent', icon: '📊', desc: 'Trend insights, predictive conversion analytics, and market intelligence reports.', activity: '3 insights generated', actIcon: '🔮', active: true },
    { name: 'Inventory Agent', icon: '📦', desc: 'Real-time stock check before price commitment, availability alerts, and allocation tracking.', activity: '42 stock checks today', actIcon: '✅', active: true },
];

const followups = [
    { day: '12', month: 'FEB', name: 'Vikram Singh', company: 'Adani Enterprises', note: 'Send revised pricing proposal for HR Coil', type: 'Call', typeBg: 'var(--info-light)', typeColor: '#1e40af' },
    { day: '12', month: 'FEB', name: 'Arjun Reddy', company: 'JSW Steel', note: 'Initial discovery call – discuss requirements', type: 'Meeting', typeBg: 'var(--purple-light)', typeColor: '#5b21b6' },
    { day: '13', month: 'FEB', name: 'Manish Agarwal', company: 'Birla Corp', note: 'Follow up on textile samples sent last week', type: 'Email', typeBg: 'var(--success-light)', typeColor: '#065f46' },
    { day: '13', month: 'FEB', name: 'Priya Mehta', company: 'Mahindra & Mahindra', note: 'Share updated product catalog and MOQ details', type: 'WhatsApp', typeBg: 'var(--warning-light)', typeColor: '#92400e' },
    { day: '14', month: 'FEB', name: 'Anita Desai', company: 'Tata Chemicals', note: 'Negotiation review — prepare final offer', type: 'Call', typeBg: 'var(--info-light)', typeColor: '#1e40af' },
    { day: '14', month: 'FEB', name: 'Sanjay Gupta', company: 'Vedanta Ltd', note: 'Site visit planning & technical evaluation', type: 'Visit', typeBg: 'var(--danger-light)', typeColor: '#991b1b' },
    { day: '15', month: 'FEB', name: 'Ritu Kapoor', company: 'Dabur India', note: 'Contract finalization meeting', type: 'Meeting', typeBg: 'var(--purple-light)', typeColor: '#5b21b6' },
    { day: '16', month: 'FEB', name: 'Deepa Joshi', company: 'Asian Paints', note: 'Lab test results discussion', type: 'Call', typeBg: 'var(--info-light)', typeColor: '#1e40af' },
];

const aiResponses = {
    'Show top leads': "📊 **Top Leads by Score:**\n\n1. **Rajesh Kumar** (Reliance) — Score: 92 — Evaluation\n2. **Ritu Kapoor** (Dabur) — Score: 91 — Negotiation\n3. **Suresh Nair** (HUL) — Score: 88 — Converted\n4. **Anita Desai** (Tata) — Score: 85 — Negotiation\n\n💡 Recommend prioritizing Rajesh Kumar – high potential polymer buyer with strong engagement signals.",
    'Pending approvals summary': "✅ **Approval Summary:**\n\n• 4 Pending requests awaiting HOD review\n• 1 Approved (last 7 days)\n• 1 Rejected\n\n⚠️ **Urgent:** Adani Enterprises discount request (4.4%) has been pending for 1 day. Recommend action to maintain deal momentum.",
    'Conversion rate analysis': "📈 **Conversion Analytics:**\n\n• Current Rate: **18.5%** (↑ 2.3% vs last month)\n• Best Source: Referral (32% conversion)\n• Weakest: Cold Call (8%)\n• Avg. Deal Cycle: 23 days\n\n🔮 **Prediction:** Based on current pipeline, expect 6 more conversions this month.",
    'Pricing insights': "💰 **Pricing Intelligence:**\n\n• Today's published prices: 6 items across 3 divisions\n• 2 below-rate bookings pending approval\n• Avg. discount requested: 3.8%\n• Market trend: Polymer prices ↑ 1.2% WoW\n\n💡 Consider reviewing Metals pricing – competitor analysis shows opportunity.",
    'Follow-up reminders': "🔔 **Today's Follow-ups (2):**\n\n1. Vikram Singh (Adani) — Send revised pricing at 2:00 PM\n2. Arjun Reddy (JSW) — Discovery call at 4:00 PM\n\n📅 Tomorrow: 2 follow-ups scheduled\n📅 This week: 8 total follow-ups remaining"
};

// ===== NAVIGATION & ROUTING =====
const pageTitles = {
    dashboard: ['Dashboard', 'Overview & Analytics'],
    leadInbox: ['Lead Inbox', 'Incoming leads & assignments'],
    createLead: ['Create Lead', 'Add new lead to pipeline'],
    followups: ['Follow-ups', 'Scheduled follow-up activities'],
    leadTable: ['Lead Table', 'Complete lead database'],
    bulkOrders: ['Bulk Order Management', 'Order booking workflows'],
    reports: ['Reports', 'Analytics & insights'],
    aiAgents: ['AI Agents', 'Control Center'],
    hoApprovals: ['HO Approvals', 'Approval Center'],
    settings: ['Settings', 'System configuration'],
};

function navigate(page) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const sec = document.getElementById('sec-' + page);
    if (sec) sec.classList.add('active');
    const nav = document.querySelector(`.nav-item[data-page="${page}"]`);
    if (nav) nav.classList.add('active');
    const [title, bc] = pageTitles[page] || [page, ''];
    document.getElementById('pageTitle').textContent = title;
    document.getElementById('breadcrumb').textContent = bc;
    // Render section content
    if (page === 'dashboard') renderDashboard();
    if (page === 'leadInbox') renderLeadInbox();
    if (page === 'leadTable') renderLeadTable();
    if (page === 'followups') renderFollowups();
    if (page === 'aiAgents') renderAgents();
    if (page === 'hoApprovals') renderApprovals();
    if (page === 'bulkOrders') { renderPriceTable(); renderOrderDashboard(); renderERPTable(); renderMIS(); populatePOSelect(); }
    if (page === 'reports') renderReports();
}

function switchRole(role) {
    currentRole = role;
    document.getElementById('settingsRole').value = role;
    const initials = { HOD: 'H', CAM: 'C', 'Sales Accounts': 'S', Admin: 'A' };
    document.getElementById('avatarInitials').textContent = initials[role] || 'U';
    // Show/hide role-specific elements
    document.querySelectorAll('[data-requires-role]').forEach(el => {
        const roles = el.getAttribute('data-requires-role').split(',');
        el.style.display = roles.includes(role) ? '' : 'none';
    });
    // HOD & Admin can see approvals nav
    const approvalNav = document.querySelector('.nav-item[data-page="hoApprovals"]');
    if (approvalNav) {
        approvalNav.style.display = (role === 'HOD' || role === 'Admin') ? '' : 'none';
    }
    renderApprovals();
}

// ===== TOAST =====
function showToast(msg, icon = '✅') {
    const t = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = msg;
    document.getElementById('toastIcon').textContent = icon;
    t.style.display = 'block';
    setTimeout(() => { t.style.display = 'none'; }, 3000);
}

// ===== STATUS BADGE HELPER =====
function statusBadge(status) {
    const map = {
        New: 'badge-info', Contacted: 'badge-purple', Evaluation: 'badge-warning',
        Negotiation: 'badge-warning', Converted: 'badge-success', Lost: 'badge-danger',
        Pending: 'badge-warning', Approved: 'badge-success', Rejected: 'badge-danger',
        Published: 'badge-success', Draft: 'badge-neutral', Expired: 'badge-danger',
        Confirmed: 'badge-info', 'Awaiting PO': 'badge-warning', 'PO Verified': 'badge-purple', 'ERP Created': 'badge-success',
        Active: 'badge-success', Inactive: 'badge-neutral',
    };
    return `<span class="badge ${map[status] || 'badge-neutral'}">${status}</span>`;
}

function scoreBadge(score) {
    const cls = score >= 80 ? 'badge-success' : score >= 60 ? 'badge-warning' : 'badge-danger';
    return `<span class="badge ${cls}">${score}</span>`;
}

// ===== DASHBOARD =====
function renderDashboard() {
    const totalLeads = leads.length;
    const evalLeads = leads.filter(l => l.status === 'Evaluation').length;
    const activeFollowups = followups.length;
    const converted = leads.filter(l => l.status === 'Converted').length;
    const rate = ((converted / totalLeads) * 100).toFixed(1);

    document.getElementById('kpiGrid').innerHTML = `
    <div class="kpi-card kpi-blue"><div class="kpi-icon">📊</div><div class="kpi-info"><h4>Total Leads</h4><div class="kpi-value">${totalLeads}</div><div class="kpi-change up">↑ 12% vs last month</div></div></div>
    <div class="kpi-card kpi-warning"><div class="kpi-icon">🔍</div><div class="kpi-info"><h4>In Evaluation</h4><div class="kpi-value">${evalLeads}</div><div class="kpi-change up">↑ 3 new this week</div></div></div>
    <div class="kpi-card kpi-purple"><div class="kpi-icon">🔔</div><div class="kpi-info"><h4>Active Follow-ups</h4><div class="kpi-value">${activeFollowups}</div><div class="kpi-change down">↓ 2 overdue</div></div></div>
    <div class="kpi-card kpi-success"><div class="kpi-icon">🤝</div><div class="kpi-info"><h4>Converted</h4><div class="kpi-value">${converted}</div><div class="kpi-change up">↑ 1 this week</div></div></div>
    <div class="kpi-card kpi-danger"><div class="kpi-icon">📈</div><div class="kpi-info"><h4>Conversion Rate</h4><div class="kpi-value">${rate}%</div><div class="kpi-change up">↑ 2.3% improvement</div></div></div>
  `;

    drawBarChart();
    renderFunnel();
    renderAlerts();
}

function drawBarChart() {
    const canvas = document.getElementById('barChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = 260 * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = '260px';
    ctx.scale(dpr, dpr);
    const w = rect.width, h = 260;
    const data = [42, 58, 35, 72, 65, 48, 80, 55, 90, 68, 75, 85];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const max = Math.max(...data);
    const barW = (w - 80) / data.length - 8;
    const startX = 50, startY = h - 40;

    ctx.clearRect(0, 0, w, h);
    // Grid lines
    ctx.strokeStyle = '#e2e6ef'; ctx.lineWidth = 0.5;
    for (let i = 0; i <= 4; i++) {
        const y = startY - (i / 4) * (h - 60);
        ctx.beginPath(); ctx.moveTo(startX, y); ctx.lineTo(w - 10, y); ctx.stroke();
        ctx.fillStyle = '#9ca1b2'; ctx.font = '11px Inter';
        ctx.fillText(Math.round((max * i) / 4), 8, y + 4);
    }
    // Bars
    data.forEach((v, i) => {
        const barH = (v / max) * (h - 70);
        const x = startX + i * (barW + 8);
        const y = startY - barH;
        const gradient = ctx.createLinearGradient(x, y, x, startY);
        gradient.addColorStop(0, '#6366f1');
        gradient.addColorStop(1, '#a855f7');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(x, y, barW, barH, [4, 4, 0, 0]);
        ctx.fill();
        ctx.fillStyle = '#9ca1b2'; ctx.font = '10px Inter'; ctx.textAlign = 'center';
        ctx.fillText(months[i], x + barW / 2, startY + 16);
    });
}

function renderFunnel() {
    const steps = [
        { label: 'Total Leads', value: leads.length, color: '#6366f1', width: 100 },
        { label: 'Contacted', value: leads.filter(l => ['Contacted', 'Evaluation', 'Negotiation', 'Converted'].includes(l.status)).length, color: '#818cf8', width: 82 },
        { label: 'Evaluation', value: leads.filter(l => ['Evaluation', 'Negotiation', 'Converted'].includes(l.status)).length, color: '#a78bfa', width: 64 },
        { label: 'Negotiation', value: leads.filter(l => ['Negotiation', 'Converted'].includes(l.status)).length, color: '#c084fc', width: 46 },
        { label: 'Converted', value: leads.filter(l => l.status === 'Converted').length, color: '#10b981', width: 30 },
    ];
    document.getElementById('funnelChart').innerHTML = steps.map(s =>
        `<div class="funnel-step" style="width:${s.width}%;background:${s.color}"><div class="funnel-label"><span>${s.label}</span><span>${s.value}</span></div></div>`
    ).join('');
}

function renderAlerts() {
    document.getElementById('alertGrid').innerHTML = `
    <div class="alert-card alert-danger"><div class="alert-top"><div class="alert-icon">📉</div><h4>Low Conversion Alert</h4></div><p>Cold Call source has only 8% conversion rate. Consider revising outreach strategy or reallocating resources.</p><button class="btn btn-sm btn-outline" onclick="navigate('reports')">View Report →</button></div>
    <div class="alert-card alert-warning"><div class="alert-top"><div class="alert-icon">⏰</div><h4>High Pending Follow-ups</h4></div><p>2 follow-ups are overdue. Immediate attention needed for Vikram Singh (Adani) and Arjun Reddy (JSW Steel).</p><button class="btn btn-sm btn-outline" onclick="navigate('followups')">View Follow-ups →</button></div>
    <div class="alert-card alert-info"><div class="alert-top"><div class="alert-icon">💰</div><h4>Pricing Exceptions</h4></div><p>2 below-market-rate bookings pending approval. Average discount: 3.8%. Review and approve to unblock orders.</p><button class="btn btn-sm btn-outline" onclick="navigate('hoApprovals')">Review Approvals →</button></div>
    <div class="alert-card alert-warning"><div class="alert-top"><div class="alert-icon">📦</div><h4>PO Pending Orders</h4></div><p>2 orders awaiting PO upload. Total value at risk: ₹11.8L. Follow up with CAMs for timely submission.</p><button class="btn btn-sm btn-outline" onclick="navigate('bulkOrders')">View Orders →</button></div>
  `;
}

// ===== LEAD INBOX =====
function renderLeadInbox() {
    const src = document.getElementById('inboxSourceFilter').value;
    const search = document.getElementById('inboxSearch').value.toLowerCase();
    const filtered = leads.filter(l => l.status === 'New' || l.status === 'Contacted')
        .filter(l => !src || l.source === src)
        .filter(l => !search || l.name.toLowerCase().includes(search) || l.company.toLowerCase().includes(search));
    document.getElementById('inboxTableBody').innerHTML = filtered.length ? filtered.map(l => `
    <tr>
      <td><strong>${l.name}</strong><br><span style="font-size:.78rem;color:var(--text-muted)">${l.email}</span></td>
      <td>${l.company}</td><td>${l.source}</td><td>${l.date}</td><td>${scoreBadge(l.score)}</td><td>${statusBadge(l.status)}</td>
      <td><button class="btn btn-sm btn-primary" onclick="showToast('Lead assigned successfully')">Assign</button></td>
    </tr>`).join('') : '<tr><td colspan="7" class="text-center" style="padding:32px;color:var(--text-muted)">No leads match your criteria</td></tr>';
}

// ===== LEAD TABLE =====
function renderLeadTable() {
    const status = document.getElementById('leadStatusFilter').value;
    const search = document.getElementById('leadTableSearch').value.toLowerCase();
    const filtered = leads
        .filter(l => !status || l.status === status)
        .filter(l => !search || l.name.toLowerCase().includes(search) || l.company.toLowerCase().includes(search));
    document.getElementById('leadTableBody').innerHTML = filtered.map(l => `
    <tr>
      <td><strong>${l.name}</strong></td><td>${l.company}</td><td>${l.division}</td><td>${l.source}</td>
      <td>${scoreBadge(l.score)}</td><td>${statusBadge(l.status)}</td><td>${l.assigned}</td><td>${l.lastActivity}</td>
    </tr>`).join('');
}

// ===== CREATE LEAD =====
function createLead() {
    const name = document.getElementById('leadName').value.trim();
    const company = document.getElementById('leadCompany').value.trim();
    if (!name || !company) { showToast('Please fill name and company', '⚠️'); return; }
    leads.push({
        id: leads.length + 1, name, company,
        email: document.getElementById('leadEmail').value,
        phone: document.getElementById('leadPhone').value,
        source: document.getElementById('leadSource').value,
        division: document.getElementById('leadDivision').value,
        score: Math.floor(Math.random() * 40) + 50, status: 'New',
        assigned: ['Priya Sharma', 'Amit Patel', 'Neha Gupta'][Math.floor(Math.random() * 3)],
        date: '2026-02-12', lastActivity: 'Just now'
    });
    document.getElementById('leadName').value = '';
    document.getElementById('leadCompany').value = '';
    document.getElementById('leadEmail').value = '';
    document.getElementById('leadPhone').value = '';
    document.getElementById('leadNotes').value = '';
    showToast('Lead created successfully!');
}

// ===== FOLLOW-UPS =====
function renderFollowups() {
    document.getElementById('followupList').innerHTML = followups.map(f => `
    <div class="followup-card">
      <div class="followup-time"><div class="day">${f.day}</div><div class="month">${f.month}</div></div>
      <div class="followup-info"><h4>${f.name} — ${f.company}</h4><p>${f.note}</p></div>
      <span class="followup-type" style="background:${f.typeBg};color:${f.typeColor}">${f.type}</span>
    </div>`).join('');
}

// ===== AI AGENTS =====
function renderAgents() {
    document.getElementById('agentGrid').innerHTML = agents.map((a, i) => `
    <div class="agent-card">
      <div class="agent-top">
        <div>
          <div class="agent-icon">${a.icon}</div>
        </div>
        <label class="toggle">
          <input type="checkbox" ${a.active ? 'checked' : ''} onchange="toggleAgent(${i}, this.checked)">
          <span class="toggle-slider"></span>
        </label>
      </div>
      <h4>${a.name}</h4>
      <p class="agent-desc">${a.desc}</p>
      <div class="agent-activity">
        <span class="act-icon">${a.actIcon}</span> ${a.activity}
      </div>
      <div class="agent-footer">
        <div class="agent-status">
          <span class="status-indicator ${a.active ? 'running' : 'paused'}"></span>
          <span class="status-text ${a.active ? 'running' : 'paused'}">${a.active ? 'Running' : 'Paused'}</span>
        </div>
        ${statusBadge(a.active ? 'Active' : 'Inactive')}
      </div>
    </div>`).join('');
}

function toggleAgent(idx, checked) {
    agents[idx].active = checked;
    renderAgents();
    showToast(`${agents[idx].name} ${checked ? 'activated' : 'paused'}`, checked ? '✅' : '⏸️');
}

// ===== HO APPROVALS =====
function renderApprovals() {
    const filtered = currentApprovalFilter
        ? approvals.filter(a => a.status === currentApprovalFilter)
        : approvals;
    const isHOD = currentRole === 'HOD' || currentRole === 'Admin';
    document.getElementById('approvalCount').textContent = approvals.filter(a => a.status === 'Pending').length;
    document.getElementById('approvalTableBody').innerHTML = filtered.length ? filtered.map(a => `
    <tr>
      <td><strong>${a.customer}</strong></td>
      <td>${statusBadge(a.type)}</td>
      <td>${a.requestedBy}</td>
      <td>${a.date}</td>
      <td style="max-width:240px;font-size:.82rem">${a.notes}</td>
      <td>${statusBadge(a.status)}</td>
      <td>
        ${a.status === 'Pending' && isHOD ? `
          <div class="approval-actions">
            <button class="btn btn-sm btn-success" onclick="processApproval(${a.id},'Approved')">✅ Approve</button>
            <button class="btn btn-sm btn-danger" onclick="processApproval(${a.id},'Rejected')">❌ Reject</button>
            <button class="btn btn-sm btn-outline" onclick="openApprovalModal(${a.id})">💬 Clarify</button>
          </div>` : a.status === 'Pending' ? '<span style="font-size:.78rem;color:var(--text-muted)">Awaiting HOD</span>' : '—'}
      </td>
    </tr>`).join('') : '<tr><td colspan="7" class="text-center" style="padding:32px;color:var(--text-muted)">No approvals in this category</td></tr>';
}

function filterApprovals(status) {
    currentApprovalFilter = status;
    document.querySelectorAll('#approvalTabs .tab-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    renderApprovals();
}

function processApproval(id, newStatus) {
    const a = approvals.find(x => x.id === id);
    if (a) { a.status = newStatus; renderApprovals(); showToast(`Request ${newStatus.toLowerCase()} successfully`); }
}

function openApprovalModal(id) {
    const a = approvals.find(x => x.id === id);
    if (!a) return;
    document.getElementById('approvalModalTitle').textContent = `Clarification — ${a.customer}`;
    document.getElementById('approvalModalDesc').textContent = a.notes;
    document.getElementById('approvalModalActions').innerHTML = `
    <button class="btn btn-primary" onclick="showToast('Clarification request sent');closeApprovalModal()">📩 Send Clarification</button>
    <button class="btn btn-outline" onclick="closeApprovalModal()">Cancel</button>`;
    document.getElementById('approvalModal').classList.add('active');
}
function closeApprovalModal() { document.getElementById('approvalModal').classList.remove('active'); }

// ===== BULK ORDER — TABS =====
function switchBulkTab(tab) {
    document.querySelectorAll('#sec-bulkOrders .tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('#bulkTabs .tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('tab-' + tab).classList.add('active');
    event.target.classList.add('active');
    if (tab === 'mis') { renderMIS(); drawMISChart(); }
    if (tab === 'erp') renderERPTable();
    if (tab === 'poUpload') populatePOSelect();
}

// ===== BULK ORDER — PRICES =====
function renderPriceTable() {
    document.getElementById('priceTableBody').innerHTML = prices.map(p => `
    <tr>
      <td>${p.division}</td><td><strong>${p.item}</strong></td>
      <td style="font-weight:700">₹${p.price.toFixed(2)}</td>
      <td>${p.date}</td><td>${p.publishedAt}</td><td>${statusBadge(p.status)}</td>
      <td>
        <div class="btn-group">
          ${p.status === 'Draft' ? `<button class="btn btn-sm btn-success" onclick="publishPrice(${p.id})">Publish</button>` : ''}
          <button class="btn btn-sm btn-outline" onclick="showToast('Edit feature — demo mode')">Edit</button>
        </div>
      </td>
    </tr>`).join('');
}

function openPriceModal() { document.getElementById('priceModal').classList.add('active'); }
function closePriceModal() { document.getElementById('priceModal').classList.remove('active'); }

function savePrice() {
    const div = document.getElementById('priceDivision').value;
    const item = document.getElementById('priceItem').value.trim();
    const val = parseFloat(document.getElementById('priceValue').value);
    const date = document.getElementById('priceDate').value;
    const status = document.getElementById('priceStatus').value;
    if (!item || !val || !date) { showToast('Please fill all fields', '⚠️'); return; }
    prices.push({ id: prices.length + 1, division: div, item, price: val, date, publishedAt: status === 'Published' ? new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : '-', status });
    closePriceModal();
    renderPriceTable();
    showToast('Price saved successfully!');
}

function publishPrice(id) {
    const p = prices.find(x => x.id === id);
    if (p) { p.status = 'Published'; p.publishedAt = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }); renderPriceTable(); showToast('Price published!'); }
}

// ===== BULK ORDER — ENQUIRY =====
const itemsByDivision = {
    Polymers: ['HDPE Granules', 'LDPE Film Grade', 'PP Homopolymer'],
    Chemicals: ['Caustic Soda Flakes', 'Soda Ash Dense'],
    Metals: ['HR Coil', 'CR Sheet'],
    Textiles: ['Polyester Staple Fiber']
};

function onOrderDivisionChange() {
    const div = document.getElementById('orderDivision').value;
    const items = itemsByDivision[div] || [];
    document.getElementById('orderItem').innerHTML = '<option>Select Item...</option>' + items.map(i => `<option>${i}</option>`).join('');
    document.getElementById('orderPublishedPrice').value = '';
    document.getElementById('orderOfferedPrice').value = '';
    document.getElementById('discountWarning').classList.add('hidden');
}

function onOrderItemChange() {
    const item = document.getElementById('orderItem').value;
    const pub = prices.find(p => p.item === item && p.status === 'Published');
    document.getElementById('orderPublishedPrice').value = pub ? `₹${pub.price.toFixed(2)}` : 'No published price';
}

function checkDiscount() {
    const item = document.getElementById('orderItem').value;
    const pub = prices.find(p => p.item === item && p.status === 'Published');
    const offered = parseFloat(document.getElementById('orderOfferedPrice').value);
    if (pub && offered && offered < pub.price) {
        document.getElementById('discountWarning').classList.remove('hidden');
    } else {
        document.getElementById('discountWarning').classList.add('hidden');
    }
}

function createOrderBooking() {
    const customer = document.getElementById('orderCustomer').value;
    const division = document.getElementById('orderDivision').value;
    const item = document.getElementById('orderItem').value;
    const qty = parseInt(document.getElementById('orderQty').value);
    const offered = parseFloat(document.getElementById('orderOfferedPrice').value);
    if (!customer || customer.startsWith('Select') || !item || item.startsWith('Select') || !qty || !offered) {
        showToast('Please fill all order fields', '⚠️'); return;
    }
    const pub = prices.find(p => p.item === item && p.status === 'Published');
    const needsApproval = pub && offered < pub.price;
    if (needsApproval) {
        const reason = document.getElementById('discountReason').value.trim();
        if (!reason) { showToast('Please provide discount reason', '⚠️'); return; }
        approvals.push({
            id: approvalCounter++, customer, type: 'Discount Approval',
            requestedBy: ['Priya Sharma', 'Amit Patel', 'Neha Gupta'][Math.floor(Math.random() * 3)],
            date: '2026-02-12',
            notes: `${item} — ₹${offered}/kg vs published ₹${pub.price}/kg (${((1 - offered / pub.price) * 100).toFixed(1)}% discount). Reason: ${reason}`,
            status: 'Pending'
        });
    }
    const id = 'BO-' + orderCounter++;
    const cam = ['Priya Sharma', 'Amit Patel', 'Neha Gupta'][Math.floor(Math.random() * 3)];
    orders.push({ id, customer, division, item, qty, price: offered, cam, stage: 'Confirmed', erpNo: '-', poVerified: false });
    showToast(`Order ${id} booked!${needsApproval ? ' Discount approval sent to HOD.' : ''}`);
    renderOrderDashboard();
}

// ===== BULK ORDER — ORDER DASHBOARD =====
function renderOrderDashboard() {
    const stageF = document.getElementById('orderStatusFilter')?.value || '';
    const camF = document.getElementById('orderCamFilter')?.value || '';
    const filtered = orders.filter(o => (!stageF || o.stage === stageF) && (!camF || o.cam === camF));
    document.getElementById('orderDashboardBody').innerHTML = filtered.map(o => `
    <tr>
      <td><strong>${o.id}</strong></td><td>${o.customer}</td><td>${o.division}</td>
      <td>${o.item}</td><td>${o.qty.toLocaleString()}</td>
      <td>₹${o.price.toFixed(2)}</td><td>₹${(o.qty * o.price).toLocaleString()}</td>
      <td>${o.cam}</td><td>${statusBadge(o.stage)}</td><td>${o.erpNo}</td>
    </tr>`).join('');
}

// ===== BULK ORDER — PO UPLOAD =====
function populatePOSelect() {
    const sel = document.getElementById('poOrderSelect');
    if (!sel) return;
    sel.innerHTML = '<option>Select an order...</option>' + orders.filter(o => o.stage === 'Awaiting PO' || o.stage === 'Confirmed').map(o =>
        `<option value="${o.id}">${o.id} — ${o.customer} — ${o.item}</option>`
    ).join('');
}

function handlePOUpload(e) {
    const f = e.target.files[0];
    document.getElementById('poFileName').textContent = f ? `📎 ${f.name}` : '';
}

function validatePO() {
    const orderId = document.getElementById('poOrderSelect').value;
    const poQty = parseInt(document.getElementById('poQty').value);
    const poPrice = parseFloat(document.getElementById('poPrice').value);
    if (!orderId || orderId.startsWith('Select')) { showToast('Please select an order', '⚠️'); return; }
    if (!poQty || !poPrice) { showToast('Enter PO quantity and price', '⚠️'); return; }
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    const qtyMatch = poQty === order.qty;
    const priceMatch = Math.abs(poPrice - order.price) < 0.01;
    const html = `
    <div style="border-radius:10px;padding:16px;margin-top:16px;background:${(qtyMatch && priceMatch) ? 'var(--success-light)' : 'var(--danger-light)'}">
      <h4 style="margin-bottom:8px">${(qtyMatch && priceMatch) ? '✅ PO Validated — All Clear' : '⚠️ PO Mismatch Detected'}</h4>
      <table class="data-table" style="font-size:.82rem">
        <tr><th>Field</th><th>Booking</th><th>PO</th><th>Status</th></tr>
        <tr><td>Quantity</td><td>${order.qty.toLocaleString()} kg</td><td>${poQty.toLocaleString()} kg</td><td>${qtyMatch ? '<span class="badge badge-success">Match</span>' : '<span class="badge badge-danger">Mismatch</span>'}</td></tr>
        <tr><td>Price</td><td>₹${order.price.toFixed(2)}</td><td>₹${poPrice.toFixed(2)}</td><td>${priceMatch ? '<span class="badge badge-success">Match</span>' : '<span class="badge badge-danger">Mismatch</span>'}</td></tr>
      </table>
    </div>`;
    document.getElementById('poValidation').innerHTML = html;
    document.getElementById('poValidation').classList.remove('hidden');
    document.getElementById('submitPOBtn').disabled = !(qtyMatch && priceMatch);
}

function submitPO() {
    const orderId = document.getElementById('poOrderSelect').value;
    const order = orders.find(o => o.id === orderId);
    if (order) { order.stage = 'PO Verified'; order.poVerified = true; }
    showToast(`PO verified for ${orderId}!`);
    document.getElementById('poValidation').classList.add('hidden');
    document.getElementById('submitPOBtn').disabled = true;
    populatePOSelect();
    renderOrderDashboard();
}

// ===== BULK ORDER — ERP =====
function renderERPTable() {
    document.getElementById('erpTableBody').innerHTML = orders.filter(o => o.stage === 'PO Verified' || o.stage === 'ERP Created').map(o => `
    <tr>
      <td><strong>${o.id}</strong></td><td>${o.customer}</td><td>${o.item}</td>
      <td>${statusBadge(o.stage)}</td>
      <td>${o.poVerified ? '<span class="badge badge-success">Yes</span>' : '<span class="badge badge-danger">No</span>'}</td>
      <td>${o.erpNo}</td>
      <td>${o.stage === 'PO Verified' ? `<button class="btn btn-sm btn-primary" onclick="generateERP('${o.id}')">🏭 Generate ERP</button>` : '<span class="badge badge-success">Done</span>'}</td>
    </tr>`).join('') || '<tr><td colspan="7" class="text-center" style="padding:32px;color:var(--text-muted)">No PO-verified orders available</td></tr>';
}

function generateERP(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.stage = 'ERP Created';
        order.erpNo = 'ERP-' + (78400 + Math.floor(Math.random() * 600));
        renderERPTable();
        renderOrderDashboard();
        showToast(`ERP Order ${order.erpNo} created for ${orderId}!`);
    }
}

// ===== BULK ORDER — MIS DASHBOARD =====
function renderMIS() {
    const totalValue = orders.reduce((s, o) => s + o.qty * o.price, 0);
    const pendingPOs = orders.filter(o => o.stage === 'Awaiting PO' || o.stage === 'Confirmed').length;
    const discountApprovals = approvals.filter(a => a.type === 'Discount Approval').length;
    const avgDiscount = 3.8;
    const erpCreated = orders.filter(o => o.stage === 'ERP Created').length;
    const convRate = orders.length ? ((erpCreated / orders.length) * 100).toFixed(1) : 0;

    document.getElementById('misGrid').innerHTML = `
    <div class="mis-card"><div class="mis-value">₹${(totalValue / 100000).toFixed(1)}L</div><div class="mis-label">Total Bookings Value</div></div>
    <div class="mis-card"><div class="mis-value">${pendingPOs}</div><div class="mis-label">Pending POs</div></div>
    <div class="mis-card"><div class="mis-value">${discountApprovals}</div><div class="mis-label">Discount Approvals</div></div>
    <div class="mis-card"><div class="mis-value">${avgDiscount}%</div><div class="mis-label">Avg Discount %</div></div>
    <div class="mis-card"><div class="mis-value">${convRate}%</div><div class="mis-label">Booking→ERP Rate</div></div>
  `;

    // Order funnel
    const stages = ['Confirmed', 'Awaiting PO', 'PO Verified', 'ERP Created'];
    const colors = ['#6366f1', '#f59e0b', '#8b5cf6', '#10b981'];
    const el = document.getElementById('orderFunnel');
    if (el) {
        el.innerHTML = stages.map((s, i) => {
            const count = orders.filter(o => o.stage === s).length;
            const w = 100 - i * 18;
            return `<div class="funnel-step" style="width:${w}%;background:${colors[i]}"><div class="funnel-label"><span>${s}</span><span>${count}</span></div></div>`;
        }).join('');
    }

    setTimeout(drawMISChart, 100);
}

function drawMISChart() {
    const canvas = document.getElementById('misChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = 260 * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = '260px';
    ctx.scale(dpr, dpr);
    const w = rect.width, h = 260;
    const data = [3, 5, 2, 7, 4, 6, 5];
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const max = Math.max(...data);
    const barW = (w - 80) / data.length - 12;
    const startX = 50, startY = h - 40;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = '#e2e6ef'; ctx.lineWidth = 0.5;
    for (let i = 0; i <= 4; i++) {
        const y = startY - (i / 4) * (h - 60);
        ctx.beginPath(); ctx.moveTo(startX, y); ctx.lineTo(w - 10, y); ctx.stroke();
        ctx.fillStyle = '#9ca1b2'; ctx.font = '11px Inter';
        ctx.fillText(Math.round((max * i) / 4), 14, y + 4);
    }
    data.forEach((v, i) => {
        const barH = (v / max) * (h - 70);
        const x = startX + i * (barW + 12);
        const y = startY - barH;
        const grad = ctx.createLinearGradient(x, y, x, startY);
        grad.addColorStop(0, '#10b981'); grad.addColorStop(1, '#6ee7b7');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.roundRect(x, y, barW, barH, [4, 4, 0, 0]); ctx.fill();
        ctx.fillStyle = '#9ca1b2'; ctx.font = '10px Inter'; ctx.textAlign = 'center';
        ctx.fillText(days[i], x + barW / 2, startY + 16);
    });
}

// ===== REPORTS =====
function renderReports() {
    const reports = [
        { icon: '📊', bg: 'var(--info-light)', title: 'Lead Pipeline Report', desc: 'Full funnel analysis with source breakdown and conversion trends.' },
        { icon: '💰', bg: 'var(--success-light)', title: 'Revenue Forecast', desc: 'Projected revenue based on current pipeline and historical rates.' },
        { icon: '👥', bg: 'var(--purple-light)', title: 'CAM Performance', desc: 'Individual performance metrics, response times, and conversion rates.' },
        { icon: '📦', bg: 'var(--warning-light)', title: 'Bulk Order Analytics', desc: 'Order volume trends, discount patterns, and ERP conversion metrics.' },
        { icon: '🎯', bg: 'var(--danger-light)', title: 'Lead Source ROI', desc: 'Cost-per-acquisition and ROI analysis by lead source channel.' },
        { icon: '📈', bg: '#e0f2fe', title: 'Monthly Business Review', desc: 'Executive summary with KPIs, highlights, and action items.' },
    ];
    document.getElementById('reportGrid').innerHTML = reports.map(r => `
    <div class="report-card" onclick="showToast('Report generation — demo mode','📊')">
      <div class="report-icon" style="background:${r.bg}">${r.icon}</div>
      <h4>${r.title}</h4>
      <p>${r.desc}</p>
    </div>`).join('');
}

// ===== AI PANEL =====
function toggleAIPanel() {
    document.getElementById('aiPanel').classList.toggle('open');
}

function askAI(query) {
    const msgs = document.getElementById('aiMessages');
    msgs.innerHTML += `<div class="ai-msg user">${query}</div>`;
    const response = aiResponses[query] || generateAIResponse(query);
    setTimeout(() => {
        msgs.innerHTML += `<div class="ai-msg bot">${formatAIResponse(response)}<span class="ref">📊 CRM Data Reference</span></div>`;
        msgs.scrollTop = msgs.scrollHeight;
    }, 600);
    msgs.scrollTop = msgs.scrollHeight;
}

function sendAI() {
    const input = document.getElementById('aiInput');
    const q = input.value.trim();
    if (!q) return;
    askAI(q);
    input.value = '';
}

function generateAIResponse(query) {
    const q = query.toLowerCase();
    if (q.includes('lead')) return `📋 You currently have ${leads.length} total leads. ${leads.filter(l => l.status === 'New').length} are new, ${leads.filter(l => l.status === 'Evaluation').length} in evaluation. Top scoring lead: ${leads.sort((a, b) => b.score - a.score)[0].name} (${leads.sort((a, b) => b.score - a.score)[0].score}).`;
    if (q.includes('order') || q.includes('booking')) return `📦 ${orders.length} active bookings worth ₹${(orders.reduce((s, o) => s + o.qty * o.price, 0) / 100000).toFixed(1)}L. ${orders.filter(o => o.stage === 'Awaiting PO').length} awaiting POs, ${orders.filter(o => o.stage === 'ERP Created').length} with ERP created.`;
    if (q.includes('approval')) return `✅ ${approvals.filter(a => a.status === 'Pending').length} pending approvals awaiting HOD review. Most urgent: ${approvals.find(a => a.status === 'Pending')?.customer || 'None'}.`;
    if (q.includes('price') || q.includes('pricing')) return `💰 ${prices.filter(p => p.status === 'Published').length} published prices active today across ${[...new Set(prices.filter(p => p.status === 'Published').map(p => p.division))].length} divisions. ${prices.filter(p => p.status === 'Draft').length} draft prices pending publish.`;
    if (q.includes('agent')) return `🤖 ${agents.filter(a => a.active).length}/${agents.length} agents currently active and running. All systems operational.`;
    return `🤖 I analyzed your query "${query}". Based on current CRM data:\n\n• Total leads: ${leads.length}\n• Pending approvals: ${approvals.filter(a => a.status === 'Pending').length}\n• Active orders: ${orders.length}\n\nWould you like me to dive deeper into any specific area?`;
}

function formatAIResponse(text) {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    renderDashboard();
    switchRole('HOD');
    // Set date input default
    const dateInput = document.getElementById('priceDate');
    if (dateInput) dateInput.value = '2026-02-12';
});
