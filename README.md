# Prayash Dev portfolio

A responsive personal portfolio for Prayash Karki, built with React, Vite, React Router, Tailwind CSS, CSS animations, and Lucide icons.

## Run locally

```sh
npm install
npm run dev
```

## Personal content

- Edit profile details and social URLs in `src/data/siteConfig.js`.
- Edit project descriptions, technologies, categories, and any real repository or demo URLs in `src/data/projects.js`.
- Edit the technology list and service cards in `src/data/skills.js`.
- The supplied profile photo is stored at `public/images/profile.jpeg` and appears in the home and About sections.
- The Download CV button downloads `public/prayash.pdf`.
- Contact messages are sent by the Vercel Node.js function in `api/contact.js` through SMTP. The browser only calls `/api/contact`; SMTP credentials stay on the server.
- In Vercel, add `EMAIL_TO`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, and `SMTP_PASS` under **Project Settings → Environment Variables**, including the Production environment, then redeploy. For Gmail, use `smtp.gmail.com`, port `587`, and `false` for `SMTP_SECURE`.
- `SMTP_USER` is the Gmail account used to send. `SMTP_PASS` must be a newly generated Google App Password, not the normal Gmail password. Keep real SMTP credentials out of source control and frontend variables such as `VITE_*`.
- The same keys can be set in a local `.env` file; `npm run dev` serves the contact API locally and `.env` is ignored by Git. See `.env.example` for the names and shape of the settings.
- In Vercel Firewall, add a rate-limit rule for request path `/api/contact` (for example, 5 requests per IP per 60 seconds) to reduce automated abuse of the mail endpoint.
- Optional Google Search Console HTML-tag verification is read from `VITE_GOOGLE_SITE_VERIFICATION` in `.env`. Add the verification token value to enable its meta tag.

Project examples are labelled as concepts until real project status and links are provided. Skills are presented as areas of interest without proficiency claims.
