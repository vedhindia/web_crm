import {
  Banknote,
  Briefcase,
  CalendarCheck,
  ChartNoAxesColumn,
  ChevronRight,
  CreditCard,
  FileText,
  FolderKanban,
  LayoutDashboard,
  ListChecks,
  Settings,
  Truck,
  TrendingDown,
  TrendingUp,
  User,
  Users,
  Wallet,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const Sidebar = ({ onNavigate }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const sections = [
    {
      label: null,
      items: [
        { key: "dashboard", label: "Dashboard", icon: LayoutDashboard, to: "/" },
      ],
    },
    {
      label: "CLIENTS",
      items: [
        { key: "clients", label: "Clients", icon: Users, to: "/clients" },
        { key: "client-projects", label: "Client Projects", icon: FolderKanban, to: "/client-projects" },
      ],
    },
    {
      label: "SALES",
      items: [
        { key: "quotations", label: "Quotations", icon: FileText, to: "/quotations" },
        { key: "invoices", label: "Invoices", icon: Wallet, trailingIcon: ChevronRight, to: "/invoices" },
      ],
    },
    {
      label: "ACCOUNTS",
      items: [
        { key: "income", label: "Income", icon: TrendingUp, to: "/income" },
        { key: "expenses", label: "Expenses", icon: TrendingDown, to: "/expenses" },
        { key: "payments", label: "Payments", icon: CreditCard, to: "/payments" },
      ],
    },
    {
      label: "PROJECTS",
      items: [
        { key: "projects", label: "Projects", icon: Briefcase, to: "/projects" },
        { key: "tasks", label: "Tasks", icon: ListChecks, to: "/tasks" },
      ],
    },
    {
      label: "HRM",
      items: [
        { key: "employees", label: "Employees", icon: User, to: "/employees" },
        { key: "attendance", label: "Attendance", icon: CalendarCheck, to: "/attendance" },
        { key: "salary", label: "Salary", icon: Banknote, to: "/salary" },
      ],
    },
    {
      label: null,
      items: [
        { key: "vendors", label: "Vendors", icon: Truck },
        { key: "reports", label: "Reports", icon: ChartNoAxesColumn },
        { key: "settings", label: "Settings", icon: Settings },
      ],
    },
  ];

  return (
    <aside className="crmSidebar" aria-label="Sidebar navigation">
      <div className="crmSidebar__brand">
        <div className="crmSidebar__logo" aria-hidden="true">
          V
        </div>
        <div>
          <div className="crmSidebar__title">Vedh India</div>
          <div className="crmSidebar__subtitle">Advertising &amp; Marketing</div>
        </div>
      </div>

      <div className="crmSidebar__divider" />

      <nav>
        {sections.map((section, sectionIndex) => (
          <div className="crmSidebar__section" key={`${section.label ?? "section"}-${sectionIndex}`}>
            {section.label ? (
              <div className="crmSidebar__sectionLabel">{section.label}</div>
            ) : null}

            {section.items.map((item) => {
              const Icon = item.icon;
              const TrailingIcon = item.trailingIcon;
              const isActive = item.to ? location.pathname === item.to : false;

              return (
                <button
                  key={item.key}
                  type="button"
                  className={`crmSidebar__item${isActive ? " crmSidebar__item--active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    if (!item.to) return;
                    navigate(item.to);
                    if (typeof onNavigate === "function") onNavigate(item);
                  }}
                >
                  <Icon className="crmSidebar__icon" size={18} strokeWidth={2} />
                  <span className="crmSidebar__text">{item.label}</span>
                  {TrailingIcon ? (
                    <TrailingIcon className="crmSidebar__trailing" size={16} strokeWidth={2} />
                  ) : null}
                </button>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
