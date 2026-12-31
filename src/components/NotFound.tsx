import React from 'react';
import { Home, ArrowLeft, FolderGit2, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NotFoundProps {
  onGoHome: () => void;
  path: string;
}

export const NotFound: React.FC<NotFoundProps> = ({ onGoHome, path }) => {
  const handleNavigateSection = (hash: string) => {
    window.history.pushState({}, '', '/');
    onGoHome();
    window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <main
      id="not-found-page"
      className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-[#fafaf9] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 transition-colors"
    >
      <div className="max-w-lg w-full text-center space-y-6">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-400">
          Error 404
        </p>

        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 font-heading tabular-nums">
          Page not found
        </h1>

        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          The address{' '}
          <code className="px-1.5 py-0.5 rounded bg-zinc-200/80 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-mono text-xs break-all">
            {path}
          </code>{' '}
          doesn&apos;t exist on {PERSONAL_INFO.name}&apos;s portfolio. Use the links below to head back.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              window.history.pushState({}, '', '/');
              onGoHome();
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white dark:text-zinc-950 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white rounded-xl transition-colors shadow-xs cursor-pointer"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigateSection('projects')}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-sm font-semibold text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-xl transition-colors cursor-pointer"
          >
            <FolderGit2 className="w-4 h-4" aria-hidden="true" />
            <span>View Projects</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigateSection('contact')}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Contact</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 underline cursor-pointer pt-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Go back to previous page</span>
        </button>
      </div>
    </main>
  );
};
