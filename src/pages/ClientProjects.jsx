import { useEffect, useState } from "react";
import {
  Calendar,
  ChevronDown,
  Clock,
  Eye,
  FileText,
  Filter,
  FolderKanban,
  Hash,
  IndianRupee,
  MoreVertical,
  Plus,
  Search,
  Tags,
  Users,
  X,
} from "lucide-react";

const ClientProjects = () => {
  const [isAddProjectOpen, setIsAddProjectOpen] = useState(false);

  useEffect(() => {
    if (!isAddProjectOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsAddProjectOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAddProjectOpen]);

  const projects = [
    {
      name: "Website Redesign",
      client: "Acme Corporation",
      service: "Web Development",
      manager: "Alex Morgan",
      managerInitials: "AM",
      start: "01 May 2024",
      due: "30 Jun 2024",
      status: "In Progress",
      progress: 65,
      avatarClass: "crmAvatar--blue",
    },
    {
      name: "Social Media Campaign",
      client: "PixelCraft Designs",
      service: "Social Media Marketing",
      manager: "Emma White",
      managerInitials: "EW",
      start: "10 May 2024",
      due: "10 Jun 2024",
      status: "In Progress",
      progress: 40,
      avatarClass: "crmAvatar--purple",
    },
    {
      name: "Brand Identity Design",
      client: "Creative Studio",
      service: "Branding",
      manager: "David Lee",
      managerInitials: "DL",
      start: "15 Apr 2024",
      due: "15 May 2024",
      status: "Completed",
      progress: 100,
      avatarClass: "crmAvatar--orange",
    },
    {
      name: "SEO Optimization",
      client: "TechSolutions",
      service: "SEO",
      manager: "James Carter",
      managerInitials: "JC",
      start: "20 Apr 2024",
      due: "20 Jun 2024",
      status: "Pending",
      progress: 20,
      avatarClass: "crmAvatar--dark",
    },
    {
      name: "Product Explainer Video",
      client: "Branding Hub",
      service: "Video Production",
      manager: "Olivia Green",
      managerInitials: "OG",
      start: "05 May 2024",
      due: "05 Jun 2024",
      status: "In Progress",
      progress: 70,
      avatarClass: "crmAvatar--green",
    },
  ];

  return (
    <div className="crmClientProjects">
      <div className="crmClientProjects__header">
        <div>
          <div className="crmClientProjects__title">Client Projects</div>
          <div className="crmClientProjects__subtitle">Manage all projects for your clients</div>
        </div>

        <div className="crmClientProjects__actions">
          <button type="button" className="crmBtn crmBtn--ghost">
            <Filter size={16} strokeWidth={2} />
            <span>Filters</span>
            <ChevronDown size={16} strokeWidth={2} />
          </button>
          <button
            type="button"
            className="crmBtn crmBtn--primary"
            onClick={() => setIsAddProjectOpen(true)}
          >
            <Plus size={16} strokeWidth={2} />
            <span>New Project</span>
          </button>
        </div>
      </div>

      <section className="crmCard">
        <div className="crmClientProjects__filters">
          <select className="crmSelect" aria-label="All clients">
            <option>All Clients</option>
            <option>Acme Corporation</option>
            <option>PixelCraft Designs</option>
            <option>TechSolutions</option>
            <option>Creative Studio</option>
            <option>Branding Hub</option>
          </select>

          <select className="crmSelect" aria-label="All status">
            <option>All Status</option>
            <option>In Progress</option>
            <option>Completed</option>
            <option>Pending</option>
          </select>

          <div className="crmClientProjects__searchRow">
            <Search className="crmClientProjects__searchIcon" size={16} strokeWidth={2} />
            <input className="crmClientProjects__searchInput" type="search" placeholder="Search projects..." />
          </div>
        </div>

        <div className="crmTableWrap">
          <table className="crmTable crmClientProjectsTable">
            <thead>
              <tr>
                <th>Project Name</th>
                <th>Client Name</th>
                <th>Service</th>
                <th>Project Manager</th>
                <th>Start Date</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Progress</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={`${p.client}-${p.name}`}>
                  <td className="crmClientProjectsTable__projectName">{p.name}</td>
                  <td>{p.client}</td>
                  <td>{p.service}</td>
                  <td>
                    <div className="crmManagerCell">
                      <span className={`crmAvatar ${p.avatarClass}`}>{p.managerInitials}</span>
                      <span className="crmManagerCell__name">{p.manager}</span>
                    </div>
                  </td>
                  <td>{p.start}</td>
                  <td>{p.due}</td>
                  <td>
                    <span
                      className={`crmStatus ${
                        p.status === "Completed"
                          ? "crmStatus--completed"
                          : p.status === "Pending"
                            ? "crmStatus--cpPending"
                            : "crmStatus--inProgress"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td>
                    <div className="crmProgress">
                      <span className="crmProgress__value">{p.progress}%</span>
                      <div
                        className="crmProgress__bar"
                        role="progressbar"
                        aria-valuenow={p.progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          className={`crmProgress__fill ${
                            p.status === "Completed"
                              ? "crmProgress__fill--green"
                              : p.status === "Pending"
                                ? "crmProgress__fill--orange"
                                : "crmProgress__fill--blue"
                          }`}
                          style={{ width: `${p.progress}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="crmRowActions">
                      <button type="button" className="crmIconAction" aria-label="View project">
                        <Eye size={16} strokeWidth={2} />
                      </button>
                      <button type="button" className="crmIconAction" aria-label="More actions">
                        <MoreVertical size={16} strokeWidth={2} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="crmClientProjects__footer">
          <div className="crmClientProjects__entries">Showing 1 to 5 of 18 entries</div>
          <div className="crmPagination" aria-label="Pagination">
            <button type="button" className="crmPageBtn" aria-label="Previous page">
              ‹
            </button>
            <button type="button" className="crmPageBtn crmPageBtn--active">
              1
            </button>
            <button type="button" className="crmPageBtn">2</button>
            <button type="button" className="crmPageBtn">3</button>
            <button type="button" className="crmPageBtn">…</button>
            <button type="button" className="crmPageBtn">4</button>
            <button type="button" className="crmPageBtn" aria-label="Next page">
              ›
            </button>
          </div>
        </div>
      </section>

      {isAddProjectOpen ? (
        <div
          className="crmModal"
          role="dialog"
          aria-modal="true"
          aria-label="Add New Project"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setIsAddProjectOpen(false);
          }}
        >
          <div className="crmModal__dialog" role="document" onMouseDown={(e) => e.stopPropagation()}>
            <div className="crmModal__header">
              <div>
                <div className="crmModal__title">Add New Project</div>
                <div className="crmModal__subtitle">Fill in the details below to create a new project</div>
              </div>
              <button type="button" className="crmModal__close" aria-label="Close" onClick={() => setIsAddProjectOpen(false)}>
                <X size={18} strokeWidth={2} />
              </button>
            </div>

            <div className="crmModal__body">
              <div className="crmModal__section">
                <div className="crmModal__sectionHeader">
                  <FolderKanban size={16} strokeWidth={2} />
                  <span>Project Information</span>
                </div>

                <div className="crmModal__grid3">
                  <label className="crmField">
                    <span className="crmField__label">
                      Project Name <span className="crmReq">*</span>
                    </span>
                    <input className="crmControl" placeholder="Enter project name" />
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">
                      Client <span className="crmReq">*</span>
                    </span>
                    <select className="crmControl">
                      <option value="">Select client</option>
                      <option>Acme Corporation</option>
                      <option>PixelCraft Designs</option>
                      <option>TechSolutions</option>
                      <option>Creative Studio</option>
                      <option>Branding Hub</option>
                    </select>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Project Code</span>
                    <div className="crmControlIcon">
                      <Hash className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" placeholder="Enter project code (optional)" />
                    </div>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">
                      Project Type <span className="crmReq">*</span>
                    </span>
                    <select className="crmControl">
                      <option value="">Select project type</option>
                      <option>Web Development</option>
                      <option>Branding</option>
                      <option>SEO</option>
                      <option>Marketing</option>
                    </select>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">
                      Priority <span className="crmReq">*</span>
                    </span>
                    <select className="crmControl">
                      <option value="">Select priority</option>
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">
                      Start Date <span className="crmReq">*</span>
                    </span>
                    <div className="crmControlIcon">
                      <Calendar className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" type="date" />
                    </div>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">End Date</span>
                    <div className="crmControlIcon">
                      <Calendar className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" type="date" />
                    </div>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Estimated Hours</span>
                    <div className="crmControlIcon">
                      <Clock className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" placeholder="Enter estimated hours" />
                    </div>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Budget (₹)</span>
                    <div className="crmControlIcon">
                      <IndianRupee className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" placeholder="Enter project budget" />
                    </div>
                  </label>
                </div>
              </div>

              <div className="crmModal__section">
                <div className="crmModal__sectionHeader">
                  <FileText size={16} strokeWidth={2} />
                  <span>Project Details</span>
                </div>

                <div className="crmModal__grid3">
                  <label className="crmField">
                    <span className="crmField__label">
                      Project Manager <span className="crmReq">*</span>
                    </span>
                    <select className="crmControl">
                      <option value="">Select project manager</option>
                      <option>Alex Morgan</option>
                      <option>Emma White</option>
                      <option>David Lee</option>
                      <option>James Carter</option>
                      <option>Olivia Green</option>
                    </select>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Team Members</span>
                    <select className="crmControl">
                      <option value="">Select team members</option>
                      <option>Design Team</option>
                      <option>Dev Team</option>
                      <option>Marketing Team</option>
                    </select>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">
                      Status <span className="crmReq">*</span>
                    </span>
                    <select className="crmControl">
                      <option value="">Select status</option>
                      <option>In Progress</option>
                      <option>To Do</option>
                      <option>On Hold</option>
                      <option>Completed</option>
                    </select>
                  </label>

                  <label className="crmField crmModal__spanAll">
                    <span className="crmField__label">Description</span>
                    <textarea className="crmControl crmControl--textarea" rows={4} placeholder="Enter project description" />
                  </label>
                </div>
              </div>

              <div className="crmModal__section crmModal__section--last">
                <div className="crmModal__sectionHeader">
                  <Users size={16} strokeWidth={2} />
                  <span>Additional Information</span>
                </div>

                <div className="crmModal__grid3">
                  <label className="crmField">
                    <span className="crmField__label">Tags</span>
                    <div className="crmControlIcon">
                      <Tags className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" placeholder="Enter tags (e.g. web, design, marketing)" />
                    </div>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Reference</span>
                    <input className="crmControl" placeholder="Enter reference (optional)" />
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Notes</span>
                    <textarea className="crmControl crmControl--textarea" rows={2} placeholder="Enter additional notes (optional)" />
                  </label>
                </div>
              </div>
            </div>

            <div className="crmModal__footer">
              <button type="button" className="crmModal__btn crmModal__btn--ghost" onClick={() => setIsAddProjectOpen(false)}>
                <X size={16} strokeWidth={2} />
                <span>Cancel</span>
              </button>
              <button type="button" className="crmModal__btn crmModal__btn--primary">
                <span>Save Project</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default ClientProjects;
