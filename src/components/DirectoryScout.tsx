import { ArrowUpRight, Check, Link2, Loader2, Radar, Search } from 'lucide-react';
import type { DiscoveredOutletResult, PitchEvent, ScienceApp, TargetChannel } from '../types';
import { SubmissionSummary } from './SubmissionSummary';

interface DirectoryScoutProps {
  apps: ScienceApp[];
  selectedApp: ScienceApp;
  channels: TargetChannel[];
  completedSubmissions: Set<number>;
  pitchEvents: PitchEvent[];
  onResetActivity: () => void;
  onToggleSubmitted: (index: number) => void;
  onCopyPitchForChannel: (channelName: string, channelIndex: number) => void;
  isScouting: boolean;
  scoutError: string | null;
  scoutResult: DiscoveredOutletResult | null;
  onScoutOutlets: () => void;
}

export function DirectoryScout({
  apps,
  selectedApp,
  channels,
  completedSubmissions,
  pitchEvents,
  onResetActivity,
  onToggleSubmitted,
  onCopyPitchForChannel,
  isScouting,
  scoutError,
  scoutResult,
  onScoutOutlets,
}: DirectoryScoutProps) {
  return (
    <section id="directories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-teal-400 text-xs font-medium tracking-wide">Distribution Channels</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1.5 text-balance">
            Where to Advertise &amp; List Scientific Apps
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            High-impact science websites, research directories, and developer hubs to submit your generated pitches.
          </p>
        </div>

        <div className="text-xs font-mono tabular-nums text-slate-300 whitespace-nowrap shrink-0">
          Submissions Completed:{' '}
          <span className="text-teal-400 font-semibold">{completedSubmissions.size}</span> / {channels.length}
        </div>
      </div>

      <SubmissionSummary
        apps={apps}
        channels={channels}
        completedSubmissions={completedSubmissions}
        pitchEvents={pitchEvents}
        onResetActivity={onResetActivity}
      />

      {/* Live AI Science Outlet & Directory Scout */}
      <div className="mb-10 p-6 rounded-xl bg-[#0D111A] border border-slate-800 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-teal-400">
              <Radar className="w-4 h-4 shrink-0" />
              <span>Live Niche Outlet Scout · Web Search Grounded</span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mt-1">
              Find Active Science Blogs, Newsletters &amp; Portals for {selectedApp.name}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Discovers real websites, submission portals, and communities tailored to {selectedApp.field}.
            </p>
          </div>

          <button
            type="button"
            onClick={onScoutOutlets}
            disabled={isScouting}
            className="px-5 py-2.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            {isScouting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Search className="w-4 h-4" />
            )}
            <span>{isScouting ? 'Searching Outlets...' : 'Scout Outlets for Selected App'}</span>
          </button>
        </div>

        {(isScouting || scoutError || scoutResult) && (
          <div className="pt-4 border-t border-slate-800 space-y-3">
            {isScouting && (
              <p className="text-xs font-mono text-teal-300">
                Scanning active science blogs, software registries, and newsletters for {selectedApp.field}...
              </p>
            )}

            {!isScouting && scoutError && (
              <div className="p-4 rounded-lg bg-rose-950/30 border border-rose-500/40 text-xs sm:text-sm text-rose-300">
                {scoutError}
              </div>
            )}

            {!isScouting && scoutResult && (
              <>
                <div className="p-4 rounded-lg bg-[#07090E] border border-slate-800 text-xs sm:text-sm text-slate-300 whitespace-pre-line leading-relaxed">
                  {scoutResult.text}
                </div>

                {scoutResult.links.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-xs font-mono text-slate-400">Verified Sources:</span>
                    {scoutResult.links.map((link) => (
                      <a
                        key={link.uri}
                        href={link.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#07090E] border border-slate-700 hover:border-teal-400 text-xs text-teal-300 transition-colors"
                      >
                        <Link2 className="w-3 h-3 shrink-0" />
                        <span className="truncate max-w-[220px]">{link.title}</span>
                      </a>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {/* Curated Channels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {channels.map((site, index) => {
          const isDone = completedSubmissions.has(index);
          return (
            <article
              key={site.name}
              className={`p-6 rounded-xl bg-[#0D111A] border flex flex-col justify-between transition-colors ${
                isDone ? 'border-teal-500/50' : 'border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="text-xs font-medium text-teal-400">{site.type}</span>
                  <button
                    type="button"
                    onClick={() => onToggleSubmitted(index)}
                    className={`text-xs font-medium px-2.5 py-1 rounded-md border transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer ${
                      isDone
                        ? 'bg-teal-500 text-slate-950 border-teal-500 font-semibold'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                    }`}
                  >
                    {isDone && <Check className="w-3 h-3 shrink-0" />}
                    <span>{isDone ? 'Pitched' : 'Mark Pitched'}</span>
                  </button>
                </div>

                <h3 className="text-lg font-bold text-white">{site.name}</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Audience: <span className="text-slate-300">{site.audience}</span>
                </p>

                <p className="mt-4 pt-3 border-t border-slate-800/80 text-xs text-slate-300 leading-relaxed">
                  <span className="text-teal-400 font-semibold">Strategy:</span> {site.tip}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-teal-400 hover:text-teal-300 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  <span>Visit Platform</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => onCopyPitchForChannel(site.name, index)}
                  className="text-xs text-slate-400 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Copy Pitch
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
