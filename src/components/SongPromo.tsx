import { usePrefs } from '../prefs';

/** Mohabbat Bhi Tujhi Se — latest-song promo. */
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
            Mohabbat Bhi Tujhi Se
          </h2>
          <p className="mt-1 text-sm font-medium text-amber-200">MAMUN HOSSEN LIMON</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/75">
            {bn
              ? 'নতুন হিন্দি দুঃখের গান — Spotify-তে live, লেখা, গাওয়া ও প্রডিউস নিজেরই।'
              : 'New Hindi heartbreak song — now live on Spotify. Written, sung and produced by him.'}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://youtu.be/Cn4-ydRFLYA"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full bg-gradient-to-r from-rose-700 to-amber-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-[1.03]"
            >
              {bn ? 'দেখুন' : 'Watch'}
            </a>
            <a
              href="https://open.spotify.com/album/1GnQfybiIKkjefhffGn3yg"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-[1.03]"
            >
              {bn ? 'Spotify-তে শুনুন' : 'Listen on Spotify'}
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
              ['Spotify Artist', 'https://open.spotify.com/artist/6gu3o6oYNIS8u9PnoBZpaK'],
              ['Genius', 'https://genius.com/Mamun-hossen-limon-mohabbat-bhi-tujhi-se-lyrics'],
              ['MusicBrainz', 'https://musicbrainz.org/release/0051e78a-d814-4695-af75-ff8dddd1af48'],
              ['KHEL KHATAM (previous)', 'https://youtu.be/eaDf2rq-PvY'],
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
