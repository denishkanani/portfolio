import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const RECIPIENT_EMAIL =
  process.env.CONTACT_RECIPIENT_EMAIL || 'denishkanani1@gmail.com';

interface InquiryPayload {
  name?: string;
  email?: string;
  scope?: string;
  message?: string;
}

interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  scope: string;
  message: string;
  recipient: string;
  deliveryMethod: 'smtp' | 'resend' | 'server-log';
  createdAt: string;
}

const inquiryLog: StoredInquiry[] = [];

interface RawGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  html_url: string;
  homepage: string | null;
  fork: boolean;
}

interface NormalizedGitHubRepo {
  id: number;
  name: string;
  description: string;
  language: string;
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string;
  htmlUrl: string;
  homepageUrl: string;
  fork: boolean;
}

const githubCache = new Map<
  string,
  { timestamp: number; repos: NormalizedGitHubRepo[] }
>();
const CACHE_TTL_MS = 10 * 60 * 1000;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/github/repos', async (req, res) => {
    const rawUsername =
      typeof req.query.username === 'string' && req.query.username.trim()
        ? req.query.username.trim()
        : 'denishkanani';

    if (!/^[a-zA-Z0-9-]{1,39}$/.test(rawUsername)) {
      res.status(400).json({ error: 'Invalid GitHub username format.' });
      return;
    }

    const cached = githubCache.get(rawUsername.toLowerCase());
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      res.json({ username: rawUsername, repos: cached.repos, cached: true });
      return;
    }

    try {
      const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'denish-kanani-portfolio',
      };
      if (process.env.GITHUB_TOKEN) {
        headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
      }

      const ghResponse = await fetch(
        `https://api.github.com/users/${encodeURIComponent(
          rawUsername
        )}/repos?sort=updated&per_page=18&type=owner`,
        { headers }
      );

      if (!ghResponse.ok) {
        res.status(ghResponse.status === 404 ? 404 : 502).json({
          error:
            ghResponse.status === 404
              ? 'GitHub user not found.'
              : 'Unable to fetch repositories from GitHub right now.',
        });
        return;
      }

      const rawRepos = (await ghResponse.json()) as RawGitHubRepo[];
      const normalized: NormalizedGitHubRepo[] = rawRepos
        .filter((repo) => !repo.fork)
        .map((repo) => ({
          id: repo.id,
          name: repo.name,
          description:
            repo.description ||
            'Public repository hosted on GitHub.',
          language: repo.language || 'Code',
          topics: Array.isArray(repo.topics) ? repo.topics : [],
          stars: Number(repo.stargazers_count || 0),
          forks: Number(repo.forks_count || 0),
          updatedAt: repo.updated_at,
          htmlUrl: repo.html_url,
          homepageUrl: repo.homepage || '',
          fork: Boolean(repo.fork),
        }));

      githubCache.set(rawUsername.toLowerCase(), {
        timestamp: Date.now(),
        repos: normalized,
      });

      res.json({ username: rawUsername, repos: normalized, cached: false });
    } catch (err) {
      console.error('GitHub fetch error:', err);
      res.status(502).json({
        error: 'Network error while connecting to GitHub.',
      });
    }
  });

  app.post('/api/contact', async (req, res) => {
    const body = (req.body || {}) as InquiryPayload;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const scope =
      typeof body.scope === 'string' && body.scope.trim()
        ? body.scope.trim()
        : 'General Inquiry';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || name.length < 2) {
      res.status(400).json({ error: 'Please enter your name.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (!message || message.length < 5) {
      res.status(400).json({ error: 'Please include a short message.' });
      return;
    }

    let deliveryMethod: 'smtp' | 'resend' | 'server-log' = 'server-log';

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const resendKey = process.env.RESEND_API_KEY;

    try {
      if (smtpUser && smtpPass) {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: Number(process.env.SMTP_PORT) || 465,
          secure: (Number(process.env.SMTP_PORT) || 465) === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"Portfolio Contact" <${smtpUser}>`,
          to: RECIPIENT_EMAIL,
          replyTo: email,
          subject: `[Portfolio · ${scope}] New message from ${name}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Scope: ${scope}`,
            '',
            'Message:',
            message,
          ].join('\n'),
          html: `
            <div style="font-family: sans-serif; line-height: 1.6; color: #18181b;">
              <h2 style="margin-bottom: 12px;">New Portfolio Inquiry</h2>
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p><strong>Scope:</strong> ${escapeHtml(scope)}</p>
              <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
              <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
            </div>
          `,
        });
        deliveryMethod = 'smtp';
      } else if (resendKey) {
        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'Portfolio <onboarding@resend.dev>',
            to: [RECIPIENT_EMAIL],
            reply_to: email,
            subject: `[Portfolio · ${scope}] New message from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\nScope: ${scope}\n\n${message}`,
          }),
        });

        if (!resendRes.ok) {
          throw new Error(`Resend responded with status ${resendRes.status}`);
        }
        deliveryMethod = 'resend';
      }
    } catch (err) {
      console.error('Mail transport error:', err);
      res.status(502).json({
        error: 'Unable to dispatch email right now. Please try again or use direct email.',
      });
      return;
    }

    const record: StoredInquiry = {
      id: `inq_${Date.now()}`,
      name,
      email,
      scope,
      message,
      recipient: RECIPIENT_EMAIL,
      deliveryMethod,
      createdAt: new Date().toISOString(),
    };

    inquiryLog.unshift(record);
    if (inquiryLog.length > 50) inquiryLog.pop();

    res.status(200).json({
      ok: true,
      id: record.id,
      deliveryMethod,
      message:
        deliveryMethod === 'server-log'
          ? 'Your inquiry has been received and recorded by the backend server.'
          : 'Your message has been delivered directly to Denish.',
    });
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
      const indexHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

function escapeHtml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

startServer();
