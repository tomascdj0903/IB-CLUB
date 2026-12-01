'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

const TABLES = ['entries', 'entry_lines', 'bank_transactions', 'budget_lines', 'expense_claims', 'events', 'settings', 'fiscal_years'];

/**
 * Temps réel : dès qu'une donnée change dans la base (par n'importe quel membre),
 * la page affichée se recharge toute seule (chiffres, courbe de trésorerie, listes).
 */
export function LiveRefresh() {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    const refresh = () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => router.refresh(), 400); // regroupe les rafales de changements
    };
    let channel = supabase.channel('ibclub-live');
    for (const table of TABLES) {
      channel = channel.on('postgres_changes', { event: '*', schema: 'public', table }, refresh);
    }
    // Le jeton de session doit être transmis au temps réel pour que les droits (RLS) s'appliquent.
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) supabase.realtime.setAuth(data.session.access_token);
      channel.subscribe((status) => setLive(status === 'SUBSCRIBED'));
    });
    // Rafraîchit aussi quand on revient sur l'onglet après une absence.
    const onVisible = () => { if (document.visibilityState === 'visible') refresh(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      if (timer.current) clearTimeout(timer.current);
      supabase.removeChannel(channel);
    };
  }, [router]);

  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-ink-faint" title={live ? 'Mises à jour en temps réel actives' : 'Connexion au temps réel…'}>
      <span className={`h-2 w-2 rounded-full ${live ? 'bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,.15)]' : 'bg-slate-300'}`} />
      {live ? 'En direct' : 'Connexion…'}
    </span>
  );
}
