import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  Eye,
  Paperclip,
  Plus,
  Save,
  Send,
  Upload,
} from "lucide-react";

const Invoices = () => {
  return (
    <div className="crmInvoice">
      <div className="crmInvoice__crumbs">
        <span className="crmInvoice__crumbStrong">Invoices</span>
        <span className="crmInvoice__crumbSep">›</span>
        <span>Create Invoice</span>
      </div>

      <div className="crmInvoice__header">
        <div>
          <div className="crmInvoice__title">Create Invoice</div>
          <div className="crmInvoice__subtitle">Create and send invoice to your client</div>
        </div>

        <div className="crmInvoice__actions">
          <button type="button" className="crmBtn crmBtn--ghost">
            <ArrowLeft size={16} strokeWidth={2} />
            <span>Back</span>
          </button>
          <button type="button" className="crmBtn crmBtn--ghost">
            <Save size={16} strokeWidth={2} />
            <span>Save Draft</span>
          </button>
          <button type="button" className="crmBtn crmBtn--ghost">
            <Eye size={16} strokeWidth={2} />
            <span>Preview</span>
          </button>
          <button type="button" className="crmBtn crmBtn--primary">
            <Send size={16} strokeWidth={2} />
            <span>Send Invoice</span>
            <ChevronDown size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="crmInvoice__topGrid">
        <section className="crmCard crmInvoice__card">
          <div className="crmInvoice__cardTitle">Client Information</div>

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

            <div className="crmForm__row2">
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

        <section className="crmCard crmInvoice__card">
          <div className="crmInvoice__cardTitle">Invoice Details</div>

          <div className="crmForm">
            <div className="crmForm__row2">
              <label className="crmField">
                <span className="crmField__label">Invoice Number *</span>
                <input className="crmControl" value="INV-2024-1026" readOnly />
              </label>

              <label className="crmField">
                <span className="crmField__label">Invoice Date *</span>
                <div className="crmControlIcon">
                  <Calendar className="crmControlIcon__icon" size={16} strokeWidth={2} />
                  <input className="crmControl crmControl--padLeft" value="21 May 2024" readOnly />
                </div>
              </label>
            </div>

            <div className="crmForm__row2">
              <label className="crmField">
                <span className="crmField__label">Due Date *</span>
                <div className="crmControlIcon">
                  <Calendar className="crmControlIcon__icon" size={16} strokeWidth={2} />
                  <input className="crmControl crmControl--padLeft" value="04 Jun 2024" readOnly />
                </div>
              </label>

              <label className="crmField">
                <span className="crmField__label">Payment Terms</span>
                <select className="crmControl">
                  <option>Net 15 Days</option>
                  <option>Net 30 Days</option>
                </select>
              </label>
            </div>

            <div className="crmForm__row2">
              <label className="crmField">
                <span className="crmField__label">Currency</span>
                <select className="crmControl">
                  <option>INR - Indian Rupee</option>
                  <option>USD - US Dollar</option>
                </select>
              </label>

              <label className="crmField">
                <span className="crmField__label">Place of Supply</span>
                <select className="crmControl">
                  <option>Karnataka (29)</option>
                  <option>Maharashtra (27)</option>
                </select>
              </label>
            </div>

            <label className="crmField">
              <span className="crmField__label">PO / Reference (Optional)</span>
              <input className="crmControl" value="PO-4587" readOnly />
            </label>
          </div>
        </section>
      </div>

      <div className="crmInvoice__bottomGrid">
        <section className="crmCard crmInvoice__card crmInvoice__itemsCard">
          <div className="crmInvoice__cardHeader">
            <div className="crmInvoice__cardTitle">Items / Services</div>
            <button type="button" className="crmBtn crmBtn--primary crmBtn--sm">
              <Plus size={16} strokeWidth={2} />
              <span>Add Item</span>
            </button>
          </div>

          <div className="crmTableWrap">
            <table className="crmTable crmInvoiceTable">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Item / Service</th>
                  <th>Description</th>
                  <th>Qty</th>
                  <th>Rate (₹)</th>
                  <th>GST (%)</th>
                  <th>Discount (₹)</th>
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
                  <td className="crmInvoiceTable__actions">🗑</td>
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
                  <td className="crmInvoiceTable__actions">🗑</td>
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
                  <td className="crmInvoiceTable__actions">🗑</td>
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
                  <td className="crmInvoiceTable__actions">🗑</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>
                    <select className="crmControl crmControl--table">
                      <option>Maintenance</option>
                    </select>
                  </td>
                  <td>
                    <input className="crmControl crmControl--table" value="Website Maintenance (1 Month)" readOnly />
                  </td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="1" readOnly /></td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="7,500" readOnly /></td>
                  <td>
                    <select className="crmControl crmControl--table">
                      <option>18%</option>
                    </select>
                  </td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="0" readOnly /></td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="7,500" readOnly /></td>
                  <td className="crmInvoiceTable__actions">🗑</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>
                    <select className="crmControl crmControl--table">
                      <option>Content Writing</option>
                    </select>
                  </td>
                  <td>
                    <input className="crmControl crmControl--table" value="Content Writing (10 Pages)" readOnly />
                  </td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="1" readOnly /></td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="12,000" readOnly /></td>
                  <td>
                    <select className="crmControl crmControl--table">
                      <option>18%</option>
                    </select>
                  </td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="0" readOnly /></td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="12,000" readOnly /></td>
                  <td className="crmInvoiceTable__actions">🗑</td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>
                    <select className="crmControl crmControl--table">
                      <option>Domain Renewal</option>
                    </select>
                  </td>
                  <td>
                    <input className="crmControl crmControl--table" value="Domain Renewal (1 Year)" readOnly />
                  </td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="1" readOnly /></td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="1,500" readOnly /></td>
                  <td>
                    <select className="crmControl crmControl--table">
                      <option>18%</option>
                    </select>
                  </td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="0" readOnly /></td>
                  <td><input className="crmControl crmControl--table crmControl--num" value="1,500" readOnly /></td>
                  <td className="crmInvoiceTable__actions">🗑</td>
                </tr>
              </tbody>
            </table>
          </div>

          <button type="button" className="crmInvoice__addNote">
            <Plus size={16} strokeWidth={2} />
            <span>Add Note / Terms</span>
          </button>
        </section>

        <aside className="crmCard crmInvoice__summary">
          <div className="crmInvoice__cardTitle">Invoice Summary</div>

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
            <span>CGST (9%)</span>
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

          <div className="crmInvoice__badges">
            <div className="crmInvoiceBadge crmInvoiceBadge--green">
              <span>Received</span>
              <span className="crmInvoiceBadge__val">₹30,000.00</span>
            </div>
            <div className="crmInvoiceBadge crmInvoiceBadge--orange">
              <span>Balance Due</span>
              <span className="crmInvoiceBadge__val">₹58,500.00</span>
            </div>
          </div>

          <label className="crmField crmInvoice__pm">
            <span className="crmField__label">Payment Method</span>
            <select className="crmControl">
              <option>Bank Transfer</option>
              <option>UPI</option>
              <option>Cash</option>
            </select>
          </label>

          <div className="crmInvoice__bank">
            <div className="crmInvoice__bankTitle">Bank Details</div>
            <div className="crmInvoice__bankRow"><span>HDFC Bank</span></div>
            <div className="crmInvoice__bankRow"><span>A/C No:</span><span>1234 5678 9012</span></div>
            <div className="crmInvoice__bankRow"><span>IFSC:</span><span>HDFC0001234</span></div>
          </div>

          <div className="crmInvoice__upload">
            <Upload size={16} strokeWidth={2} />
            <span>Upload Payment QR / UPI</span>
          </div>

          <div className="crmHint">JPG, PNG (Max 2MB)</div>
        </aside>
      </div>

      <div className="crmInvoice__extrasGrid">
        <section className="crmCard crmInvoice__card">
          <div className="crmInvoice__cardTitle">Terms &amp; Conditions</div>
          <ol className="crmInvoice__terms">
            <li>Payment is due within 15 days from the invoice date.</li>
            <li>Late payment may incur additional charges.</li>
            <li>All disputes are subject to Bangalore jurisdiction.</li>
          </ol>
        </section>

        <section className="crmCard crmInvoice__card">
          <div className="crmInvoice__cardTitle">Attachments (Optional)</div>
          <div className="crmDrop">
            <Paperclip size={16} strokeWidth={2} />
            <span>Drag &amp; drop files here or</span>
            <button type="button" className="crmLinkBtn">Browse Files</button>
          </div>
          <div className="crmHint">PDF, JPG, PNG (Max 5MB)</div>
        </section>

        <section className="crmCard crmInvoice__card">
          <div className="crmInvoice__cardTitle">Additional Options</div>
          <label className="crmCheck">
            <input type="checkbox" defaultChecked />
            <span>Send invoice as email</span>
          </label>
          <label className="crmCheck">
            <input type="checkbox" />
            <span>Send invoice on WhatsApp</span>
          </label>
          <label className="crmCheck">
            <input type="checkbox" defaultChecked />
            <span>Add company seal &amp; signature in PDF</span>
          </label>
          <label className="crmCheck">
            <input type="checkbox" />
            <span>Allow partial payment</span>
          </label>
        </section>
      </div>
    </div>
  );
};

export default Invoices;
