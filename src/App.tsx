import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEFAULT_APPS, TARGET_CHANNELS } from './data/defaults';
import { Navbar } from './components/Navbar';
import { PitchStudio } from './components/PitchStudio';
import { BannerStudio } from './components/BannerStudio';
import { AcademicAssets } from './components/AcademicAssets';
import { DirectoryScout } from './components/DirectoryScout';
import { AddAppModal } from './components/AddAppModal';
import { ToastContainer } from './components/ToastContainer';
import type {
  AiTone,
  AuthorProfile,
  BannerMode,
  BannerTheme,
  DiscoveredOutletResult,
  PitchEvent,
  PromoTab,
  ScienceApp,
  ToastMessage,
} from './types';
import {
  buildPressKitMarkdown,
  buildTrackedUrl,
  exportPressKitZip,
  generateBannerHtmlSnippet,
  generateBibtex,
  generateCitationCff,
  generateMarkdownBadge,
  generatePromoCopy,
  generateSchemaJsonLd,
  generateSchemaJsonLdObject,
} from './utils/generators';

const STORAGE_APPS_KEY = 'scilaunch_apps';
const STORAGE_SUBMISSIONS_KEY = 'scilaunch_submissions';
const STORAGE_PITCH_EVENTS_KEY = 'scilaunch_pitch_events';
const STORAGE_PROFILE_KEY = 'scilaunch_author_profile';

const DEFAULT_PROFILE: AuthorProfile = {
  authorName: '',
  contactInfo: '',
  version: '1.0.0',
  license: 'MIT',
  doi: '',
};

