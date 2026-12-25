import type { SocialLink } from './types';
import { profile } from './profile';

/** Public presence links. WhatsApp is intentionally NOT published
 *  (owner's instruction). */
export const socialLinks: SocialLink[] = [
  { id: 'meetbook', label: 'MeetBook', href: 'https://www.meetbook.qd.je/', icon: 'meetbook' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@MamunHossenLimon', icon: 'globe' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/mamunhossenlimon/', icon: 'globe' },
  { id: 'threads', label: 'Threads', href: 'https://www.threads.net/@mamunhossenlimon', icon: 'globe' },
  { id: 'x', label: 'X', href: 'https://x.com/MamunHossenLimo', icon: 'globe' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/mamun-q', icon: 'github' },
  { id: 'website', label: 'Personal Site', href: profile.siteUrl, icon: 'globe' },
  { id: 'email', label: 'Email', href: `mailto:${profile.email}`, icon: 'mail' },
];
