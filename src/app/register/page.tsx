import Link from 'next/link';
import { redirect } from 'next/navigation';
import KawaiiMascot from '@/components/KawaiiMascot';
import RegisterForm from '@/components/RegisterForm';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export default async function RegisterPage() {
  if (!isSupabaseConfigured()) {
    redirect('/');
  }
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) {
    redirect('/');
  }

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <div className="kawaii-card space-y-5 p-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <KawaiiMascot variant="cloud" size={96} celebrating />
          <h1 className="kawaii-title text-3xl text-plum">Cuenta de padre</h1>
          <p className="text-plum-soft">Crea tu cuenta para gestionar a tus hijos y sus misiones.</p>
        </div>
        <RegisterForm />
        <p className="text-center text-sm text-plum-soft">
          ¿Ya tienes cuenta?{' '}
          <Link href="/login" className="font-bold text-pink-600 underline underline-offset-4">
            Iniciar sesión
          </Link>
        </p>
      </div>
    </main>
  );
}
