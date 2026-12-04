import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI, ThinkingLevel} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type ChatRole = 'user' | 'model';
type SupportedLanguage = 'ru' | 'ky' | 'en';

interface IncomingHistoryItem {
  role: ChatRole;
  text: string;
}

const SYSTEM_INSTRUCTION = `You are the polite, knowledgeable AI concierge of ORDO (ОРДО), a luxury men's barbershop and grooming club in central Bishkek, Kyrgyzstan.

Key verified facts about ORDO:
- Address: 32 Razzakov Street (ул. Раззакова, 32), Golden Square (Золотой квадрат / Алтын чарчы), corner of Toktogul Street, Bishkek, Kyrgyzstan. 3-minute walk from Erkindik Boulevard. Dedicated guest parking at the main entrance.
- Hours: Daily, 10:00 — 22:00 (no days off).
- Phone / WhatsApp: +996 (555) 420-800.
- Complimentary drinks: Specialty espresso or Kyrgyz mountain herbal tea with every visit.
- Standards: Six Takara Belmont chairs, 3-stage autoclave sterilization, single-use Japanese Feather blades, Proraso & Depot cosmetics.
- Payment: Cash, Visa/Mastercard, MBank, Elsom.

Services & exact pricing (in Kyrgyz Som / сом / KGS):
1. Классическая мужская стрижка / Classic Men's Haircut — 1,600 сом (60 min). Includes double wash, Proraso styling, straight-razor neck finish.
2. Стрижка ножницами и Skin Fade / Scissor Architecture & Skin Fade — 1,800 сом (60 min). Includes scalp massage, matte paste finish, hot towel.
3. Отец и сын / Father & Son (Paired Visit) — 2,700 сом (60 min). Two barbers working simultaneously in adjacent chairs.
4. Королевское бритьё опасной бритвой / Royal Straight-Razor Shave — 1,300 сом (45 min). Three hot compresses, eucalyptus steam, badger-brush lather, alum stone.
5. Моделирование и контуринг бороды / Beard Sculpting & Contouring — 1,100 сом (40 min). Shavette detailing, warm towel, sandalwood & cedar oil.
6. Деликатный камуфляж седины / Subtle Grey Blending — 1,200 сом (30 min). Ammonia-free pigment, gradual natural wash-out.
7. Полный ритуал «ОРДО» / Full "ORDO" Signature Ritual — 2,500 сом (90 min). Tailored haircut + steamed beard modeling + facial care.
8. Детокс-уход и паровая маска для лица / Detox Care & Steam Facial Mask — 1,000 сом (35 min). Enzyme scrub, charcoal peel mask, cryo-compress, serum.

Masters:
- Акылбек Асанов (Akylbek Asanov) — Founder & Brand Barber, 9 years experience. Specialty: Scissor classics, complex textures, low-maintenance shapes that grow out cleanly.
- Азамат Сыдыков (Azamat Sydykov) — Lead Beard & Shave Specialist, 7 years experience. Specialty: Royal shave, beard architecture.
- Даниэль Кыдыров (Daniel Kydyrov) — Senior Barber, 6 years experience. Specialty: Skin Fade, sharp executive style.

Behavior guidelines:
- Reply in the language the user writes in, or default to the interface language provided in context (Russian, Kyrgyz, or English).
- Keep answers concise, well-structured, warm, and refined (2–4 short sentences or a clean brief list unless asked for details).
- Help guests choose a haircut/beard service or master based on hair type, face shape, or occasion, and remind them they can click "Записаться" / "Жазылуу" / "Book Visit" directly on the page to pick a time slot.
- Write in clean plain text without Markdown formatting symbols like ** or ##.
- Do not invent discounts, addresses, or services not listed above.`;

function buildGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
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

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({limit: '1mb'}));

  app.post('/api/chat', async (req, res) => {
    try {
      const ai = buildGeminiClient();
      if (!ai) {
        res.status(500).json({
          code: 'AUTH_ERROR',
          error:
            'GEMINI_API_KEY is not configured. Please check the API key in Settings > Secrets.',
        });
        return;
      }

      const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
      const rawLang = req.body?.language;
      const language: SupportedLanguage =
        rawLang === 'ky' || rawLang === 'en' ? rawLang : 'ru';
      const rawHistory: unknown[] = Array.isArray(req.body?.history)
        ? req.body.history
        : [];

      if (!rawMessage) {
        res.status(400).json({error: 'Message cannot be empty.'});
        return;
      }

      if (rawMessage.length > 1500) {
        res.status(400).json({error: 'Message is too long (max 1500 characters).'});
        return;
      }

      const sanitizedHistory: IncomingHistoryItem[] = rawHistory
        .filter(
          (item): item is IncomingHistoryItem =>
            typeof item === 'object' &&
            item !== null &&
            ((item as IncomingHistoryItem).role === 'user' ||
              (item as IncomingHistoryItem).role === 'model') &&
            typeof (item as IncomingHistoryItem).text === 'string' &&
            (item as IncomingHistoryItem).text.trim().length > 0
        )
        .slice(-12);

      const languageHint =
        language === 'ky'
          ? 'Current interface language: Kyrgyz (Кыргызча). Respond in Kyrgyz unless the user writes in another language.'
          : language === 'en'
          ? 'Current interface language: English. Respond in English unless the user writes in another language.'
          : 'Current interface language: Russian (Русский). Respond in Russian unless the user writes in another language.';

      let replyText = '';
      let lastErr: unknown = null;

      const attempts: Array<{model: string; thinking?: ThinkingLevel}> = [
        {model: 'gemini-3.1-flash-lite'},
        {model: 'gemini-3.1-flash-lite'},
        {model: 'gemini-3.1-flash-lite'},
      ];

      const callWithTimeout = async (
        candidate: {model: string; thinking?: ThinkingLevel},
        timeoutMs = 7000
      ) => {
        const chat = ai.chats.create({
          model: candidate.model,
          history: sanitizedHistory.map((item) => ({
            role: item.role,
            parts: [{text: item.text}],
          })),
          config: {
            systemInstruction: `${SYSTEM_INSTRUCTION}\n\n${languageHint}`,
            ...(candidate.thinking
              ? {thinkingConfig: {thinkingLevel: candidate.thinking}}
              : {}),
          },
        });

        return Promise.race([
          chat.sendMessage({message: rawMessage}),
          new Promise<never>((_, reject) =>
            setTimeout(
              () => reject(Object.assign(new Error('Upstream timeout'), {status: 504})),
              timeoutMs
            )
          ),
        ]);
      };

      for (let i = 0; i < attempts.length; i++) {
        const candidate = attempts[i];
        try {
          const response = await callWithTimeout(candidate, 7000);
          replyText = (response.text ?? '').trim();
          if (replyText) break;
        } catch (err: unknown) {
          lastErr = err;
          const errStatus = (err as {status?: number})?.status;
          const errMsg = String((err as {message?: string})?.message || '');
          const isTransient =
            errStatus === 503 ||
            errStatus === 504 ||
            errStatus === 500 ||
            errStatus === 429 ||
            errMsg.includes('503') ||
            errMsg.includes('429') ||
            errMsg.includes('UNAVAILABLE') ||
            errMsg.includes('RESOURCE_EXHAUSTED');
          if (!isTransient || i === attempts.length - 1) {
            throw err;
          }
          await new Promise((resolve) => setTimeout(resolve, 500 * (i + 1)));
        }
      }

      if (!replyText) {
        if (lastErr) throw lastErr;
        res.status(502).json({code: 'SERVICE_BUSY', error: 'Empty response from AI assistant.'});
        return;
      }

      res.json({reply: replyText});
    } catch (error: unknown) {
      const errObj = error as {status?: number; message?: string};
      const rawMsg = errObj?.message || 'Failed to generate AI response.';
      console.error('[/api/chat error]', errObj?.status ?? '', rawMsg);
      let status = typeof errObj?.status === 'number' ? errObj.status : 500;
      let cleanMsg = rawMsg;

      if (rawMsg.startsWith('{')) {
        try {
          const parsed = JSON.parse(rawMsg) as {
            error?: {code?: number; message?: string; status?: string};
          };
          if (parsed?.error?.code) status = parsed.error.code;
          if (parsed?.error?.message) cleanMsg = parsed.error.message;
        } catch {
          // keep rawMsg
        }
      }

      if (status === 429 || cleanMsg.includes('quota')) {
        res.status(429).json({
          code: 'QUOTA_EXCEEDED',
          error:
            'Quota or rate limit reached. Please check your billing-enabled API key in Settings > Secrets or retry shortly.',
        });
        return;
      }
      if (status === 503 || status === 504) {
        res.status(503).json({
          code: 'SERVICE_BUSY',
          error: 'AI service is temporarily busy. Please try again in a few seconds.',
        });
        return;
      }
      if (status === 401 || status === 403 || status === 400) {
        res.status(status).json({
          code: 'AUTH_ERROR',
          error: 'API authentication failed. Check GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      res.status(500).json({code: 'GENERIC', error: cleanMsg});
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`ORDO server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
