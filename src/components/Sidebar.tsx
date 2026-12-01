'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from './Icon';
import { Logo } from './Logo';
import type { Role } from '@/lib/types';

const groups: { title: string; items: { href: string; label: string; icon: string }[] }[] = [
  { title: 'Au quotidien', items: [
    { href: '/', label: 'Tableau de bord', icon: 'home' },
    { href: '/ecritures', label: 'Écritures', icon: 'book' },
    { href: '/banque', label: 'Banque', icon: 'bank' },
    { href: '/notes-de-frais', label: 'Notes de frais', icon: 'receipt' },
  ] },
  { title: 'Pilotage', items: [
    { href: '/budget', label: 'Budget', icon: 'target' },
    { href: '/evenements', label: 'Événements', icon: 'calendar' },
    { href: '/rapports', label: 'Rapports', icon: 'chart' },
  ] },
  { title: 'Réglages', items: [
    { href: '/tiers', label: 'Tiers', icon: 'users' },
    { href: '/exercices', label: 'Exercices', icon: 'lock' },
    { href: '/plan-comptable', label: 'Plan comptable', icon: 'list' },
    { href: '/parametres', label: 'Paramètres', icon: 'gear' },
  ] },
];
const items = groups.flatMap((g) => g.items);

const roleLabel = (r: Role) => (r === 'tresorier' ? 'Trésorier' : r === 'president' ? 'Présidence' : r === 'secretaire' ? 'Secrétariat' : 'Lecture');

export function Sidebar({ role, name, assoc }: { role: Role; name: string; assoc: string }) {
  const path = usePathname();
  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));
  const initials = name.split(/\s+/).map((w) => w[0]).filter(Boolean).slice(0, 2).join('').toUpperCase() || '?';
  return (
    <aside className="sticky top-0 hidden h-screen w-[17rem] shrink-0 flex-col bg-night px-4 py-6 text-[#d9cfc6] md:flex">
      <Link href="/" className="mb-6 flex items-center gap-3 px-2">
        <Logo size={40} />
        <div className="leading-tight">
          <div className="font-display text-[15px] font-semibold text-white">{assoc}</div>
          <div className="text-xs text-[#a3968b]">Trésorerie de l'asso</div>
        </div>
      </Link>
      <nav className="sidebar-scroll -mr-2 flex-1 space-y-5 overflow-y-auto pr-1">
        {groups.map((g) => (
          <div key={g.title}>
            <div className="mb-1.5 px-3 text-[11px] font-medium text-[#8a7d72]">{g.title}</div>
            <div className="space-y-0.5">
              {g.items.map((it) => (
                <Link key={it.href} href={it.href}
                  className={`flex items-center gap-3 rounded-2xl px-3 py-[7px] text-sm transition ${active(it.href) ? 'bg-brand-300 font-semibold text-ink shadow-glow' : 'hover:bg-night-soft hover:text-white'}`}>
                  <Icon name={it.icon} /> {it.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>
      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-night-line bg-night-soft p-3">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-200 text-xs font-bold text-ink">{initials}</div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-medium text-white">{name}</div>
          <div className="text-xs text-[#a3968b]">{roleLabel(role)}</div>
        </div>
        <form action="/auth/signout" method="post">
          <button title="Se déconnecter" aria-label="Se déconnecter" className="grid h-8 w-8 place-items-center rounded-full text-[#a3968b] transition hover:bg-night-line hover:text-white">
            <Icon name="logout" className="h-4 w-4" />
          </button>
        </form>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const path = usePathname();
  return (
    <div className="no-print md:hidden">
      <div className="flex items-center gap-2.5 bg-night px-4 py-3">
        <Logo size={30} />
        <span className="font-display text-sm font-semibold text-white">IB Club · Trésorerie</span>
        <form action="/auth/signout" method="post" className="ml-auto">
          <button aria-label="Se déconnecter" className="text-[#a3968b]"><Icon name="logout" className="h-4 w-4" /></button>
        </form>
      </div>
      <nav className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-3 py-2">
        {items.map((it) => (
          <Link key={it.href} href={it.href}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs ${(it.href === '/' ? path === '/' : path.startsWith(it.href)) ? 'bg-brand-300 font-semibold text-ink' : 'text-ink-soft'}`}>
            {it.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
