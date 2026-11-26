import { useRef } from 'react';
import { Code2, Download, ImageIcon } from 'lucide-react';
import type { BannerMode, BannerTheme, ScienceApp } from '../types';
import { renderAndDownloadBannerPng } from '../utils/generators';

interface BannerStudioProps {
  selectedApp: ScienceApp;
  apps: ScienceApp[];
  hook: string;
  rawUrl: string;
  trackedUrl: string;
  bannerMode: BannerMode;
  onBannerModeChange: (mode: BannerMode) => void;
  bannerTheme: BannerTheme;
  onBannerThemeChange: (theme: BannerTheme) => void;
  embedHtml: string;
  onCopyHtml: () => void;
  onBannerDownloaded: (filename: string) => void;
}

export function BannerStudio({
  selectedApp,
  apps,
  hook,
  rawUrl,
  trackedUrl,
  bannerMode,
  onBannerModeChange,
  bannerTheme,
  onBannerThemeChange,
  embedHtml,
  onCopyHtml,
  onBannerDownloaded,
}: BannerStudioProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDark = bannerTheme === 'dark';
  const effectiveHook = hook.trim() || selectedApp.hook;

  const handleDownloadPng = () => {
    if (!canvasRef.current) return;
    renderAndDownloadBannerPng(
      canvasRef.current,
      selectedApp,
      hook,
      rawUrl,
      bannerTheme,
      bannerMode,
      apps,
    );
    onBannerDownloaded(`${selectedApp.id}-banner-${bannerMode}-${bannerTheme}.png`);
  };

  return (
    <section id="embed" className="bg-[#0A0D14] border-y border-slate-800/80 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-teal-400 text-xs font-medium tracking-wide">Cross-Site Syndication</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1.5 text-balance">
            Embeddable Banner Ads &amp; Showcase Cards
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 leading-relaxed">
            Place your app on a science portal, university lab page, or partner blog. Copy the self-contained HTML snippet below or export a 1200×628 PNG graphic.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Live Visual Preview + PNG Exporter */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-slate-400">Live Partner Widget Preview</span>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center p-0.5 rounded-lg bg-[#07090E] border border-slate-800">
                  <button
                    type="button"
                    onClick={() => onBannerModeChange('single')}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      bannerMode === 'single'
                        ? 'bg-teal-500/20 text-teal-300'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Single App Card
                  </button>
                  <button
                    type="button"
                    onClick={() => onBannerModeChange('suite')}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      bannerMode === 'suite'
                        ? 'bg-teal-500/20 text-teal-300'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Full App Suite Bar
                  </button>
                </div>

                <div className="inline-flex items-center p-0.5 rounded-lg bg-[#07090E] border border-slate-800">
                  <button
                    type="button"
                    onClick={() => onBannerThemeChange('dark')}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      bannerTheme === 'dark'
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Dark UI
                  </button>
                  <button
                    type="button"
                    onClick={() => onBannerThemeChange('light')}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      bannerTheme === 'light'
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Light Journal UI
                  </button>
                </div>
              </div>
            </div>

            {/* Preview Canvas Container */}
            <div className="p-6 sm:p-8 rounded-xl bg-[#07090E] border border-dashed border-slate-700 flex items-center justify-center min-h-[220px]">
              {bannerMode === 'single' ? (
                <div
                  className={`w-full max-w-[640px] rounded-xl border p-5 flex flex-wrap items-center justify-between gap-4 shadow-lg ${
                    isDark
                      ? 'bg-[#0f172a] border-[#1e293b]'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex-1 min-w-[240px]">
                    <div
                      className={`text-[11px] font-semibold tracking-wide mb-1.5 ${
                        isDark ? 'text-teal-400' : 'text-teal-700'
                      }`}
                    >
                      Featured Science Tool · {selectedApp.field}
                    </div>
                    <div
                      className={`text-[17px] font-bold mb-1 ${
                        isDark ? 'text-slate-50' : 'text-slate-900'
                      }`}
                    >
                      {selectedApp.name}
                    </div>
                    <div
                      className={`text-[13px] leading-snug ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {effectiveHook}
                    </div>
                  </div>

                  <a
                    href={trackedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-teal-500 hover:bg-teal-400 text-[#042f2e] font-semibold text-[13px] px-4 py-2.5 rounded-lg whitespace-nowrap shrink-0 transition-colors"
                  >
                    Launch App →
                  </a>
                </div>
              ) : (
                <div
                  className={`w-full max-w-[680px] rounded-xl border p-4 shadow-lg ${
                    isDark
                      ? 'bg-[#0f172a] border-[#1e293b]'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[11px] font-bold tracking-wide ${
                        isDark ? 'text-teal-400' : 'text-teal-700'
                      }`}
                    >
                      Explore Our Scientific Web Apps
                    </span>
                    <span
                      className={`text-[11px] ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      Zero-Install Browser Tools
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {apps.slice(0, 4).map((item) => {
                      const itemUrl = item.id === selectedApp.id ? trackedUrl : item.url;
                      return (
                        <a
                          key={item.id}
                          href={itemUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`rounded-lg border p-3 block transition-colors ${
                            isDark
                              ? 'bg-[#1e293b] border-slate-700/70 hover:border-teal-500/50'
                              : 'bg-slate-50 border-slate-200 hover:border-teal-500/60'
                          }`}
                        >
                          <div
                            className={`text-[10px] font-semibold truncate mb-1 ${
                              isDark ? 'text-teal-400' : 'text-teal-700'
                            }`}
                          >
                            {item.field.split('&')[0].trim()}
                          </div>
                          <div
                            className={`text-[13px] font-bold truncate mb-1 ${
                              isDark ? 'text-slate-50' : 'text-slate-900'
                            }`}
                          >
                            {item.name}
                          </div>
                          <div
                            className={`text-[11px] leading-snug line-clamp-2 ${
                              isDark ? 'text-slate-400' : 'text-slate-600'
                            }`}
                          >
                            {item.hook}
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Downloadable Graphic Banner Card */}
            <div className="p-4 rounded-xl bg-[#0D111A] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-white flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>Need an Image Banner (PNG) instead of HTML?</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Generates a crisp 1200×628 OpenGraph / Newsletter Ad Graphic ready to upload.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadPng}
                className="px-4 py-2.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-xs whitespace-nowrap shrink-0 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download 1200×628 PNG</span>
              </button>
            </div>
            <canvas ref={canvasRef} width={1200} height={628} className="hidden" />
          </div>

          {/* Embed Code Box */}
          <div className="lg:col-span-5 p-6 rounded-xl bg-[#0D111A] border border-slate-800 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-white">Self-Contained HTML Embed Snippet</h3>
              <span className="text-xs font-mono text-emerald-400 whitespace-nowrap shrink-0">Zero dependencies</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Send this snippet to science website owners or paste it into your own articles and newsletters.
            </p>

            <textarea
              aria-label="HTML embed snippet"
              rows={9}
              readOnly
              value={embedHtml}
              className="w-full p-3.5 rounded-lg bg-[#07090E] border border-slate-800 text-teal-300 font-mono text-xs leading-relaxed focus:outline-none focus:border-teal-400"
            />

            <button
              type="button"
              onClick={onCopyHtml}
              className="w-full py-2.5 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm border border-slate-700 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Code2 className="w-4 h-4 text-teal-400" />
              <span>Copy HTML Ad Snippet</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
