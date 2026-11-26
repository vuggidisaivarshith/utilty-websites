import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';
import { GUIDES, getGuideBySlug } from '../data/guides';
import { getToolById } from '../registry/tools';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { ToolCard } from '../components/common/ToolCard';

export const GuidesIndexPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Practical Guides & Formulas – ALLTOOLS HUB"
        description="Clear, practical explanations of financial formulas, academic calculations, business pricing, image optimization, and developer formatting."
        canonicalPath="/guides"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <Breadcrumbs items={[{ label: 'Guides' }]} />

        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-10 shadow-subtle">
          <h1 className="text-3xl font-bold text-[#172B3A] dark:text-[#F2F4F7] font-serif tracking-tight">
            Practical Guides & Methodology
          </h1>
          <p className="text-sm sm:text-base text-[#52616B] dark:text-[#94A3B8] mt-2 max-w-2xl">
            Understand the formulas, assumptions, and best practices behind our calculators and digital utilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              to={`/guides/${guide.slug}`}
              className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] rounded-xl p-6 shadow-subtle transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#347568]">
                  <span>{guide.category}</span>
                  <span className="flex items-center text-[#52616B] dark:text-[#94A3B8]">
                    <Clock className="w-3.5 h-3.5 mr-1" />
                    {guide.readTime}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-[#172B3A] dark:text-[#F2F4F7] leading-snug">
                  {guide.title}
                </h2>
                <p className="text-sm text-[#52616B] dark:text-[#94A3B8] line-clamp-3">
                  {guide.summary}
                </p>
              </div>
              <span className="text-xs font-semibold text-[#347568] flex items-center pt-2">
                <span>Read guide</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export const GuideDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;

  if (!guide) {
    return (
      <>
        <SEOHead title="Guide Not Found" description="Requested guide not found." noindex />
        <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="text-2xl font-bold text-[#172B3A] dark:text-[#F2F4F7]">Guide Not Found</h1>
          <Link to="/guides" className="inline-block px-5 py-2.5 rounded-lg bg-[#347568] text-white text-sm font-semibold">
            View All Guides
          </Link>
        </div>
      </>
    );
  }

  const relatedTools = guide.relatedToolIds
    .map((id) => getToolById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t && t.status === 'published'));

  return (
    <>
      <SEOHead
        title={`${guide.title} – ALLTOOLS HUB`}
        description={guide.summary}
        canonicalPath={`/guides/${guide.slug}`}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: guide.title,
          description: guide.summary
        }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <Breadcrumbs items={[{ label: 'Guides', path: '/guides' }, { label: guide.title }]} />

        <article className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-10 shadow-subtle space-y-6">
          <div className="space-y-3 pb-6 border-b border-[#E9E7DF] dark:border-[#273541]">
            <div className="flex items-center space-x-3 text-xs font-semibold text-[#347568]">
              <span className="inline-flex items-center">
                <BookOpen className="w-3.5 h-3.5 mr-1.5" />
                {guide.category}
              </span>
              <span className="text-[#52616B]">•</span>
              <span className="text-[#52616B] dark:text-[#94A3B8]">{guide.readTime}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#172B3A] dark:text-[#F2F4F7] font-serif leading-tight">
              {guide.title}
            </h1>
            <p className="text-base text-[#52616B] dark:text-[#94A3B8] leading-relaxed">
              {guide.summary}
            </p>
          </div>

          <div className="space-y-8">
            {guide.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="text-xl font-bold text-[#172B3A] dark:text-[#F2F4F7]">
                  {sec.heading}
                </h2>
                <p className="text-sm sm:text-base text-[#52616B] dark:text-[#94A3B8] leading-relaxed">
                  {sec.body}
                </p>
                {sec.formula && (
                  <div className="p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] font-mono text-xs sm:text-sm text-[#172B3A] dark:text-[#F2F4F7]">
                    {sec.formula}
                  </div>
                )}
                {sec.example && (
                  <div className="p-4 rounded-lg bg-[#347568]/5 border border-[#347568]/20 text-xs sm:text-sm text-[#172B3A] dark:text-[#F2F4F7]">
                    <strong className="text-[#347568] mr-1">Example:</strong>
                    {sec.example}
                  </div>
                )}
              </section>
            ))}
          </div>
        </article>

        {relatedTools.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-[#172B3A] dark:text-[#F2F4F7]">
              Try These Related Tools
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
};
