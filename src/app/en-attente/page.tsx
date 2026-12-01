import { getSessionContext } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Logo } from '@/components/Logo';

export default async function Waiting() {
  const { profile } = await getSessionContext();
  if (profile && profile.role !== 'en_attente') redirect('/');
  return (
    <main className="grid min-h-screen place-items-center bg-paper px-4">
      <div className="card card-pad max-w-md text-center">
        <Logo size={52} className="mx-auto mb-5" />
        <h1>Encore un instant</h1>
        <p className="mt-3 text-sm text-ink-soft">
          Ton compte est bien créé. Le trésorier doit maintenant t'attribuer un rôle (Paramètres &gt; Membres) pour que tu voies les comptes du club.
        </p>
        <form action="/auth/signout" method="post" className="mt-6"><button className="btn-ghost">Se déconnecter</button></form>
      </div>
    </main>
  );
}
