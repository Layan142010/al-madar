import { ReactNode } from 'react';

export function MobileShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center bg-black sm:py-8 font-sans">
      <div 
        dir="rtl" 
        className="w-full sm:max-w-[400px] h-[100dvh] sm:h-[850px] bg-background sm:rounded-[2.5rem] sm:shadow-[0_0_80px_rgba(139,92,246,0.3)] overflow-hidden relative flex flex-col sm:border-[8px] sm:border-zinc-950"
      >
        {children}
      </div>
    </div>
  );
}
