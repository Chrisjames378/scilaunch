import JSZip from 'jszip';
import type { AuthorProfile, BannerMode, BannerTheme, PromoTab, ScienceApp } from '../types';

export function buildTrackedUrl(
  rawUrl: string,
  useUtm: boolean,
  utmSource: string,
  utmMedium: string,
  appId: string,
): string {
  const base = rawUrl.trim();
  if (!base) return '';
  if (!useUtm) return base;
  const source = encodeURIComponent(utmSource.trim() || 'science_site');
  const medium = encodeURIComponent(utmMedium.trim() || 'referral');
  const campaign = encodeURIComponent(appId);
  const separator = base.includes('?') ? '&' : '?';
  return `${base}${separator}utm_source=${source}&utm_medium=${medium}&utm_campaign=${campaign}`;
}

export function generatePromoCopy(
  app: ScienceApp,
  tab: PromoTab,
  targetSite: string,
  hook: string,
  trackedUrl: string,
  profile?: AuthorProfile,
): string {
  const outlet = targetSite.trim() || 'Science Publication';
  const effectiveHook = hook.trim() || app.hook;
  const authorLabel = profile?.authorName.trim() || '[Your Name / Lab]';
  const contactLabel = profile?.contactInfo.trim() || '[Your Contact Info]';

  if (tab === 'editorial') {
    return `Subject: New Research Tool: ${app.name} — ${effectiveHook.slice(0, 65)}...

Hi ${outlet} Editorial Team,

I’ve been following ${outlet}'s coverage of ${app.field} and wanted to share a new web-based scientific application I recently built for researchers in the field.

Tool Name: ${app.name}
Live Access: ${trackedUrl}

The Breakthrough:
${effectiveHook}

Why It Matters for Your Readers:
${app.summary}

Unlike legacy desktop software that requires complex installation or server data uploads, ${app.name} runs directly in the browser with reproducible export capabilities.

I’d love to offer your readers early featured access, provide a walkthrough, or supply high-res figures for a short tool spotlight.

Best regards,
${authorLabel}
${contactLabel}`;
  }

  if (tab === 'directory') {
    return `Application Title:
${app.name} — ${app.field} Platform

Short Tagline (120 chars):
${effectiveHook}

Full Abstract / Description:
${app.summary} Engineered for modern research workflows, ${app.name} enables rapid browser-based analysis without compromising local data privacy or reproducibility.

Primary Category:
${app.field}

Version & License:
v${profile?.version.trim() || '1.0.0'} · ${profile?.license.trim() || 'MIT'}

Access URL:
${trackedUrl}

Key Capabilities:
• Zero-install browser execution
• Reproducible data & figure export
• Built for academic & industrial R&D teams`;
  }

  if (tab === 'sponsored') {
    return `Headline:
Upgrade Your ${app.field} Workflow with ${app.name}

Body Copy (50 Words):
Tired of clunky legacy lab software? ${app.name} delivers ${effectiveHook.toLowerCase()} Built for speed, accuracy, and instant browser access—no heavy installations required. Join researchers accelerating their discovery pipeline today.

Call to Action (CTA):
Try ${app.name} Live → ${trackedUrl}`;
  }

  return `Excited to share ${app.name}, a new tool I built for ${app.field}!

${effectiveHook}

${app.summary}

Try it directly in your browser (no install needed): ${trackedUrl}

Feedback from fellow researchers and developers is hugely appreciated!

#OpenScience #SciTech #ResearchTools #ComputationalScience`;
}

