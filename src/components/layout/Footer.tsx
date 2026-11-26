import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../registry/tools';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E9E7DF] dark:border-[#273541] bg-white dark:bg-[#1A242D] transition-colors mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          {/* Brand info */}
          <div className="col-span-2 md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-md bg-[#172B3A] dark:bg-[#F2F4F7] flex items-center justify-center text-[#F7F6F2] dark:text-[#172B3A] font-bold text-xs">
                A
              </div>
              <span className="text-base font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7]">
                ALLTOOLS<span className="text-[#347568] dark:text-[#479585]">HUB</span>
              </span>
            </Link>
            
            <p className="text-xs sm:text-sm text-[#52616B] dark:text-[#94A3B8] leading-relaxed max-w-sm">
              All Your Everyday Tools. In One Place. Free calculators, student utilities, business invoice generators, social media image tools, and writing utilities. Fast, privacy-focused, and browser-powered.
            </p>

            <div className="pt-2 text-xs text-[#52616B] dark:text-[#94A3B8] space-y-1">
              <div>✓ Browser-native execution with zero server processing</div>
              <div>✓ No account creation, passwords or subscriptions</div>
            </div>
          </div>

          {/* Department Directories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#172B3A] dark:text-[#F2F4F7] mb-4">
              Departments
            </h4>
            <ul className="space-y-2.5 text-xs text-[#52616B] dark:text-[#94A3B8]">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link to={cat.path} className="hover:text-[#347568] dark:hover:text-[#479585] transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/tools" className="hover:text-[#347568] dark:hover:text-[#479585] font-semibold transition-colors">
                  All Tools Directory (A–Z)
                </Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-[#347568] dark:hover:text-[#479585] font-semibold transition-colors">
                  Practical Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Tools */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#172B3A] dark:text-[#F2F4F7] mb-4">
              Core Utilities
            </h4>
            <ul className="space-y-2.5 text-xs text-[#52616B] dark:text-[#94A3B8]">
              <li>
                <Link to="/calculators/emi-calculator" className="hover:text-[#347568] dark:hover:text-[#479585]">
                  EMI Calculator
                </Link>
              </li>
              <li>
                <Link to="/calculators/gst-calculator" className="hover:text-[#347568] dark:hover:text-[#479585]">
                  GST Calculator
                </Link>
              </li>
              <li>
                <Link to="/students/cgpa-calculator" className="hover:text-[#347568] dark:hover:text-[#479585]">
                  CGPA Calculator
                </Link>
              </li>
              <li>
                <Link to="/business/gst-invoice-generator" className="hover:text-[#347568] dark:hover:text-[#479585]">
                  GST Invoice Generator
                </Link>
              </li>
              <li>
                <Link to="/social-media/social-media-resizer" className="hover:text-[#347568] dark:hover:text-[#479585]">
                  Social Media Resizer
                </Link>
              </li>
              <li>
                <Link to="/text-tools/word-counter" className="hover:text-[#347568] dark:hover:text-[#479585]">
                  Word & Character Counter
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal and Support */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#172B3A] dark:text-[#F2F4F7] mb-4">
              Legal & Trust
            </h4>
            <ul className="space-y-2.5 text-xs text-[#52616B] dark:text-[#94A3B8]">
              <li>
                <Link to="/about" className="hover:text-[#347568] dark:hover:text-[#479585]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#347568] dark:hover:text-[#479585]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="hover:text-[#347568] dark:hover:text-[#479585]">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-[#347568] dark:hover:text-[#479585]">
                  Legal Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="hover:text-[#347568] dark:hover:text-[#479585]">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#347568] dark:hover:text-[#479585]">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Informational Disclaimer Bar */}
        <div className="py-4 border-t border-[#E9E7DF] dark:border-[#273541] text-[11px] text-[#52616B] dark:text-[#94A3B8] leading-relaxed">
          <strong className="text-[#172B3A] dark:text-[#F2F4F7]">Disclaimer:</strong> Financial, tax, medical and legal tools provided on ALLTOOLS HUB are designed for informational and estimation purposes only. They do not constitute certified accounting, medical diagnosis, or legal counsel. Verify financial calculations with certified professionals before executing contractual commitments.
        </div>

        {/* Bottom Copyright */}
        <div className="mt-4 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] flex flex-col sm:flex-row items-center justify-between text-xs text-[#52616B] dark:text-[#94A3B8]">
          <p>© {new Date().getFullYear()} ALLTOOLS HUB. A Global Digital Utility Platform.</p>
          <p className="mt-2 sm:mt-0 font-medium">
            Fast, client-side browser processing
          </p>
        </div>
      </div>
    </footer>
  );
};
