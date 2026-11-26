import { useMemo } from 'react';
import { BarChart3, RotateCcw } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { PitchEvent, ScienceApp, TargetChannel } from '../types';

interface SubmissionSummaryProps {
  apps: ScienceApp[];
  channels: TargetChannel[];
  completedSubmissions: Set<number>;
  pitchEvents: PitchEvent[];
  onResetActivity: () => void;
}

interface ChannelChartRow {
  channel: string;
  fullName: string;
  type: string;
  pitched: number;
  remaining: number;
  actions: number;
}

interface CategoryChartRow {
  category: string;
  fullCategory: string;
  pitches: number;
  submissions: number;
  copies: number;
  appsCount: number;
}

function truncateLabel(value: string, max = 20): string {
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

function ChannelTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: ChannelChartRow }>;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0].payload;
  return (
    <div className="rounded-lg bg-[#07090E] border border-slate-700 px-3 py-2.5 text-xs shadow-xl">
      <div className="font-semibold text-white">{row.fullName}</div>
      <div className="text-slate-400 mb-1.5">{row.type}</div>
      <div className="font-mono tabular-nums space-y-0.5">
        <div className="text-teal-400">Status: {row.pitched === 1 ? 'Pitched' : 'Pending'}</div>
        <div className="text-slate-300">Logged actions: {row.actions}</div>
      </div>
    </div>
  );
}

function CategoryTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: CategoryChartRow }>;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0].payload;
  return (
    <div className="rounded-lg bg-[#07090E] border border-slate-700 px-3 py-2.5 text-xs shadow-xl">
      <div className="font-semibold text-white mb-1">{row.fullCategory}</div>
      <div className="font-mono tabular-nums space-y-0.5">
        <div className="text-teal-400">Total pitches: {row.pitches}</div>
        <div className="text-slate-300">
          Marked pitched: {row.submissions} · Copied: {row.copies}
        </div>
        <div className="text-slate-400">Apps in portfolio: {row.appsCount}</div>
      </div>
    </div>
  );
}

const CATEGORY_COLORS = ['#14b8a6', '#38bdf8', '#a78bfa', '#f59e0b', '#34d399'];

