export const siteConfig = {
  name: 'Prayash Karki',
  brand: 'Prayash Karki',
  role: 'Web Developer | BCSIT Student',
  location: 'Nepal',
  university: 'Pokhara University',
  degree: 'BCSIT',
  domain: 'https://prayaskarki.com.np',
  email: __CONTACT_EMAIL__ || import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'karkiprayash8@gmail.com',
  googleSiteVerification: import.meta.env.VITE_GOOGLE_SITE_VERIFICATION?.trim() || '',
  phone: '+977 9745965298',
  social: {
    github: 'https://github.com/prayashkarki',
    linkedin: 'https://www.linkedin.com/in/prayash-karki-2051b3384',
    facebook: 'https://www.facebook.com/share/1EJ8juC9Eu/?mibextid=wwXIfr',
    discord: 'https://discord.gg/SJbPJtpWg',
  },
  introduction:
    'I am a BCSIT student at Pokhara University with a passion for web development, programming, and database management. I enjoy building responsive websites and practical software solutions.',
  objectives:
    'I am working toward a career in web development, where I can keep learning, contribute to useful digital products, and grow through practical project work.',
};

export function getSocialLinks() {
  return [
    { label: 'GitHub', href: siteConfig.social.github },
    { label: 'LinkedIn', href: siteConfig.social.linkedin },
    { label: 'Facebook', href: siteConfig.social.facebook },
    { label: 'Discord', href: siteConfig.social.discord },
    { label: 'Gmail', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteConfig.email)}` },
  ].filter((social) => social.href);
}
