import { useEffect, useState } from "react";
import {
  Archive,
  Building2,
  CreditCard,
  Download,
  Eye,
  FileText,
  Filter,
  Globe,
  Hash,
  Mail,
  MapPin,
  MessageCircle,
  MoreVertical,
  Phone,
  Plus,
  Trash2,
  User,
  X,
} from "lucide-react";

const Clients = () => {
  const [isAddClientOpen, setIsAddClientOpen] = useState(false);
  const [isClientDetailsOpen, setIsClientDetailsOpen] = useState(false);
  const [isEditClientOpen, setIsEditClientOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [activeClientTab, setActiveClientTab] = useState("overview");
  const [openActionsFor, setOpenActionsFor] = useState(null);

  useEffect(() => {
    if (!isAddClientOpen && !isClientDetailsOpen && !isEditClientOpen && !openActionsFor) return;

    const handleKeyDown = (e) => {
      if (e.key !== "Escape") return;
      if (isClientDetailsOpen) setIsClientDetailsOpen(false);
      if (isEditClientOpen) setIsEditClientOpen(false);
      if (isAddClientOpen) setIsAddClientOpen(false);
      if (openActionsFor) setOpenActionsFor(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAddClientOpen, isClientDetailsOpen, isEditClientOpen, openActionsFor]);

  useEffect(() => {
    if (!openActionsFor) return;

    const handleMouseDown = (e) => {
      if (e.target.closest(".crmActionsMenu")) return;
      if (e.target.closest(".crmMoreActionsBtn")) return;
      setOpenActionsFor(null);
    };

    window.addEventListener("mousedown", handleMouseDown);
    return () => window.removeEventListener("mousedown", handleMouseDown);
  }, [openActionsFor]);

  const clients = [
    {
      name: "Acme Corporation",
      contact: "Robert Johnson",
      email: "robert@acme.com",
      phone: "+91 98765 43210",
      gst: "27AABCU9603R1Z5",
      outstanding: "₹85,000",
      status: "Active",
      avatarText: "AC",
      avatarClass: "crmAvatar--dark",
    },
    {
      name: "PixelCraft Designs",
      contact: "Jennifer Smith",
      email: "jennifer@pixelcraft.com",
      phone: "+91 91234 56789",
      gst: "27AACCPS721B1Z8",
      outstanding: "₹45,000",
      status: "Active",
      avatarText: "P",
      avatarClass: "crmAvatar--purple",
    },
    {
      name: "TechSolutions",
      contact: "Michael Brown",
      email: "michael@techsolutions.com",
      phone: "+91 99876 54321",
      gst: "27AABCT1234C1Z9",
      outstanding: "₹1,25,000",
      status: "Active",
      avatarText: "TS",
      avatarClass: "crmAvatar--blue",
    },
    {
      name: "Creative Studio",
      contact: "David Wilson",
      email: "david@creativestudio.com",
      phone: "+91 92345 67890",
      gst: "27AACCS5567D1Z1",
      outstanding: "₹75,000",
      status: "Inactive",
      avatarText: "CS",
      avatarClass: "crmAvatar--orange",
    },
    {
      name: "Branding Hub",
      contact: "Sarah Taylor",
      email: "sarah@brandinghub.com",
      phone: "+91 93456 78901",
      gst: "27AABCB3345E1Z2",
      outstanding: "₹60,000",
      status: "Active",
      avatarText: "BH",
      avatarClass: "crmAvatar--green",
    },
  ];

  const clientDetails = selectedClient
    ? {
        since: "Since 12 Jan 2023",
        clientId: "CLI-1001",
        contact: selectedClient.contact,
        email: selectedClient.email,
        phone: selectedClient.phone,
        gst: selectedClient.gst,
        website: "www.acme.com",
        status: selectedClient.status,
        billing: {
          name: selectedClient.name,
          line1: "123 Business Street",
          line2: "Suite 456, Andheri East",
          city: "Mumbai",
          state: "Maharashtra",
          pin: "400069",
          country: "India",
        },
        kpis: [
          { label: "Outstanding Amount", value: selectedClient.outstanding, tone: "orange" },
          { label: "Active Projects", value: "3", tone: "blue" },
          { label: "Total Invoices", value: "12", tone: "purple" },
          { label: "Total Paid", value: "₹2,45,000", tone: "green" },
        ],
        recentProjects: [
          { name: "Website Redesign", status: "In Progress", date: "01 May 2024" },
          { name: "SEO Optimization", status: "Pending", date: "20 Apr 2024" },
          { name: "Social Media Campaign", status: "Completed", date: "10 Mar 2024" },
        ],
        recentInvoices: [
          { no: "INV-1024", amount: "₹85,000", status: "Paid" },
          { no: "INV-1023", amount: "₹45,000", status: "Pending" },
          { no: "INV-1022", amount: "₹75,000", status: "Paid" },
        ],
      }
    : null;

  return (
    <div className="crmClients">
      <div className="crmClients__header">
        <div>
          <div className="crmClients__title">Clients</div>
          <div className="crmClients__subtitle">Manage and view all your clients</div>
        </div>

        <div className="crmClients__actions">
          <button type="button" className="crmBtn crmBtn--ghost">
            <Filter size={16} strokeWidth={2} />
            <span>Filters</span>
          </button>
          <button
            type="button"
            className="crmBtn crmBtn--primary"
            onClick={() => setIsAddClientOpen(true)}
          >
            <Plus size={16} strokeWidth={2} />
            <span>Add Client</span>
          </button>
        </div>
      </div>

      <section className="crmCard">
        <div className="crmClients__searchRow">
          {/* <Search className="crmClients__searchIco
          n" size={16} strokeWidth={2} /> */}
          <input className="crmClients__searchInput" type="search" placeholder="Search clients..." />
        </div>

        <div className="crmTableWrap">
          <table className="crmTable crmClientsTable">
            <thead>
              <tr>
                <th>Client Name</th>
                <th>Contact Person</th>
                <th>Email / Phone</th>
                <th>GST Number</th>
                <th>Outstanding</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => (
                <tr key={c.gst}>
                  <td>
                    <div className="crmClientCell">
                      <span className={`crmAvatar ${c.avatarClass}`}>{c.avatarText}</span>
                      <span className="crmClientCell__name">{c.name}</span>
                    </div>
                  </td>
                  <td>{c.contact}</td>
                  <td>
                    <div className="crmClientContact">
                      <div className="crmClientContact__email">{c.email}</div>
                      <div className="crmClientContact__phone">{c.phone}</div>
                    </div>
                  </td>
                  <td className="crmClientsTable__mono">{c.gst}</td>
                  <td className="crmClientsTable__outstanding">{c.outstanding}</td>
                  <td>
                    <span className={`crmStatus ${c.status === "Active" ? "crmStatus--active" : "crmStatus--inactive"}`}>
                      {c.status}
                    </span>
                  </td>
                  <td>
                    <div className="crmRowActions">
                      <button
                        type="button"
                        className="crmIconAction"
                        aria-label="View client"
                        onClick={() => {
                          setSelectedClient(c);
                          setActiveClientTab("overview");
                          setIsClientDetailsOpen(true);
                        }}
                      >
                        <Eye size={16} strokeWidth={2} />
                      </button>
                      <button
                        type="button"
                        className="crmIconAction"
                        aria-label="Edit client"
                        onClick={() => {
                          setSelectedClient(c);
                          setOpenActionsFor(null);
                          setIsEditClientOpen(true);
                        }}
                      >
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        className="crmIconAction crmMoreActionsBtn"
                        aria-label="More actions"
                        onClick={() => setOpenActionsFor((v) => (v === c.name ? null : c.name))}
                      >
                        <MoreVertical size={16} strokeWidth={2} />
                      </button>
                      {openActionsFor === c.name ? (
                        <div className="crmActionsMenu" role="menu" aria-label="More Actions">
                          <div className="crmActionsMenu__title">More Actions</div>
                          <button
                            type="button"
                            className="crmActionsMenu__item"
                            onClick={() => {
                              setSelectedClient(c);
                              setActiveClientTab("overview");
                              setOpenActionsFor(null);
                              setIsClientDetailsOpen(true);
                            }}
                          >
                            <Eye size={16} strokeWidth={2} />
                            <span>View Client</span>
                          </button>
                          <button
                            type="button"
                            className="crmActionsMenu__item"
                            onClick={() => {
                              setSelectedClient(c);
                              setOpenActionsFor(null);
                              setIsEditClientOpen(true);
                            }}
                          >
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M12 20h9" />
                              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                            </svg>
                            <span>Edit Client</span>
                          </button>

                          <div className="crmActionsMenu__sep" />

                          <button type="button" className="crmActionsMenu__item" onClick={() => setOpenActionsFor(null)}>
                            <FileText size={16} strokeWidth={2} />
                            <span>Create Invoice</span>
                          </button>
                          <button type="button" className="crmActionsMenu__item" onClick={() => setOpenActionsFor(null)}>
                            <FileText size={16} strokeWidth={2} />
                            <span>Create Quotation</span>
                          </button>
                          <button type="button" className="crmActionsMenu__item" onClick={() => setOpenActionsFor(null)}>
                            <Plus size={16} strokeWidth={2} />
                            <span>Add Project</span>
                          </button>
                          <button type="button" className="crmActionsMenu__item" onClick={() => setOpenActionsFor(null)}>
                            <CreditCard size={16} strokeWidth={2} />
                            <span>Payment History</span>
                          </button>
                          <button type="button" className="crmActionsMenu__item" onClick={() => setOpenActionsFor(null)}>
                            <Download size={16} strokeWidth={2} />
                            <span>Download PDF</span>
                          </button>
                          <button type="button" className="crmActionsMenu__item" onClick={() => setOpenActionsFor(null)}>
                            <Mail size={16} strokeWidth={2} />
                            <span>Send Email</span>
                          </button>
                          <button type="button" className="crmActionsMenu__item" onClick={() => setOpenActionsFor(null)}>
                            <MessageCircle size={16} strokeWidth={2} />
                            <span>Send WhatsApp</span>
                          </button>
                          <button type="button" className="crmActionsMenu__item" onClick={() => setOpenActionsFor(null)}>
                            <Archive size={16} strokeWidth={2} />
                            <span>Archive Client</span>
                          </button>

                          <div className="crmActionsMenu__sep" />

                          <button type="button" className="crmActionsMenu__item crmActionsMenu__item--danger" onClick={() => setOpenActionsFor(null)}>
                            <Trash2 size={16} strokeWidth={2} />
                            <span>Delete Client</span>
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="crmClients__footer">
          <div className="crmClients__entries">Showing 1 to 5 of 25 entries</div>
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
            <button type="button" className="crmPageBtn">5</button>
            <button type="button" className="crmPageBtn" aria-label="Next page">
              ›
            </button>
          </div>
        </div>
      </section>

      {isAddClientOpen ? (
        <div
          className="crmModal"
          role="dialog"
          aria-modal="true"
          aria-label="Add New Client"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setIsAddClientOpen(false);
          }}
        >
          <div className="crmModal__dialog" role="document" onMouseDown={(e) => e.stopPropagation()}>
            <div className="crmModal__header">
              <div>
                <div className="crmModal__title">Add New Client</div>
                <div className="crmModal__subtitle">Fill in the details below to add a new client</div>
              </div>
              <button type="button" className="crmModal__close" aria-label="Close" onClick={() => setIsAddClientOpen(false)}>
                <X size={18} strokeWidth={2} />
              </button>
            </div>

            <div className="crmModal__body">
              <div className="crmModal__section">
                <div className="crmModal__sectionHeader">
                  <User size={16} strokeWidth={2} />
                  <span>Basic Information</span>
                </div>

                <div className="crmModal__grid3">
                  <label className="crmField">
                    <span className="crmField__label">
                      Company Name <span className="crmReq">*</span>
                    </span>
                    <div className="crmControlIcon">
                      <Building2 className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" placeholder="Enter company name" />
                    </div>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">
                      Contact Person <span className="crmReq">*</span>
                    </span>
                    <div className="crmControlIcon">
                      <User className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" placeholder="Enter contact person name" />
                    </div>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">
                      Email Address <span className="crmReq">*</span>
                    </span>
                    <div className="crmControlIcon">
                      <Mail className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" placeholder="Enter email address" />
                    </div>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">
                      Phone Number <span className="crmReq">*</span>
                    </span>
                    <div className="crmControlIcon">
                      <Phone className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" placeholder="Enter phone number" />
                    </div>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Alternate Number</span>
                    <div className="crmControlIcon">
                      <Phone className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" placeholder="Enter alternate number" />
                    </div>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Website</span>
                    <div className="crmControlIcon">
                      <Globe className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" placeholder="Enter website (optional)" />
                    </div>
                  </label>
                </div>
              </div>

              <div className="crmModal__section">
                <div className="crmModal__sectionHeader">
                  <FileText size={16} strokeWidth={2} />
                  <span>Business Information</span>
                </div>

                <div className="crmModal__grid3">
                  <label className="crmField">
                    <span className="crmField__label">GST Number</span>
                    <div className="crmControlIcon">
                      <Hash className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" placeholder="Enter GST number" />
                    </div>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">PAN Number</span>
                    <div className="crmControlIcon">
                      <Hash className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" placeholder="Enter PAN number" />
                    </div>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Business Type</span>
                    <select className="crmControl">
                      <option value="">Select business type</option>
                      <option>Private Limited</option>
                      <option>Partnership</option>
                      <option>Sole Proprietorship</option>
                    </select>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Industry</span>
                    <select className="crmControl">
                      <option value="">Select industry</option>
                      <option>Technology</option>
                      <option>Manufacturing</option>
                      <option>Services</option>
                    </select>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Annual Turnover</span>
                    <select className="crmControl">
                      <option value="">Select annual turnover</option>
                      <option>0 - 10L</option>
                      <option>10L - 1Cr</option>
                      <option>1Cr+</option>
                    </select>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">No. of Employees</span>
                    <input className="crmControl" placeholder="Enter number of employees" />
                  </label>
                </div>
              </div>

              <div className="crmModal__section">
                <div className="crmModal__sectionHeader">
                  <MapPin size={16} strokeWidth={2} />
                  <span>Address Information</span>
                </div>

                <div className="crmModal__gridAddr">
                  <label className="crmField crmModal__addrBilling">
                    <span className="crmField__label">
                      Billing Address <span className="crmReq">*</span>
                    </span>
                    <textarea className="crmControl crmControl--textarea crmModal__textarea" rows={6} placeholder="Enter complete billing address" />
                  </label>

                  <div className="crmModal__addrRight">
                    <label className="crmField">
                      <span className="crmField__label">
                        City <span className="crmReq">*</span>
                      </span>
                      <input className="crmControl" placeholder="Enter city" />
                    </label>

                    <label className="crmField">
                      <span className="crmField__label">
                        State <span className="crmReq">*</span>
                      </span>
                      <select className="crmControl">
                        <option value="">Select state</option>
                        <option>Karnataka</option>
                        <option>Maharashtra</option>
                        <option>Tamil Nadu</option>
                      </select>
                    </label>

                    <label className="crmField">
                      <span className="crmField__label">
                        Pin Code <span className="crmReq">*</span>
                      </span>
                      <input className="crmControl" placeholder="Enter pin code" />
                    </label>

                    <label className="crmField">
                      <span className="crmField__label">
                        Country <span className="crmReq">*</span>
                      </span>
                      <select className="crmControl">
                        <option>India</option>
                        <option>United States</option>
                        <option>United Kingdom</option>
                      </select>
                    </label>
                  </div>
                </div>
              </div>

              <div className="crmModal__section crmModal__section--last">
                <div className="crmModal__sectionHeader">
                  <CreditCard size={16} strokeWidth={2} />
                  <span>Additional Information</span>
                </div>

                <div className="crmModal__grid3">
                  <label className="crmField">
                    <span className="crmField__label">Payment Terms</span>
                    <select className="crmControl">
                      <option value="">Select payment terms</option>
                      <option>Net 7 Days</option>
                      <option>Net 15 Days</option>
                      <option>Net 30 Days</option>
                    </select>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Credit Limit (₹)</span>
                    <input className="crmControl" placeholder="Enter credit limit" />
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Notes</span>
                    <textarea className="crmControl crmControl--textarea crmModal__textarea" rows={2} placeholder="Enter any additional notes" />
                  </label>
                </div>
              </div>
            </div>

            <div className="crmModal__footer">
              <button type="button" className="crmModal__btn crmModal__btn--ghost" onClick={() => setIsAddClientOpen(false)}>
                <X size={16} strokeWidth={2} />
                <span>Cancel</span>
              </button>
              <button type="button" className="crmModal__btn crmModal__btn--primary">
                <span>Save Client</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {isClientDetailsOpen && clientDetails ? (
        <div
          className="crmModal"
          role="dialog"
          aria-modal="true"
          aria-label="Client Details"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setIsClientDetailsOpen(false);
          }}
        >
          <div className="crmModal__dialog crmClientDetails" role="document" onMouseDown={(e) => e.stopPropagation()}>
            <div className="crmClientDetails__header">
              <div className="crmClientDetails__headerLeft">
                <div className="crmClientDetails__avatar" aria-hidden="true">
                  {clientDetails.billing.name.split(" ").slice(0, 1).join("").toUpperCase()}
                </div>
                <div>
                  <div className="crmClientDetails__titleRow">
                    <div className="crmClientDetails__title">{clientDetails.billing.name}</div>
                    <span className={`crmStatus ${clientDetails.status === "Active" ? "crmStatus--active" : "crmStatus--inactive"}`}>
                      {clientDetails.status}
                    </span>
                  </div>
                  <div className="crmClientDetails__meta">
                    <span>{clientDetails.since}</span>
                    <span className="crmClientDetails__dot">·</span>
                    <span>Client ID: {clientDetails.clientId}</span>
                  </div>
                </div>
              </div>

              <div className="crmClientDetails__headerRight">
                <button type="button" className="crmBtn crmBtn--primary crmClientDetails__actionBtn">
                  <span>Create Invoice</span>
                  {/* <ChevronDown size={16} strokeWidth={2} /> */}
                </button>
                <button type="button" className="crmModal__close" aria-label="Close" onClick={() => setIsClientDetailsOpen(false)}>
                  <X size={18} strokeWidth={2} />
                </button>
              </div>
            </div>

            <div className="crmClientDetails__tabs" role="tablist" aria-label="Client tabs">
              <button
                type="button"
                role="tab"
                aria-selected={activeClientTab === "overview"}
                className={`crmClientDetails__tab${activeClientTab === "overview" ? " crmClientDetails__tab--active" : ""}`}
                onClick={() => setActiveClientTab("overview")}
              >
                Overview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeClientTab === "projects"}
                className={`crmClientDetails__tab${activeClientTab === "projects" ? " crmClientDetails__tab--active" : ""}`}
                onClick={() => setActiveClientTab("projects")}
              >
                Projects (3)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeClientTab === "invoices"}
                className={`crmClientDetails__tab${activeClientTab === "invoices" ? " crmClientDetails__tab--active" : ""}`}
                onClick={() => setActiveClientTab("invoices")}
              >
                Invoices (12)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeClientTab === "payments"}
                className={`crmClientDetails__tab${activeClientTab === "payments" ? " crmClientDetails__tab--active" : ""}`}
                onClick={() => setActiveClientTab("payments")}
              >
                Payments (8)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeClientTab === "notes"}
                className={`crmClientDetails__tab${activeClientTab === "notes" ? " crmClientDetails__tab--active" : ""}`}
                onClick={() => setActiveClientTab("notes")}
              >
                Notes (2)
              </button>
            </div>

            <div className="crmClientDetails__body">
              <div className="crmClientDetails__grid">
                <section className="crmClientDetails__panel">
                  <div className="crmClientDetails__panelTitle">Company Information</div>
                  <div className="crmClientDetails__infoGrid">
                    <div className="crmClientDetails__infoRow">
                      <div className="crmClientDetails__label">Contact Person</div>
                      <div className="crmClientDetails__value">{clientDetails.contact}</div>
                    </div>
                    <div className="crmClientDetails__infoRow">
                      <div className="crmClientDetails__label">Email / Phone</div>
                      <div className="crmClientDetails__value">
                        <div>{clientDetails.email}</div>
                        <div className="crmClientDetails__muted">{clientDetails.phone}</div>
                      </div>
                    </div>
                    <div className="crmClientDetails__infoRow">
                      <div className="crmClientDetails__label">GST Number</div>
                      <div className="crmClientDetails__value crmClientDetails__mono">{clientDetails.gst}</div>
                    </div>
                    <div className="crmClientDetails__infoRow">
                      <div className="crmClientDetails__label">Website</div>
                      <div className="crmClientDetails__value">{clientDetails.website}</div>
                    </div>
                    <div className="crmClientDetails__infoRow">
                      <div className="crmClientDetails__label">Status</div>
                      <div className="crmClientDetails__value">
                        <span className={`crmStatus ${clientDetails.status === "Active" ? "crmStatus--active" : "crmStatus--inactive"}`}>
                          {clientDetails.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                <section className="crmClientDetails__panel">
                  <div className="crmClientDetails__panelTitle">Billing Address</div>
                  <div className="crmClientDetails__address">
                    <div className="crmClientDetails__addrLine">{clientDetails.billing.name}</div>
                    <div className="crmClientDetails__addrLine">{clientDetails.billing.line1}</div>
                    <div className="crmClientDetails__addrLine">{clientDetails.billing.line2}</div>
                    <div className="crmClientDetails__addrLine">
                      {clientDetails.billing.city}, {clientDetails.billing.state} {clientDetails.billing.pin}
                    </div>
                    <div className="crmClientDetails__addrLine">{clientDetails.billing.country}</div>
                  </div>
                </section>
              </div>

              <div className="crmClientDetails__kpis">
                {clientDetails.kpis.map((k) => (
                  <div key={k.label} className={`crmClientDetails__kpi crmClientDetails__kpi--${k.tone}`}>
                    <div className="crmClientDetails__kpiLabel">{k.label}</div>
                    <div className="crmClientDetails__kpiValue">{k.value}</div>
                  </div>
                ))}
              </div>

              <div className="crmClientDetails__bottom">
                <section className="crmClientDetails__card">
                  <div className="crmClientDetails__cardHeader">
                    <div className="crmClientDetails__cardTitle">Recent Projects</div>
                  </div>
                  <div className="crmClientDetails__list">
                    {clientDetails.recentProjects.map((p) => (
                      <div className="crmClientDetails__listRow" key={p.name}>
                        <div className="crmClientDetails__listMain">
                          <div className="crmClientDetails__listName">{p.name}</div>
                          <div className="crmClientDetails__muted">{p.date}</div>
                        </div>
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
                      </div>
                    ))}
                  </div>
                </section>

                <section className="crmClientDetails__card">
                  <div className="crmClientDetails__cardHeader">
                    <div className="crmClientDetails__cardTitle">Recent Invoices</div>
                    <button type="button" className="crmLinkBtn">View All</button>
                  </div>
                  <div className="crmClientDetails__list">
                    {clientDetails.recentInvoices.map((i) => (
                      <div className="crmClientDetails__listRow" key={i.no}>
                        <div className="crmClientDetails__listMain">
                          <div className="crmClientDetails__listName">{i.no}</div>
                          <div className="crmClientDetails__muted">{i.amount}</div>
                        </div>
                        <span className={`crmStatus ${i.status === "Paid" ? "crmStatus--paid" : "crmStatus--pending"}`}>{i.status}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>

            <div className="crmClientDetails__footer">
              <button type="button" className="crmBtn crmBtn--ghost">
                <span>Download PDF</span>
              </button>
              <button type="button" className="crmBtn crmBtn--primary" onClick={() => setIsClientDetailsOpen(false)}>
                <span>Close</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {isEditClientOpen && selectedClient ? (
        <div
          className="crmModal"
          role="dialog"
          aria-modal="true"
          aria-label="Edit Client"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setIsEditClientOpen(false);
          }}
        >
          <div className="crmModal__dialog crmEditClient" role="document" onMouseDown={(e) => e.stopPropagation()}>
            <div className="crmModal__header">
              <div>
                <div className="crmModal__title">Edit Client</div>
                <div className="crmModal__subtitle">Update client information</div>
              </div>
              <button type="button" className="crmModal__close" aria-label="Close" onClick={() => setIsEditClientOpen(false)}>
                <X size={18} strokeWidth={2} />
              </button>
            </div>

            <div className="crmModal__body">
              <div className="crmModal__section">
                <div className="crmModal__sectionHeader">
                  <User size={16} strokeWidth={2} />
                  <span>Basic Information</span>
                </div>

                <div className="crmModal__grid3">
                  <label className="crmField">
                    <span className="crmField__label">
                      Company Name <span className="crmReq">*</span>
                    </span>
                    <input className="crmControl" defaultValue={selectedClient.name} />
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">
                      Contact Person <span className="crmReq">*</span>
                    </span>
                    <input className="crmControl" defaultValue={selectedClient.contact} />
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">
                      GST Number <span className="crmReq">*</span>
                    </span>
                    <input className="crmControl" defaultValue={selectedClient.gst} />
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Email Address</span>
                    <div className="crmControlIcon">
                      <Mail className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" defaultValue={selectedClient.email} />
                    </div>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Phone Number</span>
                    <div className="crmControlIcon">
                      <Phone className="crmControlIcon__icon" size={16} strokeWidth={2} />
                      <input className="crmControl crmControl--padLeft" defaultValue={selectedClient.phone} />
                    </div>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">
                      Status <span className="crmReq">*</span>
                    </span>
                    <select className="crmControl" defaultValue={selectedClient.status}>
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </label>
                </div>
              </div>

              <div className="crmModal__section">
                <div className="crmModal__sectionHeader">
                  <MapPin size={16} strokeWidth={2} />
                  <span>Billing Address</span>
                </div>

                <div className="crmModal__gridAddr">
                  <label className="crmField">
                    <span className="crmField__label">Address</span>
                    <textarea
                      className="crmControl crmControl--textarea"
                      rows={5}
                      defaultValue={"123 Business Street, Suite 456"}
                    />
                  </label>

                  <div className="crmModal__addrRight">
                    <label className="crmField">
                      <span className="crmField__label">City</span>
                      <input className="crmControl" defaultValue="Mumbai" />
                    </label>
                    <label className="crmField">
                      <span className="crmField__label">State</span>
                      <select className="crmControl" defaultValue="Maharashtra">
                        <option>Maharashtra</option>
                        <option>Gujarat</option>
                        <option>Karnataka</option>
                        <option>Delhi</option>
                      </select>
                    </label>
                    <label className="crmField">
                      <span className="crmField__label">Pin Code</span>                                                                               
                      <input className="crmControl" defaultValue="400069" />
                    </label>
                    <label className="crmField">
                      <span className="crmField__label">Country</span>                                                          
                      <select className="crmControl" defaultValue="India">
                        <option>India</option>
                        <option>United States</option>
                        <option>United Kingdom</option>
                      </select>
                    </label>
                  </div>
                </div>
              </div>

              <div className="crmModal__section crmModal__section--last">
                <div className="crmModal__sectionHeader">
                  <CreditCard size={16} strokeWidth={2} />
                  <span>Additional Information</span>
                </div>

                <div className="crmModal__grid3">
                  <label className="crmField">
                    <span className="crmField__label">Payment Terms</span>
                    <select className="crmControl" defaultValue="30 Days">
                      <option>7 Days</option>
                      <option>15 Days</option>
                      <option>30 Days</option>
                      <option>45 Days</option>
                    </select>
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Credit Limit (₹)</span>
                    <input className="crmControl" defaultValue="1,00,000" />
                  </label>

                  <label className="crmField">
                    <span className="crmField__label">Notes</span>
                    <textarea
                      className="crmControl crmControl--textarea crmModal__textarea"
                      rows={2}
                      defaultValue="Important client. Handle with priority."
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="crmModal__footer">
              <button type="button" className="crmModal__btn crmModal__btn--ghost" onClick={() => setIsEditClientOpen(false)}>
                <span>Cancel</span>
              </button>
              <button type="button" className="crmModal__btn crmModal__btn--primary" onClick={() => setIsEditClientOpen(false)}>
                <span>Update Client</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Clients;
