import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, maxAttempts = 3): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const status = (err as { status?: number })?.status;
      if (status && status >= 400 && status < 500 && status !== 429) {
        throw err;
      }
      if (attempt < maxAttempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, Math.pow(2, attempt) * 800));
      }
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/refine-pitch', async (req, res) => {
    try {
      const { appName, appField, targetSite, formatTab, tone, currentDraft } = req.body ?? {};
      if (!appName || !currentDraft) {
        res.status(400).json({ error: 'Missing required appName or currentDraft.' });
        return;
      }

      const outlet = String(targetSite || 'Science Website').trim();
      const toneInstructions: Record<string, string> = {
        journalist: `Write like an insider tech/science press tip for an editor at ${outlet}. Focus on novelty, speed, and why their readers will care.`,
        academic: 'Write with rigorous, peer-reviewed scientific precision emphasizing reproducibility, data formats, and zero-bloat methodology.',
        punchy: 'Make it ultra-concise, energetic, and high-converting with clear bullet points and a strong call-to-action.',
        grant: 'Highlight institutional value, lab productivity ROI, and open-science accessibility for department heads and PIs.',
      };

      const prompt = `Rewrite and improve the following promotional outreach copy for my scientific web application "${appName}" (${appField || 'Scientific Software'}).
Target outlet: ${outlet}
Format category: ${formatTab || 'editorial'}
Style directive: ${toneInstructions[tone] || toneInstructions.journalist}
Keep the exact destination URL intact. Output ONLY the ready-to-send text without markdown code fences or conversational filler.

Draft to refine:
${currentDraft}`;

      const ai = getGeminiClient();
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: prompt,
        }),
      );

      const text = response.text?.trim();
      if (!text) {
        res.status(502).json({ error: 'Model returned an empty response.' });
        return;
      }

      res.json({ text });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to tailor pitch.';
      const status = (err as { status?: number })?.status;
      res.status(status && status >= 400 ? status : 500).json({ error: message });
    }
  });

  app.post('/api/scout-outlets', async (req, res) => {
    try {
      const { appName, appField, hook } = req.body ?? {};
      if (!appName || !appField) {
        res.status(400).json({ error: 'Missing required appName or appField.' });
        return;
      }

      const prompt = `Find 5 real, active science websites, software directories, newsletters, or niche online communities where a developer can submit, list, or pitch a new web application in the field of "${appField}" (App: "${appName}" — ${hook || ''}).
For each outlet, list:
1. Outlet Name & Type (Directory, Science News Blog, Newsletter, or Community)
2. Why it fits this specific app
3. Actionable tip on how to submit or contact editors.
Keep formatting clean and concise.`;

      const ai = getGeminiClient();
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: prompt,
          config: {
            tools: [{ googleSearch: {} }],
          },
        }),
      );

      const text = response.text?.trim() || 'No outlets returned.';
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const links = chunks
        .map((chunk) => chunk.web)
        .filter((web): web is { uri: string; title: string } => Boolean(web?.uri && web?.title))
        .slice(0, 6);

      res.json({ text, links });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to discover science outlets.';
      const status = (err as { status?: number })?.status;
      res.status(status && status >= 400 ? status : 500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SciLaunch server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
