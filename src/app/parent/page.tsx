'use client';

import Link from 'next/link';
import ParentDashboard from '@/components/ParentDashboard';

export default function ParentPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 space-y-8">
      <ParentDashboard />
      <p className="text-center">
        <Link href="/" className="kawaii-btn-secondary text-sm">
          ← Volver al inicio
        </Link>
      </p>
    </main>
  );
}
