import { useEffect, useMemo, useRef, useState } from "react";
import {
  Banknote,
  CalendarRange,
  ChevronDown,
  Download,
  Eye,
  FileText,
  Filter,
  Landmark,
  MoreVertical,
  Plus,
  Smartphone,
} from "lucide-react";

const Payments = () => {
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

  const rows = [
    { date: "10 May 2024", no: "PAY-1024", client: "Acme Corporation", clientAvatar: "AC", clientTone: "dark", ref: "INV-1024", amount: "₹85,000", method: "Bank Transfer", status: "Received" },
    { date: "09 May 2024", no: "PAY-1023", client: "PixelCraft Designs", clientAvatar: "P", clientTone: "purple", ref: "INV-1023", amount: "₹45,000", method: "UPI", status: "Received" },
    { date: "07 May 2024", no: "PAY-1022", client: "TechSolutions", clientAvatar: "TS", clientTone: "blue", ref: "INV-1022", amount: "₹1,25,000", method: "Bank Transfer", status: "Received" },
    { date: "06 May 2024", no: "PAY-1021", client: "Creative Studio", clientAvatar: "CS", clientTone: "orange", ref: "INV-1021", amount: "₹75,000", method: "UPI", status: "Received" },
    { date: "05 May 2024", no: "PAY-1020", client: "Branding Hub", clientAvatar: "BH", clientTone: "green", ref: "INV-1020", amount: "₹60,000", method: "Cash", status: "Pending" },
    { date: "04 May 2024", no: "PAY-1019", client: "PixelCraft Designs", clientAvatar: "P", clientTone: "purple", ref: "INV-1019", amount: "₹90,000", method: "Bank Transfer", status: "Overdue" },
    { date: "03 May 2024", no: "PAY-1018", client: "Acme Corporation", clientAvatar: "AC", clientTone: "dark", ref: "INV-1018", amount: "₹25,000", method: "UPI", status: "Received" },
    { date: "02 May 2024", no: "PAY-1017", client: "TechSolutions", clientAvatar: "TS", clientTone: "blue", ref: "INV-1017", amount: "₹40,000", method: "Cheque", status: "Received" },
  ];

  const recentPayments = [
    { title: "Payment from Acme Corporation", meta: "Invoice INV-1024 · 10 May 2024", amount: "₹85,000", tone: "green" },
    { title: "Payment from PixelCraft Designs", meta: "Invoice INV-1023 · 09 May 2024", amount: "₹45,000", tone: "blue" },
    { title: "Payment from TechSolutions", meta: "Invoice INV-1022 · 07 May 2024", amount: "₹1,25,000", tone: "purple" },
    { title: "Payment from Creative Studio", meta: "Invoice INV-1021 · 06 May 2024", amount: "₹75,000", tone: "orange" },
    { title: "Payment from Branding Hub", meta: "Invoice INV-1020 · 05 May 2024", amount: "₹60,000", tone: "green" },
  ];

  const topClients = [
    { name: "Acme Corporation", amount: "₹8,50,000", avatar: "AC", tone: "dark" },
    { name: "TechSolutions", amount: "₹6,25,000", avatar: "TS", tone: "blue" },
    { name: "PixelCraft Designs", amount: "₹4,85,000", avatar: "P", tone: "purple" },
    { name: "Creative Studio", amount: "₹2,15,000", avatar: "CS", tone: "orange" },
    { name: "Branding Hub", amount: "₹1,10,000", avatar: "BH", tone: "green" },
  ];

  const methodIcon = (method) => {
    if (method === "Bank Transfer") return Landmark;
    if (method === "UPI") return Smartphone;
    if (method === "Cheque") return FileText;
    return Banknote;
  };

  const statusClass = (status) => {
    if (status === "Received") return "crmStatus--active";
    if (status === "Overdue") return "crmStatus--overdue";
    return "crmStatus--pending";
  };

  const tabs = [
    { key: "overview", label: "Overview" },
    { key: "income", label: "Income" },
    { key: "expenses", label: "Expenses" },
    { key: "transfers", label: "Transfers" },
    { key: "refunds", label: "Refunds" },
  ];

  return (
    <div className="crmIncome crmPayments">
      <div className="crmIncome__header">
        <div>
          <div className="crmIncome__title">Payments</div>
          <div className="crmPayments__crumbs">Home <span className="crmPayments__crumbSep">›</span> Payments</div>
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
            <span>Add Payment</span>
            <ChevronDown size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="crmPayments__tabs" role="tablist" aria-label="Payments tabs">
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
            <div className="crmStatCard__label">Total Income Received</div>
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
            <div className="crmStatCard__label">This Month Received</div>
            <div className="crmStatCard__value">₹8,75,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 15.3% from last month</div>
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
            <div className="crmStatCard__value">₹2,40,000</div>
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
            <div className="crmStatCard__value">₹75,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--down">▼ 10.2% from last month</div>
          </div>
        </div>
      </div>

      <div className="crmIncome__layout">
        <div className="crmIncome__main">
          <section className="crmCard">
            <div className="crmIncome__tableHeader">
              <div>
                <div className="crmCard__title">All Income Payments</div>
              </div>
              <button type="button" className="crmBtn crmBtn--ghost crmIncome__exportBtn">
                <Download size={16} strokeWidth={2} />
                <span>Export</span>
              </button>
            </div>

            <div className="crmIncome__tableTools">
              <input className="crmIncome__search" type="search" placeholder="Search payments..." />
            </div>

            <div className="crmTableWrap">
              <table className="crmTable crmPaymentsTable">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Payment No.</th>
                    <th>Client</th>
                    <th>Invoice / Reference</th>
                    <th>Amount</th>
                    <th>Payment Method</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => {
                    const Icon = methodIcon(r.method);
                    return (
                      <tr key={r.no}>
                        <td>{r.date}</td>
                        <td className="crmIncomeTable__mono">{r.no}</td>
                        <td>
                          <div className="crmPayClient">
                            <span className={`crmAvatar crmPayClient__avatar crmAvatar--${r.clientTone}`}>{r.clientAvatar}</span>
                            <span className="crmPayClient__name">{r.client}</span>
                          </div>
                        </td>
                        <td className="crmIncomeTable__mono">{r.ref}</td>
                        <td className="crmIncomeTable__amount">{r.amount}</td>
                        <td>
                          <span className="crmPayMethod">
                            <Icon size={14} strokeWidth={2} />
                            <span>{r.method}</span>
                          </span>
                        </td>
                        <td>
                          <span className={`crmStatus ${statusClass(r.status)}`}>{r.status}</span>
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
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="crmIncome__footer">
              <div className="crmClients__entries">Showing 1 to 8 of 28 entries</div>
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
              <div className="crmCard__title">Income by Payment Method</div>
            </div>
            <div className="crmDonut">
              <svg className="crmDonut__svg" viewBox="0 0 120 120" role="img" aria-label="Income by payment method chart">
                <circle className="crmDonut__track" cx="60" cy="60" r="44" />
                <circle className="crmDonut__seg crmDonut__seg--green" cx="60" cy="60" r="44" style={{ "--p": 0.5, "--o": 0 }} />
                <circle className="crmDonut__seg crmDonut__seg--blue" cx="60" cy="60" r="44" style={{ "--p": 0.25, "--o": 0.5 }} />
                <circle className="crmDonut__seg crmDonut__seg--orange" cx="60" cy="60" r="44" style={{ "--p": 0.13, "--o": 0.75 }} />
                <circle className="crmDonut__seg crmDonut__seg--purple" cx="60" cy="60" r="44" style={{ "--p": 0.08, "--o": 0.88 }} />
                <circle className="crmDonut__seg crmDonut__seg--gray" cx="60" cy="60" r="44" style={{ "--p": 0.04, "--o": 0.96 }} />
              </svg>

              <div className="crmDonut__legend">
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--green" />
                  <span>Bank Transfer</span>
                  <span className="crmLegendVal">₹12,45,000 (50.1%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--blue" />
                  <span>UPI</span>
                  <span className="crmLegendVal">₹6,25,000 (25.2%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--orange" />
                  <span>Cash</span>
                  <span className="crmLegendVal">₹3,40,000 (13.7%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--purple" />
                  <span>Cheque</span>
                  <span className="crmLegendVal">₹2,00,000 (8.1%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--gray" />
                  <span>Others</span>
                  <span className="crmLegendVal">₹75,000 (3.0%)</span>
                </div>
              </div>
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Recent Income Payments</div>
              <button type="button" className="crmLinkBtn">View All</button>
            </div>
            <div className="crmIncomeList">
              {recentPayments.map((item) => (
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

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Payment Status (Income)</div>
            </div>
            <div className="crmPayStatus">
              <div className="crmPayStatus__item">
                <div className="crmPayStatus__head">
                  <span className="crmLegendDot crmLegendDot--green" />
                  <span className="crmPayStatus__label">Received</span>
                </div>
                <div className="crmPayStatus__val">22</div>
                <div className="crmPayStatus__meta">78.6%</div>
              </div>
              <div className="crmPayStatus__item">
                <div className="crmPayStatus__head">
                  <span className="crmLegendDot crmLegendDot--yellow" />
                  <span className="crmPayStatus__label">Pending</span>
                </div>
                <div className="crmPayStatus__val">3</div>
                <div className="crmPayStatus__meta">10.7%</div>
              </div>
              <div className="crmPayStatus__item">
                <div className="crmPayStatus__head">
                  <span className="crmLegendDot crmLegendDot--red" />
                  <span className="crmPayStatus__label">Overdue</span>
                </div>
                <div className="crmPayStatus__val">2</div>
                <div className="crmPayStatus__meta">7.1%</div>
              </div>
              <div className="crmPayStatus__item">
                <div className="crmPayStatus__head">
                  <span className="crmLegendDot crmLegendDot--gray" />
                  <span className="crmPayStatus__label">Cancelled</span>
                </div>
                <div className="crmPayStatus__val">1</div>
                <div className="crmPayStatus__meta">3.6%</div>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Payments;
