import Link from 'next/link';
import { redirect } from 'next/navigation';
import KawaiiMascot from '@/components/KawaiiMascot';
import LoginForm from '@/components/LoginForm';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export default async function LoginPage() {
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
          <KawaiiMascot variant="cat" size={100} celebrating />
          <h1 className="kawaii-title text-3xl text-plum">¡Bienvenido/a!</h1>
          <p className="text-plum-soft">Entra con tu cuenta de alumno o de padre.</p>
        </div>
        <LoginForm />
        <p className="text-center text-sm text-plum-soft">
          ¿Eres padre y aún no tienes cuenta?{' '}
          <Link href="/register" className="font-bold text-pink-600 underline underline-offset-4">
            Crear cuenta de padre
          </Link>
        </p>
      </div>
    </main>
  );
}
