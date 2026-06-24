import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarRange, ChevronDown, Download, Eye, Filter, MoreVertical, Pencil, Plus, Users, Wallet } from "lucide-react";

const Employees = () => {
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

  const employees = [
    { id: "EMP-001", name: "Alex Morgan", email: "alex.morgan@design.com", phone: "+91 98765 43210", dept: "Design", role: "UI/UX Designer", status: "Active", join: "15 Jan 2023", avatar: "AM", tone: "dark" },
    { id: "EMP-002", name: "Emma White", email: "emma.white@design.com", phone: "+91 92345 67890", dept: "Marketing", role: "Marketing Manager", status: "Active", join: "10 Feb 2023", avatar: "EW", tone: "purple" },
    { id: "EMP-003", name: "David Lee", email: "david.lee@design.com", phone: "+91 99887 66554", dept: "Development", role: "Full Stack Developer", status: "Active", join: "05 Mar 2023", avatar: "DL", tone: "blue" },
    { id: "EMP-004", name: "Olivia Green", email: "olivia.green@design.com", phone: "+91 98712 34556", dept: "Design", role: "Graphic Designer", status: "On Leave", join: "20 Mar 2023", avatar: "OG", tone: "green" },
    { id: "EMP-005", name: "James Carter", email: "james.carter@design.com", phone: "+91 87654 32109", dept: "SEO", role: "SEO Specialist", status: "Active", join: "12 Apr 2023", avatar: "JC", tone: "orange" },
    { id: "EMP-006", name: "Sophia Brown", email: "sophia.brown@design.com", phone: "+91 78901 23456", dept: "Content", role: "Content Writer", status: "Active", join: "18 Apr 2023", avatar: "SB", tone: "purple" },
    { id: "EMP-007", name: "Michael Johnson", email: "michael.johnson@design.com", phone: "+91 94567 81234", dept: "Development", role: "Frontend Developer", status: "Active", join: "01 May 2023", avatar: "MJ", tone: "dark" },
    { id: "EMP-008", name: "Liam Smith", email: "liam.smith@design.com", phone: "+91 93456 78901", dept: "Development", role: "Backend Developer", status: "On Leave", join: "10 May 2023", avatar: "LS", tone: "blue" },
    { id: "EMP-009", name: "Isabella Taylor", email: "isabella.taylor@design.com", phone: "+91 91228 33445", dept: "HR", role: "HR Executive", status: "Active", join: "15 Jun 2023", avatar: "IT", tone: "orange" },
    { id: "EMP-010", name: "William Davis", email: "william.davis@design.com", phone: "+91 90876 54432", dept: "Finance", role: "Accountant", status: "Active", join: "01 Jul 2023", avatar: "WD", tone: "green" },
  ];

  const statusClass = (status) => {
    if (status === "On Leave") return "crmEmpStatus--onLeave";
    return "crmStatus--active";
  };

  const recentJoins = [
    { name: "William Davis", role: "Accountant", date: "01 Jul 2023", avatar: "WD", tone: "green" },
    { name: "Isabella Taylor", role: "HR Executive", date: "15 Jun 2023", avatar: "IT", tone: "orange" },
    { name: "Michael Johnson", role: "Frontend Developer", date: "01 May 2023", avatar: "MJ", tone: "dark" },
    { name: "Sophia Brown", role: "Content Writer", date: "20 Apr 2023", avatar: "SB", tone: "purple" },
  ];

  const birthdays = [
    { name: "Emma White", role: "Marketing Manager", date: "23 May", avatar: "EW", tone: "purple" },
    { name: "David Lee", role: "Full Stack Developer", date: "28 May", avatar: "DL", tone: "blue" },
    { name: "Olivia Green", role: "Graphic Designer", date: "02 Jun", avatar: "OG", tone: "green" },
    { name: "James Carter", role: "SEO Specialist", date: "10 Jun", avatar: "JC", tone: "orange" },
  ];

  return (
    <div className="crmIncome crmEmployees">
      <div className="crmIncome__header">
        <div>
          <div className="crmIncome__title">Employees</div>
          <div className="crmIncome__subtitle">Manage your team members and their information.</div>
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
            <span>Add Employee</span>
            <ChevronDown size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="crmEmployees__stats">
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--purple">
            <Users size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Total Employees</div>
            <div className="crmStatCard__value">24</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 14.3% from last month</div>
          </div>
        </div>
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--green">
            <Users size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Active Employees</div>
            <div className="crmStatCard__value">20</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 11.1% from last month</div>
          </div>
        </div>
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--orange">
            <Users size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">On Leave</div>
            <div className="crmStatCard__value">2</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 5.0% from last month</div>
          </div>
        </div>
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--blue">
            <Users size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Departments</div>
            <div className="crmStatCard__value">6</div>
            <div className="crmStatCard__delta">— No change</div>
          </div>
        </div>
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--red">
            <Wallet size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Total Payroll (May)</div>
            <div className="crmStatCard__value">₹8,45,000</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 8.6% from last month</div>
          </div>
        </div>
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
                <option>HR</option>
              </select>
              <select className="crmControl crmEmployees__select" defaultValue="All Designations">
                <option>All Designations</option>
                <option>UI/UX Designer</option>
                <option>Graphic Designer</option>
                <option>Frontend Developer</option>
                <option>Full Stack Developer</option>
              </select>
              <select className="crmControl crmEmployees__select" defaultValue="All Status">
                <option>All Status</option>
                <option>Active</option>
                <option>On Leave</option>
              </select>

              <div className="crmEmployees__controlsRight">
                <button type="button" className="crmBtn crmBtn--ghost crmEmployees__iconBtn" aria-label="List view">
                  ≡
                </button>
                <button type="button" className="crmBtn crmBtn--ghost crmEmployees__iconBtn" aria-label="Grid view">
                  ▦
                </button>
                <button type="button" className="crmBtn crmBtn--ghost crmIncome__exportBtn">
                  <Download size={16} strokeWidth={2} />
                  <span>Export</span>
                </button>
              </div>
            </div>

            <div className="crmTableWrap">
              <table className="crmTable crmEmployeesTable">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Employee ID</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Email / Phone</th>
                    <th>Status</th>
                    <th>Join Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((e) => (
                    <tr key={e.id}>
                      <td>
                        <div className="crmEmployees__empCell">
                          <span className={`crmAvatar crmEmployees__avatar crmAvatar--${e.tone}`}>{e.avatar}</span>
                          <div className="crmEmployees__empMain">
                            <div className="crmEmployees__empName">{e.name}</div>
                            <div className="crmEmployees__empSub">{e.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="crmEmployees__mono">{e.id}</td>
                      <td>{e.dept}</td>
                      <td>{e.role}</td>
                      <td>
                        <div className="crmEmployees__contact">
                          <div>{e.email}</div>
                          <div className="crmEmployees__muted">{e.phone}</div>
                        </div>
                      </td>
                      <td>
                        <span className={`crmStatus ${statusClass(e.status)}`}>{e.status}</span>
                      </td>
                      <td>{e.join}</td>
                      <td>
                        <div className="crmRowActions">
                          <button type="button" className="crmIconAction" aria-label="View">
                            <Eye size={15} strokeWidth={2} />
                          </button>
                          <button type="button" className="crmIconAction" aria-label="Edit">
                            <Pencil size={15} strokeWidth={2} />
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
              <div className="crmCard__title">Employees by Department</div>
              <button type="button" className="crmLinkBtn">View All</button>
            </div>
            <div className="crmEmpDonut">
              <div className="crmEmpDonut__viz">
                <svg className="crmDonut__svg" viewBox="0 0 120 120" role="img" aria-label="Employees by department chart">
                  <circle className="crmDonut__track" cx="60" cy="60" r="44" />
                  <circle className="crmDonut__seg crmDonut__seg--blue" cx="60" cy="60" r="44" style={{ "--p": 0.33, "--o": 0 }} />
                  <circle className="crmDonut__seg crmDonut__seg--green" cx="60" cy="60" r="44" style={{ "--p": 0.25, "--o": 0.33 }} />
                  <circle className="crmDonut__seg crmDonut__seg--orange" cx="60" cy="60" r="44" style={{ "--p": 0.17, "--o": 0.58 }} />
                  <circle className="crmDonut__seg crmDonut__seg--purple" cx="60" cy="60" r="44" style={{ "--p": 0.13, "--o": 0.75 }} />
                  <circle className="crmDonut__seg crmDonut__seg--gray" cx="60" cy="60" r="44" style={{ "--p": 0.12, "--o": 0.88 }} />
                </svg>
                <div className="crmEmpDonut__center">
                  <div className="crmEmpDonut__num">24</div>
                  <div className="crmEmpDonut__label">Total</div>
                </div>
              </div>

              <div className="crmDonut__legend">
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--blue" />
                  <span>Design</span>
                  <span className="crmLegendVal">8 (33.3%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--green" />
                  <span>Development</span>
                  <span className="crmLegendVal">6 (25.0%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--orange" />
                  <span>Marketing</span>
                  <span className="crmLegendVal">4 (16.7%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--purple" />
                  <span>SEO</span>
                  <span className="crmLegendVal">3 (12.5%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--gray" />
                  <span>Others</span>
                  <span className="crmLegendVal">3 (12.5%)</span>
                </div>
              </div>
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Recent Joins</div>
              <button type="button" className="crmLinkBtn">View All</button>
            </div>
            <div className="crmEmpMiniList">
              {recentJoins.map((p) => (
                <div className="crmEmpMiniList__row" key={p.name}>
                  <span className={`crmAvatar crmEmpMiniList__avatar crmAvatar--${p.tone}`}>{p.avatar}</span>
                  <div className="crmEmpMiniList__main">
                    <div className="crmEmpMiniList__title">{p.name}</div>
                    <div className="crmEmpMiniList__meta">{p.role}</div>
                  </div>
                  <div className="crmEmpMiniList__date">{p.date}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Upcoming Birthdays</div>
              <button type="button" className="crmLinkBtn">View All</button>
            </div>
            <div className="crmEmpMiniList">
              {birthdays.map((p) => (
                <div className="crmEmpMiniList__row" key={p.name}>
                  <span className={`crmAvatar crmEmpMiniList__avatar crmAvatar--${p.tone}`}>{p.avatar}</span>
                  <div className="crmEmpMiniList__main">
                    <div className="crmEmpMiniList__title">{p.name}</div>
                    <div className="crmEmpMiniList__meta">{p.role}</div>
                  </div>
                  <div className="crmEmpMiniList__date">{p.date}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Employee Status</div>
            </div>
            <div className="crmPayStatus">
              <div className="crmPayStatus__item">
                <div className="crmPayStatus__head">
                  <span className="crmLegendDot crmLegendDot--green" />
                  <span className="crmPayStatus__label">Active</span>
                </div>
                <div className="crmPayStatus__val">20</div>
                <div className="crmPayStatus__meta">83.3%</div>
              </div>
              <div className="crmPayStatus__item">
                <div className="crmPayStatus__head">
                  <span className="crmLegendDot crmLegendDot--orange" />
                  <span className="crmPayStatus__label">On Leave</span>
                </div>
                <div className="crmPayStatus__val">2</div>
                <div className="crmPayStatus__meta">8.3%</div>
              </div>
              <div className="crmPayStatus__item">
                <div className="crmPayStatus__head">
                  <span className="crmLegendDot crmLegendDot--red" />
                  <span className="crmPayStatus__label">Resigned</span>
                </div>
                <div className="crmPayStatus__val">1</div>
                <div className="crmPayStatus__meta">4.2%</div>
              </div>
              <div className="crmPayStatus__item">
                <div className="crmPayStatus__head">
                  <span className="crmLegendDot crmLegendDot--gray" />
                  <span className="crmPayStatus__label">Probation</span>
                </div>
                <div className="crmPayStatus__val">1</div>
                <div className="crmPayStatus__meta">4.2%</div>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Employees;
