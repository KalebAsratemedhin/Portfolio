import { FaGithub, FaLinkedinIn, FaTelegramPlane } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { HiMail } from 'react-icons/hi';
import { profile, socialLinks } from '../data/portfolio';

const icons = { github: FaGithub, linkedin: FaLinkedinIn, leetcode: SiLeetcode, telegram: FaTelegramPlane } as const;

export default function Footer() {
  return (
    <footer className="border-t bg-bgSecondary">
      <div className="container-page flex flex-col items-center gap-6 py-12">
        <div className="flex gap-3">
          <a href={`mailto:${profile.email}`} aria-label="Email" className="icon-square">
            <HiMail size={16} />
          </a>
          {socialLinks.map((s) => {
            const Icon = icons[s.id];
            return (
              <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="icon-square">
                <Icon size={15} />
              </a>
            );
          })}
        </div>
        <div className="text-center">
          <p className="text-sm font-light text-textSecondary">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="mt-1 text-xs font-light text-textTertiary">Designed &amp; built with Next.js and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
