import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Page Not Found (404) – ALLTOOLS HUB"
        description="The requested page could not be found on ALLTOOLS HUB."
        noindex
      />
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
        <span className="inline-block px-3 py-1 rounded bg-[#F7F6F2] dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-xs font-bold text-[#52616B] uppercase tracking-wider">
          404 Error
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#172B3A] dark:text-[#F2F4F7] font-serif">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#52616B] dark:text-[#94A3B8] max-w-md mx-auto">
          The page or utility URL you requested does not exist or may have moved. Browse our complete directory to find what you need.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/tools"
            className="px-5 py-2.5 rounded-lg bg-[#347568] hover:bg-[#295C52] text-white text-sm font-semibold transition-colors min-h-[44px] inline-flex items-center"
          >
            Browse All Tools
          </Link>
          <Link
            to="/"
            className="px-5 py-2.5 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] text-sm font-semibold transition-colors min-h-[44px] inline-flex items-center"
          >
            Return Home
          </Link>
        </div>
      </div>
    </>
  );
};
