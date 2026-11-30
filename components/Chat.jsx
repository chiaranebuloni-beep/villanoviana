'use client';
import { useEffect } from 'react';
import { useLingua } from './Lingua';

const ID = 'sfnsfmk8jhSTs0lZnCi2q'; // stessa chat del sito attuale

/**
 * Carica la chat ulteh chiusa: si apre e si chiude dal suo pulsante.
 * Senza lo stato salvato si aprirebbe da sola dopo qualche secondo.
 */
export default function Chat() {
  const [l] = useLingua();
  useEffect(() => {
    if (document.getElementById('ulteh')) return;
    try { if (localStorage.getItem('ulteh_widget_open') === null) localStorage.setItem('ulteh_widget_open', 'false'); } catch {}
    // La chat e' impostata per stare a meta' schermo: qui la si riporta in basso a destra.
    const guarda = new MutationObserver((cambi) => {
      for (const c of cambi) for (const n of c.addedNodes) {
        if (n.style?.cssText?.includes('--ulteh-launcher-offset')) {
          n.style.setProperty('bottom', 'calc(20px + env(safe-area-inset-bottom, 0px))', 'important');
          n.style.setProperty('right', 'calc(20px + env(safe-area-inset-right, 0px))', 'important');
          guarda.disconnect();
        }
      }
    });
    guarda.observe(document.body, { childList: true });
    window.aiChat = window.aiChat || function () { (window.aiChat.q = window.aiChat.q || []).push(arguments); };
    const s = document.createElement('script');
    s.id = 'ulteh';
    s.async = true;
    s.src = 'https://ulteh.com/js/chat-widget.js';
    s.onload = () => window.aiChat('init', { id: ID, language: l });
    document.head.appendChild(s);
  }, [l]);
  return null;
}
