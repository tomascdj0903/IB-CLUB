'use server';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import type { ActionState } from '@/components/Forms';

export async function signIn(_: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(fd.get('email') ?? '').trim().toLowerCase(),
    password: String(fd.get('password') ?? ''),
  });
  if (error) return { error: 'E-mail ou mot de passe incorrect.' };
  redirect('/');
}

/** Inscription sans e-mail de confirmation : le compte est créé confirmé, puis connecté. */
export async function signUp(_: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await createClient();
  const email = String(fd.get('email') ?? '').trim().toLowerCase();
  const password = String(fd.get('password') ?? '');
  const fullName = String(fd.get('full_name') ?? '').trim();
  if (password.length < 8) return { error: 'Mot de passe : 8 caractères minimum.' };
  const { error } = await supabase.rpc('register_member', { p_email: email, p_password: password, p_full_name: fullName });
  if (error) return { error: error.message };
  const { error: e2 } = await supabase.auth.signInWithPassword({ email, password });
  if (e2) return { ok: true, message: 'Compte créé. Tu peux maintenant te connecter.' };
  redirect('/');
}
