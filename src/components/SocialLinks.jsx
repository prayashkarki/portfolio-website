import { Facebook, Github, Linkedin, Mail } from 'lucide-react';
import DiscordIcon from './DiscordIcon';
import { getSocialLinks } from '../data/siteConfig';

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Facebook,
  Discord: DiscordIcon,
  Gmail: Mail,
};

export default function SocialLinks({ className, size, ariaLabel }) {
  return (
    <nav className={className} aria-label={ariaLabel}>
      {getSocialLinks().map(({ label, href }) => {
        const Icon = socialIcons[label];
        return (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            title={label}
          >
            <Icon size={size} />
          </a>
        );
      })}
    </nav>
  );
}
