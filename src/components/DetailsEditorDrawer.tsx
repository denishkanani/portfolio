import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, RotateCcw, Download, Check, Save } from 'lucide-react';
import { PortfolioProfile } from '../types/portfolio';

interface DetailsEditorDrawerProps {
  isOpen: boolean;
  profile: PortfolioProfile;
  onClose: () => void;
  onSave: (updated: PortfolioProfile) => void;
  onReset: () => void;
}

export const DetailsEditorDrawer: React.FC<DetailsEditorDrawerProps> = ({
  isOpen,
  profile,
  onClose,
  onSave,
  onReset,
}) => {
  const [draft, setDraft] = useState<PortfolioProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(profile);
  }, [profile, isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${draft.name.toLowerCase().replace(/\s+/g, '-')}-portfolio.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#050505]/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            aria-label="Personal Details Editor"
            className="w-full max-w-xl h-full bg-[#0D0D10] border-l border-[#27272E] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#222228] flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#F4F4F5]">
                  Personal Details Studio
                </h2>
                <p className="text-xs text-[#A1A1AA] mt-0.5">
                  Customize your live portfolio details and save locally
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close editor"
                className="w-9 h-9 rounded-lg border border-[#27272E] bg-[#141418] text-[#E4E4E7] hover:text-[#F2B705] hover:border-[#F2B705] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form Body */}
            <form
              id="details-editor-form"
              onSubmit={handleSave}
              className="flex-1 overflow-y-auto px-6 py-6 space-y-6"
            >
              <div>
                <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) =>
                    setDraft({ ...draft, name: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#141418] border border-[#27272E] text-[#F4F4F5] focus:outline-none focus:border-[#F2B705]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                    Role / Title
                  </label>
                  <input
                    type="text"
                    value={draft.role}
                    onChange={(e) =>
                      setDraft({ ...draft, role: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#141418] border border-[#27272E] text-[#F4F4F5] focus:outline-none focus:border-[#F2B705]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                    Location
                  </label>
                  <input
                    type="text"
                    value={draft.location}
                    onChange={(e) =>
                      setDraft({ ...draft, location: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#141418] border border-[#27272E] text-[#F4F4F5] focus:outline-none focus:border-[#F2B705]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                    Availability Line
                  </label>
                  <input
                    type="text"
                    value={draft.availability}
                    onChange={(e) =>
                      setDraft({ ...draft, availability: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#141418] border border-[#27272E] text-[#F4F4F5] focus:outline-none focus:border-[#F2B705]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                    GitHub Username
                  </label>
                  <input
                    type="text"
                    value={draft.githubUsername}
                    onChange={(e) =>
                      setDraft({ ...draft, githubUsername: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#141418] border border-[#27272E] text-[#F4F4F5] focus:outline-none focus:border-[#F2B705]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                  Hero Headline
                </label>
                <textarea
                  rows={2}
                  value={draft.heroHeadline}
                  onChange={(e) =>
                    setDraft({ ...draft, heroHeadline: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#141418] border border-[#27272E] text-[#F4F4F5] focus:outline-none focus:border-[#F2B705] resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                  Hero Intro Summary
                </label>
                <textarea
                  rows={3}
                  value={draft.heroSubheadline}
                  onChange={(e) =>
                    setDraft({ ...draft, heroSubheadline: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#141418] border border-[#27272E] text-[#F4F4F5] focus:outline-none focus:border-[#F2B705] resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                  About Biography (Paragraph 1)
                </label>
                <textarea
                  rows={3}
                  value={draft.aboutBio[0] ?? ''}
                  onChange={(e) => {
                    const updated = [...draft.aboutBio];
                    updated[0] = e.target.value;
                    setDraft({ ...draft, aboutBio: updated });
                  }}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#141418] border border-[#27272E] text-[#F4F4F5] focus:outline-none focus:border-[#F2B705] resize-none"
                />
              </div>

              <div className="pt-2 border-t border-[#222228]">
                <p className="text-xs font-medium text-[#E4E4E7] mb-3">
                  Direct Channel Destinations
                </p>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Email mailto link"
                    value={draft.socials.email}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        socials: { ...draft.socials, email: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs rounded-lg bg-[#141418] border border-[#27272E] text-[#F4F4F5] focus:outline-none focus:border-[#F2B705]"
                  />
                  <input
                    type="url"
                    placeholder="LinkedIn URL"
                    value={draft.socials.linkedin}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        socials: { ...draft.socials, linkedin: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs rounded-lg bg-[#141418] border border-[#27272E] text-[#F4F4F5] focus:outline-none focus:border-[#F2B705]"
                  />
                  <input
                    type="url"
                    placeholder="GitHub URL"
                    value={draft.socials.github}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        socials: { ...draft.socials, github: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs rounded-lg bg-[#141418] border border-[#27272E] text-[#F4F4F5] focus:outline-none focus:border-[#F2B705]"
                  />
                  <input
                    type="url"
                    placeholder="WhatsApp URL"
                    value={draft.socials.whatsapp}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        socials: { ...draft.socials, whatsapp: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs rounded-lg bg-[#141418] border border-[#27272E] text-[#F4F4F5] focus:outline-none focus:border-[#F2B705]"
                  />
                  <input
                    type="url"
                    placeholder="Instagram URL"
                    value={draft.socials.instagram}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        socials: { ...draft.socials, instagram: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs rounded-lg bg-[#141418] border border-[#27272E] text-[#F4F4F5] focus:outline-none focus:border-[#F2B705]"
                  />
                </div>
              </div>
            </form>

            {/* Footer Actions */}
            <div className="px-6 py-4 border-t border-[#222228] bg-[#0D0D10] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    setSavedNotice(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#A1A1AA] hover:text-[#F4F4F5] border border-[#27272E] rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#A1A1AA] hover:text-[#F4F4F5] border border-[#27272E] rounded-lg transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export JSON</span>
                </button>
              </div>

              <button
                type="submit"
                form="details-editor-form"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#F2B705] text-[#050505] rounded-lg hover:bg-[#FFD038] transition-colors cursor-pointer"
              >
                {savedNotice ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
