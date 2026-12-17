import Link from 'next/link';
import { redirect } from 'next/navigation';
import ParentDashboard from '@/components/ParentDashboard';
import LogoutButton from '@/components/LogoutButton';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export default async function ParentPage() {
  const supabaseMode = isSupabaseConfigured();
  let parentId: string | undefined;

  if (supabaseMode) {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      redirect('/login');
    }
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle();
    if ((profile as { role?: string } | null)?.role !== 'parent') {
      redirect('/');
    }
    parentId = user.id;
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 space-y-8">
      <ParentDashboard parentId={parentId} />
      {supabaseMode ? (
        <div className="flex justify-center">
          <LogoutButton />
        </div>
      ) : null}
      <p className="text-center">
        <Link href="/" className="kawaii-btn-secondary text-sm">
          ← Volver al inicio
        </Link>
      </p>
    </main>
  );
}
