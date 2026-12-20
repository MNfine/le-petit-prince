'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

interface ClientOnlyWrapperProps {
  children: React.ReactNode;
}

export default function ClientOnlyWrapper({ children }: ClientOnlyWrapperProps) {
  const [hasMounted, setHasMounted] = useState(false);
  const path = usePathname();

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted || path === '/experience') {
    return null;
  }

  return <>{children}</>;
}
