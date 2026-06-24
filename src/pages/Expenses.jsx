import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarRange, ChevronDown, CreditCard, Download, Eye, Filter, MoreVertical, Plus, TrendingDown, Wallet } from "lucide-react";

const Expenses = () => {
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
    { date: "10 May 2024", no: "EXP-2048", vendor: "Google Ads", category: "Advertising", amount: "₹45,000", status: "Paid", method: "Card" },
    { date: "09 May 2024", no: "EXP-2047", vendor: "Meta Ads", category: "Advertising", amount: "₹32,500", status: "Paid", method: "UPI" },
    { date: "09 May 2024", no: "EXP-2046", vendor: "Rent (Office)", category: "Office", amount: "₹55,000", status: "Paid", method: "Bank Transfer" },
    { date: "08 May 2024", no: "EXP-2045", vendor: "Freelance Designer", category: "Contractor", amount: "₹18,000", status: "Pending", method: "Bank Transfer" },
    { date: "07 May 2024", no: "EXP-2044", vendor: "Adobe Creative Cloud", category: "Tools", amount: "₹6,499", status: "Paid", method: "Card" },
    { date: "06 May 2024", no: "EXP-2043", vendor: "Electricity Bill", category: "Utilities", amount: "₹8,200", status: "Overdue", method: "Cash" },
    { date: "05 May 2024", no: "EXP-2042", vendor: "Team Lunch", category: "Misc", amount: "₹3,850", status: "Paid", method: "Cash" },
    { date: "04 May 2024", no: "EXP-2041", vendor: "Internet (ISP)", category: "Utilities", amount: "₹1,499", status: "Paid", method: "UPI" },
  ];

  const recentExpenses = [
    { title: "Google Ads Campaign", meta: "Advertising · 10 May 2024", amount: "₹45,000", tone: "red" },
    { title: "Meta Ads Spend", meta: "Advertising · 09 May 2024", amount: "₹32,500", tone: "orange" },
    { title: "Office Rent", meta: "Office · 09 May 2024", amount: "₹55,000", tone: "purple" },
    { title: "Freelance Designer", meta: "Contractor · 08 May 2024", amount: "₹18,000", tone: "blue" },
    { title: "Adobe Subscription", meta: "Tools · 07 May 2024", amount: "₹6,499", tone: "green" },
  ];

  const topVendors = [
    { name: "Google Ads", amount: "₹3,25,000", avatar: "GA", tone: "dark" },
    { name: "Meta Ads", amount: "₹2,10,000", avatar: "MA", tone: "blue" },
    { name: "Rent (Office)", amount: "₹1,65,000", avatar: "RE", tone: "purple" },
    { name: "Adobe", amount: "₹92,000", avatar: "AD", tone: "orange" },
    { name: "Utilities", amount: "₹56,000", avatar: "UT", tone: "green" },
  ];

  const statusClass = (value) => {
    if (value === "Paid") return "crmStatus--paid";
    if (value === "Overdue") return "crmStatus--overdue";
    return "crmStatus--pending";
  };

  return (
    <div className="crmIncome crmExpenses">
      <div className="crmIncome__header">
        <div>
          <div className="crmIncome__title">Expenses</div>
          <div className="crmIncome__subtitle">Track and manage all your expenses</div>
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
            <span>Add Expense</span>
            <ChevronDown size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="crmIncome__stats">
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--red">
            <TrendingDown size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Total Expenses</div>
            <div className="crmStatCard__value">₹12,35,900</div>
            <div className="crmStatCard__delta crmStatCard__delta--down">▼ 6.2% from last month</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--green">
            <Wallet size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Paid Expenses</div>
            <div className="crmStatCard__value">₹10,95,450</div>
            <div className="crmStatCard__delta crmStatCard__delta--down">▼ 4.8% from last month</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--orange">
            <CreditCard size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Pending / Overdue</div>
            <div className="crmStatCard__value">₹1,40,450</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 9.1% from last month</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--purple">
            <CalendarRange size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">This Month</div>
            <div className="crmStatCard__value">₹4,25,800</div>
            <div className="crmStatCard__delta crmStatCard__delta--down">▼ 3.4% from last month</div>
          </div>
        </div>
      </div>

      <div className="crmIncome__layout">
        <div className="crmIncome__main">
          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Expenses Overview</div>
              <button type="button" className="crmPill">
                This Year <ChevronDown size={14} strokeWidth={2} />
              </button>
            </div>

            <div className="crmChartWrap" aria-label="Expenses chart">
              <svg className="crmChart" viewBox="0 0 640 200" role="img" aria-label="Expenses overview chart">
                <defs>
                  <linearGradient id="crmExpensesFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M20 150 C 90 138, 130 132, 190 120 C 250 108, 280 114, 330 100 C 390 86, 420 98, 470 90 C 520 82, 560 92, 620 86"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M20 150 C 90 138, 130 132, 190 120 C 250 108, 280 114, 330 100 C 390 86, 420 98, 470 90 C 520 82, 560 92, 620 86 L 620 190 L 20 190 Z"
                  fill="url(#crmExpensesFill)"
                />
                <path
                  d="M20 162 C 90 156, 130 150, 190 146 C 250 142, 280 146, 330 140 C 390 134, 420 144, 470 138 C 520 132, 560 144, 620 140"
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
                <div className="crmCard__title">All Expenses</div>
              </div>
              <button type="button" className="crmBtn crmBtn--ghost crmIncome__exportBtn">
                <Download size={16} strokeWidth={2} />
                <span>Export</span>
              </button>
            </div>

            <div className="crmIncome__tableTools">
              <input className="crmIncome__search" type="search" placeholder="Search expenses..." />
            </div>

            <div className="crmTableWrap">
              <table className="crmTable crmIncomeTable">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Expense No.</th>
                    <th>Vendor</th>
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
                      <td>{r.vendor}</td>
                      <td>{r.category}</td>
                      <td className="crmIncomeTable__amount">{r.amount}</td>
                      <td>
                        <span className={`crmStatus ${statusClass(r.status)}`}>{r.status}</span>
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
              <div className="crmCard__title">Expenses by Category</div>
            </div>
            <div className="crmDonut">
              <svg className="crmDonut__svg" viewBox="0 0 120 120" role="img" aria-label="Expenses by category chart">
                <circle className="crmDonut__track" cx="60" cy="60" r="44" />
                <circle className="crmDonut__seg crmDonut__seg--red" cx="60" cy="60" r="44" style={{ "--p": 0.45, "--o": 0 }} />
                <circle className="crmDonut__seg crmDonut__seg--yellow" cx="60" cy="60" r="44" style={{ "--p": 0.3, "--o": 0.45 }} />
                <circle className="crmDonut__seg crmDonut__seg--gray" cx="60" cy="60" r="44" style={{ "--p": 0.15, "--o": 0.75 }} />
                <circle className="crmDonut__seg crmDonut__seg--green" cx="60" cy="60" r="44" style={{ "--p": 0.1, "--o": 0.9 }} />
              </svg>

              <div className="crmDonut__legend">
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--red" />
                  <span>Advertising</span>
                  <span className="crmLegendVal">₹5,55,000 (45%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--yellow" />
                  <span>Office</span>
                  <span className="crmLegendVal">₹3,70,000 (30%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--gray" />
                  <span>Tools</span>
                  <span className="crmLegendVal">₹1,85,000 (15%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--green" />
                  <span>Utilities</span>
                  <span className="crmLegendVal">₹1,25,000 (10%)</span>
                </div>
              </div>
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Recent Expenses</div>
              <button type="button" className="crmLinkBtn">View All</button>
            </div>
            <div className="crmIncomeList">
              {recentExpenses.map((item) => (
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
              <div className="crmCard__title">Top Vendors by Expenses</div>
              <button type="button" className="crmLinkBtn">View All</button>
            </div>
            <div className="crmTopClients">
              {topVendors.map((v) => (
                <div className="crmTopClients__row" key={v.name}>
                  <span className={`crmAvatar crmTopClients__avatar crmAvatar--${v.tone}`}>{v.avatar}</span>
                  <div className="crmTopClients__name">{v.name}</div>
                  <div className="crmTopClients__amt">{v.amount}</div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Expenses;
