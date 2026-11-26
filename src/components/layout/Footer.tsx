import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Sparkles, Heart } from 'lucide-react';
import { CATEGORIES } from '../../registry/tools';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          {/* Brand info */}
          <div className="col-span-2 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-sm">
                <span className="font-extrabold text-sm">A</span>
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                ALLTOOLS<span className="text-blue-600 dark:text-blue-400">HUB</span>
              </span>
            </Link>
            
            <p className="mt-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              All Your Everyday Tools. In One Place. Free calculators, student utilities, business invoice generators, social media image tools, and writing utilities. Fast, privacy-focused, and browser-powered.
            </p>

            <div className="mt-4 flex items-center space-x-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center">
                <Shield className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                100% Client-Side Privacy
              </span>
              <span className="flex items-center">
                <Sparkles className="w-3.5 h-3.5 mr-1 text-blue-500" />
                Zero Mandatory Signups
              </span>
            </div>
          </div>

          {/* Category Directories */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100 mb-4">
              Categories
            </h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link to={cat.path} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Tools */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100 mb-4">
              Popular Utilities
            </h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li>
                <Link to="/calculators/emi-calculator" className="hover:text-blue-600 dark:hover:text-blue-400">
                  EMI Calculator
                </Link>
              </li>
              <li>
                <Link to="/calculators/gst-calculator" className="hover:text-blue-600 dark:hover:text-blue-400">
                  GST Calculator
                </Link>
              </li>
              <li>
                <Link to="/students/cgpa-calculator" className="hover:text-blue-600 dark:hover:text-blue-400">
                  CGPA Calculator
                </Link>
              </li>
              <li>
                <Link to="/business/gst-invoice-generator" className="hover:text-blue-600 dark:hover:text-blue-400">
                  GST Invoice Generator
                </Link>
              </li>
              <li>
                <Link to="/social-media/social-media-resizer" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Social Media Resizer
                </Link>
              </li>
              <li>
                <Link to="/text-tools/word-counter" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Word & Character Counter
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal and Support */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100 mb-4">
              Legal & Trust
            </h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li>
                <Link to="/about" className="hover:text-blue-600 dark:hover:text-blue-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Bar */}
        <div className="py-4 border-t border-slate-100 dark:border-slate-800/80 text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed text-center sm:text-left">
          <strong>Disclaimer:</strong> Financial, tax, medical and legal tools provided on ALLTOOLS HUB are designed for general informational, educational, and estimation purposes only. They do not constitute certified accounting, medical diagnosis, or legal advice. Verify important financial decisions with a certified professional.
        </div>

        {/* Bottom Bar */}
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 dark:text-slate-500">
          <p>© {new Date().getFullYear()} ALLTOOLS HUB. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 flex items-center">
            Built with modern web standards and client-side processing
            <Heart className="w-3 h-3 ml-1.5 text-rose-500 inline fill-rose-500" />
          </p>
        </div>
      </div>
    </footer>
  );
};
