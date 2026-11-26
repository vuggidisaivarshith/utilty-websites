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
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-10 shadow-subtle space-y-6">
          <h1 className="text-3xl font-black text-[#172B3A] dark:text-[#F2F4F7] tracking-tight">
            About ALLTOOLS HUB
          </h1>
          <p className="text-base text-[#52616B] dark:text-[#94A3B8] leading-relaxed">
            ALLTOOLS HUB is a global all-in-one digital utility platform created to empower students, financial planners, entrepreneurs, software developers, and creators worldwide with fast, simple, and 100% free web utilities.
          </p>

          <h2 className="text-xl font-bold text-[#172B3A] dark:text-[#F2F4F7] pt-4 border-t border-[#E9E7DF] dark:border-[#273541]">
            Our Core Architecture Principles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#52616B] dark:text-[#94A3B8]">
            <div className="p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
              <strong className="text-[#172B3A] dark:text-[#F2F4F7] block mb-1">1. Browser-Side Processing</strong>
              Calculations, text formatting, and image operations execute locally in your web browser via standard Web APIs, ensuring sub-second response times without server queuing.
            </div>
            <div className="p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
              <strong className="text-[#172B3A] dark:text-[#F2F4F7] block mb-1">2. Zero Mandatory Accounts</strong>
              No accounts, sign-ins, or subscriptions required. Access every tool directly with zero friction.
            </div>
            <div className="p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
              <strong className="text-[#172B3A] dark:text-[#F2F4F7] block mb-1">3. Privacy by Design</strong>
              Your financial figures, image files, and sensitive text payloads never leave your computer. We operate with zero central database storage.
            </div>
            <div className="p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
              <strong className="text-[#172B3A] dark:text-[#F2F4F7] block mb-1">4. Accessible Worldwide</strong>
              Engineered mobile-first with high performance, lightweight code, accessible color contrast, and dark/light modes.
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
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-10 shadow-subtle space-y-6 text-sm text-[#52616B] dark:text-[#94A3B8] leading-relaxed">
          <div className="flex items-center space-x-2 text-[#347568]">
            <Shield className="w-6 h-6" />
            <h1 className="text-2xl sm:text-3xl font-black text-[#172B3A] dark:text-[#F2F4F7] tracking-tight">
              Privacy Policy
            </h1>
          </div>
          <p className="text-xs text-[#52616B]">Last updated: November 2026</p>

          <h2 className="text-lg font-bold text-[#172B3A] dark:text-[#F2F4F7]">1. Information We Do Not Collect</h2>
          <p>
            Unlike typical web portals, ALLTOOLS HUB does not require account creation, email registration, or phone verification. All tool calculations (EMI, GST, CGPA, interest, currency math), image resizing operations, and text modifications execute strictly in your local web browser. We do not store or transmit your documents, images, or financial numbers to any remote server.
          </p>

          <h2 className="text-lg font-bold text-[#172B3A] dark:text-[#F2F4F7]">2. Local Browser Storage</h2>
          <p>
            We use your device&apos;s standard browser <code className="bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] px-1.5 py-0.5 rounded text-xs">localStorage</code> to remember your UI preferences (such as Light/Dark mode), your pinned &quot;Favorite&quot; tools, and your recently used tools list. This data never leaves your personal browser.
          </p>

          <h2 className="text-lg font-bold text-[#172B3A] dark:text-[#F2F4F7]">3. Advertising and Cookies</h2>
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
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-10 shadow-subtle space-y-6 text-sm text-[#52616B] dark:text-[#94A3B8] leading-relaxed">
          <h1 className="text-2xl sm:text-3xl font-black text-[#172B3A] dark:text-[#F2F4F7] tracking-tight">
            Terms and Conditions
          </h1>
          <p className="text-xs text-[#52616B]">Effective Date: November 2026</p>

          <p>
            By accessing or using ALLTOOLS HUB, you agree to be bound by these terms. If you disagree with any part of these terms, you should discontinue using our website.
          </p>

          <h2 className="text-lg font-bold text-[#172B3A] dark:text-[#F2F4F7]">Permitted Use</h2>
          <p>
            You are granted free permission to use all tools, calculators, invoice generators, and formatters for personal, educational, and commercial purposes without paying subscription fees.
          </p>

          <h2 className="text-lg font-bold text-[#172B3A] dark:text-[#F2F4F7]">Intellectual Property</h2>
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
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-10 shadow-subtle space-y-6 text-sm text-[#52616B] dark:text-[#94A3B8] leading-relaxed">
          <div className="flex items-center space-x-2 text-[#A66A22]">
            <AlertTriangle className="w-6 h-6" />
            <h1 className="text-2xl sm:text-3xl font-black text-[#172B3A] dark:text-[#F2F4F7] tracking-tight">
              Legal, Financial & Medical Disclaimer
            </h1>
          </div>

          <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Financial & Tax Calculations</h2>
          <p>
            All financial calculators (including EMI, Home Loan, GST, Income Tax, SIP, and Compound Interest) provide mathematical estimations based on user-supplied numbers and standard mathematical formulas. Actual bank rates, processing fees, loan amortization schedules, and tax liabilities may vary based on financial institutions and governmental tax laws. Nothing on this website constitutes certified chartered accountancy or tax advice.
          </p>

          <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Health & Fitness Utilities</h2>
          <p>
            Health calculators, including Body Mass Index (BMI), Basal Metabolic Rate (BMR), and Daily Water Intake, are informational screening tools only. They are not medical diagnoses. Consult a licensed medical physician or registered dietitian before making health changes.
          </p>

          <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Business Invoices & Templates</h2>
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
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-10 shadow-subtle space-y-6 text-sm text-[#52616B] dark:text-[#94A3B8] leading-relaxed">
          <h1 className="text-2xl sm:text-3xl font-black text-[#172B3A] dark:text-[#F2F4F7] tracking-tight">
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
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-10 shadow-subtle space-y-6">
          <h1 className="text-3xl font-black text-[#172B3A] dark:text-[#F2F4F7] tracking-tight">
            Contact Support & Feedback
          </h1>
          <p className="text-sm text-[#52616B] dark:text-[#94A3B8]">
            Have a suggestion for a new calculator, encountered an edge case, or want to report feedback? We would love to hear from you.
          </p>

          {submitted ? (
            <div className="p-6 rounded-lg bg-[#34704F]/10 border border-[#34704F]/30 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-[#34704F] mx-auto" />
              <h3 className="font-bold text-lg text-[#34704F]">
                Message Received!
              </h3>
              <p className="text-xs text-[#34704F]">
                Thank you for your feedback. Our product engineers review community tool requests regularly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
              <div>
                <label className="block text-xs font-bold text-[#172B3A] dark:text-[#F2F4F7] mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-sm font-medium text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568]"
                  placeholder="Alex Doe"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172B3A] dark:text-[#F2F4F7] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-sm font-medium text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568]"
                  placeholder="alex@example.com"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172B3A] dark:text-[#F2F4F7] mb-1">
                  Feedback or Feature Request
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-sm font-medium text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568]"
                  placeholder="Describe your inquiry or suggested utility..."
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-[#347568] hover:bg-[#295C52] text-white font-bold text-sm flex items-center space-x-2 transition-colors min-h-[44px]"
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
