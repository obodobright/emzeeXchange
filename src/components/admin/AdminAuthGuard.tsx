"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getAdminToken } from "@/lib/adminApi";

export function AdminAuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const token = getAdminToken();
    const onLoginPage = pathname?.startsWith("/admin/login");
    if (!token && !onLoginPage) {
      router.replace("/admin/login");
    }
  }, [pathname, router]);

  return children;
}

