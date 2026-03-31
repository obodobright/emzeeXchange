"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { clearAdminToken } from "@/lib/adminApi";

export function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();

  const logout = () => {
    clearAdminToken();
    router.replace("/admin/login");
  };

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-slate-500">
              <Link href="/" className="hover:text-cyan-300">
                EmzeeXchange
              </Link>{" "}
              / Admin
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">{title}</h1>
            {subtitle ? <p className="mt-2 text-sm text-slate-500">{subtitle}</p> : null}
          </div>
          <Button variant="secondary" onClick={logout}>
            Logout
          </Button>
        </div>

        <div className="mt-10">{children}</div>
      </Container>
    </div>
  );
}

