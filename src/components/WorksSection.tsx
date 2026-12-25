import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  X,
  ExternalLink,
  GitFork,
  Star,
  FolderGit2,
  RefreshCw,
} from 'lucide-react';
import { GitHubRepoItem } from '../types/portfolio';

interface WorksSectionProps {
  githubUsername: string;
  githubProfileUrl: string;
}

export const WorksSection: React.FC<WorksSectionProps> = ({
  githubUsername,
  githubProfileUrl,
}) => {
  const [repos, setRepos] = useState<GitHubRepoItem[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeLanguage, setActiveLanguage] = useState<string>('All');
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepoItem | null>(null);

  const fetchRepos = useCallback(async () => {
    setStatus('loading');
    setErrorMsg(null);

    try {
      const response = await fetch(
        `/api/github/repos?username=${encodeURIComponent(githubUsername)}`
      );
      const data = await response.json();

      if (!response.ok) {
        setErrorMsg(data.error || 'Could not load repositories.');
        setStatus('error');
        return;
      }

      const list = Array.isArray(data.repos) ? (data.repos as GitHubRepoItem[]) : [];
      setRepos(list);
      setActiveLanguage('All');
      setStatus('ready');
    } catch {
      setErrorMsg('Unable to reach GitHub right now.');
      setStatus('error');
    }
  }, [githubUsername]);

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedRepo) {
        setSelectedRepo(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedRepo]);

  useEffect(() => {
    if (selectedRepo) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedRepo]);

  const languages = [
    'All',
    ...Array.from(new Set(repos.map((r) => r.language).filter(Boolean))),
  ];

  const filteredRepos =
    activeLanguage === 'All'
      ? repos
      : repos.filter((repo) => repo.language === activeLanguage);

  const fallbackDescriptions: Record<string, string> = {
    'Robotics-Engineering-Journey':
      'Hands-on Python learning in robot sensing, computer vision, decision-making, control, kinematics and odometry.',
    'Deep-Learning-With-PyTorch':
      'Jupyter Notebook exercises covering PyTorch tensors, neural-network fundamentals and convolutional neural networks.',
    'local-document-qa-rag':
      'Experimental PDF question-answering project using document retrieval and page-level source citations.',
    'Bharaat-AI':
      'Self-hosted multimodal AI platform prototype exploring local model routing, RAG, agents, media workflows and evaluation.',
    'portfolio':
      'Personal portfolio presenting AI/ML Engineering, Deep Learning, Robotics learning and selected projects.',
    'Tesla360':
      'Automotive perception and navigation prototype with deterministic computer-vision and vehicle-intelligence features.',
    'TradeSmart-AI':
      'Non-custodial Indian market research and portfolio-intelligence software prototype.',
    'SmartCode':
      'Local-first AI coding workbench prototype with project context, staged code review and VS Code integration.',
  };

  const getRepoDescription = (repo: GitHubRepoItem) =>
    repo.description?.trim() ||
    fallbackDescriptions[repo.name] ||
    'Project repository and ongoing development work.';

  const formatYear = (isoDate: string) => {
    const parsed = new Date(isoDate);
    return Number.isNaN(parsed.getTime()) ? '2026' : String(parsed.getFullYear());
  };

  const formatRepoTitle = (rawName: string) =>
    rawName.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <section id="works" className="py-16 md:py-20">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Section Header + Dynamic Language Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <p className="font-mono text-xs text-[#F2B705] mb-2.5 tabular-nums">
              01. GitHub Repositories
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F4F4F5]"
              style={{ textWrap: 'balance' }}
            >
              Open-source repositories &amp; code
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            {status === 'ready' && languages.length > 1 && (
              <div
                role="tablist"
                aria-label="Filter repositories by language"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#0D0D10] border border-[#222228] rounded-xl"
              >
                {languages.map((lang) => {
                  const isActive = activeLanguage === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveLanguage(lang)}
                      className={`relative px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                        isActive
                          ? 'text-[#050505]'
                          : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="works-filter-indicator"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 bg-[#F2B705] rounded-lg"
                        />
                      )}
                      <span className="relative z-10">{lang}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <a
              href={githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#E4E4E7] hover:text-[#F2B705] border border-[#222228] hover:border-[#F2B705]/50 bg-[#0D0D10] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Loading State */}
        {status === 'loading' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="p-6 rounded-2xl border border-[#222228] bg-[#0D0D10] space-y-4 animate-pulse"
              >
                <div className="h-3 w-28 bg-[#1A1A20] rounded" />
                <div className="h-6 w-3/4 bg-[#1A1A20] rounded" />
                <div className="h-12 w-full bg-[#141418] rounded" />
                <div className="pt-4 border-t border-[#1C1C22] flex justify-between">
                  <div className="h-3 w-20 bg-[#1A1A20] rounded" />
                  <div className="h-3 w-12 bg-[#1A1A20] rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {status === 'error' && (
          <div className="p-8 rounded-2xl border border-[#222228] bg-[#0D0D10] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F4F4F5] mb-1">
                Repositories could not be loaded automatically
              </h3>
              <p className="text-sm text-[#A1A1AA]">
                {errorMsg || 'Please retry or open GitHub directly.'}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={fetchRepos}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-[#27272E] bg-[#141418] text-[#E4E4E7] hover:border-[#F2B705] hover:text-[#F2B705] transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
              <a
                href={githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#F2B705] text-[#050505] hover:bg-[#FFD038] transition-colors"
              >
                <span>Open GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Empty State */}
        {status === 'ready' && filteredRepos.length === 0 && (
          <div className="p-10 rounded-2xl border border-[#222228] bg-[#0D0D10] text-center space-y-4">
            <FolderGit2 className="w-8 h-8 text-[#F2B705] mx-auto" />
            <h3 className="font-display text-xl font-semibold text-[#F4F4F5]">
              Public repositories will appear here automatically
            </h3>
            <p className="text-sm text-[#A1A1AA] max-w-md mx-auto">
              Any public repository pushed to GitHub syncs directly into this showcase.
              You can also browse the full profile directly.
            </p>
            <div className="pt-2">
              <a
                href={githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#F2B705] text-[#050505] hover:bg-[#FFD038] transition-colors"
              >
                <span>Open GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Live GitHub Repository Grid */}
        {status === 'ready' && filteredRepos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRepos.map((repo, index) => (
              <motion.article
                key={repo.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.04, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setSelectedRepo(repo)}
                className="relative group cursor-pointer rounded-2xl border border-[#222228] bg-[#0D0D10] p-6 hover:border-[#F2B705]/45 transition-colors duration-200 flex flex-col justify-between gap-6 overflow-hidden will-change-transform"
              >
                {/* Subtle top edge highlight on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2B705]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div>
                  {/* Zero-pill unboxed metadata */}
                  <div className="flex items-center justify-between gap-2 text-xs text-[#A1A1AA] mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono tabular-nums text-[#F2B705]">
                        {formatYear(repo.updatedAt)}
                      </span>
                      <span aria-hidden="true" className="text-[#52525B]">
                        ·
                      </span>
                      <span>{repo.language}</span>
                    </div>

                    <div className="flex items-center gap-3 font-mono text-xs text-[#71717A] tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        {repo.stars}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="w-3 h-3" />
                        {repo.forks}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#F4F4F5] group-hover:text-[#F2B705] transition-colors duration-200 mb-2">
                    {formatRepoTitle(repo.name)}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#A1A1AA] line-clamp-3">
                    {getRepoDescription(repo)}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1C1C22] flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#E4E4E7] group-hover:text-[#F2B705] transition-colors">
                    Inspect Repository
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#F2B705] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Repository Detail Modal */}
      <AnimatePresence>
        {selectedRepo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="repo-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#050505]/90 backdrop-blur-md"
            onClick={() => setSelectedRepo(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-2xl rounded-2xl border border-[#27272E] bg-[#0D0D10] text-[#F4F4F5] overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#222228]">
                <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                  <span className="font-mono tabular-nums text-[#F2B705]">
                    {formatYear(selectedRepo.updatedAt)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedRepo.language}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedRepo(null)}
                  aria-label="Close repository details"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#27272E] bg-[#141418] text-[#E4E4E7] hover:text-[#F2B705] hover:border-[#F2B705] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <h3
                    id="repo-modal-title"
                    className="font-display text-2xl font-semibold tracking-tight text-[#F4F4F5] mb-2"
                  >
                    {formatRepoTitle(selectedRepo.name)}
                  </h3>
                  <p className="text-sm md:text-base text-[#A1A1AA] leading-relaxed">
                    {getRepoDescription(selectedRepo)}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 py-5 border-y border-[#222228]">
                  <div>
                    <p className="font-mono text-xl font-medium text-[#F4F4F5] tabular-nums">
                      {selectedRepo.stars}
                    </p>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">Stars</p>
                  </div>
                  <div>
                    <p className="font-mono text-xl font-medium text-[#F4F4F5] tabular-nums">
                      {selectedRepo.forks}
                    </p>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">Forks</p>
                  </div>
                  <div>
                    <p className="font-mono text-xl font-medium text-[#F4F4F5] tabular-nums">
                      {formatYear(selectedRepo.updatedAt)}
                    </p>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">Updated</p>
                  </div>
                </div>

                {selectedRepo.topics.length > 0 && (
                  <p className="text-xs text-[#A1A1AA]">
                    <span className="text-[#71717A] mr-2">Topics:</span>
                    <span className="text-[#E4E4E7]">
                      {selectedRepo.topics.join(' · ')}
                    </span>
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  {selectedRepo.homepageUrl && (
                    <a
                      href={selectedRepo.homepageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-[#27272E] bg-[#141418] text-[#E4E4E7] hover:border-[#F2B705] hover:text-[#F2B705] transition-colors"
                    >
                      <span>Live Preview</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={selectedRepo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#F2B705] text-[#050505] hover:bg-[#FFD038] transition-colors"
                  >
                    <span>Open Repository</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
