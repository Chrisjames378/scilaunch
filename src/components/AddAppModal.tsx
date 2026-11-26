import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { ScienceApp } from '../types';

interface AddAppModalProps {
  isOpen: boolean;
  editingApp: ScienceApp | null;
  onClose: () => void;
  onSaveApp: (app: ScienceApp, isEdit: boolean) => void;
}

export function AddAppModal({ isOpen, editingApp, onClose, onSaveApp }: AddAppModalProps) {
  const [name, setName] = useState('');
  const [field, setField] = useState('');
  const [url, setUrl] = useState('');
  const [hook, setHook] = useState('');
  const [summary, setSummary] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingApp) {
      setName(editingApp.name);
      setField(editingApp.field);
      setUrl(editingApp.url);
      setHook(editingApp.hook);
      setSummary(editingApp.summary);
    } else {
      setName('');
      setField('');
      setUrl('');
      setHook('');
      setSummary('');
    }
  }, [isOpen, editingApp]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isEdit = Boolean(editingApp);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedField = field.trim();
    const trimmedUrl = url.trim();
    const trimmedHook = hook.trim();
    const trimmedSummary = summary.trim();
    if (!trimmedName || !trimmedField || !trimmedUrl || !trimmedHook || !trimmedSummary) return;

    const appPayload: ScienceApp = {
      id: editingApp ? editingApp.id : `app-${Date.now()}`,
      name: trimmedName,
      field: trimmedField,
      hook: trimmedHook,
      summary: trimmedSummary,
      url: trimmedUrl,
      badgeColor: editingApp?.badgeColor ?? '#14b8a6',
    };

    onSaveApp(appPayload, isEdit);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-app-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#0D111A] border border-slate-700 rounded-xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <h3 id="add-app-modal-title" className="text-xl font-bold text-white">
          {isEdit ? `Edit ${editingApp?.name}` : 'Add Your Science App'}
        </h3>
        <p className="text-xs text-slate-400 mt-1 mb-6">
          {isEdit
            ? 'Update your app details to refresh all pitches, banners, citations, and exports.'
            : 'Enter your application details to generate ad copy, press pitches, citations, and embeddable banners.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="new-name" className="block text-xs font-medium text-slate-300 mb-1.5">
              App Name
            </label>
            <input
              id="new-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., BioFold Studio"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#07090E] border border-slate-700 text-white text-sm focus:outline-none focus:border-teal-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="new-field" className="block text-xs font-medium text-slate-300 mb-1.5">
                Scientific Field
              </label>
              <input
                id="new-field"
                type="text"
                required
                value={field}
                onChange={(e) => setField(e.target.value)}
                placeholder="e.g., Computational Biology"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#07090E] border border-slate-700 text-white text-sm focus:outline-none focus:border-teal-400"
              />
            </div>
            <div>
              <label htmlFor="new-url" className="block text-xs font-medium text-slate-300 mb-1.5">
                App URL
              </label>
              <input
                id="new-url"
                type="url"
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://myapp.science"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#07090E] border border-slate-700 text-white text-sm focus:outline-none focus:border-teal-400"
              />
            </div>
          </div>

          <div>
            <label htmlFor="new-hook" className="block text-xs font-medium text-slate-300 mb-1.5">
              One-Line Value Proposition
            </label>
            <input
              id="new-hook"
              type="text"
              required
              value={hook}
              onChange={(e) => setHook(e.target.value)}
              placeholder="e.g., Renders 100k-atom protein structures in-browser with zero lag"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#07090E] border border-slate-700 text-white text-sm focus:outline-none focus:border-teal-400"
            />
          </div>

          <div>
            <label htmlFor="new-summary" className="block text-xs font-medium text-slate-300 mb-1.5">
              Detailed Summary
            </label>
            <textarea
              id="new-summary"
              rows={3}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Explain how researchers use it and what makes it faster or more reproducible than legacy tools..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#07090E] border border-slate-700 text-white text-sm focus:outline-none focus:border-teal-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
          >
            {isEdit ? 'Save App Changes' : 'Generate Launch Assets'}
          </button>
        </form>
      </div>
    </div>
  );
}
