import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../data/siteConfig';

export default function SEO({ title, description, path = '/', noIndex = false }) {
  const canonicalPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`;
  const canonical = new URL(canonicalPath, siteConfig.domain).toString();
  const personId = `${siteConfig.domain}/#person`;
  const profileImage = new URL('/images/profile.jpeg', siteConfig.domain).toString();
  const personSchema = {
    '@type': 'Person',
    '@id': personId,
    name: siteConfig.name,
    url: siteConfig.domain,
    image: profileImage,
    jobTitle: siteConfig.role,
    description: siteConfig.introduction,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'Nepal',
    },
    sameAs: Object.values(siteConfig.social).filter((url) => url.startsWith('https://')),
  };
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      personSchema,
      ...(canonicalPath === '/'
        ? [
            {
              '@type': 'WebSite',
              '@id': `${siteConfig.domain}/#website`,
              url: siteConfig.domain,
              name: siteConfig.brand,
              alternateName: siteConfig.name,
              inLanguage: 'en-NP',
              publisher: { '@id': personId },
            },
          ]
        : []),
    ],
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={siteConfig.name} />
      <meta name="robots" content={noIndex ? 'noindex,follow' : 'index,follow'} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_NP" />
      <meta property="og:site_name" content={siteConfig.brand} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${siteConfig.domain}/images/social-preview.svg`} />
      <meta property="og:image:alt" content={`${siteConfig.name} — Web Developer and BCSIT Student`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteConfig.domain}/images/social-preview.svg`} />
      <meta name="twitter:image:alt" content={`${siteConfig.name} — Web Developer and BCSIT Student`} />
      {siteConfig.googleSiteVerification && (
        <meta name="google-site-verification" content={siteConfig.googleSiteVerification} />
      )}
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
}
