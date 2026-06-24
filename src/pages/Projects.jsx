import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarRange, ChevronDown, Download, Eye, Filter, MoreVertical, Plus } from "lucide-react";

const Projects = () => {
  const [activeTab, setActiveTab] = useState("income");
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [dateRange, setDateRange] = useState({ start: "2024-05-01", end: "2024-05-31" });
  const dateWrapRef = useRef(null);
  const startInputRef = useRef(null);

  const dateLabel = useMemo(() => {
    const format = (value) => {
      const d = new Date(`${value}T00:00:00`);
      if (Number.isNaN(d.getTime())) return value;
      return d.toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" });
    };

    return `${format(dateRange.start)} - ${format(dateRange.end)}`;
  }, [dateRange.end, dateRange.start]);

  useEffect(() => {
    if (!isDateOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsDateOpen(false);
    };

    const onMouseDown = (e) => {
      if (!dateWrapRef.current) return;
      if (!dateWrapRef.current.contains(e.target)) setIsDateOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onMouseDown);
    startInputRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onMouseDown);
    };
  }, [isDateOpen]);

  const tabs = [
    { key: "overview", label: "Overview" },
    { key: "income", label: "Income" },
    { key: "expenses", label: "Expenses" },
    { key: "tasks", label: "Tasks" },
    { key: "timesheets", label: "Timesheets" },
  ];

  const projects = [
    {
      name: "Website Redesign",
      badge: "WR",
      badgeTone: "blue",
      client: "Acme Corporation",
      manager: { name: "Alex Morgan", avatar: "AM", tone: "dark" },
      total: "₹5,85,000",
      received: "₹4,85,000",
      pending: "₹85,000",
      overdue: "₹15,000",
      status: "In Progress",
      progress: 65,
    },
    {
      name: "Social Media Campaign",
      badge: "SM",
      badgeTone: "purple",
      client: "PixelCraft Designs",
      manager: { name: "Emma White", avatar: "EW", tone: "purple" },
      total: "₹4,50,000",
      received: "₹3,60,000",
      pending: "₹70,000",
      overdue: "₹20,000",
      status: "In Progress",
      progress: 40,
    },
    {
      name: "Brand Identity Design",
      badge: "BI",
      badgeTone: "orange",
      client: "Creative Studio",
      manager: { name: "David Lee", avatar: "DL", tone: "orange" },
      total: "₹3,20,000",
      received: "₹3,20,000",
      pending: "₹0",
      overdue: "₹0",
      status: "Completed",
      progress: 100,
    },
    {
      name: "SEO Optimization",
      badge: "SEO",
      badgeTone: "green",
      client: "TechSolutions",
      manager: { name: "James Carter", avatar: "JC", tone: "green" },
      total: "₹2,75,000",
      received: "₹1,75,000",
      pending: "₹75,000",
      overdue: "₹25,000",
      status: "In Progress",
      progress: 70,
    },
    {
      name: "Product Explainer Video",
      badge: "PE",
      badgeTone: "red",
      client: "Branding Hub",
      manager: { name: "Olivia Green", avatar: "OG", tone: "blue" },
      total: "₹2,40,000",
      received: "₹1,20,000",
      pending: "₹90,000",
      overdue: "₹30,000",
      status: "In Progress",
      progress: 50,
    },
    {
      name: "Mobile App Design",
      badge: "MA",
      badgeTone: "gray",
      client: "Innovatech Pvt Ltd",
      manager: { name: "Liam Smith", avatar: "LS", tone: "dark" },
      total: "₹2,10,000",
      received: "₹1,00,000",
      pending: "₹70,000",
      overdue: "₹40,000",
      status: "Pending",
      progress: 30,
    },
    {
      name: "E-commerce Development",
      badge: "EC",
      badgeTone: "blue",
      client: "ShopMart Inc.",
      manager: { name: "Sophia Brown", avatar: "SB", tone: "purple" },
      total: "₹1,85,000",
      received: "₹55,000",
      pending: "₹80,000",
      overdue: "₹50,000",
      status: "Pending",
      progress: 25,
    },
    {
      name: "Content Writing",
      badge: "CW",
      badgeTone: "purple",
      client: "Acme Corporation",
      manager: { name: "Noah Wilson", avatar: "NW", tone: "blue" },
      total: "₹95,000",
      received: "₹45,000",
      pending: "₹40,000",
      overdue: "₹10,000",
      status: "In Progress",
      progress: 60,
    },
    {
      name: "Domain & Hosting Setup",
      badge: "DH",
      badgeTone: "orange",
      client: "TechSolutions",
      manager: { name: "Isabella Taylor", avatar: "IT", tone: "orange" },
      total: "₹65,000",
      received: "₹65,000",
      pending: "₹0",
      overdue: "₹0",
      status: "Completed",
      progress: 100,
    },
    {
      name: "Logo Animation",
      badge: "LA",
      badgeTone: "green",
      client: "PixelCraft Designs",
      manager: { name: "William Davis", avatar: "WD", tone: "green" },
      total: "₹60,000",
      received: "₹35,000",
      pending: "₹25,000",
      overdue: "₹0",
      status: "Completed",
      progress: 100,
    },
  ];

  const statusClass = (value) => {
    if (value === "Completed") return "crmStatus--completed";
    if (value === "Pending") return "crmStatus--cpPending";
    return "crmStatus--inProgress";
  };

  const topProjects = [
    { name: "Website Redesign", amount: "₹5,85,000", badge: "WR", tone: "blue" },
    { name: "Social Media Campaign", amount: "₹4,50,000", badge: "SM", tone: "purple" },
    { name: "Brand Identity Design", amount: "₹3,20,000", badge: "BI", tone: "orange" },
    { name: "SEO Optimization", amount: "₹2,75,000", badge: "SEO", tone: "green" },
    { name: "Product Explainer Video", amount: "₹2,40,000", badge: "PE", tone: "red" },
  ];

  const recentIncome = [
    { title: "Payment from Acme Corp.", meta: "Website Redesign · 10 May 2024", amount: "₹85,000", tone: "green" },
    { title: "Payment from PixelCraft", meta: "Social Media Campaign · 09 May 2024", amount: "₹45,000", tone: "purple" },
    { title: "Payment from TechSolutions", meta: "SEO Optimization · 07 May 2024", amount: "₹1,25,000", tone: "blue" },
    { title: "Payment from Creative Studio", meta: "Brand Identity Design · 06 May 2024", amount: "₹75,000", tone: "orange" },
  ];

  return (
    <div className="crmIncome crmProjects">
      <div className="crmIncome__header">
        <div>
          <div className="crmIncome__title">Projects</div>
          <div className="crmProjects__crumbs">Home <span className="crmProjects__crumbSep">›</span> Projects</div>
        </div>

        <div className="crmIncome__actions">
          <div ref={dateWrapRef} className="crmIncome__dateWrap">
            <button
              type="button"
              className="crmBtn crmBtn--ghost"
              onClick={() => setIsDateOpen((v) => !v)}
              aria-haspopup="dialog"
              aria-expanded={isDateOpen}
            >
              <CalendarRange size={16} strokeWidth={2} />
              <span>{dateLabel}</span>
            </button>

            {isDateOpen ? (
              <div className="crmDatePopover" role="dialog" aria-label="Select date range" onMouseDown={(e) => e.stopPropagation()}>
                <div className="crmDatePopover__title">Date Range</div>
                <div className="crmDatePopover__grid">
                  <label className="crmDatePopover__field">
                    <span className="crmDatePopover__label">From</span>
                    <input
                      ref={startInputRef}
                      type="date"
                      value={dateRange.start}
                      onChange={(e) => setDateRange((r) => ({ ...r, start: e.target.value }))}
                      className="crmControl"
                    />
                  </label>
                  <label className="crmDatePopover__field">
                    <span className="crmDatePopover__label">To</span>
                    <input
                      type="date"
                      value={dateRange.end}
                      onChange={(e) => setDateRange((r) => ({ ...r, end: e.target.value }))}
                      className="crmControl"
                    />
                  </label>
                </div>
                <div className="crmDatePopover__actions">
                  <button type="button" className="crmBtn crmBtn--ghost" onClick={() => setIsDateOpen(false)}>
                    <span>Close</span>
                  </button>
                  <button type="button" className="crmBtn crmBtn--primary" onClick={() => setIsDateOpen(false)}>
                    <span>Apply</span>
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <button type="button" className="crmBtn crmBtn--ghost">
            <Filter size={16} strokeWidth={2} />
            <span>Filters</span>
            <ChevronDown size={16} strokeWidth={2} />
          </button>

          <button type="button" className="crmBtn crmBtn--primary">
            <Plus size={16} strokeWidth={2} />
            <span>New Project</span>
            <ChevronDown size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="crmPayments__tabs" role="tablist" aria-label="Projects tabs">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={activeTab === t.key}
            className={`crmPayments__tab${activeTab === t.key ? " crmPayments__tab--active" : ""}`}
            onClick={() => setActiveTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="crmIncome__stats">
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--green">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M20 12V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M16 6H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M12 3v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Total Income</div>
            <div className="crmStatCard__value">₹24,85,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 12.8% from last month</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M7 10l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5 21h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Received Income</div>
            <div className="crmStatCard__value">₹20,25,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 14.3% from last month</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--orange">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M21 12a9 9 0 1 1-9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Pending Income</div>
            <div className="crmStatCard__value">₹4,60,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--down">▼ 8.6% from last month</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--purple">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 9v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M8 3h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M8 21h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M7 7a5 5 0 0 1 10 0c0 2-1 3-2 4s-2 2-2 4h-2c0-2-1-3-2-4s-2-2-2-4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Overdue Income</div>
            <div className="crmStatCard__value">₹1,25,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--down">▼ 10.2% from last month</div>
          </div>
        </div>
      </div>

      <div className="crmIncome__layout">
        <div className="crmIncome__main">
          <section className="crmCard">
            <div className="crmIncome__tableHeader">
              <div>
                <div className="crmCard__title">All Projects (By Income)</div>
              </div>
              <button type="button" className="crmBtn crmBtn--ghost crmIncome__exportBtn">
                <Download size={16} strokeWidth={2} />
                <span>Export</span>
              </button>
            </div>

            <div className="crmIncome__tableTools">
              <input className="crmIncome__search" type="search" placeholder="Search projects..." />
            </div>

            <div className="crmTableWrap">
              <table className="crmTable crmProjectsTable">
                <thead>
                  <tr>
                    <th>Project Name</th>
                    <th>Client</th>
                    <th>Project Manager</th>
                    <th>Total Income</th>
                    <th>Received</th>
                    <th>Pending</th>
                    <th>Overdue</th>
                    <th>Status</th>
                    <th>Progress</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((p) => (
                    <tr key={p.name}>
                      <td>
                        <div className="crmProjName">
                          <span className={`crmProjBadge crmProjBadge--${p.badgeTone}`}>{p.badge}</span>
                          <span className="crmProjName__text">{p.name}</span>
                        </div>
                      </td>
                      <td>{p.client}</td>
                      <td>
                        <div className="crmProjMgr">
                          <span className={`crmAvatar crmProjMgr__avatar crmAvatar--${p.manager.tone}`}>{p.manager.avatar}</span>
                          <span className="crmProjMgr__name">{p.manager.name}</span>
                        </div>
                      </td>
                      <td className="crmProjectsTable__mono">{p.total}</td>
                      <td className="crmProjectsTable__money crmProjectsTable__money--green">{p.received}</td>
                      <td className="crmProjectsTable__money crmProjectsTable__money--orange">{p.pending}</td>
                      <td className="crmProjectsTable__money crmProjectsTable__money--red">{p.overdue}</td>
                      <td>
                        <span className={`crmStatus ${statusClass(p.status)}`}>{p.status}</span>
                      </td>
                      <td>
                        <div className="crmProgress" aria-label={`Progress ${p.progress}%`}>
                          <div className="crmProgress__bar" style={{ width: `${p.progress}%` }} />
                        </div>
                      </td>
                      <td>
                        <div className="crmRowActions">
                          <button type="button" className="crmIconAction" aria-label="View">
                            <Eye size={16} strokeWidth={2} />
                          </button>
                          <button type="button" className="crmIconAction" aria-label="More">
                            <MoreVertical size={16} strokeWidth={2} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="crmIncome__footer">
              <div className="crmClients__entries">Showing 1 to 10 of 25 entries</div>
              <div className="crmPagination" aria-label="Pagination">
                <button type="button" className="crmPageBtn" aria-label="Previous page">
                  ‹
                </button>
                <button type="button" className="crmPageBtn crmPageBtn--active">
                  1
                </button>
                <button type="button" className="crmPageBtn">2</button>
                <button type="button" className="crmPageBtn">3</button>
                <button type="button" className="crmPageBtn" aria-label="Next page">
                  ›
                </button>
              </div>
            </div>
          </section>
        </div>

        <aside className="crmIncome__side">
          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Income by Project Status</div>
            </div>
            <div className="crmDonut">
              <svg className="crmDonut__svg" viewBox="0 0 120 120" role="img" aria-label="Income by project status chart">
                <circle className="crmDonut__track" cx="60" cy="60" r="44" />
                <circle className="crmDonut__seg crmDonut__seg--blue" cx="60" cy="60" r="44" style={{ "--p": 0.65, "--o": 0 }} />
                <circle className="crmDonut__seg crmDonut__seg--green" cx="60" cy="60" r="44" style={{ "--p": 0.24, "--o": 0.65 }} />
                <circle className="crmDonut__seg crmDonut__seg--orange" cx="60" cy="60" r="44" style={{ "--p": 0.08, "--o": 0.89 }} />
                <circle className="crmDonut__seg crmDonut__seg--red" cx="60" cy="60" r="44" style={{ "--p": 0.03, "--o": 0.97 }} />
              </svg>

              <div className="crmDonut__legend">
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--blue" />
                  <span>In Progress</span>
                  <span className="crmLegendVal">₹13,55,000 (54.6%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--green" />
                  <span>Completed</span>
                  <span className="crmLegendVal">₹6,05,000 (24.4%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--orange" />
                  <span>Pending</span>
                  <span className="crmLegendVal">₹4,60,000 (18.5%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--red" />
                  <span>Overdue</span>
                  <span className="crmLegendVal">₹1,25,000 (5.0%)</span>
                </div>
              </div>
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Top Projects by Income</div>
              <button type="button" className="crmLinkBtn">View All</button>
            </div>
            <div className="crmProjectsList">
              {topProjects.map((p) => (
                <div key={p.name} className="crmProjectsList__row">
                  <span className={`crmProjBadge crmProjectsList__badge crmProjBadge--${p.tone}`}>{p.badge}</span>
                  <div className="crmProjectsList__name">{p.name}</div>
                  <div className="crmProjectsList__amt">{p.amount}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Recent Income</div>
              <button type="button" className="crmLinkBtn">View All</button>
            </div>
            <div className="crmIncomeList">
              {recentIncome.map((item) => (
                <div key={item.title} className="crmIncomeItem">
                  <span className={`crmIncomeItem__dot crmIncomeItem__dot--${item.tone}`} />
                  <div className="crmIncomeItem__main">
                    <div className="crmIncomeItem__title">{item.title}</div>
                    <div className="crmIncomeItem__meta">{item.meta}</div>
                  </div>
                  <div className="crmIncomeItem__amt">{item.amount}</div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Projects;
