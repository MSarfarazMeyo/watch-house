"use client";

import {
  getAuthSnapshot,
  getServerAuth,
} from "@/lib/storage/snapshots";
import { subscribeStorage } from "@/lib/storage";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";

export function AdminAuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLogin = pathname === "/admin/login";
  const authed = useSyncExternalStore(
    subscribeStorage,
    getAuthSnapshot,
    getServerAuth,
  );

  const redirectToAdmin = isLogin && authed;
  const redirectToLogin = !isLogin && !authed;

  useEffect(() => {
    if (redirectToAdmin) router.replace("/admin");
    else if (redirectToLogin) router.replace("/admin/login");
  }, [redirectToAdmin, redirectToLogin, router]);

  if (redirectToAdmin || redirectToLogin) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted">
        Loading…
      </div>
    );
  }

  return <>{children}</>;
}
