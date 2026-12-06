import React from 'react';

/**
 * Global Floating Toast Notification
 */
export function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="panel-reveal fixed bottom-20 left-1/2 z-50 inline-flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#D4B47C]/55 bg-[#181716]/95 px-5 py-2.5 text-center font-sans text-xs tracking-wide text-[#FAF8F5] shadow-[0_14px_34px_rgba(0,0,0,0.35)] backdrop-blur-md sm:bottom-8">
      <span className="h-1.5 w-1.5 rotate-45 bg-[#D4B47C]" />
      <span>{message}</span>
    </div>
  );
}
