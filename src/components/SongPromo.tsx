import { usePrefs } from '../prefs';

/** KHEL KHATAM — new-song promo (added 2026-12-24 at Limon's ask). */
export default function SongPromo() {
  const { lang } = usePrefs();
  const bn = lang === 'bn';
  return (
    <section id="music" className="relative scroll-mt-24 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <article className="glass overflow-hidden rounded-[28px] bg-gradient-to-br from-[#3b0a14] via-[#1a050a] to-black p-6 text-center text-white sm:p-8">
          <p className="text-[11px] font-semibold tracking-[0.35em] text-amber-300 uppercase">
            {bn ? 'নতুন গান' : 'New Song'}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-wide sm:text-4xl">
            KHEL KHATAM
          </h2>
          <p className="mt-1 text-sm font-medium text-amber-200">MAMUN HOSSEN LIMON</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/75">
            {bn
              ? 'হিন্দি দুঃখের গান — লেখা, গাওয়া ও প্রডিউস করেছেন নিজেই।'
              : 'A Hindi sad song — written, sung and produced by him.'}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://youtu.be/eaDf2rq-PvY"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full bg-gradient-to-r from-rose-700 to-amber-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-[1.03]"
            >
              {bn ? 'দেখুন' : 'Watch'}
            </a>
            <a
              href="https://soundcloud.com/mamunhossenlimon/khel-khatam"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-[1.03]"
            >
              {bn ? 'শুনুন' : 'Listen'}
            </a>
            <a
              href="https://mamun-q.github.io/mamunhossenlimon-music/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-[1.03]"
            >
              {bn ? 'Artist Website' : 'Artist Website'}
            </a>
          </div>
          <p className="mx-auto mt-5 max-w-md text-xs leading-loose text-white/70">
            {[
              ['Bandcamp', 'https://mamunhossenlimon.bandcamp.com/track/khel-khatam'],
              ['Genius', 'https://genius.com/Mamun-hossen-limon-khel-khatam-lyrics'],
              ['Audiomack', 'https://audiomack.com/mamunhossenlimon/song/khel-khatam'],
              ['ReverbNation', 'https://www.reverbnation.com/mamunhossenlimon'],
              ['Audius', 'https://audius.co/mamunhossenlimon/khel-khatam'],
              ['hearthis.at', 'https://hearthis.at/mamunhossenlimon/khelkhatam/'],
              ['IMDb', 'https://www.imdb.com/name/nm19258490/'],
            ].map(([label, href], i) => (
              <span key={label}>
                {i > 0 ? ' · ' : ''}
                <a href={href} target="_blank" rel="noreferrer" className="underline decoration-amber-300/60 underline-offset-2">
                  {label}
                </a>
              </span>
            ))}
          </p>
        </article>
      </div>
    </section>
  );
}
