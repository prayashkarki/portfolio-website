import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const contactKeys = ['EMAIL_TO', 'SMTP_HOST', 'SMTP_PORT', 'SMTP_SECURE', 'SMTP_USER', 'SMTP_PASS'];

function localContactApi() {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Allow', 'POST');
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ success: false, message: 'Method not allowed.' }));
          return;
        }

        const chunks = [];
        let bodySize = 0;
        req.on('data', (chunk) => {
          bodySize += chunk.length;
          if (bodySize > 16_384) {
            res.statusCode = 413;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, message: 'The message is too large.' }));
            req.destroy();
            return;
          }
          chunks.push(chunk);
        });

        req.on('end', async () => {
          if (res.writableEnded) return;

          try {
            req.body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
          } catch {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, message: 'Invalid form data.' }));
            return;
          }

          try {
            const { default: handler } = await server.ssrLoadModule('/api/contact.js');
            const apiResponse = {
              setHeader: (name, value) => res.setHeader(name, value),
              status(code) {
                res.statusCode = code;
                return this;
              },
              json(payload) {
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(payload));
                return this;
              },
            };
            await handler(req, apiResponse);
          } catch (error) {
            server.ssrFixStacktrace(error);
            console.error('Local contact API failed:', error?.message || 'unknown error');
            if (!res.writableEnded) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, message: 'Email could not be sent right now.' }));
            }
          }
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const contactEnv = loadEnv(mode, process.cwd(), '');
  for (const key of contactKeys) {
    if (!process.env[key] && contactEnv[key]) process.env[key] = contactEnv[key];
  }

  return {
    plugins: [react(), tailwindcss(), localContactApi()],
    define: {
      __CONTACT_EMAIL__: JSON.stringify(contactEnv.EMAIL_TO?.trim() || ''),
    },
    base: '/',
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
    ssr: {
      noExternal: ['react-helmet-async'],
    },
  };
});