export function generateBibtex(
  app: ScienceApp,
  hook: string,
  rawUrl: string,
  profile?: AuthorProfile,
): string {
  const year = new Date().getFullYear();
  const citeKey = app.name.replace(/[^a-zA-Z0-9]/g, '') + year;
  const effectiveHook = hook.trim() || app.hook;
  const author = profile?.authorName.trim() || '[Your Name / Research Group]';
  const version = profile?.version.trim() || '1.0.0';
  const doiLine = profile?.doi.trim() ? `\n  doi          = {${profile.doi.trim()}},` : '';

  return `@software{${citeKey},
  author       = {${author}},
  title        = {{${app.name}}: ${effectiveHook}},
  year         = {${year}},
  publisher    = {SciLaunch Software Registry},
  version      = {${version}},${doiLine}
  url          = {${rawUrl}}
}`;
}

export function generateCitationCff(
  app: ScienceApp,
  hook: string,
  rawUrl: string,
  profile?: AuthorProfile,
): string {
  const year = new Date().getFullYear();
  const effectiveHook = (hook.trim() || app.hook).replace(/"/g, '\\"');
  const author = (profile?.authorName.trim() || 'Research Software Team').replace(/"/g, '\\"');
  const version = profile?.version.trim() || '1.0.0';
  const license = profile?.license.trim() || 'MIT';
  const doiBlock = profile?.doi.trim() ? `doi: "${profile.doi.trim()}"\n` : '';

  return `cff-version: 1.2.0
message: "If you use this software, please cite it using the metadata below."
type: software
title: "${app.name.replace(/"/g, '\\"')}"
abstract: "${effectiveHook}"
authors:
  - name: "${author}"
version: "${version}"
${doiBlock}license: "${license}"
date-released: "${year}-01-01"
url: "${rawUrl}"`;
}

export function generateMarkdownBadge(app: ScienceApp, rawUrl: string): string {
  const encodedTitle = encodeURIComponent(app.name.replace(/-/g, '--'));
  const badgeUrl = `https://img.shields.io/badge/Powered_by-${encodedTitle}-14b8a6?style=for-the-badge&logo=atom&logoColor=white`;
  return `[![Powered by ${app.name}](${badgeUrl})](${rawUrl})`;
}

export function generateSchemaJsonLdObject(
  app: ScienceApp,
  hook: string,
  rawUrl: string,
  profile?: AuthorProfile,
): Record<string, unknown> {
  const effectiveHook = hook.trim() || app.hook;
  const payload: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    applicationCategory: 'ScientificApplication',
    applicationSubCategory: app.field,
    operatingSystem: 'Web Browser',
    softwareVersion: profile?.version.trim() || '1.0.0',
    description: effectiveHook,
    url: rawUrl,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  if (profile?.authorName.trim()) {
    payload.author = {
      '@type': 'Organization',
      name: profile.authorName.trim(),
    };
  }

  if (profile?.license.trim()) {
    payload.license = profile.license.trim();
  }

  return payload;
}

export function generateSchemaJsonLd(
  app: ScienceApp,
  hook: string,
  rawUrl: string,
  profile?: AuthorProfile,
): string {
  const payload = generateSchemaJsonLdObject(app, hook, rawUrl, profile);
  return `<script type="application/ld+json">\n${JSON.stringify(payload, null, 2)}\n</script>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function generateBannerHtmlSnippet(
  app: ScienceApp,
  allApps: ScienceApp[],
  hook: string,
  trackedUrl: string,
  mode: BannerMode,
  theme: BannerTheme,
): string {
  const isDark = theme === 'dark';
  const bg = isDark ? '#0f172a' : '#ffffff';
  const cardBg = isDark ? '#1e293b' : '#f8fafc';
  const border = isDark ? '#1e293b' : '#e2e8f0';
  const titleColor = isDark ? '#f8fafc' : '#0f172a';
  const textColor = isDark ? '#94a3b8' : '#475569';
  const badgeBg = isDark ? 'rgba(20, 184, 166, 0.15)' : '#f0fdfa';
  const badgeText = isDark ? '#2dd4bf' : '#0d9488';

  const safeName = escapeHtml(app.name);
  const safeField = escapeHtml(app.field);
  const safeHook = escapeHtml(hook.trim() || app.hook);
  const safeUrl = escapeHtml(trackedUrl);

  if (mode === 'single') {
    return `<div style="font-family:system-ui,-apple-system,sans-serif;background:${bg};border:1px solid ${border};border-radius:14px;padding:18px 22px;max-width:640px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
  <div style="flex:1;min-width:240px;">
    <span style="display:inline-block;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;background:${badgeBg};color:${badgeText};padding:3px 8px;border-radius:6px;margin-bottom:6px;">Featured Science Tool · ${safeField}</span>
    <div style="font-size:17px;font-weight:700;color:${titleColor};margin-bottom:4px;">${safeName}</div>
    <div style="font-size:13px;color:${textColor};line-height:1.45;">${safeHook}</div>
  </div>
  <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="background:#14b8a6;color:#042f2e;font-weight:600;font-size:13px;padding:10px 18px;border-radius:10px;text-decoration:none;white-space:nowrap;">Launch App →</a>
</div>`;
  }

  const suiteItems = allApps
    .slice(0, 4)
    .map((item) => {
      const itemUrl = escapeHtml(item.id === app.id ? trackedUrl : item.url);
      const itemField = escapeHtml(item.field.split('&')[0].trim());
      const itemName = escapeHtml(item.name);
      const itemHook = escapeHtml(item.hook.slice(0, 58));
      return `<a href="${itemUrl}" target="_blank" rel="noopener noreferrer" style="flex:1;min-width:135px;background:${cardBg};border:1px solid ${border};border-radius:10px;padding:12px;text-decoration:none;display:block;">
      <div style="font-size:10px;font-weight:600;color:${badgeText};text-transform:uppercase;margin-bottom:4px;">${itemField}</div>
      <div style="font-size:13px;font-weight:700;color:${titleColor};margin-bottom:4px;">${itemName}</div>
      <div style="font-size:11px;color:${textColor};line-height:1.35;">${itemHook}...</div>
    </a>`;
    })
    .join('\n    ');

  return `<div style="font-family:system-ui,-apple-system,sans-serif;background:${bg};border:1px solid ${border};border-radius:16px;padding:18px;max-width:680px;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
    <span style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:${badgeText};">Explore Our Scientific Web Apps</span>
    <span style="font-size:11px;color:${textColor};">Zero-Install Browser Tools</span>
  </div>
  <div style="display:flex;flex-wrap:wrap;gap:10px;">
    ${suiteItems}
  </div>
</div>`;
}

export function buildPressKitMarkdown(
  app: ScienceApp,
  pitch: string,
  embedHtml: string,
  bibtex: string,
  schema: string,
  citationCff?: string,
  markdownBadge?: string,
): string {
  return `# ${app.name} — Scientific Press & Syndication Kit
**Field:** ${app.field}  
**Live URL:** ${app.url}

---

## 1. Promotional Pitch / Ad Copy
\`\`\`text
${pitch}
\`\`\`

## 2. Partner Website Embeddable Banner (HTML)
\`\`\`html
${embedHtml}
\`\`\`

## 3. Academic Citation (BibTeX)
\`\`\`bibtex
${bibtex}
\`\`\`
${
  citationCff
    ? `
## 4. Citation File Format (CITATION.cff)
\`\`\`yaml
${citationCff}
\`\`\`
`
    : ''
}${
    markdownBadge
      ? `
## 5. GitHub / Docs README Badge
\`\`\`markdown
${markdownBadge}
\`\`\`
`
      : ''
  }
## Schema.org SEO Metadata
\`\`\`html
${schema}
\`\`\`
`;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export function drawBannerToCanvas(
  canvas: HTMLCanvasElement,
  app: ScienceApp,
  hook: string,
  rawUrl: string,
  theme: BannerTheme,
  mode: BannerMode = 'single',
  allApps: ScienceApp[] = [],
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isDark = theme === 'dark';
  const effectiveHook = hook.trim() || app.hook;

  ctx.fillStyle = isDark ? '#07090E' : '#F8FAFC';
  ctx.fillRect(0, 0, 1200, 628);

  ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(15, 23, 42, 0.05)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 1200; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 628);
    ctx.stroke();
  }
  for (let y = 0; y < 628; y += 60) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1200, y);
    ctx.stroke();
  }

  ctx.strokeStyle = '#14b8a6';
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, 1144, 572);

  if (mode === 'suite' && allApps.length > 0) {
    ctx.fillStyle = isDark ? '#2dd4bf' : '#0f766e';
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText('SCIENTIFIC WEB APPLICATION SUITE', 72, 98);

    ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
    ctx.font = '700 44px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Zero-Install Research Tools for Modern Labs', 72, 158);

    const suiteItems = allApps.slice(0, 4);
    const cardW = 250;
    const cardH = 310;
    const gap = 18;
    const startX = 72;
    const startY = 205;

    suiteItems.forEach((item, idx) => {
      const cx = startX + idx * (cardW + gap);
      drawRoundedRect(ctx, cx, startY, cardW, cardH, 14);
      ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = item.id === app.id ? '#14b8a6' : isDark ? '#1e293b' : '#cbd5e1';
      ctx.stroke();

      ctx.fillStyle = isDark ? '#2dd4bf' : '#0d9488';
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.fillText(item.field.split('&')[0].trim().slice(0, 22).toUpperCase(), cx + 20, startY + 42);

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(item.name.slice(0, 17), cx + 20, startY + 86);

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = '400 16px "Plus Jakarta Sans", sans-serif';
      const itemWords = item.hook.split(' ');
      let itemLine = '';
      let ly = startY + 128;
      let linesDrawn = 0;
      for (let i = 0; i < itemWords.length; i++) {
        const test = itemLine + itemWords[i] + ' ';
        if (ctx.measureText(test).width > cardW - 40 && i > 0) {
          ctx.fillText(itemLine.trim(), cx + 20, ly);
          itemLine = itemWords[i] + ' ';
          ly += 24;
          linesDrawn++;
          if (linesDrawn >= 4) break;
        } else {
          itemLine = test;
        }
      }
      if (linesDrawn < 4 && itemLine.trim()) {
        ctx.fillText(itemLine.trim(), cx + 20, ly);
      }

      ctx.fillStyle = isDark ? '#2dd4bf' : '#0d9488';
      ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Open Tool →', cx + 20, startY + cardH - 26);
    });

    ctx.fillStyle = '#64748b';
    ctx.font = '500 18px "JetBrains Mono", monospace';
    ctx.fillText(rawUrl.replace(/^https?:\/\//, ''), 72, 560);
    return;
  }

  ctx.fillStyle = isDark ? '#2dd4bf' : '#0f766e';
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillText(`Featured Science App · ${app.field}`, 80, 112);

  ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
  ctx.font = '700 66px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(app.name, 80, 208);

  ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
  ctx.font = '400 30px "Plus Jakarta Sans", sans-serif';
  const words = effectiveHook.split(' ');
  let line = '';
  let yPos = 280;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    if (ctx.measureText(testLine).width > 1020 && n > 0) {
      ctx.fillText(line.trim(), 80, yPos);
      line = words[n] + ' ';
      yPos += 44;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), 80, yPos);

  ctx.fillStyle = '#14b8a6';
  ctx.fillRect(80, 475, 290, 64);
  ctx.fillStyle = '#042f2e';
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Launch Live App →', 112, 515);

  ctx.fillStyle = '#64748b';
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.fillText(rawUrl.replace(/^https?:\/\//, ''), 408, 515);
}

export function renderAndDownloadBannerPng(
  canvas: HTMLCanvasElement,
  app: ScienceApp,
  hook: string,
  rawUrl: string,
  theme: BannerTheme,
  mode: BannerMode = 'single',
  allApps: ScienceApp[] = [],
): void {
  drawBannerToCanvas(canvas, app, hook, rawUrl, theme, mode, allApps);
  const link = document.createElement('a');
  link.download = `${app.id}-banner-${mode}-${theme}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export async function renderBannerPngBlob(
  app: ScienceApp,
  hook: string,
  rawUrl: string,
  theme: BannerTheme,
  mode: BannerMode = 'single',
  allApps: ScienceApp[] = [],
): Promise<Blob | null> {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 628;
  drawBannerToCanvas(canvas, app, hook, rawUrl, theme, mode, allApps);
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export interface PressKitZipOptions {
  app: ScienceApp;
  allApps: ScienceApp[];
  targetSite: string;
  hook: string;
  rawUrl: string;
  trackedUrl: string;
  pitch: string;
  embedHtml: string;
  bibtex: string;
  citationCff: string;
  markdownBadge: string;
  schema: string;
  schemaJsonObject: Record<string, unknown>;
  bannerMode: BannerMode;
  bannerTheme: BannerTheme;
  profile: AuthorProfile;
}

export async function exportPressKitZip({
  app,
  allApps,
  targetSite,
  hook,
  rawUrl,
  trackedUrl,
  pitch,
  embedHtml,
  bibtex,
  citationCff,
  markdownBadge,
  schema,
  schemaJsonObject,
  bannerMode,
  bannerTheme,
  profile,
}: PressKitZipOptions): Promise<string> {
  const zip = new JSZip();

  const pressKitMd = buildPressKitMarkdown(
    app,
    pitch,
    embedHtml,
    bibtex,
    schema,
    citationCff,
    markdownBadge,
  );

  const allPitchesMd = `# ${app.name} — All Promotional Formats

## Science Blog & Editorial Pitch
${generatePromoCopy(app, 'editorial', targetSite, hook, trackedUrl, profile)}

---

## Directory Listing Abstract
${generatePromoCopy(app, 'directory', targetSite, hook, trackedUrl, profile)}

---

## Newsletter Sponsored Ad
${generatePromoCopy(app, 'sponsored', targetSite, hook, trackedUrl, profile)}

---

## Academic Social & Show HN Post
${generatePromoCopy(app, 'social', targetSite, hook, trackedUrl, profile)}
`;

  const readmeBadgeMd = `# ${app.name} Badge & Citation

Add this badge to your repository \`README.md\` or project documentation:

\`\`\`markdown
${markdownBadge}
\`\`\`

## Cite This Software

\`\`\`bibtex
${bibtex}
\`\`\`
`;

  zip.file(`${app.id}-press-kit.md`, pressKitMd);
  zip.file(`pitches/${app.id}-all-pitches.md`, allPitchesMd);
  zip.file(`banners/${app.id}-banner-${bannerMode}-${bannerTheme}.html`, embedHtml);
  zip.file(`citations/${app.id}.bib`, bibtex);
  zip.file(`citations/CITATION.cff`, citationCff);
  zip.file(`seo/${app.id}-schema.json`, JSON.stringify(schemaJsonObject, null, 2));
  zip.file(`README-BADGE.md`, readmeBadgeMd);

  const bannerPng = await renderBannerPngBlob(app, hook, rawUrl, bannerTheme, bannerMode, allApps);
  if (bannerPng) {
    zip.file(`banners/${app.id}-banner-${bannerMode}-${bannerTheme}.png`, bannerPng);
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  const filename = `${app.id}-press-kit.zip`;
  const objectUrl = URL.createObjectURL(zipBlob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(objectUrl);

  return filename;
}

export function buildMailtoHref(pitchText: string): string {
  const lines = pitchText.split('\n');
  let subject = 'New Scientific Web Application';
  let body = pitchText;

  if (lines[0] && lines[0].toLowerCase().startsWith('subject:')) {
    subject = lines[0].replace(/^subject:\s*/i, '').trim();
    body = lines.slice(2).join('\n').trim();
  }

  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
