'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import StudentDashboard from '@/components/StudentDashboard';
import KawaiiMascot from '@/components/KawaiiMascot';
import LogoutButton from '@/components/LogoutButton';
import { fetchProfile } from '@/lib/data/supabase-store';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import type { StudentProfile } from '@/types/exercise';

export default function SupabaseHome() {
  const router = useRouter();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [status, setStatus] = useState<'loading' | 'student' | 'error'>('loading');

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const supabase = getSupabaseBrowserClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          router.replace('/login');
          return;
        }
        const loaded = await fetchProfile(user.id);
        if (!active) return;
        if (!loaded) {
          setStatus('error');
          return;
        }
        if (loaded.role === 'parent') {
          router.replace('/parent');
          return;
        }
        setProfile(loaded);
        setStatus('student');
      } catch {
        if (active) setStatus('error');
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [router]);

  if (status === 'loading') {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16">
        <div className="flex flex-col items-center gap-3 text-plum-soft">
          <KawaiiMascot variant="cloud" size={96} celebrating />
          <p className="font-semibold">Cargando tu perfil…</p>
        </div>
      </main>
    );
  }

  if (status === 'error' || !profile) {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <div className="kawaii-card space-y-4 p-8 text-center">
          <KawaiiMascot variant="cloud" size={88} />
          <h1 className="kawaii-title text-2xl text-plum">No pudimos cargar tu perfil</h1>
          <p className="text-plum-soft">Vuelve a iniciar sesión o avisa a tu padre.</p>
          <LogoutButton />
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 space-y-8">
      <StudentDashboard studentId={profile.id} />
      <div className="flex justify-center">
        <LogoutButton />
      </div>
    </main>
  );
}
