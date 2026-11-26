import { Archive, CheckCircle2, ChevronRight, Copy, FileDown, Loader2, Mail, Pencil, Trash2, Wand2 } from 'lucide-react';
import type { AiTone, AuthorProfile, PromoTab, ScienceApp } from '../types';
import { buildMailtoHref } from '../utils/generators';

interface PitchStudioProps {
  apps: ScienceApp[];
  selectedApp: ScienceApp;
  onSelectApp: (id: string) => void;
  onEditApp: (app: ScienceApp) => void;
  onDeleteApp: (id: string) => void;
  targetSite: string;
  onTargetSiteChange: (val: string) => void;
  hook: string;
  onHookChange: (val: string) => void;
  url: string;
  onUrlChange: (val: string) => void;
  useUtm: boolean;
  onUseUtmChange: (val: boolean) => void;
  utmSource: string;
  onUtmSourceChange: (val: string) => void;
  utmMedium: string;
  onUtmMediumChange: (val: string) => void;
  profile: AuthorProfile;
  onProfileChange: (next: AuthorProfile) => void;
  activeTab: PromoTab;
  onTabChange: (tab: PromoTab) => void;
  aiTone: AiTone;
  onAiToneChange: (tone: AiTone) => void;
  pitchText: string;
  onPitchTextChange: (val: string) => void;
  isRefining: boolean;
  onRefineWithAi: () => void;
  onExportPressKit: () => void;
  onExportPressKitZip: () => void;
  isExportingZip: boolean;
  onCopyPitch: () => void;
}

const TABS: { id: PromoTab; label: string; description: string }[] = [
  { id: 'editorial', label: 'Science Blog Pitch', description: 'Email pitch for science journalists & editors' },
  { id: 'directory', label: 'Directory Listing', description: 'Scientific software catalog & registry abstract' },
  { id: 'sponsored', label: 'Newsletter Ad', description: 'Sponsored newsletter & science portal copy' },
  { id: 'social', label: 'Academic Social', description: 'Academic social & Show HN launch announcement' },
];

