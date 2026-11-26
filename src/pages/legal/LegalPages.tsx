import React, { useState } from 'react';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { SEOHead } from '../../components/common/SEOHead';
import { Shield, Send, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="About Us – ALLTOOLS HUB"
        description="Learn about ALLTOOLS HUB, our mission to provide lightning-fast, privacy-first, free browser-based digital utilities."
        canonicalPath="/about"
      />
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <Breadcrumbs items={[{ label: 'About Us' }]} />
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-subtle space-y-6">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            About ALLTOOLS HUB
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            ALLTOOLS HUB is a global all-in-one digital utility platform created to empower students, financial planners, entrepreneurs, software developers, and creators worldwide with fast, simple, and 100% free web utilities.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4 border-t border-slate-100 dark:border-slate-800">
            Our Core Architecture Principles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-600 dark:text-slate-400">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700">
              <strong className="text-slate-900 dark:text-white block mb-1">1. Browser-Side Processing</strong>
              Calculations, text formatting, and image resizing run client-side via modern Web APIs, ensuring near-instantaneous execution.
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700">
              <strong className="text-slate-900 dark:text-white block mb-1">2. Zero Mandatory Accounts</strong>
              No logins, no password walls, and no subscriptions. Open any tool and use it immediately.
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700">
              <strong className="text-slate-900 dark:text-white block mb-1">3. Complete Privacy</strong>
              Your financial figures, image uploads, and confidential text are never sent to external servers or stored in remote databases.
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700">
              <strong className="text-slate-900 dark:text-white block mb-1">4. Accessible Worldwide</strong>
              Engineered mobile-first with high performance, lightweight code, and accessible dark/light modes.
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Privacy Policy – ALLTOOLS HUB"
        description="Read our comprehensive privacy policy detailing our zero personal data collection model."
        canonicalPath="/privacy-policy"
      />
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-subtle space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <div className="flex items-center space-x-2 text-emerald-600">
            <Shield className="w-6 h-6" />
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Privacy Policy
            </h1>
          </div>
          <p className="text-xs text-slate-400">Last updated: November 2026</p>

          <h2 className="text-lg font-bold text-slate-900 dark:text-white">1. Information We Do Not Collect</h2>
          <p>
            Unlike typical web portals, ALLTOOLS HUB does not require account creation, email registration, or phone verification. All tool calculations (EMI, GST, CGPA, interest, currency math), image resizing operations, and text modifications execute strictly in your local web browser. We do not store or transmit your documents, images, or financial numbers to any remote server.
          </p>

          <h2 className="text-lg font-bold text-slate-900 dark:text-white">2. Local Browser Storage</h2>
          <p>
            We use your device&apos;s standard browser <code className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-xs">localStorage</code> to remember your UI preferences (such as Light/Dark mode), your pinned &quot;Favorite&quot; tools, and your recently used tools list. This data never leaves your personal browser.
          </p>

          <h2 className="text-lg font-bold text-slate-900 dark:text-white">3. Advertising and Cookies</h2>
          <p>
            We may partner with third-party advertising networks, such as Google AdSense, to display non-intrusive advertisements that help fund our free digital utility platform. Third-party vendors use cookies to serve ads based on prior visits to this or other websites. You can opt out of personalized advertising by visiting Google Ads Settings.
          </p>
        </div>
      </div>
    </>
  );
};

export const TermsPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Terms and Conditions – ALLTOOLS HUB"
        description="Terms of service and usage conditions for ALLTOOLS HUB."
        canonicalPath="/terms-conditions"
      />
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-subtle space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Terms and Conditions
          </h1>
          <p className="text-xs text-slate-400">Effective Date: November 2026</p>

          <p>
            By accessing or using ALLTOOLS HUB, you agree to be bound by these terms. If you disagree with any part of these terms, you should discontinue using our website.
          </p>

          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Permitted Use</h2>
          <p>
            You are granted free permission to use all tools, calculators, invoice generators, and formatters for personal, educational, and commercial purposes without paying subscription fees.
          </p>

          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Intellectual Property</h2>
          <p>
            The software, interface, design system, and custom algorithms powering ALLTOOLS HUB are protected under international copyright law. You may not scrape, frame, mirror, or repackage the service as a commercial paid wrapper without written consent.
          </p>
        </div>
      </div>
    </>
  );
};

export const DisclaimerPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Legal & Financial Disclaimer – ALLTOOLS HUB"
        description="Disclaimer regarding the informational nature of financial, health, and academic calculations."
        canonicalPath="/disclaimer"
      />
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <Breadcrumbs items={[{ label: 'Disclaimer' }]} />
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-subtle space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <div className="flex items-center space-x-2 text-amber-500">
            <AlertTriangle className="w-6 h-6" />
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Legal, Financial & Medical Disclaimer
            </h1>
          </div>

          <h2 className="text-base font-bold text-slate-900 dark:text-white">Financial & Tax Calculations</h2>
          <p>
            All financial calculators (including EMI, Home Loan, GST, Income Tax, SIP, and Compound Interest) provide mathematical estimations based on user-supplied numbers and standard mathematical formulas. Actual bank rates, processing fees, loan amortization schedules, and tax liabilities may vary based on financial institutions and governmental tax laws. Nothing on this website constitutes certified chartered accountancy or tax advice.
          </p>

          <h2 className="text-base font-bold text-slate-900 dark:text-white">Health & Fitness Utilities</h2>
          <p>
            Health calculators, including Body Mass Index (BMI), Basal Metabolic Rate (BMR), and Daily Water Intake, are informational screening tools only. They are not medical diagnoses. Consult a licensed medical physician or registered dietitian before making health changes.
          </p>

          <h2 className="text-base font-bold text-slate-900 dark:text-white">Business Invoices & Templates</h2>
          <p>
            Invoice generators provide standard commercial templates. Users are responsible for verifying compliance with applicable local VAT, GST, and trade laws in their specific jurisdiction.
          </p>
        </div>
      </div>
    </>
  );
};

export const CookiePolicyPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Cookie Policy – ALLTOOLS HUB"
        description="Learn how cookies and browser storage are utilized on ALLTOOLS HUB."
        canonicalPath="/cookie-policy"
      />
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <Breadcrumbs items={[{ label: 'Cookie Policy' }]} />
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-subtle space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Cookie Policy
          </h1>
          <p>
            ALLTOOLS HUB utilizes minimal cookies and browser local storage solely to provide essential site functionality (such as remembering your Dark/Light theme mode and favorite pinned utilities) and to serve non-intrusive sponsor advertisements via Google AdSense.
          </p>
          <p>
            You can modify your browser settings to decline cookies at any time, though some third-party sponsor features may function with reduced personalization.
          </p>
        </div>
      </div>
    </>
  );
};

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SEOHead
        title="Contact Support – ALLTOOLS HUB"
        description="Get in touch with the ALLTOOLS HUB engineering and product team."
        canonicalPath="/contact"
      />
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <Breadcrumbs items={[{ label: 'Contact Us' }]} />
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-subtle space-y-6">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Contact Support & Feedback
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Have a suggestion for a new calculator, encountered an edge case, or want to report feedback? We would love to hear from you.
          </p>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <h3 className="font-bold text-lg text-emerald-800 dark:text-emerald-200">
                Message Received!
              </h3>
              <p className="text-xs text-emerald-700 dark:text-emerald-300">
                Thank you for your feedback. Our product engineers review community tool requests regularly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Alex Doe"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="alex@example.com"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Feedback or Feature Request
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Describe your inquiry or suggested utility..."
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center space-x-2 shadow-md shadow-blue-500/20 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
};
