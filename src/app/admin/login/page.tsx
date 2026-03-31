"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { adminLogin, getAdminToken, setAdminToken } from "@/lib/adminApi";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = getAdminToken();
    if (token) router.replace("/admin/dashboard");
  }, [router]);

  const onSubmit = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const resp = await adminLogin(email.trim(), password);
      setAdminToken(resp.token);
      router.replace("/admin/dashboard");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-md">
          <div className="mb-8 text-center">
            <p className="text-xs font-medium tracking-wide text-slate-500">Admin</p>
            <h1 className="mt-2 text-2xl font-semibold text-white">Sign in</h1>
            <p className="mt-2 text-sm text-slate-500">
              Use your admin credentials to manage coins and daily rates.
            </p>
          </div>

          <Card>
            <div className="space-y-5">
              <Input
                label="Email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
              />
              <Input
                label="Password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />

              {error ? <p className="text-sm text-red-400">{error}</p> : null}

              <Button
                className="w-full py-3.5 text-base"
                isLoading={isLoading}
                onClick={onSubmit}
                disabled={!email.trim() || !password}
              >
                Login
              </Button>

            
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
}

