// app/ClientLayout.tsx
'use client';

import { useEffect } from 'react';
import { usePuterStore } from '@/lib/puter';
import Navbar from '@/components/Navbar';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const { init } = usePuterStore();

  useEffect(() => {
    init();
  }, [init]);

  return (
    <>
      <script src="https://js.puter.com/v2/"></script>
      {children}
    </>
  );
}
