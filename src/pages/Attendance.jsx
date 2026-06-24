import { useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarRange,
  ChevronDown,
  Download,
  Eye,
  Filter,
  Fingerprint,
  Import,
  MoreVertical,
  RefreshCw,
  Timer,
  Users,
} from "lucide-react";

const Attendance = () => {
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [dateRange, setDateRange] = useState({ start: "2024-05-22", end: "2024-05-22" });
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
    { name: "Alex Morgan", id: "EMP-001", dept: "Design", in: "09:02 AM", out: "06:15 PM", duration: "9h 13m", status: "Present", source: "Biometric", avatar: "AM", tone: "dark" },
    { name: "Emma White", id: "EMP-002", dept: "Marketing", in: "09:15 AM", out: "06:20 PM", duration: "9h 5m", status: "Late", source: "Biometric", avatar: "EW", tone: "purple" },
    { name: "David Lee", id: "EMP-003", dept: "Development", in: "08:55 AM", out: "06:00 PM", duration: "9h 5m", status: "Present", source: "Biometric", avatar: "DL", tone: "blue" },
    { name: "Olivia Green", id: "EMP-004", dept: "Design", in: "09:05 AM", out: "06:10 PM", duration: "9h 5m", status: "Present", source: "Biometric", avatar: "OG", tone: "green" },
    { name: "James Carter", id: "EMP-005", dept: "SEO", in: "08:45 AM", out: "05:45 PM", duration: "9h 0m", status: "Present", source: "Biometric", avatar: "JC", tone: "orange" },
    { name: "Sophia Brown", id: "EMP-006", dept: "Content", in: "09:23 AM", out: "06:25 PM", duration: "9h 2m", status: "Late", source: "Biometric", avatar: "SB", tone: "purple" },
    { name: "Michael Johnson", id: "EMP-007", dept: "Development", in: "–", out: "–", duration: "–", status: "Absent", source: "–", avatar: "MJ", tone: "dark" },
    { name: "Liam Smith", id: "EMP-008", dept: "Development", in: "–", out: "–", duration: "–", status: "On Leave", source: "–", avatar: "LS", tone: "blue" },
    { name: "Isabella Taylor", id: "EMP-009", dept: "HR", in: "09:00 AM", out: "06:05 PM", duration: "9h 5m", status: "Present", source: "Biometric", avatar: "IT", tone: "orange" },
    { name: "William Davis", id: "EMP-010", dept: "Finance", in: "08:50 AM", out: "05:50 PM", duration: "9h 0m", status: "Present", source: "Biometric", avatar: "WD", tone: "green" },
  ];

  const absentEmployees = [
    { name: "Michael Johnson", id: "EMP-007", status: "Absent", avatar: "MJ", tone: "dark" },
    { name: "Amelia Clark", id: "EMP-011", status: "Absent", avatar: "AC", tone: "purple" },
  ];

  const statusClass = (status) => {
    if (status === "Present") return "crmStatus--active";
    if (status === "Late") return "crmAttStatus--late";
    if (status === "Absent") return "crmStatus--overdue";
    return "crmEmpStatus--onLeave";
  };

  return (
    <div className="crmIncome crmAttendance">
      <div className="crmIncome__header">
        <div>
          <div className="crmIncome__title">Attendance</div>
          <div className="crmIncome__subtitle">Track and manage employee attendance (Biometric)</div>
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
          <button type="button" className="crmBtn crmBtn--ghost">
            <RefreshCw size={16} strokeWidth={2} />
            <span>Sync Biometric</span>
          </button>
          <button type="button" className="crmBtn crmBtn--primary">
            <Import size={16} strokeWidth={2} />
            <span>Import Attendance</span>
            <ChevronDown size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="crmAttendance__stats">
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--green">
            <Users size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Total Employees</div>
            <div className="crmStatCard__value">24</div>
            <div className="crmStatCard__delta">— No change</div>
          </div>
        </div>
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--green">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Present</div>
            <div className="crmStatCard__value">18</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 75.0% of total</div>
          </div>
        </div>
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--orange">
            <Timer size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Late</div>
            <div className="crmStatCard__value">3</div>
            <div className="crmStatCard__delta crmStatCard__delta--down">▼ 12.5% of total</div>
          </div>
        </div>
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--red">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 9 9 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="m9 9 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Absent</div>
            <div className="crmStatCard__value">2</div>
            <div className="crmStatCard__delta crmStatCard__delta--down">▼ 8.3% of total</div>
          </div>
        </div>
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m3 10 8 2 10-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="m11 12-3 9 4-3 3 3 1-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">On Leave</div>
            <div className="crmStatCard__value">1</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 4.2% of total</div>
          </div>
        </div>
      </div>

      <div className="crmAttendance__layout">
        <div className="crmIncome__main">
          <section className="crmCard">
            <div className="crmAttendance__controls">
              <select className="crmControl crmAttendance__select" defaultValue="All Departments">
                <option>All Departments</option>
                <option>Design</option>
                <option>Development</option>
                <option>Marketing</option>
              </select>
              <select className="crmControl crmAttendance__select" defaultValue="All Employees">
                <option>All Employees</option>
                <option>Alex Morgan</option>
                <option>Emma White</option>
                <option>David Lee</option>
              </select>
              <button type="button" className="crmBtn crmBtn--ghost crmAttendance__dateBtn">
                <CalendarRange size={14} strokeWidth={2} />
                <span>{dateLabel}</span>
              </button>
              <select className="crmControl crmAttendance__select" defaultValue="All Status">
                <option>All Status</option>
                <option>Present</option>
                <option>Late</option>
                <option>Absent</option>
                <option>On Leave</option>
              </select>

              <div className="crmEmployees__controlsRight">
                <button type="button" className="crmBtn crmBtn--ghost crmEmployees__iconBtn" aria-label="List view">≡</button>
                <button type="button" className="crmBtn crmBtn--ghost crmEmployees__iconBtn" aria-label="Grid view">▦</button>
                <button type="button" className="crmBtn crmBtn--ghost crmIncome__exportBtn">
                  <Download size={16} strokeWidth={2} />
                  <span>Export</span>
                </button>
              </div>
            </div>

            <div className="crmTableWrap">
              <table className="crmTable crmAttendanceTable">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Check In</th>
                    <th>Check Out</th>
                    <th>Work Duration</th>
                    <th>Status</th>
                    <th>Source</th>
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
                            <div className="crmEmployees__empSub">{r.id}</div>
                          </div>
                        </div>
                      </td>
                      <td>{r.dept}</td>
                      <td><span className="crmAttendance__time">{r.in}</span></td>
                      <td><span className="crmAttendance__time">{r.out}</span></td>
                      <td>{r.duration}</td>
                      <td><span className={`crmStatus ${statusClass(r.status)}`}>{r.status}</span></td>
                      <td>
                        <span className="crmAttendance__source">
                          {r.source === "Biometric" ? <Fingerprint size={14} strokeWidth={2} /> : null}
                          <span>{r.source}</span>
                        </span>
                      </td>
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

            <div className="crmAttendance__footerCard">
              <div className="crmAttendance__footerMain">
                <div className="crmAttendance__footerIcon">
                  <Fingerprint size={18} strokeWidth={2} />
                </div>
                <div>
                  <div className="crmAttendance__footerTitle">Biometric Integration</div>
                  <div className="crmAttendance__footerText">
                    Attendance is synced from biometric devices. Click on "Sync Biometric" to fetch latest records.
                  </div>
                </div>
              </div>
              <button type="button" className="crmLinkBtn">View Devices</button>
            </div>
          </section>
        </div>

        <aside className="crmIncome__side">
          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Attendance Summary</div>
            </div>
            <div className="crmEmpDonut">
              <div className="crmEmpDonut__viz">
                <svg className="crmDonut__svg" viewBox="0 0 120 120" role="img" aria-label="Attendance summary chart">
                  <circle className="crmDonut__track" cx="60" cy="60" r="44" />
                  <circle className="crmDonut__seg crmDonut__seg--green" cx="60" cy="60" r="44" style={{ "--p": 0.75, "--o": 0 }} />
                  <circle className="crmDonut__seg crmDonut__seg--orange" cx="60" cy="60" r="44" style={{ "--p": 0.125, "--o": 0.75 }} />
                  <circle className="crmDonut__seg crmDonut__seg--red" cx="60" cy="60" r="44" style={{ "--p": 0.083, "--o": 0.875 }} />
                  <circle className="crmDonut__seg crmDonut__seg--blue" cx="60" cy="60" r="44" style={{ "--p": 0.042, "--o": 0.958 }} />
                </svg>
                <div className="crmEmpDonut__center">
                  <div className="crmEmpDonut__num">24</div>
                  <div className="crmEmpDonut__label">Total</div>
                </div>
              </div>

              <div className="crmDonut__legend">
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--green" />
                  <span>Present</span>
                  <span className="crmLegendVal">18 (75.0%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--orange" />
                  <span>Late</span>
                  <span className="crmLegendVal">3 (12.5%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--red" />
                  <span>Absent</span>
                  <span className="crmLegendVal">2 (8.3%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--blue" />
                  <span>On Leave</span>
                  <span className="crmLegendVal">1 (4.2%)</span>
                </div>
              </div>
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Today's Overview</div>
            </div>
            <div className="crmAttendanceOverview">
              <div className="crmAttendanceOverview__row">
                <span className="crmAttendanceOverview__icon crmAttendanceOverview__icon--green" />
                <span className="crmAttendanceOverview__label">Average Check In</span>
                <span className="crmAttendanceOverview__value">09:02 AM</span>
              </div>
              <div className="crmAttendanceOverview__row">
                <span className="crmAttendanceOverview__icon crmAttendanceOverview__icon--orange" />
                <span className="crmAttendanceOverview__label">Average Check Out</span>
                <span className="crmAttendanceOverview__value">06:05 PM</span>
              </div>
              <div className="crmAttendanceOverview__row">
                <span className="crmAttendanceOverview__icon crmAttendanceOverview__icon--blue" />
                <span className="crmAttendanceOverview__label">Average Work Duration</span>
                <span className="crmAttendanceOverview__value">9h 03m</span>
              </div>
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Absent Employees (2)</div>
              <button type="button" className="crmLinkBtn">View All</button>
            </div>
            <div className="crmEmpMiniList">
              {absentEmployees.map((p) => (
                <div className="crmEmpMiniList__row" key={p.name}>
                  <span className={`crmAvatar crmEmpMiniList__avatar crmAvatar--${p.tone}`}>{p.avatar}</span>
                  <div className="crmEmpMiniList__main">
                    <div className="crmEmpMiniList__title">{p.name}</div>
                    <div className="crmEmpMiniList__meta">{p.id}</div>
                  </div>
                  <div className="crmAttendance__absentTag">Absent</div>
                </div>
              ))}
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Import Attendance</div>
            </div>
            <div className="crmAttendanceImport">
              <Import size={28} strokeWidth={2} />
              <div className="crmAttendanceImport__title">Drag & drop your file here</div>
              <button type="button" className="crmBtn crmBtn--ghost">
                <span>Choose File</span>
              </button>
              <div className="crmAttendanceImport__meta">Supports: CSV, XLS, XLSX</div>
            </div>
            <button type="button" className="crmLinkBtn crmAttendanceImport__link">Download Sample File</button>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Attendance;
