import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarRange, ChevronDown, Download, Eye, Filter, MoreVertical, Plus, Wallet } from "lucide-react";

const Salary = () => {
  const [activeTab, setActiveTab] = useState("salaryList");
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [month, setMonth] = useState("May 2024");
  const dateWrapRef = useRef(null);
  const monthInputRef = useRef(null);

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
    monthInputRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onMouseDown);
    };
  }, [isDateOpen]);

  const tabs = useMemo(
    () => [
      { key: "salaryList", label: "Salary List" },
      { key: "payslips", label: "Payslips" },
      { key: "salaryHistory", label: "Salary History" },
      { key: "components", label: "Components" },
      { key: "tax", label: "Tax & Deductions" },
    ],
    []
  );

  const rows = [
    { name: "Alex Morgan", email: "alex.morgan@design.com", id: "EMP-001", dept: "Design", role: "UI/UX Designer", net: "₹75,000", status: "Paid", date: "31 May 2024", avatar: "AM", tone: "dark" },
    { name: "Emma White", email: "emma.white@design.com", id: "EMP-002", dept: "Marketing", role: "Marketing Manager", net: "₹65,000", status: "Paid", date: "31 May 2024", avatar: "EW", tone: "purple" },
    { name: "David Lee", email: "david.lee@design.com", id: "EMP-003", dept: "Development", role: "Full Stack Developer", net: "₹80,000", status: "Paid", date: "31 May 2024", avatar: "DL", tone: "blue" },
    { name: "Olivia Green", email: "olivia.green@design.com", id: "EMP-004", dept: "Design", role: "Graphic Designer", net: "₹45,000", status: "Paid", date: "31 May 2024", avatar: "OG", tone: "green" },
    { name: "James Carter", email: "james.carter@design.com", id: "EMP-005", dept: "SEO", role: "SEO Specialist", net: "₹40,000", status: "Paid", date: "31 May 2024", avatar: "JC", tone: "orange" },
    { name: "Sophia Brown", email: "sophia.brown@design.com", id: "EMP-006", dept: "Content", role: "Content Writer", net: "₹35,000", status: "Paid", date: "31 May 2024", avatar: "SB", tone: "purple" },
    { name: "Michael Johnson", email: "michael.johnson@design.com", id: "EMP-007", dept: "Development", role: "Frontend Developer", net: "₹55,000", status: "Paid", date: "31 May 2024", avatar: "MJ", tone: "dark" },
    { name: "Liam Smith", email: "liam.smith@design.com", id: "EMP-008", dept: "Development", role: "Backend Developer", net: "₹55,000", status: "Paid", date: "31 May 2024", avatar: "LS", tone: "blue" },
    { name: "Isabella Taylor", email: "isabella.taylor@design.com", id: "EMP-009", dept: "HR", role: "HR Executive", net: "₹32,000", status: "Paid", date: "31 May 2024", avatar: "IT", tone: "orange" },
    { name: "William Davis", email: "william.davis@design.com", id: "EMP-010", dept: "Finance", role: "Accountant", net: "₹38,000", status: "Paid", date: "31 May 2024", avatar: "WD", tone: "green" },
  ];

  const recentPayslips = [
    { name: "Alex Morgan", month: "May 2024", date: "31 May 2024", avatar: "AM", tone: "dark" },
    { name: "Emma White", month: "May 2024", date: "31 May 2024", avatar: "EW", tone: "purple" },
    { name: "David Lee", month: "May 2024", date: "31 May 2024", avatar: "DL", tone: "blue" },
    { name: "Olivia Green", month: "May 2024", date: "31 May 2024", avatar: "OG", tone: "green" },
  ];

  const statusClass = (status) => {
    if (status === "Paid") return "crmStatus--paid";
    return "crmStatus--pending";
  };

  return (
    <div className="crmIncome crmSalary">
      <div className="crmIncome__header">
        <div>
          <div className="crmIncome__title">Salary Management</div>
          <div className="crmIncome__subtitle">Manage employee salaries, payroll and salary history.</div>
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
              <span>{month}</span>
            </button>

            {isDateOpen ? (
              <div className="crmDatePopover" role="dialog" aria-label="Select month" onMouseDown={(e) => e.stopPropagation()}>
                <div className="crmDatePopover__title">Month</div>
                <div className="crmSalary__monthWrap">
                  <label className="crmDatePopover__field">
                    <span className="crmDatePopover__label">Select</span>
                    <input
                      ref={monthInputRef}
                      type="month"
                      value="2024-05"
                      onChange={() => setMonth("May 2024")}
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
            <span>Process Salary</span>
            <ChevronDown size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="crmSalary__stats">
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Total Employees</div>
            <div className="crmStatCard__value">24</div>
            <div className="crmStatCard__delta">— No change</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--green">
            <Wallet size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Total Payroll</div>
            <div className="crmStatCard__value">₹8,45,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 8.6% from Apr 2024</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--orange">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2v20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M17 6H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Net Pay</div>
            <div className="crmStatCard__value">₹7,72,650</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 8.4% from Apr 2024</div>
          </div>
        </div>

        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--purple">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2v20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M7 7h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M7 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M7 12h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Deductions</div>
            <div className="crmStatCard__value">₹72,350</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 9.1% from Apr 2024</div>
          </div>
        </div>
      </div>

      <div className="crmSalary__tabs" role="tablist" aria-label="Salary tabs">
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

      <div className="crmIncome__layout">
        <div className="crmIncome__main">
          <section className="crmCard">
            <div className="crmEmployees__controls">
              <input className="crmIncome__search crmEmployees__search" type="search" placeholder="Search employees..." />
              <select className="crmControl crmEmployees__select" defaultValue="All Departments">
                <option>All Departments</option>
                <option>Design</option>
                <option>Development</option>
                <option>Marketing</option>
                <option>SEO</option>
              </select>
              <select className="crmControl crmEmployees__select" defaultValue="All Designations">
                <option>All Designations</option>
                <option>UI/UX Designer</option>
                <option>Full Stack Developer</option>
                <option>Marketing Manager</option>
              </select>
              <select className="crmControl crmEmployees__select" defaultValue="All Status">
                <option>All Status</option>
                <option>Paid</option>
                <option>Pending</option>
              </select>

              <div className="crmEmployees__controlsRight">
                <button type="button" className="crmBtn crmBtn--ghost crmIncome__exportBtn">
                  <Download size={16} strokeWidth={2} />
                  <span>Export</span>
                </button>
                <button type="button" className="crmBtn crmBtn--ghost crmEmployees__iconBtn" aria-label="List view">
                  ≡
                </button>
                <button type="button" className="crmBtn crmBtn--ghost crmEmployees__iconBtn" aria-label="Grid view">
                  ▦
                </button>
              </div>
            </div>

            <div className="crmTableWrap">
              <table className="crmTable crmSalaryTable">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Employee ID</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Net Salary</th>
                    <th>Status</th>
                    <th>Payment Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <div className="crmEmployees__empCell">
                          <span className={`crmAvatar crmEmployees__avatar crmAvatar--${r.tone}`}>{r.avatar}</span>
                          <div className="crmEmployees__empMain">
                            <div className="crmEmployees__empName">{r.name}</div>
                            <div className="crmEmployees__empSub">{r.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="crmEmployees__mono">{r.id}</td>
                      <td>{r.dept}</td>
                      <td>{r.role}</td>
                      <td className="crmIncomeTable__amount">{r.net}</td>
                      <td>
                        <span className={`crmStatus ${statusClass(r.status)}`}>{r.status}</span>
                      </td>
                      <td>{r.date}</td>
                      <td>
                        <div className="crmRowActions">
                          <button type="button" className="crmIconAction" aria-label="View">
                            <Eye size={15} strokeWidth={2} />
                          </button>
                          <button type="button" className="crmIconAction" aria-label="More">
                            <MoreVertical size={15} strokeWidth={2} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="crmIncome__footer">
              <div className="crmClients__entries">Showing 1 to 10 of 24 entries</div>
              <div className="crmPagination" aria-label="Pagination">
                <button type="button" className="crmPageBtn" aria-label="Previous page">‹</button>
                <button type="button" className="crmPageBtn crmPageBtn--active">1</button>
                <button type="button" className="crmPageBtn">2</button>
                <button type="button" className="crmPageBtn">3</button>
                <button type="button" className="crmPageBtn" aria-label="Next page">›</button>
              </div>
            </div>
          </section>
        </div>

        <aside className="crmIncome__side">
          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Payroll Summary (May 2024)</div>
            </div>
            <div className="crmEmpDonut">
              <div className="crmEmpDonut__viz">
                <svg className="crmDonut__svg" viewBox="0 0 120 120" role="img" aria-label="Payroll summary chart">
                  <circle className="crmDonut__track" cx="60" cy="60" r="44" />
                  <circle className="crmDonut__seg crmDonut__seg--blue" cx="60" cy="60" r="44" style={{ "--p": 0.52, "--o": 0 }} />
                  <circle className="crmDonut__seg crmDonut__seg--green" cx="60" cy="60" r="44" style={{ "--p": 0.28, "--o": 0.52 }} />
                  <circle className="crmDonut__seg crmDonut__seg--orange" cx="60" cy="60" r="44" style={{ "--p": 0.12, "--o": 0.8 }} />
                  <circle className="crmDonut__seg crmDonut__seg--purple" cx="60" cy="60" r="44" style={{ "--p": 0.08, "--o": 0.92 }} />
                </svg>
                <div className="crmEmpDonut__center">
                  <div className="crmEmpDonut__num">₹8,45,000</div>
                  <div className="crmEmpDonut__label">Total Payroll</div>
                </div>
              </div>

              <div className="crmDonut__legend">
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--blue" />
                  <span>Basic Pay</span>
                  <span className="crmLegendVal">₹4,40,000 (52.1%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--green" />
                  <span>Allowances</span>
                  <span className="crmLegendVal">₹2,35,000 (27.8%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--orange" />
                  <span>Deductions</span>
                  <span className="crmLegendVal">₹72,350 (8.6%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--purple" />
                  <span>Bonus</span>
                  <span className="crmLegendVal">₹50,000 (5.9%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--gray" />
                  <span>Others</span>
                  <span className="crmLegendVal">₹47,650 (5.6%)</span>
                </div>
              </div>
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Salary Status</div>
            </div>
            <div className="crmSalaryStatus">
              <div className="crmSalaryStatus__row">
                <span className="crmLegendDot crmLegendDot--green" />
                <span className="crmSalaryStatus__label">Paid</span>
                <span className="crmSalaryStatus__count">24</span>
                <div className="crmSalaryStatus__bar">
                  <div className="crmSalaryStatus__fill crmSalaryStatus__fill--green" style={{ width: "100%" }} />
                </div>
                <span className="crmSalaryStatus__pct">100%</span>
              </div>
              <div className="crmSalaryStatus__row">
                <span className="crmLegendDot crmLegendDot--orange" />
                <span className="crmSalaryStatus__label">Processing</span>
                <span className="crmSalaryStatus__count">0</span>
                <div className="crmSalaryStatus__bar">
                  <div className="crmSalaryStatus__fill crmSalaryStatus__fill--orange" style={{ width: "0%" }} />
                </div>
                <span className="crmSalaryStatus__pct">0%</span>
              </div>
              <div className="crmSalaryStatus__row">
                <span className="crmLegendDot crmLegendDot--yellow" />
                <span className="crmSalaryStatus__label">Pending</span>
                <span className="crmSalaryStatus__count">0</span>
                <div className="crmSalaryStatus__bar">
                  <div className="crmSalaryStatus__fill crmSalaryStatus__fill--yellow" style={{ width: "0%" }} />
                </div>
                <span className="crmSalaryStatus__pct">0%</span>
              </div>
              <div className="crmSalaryStatus__row">
                <span className="crmLegendDot crmLegendDot--red" />
                <span className="crmSalaryStatus__label">Failed</span>
                <span className="crmSalaryStatus__count">0</span>
                <div className="crmSalaryStatus__bar">
                  <div className="crmSalaryStatus__fill crmSalaryStatus__fill--red" style={{ width: "0%" }} />
                </div>
                <span className="crmSalaryStatus__pct">0%</span>
              </div>
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Recent Payslips</div>
              <button type="button" className="crmLinkBtn">View All</button>
            </div>
            <div className="crmEmpMiniList">
              {recentPayslips.map((p) => (
                <div className="crmEmpMiniList__row" key={p.name}>
                  <span className={`crmAvatar crmEmpMiniList__avatar crmAvatar--${p.tone}`}>{p.avatar}</span>
                  <div className="crmEmpMiniList__main">
                    <div className="crmEmpMiniList__title">{p.name}</div>
                    <div className="crmEmpMiniList__meta">{p.month}</div>
                  </div>
                  <button type="button" className="crmIconAction" aria-label="Download payslip">
                    <Download size={15} strokeWidth={2} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Quick Actions</div>
            </div>
            <div className="crmSalaryQuick">
              <button type="button" className="crmSalaryQuick__btn">
                <span className="crmSalaryQuick__icon">⟲</span>
                <span>Process Salary</span>
              </button>
              <button type="button" className="crmSalaryQuick__btn">
                <span className="crmSalaryQuick__icon">＋</span>
                <span>Add Allowance</span>
              </button>
              <button type="button" className="crmSalaryQuick__btn">
                <span className="crmSalaryQuick__icon">−</span>
                <span>Add Deduction</span>
              </button>
              <button type="button" className="crmSalaryQuick__btn">
                <span className="crmSalaryQuick__icon">⚙</span>
                <span>Salary Settings</span>
              </button>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Salary;
