'use client';

import { useRouter } from 'next/navigation';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export default function LogoutButton({ className }: { className?: string }) {
  const router = useRouter();

  async function handleLogout() {
    if (isSupabaseConfigured()) {
      await getSupabaseBrowserClient().auth.signOut();
    }
    router.push('/login');
    router.refresh();
  }

  return (
    <button type="button" onClick={handleLogout} className={className ?? 'kawaii-btn-secondary text-sm'}>
      👋 Cerrar sesión
    </button>
  );
}
