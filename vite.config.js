import process from 'node:process';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { processContactRequest } from './api/contact.js';

function contactApiPlugin() {
  const attachMiddleware = (middlewares, mode) => {
    const env = loadEnv(mode, process.cwd(), '');
    for (const key of ['BREVO_API_KEY', 'BREVO_SENDER_EMAIL', 'BREVO_SENDER_NAME', 'CONTACT_TO_EMAIL']) {
      if (env[key] && !process.env[key]) {
        process.env[key] = env[key];
      }
    }

    middlewares.use('/api/contact', async (req, res, next) => {
      if (req.method !== 'POST') {
        if (req.method === 'OPTIONS') {
          res.statusCode = 204;
          res.end();
          return;
        }
        next();
        return;
      }

      let raw = '';
      req.on('data', (chunk) => {
        raw += chunk;
      });
      req.on('end', async () => {
        let parsed;
        try {
          parsed = raw ? JSON.parse(raw) : {};
        } catch {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Invalid JSON payload.' }));
          return;
        }

        const ip = req.socket?.remoteAddress || 'local';
        const { status, payload } = await processContactRequest(parsed, ip);
        res.statusCode = status;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(payload));
      });
    });
  };

  return {
    name: 'local-contact-api',
    configureServer(server) {
      attachMiddleware(server.middlewares, server.config.mode);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares, 'production');
    },
  };
}

export default defineConfig({
  plugins: [react(), contactApiPlugin()],
});
