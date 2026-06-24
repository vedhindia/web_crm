import { useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarRange,
  ChevronDown,
  Download,
  Eye,
  Filter,
  MoreVertical,
  Plus,
  TrendingUp,
  Wallet,
} from "lucide-react";

const Income = () => {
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

  const rows = [
    { date: "10 May 2024", no: "INV-1024", source: "Invoice", client: "Acme Corporation", category: "Service", amount: "₹85,000", status: "Received", method: "Bank Transfer" },
    { date: "10 May 2024", no: "PRJ-1005", source: "Project Payment", client: "Website Redesign", category: "Project", amount: "₹60,000", status: "Received", method: "Bank Transfer" },
    { date: "09 May 2024", no: "INV-1023", source: "Invoice", client: "PixelCraft Designs", category: "Service", amount: "₹45,000", status: "Received", method: "UPI" },
    { date: "08 May 2024", no: "OTH-1002", source: "Other Income", client: "Additional Service", category: "Other", amount: "₹25,000", status: "Received", method: "Cash" },
    { date: "07 May 2024", no: "INV-1022", source: "Invoice", client: "TechSolutions", category: "Service", amount: "₹1,25,000", status: "Received", method: "Bank Transfer" },
    { date: "06 May 2024", no: "PRJ-1004", source: "Project Payment", client: "SEO Optimization", category: "Project", amount: "₹75,000", status: "Pending", method: "Bank Transfer" },
    { date: "05 May 2024", no: "INV-1021", source: "Invoice", client: "Creative Studio", category: "Service", amount: "₹75,000", status: "Received", method: "UPI" },
    { date: "04 May 2024", no: "OTH-1001", source: "Other Income", client: "Domain Renewal", category: "Other", amount: "₹10,000", status: "Received", method: "Cash" },
  ];

  const recentIncome = [
    { title: "INV-1024 Payment Received", meta: "Acme Corporation · 10 May 2024", amount: "₹85,000", tone: "green" },
    { title: "Project Payment", meta: "Website Redesign · 10 May 2024", amount: "₹60,000", tone: "blue" },
    { title: "INV-1023 Payment Received", meta: "PixelCraft Designs · 09 May 2024", amount: "₹45,000", tone: "purple" },
    { title: "Additional Service", meta: "SEO Optimization · 08 May 2024", amount: "₹25,000", tone: "orange" },
    { title: "INV-1022 Payment Received", meta: "TechSolutions · 07 May 2024", amount: "₹1,25,000", tone: "red" },
  ];

  const topClients = [
    { name: "Acme Corporation", amount: "₹8,50,000", avatar: "AC", tone: "dark" },
    { name: "TechSolutions", amount: "₹6,25,000", avatar: "TS", tone: "blue" },
    { name: "PixelCraft Designs", amount: "₹4,85,000", avatar: "P", tone: "purple" },
    { name: "Creative Studio", amount: "₹2,15,000", avatar: "CS", tone: "orange" },
    { name: "Branding Hub", amount: "₹1,10,000", avatar: "BH", tone: "green" },
  ];

  return (
    <div className="crmIncome">
      <div className="crmIncome__header">
        <div>
          <div className="crmIncome__title">Income</div>
          <div className="crmIncome__subtitle">Track and manage all your income</div>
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
            <span>Add Income</span>
            <ChevronDown size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="crmIncome__stats">
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--blue">
            <TrendingUp size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Total Income</div>
            <div className="crmStatCard__value">₹24,85,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 12.5% from last month</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--green">
            <Wallet size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Received Income</div>
            <div className="crmStatCard__value">₹22,45,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 10.2% from last month</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--orange">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 20h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M9 4h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M8 8h8l-2 4 2 4H8l2-4-2-4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Pending Income</div>
            <div className="crmStatCard__value">₹2,40,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--down">▼ 8.6% from last month</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--purple">
            <CalendarRange size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">This Month</div>
            <div className="crmStatCard__value">₹8,75,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 15.3% from last month</div>
          </div>
        </div>
      </div>

      <div className="crmIncome__layout">
        <div className="crmIncome__main">
          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Income Overview</div>
              <button type="button" className="crmPill">
                This Year <ChevronDown size={14} strokeWidth={2} />
              </button>
            </div>

            <div className="crmChartWrap" aria-label="Income chart">
              <svg className="crmChart" viewBox="0 0 640 200" role="img" aria-label="Income overview chart">
                <defs>
                  <linearGradient id="crmIncomeFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2d6bff" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#2d6bff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M20 150 C 90 132, 130 138, 190 120 C 250 102, 280 110, 330 92 C 390 74, 420 98, 470 82 C 520 66, 560 90, 620 72"
                  fill="none"
                  stroke="#2d6bff"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M20 150 C 90 132, 130 138, 190 120 C 250 102, 280 110, 330 92 C 390 74, 420 98, 470 82 C 520 66, 560 90, 620 72 L 620 190 L 20 190 Z"
                  fill="url(#crmIncomeFill)"
                />
                <path
                  d="M20 162 C 90 154, 130 156, 190 146 C 250 136, 280 140, 330 132 C 390 124, 420 136, 470 128 C 520 120, 560 136, 620 126"
                  fill="none"
                  stroke="rgba(100, 116, 139, 0.7)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="3 4"
                />
              </svg>
            </div>
          </section>

          <section className="crmCard">
            <div className="crmIncome__tableHeader">
              <div>
                <div className="crmCard__title">All Income</div>
              </div>
              <button type="button" className="crmBtn crmBtn--ghost crmIncome__exportBtn">
                <Download size={16} strokeWidth={2} />
                <span>Export</span>
              </button>
            </div>

            <div className="crmIncome__tableTools">
              <input className="crmIncome__search" type="search" placeholder="Search income..." />
            </div>

            <div className="crmTableWrap">
              <table className="crmTable crmIncomeTable">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Income No.</th>
                    <th>Source</th>
                    <th>Client</th>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Payment Method</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.no}>
                      <td>{r.date}</td>
                      <td className="crmIncomeTable__mono">{r.no}</td>
                      <td>{r.source}</td>
                      <td>{r.client}</td>
                      <td>{r.category}</td>
                      <td className="crmIncomeTable__amount">{r.amount}</td>
                      <td>
                        <span className={`crmStatus ${r.status === "Received" ? "crmStatus--active" : "crmStatus--pending"}`}>
                          {r.status}
                        </span>
                      </td>
                      <td>{r.method}</td>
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
              <div className="crmClients__entries">Showing 1 to 8 of 32 entries</div>
              <div className="crmPagination" aria-label="Pagination">
                <button type="button" className="crmPageBtn" aria-label="Previous page">
                  ‹
                </button>
                <button type="button" className="crmPageBtn crmPageBtn--active">
                  1
                </button>
                <button type="button" className="crmPageBtn">2</button>
                <button type="button" className="crmPageBtn">3</button>
                <button type="button" className="crmPageBtn">4</button>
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
              <div className="crmCard__title">Income by Source</div>
            </div>
            <div className="crmDonut">
              <svg className="crmDonut__svg" viewBox="0 0 120 120" role="img" aria-label="Income by source chart">
                <circle className="crmDonut__track" cx="60" cy="60" r="44" />
                <circle className="crmDonut__seg crmDonut__seg--blue" cx="60" cy="60" r="44" style={{ "--p": 0.65, "--o": 0 }} />
                <circle className="crmDonut__seg crmDonut__seg--green" cx="60" cy="60" r="44" style={{ "--p": 0.22, "--o": 0.65 }} />
                <circle className="crmDonut__seg crmDonut__seg--orange" cx="60" cy="60" r="44" style={{ "--p": 0.13, "--o": 0.87 }} />
              </svg>

              <div className="crmDonut__legend">
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--blue" />
                  <span>Invoices</span>
                  <span className="crmLegendVal">₹16,25,000 (65.4%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--green" />
                  <span>Projects</span>
                  <span className="crmLegendVal">₹5,40,000 (21.7%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--orange" />
                  <span>Other Income</span>
                  <span className="crmLegendVal">₹3,20,000 (12.9%)</span>
                </div>
              </div>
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

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Top Clients by Income</div>
              <button type="button" className="crmLinkBtn">View All</button>
            </div>
            <div className="crmTopClients">
              {topClients.map((c) => (
                <div className="crmTopClients__row" key={c.name}>
                  <span className={`crmAvatar crmTopClients__avatar crmAvatar--${c.tone}`}>{c.avatar}</span>
                  <div className="crmTopClients__name">{c.name}</div>
                  <div className="crmTopClients__amt">{c.amount}</div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Income;
