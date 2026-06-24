import { Bell, ChevronDown, Menu, MessageSquare, Search } from "lucide-react";

const Topbar = ({ onToggleSidebar }) => {
  return (
    <header className="crmTopbar" aria-label="Top navigation">
      <div className="crmTopbar__left">
        <button
          type="button"
          aria-label="Open menu"
          className="crmTopbar__iconBtn"
          onClick={onToggleSidebar}
        >
          <Menu className="crmTopbar__icon" size={18} strokeWidth={2} />
        </button>

        <div className="crmTopbar__searchWrap">
          <Search className="crmTopbar__searchIcon" size={16} strokeWidth={2} />
          <input className="crmTopbar__searchInput" type="search" placeholder="Search here..." />
        </div>
      </div>

      <div className="crmTopbar__right">
        <button type="button" aria-label="Notifications" className="crmTopbar__iconBtn crmTopbar__iconBtn--dot">
          <Bell className="crmTopbar__icon" size={18} strokeWidth={2} />
          <span className="crmTopbar__dot" />
        </button>

        <button type="button" aria-label="Messages" className="crmTopbar__iconBtn crmTopbar__iconBtn--dot">
          <MessageSquare className="crmTopbar__icon" size={18} strokeWidth={2} />
          <span className="crmTopbar__dot" />
        </button>

        <div className="crmTopbar__divider" />

        <button type="button" aria-label="User menu" className="crmTopbar__userBtn">
          <div className="crmTopbar__avatar" aria-hidden="true">
            JD
          </div>
          <div className="crmTopbar__userMeta">
            <span className="crmTopbar__userName">John Doe</span>
            <span className="crmTopbar__userRole">Admin</span>
          </div>
          <ChevronDown className="crmTopbar__chev" size={16} strokeWidth={2} />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
