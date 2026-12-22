import { motion } from 'framer-motion';
import { useContent } from '../content';
import { usePrefs } from '../prefs';
import { Icon } from './icons';

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Editorial hero (2026-12-22 redesign): paper background with a dot
 * grid, the full name as the headline, a rectangular portrait with a
 * hard offset frame, and a red stamp for the brand. No gradient
 * text, no starfield, no glass — deliberately not the generic
 * AI-portfolio look.
 */
export default function Hero() {
  const { t, lang } = usePrefs();
  const { profile, settings } = useContent();
  const brand = settings.brandName || profile.brandName;

  return (
    <section id="home" className="paper-grid relative overflow-hidden">
      {/* red disc echoing the flag, kept small and off to one side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-[-64px] h-48 w-48 rounded-full bg-[#f42a41]/15 sm:h-64 sm:w-64"
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 pt-28 pb-16 sm:px-6 sm:pt-36">
        <div className="grid items-center gap-10 sm:grid-cols-[1fr_auto] sm:gap-14">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="font-display flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.18em] text-brand uppercase dark:text-goldsoft"
            >
              <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-[#f42a41]" />
              {t('heroGreeting')} · {brand}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.75, ease }}
              className="font-display mt-4 text-[clamp(2.6rem,11.5vw,5.6rem)] leading-[1.04] font-bold text-[#0b3d2e] dark:text-[#f7f2e7]"
            >
              Md Mamun
              <br />
              Hossen Limon
              <span className="text-[#f42a41]">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.7, ease }}
              className="font-display mt-5 max-w-xl text-lg font-semibold text-slate-800 sm:text-2xl dark:text-slate-100"
            >
              {profile.tagline[lang]}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.42, duration: 0.7 }}
              className="font-display mt-2 text-base font-semibold text-brand dark:text-goldsoft"
              lang="bn"
            >
              {profile.banglaLine}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.54, duration: 0.7, ease }}
              className="mt-5 max-w-xl border-l-[3px] border-[#f42a41] pl-4 text-[15px] leading-relaxed text-slate-700 sm:text-base dark:text-slate-300"
            >
              {profile.intro[lang]}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.68, duration: 0.7, ease }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
            >
              <a
                href="https://mamun-q.github.io/MeetBook/"
                target="_blank"
                rel="noreferrer"
                className="btn-glow font-display inline-flex items-center gap-2 rounded-none border-[1.5px] border-[#0c1a14] bg-brand px-7 py-3.5 text-sm font-semibold text-white dark:border-[#f7f2e7]"
              >
                {t('viewMeetBook')}
                <Icon name="external" className="h-4 w-4" />
              </a>
              <span className="font-display flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
                <a href="#projects" className="underline decoration-[#f42a41] decoration-2 underline-offset-4 hover:text-brand dark:hover:text-goldsoft">
                  {t('explore')}
                </a>
                <a href="#contact" className="underline decoration-[#f42a41] decoration-2 underline-offset-4 hover:text-brand dark:hover:text-goldsoft">
                  {t('contactMe')}
                </a>
                <a href="#/cv" className="underline decoration-[#f42a41] decoration-2 underline-offset-4 hover:text-brand dark:hover:text-goldsoft">
                  {t('downloadCv')}
                </a>
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.7 }}
              className="mt-7 inline-flex items-center gap-2 text-[13px] font-medium text-slate-600 dark:text-slate-400"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-soft" />
              {t('nowBuilding')}
            </motion.p>
          </div>

          {/* portrait: rectangular, hard frame, brand stamp */}
          <motion.div
            initial={{ opacity: 0, rotate: 2, y: 20 }}
            animate={{ opacity: 1, rotate: 0, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease }}
            className="relative mx-auto w-56 sm:w-72"
          >
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 bg-brand" />
            <img
              src={profile.avatarUrl}
              alt={profile.fullName}
              width={480}
              height={480}
              className="relative aspect-[4/5] w-full border-[1.5px] border-[#0c1a14] object-cover dark:border-[#f7f2e7]"
              loading="eager"
              fetchPriority="high"
            />
            <span className="font-display absolute -bottom-4 left-4 -rotate-3 border-[1.5px] border-[#0c1a14] bg-[#f42a41] px-3 py-1 text-xs font-bold tracking-[0.22em] text-white uppercase">
              {brand}
            </span>
          </motion.div>
        </div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.8 }}
          className="mt-16 flex items-center gap-2 text-[11px] font-semibold tracking-[0.25em] text-slate-500 uppercase dark:text-slate-400"
          aria-label={t('scrollDown')}
        >
          {t('scrollDown')}
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <Icon name="arrowDown" className="h-4 w-4" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
