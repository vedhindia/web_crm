import { useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarRange,
  CheckSquare,
  ChevronDown,
  Clock3,
  Download,
  Eye,
  Filter,
  MoreVertical,
  Pencil,
  Plus,
  Users,
} from "lucide-react";

const Tasks = () => {
  const [activeTab, setActiveTab] = useState("all");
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
    { key: "all", label: "All Tasks" },
    { key: "mine", label: "My Tasks" },
    { key: "assigned", label: "Assigned to Me" },
    { key: "overdue", label: "Overdue" },
    { key: "completed", label: "Completed" },
  ];

  const rows = [
    { name: "Design Homepage", project: "Website Redesign", assigned: { name: "Alex Morgan", avatar: "AM", tone: "dark" }, priority: "High", dueDate: "10 May 2024", status: "In Progress", progress: 70 },
    { name: "Create Social Media Posts", project: "Social Media Campaign", assigned: { name: "Emma White", avatar: "EW", tone: "purple" }, priority: "Medium", dueDate: "12 May 2024", status: "In Progress", progress: 40 },
    { name: "Setup Google Ads", project: "Social Media Campaign", assigned: { name: "David Lee", avatar: "DL", tone: "orange" }, priority: "High", dueDate: "08 May 2024", status: "Completed", progress: 100 },
    { name: "Develop Brand Guidelines", project: "Brand Identity Design", assigned: { name: "Olivia Green", avatar: "OG", tone: "blue" }, priority: "Medium", dueDate: "15 May 2024", status: "In Progress", progress: 60 },
    { name: "Keyword Research", project: "SEO Optimization", assigned: { name: "James Carter", avatar: "JC", tone: "green" }, priority: "Low", dueDate: "20 May 2024", status: "Pending Review", progress: 90 },
    { name: "Video Script Writing", project: "Product Explainer Video", assigned: { name: "Sophia Brown", avatar: "SB", tone: "purple" }, priority: "Medium", dueDate: "18 May 2024", status: "Not Started", progress: 0 },
    { name: "UI/UX Mockups", project: "Mobile App Design", assigned: { name: "Liam Smith", avatar: "LS", tone: "dark" }, priority: "High", dueDate: "14 May 2024", status: "In Progress", progress: 50 },
    { name: "Content Writing", project: "Content Writing", assigned: { name: "Isabella Taylor", avatar: "IT", tone: "orange" }, priority: "Low", dueDate: "25 May 2024", status: "Not Started", progress: 0 },
    { name: "Fix Technical Issues", project: "E-commerce Development", assigned: { name: "Noah Wilson", avatar: "NW", tone: "blue" }, priority: "High", dueDate: "09 May 2024", status: "Overdue", progress: 20 },
    { name: "Domain & Hosting Setup", project: "Domain & Hosting Setup", assigned: { name: "William Davis", avatar: "WD", tone: "green" }, priority: "Low", dueDate: "16 May 2024", status: "Completed", progress: 100 },
  ];

  const myTasks = [
    { title: "Design Homepage", meta: "Website Redesign", due: "Due in 2 days", tone: "yellow" },
    { title: "Create Social Media Posts", meta: "Social Media Campaign", due: "Due in 4 days", tone: "blue" },
    { title: "UI/UX Mockups", meta: "Mobile App Design", due: "Due in 6 days", tone: "purple" },
    { title: "Fix Technical Issues", meta: "E-commerce Development", due: "Overdue by 1 day", tone: "red" },
  ];

  const upcoming = [
    { title: "Design Homepage", meta: "Website Redesign", due: "10 May 2024", tone: "blue" },
    { title: "Setup Google Ads", meta: "Social Media Campaign", due: "08 May 2024", tone: "yellow" },
    { title: "Fix Technical Issues", meta: "E-commerce Development", due: "09 May 2024", tone: "orange" },
    { title: "UI/UX Mockups", meta: "Mobile App Design", due: "14 May 2024", tone: "purple" },
  ];

  const taskPriority = [
    { label: "High", value: "48 (37.5%)", width: "56%", tone: "red" },
    { label: "Medium", value: "52 (40.6%)", width: "60%", tone: "orange" },
    { label: "Low", value: "28 (21.9%)", width: "34%", tone: "green" },
  ];

  const statusClass = (status) => {
    if (status === "Completed") return "crmStatus--completed";
    if (status === "Overdue") return "crmStatus--overdue";
    if (status === "Pending Review") return "crmTaskStatus--review";
    if (status === "Not Started") return "crmTaskStatus--notStarted";
    return "crmStatus--inProgress";
  };

  const priorityClass = (priority) => {
    if (priority === "High") return "crmTaskPriority--high";
    if (priority === "Low") return "crmTaskPriority--low";
    return "crmTaskPriority--medium";
  };

  return (
    <div className="crmIncome crmTasks">
      <div className="crmIncome__header">
        <div>
          <div className="crmIncome__title">Tasks</div>
          <div className="crmIncome__subtitle">Organize and manage tasks across your projects</div>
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
            <span>Add Task</span>
            <ChevronDown size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="crmPayments__tabs" role="tablist" aria-label="Tasks tabs">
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

      <div className="crmTasks__stats">
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--blue">
            <CheckSquare size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Total Tasks</div>
            <div className="crmStatCard__value">128</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 12.5% from last month</div>
          </div>
        </div>
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--orange">
            <Clock3 size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">In Progress</div>
            <div className="crmStatCard__value">45</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 8.3% from last month</div>
          </div>
        </div>
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--green">
            <CheckSquare size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Completed</div>
            <div className="crmStatCard__value">62</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 15.6% from last month</div>
          </div>
        </div>
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--red">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 8v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M12 3 2 21h20L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Overdue</div>
            <div className="crmStatCard__value">12</div>
            <div className="crmStatCard__delta crmStatCard__delta--down">▼ 5.2% from last month</div>
          </div>
        </div>
        <div className="crmStatCard">
          <div className="crmStatCard__icon crmStatCard__icon--purple">
            <Users size={18} strokeWidth={2} />
          </div>
          <div className="crmStatCard__meta">
            <div className="crmStatCard__label">Pending Review</div>
            <div className="crmStatCard__value">9</div>
            <div className="crmStatCard__delta crmStatCard__delta--up">▲ 10.1% from last month</div>
          </div>
        </div>
      </div>

      <div className="crmTasks__layout">
        <div className="crmIncome__main">
          <section className="crmCard">
            <div className="crmIncome__tableHeader">
              <div className="crmTasks__tableTools">
                <input className="crmIncome__search crmTasks__search" type="search" placeholder="Search tasks..." />
              </div>
              <div className="crmTasks__tableActions">
                <button type="button" className="crmBtn crmBtn--ghost">
                  <span>Group by: None</span>
                  <ChevronDown size={14} strokeWidth={2} />
                </button>
                <button type="button" className="crmBtn crmBtn--ghost crmIncome__exportBtn">
                  <Download size={16} strokeWidth={2} />
                  <span>Export</span>
                </button>
              </div>
            </div>

            <div className="crmTableWrap">
              <table className="crmTable crmTasksTable">
                <thead>
                  <tr>
                    <th />
                    <th>Task Name</th>
                    <th>Project</th>
                    <th>Assigned To</th>
                    <th>Priority</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Progress</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name}>
                      <td><input type="checkbox" aria-label={`Select ${r.name}`} /></td>
                      <td className="crmTasksTable__task">{r.name}</td>
                      <td>{r.project}</td>
                      <td>
                        <div className="crmProjMgr">
                          <span className={`crmAvatar crmProjMgr__avatar crmAvatar--${r.assigned.tone}`}>{r.assigned.avatar}</span>
                          <span className="crmProjMgr__name">{r.assigned.name}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`crmTaskPriority ${priorityClass(r.priority)}`}>{r.priority}</span>
                      </td>
                      <td>{r.dueDate}</td>
                      <td>
                        <span className={`crmStatus ${statusClass(r.status)}`}>{r.status}</span>
                      </td>
                      <td>
                        <div className="crmTasksTable__progressRow">
                          <span className="crmTasksTable__progressVal">{r.progress}%</span>
                          <div className="crmProgress">
                            <div className="crmProgress__bar" style={{ width: `${r.progress}%` }} />
                          </div>
                        </div>
                      </td>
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
              <div className="crmClients__entries">Showing 1 to 10 of 128 entries</div>
              <div className="crmPagination" aria-label="Pagination">
                <button type="button" className="crmPageBtn" aria-label="Previous page">‹</button>
                <button type="button" className="crmPageBtn crmPageBtn--active">1</button>
                <button type="button" className="crmPageBtn">2</button>
                <button type="button" className="crmPageBtn">3</button>
                <button type="button" className="crmPageBtn">4</button>
                <button type="button" className="crmPageBtn">5</button>
                <button type="button" className="crmPageBtn" aria-label="Next page">›</button>
              </div>
            </div>
          </section>
        </div>

        <aside className="crmIncome__side">
          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Tasks by Status</div>
            </div>
            <div className="crmDonut">
              <svg className="crmDonut__svg" viewBox="0 0 120 120" role="img" aria-label="Tasks by status chart">
                <circle className="crmDonut__track" cx="60" cy="60" r="44" />
                <circle className="crmDonut__seg crmDonut__seg--blue" cx="60" cy="60" r="44" style={{ "--p": 0.35, "--o": 0 }} />
                <circle className="crmDonut__seg crmDonut__seg--green" cx="60" cy="60" r="44" style={{ "--p": 0.48, "--o": 0.35 }} />
                <circle className="crmDonut__seg crmDonut__seg--gray" cx="60" cy="60" r="44" style={{ "--p": 0.07, "--o": 0.83 }} />
                <circle className="crmDonut__seg crmDonut__seg--purple" cx="60" cy="60" r="44" style={{ "--p": 0.07, "--o": 0.9 }} />
                <circle className="crmDonut__seg crmDonut__seg--red" cx="60" cy="60" r="44" style={{ "--p": 0.03, "--o": 0.97 }} />
              </svg>

              <div className="crmDonut__legend">
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--blue" />
                  <span>In Progress</span>
                  <span className="crmLegendVal">45 (35.2%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--green" />
                  <span>Completed</span>
                  <span className="crmLegendVal">62 (48.4%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--gray" />
                  <span>Not Started</span>
                  <span className="crmLegendVal">9 (7.0%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--purple" />
                  <span>Pending Review</span>
                  <span className="crmLegendVal">9 (7.0%)</span>
                </div>
                <div className="crmLegendRow">
                  <span className="crmLegendDot crmLegendDot--red" />
                  <span>Overdue</span>
                  <span className="crmLegendVal">12 (9.4%)</span>
                </div>
              </div>
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">My Tasks</div>
              <button type="button" className="crmLinkBtn">View All</button>
            </div>
            <div className="crmTaskMiniList">
              {myTasks.map((item) => (
                <div key={item.title} className="crmTaskMiniList__row">
                  <span className={`crmTaskMiniList__icon crmTaskMiniList__icon--${item.tone}`} />
                  <div className="crmTaskMiniList__main">
                    <div className="crmTaskMiniList__title">{item.title}</div>
                    <div className="crmTaskMiniList__meta">{item.meta}</div>
                  </div>
                  <div className={`crmTaskMiniList__due${item.due.includes("Overdue") ? " crmTaskMiniList__due--late" : ""}`}>{item.due}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Upcoming Deadlines</div>
              <button type="button" className="crmLinkBtn">View All</button>
            </div>
            <div className="crmTaskMiniList">
              {upcoming.map((item) => (
                <div key={item.title} className="crmTaskMiniList__row">
                  <span className={`crmTaskMiniList__icon crmTaskMiniList__icon--${item.tone}`} />
                  <div className="crmTaskMiniList__main">
                    <div className="crmTaskMiniList__title">{item.title}</div>
                    <div className="crmTaskMiniList__meta">{item.meta}</div>
                  </div>
                  <div className="crmTaskMiniList__due">{item.due}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="crmCard">
            <div className="crmCard__header">
              <div className="crmCard__title">Task Priority</div>
            </div>
            <div className="crmTaskPriorityStats">
              {taskPriority.map((item) => (
                <div key={item.label} className="crmTaskPriorityStats__row">
                  <div className="crmTaskPriorityStats__label">{item.label}</div>
                  <div className="crmTaskPriorityStats__bar">
                    <div className={`crmTaskPriorityStats__fill crmTaskPriorityStats__fill--${item.tone}`} style={{ width: item.width }} />
                  </div>
                  <div className="crmTaskPriorityStats__value">{item.value}</div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Tasks;
