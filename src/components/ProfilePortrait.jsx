import { useState } from 'react';
import { User } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function ProfilePortrait({ className = '', aspectClass = 'aspect-[4/5]', showBadge = true }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border border-[#ff2a4b]/25 bg-gradient-to-b from-[#25070f] via-[#130307] to-[#070204] shadow-[0_30px_90px_-30px_rgba(225,29,72,0.45)] ${aspectClass} ${className}`}
    >
      {/* Subtle studio crimson backlight */}
      <div className="pointer-events-none absolute -top-16 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#e11d48]/30 blur-3xl transition-transform duration-700 group-hover:scale-110" />

      {!imgError ? (
        <img
          src={PROFILE.profileImage}
          alt={PROFILE.fullName}
          onError={() => setImgError(true)}
          className="relative z-10 h-full w-full object-cover object-top brightness-[0.82] contrast-[1.16] saturate-[0.84] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-8 text-center">
          <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full border border-[#ff2a4b]/35 bg-[#e11d48]/10 text-[#ff4d6d] shadow-[0_0_40px_rgba(225,29,72,0.28)]">
            <User className="h-10 w-10" strokeWidth={1.5} />
          </div>
          <p className="font-display text-xl font-bold tracking-wide text-white">{PROFILE.fullName}</p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#c7b4b9]">
            Profile Photo Placeholder
          </p>
        </div>
      )}

      {/* Atmospheric crimson/obsidian blend overlay so any photo matches the cinematic dark theme */}
      {!imgError && (
        <>
          <div className="pointer-events-none absolute inset-0 z-20 bg-[#9b111e]/18 mix-blend-multiply" />
          <div className="pointer-events-none absolute inset-0 z-20 portrait-vignette" />
        </>
      )}

      {/* Delicate corner brackets */}
      <span className="pointer-events-none absolute left-4 top-4 z-30 h-5 w-5 border-l-2 border-t-2 border-[#ff2a4b]/70" />
      <span className="pointer-events-none absolute right-4 top-4 z-30 h-5 w-5 border-r-2 border-t-2 border-[#ff2a4b]/70" />
      <span className="pointer-events-none absolute bottom-4 left-4 z-30 h-5 w-5 border-b-2 border-l-2 border-[#ff2a4b]/70" />
      <span className="pointer-events-none absolute bottom-4 right-4 z-30 h-5 w-5 border-b-2 border-r-2 border-[#ff2a4b]/70" />

      {showBadge && (
        <div className="absolute inset-x-4 bottom-4 z-30 flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b0205]/80 px-4 py-3 backdrop-blur-md">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              {PROFILE.fullName}
            </p>
            <p className="font-mono text-[10px] text-[#c7b4b9]">Coimbatore, TN · India</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-[#ff2a4b]/35 bg-[#e11d48]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#ff6b81]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff2a4b]" />
            MCA
          </span>
        </div>
      )}
    </div>
  );
}
