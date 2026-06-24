import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  Paperclip,
  Plus,
  Save,
  Send,
  Upload,
} from "lucide-react";

const Quotations = () => {
  return (
    <div className="crmQuotation">
      <div className="crmQuotation__crumbs">
        <span className="crmQuotation__crumbStrong">Quotations</span>
        <span className="crmQuotation__crumbSep">›</span>
        <span>Create Quotation</span>
      </div>

      <div className="crmQuotation__header">
        <div>
          <div className="crmQuotation__title">Create Quotation</div>
          <div className="crmQuotation__subtitle">Create and send quotation to your client</div>
        </div>

        <div className="crmQuotation__actions">
          <button type="button" className="crmBtn crmBtn--ghost">
            <ArrowLeft size={16} strokeWidth={2} />
            <span>Back</span>
          </button>
          <button type="button" className="crmBtn crmBtn--ghost">
            <Save size={16} strokeWidth={2} />
            <span>Save Draft</span>
          </button>
          <button type="button" className="crmBtn crmBtn--primary">
            <Send size={16} strokeWidth={2} />
            <span>Send Quotation</span>
            <ChevronDown size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="crmQuotation__topGrid">
        <section className="crmCard crmQuotation__card">
          <div className="crmQuotation__cardTitle">Client Information</div>

          <div className="crmForm">
            <label className="crmField">
              <span className="crmField__label">Client Name *</span>
              <select className="crmControl">
                <option>Acme Corporation</option>
                <option>PixelCraft Designs</option>
                <option>TechSolutions</option>
                <option>Creative Studio</option>
                <option>Branding Hub</option>
              </select>
            </label>

            <div className="crmForm">
              <label className="crmField">
                <span className="crmField__label">Contact Person</span>
                <input className="crmControl" value="Robert Johnson" readOnly />
              </label>
              <label className="crmField">
                <span className="crmField__label">Email</span>
                <input className="crmControl" value="robert@acme.com" readOnly />
              </label>
            </div>

            <div className="crmForm__row2">
              <label className="crmField">
                <span className="crmField__label">Phone</span>
                <input className="crmControl" value="+91 98765 43210" readOnly />
              </label>
              <label className="crmField">
                <span className="crmField__label">Billing Address</span>
                <textarea
                  className="crmControl crmControl--textarea"
                  rows={3}
                  defaultValue="123, Business Park, MG Road,
Bangalore, Karnataka - 560001"
                />
              </label>
            </div>
          </div>
        </section>

        <section className="crmCard crmQuotation__card">
          <div className="crmQuotation__cardTitle">Quotation Details</div>

          <div className="crmForm">
            <div className="crmForm__row2">
              <label className="crmField">
                <span className="crmField__label">Quotation Number *</span>
                <div className="crmControlIcon">
                  <input className="crmControl" value="QUO-2024-1026" readOnly />
                </div>
              </label>

              <label className="crmField">
                <span className="crmField__label">Quotation Date *</span>
                <div className="crmControlIcon">
                  <Calendar className="crmControlIcon__icon" size={16} strokeWidth={2} />
                  <input className="crmControl crmControl--padLeft" value="21 May 2024" readOnly />
                </div>
              </label>
            </div>

            <div className="crmForm__row2">
              <label className="crmField">
                <span className="crmField__label">Valid Until *</span>
                <div className="crmControlIcon">
                  <Calendar className="crmControlIcon__icon" size={16} strokeWidth={2} />
                  <input className="crmControl crmControl--padLeft" value="04 Jun 2024 (15 Days)" readOnly />
                </div>
              </label>

              <label className="crmField">
                <span className="crmField__label">Sales Person</span>
                <select className="crmControl">
                  <option>John Doe</option>
                  <option>Jane Smith</option>
                </select>
              </label>
            </div>

            <div className="crmForm__row2">
              <label className="crmField">
                <span className="crmField__label">Payment Terms</span>
                <select className="crmControl">
                  <option>Net 15 Days</option>
                  <option>Net 30 Days</option>
                </select>
              </label>

              <label className="crmField">
                <span className="crmField__label">Currency</span>
                <select className="crmControl">
                  <option>INR - Indian Rupee</option>
                  <option>USD - US Dollar</option>
                </select>
              </label>
            </div>

            <label className="crmField">
              <span className="crmField__label">Notes / Terms</span>
              <textarea
                className="crmControl crmControl--textarea"
                rows={3}
                defaultValue="Thank you for the opportunity to work with you. This quotation is valid for the period mentioned above."
              />
            </label>
          </div>
        </section>
      </div>

      <div className="crmQuotation__bottomGrid">
        <section className="crmCard crmQuotation__card crmQuotation__itemsCard">
          <div className="crmQuotation__cardHeader">
            <div className="crmQuotation__cardTitle">Items / Services</div>
            <button type="button" className="crmBtn crmBtn--primary crmBtn--sm">
              <Plus size={16} strokeWidth={2} />
              <span>Add Item</span>
            </button>
          </div>

          <div className="crmTableWrap">
            <table className="crmTable crmQuotationTable">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Item / Service</th>
                  <th>Description</th>
                  <th>Qty</th>
                  <th>Rate (₹)</th>
                  <th>GST (%)</th>
                  <th>Discount (%)</th>
                  <th>Amount (₹)</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>
                    <select className="crmControl crmControl--table">
                      <option>Website Design</option>
                    </select>
                  </td>
                  <td>
                    <input className="crmControl crmControl--table" value="Custom Website Design (5 Pages)" readOnly />
                  </td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="1" readOnly /></td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="25,000" readOnly /></td>
                  <td>
                    <select className="crmControl crmControl--table">
                      <option>18%</option>
                    </select>
                  </td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="0" readOnly /></td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="25,000" readOnly /></td>
                  <td className="crmQuotationTable__actions">🗑</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>
                    <select className="crmControl crmControl--table">
                      <option>Web Development</option>
                    </select>
                  </td>
                  <td>
                    <input className="crmControl crmControl--table" value="Frontend & Backend Development" readOnly />
                  </td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="1" readOnly /></td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="35,000" readOnly /></td>
                  <td>
                    <select className="crmControl crmControl--table">
                      <option>18%</option>
                    </select>
                  </td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="0" readOnly /></td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="35,000" readOnly /></td>
                  <td className="crmQuotationTable__actions">🗑</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>
                    <select className="crmControl crmControl--table">
                      <option>SEO Optimization</option>
                    </select>
                  </td>
                  <td>
                    <input className="crmControl crmControl--table" value="On Page SEO" readOnly />
                  </td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="1" readOnly /></td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="10,000" readOnly /></td>
                  <td>
                    <select className="crmControl crmControl--table">
                      <option>18%</option>
                    </select>
                  </td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="0" readOnly /></td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="10,000" readOnly /></td>
                  <td className="crmQuotationTable__actions">🗑</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>
                    <select className="crmControl crmControl--table">
                      <option>Hosting (1 Year)</option>
                    </select>
                  </td>
                  <td>
                    <input className="crmControl crmControl--table" value="Domain & Hosting" readOnly />
                  </td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="1" readOnly /></td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="5,000" readOnly /></td>
                  <td>
                    <select className="crmControl crmControl--table">
                      <option>18%</option>
                    </select>
                  </td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="0" readOnly /></td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="5,000" readOnly /></td>
                  <td className="crmQuotationTable__actions">🗑</td>
                </tr>
              </tbody>
            </table>
          </div>

          <button type="button" className="crmQuotation__addNote">
            <Plus size={16} strokeWidth={2} />
            <span>Add Note / Terms</span>
          </button>
        </section>

        <aside className="crmCard crmQuotation__summary quotationbill" >
          <div className="crmQuotation__cardTitle ">Quotation Summary</div>

          <div className="crmSummaryRow">
            <span>Sub Total</span>
            <span className="crmSummaryVal">₹75,000.00</span>
          </div>
          <div className="crmSummaryRow">
            <span>Discount</span>
            <span className="crmSummaryVal">₹0.00</span>
          </div>
          <div className="crmSummaryRow">
            <span>Taxable Amount</span>
            <span className="crmSummaryVal">₹75,000.00</span>
          </div>
          <div className="crmSummaryRow">
            <span>GST (9%)</span>
            <span className="crmSummaryVal">₹6,750.00</span>
          </div>
          <div className="crmSummaryRow">
            <span>SGST (9%)</span>
            <span className="crmSummaryVal">₹6,750.00</span>
          </div>

          <div className="crmSummaryDivider" />

          <div className="crmSummaryTotal">
            <span>Total Amount</span>
            <span className="crmSummaryTotal__val">₹88,500.00</span>
          </div>

          <div className="crmSummarySave">
            <span>You Save</span>
            <span className="crmSummarySave__val">₹0.00</span>
          </div>
        </aside>
      </div>

      <div className="crmQuotation__extrasGrid">
        <section className="crmCard crmQuotation__card">
          <div className="crmQuotation__cardTitle">Attachments (Optional)</div>
          <div className="crmDrop">
            <Paperclip size={16} strokeWidth={2} />
            <span>Drag & drop files here or</span>
            <button type="button" className="crmLinkBtn">Browse Files</button>
          </div>
          <div className="crmHint">PDF, JPG, PNG (Max 5MB)</div>
        </section>

        <section className="crmCard crmQuotation__card">
          <div className="crmQuotation__cardTitle">Additional Options</div>
          <label className="crmCheck">
            <input type="checkbox" defaultChecked />
            <span>Include company seal &amp; signature in PDF</span>
          </label>
          <label className="crmCheck">
            <input type="checkbox" defaultChecked />
            <span>Send quotation as email</span>
          </label>
          <label className="crmCheck">
            <input type="checkbox" />
            <span>Send quotation on WhatsApp</span>
          </label>
        </section>

        <section className="crmCard crmQuotation__card crmQuotation__logoCard">
          <div className="crmQuotation__cardTitle">Add Your Logo</div>
          <div className="crmLogoBox">
            <Upload size={18} strokeWidth={2} />
            <div className="crmHint">JPG, PNG (Max 2MB)</div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Quotations;
