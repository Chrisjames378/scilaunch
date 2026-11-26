import { useState } from 'react';
import { Code, Copy, FileCode2, Quote } from 'lucide-react';
import type { ScienceApp } from '../types';

interface AcademicAssetsProps {
  selectedApp: ScienceApp;
  bibtex: string;
  citationCff: string;
  markdownBadge: string;
  schemaJsonLd: string;
  onCopyBibtex: () => void;
  onCopyCitationCff: () => void;
  onCopyBadge: () => void;
  onCopySchema: () => void;
}

export function AcademicAssets({
  selectedApp,
  bibtex,
  citationCff,
  markdownBadge,
  schemaJsonLd,
  onCopyBibtex,
  onCopyCitationCff,
  onCopyBadge,
  onCopySchema,
}: AcademicAssetsProps) {
  const [citationFormat, setCitationFormat] = useState<'bibtex' | 'cff'>('bibtex');

  return (
    <section id="academic" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
      <div className="mb-8">
        <p className="text-teal-400 text-xs font-medium tracking-wide">Academic Virality &amp; Backlinks</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1.5 text-balance">
          Citation Block &amp; README Shields
        </h2>
        <p className="text-slate-400 text-sm mt-2">
          Make it effortless for researchers to cite your app in papers, GitHub repositories, and link back to your site.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* BibTeX & CITATION.cff Generator */}
        <div className="p-6 rounded-xl bg-[#0D111A] border border-slate-800 flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Quote className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{citationFormat === 'bibtex' ? 'Ready-to-Cite BibTeX Entry' : 'GitHub CITATION.cff'}</span>
              </h3>

              <div className="inline-flex items-center p-0.5 rounded-lg bg-[#07090E] border border-slate-800">
                <button
                  type="button"
                  onClick={() => setCitationFormat('bibtex')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    citationFormat === 'bibtex'
                      ? 'bg-teal-500/20 text-teal-300'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  BibTeX (.bib)
                </button>
                <button
                  type="button"
                  onClick={() => setCitationFormat('cff')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    citationFormat === 'cff'
                      ? 'bg-teal-500/20 text-teal-300'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  CITATION.cff
                </button>
              </div>
            </div>

            <textarea
              aria-label={citationFormat === 'bibtex' ? 'BibTeX citation' : 'CITATION.cff content'}
              rows={9}
              readOnly
              value={citationFormat === 'bibtex' ? bibtex : citationCff}
              className="w-full p-3.5 rounded-lg bg-[#07090E] border border-slate-800 text-slate-300 font-mono text-xs leading-relaxed focus:outline-none focus:border-teal-400"
            />
          </div>

          <button
            type="button"
            onClick={citationFormat === 'bibtex' ? onCopyBibtex : onCopyCitationCff}
            className="w-full py-2.5 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs sm:text-sm border border-slate-700 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-teal-400" />
            <span>{citationFormat === 'bibtex' ? 'Copy BibTeX Citation' : 'Copy CITATION.cff'}</span>
          </button>
        </div>

        {/* GitHub / Docs Markdown Badge */}
        <div className="p-6 rounded-xl bg-[#0D111A] border border-slate-800 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <FileCode2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Markdown Promo Badge (GitHub &amp; Docs)</span>
              </h3>
              <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">Drives organic backlinks</span>
            </div>

            <div className="p-4 rounded-lg bg-[#07090E] border border-slate-800 mb-3 flex items-center justify-center">
              <span className="inline-flex items-center overflow-hidden rounded-md text-xs font-mono border border-slate-700">
                <span className="bg-slate-800 text-slate-300 px-2.5 py-1.5 font-semibold tracking-wide text-[10px]">
                  POWERED BY
                </span>
                <span className="bg-teal-500 text-slate-950 px-3 py-1.5 font-bold text-[11px]">
                  {selectedApp.name}
                </span>
              </span>
            </div>

            <textarea
              aria-label="Markdown promo badge"
              rows={4}
              readOnly
              value={markdownBadge}
              className="w-full p-3.5 rounded-lg bg-[#07090E] border border-slate-800 text-teal-300 font-mono text-xs leading-relaxed focus:outline-none focus:border-teal-400"
            />
          </div>

          <button
            type="button"
            onClick={onCopyBadge}
            className="w-full py-2.5 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs sm:text-sm border border-slate-700 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-teal-400" />
            <span>Copy Markdown Badge</span>
          </button>
        </div>
      </div>

      {/* Schema.org SEO & Science Aggregator Metadata */}
      <div className="mt-6 p-6 rounded-xl bg-[#0D111A] border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Code className="w-4 h-4 text-teal-400 shrink-0" />
              <span>Schema.org Scientific Software JSON-LD (Auto-Discovery SEO)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Paste inside your app&apos;s <code className="text-slate-300 font-mono">&lt;head&gt;</code> tag so Google Search, science directories, and crawlers index it as a verified scientific tool.
            </p>
          </div>
          <button
            type="button"
            onClick={onCopySchema}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs border border-slate-700 transition-colors inline-flex items-center gap-2 self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-teal-400" />
            <span>Copy JSON-LD Snippet</span>
          </button>
        </div>

        <textarea
          aria-label="Schema.org JSON-LD snippet"
          rows={7}
          readOnly
          value={schemaJsonLd}
          className="w-full p-3.5 rounded-lg bg-[#07090E] border border-slate-800 text-sky-300 font-mono text-xs leading-relaxed focus:outline-none focus:border-teal-400"
        />
      </div>
    </section>
  );
}