export function PitchStudio({
  apps,
  selectedApp,
  onSelectApp,
  onEditApp,
  onDeleteApp,
  targetSite,
  onTargetSiteChange,
  hook,
  onHookChange,
  url,
  onUrlChange,
  useUtm,
  onUseUtmChange,
  utmSource,
  onUtmSourceChange,
  utmMedium,
  onUtmMediumChange,
  profile,
  onProfileChange,
  activeTab,
  onTabChange,
  aiTone,
  onAiToneChange,
  pitchText,
  onPitchTextChange,
  isRefining,
  onRefineWithAi,
  onExportPressKit,
  onExportPressKitZip,
  isExportingZip,
  onCopyPitch,
}: PitchStudioProps) {
  const activeTabMeta = TABS.find((t) => t.id === activeTab) || TABS[0];
  const mailtoHref = buildMailtoHref(pitchText);

  return (
    <section id="studio" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: App Selector & Campaign Parameters */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="p-6 rounded-xl bg-[#0D111A] border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold tracking-tight text-white">01. Select App to Promote</h2>
              <span className="text-xs text-slate-400 font-mono tabular-nums">{apps.length} apps</span>
            </div>

            <div className="space-y-2.5">
              {apps.map((app) => {
                const isSelected = app.id === selectedApp.id;
                return (
                  <div
                    key={app.id}
                    className={`w-full p-3.5 rounded-lg border transition-colors flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-teal-500/10 border-teal-500/60 text-white'
                        : 'bg-[#07090E] border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectApp(app.id)}
                      className="flex-1 text-left cursor-pointer min-w-0"
                    >
                      <div className={`font-semibold text-sm truncate ${isSelected ? 'text-teal-300' : 'text-white'}`}>
                        {app.name}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5 truncate">{app.field}</div>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onEditApp(app)}
                        aria-label={`Edit ${app.name}`}
                        className="p-1.5 rounded-md text-slate-500 hover:text-teal-300 hover:bg-slate-900 transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      {apps.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onDeleteApp(app.id)}
                          aria-label={`Remove ${app.name}`}
                          className="p-1.5 rounded-md text-slate-500 hover:text-rose-400 hover:bg-slate-900 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectApp(app.id)}
                        aria-label={`Select ${app.name}`}
                        className="p-1 cursor-pointer"
                      >
                        {isSelected ? (
                          <CheckCircle2 className="w-4 h-4 text-teal-400" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-slate-600" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Campaign Parameter Customizer */}
          <div className="p-6 rounded-xl bg-[#0D111A] border border-slate-800 space-y-4 flex-1">
            <h2 className="text-sm font-semibold tracking-tight text-white">Customize Campaign Details</h2>

            <div>
              <label htmlFor="input-target-site" className="block text-xs text-slate-400 mb-1.5">
                Target Website / Publication Name
              </label>
              <input
                id="input-target-site"
                type="text"
                value={targetSite}
                onChange={(e) => onTargetSiteChange(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg bg-[#07090E] border border-slate-700 text-white text-sm focus:outline-none focus:border-teal-400"
              />
            </div>

            <div>
              <label htmlFor="input-hook" className="block text-xs text-slate-400 mb-1.5">
                Key Breakthrough / Hook
              </label>
              <input
                id="input-hook"
                type="text"
                value={hook}
                onChange={(e) => onHookChange(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg bg-[#07090E] border border-slate-700 text-white text-sm focus:outline-none focus:border-teal-400"
              />
            </div>

            <div>
              <label htmlFor="input-url" className="block text-xs text-slate-400 mb-1.5">
                Live App Destination URL
              </label>
              <input
                id="input-url"
                type="url"
                value={url}
                onChange={(e) => onUrlChange(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg bg-[#07090E] border border-slate-700 text-white text-sm focus:outline-none focus:border-teal-400"
              />
            </div>

            {/* UTM Campaign Tracking Builder */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="toggle-utm" className="text-xs font-medium text-teal-400 cursor-pointer">
                  UTM Analytics Tracking
                </label>
                <input
                  id="toggle-utm"
                  type="checkbox"
                  checked={useUtm}
                  onChange={(e) => onUseUtmChange(e.target.checked)}
                  className="accent-teal-500 w-4 h-4 rounded cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="utm-source" className="block text-[11px] text-slate-400 mb-1">
                    utm_source (Site)
                  </label>
                  <input
                    id="utm-source"
                    type="text"
                    disabled={!useUtm}
                    value={utmSource}
                    onChange={(e) => onUtmSourceChange(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#07090E] border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none focus:border-teal-400 disabled:opacity-50"
                  />
                </div>
                <div>
                  <label htmlFor="utm-medium" className="block text-[11px] text-slate-400 mb-1">
                    utm_medium (Format)
                  </label>
                  <input
                    id="utm-medium"
                    type="text"
                    disabled={!useUtm}
                    value={utmMedium}
                    onChange={(e) => onUtmMediumChange(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#07090E] border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none focus:border-teal-400 disabled:opacity-50"
                  />
                </div>
              </div>
            </div>

            {/* Author & Release Metadata */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <div className="text-xs font-medium text-slate-300">Author &amp; Release Metadata</div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="author-name" className="block text-[11px] text-slate-400 mb-1">
                    Author / Research Group
                  </label>
                  <input
                    id="author-name"
                    type="text"
                    value={profile.authorName}
                    onChange={(e) => onProfileChange({ ...profile, authorName: e.target.value })}
                    placeholder="e.g., Dr. Elena Vance · BioComp Lab"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#07090E] border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-teal-400"
                  />
                </div>
                <div>
                  <label htmlFor="author-contact" className="block text-[11px] text-slate-400 mb-1">
                    Contact Email / Handle
                  </label>
                  <input
                    id="author-contact"
                    type="text"
                    value={profile.contactInfo}
                    onChange={(e) => onProfileChange({ ...profile, contactInfo: e.target.value })}
                    placeholder="e.g., press@biocomp.org"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#07090E] border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-teal-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label htmlFor="release-version" className="block text-[11px] text-slate-400 mb-1">
                    Version
                  </label>
                  <input
                    id="release-version"
                    type="text"
                    value={profile.version}
                    onChange={(e) => onProfileChange({ ...profile, version: e.target.value })}
                    placeholder="1.0.0"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#07090E] border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none focus:border-teal-400"
                  />
                </div>
                <div>
                  <label htmlFor="release-license" className="block text-[11px] text-slate-400 mb-1">
                    License
                  </label>
                  <input
                    id="release-license"
                    type="text"
                    value={profile.license}
                    onChange={(e) => onProfileChange({ ...profile, license: e.target.value })}
                    placeholder="MIT"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#07090E] border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none focus:border-teal-400"
                  />
                </div>
                <div>
                  <label htmlFor="release-doi" className="block text-[11px] text-slate-400 mb-1">
                    DOI (optional)
                  </label>
                  <input
                    id="release-doi"
                    type="text"
                    value={profile.doi}
                    onChange={(e) => onProfileChange({ ...profile, doi: e.target.value })}
                    placeholder="10.5281/zenodo..."
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#07090E] border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none focus:border-teal-400"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Generated Outreach & Ad Copy */}
        <div className="lg:col-span-8">
          <div className="p-6 sm:p-8 rounded-xl bg-[#0D111A] border border-slate-800 h-full flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-800">
                <div>
                  <h2 className="text-sm font-semibold tracking-tight text-white">
                    02. Copy Tailored Promotion Assets
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Ready to paste into email pitches, directory forms, and sponsored newsletters.
                  </p>
                </div>
                <span className="text-xs font-mono tabular-nums text-slate-400 whitespace-nowrap shrink-0">
                  {pitchText.length} chars
                </span>
              </div>

              {/* Channel Format Tabs */}
              <div
                role="tablist"
                aria-label="Promotional copy formats"
                className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 my-5 p-1 rounded-lg bg-[#07090E] border border-slate-800"
              >
                {TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onTabChange(tab.id)}
                      className={`py-2 px-3 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-teal-500 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-slate-400">{activeTabMeta.description}</span>

                  <div className="flex items-center gap-2">
                    <select
                      aria-label="AI tailoring tone"
                      value={aiTone}
                      onChange={(e) => onAiToneChange(e.target.value as AiTone)}
                      className="px-2.5 py-1.5 rounded-lg bg-[#07090E] border border-slate-700 text-slate-200 text-xs focus:outline-none focus:border-teal-400 cursor-pointer"
                    >
                      <option value="journalist">Tone: Science Journalist Scoop</option>
                      <option value="academic">Tone: Peer-Reviewed &amp; Rigorous</option>
                      <option value="punchy">Tone: Short &amp; High-Converting</option>
                      <option value="grant">Tone: Institutional / Grant Impact</option>
                    </select>

                    <button
                      type="button"
                      onClick={onRefineWithAi}
                      disabled={isRefining}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-teal-300 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                    >
                      {isRefining ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Wand2 className="w-3.5 h-3.5" />
                      )}
                      <span>{isRefining ? 'Tailoring...' : 'AI Tailor'}</span>
                    </button>
                  </div>
                </div>

                <textarea
                  aria-label="Generated promotional pitch"
                  rows={14}
                  value={pitchText}
                  onChange={(e) => onPitchTextChange(e.target.value)}
                  className="w-full p-4 rounded-lg bg-[#07090E] border border-slate-800 text-slate-200 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none focus:border-teal-400"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-800">
              <p className="text-xs text-slate-400">Edit any text directly inside the editor before exporting or copying.</p>
              <div className="flex flex-wrap items-center gap-2 justify-end">
                <button
                  type="button"
                  onClick={onExportPressKit}
                  className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium text-xs transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5 text-teal-400" />
                  <span>Export .MD Kit</span>
                </button>

                <button
                  type="button"
                  onClick={onExportPressKitZip}
                  disabled={isExportingZip}
                  className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium text-xs transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  {isExportingZip ? (
                    <Loader2 className="w-3.5 h-3.5 text-teal-400 animate-spin" />
                  ) : (
                    <Archive className="w-3.5 h-3.5 text-teal-400" />
                  )}
                  <span>{isExportingZip ? 'Packaging...' : 'Export .ZIP Bundle'}</span>
                </button>

                <a
                  href={mailtoHref}
                  className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium text-xs transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Mail className="w-3.5 h-3.5 text-teal-400" />
                  <span>Send Email</span>
                </a>

                <button
                  type="button"
                  onClick={onCopyPitch}
                  className="px-4 py-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Pitch</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
