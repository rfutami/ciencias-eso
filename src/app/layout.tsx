import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Matemáticas y FyQ Insti',
  description: 'Plataforma de ejercicios de Matemáticas y Física y Química para 2º ESO y 1º Bachillerato',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
