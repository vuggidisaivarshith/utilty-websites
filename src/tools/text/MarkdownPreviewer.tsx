import React, { useState, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check } from 'lucide-react';

function parseBasicMarkdown(md: string): string {
  // Escape HTML first to prevent XSS
  let html = md
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Code blocks
  html = html.replace(/```([\s\S]*?)```/g, '<pre class="p-3 rounded bg-[#E9E7DF]/60 dark:bg-[#121A21] font-mono text-xs overflow-x-auto my-3"><code>$1</code></pre>');
  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-[#E9E7DF]/60 dark:bg-[#121A21] font-mono text-xs">$1</code>');
  // Headings
  html = html.replace(/^### (.*)$/gm, '<h3 class="text-base font-bold mt-4 mb-1">$1</h3>');
  html = html.replace(/^## (.*)$/gm, '<h2 class="text-lg font-bold mt-5 mb-2 border-b border-[#E9E7DF] pb-1">$1</h2>');
  html = html.replace(/^# (.*)$/gm, '<h1 class="text-2xl font-bold mt-2 mb-3">$1</h1>');
  // Bold & Italic
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  // Blockquotes
  html = html.replace(/^&gt; (.*)$/gm, '<blockquote class="border-l-4 border-[#347568] pl-3 italic text-[#52616B] my-2">$1</blockquote>');
  // Unordered list items
  html = html.replace(/^- (.*)$/gm, '<li class="ml-4 list-disc">$1</li>');
  // Links
  html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-[#347568] underline">$1</a>');
  // Paragraphs / line breaks
  html = html.replace(/\n\n+/g, '</p><p class="my-2">');
  html = `<p class="my-2">${html}</p>`;
  return html;
}

export const MarkdownPreviewer: React.FC = () => {
  const tool = getToolById('markdown-previewer')!;
  const [markdown, setMarkdown] = useState<string>(
    `# Welcome to ALLTOOLS HUB\n\nWrite **Markdown** on the left and preview formatted *HTML* instantly on the right.\n\n## Features\n- Live browser-side rendering\n- Clean editorial typography\n- Safe HTML export\n\n> Simple, fast, and private.`
  );
  const [copiedHtml, setCopiedHtml] = useState(false);
  const mdId = useId();

  const renderedHtml = parseBasicMarkdown(markdown);

  const handleCopyHtml = () => {
    navigator.clipboard.writeText(renderedHtml);
    setCopiedHtml(true);
    setTimeout(() => setCopiedHtml(false), 2000);
  };

  const handleReset = () => {
    setMarkdown('# Heading\n\nStart writing your **Markdown** document here.');
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Type or paste Markdown syntax in the left editor pane.',
        'View the live rendered preview on the right.',
        'Click "Copy HTML" to copy the generated HTML markup.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-5 shadow-subtle space-y-3">
          <label htmlFor={mdId} className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8] block">
            Markdown Input
          </label>
          <textarea
            id={mdId}
            rows={14}
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg p-4 text-sm font-mono text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568]"
          />
        </div>

        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-5 shadow-subtle flex flex-col">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
              Live Preview
            </span>
            <button
              type="button"
              onClick={handleCopyHtml}
              className="px-3 py-1 rounded bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-xs font-medium text-[#172B3A] dark:text-[#F2F4F7] flex items-center space-x-1"
            >
              {copiedHtml ? <Check className="w-3.5 h-3.5 text-[#34704F]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedHtml ? 'Copied HTML' : 'Copy HTML'}</span>
            </button>
          </div>
          <div
            className="mt-3 p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-sm text-[#172B3A] dark:text-[#F2F4F7] flex-grow overflow-y-auto leading-relaxed"
            dangerouslySetInnerHTML={{ __html: renderedHtml }}
          />
        </div>
      </div>
    </ToolLayout>
  );
};
