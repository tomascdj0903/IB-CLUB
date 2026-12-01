'use client';
import { useState } from 'react';
import { ActionForm, Submit } from '@/components/Forms';
import { Logo } from '@/components/Logo';
import { signIn, signUp } from './actions';

const points = [
  ['Partie double', 'Écritures numérotées, justificatifs joints, contre-passation.'],
  ['Banque pointée', 'Import du relevé CSV et rapprochement en deux clics.'],
  ['Prêt pour l\'AG', 'Bilan, compte de résultat et budget par événement.'],
];

export default function LoginPage() {
  const [mode, setMode] = useState<'in' | 'up'>('in');
  return (
    <main className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      <section className="relative hidden overflow-hidden bg-brand-300 p-12 lg:flex lg:flex-col">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-400/60" />
        <div className="absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-brand-200/70" />
        <div className="relative flex items-center gap-3">
          <Logo size={52} />
          <span className="font-display text-lg font-semibold text-ink">IB Club IAE Nice</span>
        </div>
        <div className="relative mt-auto max-w-md">
          <p className="font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-ink">
            Les comptes du club, clairs pour tout le bureau.
          </p>
          <ul className="mt-10 space-y-5">
            {points.map(([t, d]) => (
              <li key={t} className="flex gap-4">
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-ink" />
                <span><span className="font-semibold text-ink">{t}.</span> <span className="text-ink/75">{d}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="flex items-center justify-center bg-paper px-5 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden"><Logo size={48} /></div>
          <h1>{mode === 'in' ? 'Bon retour' : 'Rejoindre le bureau'}</h1>
          <p className="mt-2 text-sm text-ink-soft">
            {mode === 'in' ? 'Connecte-toi pour accéder à la trésorerie.' : 'Crée ton compte, le trésorier validera ensuite ton accès.'}
          </p>
          <ActionForm action={mode === 'in' ? signIn : signUp} className="mt-8 space-y-4" key={mode}>
            {mode === 'up' && (
              <div><label className="label">Nom complet</label><input name="full_name" required className="input" autoComplete="name" placeholder="Prénom Nom" /></div>
            )}
            <div><label className="label">E-mail</label><input name="email" type="email" required className="input" autoComplete="email" placeholder="toi@exemple.fr" /></div>
            <div><label className="label">Mot de passe</label><input name="password" type="password" required minLength={8} className="input" autoComplete={mode === 'in' ? 'current-password' : 'new-password'} placeholder="8 caractères minimum" /></div>
            <Submit className="btn-primary w-full py-3">{mode === 'in' ? 'Se connecter' : 'Créer mon compte'}</Submit>
          </ActionForm>
          <p className="mt-6 text-center text-sm text-ink-soft">
            {mode === 'in' ? 'Première visite ?' : 'Déjà un compte ?'}{' '}
            <button onClick={() => setMode(mode === 'in' ? 'up' : 'in')} className="font-semibold text-brand-700 hover:underline">
              {mode === 'in' ? 'Créer un compte' : 'Se connecter'}
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}