export function SubmissionSummary({
  apps,
  channels,
  completedSubmissions,
  pitchEvents,
  onResetActivity,
}: SubmissionSummaryProps) {
  const channelData = useMemo<ChannelChartRow[]>(() => {
    return channels.map((ch, idx) => {
      const isDone = completedSubmissions.has(idx);
      const actions = pitchEvents.filter((ev) => ev.channelIndex === idx).length;
      return {
        channel: truncateLabel(ch.name.split('(')[0].trim(), 20),
        fullName: ch.name,
        type: ch.type,
        pitched: isDone ? 1 : 0,
        remaining: isDone ? 0 : 1,
        actions,
      };
    });
  }, [channels, completedSubmissions, pitchEvents]);

  const categoryData = useMemo<CategoryChartRow[]>(() => {
    const map = new Map<string, CategoryChartRow>();

    for (const app of apps) {
      const existing = map.get(app.field);
      if (existing) {
        existing.appsCount += 1;
      } else {
        map.set(app.field, {
          category: truncateLabel(app.field, 22),
          fullCategory: app.field,
          pitches: 0,
          submissions: 0,
          copies: 0,
          appsCount: 1,
        });
      }
    }

    for (const ev of pitchEvents) {
      const existing = map.get(ev.field);
      if (existing) {
        existing.pitches += 1;
        if (ev.action === 'submitted') existing.submissions += 1;
        if (ev.action === 'copied') existing.copies += 1;
      } else {
        map.set(ev.field, {
          category: truncateLabel(ev.field, 22),
          fullCategory: ev.field,
          pitches: 1,
          submissions: ev.action === 'submitted' ? 1 : 0,
          copies: ev.action === 'copied' ? 1 : 0,
          appsCount: 0,
        });
      }
    }

    return Array.from(map.values()).sort(
      (a, b) => b.pitches - a.pitches || b.appsCount - a.appsCount,
    );
  }, [apps, pitchEvents]);

  const completedCount = completedSubmissions.size;
  const totalChannels = channels.length;
  const completionPct = totalChannels > 0 ? Math.round((completedCount / totalChannels) * 100) : 0;
  const totalPitches = pitchEvents.length;
  const topCategory = categoryData.find((c) => c.pitches > 0) ?? null;

  return (
    <div className="mb-10 rounded-xl bg-[#0D111A] border border-slate-800 p-6 space-y-6">
      {/* Summary Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-medium text-teal-400">
            <BarChart3 className="w-4 h-4 shrink-0" />
            <span>Outreach Telemetry &amp; Category Mix</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white mt-1">
            Submission Progress &amp; Most Pitched Software Categories
          </h3>
        </div>

        {totalPitches > 0 && (
          <button
            type="button"
            onClick={onResetActivity}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#07090E] hover:bg-slate-800 border border-slate-800 text-xs text-slate-400 hover:text-white transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Activity Log</span>
          </button>
        )}
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border border-slate-800 rounded-lg divide-y lg:divide-y-0 lg:divide-x divide-slate-800 bg-[#07090E]">
        <div className="p-4">
          <div className="text-xs text-slate-400">Channels Pitched</div>
          <div className="mt-1 text-xl font-bold font-mono tabular-nums text-white">
            {completedCount} <span className="text-xs font-normal text-slate-500">/ {totalChannels}</span>
          </div>
        </div>

        <div className="p-4">
          <div className="text-xs text-slate-400">Channel Completion</div>
          <div className="mt-1 text-xl font-bold font-mono tabular-nums text-teal-400">
            {completionPct}%
          </div>
        </div>

        <div className="p-4">
          <div className="text-xs text-slate-400">Total Pitch Events</div>
          <div className="mt-1 text-xl font-bold font-mono tabular-nums text-white">
            {totalPitches}
          </div>
        </div>

        <div className="p-4">
          <div className="text-xs text-slate-400">Top Pitched Category</div>
          <div className="mt-1 text-sm font-semibold text-white truncate">
            {topCategory ? (
              <>
                <span>{topCategory.fullCategory}</span>{' '}
                <span className="font-mono tabular-nums text-xs text-teal-400">({topCategory.pitches})</span>
              </>
            ) : (
              <span className="text-slate-500 font-normal">No pitches logged yet</span>
            )}
          </div>
        </div>
      </div>

      {/* Recharts 2-Column Visualization Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Target Channel Submission Progress */}
        <div className="p-4 rounded-lg bg-[#07090E] border border-slate-800 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h4 className="text-xs font-semibold text-slate-200">Submission Progress by Target Channel</h4>
            <span className="text-[11px] font-mono tabular-nums text-slate-400">
              {completedCount} completed · {totalChannels - completedCount} pending
            </span>
          </div>

          <div className="w-full h-[250px] min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={channelData}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
                barSize={16}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 1]}
                  ticks={[0, 1]}
                  tickFormatter={(v) => (v === 1 ? 'Done' : '0')}
                  stroke="#64748b"
                  tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                />
                <YAxis
                  type="category"
                  dataKey="channel"
                  width={132}
                  stroke="#64748b"
                  tick={{ fill: '#cbd5e1', fontSize: 11 }}
                />
                <Tooltip content={<ChannelTooltip />} cursor={{ fill: 'rgba(148, 163, 184, 0.06)' }} />
                <Legend
                  wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }}
                  formatter={(value) => <span className="text-slate-300">{value}</span>}
                />
                <Bar dataKey="pitched" name="Pitched" stackId="status" fill="#14b8a6" radius={[0, 0, 0, 0]} />
                <Bar dataKey="remaining" name="Remaining" stackId="status" fill="#1e293b" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Most Frequently Pitched Scientific Software Categories */}
        <div className="p-4 rounded-lg bg-[#07090E] border border-slate-800 min-w-0 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h4 className="text-xs font-semibold text-slate-200">
              Scientific Software Categories Pitched Most Frequently
            </h4>
            <span className="text-[11px] font-mono tabular-nums text-slate-400">
              {categoryData.length} categories
            </span>
          </div>

          {totalPitches === 0 ? (
            <div className="flex-1 min-h-[250px] flex flex-col items-center justify-center text-center px-6">
              <p className="text-sm font-medium text-slate-300">No category pitch activity recorded yet</p>
              <p className="text-xs text-slate-400 mt-1.5 max-w-sm leading-relaxed">
                Select an app above and click <span className="text-teal-400 font-medium">Mark Pitched</span> or{' '}
                <span className="text-teal-400 font-medium">Copy Pitch</span> on any target channel below to visualize which scientific fields are pitched most often.
              </p>
            </div>
          ) : (
            <div className="w-full h-[250px] min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryData}
                  layout="vertical"
                  margin={{ top: 4, right: 20, left: 8, bottom: 4 }}
                  barSize={18}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                  <XAxis
                    type="number"
                    allowDecimals={false}
                    stroke="#64748b"
                    tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  />
                  <YAxis
                    type="category"
                    dataKey="category"
                    width={145}
                    stroke="#64748b"
                    tick={{ fill: '#cbd5e1', fontSize: 11 }}
                  />
                  <Tooltip content={<CategoryTooltip />} cursor={{ fill: 'rgba(148, 163, 184, 0.06)' }} />
                  <Bar dataKey="pitches" name="Pitch Actions" radius={[0, 4, 4, 0]}>
                    {categoryData.map((entry, idx) => (
                      <Cell
                        key={entry.fullCategory}
                        fill={CATEGORY_COLORS[idx % CATEGORY_COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
