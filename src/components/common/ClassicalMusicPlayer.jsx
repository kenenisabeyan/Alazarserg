import React, { useEffect, useState } from 'react';
import { Play, Pause, SkipForward } from 'lucide-react';
import { weddingAudio } from '../../utils/weddingAudio';

/**
 * Compact Floating Classical Wedding Music Player Pill
 * Displays Play/Pause medallion, animated gold equalizer bars, and Next Track control.
 */
export function ClassicalMusicPlayer() {
  const [audioState, setAudioState] = useState(() => weddingAudio.getState());

  useEffect(() => weddingAudio.subscribe(setAudioState), []);

  const { isPlaying, track, totalTracks } = audioState;

  return (
    <div
      className="rsvp-float inline-flex items-center gap-2 rounded-full border border-[#D4B47C]/55 bg-gradient-to-r from-[#4E5A45] via-[#5A6650] to-[#46523E] px-2.5 py-1.5 text-white shadow-[0_10px_26px_rgba(24,22,20,0.32)] backdrop-blur-md transition-all duration-300 hover:shadow-[0_14px_34px_rgba(24,22,20,0.4)]"
      title={`${track.title} · ${track.composer}`}
    >
      <button
        type="button"
        onClick={() => weddingAudio.toggle()}
        aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#F5E6CC]/65 bg-gradient-to-br from-[#E8D4AE] to-[#B89B72] text-[#2F281C] shadow-sm transition-transform duration-300 hover:scale-105 focus:outline-none"
      >
        {isPlaying ? (
          <Pause className="h-3 w-3 fill-current" />
        ) : (
          <Play className="ml-0.5 h-3 w-3 fill-current" />
        )}
      </button>

      <div className="flex h-3 items-end gap-[2px] px-0.5" aria-hidden="true">
        {[0, 1, 2, 3].map((bar) => (
          <span
            key={bar}
            className={`w-[2px] rounded-full bg-[#E8D4AE] transition-all duration-300 ${
              isPlaying ? `eq-bar eq-bar-${bar + 1}` : 'h-1 opacity-55'
            }`}
          />
        ))}
      </div>

      {totalTracks > 1 && (
        <button
          type="button"
          onClick={() => weddingAudio.nextTrack()}
          aria-label="Next classical wedding piece"
          title="Next Classical Piece"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#D4B47C]/40 bg-white/10 text-[#F5E6CC] transition hover:border-[#F5E6CC] hover:bg-white/20 hover:text-white focus:outline-none"
        >
          <SkipForward className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}