function loadInitialApps(): ScienceApp[] {
  try {
    const saved = localStorage.getItem(STORAGE_APPS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_APPS;
}

function loadInitialSubmissions(): Set<number> {
  try {
    const saved = localStorage.getItem(STORAGE_SUBMISSIONS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return new Set(parsed.filter((n): n is number => typeof n === 'number'));
      }
    }
  } catch {
    // Ignore storage errors
  }
  return new Set();
}

function loadInitialPitchEvents(): PitchEvent[] {
  try {
    const saved = localStorage.getItem(STORAGE_PITCH_EVENTS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage errors
  }
  return [];
}

function loadInitialProfile(): AuthorProfile {
  try {
    const saved = localStorage.getItem(STORAGE_PROFILE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object') {
        return { ...DEFAULT_PROFILE, ...parsed };
      }
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_PROFILE;
}

export default function App() {
  const [apps, setApps] = useState<ScienceApp[]>(loadInitialApps);
  const [selectedAppId, setSelectedAppId] = useState<string>(() => loadInitialApps()[0].id);

  const selectedApp = useMemo(
    () => apps.find((a) => a.id === selectedAppId) ?? apps[0],
    [apps, selectedAppId],
  );

  const [targetSite, setTargetSite] = useState('Nature Computational Science / ScienceDaily');
  const [hook, setHook] = useState(selectedApp.hook);
  const [url, setUrl] = useState(selectedApp.url);
  const [useUtm, setUseUtm] = useState(true);
  const [utmSource, setUtmSource] = useState('sciencedaily');
  const [utmMedium, setUtmMedium] = useState('partner_banner');
  const [profile, setProfile] = useState<AuthorProfile>(loadInitialProfile);

  const [activeTab, setActiveTab] = useState<PromoTab>('editorial');
  const [aiTone, setAiTone] = useState<AiTone>('journalist');
  const [aiOverridePitch, setAiOverridePitch] = useState<string | null>(null);
  const [isRefining, setIsRefining] = useState(false);

  const [bannerMode, setBannerMode] = useState<BannerMode>('single');
  const [bannerTheme, setBannerTheme] = useState<BannerTheme>('dark');
  const [isExportingZip, setIsExportingZip] = useState(false);

  const [completedSubmissions, setCompletedSubmissions] = useState<Set<number>>(loadInitialSubmissions);
  const [pitchEvents, setPitchEvents] = useState<PitchEvent[]>(loadInitialPitchEvents);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<ScienceApp | null>(null);

  const [isScouting, setIsScouting] = useState(false);
  const [scoutError, setScoutError] = useState<string | null>(null);
  const [scoutResult, setScoutResult] = useState<DiscoveredOutletResult | null>(null);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((text: string, variant: 'success' | 'error' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, text, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_APPS_KEY, JSON.stringify(apps));
    } catch {
      // Ignore storage errors
    }
  }, [apps]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SUBMISSIONS_KEY, JSON.stringify([...completedSubmissions]));
    } catch {
      // Ignore storage errors
    }
  }, [completedSubmissions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PITCH_EVENTS_KEY, JSON.stringify(pitchEvents));
    } catch {
      // Ignore storage errors
    }
  }, [pitchEvents]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  }, [profile]);

  const handleSelectApp = (id: string) => {
    const next = apps.find((a) => a.id === id);
    if (!next) return;
    setSelectedAppId(id);
    setHook(next.hook);
    setUrl(next.url);
    setAiOverridePitch(null);
    setScoutResult(null);
    setScoutError(null);
  };

  const handleDeleteApp = (id: string) => {
    if (apps.length <= 1) return;
    const remaining = apps.filter((a) => a.id !== id);
    setApps(remaining);
    if (selectedAppId === id) {
      const next = remaining[0];
      setSelectedAppId(next.id);
      setHook(next.hook);
      setUrl(next.url);
      setAiOverridePitch(null);
    }
    showToast('Removed app from portfolio list.');
  };

  const handleSaveApp = (savedApp: ScienceApp, isEdit: boolean) => {
    if (isEdit) {
      setApps((prev) => prev.map((a) => (a.id === savedApp.id ? savedApp : a)));
      if (selectedAppId === savedApp.id) {
        setHook(savedApp.hook);
        setUrl(savedApp.url);
        setAiOverridePitch(null);
      }
      showToast(`Updated ${savedApp.name} details.`);
      return;
    }

    setApps((prev) => [savedApp, ...prev]);
    setSelectedAppId(savedApp.id);
    setHook(savedApp.hook);
    setUrl(savedApp.url);
    setAiOverridePitch(null);
    showToast(`Generated promo kit & embeddable banner for ${savedApp.name}!`);
  };

  const trackedUrl = useMemo(
    () => buildTrackedUrl(url, useUtm, utmSource, utmMedium, selectedApp.id),
    [url, useUtm, utmSource, utmMedium, selectedApp.id],
  );

  const computedPitch = useMemo(
    () => generatePromoCopy(selectedApp, activeTab, targetSite, hook, trackedUrl, profile),
    [selectedApp, activeTab, targetSite, hook, trackedUrl, profile],
  );

  const pitchText = aiOverridePitch ?? computedPitch;

  const embedHtml = useMemo(
    () => generateBannerHtmlSnippet(selectedApp, apps, hook, trackedUrl, bannerMode, bannerTheme),
    [selectedApp, apps, hook, trackedUrl, bannerMode, bannerTheme],
  );

  const bibtex = useMemo(
    () => generateBibtex(selectedApp, hook, url, profile),
    [selectedApp, hook, url, profile],
  );

  const citationCff = useMemo(
    () => generateCitationCff(selectedApp, hook, url, profile),
    [selectedApp, hook, url, profile],
  );

  const markdownBadge = useMemo(
    () => generateMarkdownBadge(selectedApp, url),
    [selectedApp, url],
  );

  const schemaJsonObject = useMemo(
    () => generateSchemaJsonLdObject(selectedApp, hook, url, profile),
    [selectedApp, hook, url, profile],
  );

  const schemaJsonLd = useMemo(
    () => generateSchemaJsonLd(selectedApp, hook, url, profile),
    [selectedApp, hook, url, profile],
  );

  const copyToClipboard = useCallback(
    async (text: string, successMsg: string) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
        showToast(successMsg);
      } catch {
        showToast('Unable to access clipboard.', 'error');
      }
    },
    [showToast],
  );

  const handleRefineWithAi = async () => {
    setIsRefining(true);
    try {
      const response = await fetch('/api/refine-pitch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appName: selectedApp.name,
          appField: selectedApp.field,
          targetSite,
          formatTab: activeTab,
          tone: aiTone,
          currentDraft: pitchText,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Could not tailor pitch.');
      }
      if (data.text) {
        setAiOverridePitch(data.text);
        showToast(`Pitch tailored for ${targetSite}!`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not reach AI service.';
      showToast(msg, 'error');
    } finally {
      setIsRefining(false);
    }
  };

  const handleScoutOutlets = async () => {
    setIsScouting(true);
    setScoutError(null);
    try {
      const response = await fetch('/api/scout-outlets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appName: selectedApp.name,
          appField: selectedApp.field,
          hook,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Failed to discover outlets.');
      }
      setScoutResult({
        text: data.text || 'No outlets returned.',
        links: Array.isArray(data.links) ? data.links : [],
      });
      showToast(`Found target outlets for ${selectedApp.field}!`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to reach search service right now.';
      setScoutError(msg);
      showToast(msg, 'error');
    } finally {
      setIsScouting(false);
    }
  };

  const handleExportPressKit = () => {
    const mdContent = buildPressKitMarkdown(
      selectedApp,
      pitchText,
      embedHtml,
      bibtex,
      schemaJsonLd,
      citationCff,
      markdownBadge,
    );
    const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8;' });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = `${selectedApp.id}-press-kit.md`;
    link.click();
    URL.revokeObjectURL(objectUrl);
    showToast(`Exported ${selectedApp.id}-press-kit.md!`);
  };

  const handleExportPressKitZip = async () => {
    setIsExportingZip(true);
    try {
      const filename = await exportPressKitZip({
        app: selectedApp,
        allApps: apps,
        targetSite,
        hook,
        rawUrl: url,
        trackedUrl,
        pitch: pitchText,
        embedHtml,
        bibtex,
        citationCff,
        markdownBadge,
        schema: schemaJsonLd,
        schemaJsonObject,
        bannerMode,
        bannerTheme,
        profile,
      });
      showToast(`Exported ${filename} (press kit, banners, citations & SEO)!`);
    } catch {
      showToast('Failed to generate press kit ZIP bundle.', 'error');
    } finally {
      setIsExportingZip(false);
    }
  };

  const handleToggleSubmitted = (index: number) => {
    const channel = TARGET_CHANNELS[index];
    const wasCompleted = completedSubmissions.has(index);

    setCompletedSubmissions((prev) => {
      const next = new Set(prev);
      if (wasCompleted) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });

    if (wasCompleted) {
      setPitchEvents((prev) =>
        prev.filter((ev) => !(ev.channelIndex === index && ev.action === 'submitted')),
      );
    } else if (channel) {
      setPitchEvents((prev) => [
        ...prev,
        {
          id: `ev-${Date.now()}-${index}`,
          appId: selectedApp.id,
          appName: selectedApp.name,
          field: selectedApp.field,
          channelIndex: index,
          channelName: channel.name,
          channelType: channel.type,
          action: 'submitted',
          timestamp: Date.now(),
        },
      ]);
      showToast(`Marked ${channel.name} as pitched!`);
    }
  };

  const handleCopyPitchForChannel = (channelName: string, channelIndex: number) => {
    const channel = TARGET_CHANNELS[channelIndex];
    copyToClipboard(pitchText, `Current pitch copied for ${channelName}!`);
    if (channel) {
      setPitchEvents((prev) => [
        ...prev,
        {
          id: `ev-${Date.now()}-${channelIndex}`,
          appId: selectedApp.id,
          appName: selectedApp.name,
          field: selectedApp.field,
          channelIndex,
          channelName: channel.name,
          channelType: channel.type,
          action: 'copied',
          timestamp: Date.now(),
        },
      ]);
    }
  };

  const handleResetActivity = () => {
    setCompletedSubmissions(new Set());
    setPitchEvents([]);
    showToast('Submission and category activity log cleared.');
  };

  return (
    <div id="top" className="min-h-screen bg-[#07090E] text-slate-200 flex flex-col">
      <ToastContainer toasts={toasts} />

      <Navbar
        onOpenAddModal={() => {
          setEditingApp(null);
          setIsAddModalOpen(true);
        }}
      />

      <main className="flex-1">
        {/* Header / Value Proposition */}
        <section className="pt-12 pb-14 border-b border-slate-800/80 bg-[#0A0D14]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-teal-400 text-xs font-medium tracking-wide mb-3">
                Scientific Software Syndication Engine
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.15] text-balance">
                Advertise Your Science Apps to{' '}
                <span className="text-teal-400">New Platforms &amp; Labs</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
                Select one of your apps below to generate tailored press releases, editorial pitches for science blogs, social announcements, and ready-to-paste HTML banner ads for partner websites.
              </p>
            </div>
          </div>
        </section>

        <PitchStudio
          apps={apps}
          selectedApp={selectedApp}
          onSelectApp={handleSelectApp}
          onEditApp={(app) => {
            setEditingApp(app);
            setIsAddModalOpen(true);
          }}
          onDeleteApp={handleDeleteApp}
          targetSite={targetSite}
          onTargetSiteChange={(val) => {
            setTargetSite(val);
            setAiOverridePitch(null);
          }}
          hook={hook}
          onHookChange={(val) => {
            setHook(val);
            setAiOverridePitch(null);
          }}
          url={url}
          onUrlChange={(val) => {
            setUrl(val);
            setAiOverridePitch(null);
          }}
          useUtm={useUtm}
          onUseUtmChange={(val) => {
            setUseUtm(val);
            setAiOverridePitch(null);
          }}
          utmSource={utmSource}
          onUtmSourceChange={(val) => {
            setUtmSource(val);
            setAiOverridePitch(null);
          }}
          utmMedium={utmMedium}
          onUtmMediumChange={(val) => {
            setUtmMedium(val);
            setAiOverridePitch(null);
          }}
          profile={profile}
          onProfileChange={(next) => {
            setProfile(next);
            setAiOverridePitch(null);
          }}
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setAiOverridePitch(null);
          }}
          aiTone={aiTone}
          onAiToneChange={setAiTone}
          pitchText={pitchText}
          onPitchTextChange={setAiOverridePitch}
          isRefining={isRefining}
          onRefineWithAi={handleRefineWithAi}
          onExportPressKit={handleExportPressKit}
          onExportPressKitZip={handleExportPressKitZip}
          isExportingZip={isExportingZip}
          onCopyPitch={() => copyToClipboard(pitchText, 'Promotional pitch copied to clipboard!')}
        />

        <BannerStudio
          selectedApp={selectedApp}
          apps={apps}
          hook={hook}
          rawUrl={url}
          trackedUrl={trackedUrl}
          bannerMode={bannerMode}
          onBannerModeChange={setBannerMode}
          bannerTheme={bannerTheme}
          onBannerThemeChange={setBannerTheme}
          embedHtml={embedHtml}
          onCopyHtml={() => copyToClipboard(embedHtml, 'HTML Ad Banner code copied!')}
          onBannerDownloaded={(filename) => showToast(`Downloaded ${filename} (1200×628)!`)}
        />

        <AcademicAssets
          selectedApp={selectedApp}
          bibtex={bibtex}
          citationCff={citationCff}
          markdownBadge={markdownBadge}
          schemaJsonLd={schemaJsonLd}
          onCopyBibtex={() => copyToClipboard(bibtex, 'BibTeX citation copied!')}
          onCopyCitationCff={() => copyToClipboard(citationCff, 'CITATION.cff copied!')}
          onCopyBadge={() => copyToClipboard(markdownBadge, 'Markdown badge copied!')}
          onCopySchema={() => copyToClipboard(schemaJsonLd, 'Schema.org JSON-LD copied!')}
        />

        <DirectoryScout
          apps={apps}
          selectedApp={selectedApp}
          channels={TARGET_CHANNELS}
          completedSubmissions={completedSubmissions}
          pitchEvents={pitchEvents}
          onResetActivity={handleResetActivity}
          onToggleSubmitted={handleToggleSubmitted}
          onCopyPitchForChannel={handleCopyPitchForChannel}
          isScouting={isScouting}
          scoutError={scoutError}
          scoutResult={scoutResult}
          onScoutOutlets={handleScoutOutlets}
        />
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-semibold text-slate-300">SciLaunch Syndication Kit</span>
          <p>Built to help scientific developers get their software discovered by researchers worldwide.</p>
        </div>
      </footer>

      <AddAppModal
        isOpen={isAddModalOpen}
        editingApp={editingApp}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingApp(null);
        }}
        onSaveApp={handleSaveApp}
      />
    </div>
  );
}
