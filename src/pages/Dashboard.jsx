﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿import {
  CalendarRange,
  ChevronDown,
  DollarSign,
  ShoppingCart,
  Users,
  Wallet,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const Dashboard = () => {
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

  return (
    <div className="crmDashboard">
      <div className="crmDashboard__header">
        <div>
          <div className="crmDashboard__title">Dashboard</div>
          <div className="crmDashboard__subtitle">Welcome back, John Doe!</div>
        </div>

        <div className="crmDashboard__headerActions">
          <div ref={dateWrapRef} style={{ position: "relative" }}>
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
              <div
                role="dialog"
                aria-label="Select date range"
                style={{
                  position: "absolute",
                  right: 0,
                  top: "calc(100% + 8px)",
                  width: 320,
                  background: "#ffffff",
                  border: "1px solid rgba(17, 24, 39, 0.10)",
                  borderRadius: 14,
                  boxShadow: "0 18px 40px rgba(15, 23, 42, 0.12)",
                  padding: 12,
                  zIndex: 20,
                }}
                onMouseDown={(e) => e.stopPropagation()}
              >
                <div style={{ fontSize: 12, fontWeight: 800, color: "#0f172a", marginBottom: 10 }}>
                  Date Range
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#475569" }}>From</span>
                    <input
                      ref={startInputRef}
                      type="date"
                      value={dateRange.start}
                      onChange={(e) => setDateRange((r) => ({ ...r, start: e.target.value }))}
                      className="crmControl"
                    />
                  </label>
                  <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#475569" }}>To</span>
                    <input
                      type="date"
                      value={dateRange.end}
                      onChange={(e) => setDateRange((r) => ({ ...r, end: e.target.value }))}
                      className="crmControl"
                    />
                  </label>
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 12 }}>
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
        </div>
      </div>

      <div className="crmDashboard__stats">
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--blue">
            <DollarSign size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Total Revenue</div>
            <div className="crmStatCard__value">₹24,85,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 12.5% from last month</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--green">
            <Wallet size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Pending Payments</div>
            <div className="crmStatCard__value">₹6,45,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--down">▼ 8.2% from last month</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--orange">
            <ShoppingCart size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Total Expenses</div>
            <div className="crmStatCard__value">₹5,25,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 5.7% from last month</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--purple">
            <Users size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Total Clients</div>
            <div className="crmStatCard__value">156</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 3.2% from last month</div>
          </div>
        </div>
      </div>

      <div className="crmDashboard__layout">
        <div className="crmDashboard__main">
          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Revenue Overview</div>
              <button type="button" className="crmPill">
                This Year <ChevronDown size={14} strokeWidth={2} />
              </button>
            </div>

            <div className="crmChartWrap" aria-label="Revenue chart">
              <svg className="crmChart" viewBox="0 0 640 200" role="img" aria-label="Revenue line chart">
                <defs>
                  <linearGradient id="crmBlueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2d6bff" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#2d6bff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M20 160 C 90 140, 130 150, 190 132 C 250 114, 280 92, 330 104 C 390 118, 420 64, 470 82 C 520 100, 560 120, 620 110"
                  fill="none"
                  stroke="#2d6bff"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M20 160 C 90 140, 130 150, 190 132 C 250 114, 280 92, 330 104 C 390 118, 420 64, 470 82 C 520 100, 560 120, 620 110 L 620 190 L 20 190 Z"
                  fill="url(#crmBlueFill)"
                />
                <path
                  d="M20 170 C 90 158, 130 164, 190 154 C 250 144, 280 128, 330 138 C 390 150, 420 120, 470 128 C 520 136, 560 152, 620 146"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="3 4"
                />
              </svg>

              <div className="crmChartLegend">
                <div className="crmLegendItem">
                  <span className="crmLegendDot crmLegendDot--blue" />
                  <span>Income</span>
                </div>
                <div className="crmLegendItem">
                  <span className="crmLegendDot crmLegendDot--red" />
                  <span>Expenses</span>
                </div>
              </div>
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Recent Invoices</div>
              <button type="button" className="crmLinkBtn">View All</button>
            </div>

            <div className="crmTableWrap">
              <table className="crmTable">
                <thead>
                  <tr>
                    <th>Invoice No.</th>
                    <th>Client Name</th>
                    <th>Date</th>
                    <th>Due Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>INV-1024</td>
                    <td>Acme Corporation</td>
                    <td>20 May 2024</td>
                    <td>05 Jun 2024</td>
                    <td>₹85,000</td>
                    <td><span className="crmStatus crmStatus--paid">Paid</span></td>
                  </tr>
                  <tr>
                    <td>INV-1023</td>
                    <td>PixelCraft Designs</td>
                    <td>18 May 2024</td>
                    <td>02 Jun 2024</td>
                    <td>₹45,000</td>
                    <td><span className="crmStatus crmStatus--pending">Pending</span></td>
                  </tr>
                  <tr>
                    <td>INV-1022</td>
                    <td>TechSolutions</td>
                    <td>15 May 2024</td>
                    <td>30 May 2024</td>
                    <td>₹1,25,000</td>
                    <td><span className="crmStatus crmStatus--overdue">Overdue</span></td>
                  </tr>
                  <tr>
                    <td>INV-1021</td>
                    <td>Creative Studio</td>
                    <td>10 May 2024</td>
                    <td>25 May 2024</td>
                    <td>₹75,000</td>
                    <td><span className="crmStatus crmStatus--paid">Paid</span></td>
                  </tr>
                  <tr>
                    <td>INV-1020</td>
                    <td>Branding Hub</td>
                    <td>05 May 2024</td>
                    <td>20 May 2024</td>
                    <td>₹60,000</td>
                    <td><span className="crmStatus crmStatus--paid">Paid</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="crmQuickGrid">
            <div className="crmQuickCard crmQuickCard--blue">
              <div className="crmQuickCard__title">Create Invoice</div>
              <div className="crmQuickCard__subtitle">Add new invoice for client</div>
            </div>
            <div className="crmQuickCard crmQuickCard--green">
              <div className="crmQuickCard__title">Create Quotation</div>
              <div className="crmQuickCard__subtitle">Send quotation to client</div>
            </div>
            <div className="crmQuickCard crmQuickCard--purple">
              <div className="crmQuickCard__title">Add Expense</div>
              <div className="crmQuickCard__subtitle">Record new expense</div>
            </div>
            <div className="crmQuickCard crmQuickCard--orange">
              <div className="crmQuickCard__title">Add Client</div>
              <div className="crmQuickCard__subtitle">Add new client details</div>
            </div>
          </section>
        </div>

        <aside className="crmDashboard__side">
          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Invoice Status</div>
            </div>

            <div className="crmDonut">
              <svg className="crmDonut__svg" viewBox="0 0 120 120" role="img" aria-label="Invoice status chart">
                <circle className="crmDonut__track" cx="60" cy="60" r="44" />
                <circle className="crmDonut__seg crmDonut__seg--green" cx="60" cy="60" r="44" style={{ "--p": 0.5, "--o": 0 }} />
                <circle className="crmDonut__seg crmDonut__seg--yellow" cx="60" cy="60" r="44" style={{ "--p": 0.26, "--o": 0.5 }} />
                <circle className="crmDonut__seg crmDonut__seg--red" cx="60" cy="60" r="44" style={{ "--p": 0.17, "--o": 0.76 }} />
                <circle className="crmDonut__seg crmDonut__seg--gray" cx="60" cy="60" r="44" style={{ "--p": 0.07, "--o": 0.93 }} />
              </svg>

              <div className="crmDonut__legend">
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--green" />
                  <span>Paid</span>
                  <span className="crmLegendVal">₹12,45,000 (50%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--yellow" />
                  <span>Pending</span>
                  <span className="crmLegendVal">₹6,45,000 (26%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--red" />
                  <span>Overdue</span>
                  <span className="crmLegendVal">₹4,25,000 (17%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--gray" />
                  <span>Draft</span>
                  <span className="crmLegendVal">₹1,70,000 (7%)</span>
                </div>
              </div>
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Recent Activities</div>
            </div>

            <div className="crmActivityList">
              <div className="crmActivity">
                <span className="crmActivity__dot crmActivity__dot--green" />
                <div>
                  <div className="crmActivity__title">Invoice #INV-1024 Paid</div>
                  <div className="crmActivity__meta">by Acme Corp · 10m ago</div>
                </div>
              </div>
              <div className="crmActivity">
                <span className="crmActivity__dot crmActivity__dot--blue" />
                <div>
                  <div className="crmActivity__title">New Quotation #QT-2054</div>
                  <div className="crmActivity__meta">created for PixelCraft · 25m ago</div>
                </div>
              </div>
              <div className="crmActivity">
                <span className="crmActivity__dot crmActivity__dot--yellow" />
                <div>
                  <div className="crmActivity__title">Payment of ₹45,000 Received</div>
                  <div className="crmActivity__meta">from TechSolutions · 1h ago</div>
                </div>
              </div>
              <div className="crmActivity">
                <span className="crmActivity__dot crmActivity__dot--red" />
                <div>
                  <div className="crmActivity__title">New Expense of ₹12,500</div>
                  <div className="crmActivity__meta">for Office Supplies · 2h ago</div>
                </div>
              </div>
              <div className="crmActivity">
                <span className="crmActivity__dot crmActivity__dot--purple" />
                <div>
                  <div className="crmActivity__title">Project “Website Redesign”</div>
                  <div className="crmActivity__meta">completed · 5h ago</div>
                </div>
              </div>
            </div>
          </section>

          <section className="crmProfitCard">
            <div className="crmProfitCard__label">Total Profit</div>
            <div className="crmProfitCard__value">₹19,60,000</div>
            <div className="crmProfitCard__delta">▲ 11.4% from last month</div>
            <svg className="crmProfitCard__spark" viewBox="0 0 160 44" role="img" aria-label="Profit sparkline">
              <path
                d="M2 30 C 18 26, 30 34, 46 24 C 62 14, 74 22, 92 18 C 110 14, 122 22, 138 12 C 148 6, 154 10, 158 8"
                fill="none"
                stroke="rgba(255,255,255,.9)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;
