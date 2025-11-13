"use client";

// Authentication disabled - bypass all checks
export default function AuthGuard({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

