import React, { useState, useRef } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Printer, Plus, Trash2, Upload, FileText, CheckCircle2 } from 'lucide-react';

interface InvoiceItem {
  id: string;
  description: string;
  hsn: string;
  quantity: number;
  rate: number;
  taxRate: number; // e.g. 18%
}

export const GSTInvoiceGenerator: React.FC = () => {
  const tool = getToolById('gst-invoice-generator')!;
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Business Details
  const [logoUrl, setLogoUrl] = useState<string>('');
  const [companyName, setCompanyName] = useState('Apex Technologies Pvt Ltd');
  const [companyAddress, setCompanyAddress] = useState('102, Innovation Tower, Cyber City, Hyderabad, 500081');
  const [companyGstin, setCompanyGstin] = useState('36AAAAA0000A1Z5');
  const [companyEmail, setCompanyEmail] = useState('billing@apextech.io');
  const [companyPhone, setCompanyPhone] = useState('+91 98765 43210');

  // Customer Details
  const [clientName, setClientName] = useState('Acme Corporation India');
  const [clientAddress, setClientAddress] = useState('45 Corporate Park, Whitefield, Bengaluru, 560066');
  const [clientGstin, setClientGstin] = useState('29BBBBB1111B1Z2');
  const [clientEmail, setClientEmail] = useState('accounts@acmeindia.com');

  // Invoice Details
  const [invoiceNumber, setInvoiceNumber] = useState('INV-2026-089');
  const [invoiceDate, setInvoiceDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 15);
    return d.toISOString().split('T')[0];
  });
  const [currency, setCurrency] = useState('₹');
  const [taxType, setTaxType] = useState<'intra' | 'inter'>('intra'); // intra = CGST+SGST, inter = IGST
  const [discountPercent, setDiscountPercent] = useState<number>(0);

  // Bank & Notes
  const [bankName, setBankName] = useState('HDFC Bank');
  const [accountNumber, setAccountNumber] = useState('50200012345678');
  const [ifscCode, setIfscCode] = useState('HDFC0000123');
  const [upiId, setUpiId] = useState('apextech@hdfcbank');
  const [notes, setNotes] = useState('Thank you for your business. Please remit payment by the due date.');
  const [terms, setTerms] = useState('1. Interest @ 18% p.a. charged on overdue invoices.\n2. Goods once sold will not be taken back.\n3. Subject to local jurisdiction.');

  // Items
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: '1', description: 'Cloud Infrastructure Architecture & Consulting', hsn: '998313', quantity: 1, rate: 45000, taxRate: 18 },
    { id: '2', description: 'Web Application Full-Stack Engineering (Hours)', hsn: '998314', quantity: 30, rate: 1200, taxRate: 18 }
  ]);

  // Calculations
  const calculateItemSubtotal = (item: InvoiceItem) => item.quantity * item.rate;
  const itemsSubtotal = items.reduce((sum, item) => sum + calculateItemSubtotal(item), 0);
  const discountAmount = (itemsSubtotal * discountPercent) / 100;
  const taxableAmount = Math.max(0, itemsSubtotal - discountAmount);

  // Calculate tax per item or blended
  const totalTaxAmount = items.reduce((sum, item) => {
    const itemSub = calculateItemSubtotal(item);
    const itemDiscounted = itemSub - (itemSub * discountPercent) / 100;
    return sum + (itemDiscounted * item.taxRate) / 100;
  }, 0);

  const grandTotal = taxableAmount + totalTaxAmount;

  const addItem = () => {
    setItems([
      ...items,
      { id: Date.now().toString(), description: 'Software Services / Product', hsn: '9983', quantity: 1, rate: 5000, taxRate: 18 }
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length <= 1) return;
    setItems(items.filter((i) => i.id !== id));
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setItems(
      items.map((i) => (i.id === id ? { ...i, [field]: value } : i))
    );
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setLogoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setCompanyName('My Business Name');
    setClientName('Client Name');
    setItems([
      { id: '1', description: 'Professional Services', hsn: '9983', quantity: 1, rate: 10000, taxRate: 18 }
    ]);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Fill in your business and buyer details (names, addresses, and GSTINs).',
        'Upload your business logo if desired (stored purely in your local browser memory).',
        'Add line items with descriptions, HSN/SAC codes, quantities, rates, and GST rates.',
        'Choose Intra-State (CGST + SGST) or Inter-State (IGST) taxation.',
        'Click "Print / Save PDF" to generate an official invoice instantly.'
      ]}
    >
      <div className="space-y-8">
        
        {/* Editor Controls Bar */}
        <div className="no-print bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-subtle flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Tax Regime:
            </span>
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setTaxType('intra')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${taxType === 'intra' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'}`}
              >
                Intra-State (CGST + SGST)
              </button>
              <button
                type="button"
                onClick={() => setTaxType('inter')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${taxType === 'inter' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'}`}
              >
                Inter-State (IGST)
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm flex items-center space-x-2 shadow-md shadow-indigo-500/20 transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>

        {/* Live Invoice Canvas (Printable Area) */}
        <div className="printable-area bg-white text-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-lg max-w-5xl mx-auto">
          
          {/* Header Row: Logo & Invoice Title */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-6 pb-6 border-b border-slate-200">
            <div>
              {logoUrl ? (
                <div className="relative group inline-block mb-3">
                  <img src={logoUrl} alt="Business Logo" className="h-16 w-auto object-contain rounded-lg" />
                  <button
                    onClick={() => setLogoUrl('')}
                    className="no-print absolute -top-2 -right-2 bg-rose-500 text-white rounded-full p-1 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <div className="no-print mb-3">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-1.5 border border-dashed border-slate-300 rounded-xl text-xs text-slate-500 hover:border-indigo-500 hover:text-indigo-600 flex items-center space-x-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Logo</span>
                  </button>
                </div>
              )}

              {/* Company Info Inputs */}
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="block text-xl sm:text-2xl font-black text-slate-900 focus:outline-none focus:border-b border-indigo-400 w-full"
                placeholder="Your Company Name"
              />
              <textarea
                value={companyAddress}
                onChange={(e) => setCompanyAddress(e.target.value)}
                rows={2}
                className="block mt-1 text-xs text-slate-600 focus:outline-none w-full resize-none"
                placeholder="Company Address & Pincode"
              />
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-xs text-slate-600 font-mono">
                <span>GSTIN: <input value={companyGstin} onChange={(e) => setCompanyGstin(e.target.value)} className="font-semibold text-slate-800 uppercase focus:outline-none" /></span>
                <span>Phone: <input value={companyPhone} onChange={(e) => setCompanyPhone(e.target.value)} className="focus:outline-none" /></span>
                <span>Email: <input value={companyEmail} onChange={(e) => setCompanyEmail(e.target.value)} className="focus:outline-none" /></span>
              </div>
            </div>

            {/* Invoice Meta */}
            <div className="sm:text-right flex-shrink-0">
              <h2 className="text-2xl sm:text-3xl font-black text-indigo-700 tracking-tight uppercase">
                TAX INVOICE
              </h2>
              <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                <div className="flex sm:justify-end items-center space-x-2">
                  <span className="font-semibold text-slate-500">Invoice No:</span>
                  <input
                    type="text"
                    value={invoiceNumber}
                    onChange={(e) => setInvoiceNumber(e.target.value)}
                    className="font-bold text-slate-900 text-right focus:outline-none"
                  />
                </div>
                <div className="flex sm:justify-end items-center space-x-2">
                  <span className="font-semibold text-slate-500">Date:</span>
                  <input
                    type="date"
                    value={invoiceDate}
                    onChange={(e) => setInvoiceDate(e.target.value)}
                    className="focus:outline-none text-right font-medium text-slate-800"
                  />
                </div>
                <div className="flex sm:justify-end items-center space-x-2">
                  <span className="font-semibold text-slate-500">Due Date:</span>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="focus:outline-none text-right font-medium text-slate-800"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bill To / Billed Client */}
          <div className="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block mb-1">
              Billed To (Client Details):
            </span>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="text-base font-bold text-slate-900 w-full bg-transparent focus:outline-none"
              placeholder="Client / Buyer Business Name"
            />
            <textarea
              value={clientAddress}
              onChange={(e) => setClientAddress(e.target.value)}
              rows={2}
              className="mt-1 text-xs text-slate-600 w-full bg-transparent resize-none focus:outline-none"
              placeholder="Client Complete Address"
            />
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-xs text-slate-600 font-mono">
              <span>Client GSTIN: <input value={clientGstin} onChange={(e) => setClientGstin(e.target.value)} className="font-semibold text-slate-800 uppercase bg-transparent focus:outline-none" /></span>
              <span>Client Email: <input value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} className="bg-transparent focus:outline-none" /></span>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-300 text-xs font-bold text-slate-600 uppercase tracking-wider">
                  <th className="py-2.5 pr-2 w-10 text-center">#</th>
                  <th className="py-2.5 px-2">Item & Description</th>
                  <th className="py-2.5 px-2 w-20">HSN/SAC</th>
                  <th className="py-2.5 px-2 w-16 text-right">Qty</th>
                  <th className="py-2.5 px-2 w-24 text-right">Rate ({currency})</th>
                  <th className="py-2.5 px-2 w-16 text-right">GST%</th>
                  <th className="py-2.5 pl-2 w-28 text-right">Total ({currency})</th>
                  <th className="py-2.5 pl-2 w-8 no-print"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {items.map((item, index) => {
                  const itemSub = calculateItemSubtotal(item);
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 pr-2 text-center text-slate-400 font-mono">{index + 1}</td>
                      <td className="py-3 px-2">
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                          className="w-full font-medium text-slate-900 bg-transparent focus:outline-none"
                          placeholder="Item name or service description"
                        />
                      </td>
                      <td className="py-3 px-2">
                        <input
                          type="text"
                          value={item.hsn}
                          onChange={(e) => updateItem(item.id, 'hsn', e.target.value)}
                          className="w-full text-slate-600 font-mono bg-transparent focus:outline-none"
                        />
                      </td>
                      <td className="py-3 px-2 text-right">
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateItem(item.id, 'quantity', Number(e.target.value))}
                          className="w-14 text-right font-medium text-slate-800 bg-transparent focus:outline-none"
                        />
                      </td>
                      <td className="py-3 px-2 text-right">
                        <input
                          type="number"
                          min="0"
                          value={item.rate}
                          onChange={(e) => updateItem(item.id, 'rate', Number(e.target.value))}
                          className="w-20 text-right font-medium text-slate-800 bg-transparent focus:outline-none"
                        />
                      </td>
                      <td className="py-3 px-2 text-right">
                        <select
                          value={item.taxRate}
                          onChange={(e) => updateItem(item.id, 'taxRate', Number(e.target.value))}
                          className="bg-transparent text-right font-semibold text-slate-700 focus:outline-none cursor-pointer"
                        >
                          <option value="0">0%</option>
                          <option value="5">5%</option>
                          <option value="12">12%</option>
                          <option value="18">18%</option>
                          <option value="28">28%</option>
                        </select>
                      </td>
                      <td className="py-3 pl-2 text-right font-bold text-slate-900">
                        {currency}{itemSub.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 pl-2 text-center no-print">
                        <button
                          onClick={() => removeItem(item.id)}
                          disabled={items.length <= 1}
                          className="text-slate-300 hover:text-rose-500 disabled:opacity-20"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <button
            onClick={addItem}
            className="no-print mt-3 px-3 py-1.5 rounded-xl border border-dashed border-indigo-300 text-indigo-600 text-xs font-semibold hover:bg-indigo-50 flex items-center space-x-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Row</span>
          </button>

          {/* Financial Calculation Summary */}
          <div className="mt-8 pt-4 border-t-2 border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Bank details & Terms */}
            <div className="space-y-4 text-xs text-slate-600">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Bank Payment Details:</span>
                <div className="space-y-0.5 font-mono text-[11px]">
                  <div>Bank: <input value={bankName} onChange={(e) => setBankName(e.target.value)} className="bg-transparent font-semibold text-slate-900 focus:outline-none" /></div>
                  <div>A/C No: <input value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} className="bg-transparent font-semibold text-slate-900 focus:outline-none" /></div>
                  <div>IFSC: <input value={ifscCode} onChange={(e) => setIfscCode(e.target.value)} className="bg-transparent font-semibold text-slate-900 focus:outline-none uppercase" /></div>
                  <div>UPI ID: <input value={upiId} onChange={(e) => setUpiId(e.target.value)} className="bg-transparent font-semibold text-indigo-700 focus:outline-none" /></div>
                </div>
              </div>

              <div>
                <span className="font-bold text-slate-800 block mb-1">Terms & Conditions:</span>
                <textarea
                  value={terms}
                  onChange={(e) => setTerms(e.target.value)}
                  rows={3}
                  className="w-full text-[11px] text-slate-500 bg-transparent resize-none focus:outline-none"
                />
              </div>
            </div>

            {/* Calculations Column */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal (Before Tax):</span>
                <span className="font-semibold text-slate-900">
                  {currency}{itemsSubtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>

              <div className="flex justify-between items-center text-slate-600">
                <span>Discount (%):</span>
                <div className="flex items-center space-x-1">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={discountPercent}
                    onChange={(e) => setDiscountPercent(Math.max(0, Number(e.target.value)))}
                    className="w-12 text-right border border-slate-200 rounded px-1 text-xs focus:outline-none"
                  />
                  <span>% ({currency}{discountAmount.toFixed(2)})</span>
                </div>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Taxable Value:</span>
                <span className="font-semibold text-slate-900">
                  {currency}{taxableAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>

              {taxType === 'intra' ? (
                <>
                  <div className="flex justify-between text-slate-600 pl-3 border-l-2 border-indigo-400">
                    <span>CGST:</span>
                    <span>{currency}{(totalTaxAmount / 2).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 pl-3 border-l-2 border-indigo-400">
                    <span>SGST:</span>
                    <span>{currency}{(totalTaxAmount / 2).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between text-slate-600 pl-3 border-l-2 border-indigo-400">
                  <span>IGST:</span>
                  <span>{currency}{totalTaxAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-900 font-extrabold text-base pt-3 border-t-2 border-slate-300">
                <span>Total Payable:</span>
                <span className="text-indigo-700">
                  {currency}{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>

              {/* Signature stamp area */}
              <div className="mt-8 pt-8 text-right text-xs text-slate-500">
                <div className="font-semibold text-slate-800">For {companyName || 'Apex Technologies'}</div>
                <div className="h-10"></div>
                <div className="border-t border-slate-300 inline-block pt-1 px-4 text-[10px]">
                  Authorized Signatory
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};
