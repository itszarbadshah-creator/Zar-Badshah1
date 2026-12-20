import React, { useEffect, useState } from 'react';
import { Download, X, Share, PlusSquare } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISS_KEY = 'zarbadshah-install-dismissed';

export default function InstallApp() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [showIosHelp, setShowIosHelp] = useState(false);

  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as any).standalone === true;

  useEffect(() => {
    if (isStandalone) return;
    const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || 0);
    if (Date.now() - dismissedAt < 7 * 24 * 60 * 60 * 1000) return;

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
      setVisible(true);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);

    // iOS Safari never fires beforeinstallprompt; show our card after a short delay
    let timer: number | undefined;
    if (isIos) {
      timer = window.setTimeout(() => setVisible(true), 4000);
    }

    const onInstalled = () => setVisible(false);
    window.addEventListener('appinstalled', onInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
      if (timer) window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setVisible(false);
    setShowIosHelp(false);
  };

  const install = async () => {
    if (deferred) {
      await deferred.prompt();
      const choice = await deferred.userChoice;
      if (choice.outcome === 'accepted') setVisible(false);
      setDeferred(null);
    } else if (isIos) {
      setShowIosHelp(true);
    }
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 left-4 right-24 sm:right-auto sm:max-w-sm z-50 animate-in fade-in slide-in-from-bottom-4 duration-300" id="install-app-card">
      <div className="bg-[#150510] border border-gold-400/40 shadow-[0_10px_40px_rgba(0,0,0,0.6)] p-4 flex gap-3">
        <img src="/icons/icon-192.png" alt="Zarbadshah App" className="w-12 h-12 shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-white text-sm font-bold">Zarbadshah App Install Karen</p>
          <p className="text-gray-400 text-[11px] leading-snug mt-0.5">
            Perfumes, orders aur tracking — sab aik tap par, bina browser khole.
          </p>
          {showIosHelp ? (
            <div className="text-[11px] text-gray-300 mt-2 space-y-1.5">
              <p className="text-gold-300 font-semibold">iPhone par is tarah hoga (ye steps Safari mein karen):</p>
              <p className="flex items-center gap-1.5"><Share className="w-3.5 h-3.5 text-gold-400 shrink-0" /> 1. Screen ke neeche <strong>Share</strong> wala nishan dabayen</p>
              <p className="flex items-center gap-1.5"><PlusSquare className="w-3.5 h-3.5 text-gold-400 shrink-0" /> 2. List ko neeche scroll kar ke <strong>Add to Home Screen</strong> dabayen</p>
              <p>3. Upar <strong>Add</strong> dabayen — app home screen par aa jayegi.</p>
              <p className="text-gray-500">Note: ye Safari browser mein hota hai. Agar aap WhatsApp ya Facebook ke andar se khol rahe hain to pehle Safari mein zarbadshah.com kholen.</p>
            </div>
          ) : (
            <button
              onClick={install}
              className="mt-2.5 inline-flex items-center gap-1.5 px-4 py-2 gold-gradient-bg text-black text-[11px] font-bold uppercase tracking-wider cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Install App
            </button>
          )}
        </div>
        <button onClick={dismiss} aria-label="Band karen" className="text-gray-500 hover:text-white shrink-0 cursor-pointer">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
